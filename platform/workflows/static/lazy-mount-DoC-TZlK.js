import { u as kf, b as _f, a as ny, P as oy } from "./wc-runtime-BGqR6wyP.js";
import ry from "primevue/confirmationservice";
import iy from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as ot, defineComponent as Se, ref as X, nextTick as qe, openBlock as y, createElementBlock as N, normalizeStyle as Ye, renderSlot as je, createCommentVNode as K, computed as j, onMounted as Ge, onUpdated as sy, createElementVNode as v, createVNode as F, unref as f, normalizeClass as Ee, toDisplayString as q, withCtx as se, withModifiers as Ae, Fragment as de, renderList as Te, createTextVNode as ge, withKeys as Qe, createBlock as ce, withDirectives as wn, createPropsRestProxy as ay, toRef as De, getCurrentScope as $f, inject as qt, effectScope as Ef, provide as on, getCurrentInstance as qn, useAttrs as kl, mergeProps as Fo, Teleport as ly, useSlots as xf, onUnmounted as uy, reactive as _l, onScopeDispose as Xr, resolveDynamicComponent as bn, onBeforeMount as cy, shallowRef as ht, isMemoSame as dy, toValue as Pe, isRef as $l, toRefs as fy, customRef as py, resolveComponent as Sf, h as Ue, markRaw as pt, readonly as hy, watchEffect as Cf, normalizeProps as vy, vShow as Io, vModelText as Nf, proxyRefs as If, createStaticVNode as gy } from "vue";
import { on as ui, api as po, loadByTagName as Ui } from "@wippy-fe/proxy";
import { v as my, l as yy } from "./cutTitle-6veEhyuz.js";
import ut from "primevue/inputtext";
import be from "primevue/button";
import Xe from "primevue/message";
import Tu from "primevue/skeleton";
import nn from "primevue/dialog";
import { Icon as re } from "@iconify/vue";
import { p as wy, a as ci, s as by, g as Tf, h as We, i as zo, b as Mf, c as Rt, F as Ft, o as qi, d as Of, k as Ho, e as El, f as Af, K as ct, r as ky, C as _y, j as _s, l as $y, m as Mu, n as Ey, B as xy } from "./node-policy-DPNYAcJ6.js";
import { n as Vn, s as xl, a as Sy, u as Cy, c as Ny, d as Iy, l as Sl, b as Ty, e as Ou, f as Rf, g as My, h as Au, i as Ru, t as Oy, j as Cl, k as Wi, m as Nl, o as Ay, p as Du, _ as Ry, q as Dy, r as Py, v as Ly, w as By, x as Vy, y as Fy, z as zy, A as Df } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as rn, a as di, b as io, c as Il, f as Tl, i as Hy, s as Uy, d as qy, e as $s, g as Pf, p as Pu, n as Wy, h as Po, j as Uo, k as fi, l as jy, m as Gy, o as Yy, q as Lf, t as Xy, u as Lu } from "./http-error-DZKKKgYA.js";
import Bf from "primevue/iconfield";
import Vf from "primevue/inputicon";
import Lt from "primevue/select";
import pi from "primevue/selectbutton";
import It from "primevue/progressspinner";
import kt from "primevue/tag";
import Ky from "primevue/fileupload";
import Ml from "primevue/textarea";
import { useConfirm as Ff } from "primevue/useconfirm";
import { useToast as Zy } from "primevue/usetoast";
import { g as Kr, s as Jy, l as zf, a as Qy, _ as $o, b as Hf, e as ew, c as Bu } from "./RunPayload.vue_vue_type_script_setup_true_lang-COZhzkaX.js";
import { p as tw, P as nw, l as Uf, g as qf, a as ow, r as rw } from "./versions-CVLFf3ig.js";
import Wf from "primevue/confirmdialog";
import iw from "primevue/drawer";
import sw from "primevue/toast";
import Vu from "primevue/tab";
import aw from "primevue/tablist";
import lw from "primevue/tabs";
import { _ as Zr } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as uw } from "./errMsg-CxKGcp1F.js";
import { _ as Ol, h as Jn, A as Fu } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-CPxZA18l.js";
import qo from "primevue/inputnumber";
import cw from "primevue/panel";
import dw from "primevue/buttongroup";
function Eo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function fw(e, t) {
  return e;
}
function pw(e, t, n) {
  const r = Eo(e) ? e : {}, o = [
    r,
    Eo(r.data) ? r.data : null,
    Eo(r.payload) ? r.payload : null,
    Eo(r.detail) ? r.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const s = String(i.component_id || ""), a = String(r.topic || i.topic || "");
    if (!s && (!a.startsWith("component.") || a === "component.")) continue;
    const l = s || t || a.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: l, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: fw(Eo(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function hw(e, t) {
  const n = pw(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function vw(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function s(c, u) {
    const d = e.value.find(($) => t($) === c), p = i.get(c), h = u?.job_id || p?.state.deletion_job_id || d?.deletion_job_id, w = p ? p.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((p || d?.deleting_at) && h === w || h && p?.superseded.has(h)) return;
    const b = {
      deleting_at: p?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, g = new Set(p?.superseded);
    for (const $ of [p?.state.deletion_job_id, d?.deletion_job_id])
      $ && $ !== h && g.add($);
    i.set(c, { state: b, superseded: g }), d && (Object.assign(d, b), d.deletion_job = void 0);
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
  }, { immediate: !0 }), l = ui("@message", (c) => {
    const u = hw(c);
    if (!u) return;
    const d = e.value.find((p) => t(p) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && r?.(u.component_id), o.add(u.component_id), i.delete(u.component_id), e.value = e.value.filter((p) => t(p) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return ot(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function Al(e, t) {
  const n = Vn(t), r = await wy(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = ci(r.state), i = Array.isArray(o.labels) ? o.labels : Array.isArray(r.labels) ? r.labels : n;
  return Vn(i);
}
function zu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function gw(e) {
  const t = zu(e), n = zu(t.document);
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
async function Rl(e) {
  const t = await Tf(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return gw(t.flow);
}
async function mw(e) {
  let t;
  try {
    t = (await po.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (i) {
    const s = by(i);
    throw s ? new Error(s) : i;
  }
  const n = ci(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const r = ci(n.flow), o = String(r.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(r.title || "Imported Workflow") };
}
function Tr(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function jf({
  root: e,
  target: t,
  fallback: n,
  isCurrent: r,
  delayMs: o = 500
}) {
  return await new Promise((i) => window.setTimeout(i, o)), r() ? (Tr(e?.activeElement ?? null) || (t && Tr(t) && t.focus(), !Tr(e?.activeElement ?? null) && n && Tr(n) && n.focus()), !0) : !1;
}
const yw = "__ungrouped__", ww = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function bw(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function kw(e) {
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
function _w(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function $w(e, t) {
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
function Ew(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const r = di(n.status), o = n.started_at || n.finished_at || null, i = rn(o, t), s = io(n.status), a = Il(n), l = $w(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: r,
    icon: ww[r],
    label: o ? i : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? i : "", l, a].filter(Boolean).join(" · ")
  };
}
function xw(e, t = Date.now()) {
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
    labels: Vn(e.labels),
    groupId: e.group_id ?? null,
    groupName: (e.group_name ?? "").trim(),
    groupColor: e.group_color ?? "slate",
    preview: e.preview ?? null,
    location: _w(e),
    subline: bw(n, r),
    status: kw(e),
    lastRun: Ew(e, t),
    updated: e.updated_at ? rn(e.updated_at, t) : "No edits"
  };
}
function Sw(e, t = Date.now()) {
  return e.map((n) => xw(n, t));
}
function Cw(e, t, n) {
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
    key: `folder:${yw}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: i
  }), r;
}
function Nw(e) {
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
const Va = "", Iw = "No label";
function Tw(e) {
  const t = [];
  for (const n of e)
    for (const r of n.labels)
      t.some((o) => xl(o, r)) || t.push(r);
  return t.sort((n, r) => n.localeCompare(r, void 0, { sensitivity: "base" }));
}
function Gf(e, t) {
  const n = t.trim();
  return !n || e.some((r) => xl(r, n)) ? e : [...e, n];
}
function Yf(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => !xl(r, n)) : e;
}
function Mw(e) {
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
  return n.length && r.push({ key: Va, header: Iw, rows: n }), r;
}
class Ow {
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
}, Xf = {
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
}, Dl = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function Nt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function hi(e) {
  const t = { id: e.id || Nt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Dl) e[n] !== void 0 && (t[n] = e[n]);
  return { type: ze.NODE_ADD, body: t };
}
function Kf(e, t) {
  return { type: ze.NODE_UPDATE, body: { id: e, ...t } };
}
function Aw(e) {
  return { type: ze.NODE_REMOVE, body: { id: e } };
}
function vi(e) {
  const t = { id: e.id || Nt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: ze.EDGE_ADD, body: t };
}
function gi(e, t) {
  return { type: ze.EDGE_UPDATE, body: { id: e, ...t } };
}
function mi(e) {
  return { type: ze.EDGE_REMOVE, body: { id: e } };
}
function Hu(e) {
  const t = { id: e.id || Nt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: ze.NOTE_ADD, body: t };
}
function Rw(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: ze.NOTE_UPDATE, body: n };
}
function Dw(e) {
  return { type: ze.NOTE_REMOVE, body: { id: e } };
}
function Bt(e, t, n, r, o) {
  const i = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(r) && r && (i.width = Math.round(r)), Number.isFinite(o) && o && (i.height = Math.round(o)), { type: ze.LAYOUT_SET_POSITION, body: i };
}
function Pw(e) {
  return { type: ze.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const Uu = { type: "object", properties: {} };
function Lw() {
  const e = Nt(), t = Nt();
  return [
    hi({ id: e, kind: "start", title: "Start", config: { input_schema: Uu } }),
    Bt(e, 240, 80),
    hi({ id: t, kind: "finish", title: "Finish", config: { output_schema: Uu } }),
    Bt(t, 240, 340)
  ];
}
const Bw = 2e3;
function qu(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, r = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), i = Math.max(0, r - t * 2), s = Math.min(Math.max(0, e.requestedWidth), i), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, r - t - s)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", p = d === "above" ? u : c, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), p)), w = Math.min(Math.max(0, e.panelHeight ?? h), h), b = d === "above" ? e.anchor.top - n - w : e.anchor.bottom + n, g = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - g.left),
    width: Math.round(s),
    maxHeight: h,
    side: d,
    top: Math.round(b - g.top)
  };
}
const Qn = /* @__PURE__ */ Se({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Bw }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(null), i = X({ position: "fixed", visibility: "hidden" });
    function s() {
      const b = n.anchor, g = o.value;
      if (!b || !g) return;
      const $ = b.getBoundingClientRect(), C = n.width === "anchor" ? Math.max(n.minWidth, $.width) : Math.max(n.minWidth, n.width), E = {
        anchor: $,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: C,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, m = qu(E);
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
      const S = g.getBoundingClientRect(), _ = qu({
        ...E,
        containingBlockOrigin: { left: S.left, top: S.top },
        panelHeight: S.height
      }), V = {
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
      i.value = V;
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
      const g = b.composedPath();
      o.value && g.includes(o.value) || n.anchor && g.includes(n.anchor) || r("update:open", !1);
    }
    function h(b) {
      !n.open || b.key !== "Escape" || (b.preventDefault(), b.stopImmediatePropagation(), r("update:open", !1));
    }
    function w() {
      n.open && s();
    }
    return document.addEventListener("click", p), document.addEventListener("keydown", h, !0), window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), ot(() => {
      d(), document.removeEventListener("click", p), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    }), (b, g) => e.open ? (y(), N("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ye(i.value)
    }, [
      je(b.$slots, "default")
    ], 4)) : K("", !0);
  }
}), Vw = { class: "kx-head-icon" }, Fw = { class: "kx-head-text" }, zw = { class: "wf-head-title-row" }, Hw = { class: "kx-head-actions" }, Uw = { class: "wf-view-lbl" }, qw = {
  key: 0,
  class: "wf-filter-count"
}, Ww = { class: "wf-pop-head" }, jw = { class: "wf-pop-chips" }, Gw = ["onClick"], Yw = { class: "wf-pop-sec" }, Xw = { class: "wf-pop-chips wf-pop-chips--scroll" }, Kw = ["onClick"], Zw = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, Jw = {
  key: 0,
  class: "wf-pop-empty"
}, Qw = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", eb = /* @__PURE__ */ Se({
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
    ], a = X(null), l = X(!1), c = X(null), u = X(""), d = j(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((V) => ({ label: V, count: 0 }))), p = j(() => {
      const V = u.value.trim().toLowerCase();
      return V ? d.value.filter((I) => I.label.toLowerCase().includes(V)) : d.value;
    }), h = j(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), w = j(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
    function b(V) {
      V && r("update:viewMode", V);
    }
    function g(V) {
      V && r("update:groupBy", V);
    }
    function $(V) {
      c.value = V.currentTarget instanceof HTMLElement ? V.currentTarget : null, l.value = !l.value;
    }
    function C(V) {
      const I = V.toLowerCase(), D = n.selectedLabels.some((R) => R.toLowerCase() === I) ? n.selectedLabels.filter((R) => R.toLowerCase() !== I) : [...n.selectedLabels, V];
      r("update:selectedLabels", D);
    }
    function E(V) {
      const I = V.toLowerCase();
      return n.selectedLabels.some((A) => A.toLowerCase() === I);
    }
    function m() {
      r("update:statusFilter", null), r("update:selectedLabels", []), u.value = "";
    }
    function S() {
      a.value?.querySelectorAll('[data-testid="view-mode"] button')?.forEach((A, D) => {
        const R = o[D]?.label;
        R && A.setAttribute("aria-label", R);
      }), a.value?.querySelectorAll('[data-testid="group-by-seg"] button')?.forEach((A, D) => {
        const R = i[D]?.label;
        R && A.setAttribute("aria-label", `Group by ${R}`);
      });
    }
    Ge(S), sy(S);
    function _(V) {
      return V.currentTarget instanceof HTMLElement ? V.currentTarget : null;
    }
    return (V, I) => (y(), N("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", Vw, [
        F(f(re), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Fw, [
        v("div", zw, [
          v("h1", {
            class: "kx-title",
            title: Qw
          }, "Workflows"),
          v("span", {
            class: Ee(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, q(w.value), 3)
        ])
      ]),
      v("div", Hw, [
        F(f(pi), {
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
          option: se(({ option: A }) => [
            F(f(re), {
              icon: A.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Uw, q(A.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        F(f(pi), {
          "data-testid": "group-by-seg",
          class: "kx-seg wf-group-seg",
          "model-value": e.groupBy,
          options: [...i],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "allow-empty": !1,
          "onUpdate:modelValue": g
        }, null, 8, ["model-value", "options"]),
        F(f(Lt), {
          "data-testid": "group-by-select",
          class: "wf-group-select wf-label-select",
          "model-value": e.groupBy,
          options: [...i],
          "option-label": "compactLabel",
          "option-value": "value",
          title: "Group workflows by",
          "aria-label": "Group workflows by",
          "onUpdate:modelValue": g
        }, null, 8, ["model-value", "options"]),
        F(f(Bf), { class: "kx-search" }, {
          default: se(() => [
            F(f(Vf), null, {
              default: se(() => [
                F(f(re), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            F(f(ut), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search…",
              title: "Search workflows",
              "aria-label": "Search Workflows",
              onInput: I[0] || (I[0] = (A) => r("update:q", A.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        F(f(be), {
          "data-testid": "filter-workflows",
          class: "wf-filter-btn",
          severity: h.value > 0 ? void 0 : "secondary",
          outlined: h.value === 0,
          "aria-expanded": l.value,
          "aria-haspopup": "dialog",
          "aria-label": "Filter workflows",
          onClick: Ae($, ["stop"])
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            I[7] || (I[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            h.value > 0 ? (y(), N("span", qw, q(h.value), 1)) : K("", !0)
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
          onClick: I[1] || (I[1] = (A) => r("create-folder", _(A)))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            I[8] || (I[8] = v("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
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
          onClick: I[2] || (I[2] = (A) => r("import", _(A)))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            I[9] || (I[9] = v("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        F(f(be), {
          "data-testid": "create-workflow",
          "aria-label": "New Workflow",
          onClick: I[3] || (I[3] = (A) => r("create", _(A)))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            I[10] || (I[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      F(Qn, {
        open: l.value,
        "onUpdate:open": I[6] || (I[6] = (A) => l.value = A),
        anchor: c.value,
        align: "right",
        width: 320
      }, {
        default: se(() => [
          v("div", {
            class: "wf-popover",
            role: "dialog",
            "aria-label": "Filter workflows",
            onClick: I[5] || (I[5] = Ae(() => {
            }, ["stop"]))
          }, [
            v("div", Ww, [
              I[11] || (I[11] = v("span", null, "Filter workflows", -1)),
              h.value > 0 ? (y(), N("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: m
              }, "Reset")) : K("", !0)
            ]),
            I[12] || (I[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", jw, [
              (y(), N(de, null, Te(s, (A) => v("button", {
                key: A.label,
                type: "button",
                class: Ee(["wf-pop-chip", { "is-selected": e.statusFilter === A.value }]),
                onClick: (D) => r("update:statusFilter", A.value)
              }, q(A.label), 11, Gw)), 64))
            ]),
            d.value.length ? (y(), N(de, { key: 0 }, [
              v("div", Yw, "Labels (" + q(d.value.length) + ")", 1),
              F(f(ut), {
                modelValue: u.value,
                "onUpdate:modelValue": I[4] || (I[4] = (A) => u.value = A),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", Xw, [
                (y(!0), N(de, null, Te(p.value, (A) => (y(), N("button", {
                  key: A.label,
                  type: "button",
                  class: Ee(["wf-pop-chip", { "is-selected": E(A.label) }]),
                  onClick: (D) => C(A.label)
                }, [
                  v("span", null, q(A.label), 1),
                  A.count > 0 ? (y(), N("span", Zw, q(A.count), 1)) : K("", !0)
                ], 10, Kw))), 128)),
                p.value.length ? K("", !0) : (y(), N("span", Jw, "No matching labels"))
              ])
            ], 64)) : K("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), tb = { key: 0 }, Zf = /* @__PURE__ */ Se({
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
          e.state.deletion_job?.last_error ? (y(), N("span", tb, ": " + q(e.state.deletion_job.last_error), 1)) : K("", !0)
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
function Pl(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function ji(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), r = URL.createObjectURL(n), o = document.createElement("a");
  o.href = r, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(r);
}
const nb = ["viewBox"], ob = ["d"], rb = ["x", "y", "width", "height"], ib = ["x", "y"], sb = ["x", "y"], ab = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, lb = {
  key: 6,
  points: "20 6 9 17 4 12"
}, ub = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, cb = ["x", "y"], db = ["cx", "cy"], fb = {
  key: 1,
  class: "wf-dag-empty"
}, Jf = /* @__PURE__ */ Se({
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
    Ge(() => {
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
    }), ot(() => {
      o?.disconnect(), o = null;
    });
    const i = j(() => {
      const s = t.preview;
      if (!s || !s.nodes.length) return { nodes: [], edges: [] };
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((I) => Math.round(I.x / 10) * 10))].sort((I, A) => I - A), c = /* @__PURE__ */ new Map();
      l.forEach((I, A) => c.set(I, A));
      const u = Math.max(1, l.length), d = 14, p = u >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - p * (u - 1)) / u))), w = 24, b = u * h + (u - 1) * p, g = Math.max(d, (t.width - b) / 2), $ = t.topPad, E = Math.max(w, t.height - $ - 14 - w), m = Math.max(4, Math.floor((h - 24) / 4.8)), S = /* @__PURE__ */ new Map();
      a.forEach((I, A) => {
        const D = c.get(Math.round(I.x / 10) * 10) ?? 0, R = S.get(D) ?? [];
        R.push(A), S.set(D, R);
      });
      const _ = new Array(a.length);
      for (const [I, A] of S.entries()) {
        A.sort((M, H) => a[M].y - a[H].y);
        const D = A.length, R = g + I * (h + p);
        A.forEach((M, H) => {
          const k = a[M];
          let T;
          if (D === 1)
            T = $ + k.y / 100 * E;
          else {
            const L = Math.min(w + 10, E / Math.max(1, D - 1)), B = L * (D - 1);
            T = $ + (E - B) / 2 + H * L;
          }
          const x = k.l.length > m ? `${k.l.slice(0, m - 1)}…` : k.l;
          _[M] = { id: k.id, k: k.k, label: x, x: R, y: T, w: h, h: w };
        });
      }
      const V = [];
      return s.edges.slice(0, 24).forEach((I, A) => {
        const D = _[I[0]], R = _[I[1]];
        if (!D || !R) return;
        const M = D.x + D.w, H = D.y + D.h / 2, k = R.x, T = R.y + R.h / 2, x = Math.max(10, Math.abs(k - M) * 0.48), L = `M ${M.toFixed(1)} ${H.toFixed(1)} C ${(M + x).toFixed(1)} ${H.toFixed(1)}, ${(k - x).toFixed(1)} ${T.toFixed(1)}, ${k.toFixed(1)} ${T.toFixed(1)}`;
        V.push({ key: `e-${A}`, d: L, branch: I[2] ?? "" });
      }), { nodes: _, edges: V };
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
        }, null, 10, ob))), 128)),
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
          }, null, 8, rb),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, ib),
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
            l.k === "trigger" ? (y(), N("polygon", ab)) : l.k === "agent" ? (y(), N(de, { key: 1 }, [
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
            ], 64)) : l.k === "end" ? (y(), N("polyline", lb)) : (y(), N("polygon", ub))
          ], 8, sb)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, q(l.label), 9, cb),
          e.runTone === "ok" || e.runTone === "error" ? (y(), N("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: Ee(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, db)) : K("", !0)
        ], 2))), 128))
      ], 8, nb)) : (y(), N("div", fb, "No steps yet"))
    ], 512));
  }
}), pb = {
  class: "wf-table-head",
  role: "row"
}, hb = {
  key: 0,
  role: "columnheader"
}, vb = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], gb = ["title"], mb = { class: "wf-group-count" }, yb = {
  key: 2,
  class: "wf-group-summary"
}, wb = ["aria-label", "onClick"], bb = ["aria-label", "onClick"], kb = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], _b = {
  class: "wf-row-main",
  role: "cell"
}, $b = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, Eb = { class: "wf-row-ico" }, xb = { class: "wf-row-text" }, Sb = { class: "wf-title-line" }, Cb = { class: "wf-row-name" }, Nb = ["title"], Ib = ["title", "aria-label", "disabled", "onClick"], Tb = ["aria-label", "disabled", "onClick"], Mb = { key: 0 }, Ob = ["title"], Ab = {
  key: 2,
  class: "wf-row-sub"
}, Rb = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, Db = ["title"], Pb = { class: "wf-folder-pill-name" }, Lb = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, Bb = ["aria-label", "title", "onClick"], Vb = ["title"], Fb = {
  key: 0,
  class: "wf-fs-extra"
}, zb = {
  key: 1,
  class: "wf-flow-empty"
}, Hb = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, Ub = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, qb = ["title"], Wb = {
  key: 1,
  class: "wf-last-run-meta"
}, jb = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, Gb = ["aria-label"], Yb = { class: "wf-pop-head" }, Xb = ["title"], Kb = { class: "wf-pop-sec" }, Zb = { class: "wf-pop-chips" }, Jb = ["aria-label", "disabled", "onClick"], Qb = {
  key: 0,
  class: "wf-pop-empty"
}, e1 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, t1 = ["disabled", "onClick"], n1 = ["aria-label"], o1 = { class: "wf-dag-pop-head" }, r1 = { class: "wf-dag-pop-titles" }, i1 = { class: "wf-dag-pop-name" }, s1 = { class: "wf-dag-pop-sub" }, a1 = { class: "wf-dag-pop-canvas" }, l1 = { class: "wf-dag-pop-foot" }, u1 = { class: "wf-dag-pop-meta" }, c1 = ["onClick"], d1 = { class: "wf-menu-grow" }, f1 = ["disabled", "title"], p1 = /* @__PURE__ */ Se({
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
        Y || R();
      }
    }), h = j(() => A(a.value)), w = X(null), b = X(null), g = j({
      get: () => w.value !== null,
      set: (Y) => {
        Y || H();
      }
    }), $ = j(() => A(w.value)), C = X(null), E = X(""), m = X(null), S = j({
      get: () => C.value !== null,
      set: (Y) => {
        Y || W();
      }
    }), _ = j(() => A(C.value)), V = X(null), I = X(null);
    function A(Y) {
      if (!Y) return null;
      const G = i.items.find((U) => U.kind === "row" && U.row.id === Y);
      return G?.kind === "row" ? G.row : null;
    }
    function D(Y, G) {
      if (G.stopPropagation(), W(), H(), a.value === Y) {
        R();
        return;
      }
      a.value = Y, l.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null, c.value = "", s("label-error", ""), qe(() => {
        const U = d.value?.$el;
        U instanceof HTMLInputElement && U.focus();
      });
    }
    function R() {
      a.value = null, l.value = null, c.value = "";
    }
    function M(Y, G) {
      if (G.stopPropagation(), W(), R(), w.value === Y) {
        H();
        return;
      }
      w.value = Y, b.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null;
    }
    function H() {
      w.value = null, b.value = null;
    }
    const k = j(() => {
      const Y = h.value;
      if (!Y) return [];
      const G = new Set(Y.labels.map((le) => le.toLowerCase())), U = c.value.trim().toLowerCase();
      return i.allLabels.filter((le) => !G.has(le.toLowerCase()) && (!U || le.toLowerCase().includes(U))).slice(0, 14);
    });
    async function T(Y, G) {
      u.value = Y, s("label-error", "");
      try {
        const U = await Al(Y, G);
        s("labels-saved", Y, U);
      } catch (U) {
        s("label-error", We(U, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function x(Y, G) {
      const U = G ?? c.value, le = Vn(Y.labels), _e = Gf(le, U);
      G || (c.value = ""), _e !== le && await T(Y.id, _e);
    }
    async function L(Y, G) {
      await T(Y.id, Yf(Vn(Y.labels), G));
    }
    function B(Y, G) {
      if (G.stopPropagation(), R(), H(), C.value === Y) {
        W();
        return;
      }
      C.value = Y, m.value = G.currentTarget instanceof HTMLElement ? G.currentTarget : null;
    }
    function W() {
      C.value = null, m.value = null;
    }
    async function J(Y) {
      W(), E.value = Y.id, s("export-error", "");
      try {
        const G = await Rl(Y.id);
        ji(Pl(Y.title), G);
      } catch (G) {
        s("export-error", We(G, "Couldn’t export this Workflow."));
      } finally {
        E.value = "";
      }
    }
    function ie(Y, G) {
      i.draggable && (V.value = Y, G.dataTransfer?.setData("text/plain", Y));
    }
    function fe() {
      V.value = null, I.value = null;
    }
    function Z(Y, G) {
      !i.draggable || !V.value || (G.preventDefault(), I.value = Y);
    }
    function ee(Y, G) {
      if (!i.draggable || Y === void 0) return;
      G.preventDefault();
      const U = V.value || G.dataTransfer?.getData("text/plain") || "";
      V.value = null, I.value = null, U && s("move-to-folder", U, Y);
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
        v("div", pb, [
          G[19] || (G[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (y(), N("span", hb, "Folder")) : K("", !0),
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
              "is-drag-over": I.value === U.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (le) => s("toggle-group", U.key),
            onKeydown: [
              Qe(Ae((le) => s("toggle-group", U.key), ["prevent"]), ["enter"]),
              Qe(Ae((le) => s("toggle-group", U.key), ["prevent"]), ["space"])
            ],
            onDragover: (le) => Z(U.key, le),
            onDragleave: (le) => I.value === U.key && (I.value = null),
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
            }, q(U.header), 9, gb),
            v("span", mb, q(U.count), 1),
            U.summary ? (y(), N("span", yb, q(U.summary), 1)) : K("", !0),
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
              ], 8, wb),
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
              ], 8, bb)
            ])) : K("", !0)
          ], 42, vb)) : (y(), N("div", {
            key: 1,
            class: Ee(["kx-row wf-row", {
              "kx-row-deleting": !!U.row.deleting_at,
              "is-dragging": V.value === U.row.id
            }]),
            role: "row",
            tabindex: U.row.deleting_at ? -1 : 0,
            "aria-disabled": U.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !U.row.deleting_at,
            onDragstart: (le) => ie(U.row.id, le),
            onDragend: fe,
            onClick: (le) => !U.row.deleting_at && s("open", U.row.id),
            onKeydown: Qe(Ae((le) => !U.row.deleting_at && s("open", U.row.id), ["self"]), ["enter"])
          }, [
            v("span", _b, [
              e.draggable ? (y(), N("span", $b, [
                F(f(re), { icon: "tabler:grip-vertical" })
              ])) : K("", !0),
              v("span", Eb, [
                F(f(re), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", xb, [
                v("span", Sb, [
                  wn((y(), N("span", Cb, [
                    ge(q(U.row.title), 1)
                  ])), [
                    [f(my)]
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
                      }, q(le), 9, Nb)
                    ], 2))), 128)),
                    U.row.labels.length > 2 ? (y(), N("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: te(U.row.labels),
                      "aria-label": `Manage all ${U.row.labels.length} labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Ae((le) => D(U.row.id, le), ["stop"])
                    }, "+" + q(U.row.labels.length - 2), 9, Ib)) : (y(), N("button", {
                      key: 1,
                      type: "button",
                      class: Ee(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.row.labels.length }]),
                      "aria-label": `Manage labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Ae((le) => D(U.row.id, le), ["stop"])
                    }, [
                      F(f(re), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      U.row.labels.length ? K("", !0) : (y(), N("span", Mb, "Label"))
                    ], 10, Tb))
                  ])
                ]),
                U.row.deleting_at ? (y(), ce(Zf, {
                  key: 0,
                  state: U.row,
                  inline: ""
                }, null, 8, ["state"])) : U.row.description ? (y(), N("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: U.row.description
                }, q(U.row.description), 9, Ob)) : U.row.subline ? (y(), N("span", Ab, q(U.row.subline), 1)) : K("", !0)
              ])
            ]),
            e.showFolderCol ? (y(), N("span", Rb, [
              U.row.groupName ? (y(), N("span", {
                key: 0,
                class: "wf-folder-pill",
                title: U.row.groupName
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${U.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", Pb, q(U.row.groupName), 1)
              ], 8, Db)) : (y(), N("span", Lb, "Uncategorized"))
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
                onClick: Ae((le) => M(U.row.id, le), ["stop"])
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
                  ], 10, Vb)
                ], 64))), 128)),
                U.row.preview.n > 5 ? (y(), N("span", Fb, "+" + q(U.row.preview.n - 5), 1)) : K("", !0)
              ], 10, Bb)) : (y(), N("span", zb, q(U.row.steps > 0 ? `${U.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", Hb, [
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
                  ge(" " + q(U.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            v("span", Ub, [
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
                  v("span", null, q(U.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              U.row.lastRun.cause ? (y(), N("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: U.row.lastRun.cause
              }, q(U.row.lastRun.cause), 9, qb)) : U.row.lastRun.duration || U.row.runs > 0 ? (y(), N("span", Wb, q([U.row.lastRun.duration, U.row.runs > 0 ? `${U.row.runs} run${U.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : K("", !0)
            ]),
            v("span", jb, q(U.row.updated), 1),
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
                onClick: Ae((le) => B(U.row.id, le), ["stop"])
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
          ], 42, kb))
        ], 64))), 128))
      ], 2),
      F(Qn, {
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
            v("div", Yb, [
              v("span", {
                class: "wf-pop-title",
                title: h.value.title
              }, q(h.value.title), 9, Xb),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: R
              }, "×")
            ]),
            v("div", Kb, "Assigned (" + q(h.value.labels.length) + ")", 1),
            v("div", Zb, [
              (y(!0), N(de, null, Te(h.value.labels, (U) => (y(), N("span", {
                key: U,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, q(U), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${U} from ${h.value.title}`,
                  disabled: u.value === h.value.id,
                  onClick: (le) => L(h.value, U)
                }, "×", 8, Jb)
              ]))), 128)),
              h.value.labels.length ? K("", !0) : (y(), N("span", Qb, "No labels assigned"))
            ]),
            G[26] || (G[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            F(f(ut), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": G[4] || (G[4] = (U) => c.value = U),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${h.value.title}`,
              onKeydown: [
                G[5] || (G[5] = Qe(Ae((U) => x(h.value), ["stop", "prevent"]), ["enter"])),
                Qe(Ae(R, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            k.value.length ? (y(), N("div", e1, [
              (y(!0), N(de, null, Te(k.value, (U) => (y(), N("button", {
                key: U,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === h.value.id,
                onClick: (le) => x(h.value, U)
              }, "+ " + q(U), 9, t1))), 128))
            ])) : K("", !0)
          ], 8, Gb)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      F(Qn, {
        open: g.value,
        "onUpdate:open": G[10] || (G[10] = (U) => g.value = U),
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
            v("div", o1, [
              v("div", r1, [
                v("div", i1, q($.value.title), 1),
                v("div", s1, q($.value.preview ? `${$.value.preview.n} steps · ${$.value.preview.e} connections` : $.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: H
              }, "×")
            ]),
            v("div", a1, [
              F(Jf, {
                preview: $.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": $.value.lastRun.present ? $.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", l1, [
              v("span", u1, q($.value.lastRun.title), 1),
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
          ], 8, n1)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      F(Qn, {
        open: S.value,
        "onUpdate:open": G[18] || (G[18] = (U) => S.value = U),
        anchor: m.value,
        align: "right",
        width: 216
      }, {
        default: se(() => [
          _.value ? (y(), N("div", {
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
                  s("move-to-folder", _.value.id, U.id), W();
                }
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${U.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", d1, q(U.name), 1),
                _.value.groupId === U.id ? (y(), ce(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, c1))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: G[11] || (G[11] = (U) => {
                  s("move-to-folder", _.value.id, null), W();
                })
              }, [
                G[28] || (G[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                G[29] || (G[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                _.value.groupId ? K("", !0) : (y(), ce(f(re), {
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
            _.value.preview && _.value.preview.nodes.length ? (y(), N("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: G[12] || (G[12] = (U) => M(_.value.id, { currentTarget: m.value, stopPropagation() {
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
              onClick: G[13] || (G[13] = (U) => D(_.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              F(f(re), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + q(_.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: G[14] || (G[14] = (U) => {
                s("share", _.value, m.value), W();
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
              disabled: !_.value.status.published || E.value === _.value.id,
              title: _.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: G[15] || (G[15] = (U) => J(_.value))
            }, [
              F(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, q(E.value === _.value.id ? "Exporting…" : "Export"), 1)
            ], 8, f1),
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
                s("ask-delete", _.value, m.value), W();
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
}), h1 = { class: "wf-cards-root" }, v1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], g1 = ["title"], m1 = { class: "wf-group-count" }, y1 = { class: "wf-group-summary" }, w1 = ["aria-label", "onClick"], b1 = ["aria-label", "onClick"], k1 = {
  key: 1,
  class: "wf-cards-grid"
}, _1 = ["draggable", "onDragstart", "onClick"], $1 = { class: "wf-card-canvas" }, E1 = { class: "wf-card-canvas-badges" }, x1 = {
  key: 0,
  class: "wf-canvas-badge"
}, S1 = {
  key: 1,
  class: "wf-canvas-badge"
}, C1 = { class: "wf-canvas-badge" }, N1 = { class: "wf-card-body" }, I1 = { class: "wf-card-title-row" }, T1 = ["title"], M1 = ["title"], O1 = {
  key: 2,
  class: "wf-card-desc"
}, A1 = ["title"], R1 = ["title", "disabled", "onClick"], D1 = ["disabled", "onClick"], P1 = { key: 0 }, L1 = ["title"], B1 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, V1 = ["aria-label"], F1 = { class: "wf-pop-head" }, z1 = { class: "wf-pop-title" }, H1 = { class: "wf-pop-sec" }, U1 = { class: "wf-pop-chips" }, q1 = ["onClick"], W1 = {
  key: 0,
  class: "wf-pop-empty"
}, j1 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, G1 = ["onClick"], Y1 = ["onClick"], X1 = { class: "wf-menu-grow" }, K1 = ["disabled"], Z1 = /* @__PURE__ */ Se({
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
    const r = e, o = t, i = X(null), s = X(null), a = X(""), l = X(""), c = X(null), u = j({
      get: () => i.value !== null,
      set: (x) => {
        x || (i.value = null, s.value = null);
      }
    }), d = X(null), p = X(null), h = X(""), w = j({
      get: () => d.value !== null,
      set: (x) => {
        x || (d.value = null, p.value = null);
      }
    }), b = X(null), g = X(null);
    function $(x) {
      if (!x) return null;
      for (const L of r.sections) {
        const B = L.rows.find((W) => W.id === x);
        if (B) return B;
      }
      return null;
    }
    const C = j(() => $(i.value)), E = j(() => $(d.value)), m = j(() => {
      const x = C.value;
      if (!x) return [];
      const L = new Set(x.labels.map((W) => W.toLowerCase())), B = a.value.trim().toLowerCase();
      return r.allLabels.filter((W) => !L.has(W.toLowerCase()) && (!B || W.toLowerCase().includes(B))).slice(0, 14);
    });
    function S(x) {
      if (!x.rows.length) return "Empty — drop workflows here";
      const L = x.rows.filter((W) => W.status.published).length, B = x.rows.length - L;
      return [L > 0 ? `${L} published` : "", B > 0 ? `${B} draft` : ""].filter(Boolean).join(" · ");
    }
    function _(x, L) {
      if (L.stopPropagation(), d.value = null, i.value === x) {
        i.value = null;
        return;
      }
      i.value = x, s.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null, a.value = "", qe(() => {
        const B = c.value?.$el;
        B instanceof HTMLInputElement && B.focus();
      });
    }
    async function V(x, L) {
      l.value = x, o("label-error", "");
      try {
        const B = await Al(x, L);
        o("labels-saved", x, B);
      } catch (B) {
        o("label-error", We(B, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function I(x, L) {
      const B = L ?? a.value, W = Vn(x.labels), J = Gf(W, B);
      L || (a.value = ""), J !== W && await V(x.id, J);
    }
    async function A(x, L) {
      await V(x.id, Yf(Vn(x.labels), L));
    }
    function D(x, L) {
      if (L.stopPropagation(), i.value = null, d.value === x) {
        d.value = null;
        return;
      }
      d.value = x, p.value = L.currentTarget instanceof HTMLElement ? L.currentTarget : null;
    }
    async function R(x) {
      d.value = null, h.value = x.id, o("export-error", "");
      try {
        const L = await Rl(x.id);
        ji(Pl(x.title), L);
      } catch (L) {
        o("export-error", We(L, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
      }
    }
    function M(x, L) {
      r.draggable && (b.value = x, L.dataTransfer?.setData("text/plain", x));
    }
    function H() {
      b.value = null, g.value = null;
    }
    function k(x, L) {
      !r.draggable || !b.value || (L.preventDefault(), g.value = x);
    }
    function T(x, L) {
      if (!r.draggable || x === void 0) return;
      L.preventDefault();
      const B = b.value || L.dataTransfer?.getData("text/plain") || "";
      b.value = null, g.value = null, B && o("move-to-folder", B, x);
    }
    return (x, L) => (y(), N(de, null, [
      v("div", h1, [
        (y(!0), N(de, null, Te(e.sections, (B) => (y(), N("section", {
          key: B.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (y(), N("div", {
            key: 0,
            class: Ee(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(B.key),
              "is-drag-over": g.value === B.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (W) => o("toggle-group", B.key),
            onKeydown: [
              Qe(Ae((W) => o("toggle-group", B.key), ["prevent"]), ["enter"]),
              Qe(Ae((W) => o("toggle-group", B.key), ["prevent"]), ["space"])
            ],
            onDragover: (W) => k(B.key, W),
            onDragleave: (W) => g.value === B.key && (g.value = null),
            onDrop: (W) => T(B.folderId, W)
          }, [
            F(f(re), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            v("span", {
              class: Ee(["wf-folder-dot", `wf-dot--${B.color}`]),
              "aria-hidden": "true"
            }, null, 2),
            v("span", {
              class: "wf-group-title",
              title: B.header
            }, q(B.header), 9, g1),
            v("span", m1, q(B.rows.length), 1),
            v("span", y1, q(S(B)), 1),
            B.editable && B.folderId ? (y(), N("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: L[0] || (L[0] = Ae(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${B.header}`,
                onClick: (W) => o("rename-folder", B.folderId)
              }, [
                F(f(re), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                L[15] || (L[15] = v("span", null, "Rename", -1))
              ], 8, w1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${B.header}`,
                onClick: (W) => o("delete-folder", B.folderId)
              }, [
                F(f(re), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, b1)
            ])) : K("", !0)
          ], 42, v1)) : K("", !0),
          e.collapsedKeys.has(B.key) ? K("", !0) : (y(), N("div", k1, [
            (y(!0), N(de, null, Te(B.rows, (W) => (y(), N("article", {
              key: W.id,
              class: Ee(["wf-card", {
                "kx-row-deleting": !!W.deleting_at,
                "is-dragging": b.value === W.id
              }]),
              draggable: e.draggable && !W.deleting_at,
              onDragstart: (J) => M(W.id, J),
              onDragend: H,
              onClick: (J) => !W.deleting_at && o("open", W.id)
            }, [
              v("div", $1, [
                v("div", E1, [
                  W.groupName && !e.showHeaders ? (y(), N("span", x1, [
                    v("span", {
                      class: Ee(["wf-folder-dot", `wf-dot--${W.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, q(W.groupName), 1)
                  ])) : (y(), N("span", S1, q(W.updated), 1)),
                  v("span", C1, q(W.steps) + " step" + q(W.steps === 1 ? "" : "s"), 1)
                ]),
                F(Jf, {
                  preview: W.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": W.lastRun.present ? W.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", N1, [
                v("div", I1, [
                  v("span", {
                    class: "wf-card-title",
                    title: W.title
                  }, q(W.title), 9, T1),
                  F(f(kt), {
                    class: "wf-status-tag",
                    severity: n(W.status.tone)
                  }, {
                    default: se(() => [
                      W.status.hasDraft && W.status.published ? (y(), ce(f(re), {
                        key: 0,
                        icon: "tabler:pencil",
                        class: "wf-pill-ico",
                        "aria-hidden": "true"
                      })) : K("", !0),
                      ge(" " + q(W.status.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["severity"])
                ]),
                W.deleting_at ? (y(), ce(Zf, {
                  key: 0,
                  state: W,
                  inline: ""
                }, null, 8, ["state"])) : W.description ? (y(), N("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: W.description
                }, q(W.description), 9, M1)) : W.subline ? (y(), N("p", O1, q(W.subline), 1)) : K("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: L[1] || (L[1] = Ae(() => {
                  }, ["stop"]))
                }, [
                  (y(!0), N(de, null, Te(W.labels, (J, ie) => (y(), N("span", {
                    key: J,
                    class: Ee(["wf-label-chip", ie >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: J
                    }, q(J), 9, A1)
                  ], 2))), 128)),
                  W.labels.length > 2 ? (y(), N("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: W.labels.slice(2).join(", "),
                    disabled: !!W.deleting_at || l.value === W.id,
                    onClick: Ae((J) => _(W.id, J), ["stop"])
                  }, "+" + q(W.labels.length - 2), 9, R1)) : (y(), N("button", {
                    key: 1,
                    type: "button",
                    class: Ee(["wf-label-add-inline", { "wf-label-add-inline--empty": !W.labels.length }]),
                    disabled: !!W.deleting_at || l.value === W.id,
                    onClick: Ae((J) => _(W.id, J), ["stop"])
                  }, [
                    F(f(re), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    W.labels.length ? K("", !0) : (y(), N("span", P1, "Label"))
                  ], 10, D1))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: L[2] || (L[2] = Ae(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: Ee(["wf-card-run", `wf-card-run--${W.lastRun.present ? W.lastRun.tone : "none"}`]),
                  title: W.lastRun.title
                }, [
                  F(f(re), {
                    icon: W.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, q(W.lastRun.label), 1),
                  W.runs > 0 ? (y(), N("span", B1, "· " + q(W.runs) + " run" + q(W.runs === 1 ? "" : "s"), 1)) : K("", !0)
                ], 10, L1),
                F(f(be), {
                  class: "wf-row-menu-btn",
                  disabled: !!W.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${W.title}`,
                  onClick: Ae((J) => D(W.id, J), ["stop"])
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
            ], 42, _1))), 128))
          ]))
        ]))), 128))
      ]),
      F(Qn, {
        open: u.value,
        "onUpdate:open": L[8] || (L[8] = (B) => u.value = B),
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
            v("div", F1, [
              v("span", z1, q(C.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: L[3] || (L[3] = (B) => u.value = !1)
              }, "×")
            ]),
            v("div", H1, "Assigned (" + q(C.value.labels.length) + ")", 1),
            v("div", U1, [
              (y(!0), N(de, null, Te(C.value.labels, (B) => (y(), N("span", {
                key: B,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, q(B), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (W) => A(C.value, B)
                }, "×", 8, q1)
              ]))), 128)),
              C.value.labels.length ? K("", !0) : (y(), N("span", W1, "No labels assigned"))
            ]),
            L[16] || (L[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            F(f(ut), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": L[4] || (L[4] = (B) => a.value = B),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                L[5] || (L[5] = Qe(Ae((B) => I(C.value), ["stop", "prevent"]), ["enter"])),
                L[6] || (L[6] = Qe(Ae((B) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            m.value.length ? (y(), N("div", j1, [
              (y(!0), N(de, null, Te(m.value, (B) => (y(), N("button", {
                key: B,
                type: "button",
                class: "wf-pop-chip",
                onClick: (W) => I(C.value, B)
              }, "+ " + q(B), 9, G1))), 128))
            ])) : K("", !0)
          ], 8, V1)) : K("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      F(Qn, {
        open: w.value,
        "onUpdate:open": L[14] || (L[14] = (B) => w.value = B),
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
              (y(!0), N(de, null, Te(e.folders, (B) => (y(), N("button", {
                key: B.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (W) => {
                  o("move-to-folder", E.value.id, B.id), w.value = !1;
                }
              }, [
                v("span", {
                  class: Ee(["wf-folder-dot", `wf-dot--${B.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", X1, q(B.name), 1),
                E.value.groupId === B.id ? (y(), ce(f(re), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, Y1))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: L[9] || (L[9] = (B) => {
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
              onClick: L[10] || (L[10] = (B) => {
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
              onClick: L[11] || (L[11] = (B) => R(E.value))
            }, [
              F(f(re), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, q(h.value === E.value.id ? "Exporting…" : "Export"), 1)
            ], 8, K1),
            L[24] || (L[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: L[12] || (L[12] = (B) => {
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
}), J1 = { class: "kx-modal-head-icon" }, Q1 = { class: "kx-modal-body" }, e0 = { class: "kx-field" }, t0 = { class: "kx-field" }, n0 = /* @__PURE__ */ Se({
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
        const { flowId: b } = await mw(w);
        r("open", b);
      } catch (b) {
        s.value = We(b, "Couldn’t import this Workflow.");
      } finally {
        i.value = !1;
      }
    }
    return (h, w) => (y(), ce(f(nn), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: se(() => [
        v("span", J1, [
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
        v("div", Q1, [
          v("div", e0, [
            F(f(Ky), {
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
          v("div", t0, [
            w[3] || (w[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            F(f(Ml), {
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
              ge(q(s.value), 1)
            ]),
            _: 1
          })) : K("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Es = "kickside-share";
function o0(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Qf(e, t, n, r, o) {
  if (e.innerHTML = "", !customElements.get(Es))
    try {
      await Ui(Es, { timeoutMs: 8e3 });
    } catch (p) {
      const h = p instanceof Error && p.message ? p.message : "Could not load sharing dialog.";
      return o?.(h), r(), null;
    }
  const i = document.createElement(Es);
  i.setAttribute("config", JSON.stringify(o0(t, n))), i.style.display = "block";
  let s = null, a = !1, l = !1;
  const c = () => {
    l || (l = !0, s?.disconnect(), s = null, i.removeEventListener("close", u), i.remove());
  }, u = () => {
    l || (c(), r());
  }, d = () => {
    !!i.shadowRoot?.querySelector('[role="dialog"]') ? a = !0 : a && u();
  };
  return i.addEventListener("close", u), e.appendChild(i), queueMicrotask(() => {
    l || !i.shadowRoot || (s = new MutationObserver(d), s.observe(i.shadowRoot, { childList: !0, subtree: !0 }), d());
  }), { el: i, dispose: c };
}
const r0 = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, i0 = {
  key: 0,
  class: "wf-af-pill"
}, s0 = ["aria-label", "onClick"], a0 = { class: "kx-modal-head-icon" }, l0 = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, u0 = { class: "kx-modal-head-title" }, c0 = { class: "kx-modal-body" }, d0 = { class: "kx-field" }, f0 = { class: "kx-field" }, p0 = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, h0 = ["aria-label", "aria-checked", "onClick"], v0 = { class: "kx-modal-head-icon" }, g0 = { class: "kx-modal-body" }, m0 = { class: "kx-field" }, y0 = { class: "kx-field" }, w0 = {
  key: 0,
  class: "wf-create-place"
}, b0 = { class: "kx-modal-head-icon wf-del-icon" }, k0 = { class: "kx-modal-body" }, _0 = { class: "wf-del-note" }, $0 = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, E0 = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, x0 = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, S0 = { class: "kx-empty-sub" }, C0 = {
  key: 3,
  class: "kx-empty"
}, N0 = { class: "kx-empty-ico" }, I0 = {
  key: 4,
  class: "kx-empty"
}, T0 = { class: "kx-empty-ico" }, M0 = { class: "kx-empty-sub" }, Wu = "kickside.workflows.collapsedGroups", O0 = /* @__PURE__ */ Se({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, r = kf(), o = j(() => {
      const ve = r.value || {};
      return (typeof ve.parentId == "string" ? ve.parentId : "").trim();
    });
    function i() {
      try {
        const ve = localStorage.getItem(Wu);
        if (!ve) return /* @__PURE__ */ new Set();
        const ne = JSON.parse(ve);
        return Array.isArray(ne) ? new Set(ne.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(ve) {
      try {
        localStorage.setItem(Wu, JSON.stringify([...ve]));
      } catch {
      }
    }
    const a = X([]), l = X([]), c = X(!0), u = X(""), d = X(!1), p = j(() => c.value && a.value.length === 0), h = X(""), w = X(""), b = X(""), g = X([]), $ = X(null), C = X("folder"), E = X("list"), m = X(i()), S = X(""), _ = X(""), V = X(!1), I = X(!1), A = X(!1), D = X(!1), R = X(null), M = X(""), H = X("coral"), k = X(!1), T = ["coral", "blue", "emerald", "amber", "violet", "slate"], x = X(null), L = X(null), B = X(null), W = X(null), J = X(null);
    let ie = 0;
    function fe(ve = null) {
      ie += 1;
      const ne = B.value?.getRootNode();
      W.value = ne?.activeElement instanceof HTMLElement ? ne.activeElement : null, J.value = ve;
    }
    async function Z() {
      const ve = ie, ne = W.value, he = J.value;
      await qe();
      const Ke = B.value?.getRootNode();
      await jf({
        root: Ke ?? null,
        target: ne,
        fallback: he,
        isCurrent: () => ve === ie
      }) && (ie += 1, W.value = null, J.value = null);
    }
    const ee = new Ow({
      createWorkflow: (ve, ne) => My(ve, ne),
      applyScaffold: (ve) => Rf(ve, Lw()).then(() => {
      }),
      setLabels: (ve, ne) => Al(ve, ne).then(() => {
      }),
      deleteWorkflow: (ve) => Ou(ve)
    }), te = j(() => Sw(a.value)), Y = j(() => Tw(te.value)), G = j(() => {
      const ve = /* @__PURE__ */ new Map();
      for (const ne of te.value)
        for (const he of ne.labels) {
          const Ke = he.toLowerCase(), st = ve.get(Ke);
          st ? st.count += 1 : ve.set(Ke, { label: he, count: 1 });
        }
      return [...ve.values()].sort((ne, he) => he.count - ne.count || ne.label.localeCompare(he.label, void 0, { sensitivity: "base" }));
    }), U = j(() => {
      const ve = b.value.trim().toLowerCase();
      return te.value.filter((ne) => {
        if ($.value && ne.status.filterKey !== $.value) return !1;
        if (g.value.length > 0) {
          const he = new Set(ne.labels.map((Ke) => Ke.toLowerCase()));
          for (const Ke of g.value)
            if (!he.has(Ke.toLowerCase())) return !1;
        }
        return !(ve && !`${ne.title} ${ne.description} ${ne.groupName} ${ne.labels.join(" ")} ${ne.id}`.toLowerCase().includes(ve));
      });
    }), le = j(() => !!$.value || g.value.length > 0);
    function _e(ve) {
      if (!ve.length) return "Empty — drop workflows here";
      const ne = ve.filter((Ke) => Ke.status.published).length, he = ve.length - ne;
      return [ne > 0 ? `${ne} published` : "", he > 0 ? `${he} draft` : ""].filter(Boolean).join(" · ");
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
        const ve = !b.value.trim() && !le.value;
        return Cw(U.value, l.value, ve);
      }
      return C.value === "status" ? Nw(U.value) : Mw(U.value).map((ve) => ({
        key: `label:${ve.key}`,
        folderId: void 0,
        header: ve.header,
        color: ve.key === Va ? "slate" : "coral",
        empty: ve.key === Va,
        editable: !1,
        rows: ve.rows
      }));
    }), we = j(() => !(C.value === "flat" || C.value === "folder" && l.value.length === 0)), ae = j(() => {
      if (!we.value)
        return U.value.map((ne) => ({ kind: "row", key: ne.id, row: ne }));
      const ve = [];
      for (const ne of Oe.value) {
        const he = m.value.has(ne.key);
        if (ve.push({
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
          for (const Ke of ne.rows)
            ve.push({ kind: "row", key: `${ne.key}:${Ke.id}`, row: Ke });
      }
      return ve;
    }), O = j(() => a.value.length);
    function P(ve) {
      const ne = new Set(m.value);
      ne.has(ve) ? ne.delete(ve) : ne.add(ve), m.value = ne, s(ne);
    }
    function z(ve, ne) {
      a.value = a.value.map((he) => he.id === ve ? { ...he, labels: ne } : he);
    }
    async function Q(ve, ne) {
      h.value = "";
      const he = ne ? l.value.find((st) => st.id === ne) ?? null : null, Ke = a.value;
      a.value = a.value.map(
        (st) => st.id === ve ? {
          ...st,
          group_id: ne,
          group_name: he?.name ?? void 0,
          group_color: he?.color ?? void 0
        } : st
      );
      try {
        await Sy(ve, ne);
      } catch (st) {
        a.value = Ke, h.value = We(st, "Couldn’t move this Workflow.");
      }
    }
    function oe() {
      fe(), R.value = null, M.value = "", H.value = "coral", h.value = "", D.value = !0;
    }
    function ye(ve) {
      const ne = l.value.find((he) => he.id === ve);
      ne && (fe(), R.value = ne.id, M.value = ne.name, H.value = ne.color, h.value = "", D.value = !0);
    }
    function $e() {
      D.value = !1, Z();
    }
    async function Ie() {
      const ve = M.value.trim();
      if (!(!ve || k.value)) {
        k.value = !0, h.value = "";
        try {
          if (R.value) {
            const ne = await Cy(R.value, { name: ve, color: H.value });
            l.value = l.value.map((he) => he.id === ne.id ? { ...he, ...ne } : he), a.value = a.value.map(
              (he) => he.group_id === ne.id ? { ...he, group_name: ne.name, group_color: ne.color } : he
            );
          } else {
            const ne = await Ny(ve, H.value);
            l.value = [...l.value, ne], C.value = "folder";
          }
          D.value = !1;
        } catch (ne) {
          h.value = We(ne, "Couldn’t save folder.");
        } finally {
          k.value = !1;
        }
      }
    }
    async function Ce(ve) {
      h.value = "";
      try {
        await Iy(ve), l.value = l.value.filter((ne) => ne.id !== ve), a.value = a.value.map(
          (ne) => ne.group_id === ve ? { ...ne, group_id: null, group_name: void 0, group_color: void 0 } : ne
        );
      } catch (ne) {
        h.value = We(ne, "Couldn’t delete folder.");
      }
    }
    function Me() {
      $.value = null, g.value = [];
    }
    function Re(ve) {
      g.value = g.value.filter((ne) => ne.toLowerCase() !== ve.toLowerCase());
    }
    const Be = yy();
    async function rt() {
      const ve = Be();
      c.value = !0, u.value = "";
      try {
        const ne = await Sl({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!ve()) return;
        a.value = ne, d.value = !0;
        const he = await Ty().catch(() => null);
        ve() && he && (l.value = he.groups);
      } catch (ne) {
        ve() && (u.value = We(ne, "Couldn’t load your Workflows."));
      } finally {
        ve() && (c.value = !1);
      }
    }
    const dt = j(() => !!S.value.trim() && !V.value);
    function vo() {
      fe(), S.value = "", _.value = "", h.value = "", I.value = !0;
    }
    function Wn() {
      I.value = !1, Z(), ee.pendingDraftId && ee.abandon().then(rt);
    }
    async function xn() {
      if (!I.value || V.value) return;
      const ve = S.value.trim();
      if (!ve) {
        h.value = "Name your Workflow first.";
        return;
      }
      V.value = !0, h.value = "";
      try {
        const ne = await ee.create(ve, _.value, o.value || void 0);
        I.value = !1, n("open", ne, ve);
      } catch (ne) {
        h.value = We(ne, "Couldn’t create the Workflow.");
      } finally {
        V.value = !1;
      }
    }
    const un = X(null), cn = X(!1), Sn = X(!1), Cn = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function us() {
      fe(), A.value = !0;
    }
    function cs() {
      A.value = !1, Z();
    }
    function mr(ve) {
      const ne = Array.from(B.value?.querySelectorAll("button[aria-label]") ?? []).find((he) => he.getAttribute("aria-label") === `Actions for ${ve.title}`) ?? null;
      fe(ne), Sn.value = !1, un.value = ve;
    }
    function yr() {
      Sn.value = !1, un.value = null, Z();
    }
    async function ds() {
      Sn.value && (Sn.value = !1, await qe(), B.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), ie += 1, W.value = null, J.value = null);
    }
    async function fs() {
      const ve = un.value;
      if (!(!ve || cn.value)) {
        cn.value = !0, h.value = "";
        try {
          await Ou(ve.id), ps(ve.id), await rt(), Sn.value = !0, un.value = null;
        } catch (ne) {
          h.value = We(ne, "Couldn’t delete this Workflow.");
        } finally {
          cn.value = !1;
        }
      }
    }
    let Gt = null, dn = 0, Yt = !0;
    async function go(ve) {
      const ne = Array.from(B.value?.querySelectorAll("button[aria-label]") ?? []).find((st) => st.getAttribute("aria-label") === `Actions for ${ve.title}`) ?? null;
      fe(ne), Gt?.dispose(), Gt = null;
      const he = ++dn;
      if (x.value = ve, await qe(), !Yt || he !== dn || !L.value) return;
      const Ke = await Qf(L.value, ve.id, ve.title, mo, (st) => {
        h.value = st;
      });
      if (!Yt || he !== dn || !x.value) {
        Ke?.dispose();
        return;
      }
      Gt = Ke;
    }
    function mo() {
      dn++, Gt?.dispose(), Gt = null, x.value = null, Z();
    }
    ot(() => {
      Yt = !1, dn++, Gt?.dispose(), Gt = null;
    });
    function wr(ve) {
      const ne = a.value.find((he) => he.id === ve);
      n("open", ve, ne?.title);
    }
    _f(rt);
    const { acceptDeletion: ps } = vw(a, (ve) => ve.id, void 0, rt);
    return (ve, ne) => (y(), N("div", {
      ref_key: "rootEl",
      ref: B,
      class: "wf-list kx"
    }, [
      F(eb, {
        "total-count": d.value ? O.value : null,
        "filtered-count": d.value ? U.value.length : null,
        "label-counts": G.value,
        "label-vocab": Y.value,
        q: b.value,
        "onUpdate:q": ne[0] || (ne[0] = (he) => b.value = he),
        "selected-labels": g.value,
        "onUpdate:selectedLabels": ne[1] || (ne[1] = (he) => g.value = he),
        "status-filter": $.value,
        "onUpdate:statusFilter": ne[2] || (ne[2] = (he) => $.value = he),
        "group-by": C.value,
        "onUpdate:groupBy": ne[3] || (ne[3] = (he) => C.value = he),
        "view-mode": E.value,
        "onUpdate:viewMode": ne[4] || (ne[4] = (he) => E.value = he),
        onCreateFolder: oe,
        onImport: us,
        onCreate: vo
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      le.value ? (y(), N("div", r0, [
        ne[19] || (ne[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        $.value ? (y(), N("span", i0, [
          v("span", null, "Status: " + q($.value === "published" ? "Published" : $.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: ne[5] || (ne[5] = (he) => $.value = null)
          }, "×")
        ])) : K("", !0),
        (y(!0), N(de, null, Te(g.value, (he) => (y(), N("span", {
          key: he,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + q(he), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${he}`,
            onClick: (Ke) => Re(he)
          }, "×", 8, s0)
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
        onClose: ne[6] || (ne[6] = (he) => h.value = "")
      }, {
        default: se(() => [
          ge(q(h.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      w.value ? (y(), ce(f(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: ne[7] || (ne[7] = (he) => w.value = "")
      }, {
        default: se(() => [
          ge(q(w.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      F(f(nn), {
        visible: D.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: Cn,
        "aria-label": R.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": ne[9] || (ne[9] = (he) => {
          he || $e();
        })
      }, {
        header: se(() => [
          v("span", a0, [
            F(f(re), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", l0, [
            v("div", u0, q(R.value ? "Rename folder" : "New workflow folder"), 1),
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
            disabled: !M.value.trim() || k.value,
            loading: k.value,
            onClick: Ie
          }, {
            default: se(() => [
              v("span", null, q(R.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: se(() => [
          v("div", c0, [
            v("div", d0, [
              ne[21] || (ne[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              F(f(ut), {
                modelValue: M.value,
                "onUpdate:modelValue": ne[8] || (ne[8] = (he) => M.value = he),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: Qe(Ie, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", f0, [
              ne[22] || (ne[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", p0, [
                (y(), N(de, null, Te(T, (he) => v("button", {
                  key: he,
                  type: "button",
                  class: Ee(["wf-color-opt", [`wf-dot--${he}`, H.value === he && "is-selected"]]),
                  "aria-label": he,
                  "aria-checked": H.value === he,
                  role: "radio",
                  onClick: (Ke) => H.value = he
                }, null, 10, h0)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      F(f(nn), {
        visible: I.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: Cn,
        "aria-label": "New Workflow",
        "onUpdate:visible": ne[12] || (ne[12] = (he) => {
          he || Wn();
        })
      }, {
        header: se(() => [
          v("span", v0, [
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
            onClick: Wn
          }, {
            default: se(() => [...ne[28] || (ne[28] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          F(f(be), {
            disabled: !dt.value,
            loading: V.value,
            onClick: xn
          }, {
            default: se(() => [
              V.value ? K("", !0) : (y(), ce(f(re), {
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
          v("div", g0, [
            v("div", m0, [
              ne[25] || (ne[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              F(f(ut), {
                modelValue: S.value,
                "onUpdate:modelValue": ne[10] || (ne[10] = (he) => S.value = he),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: Qe(xn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", y0, [
              ne[26] || (ne[26] = v("label", { class: "kx-field-lbl" }, [
                ge("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              F(f(ut), {
                modelValue: _.value,
                "onUpdate:modelValue": ne[11] || (ne[11] = (he) => _.value = he),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: Qe(xn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (y(), N("p", w0, [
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
      F(n0, {
        open: A.value,
        onClose: cs,
        onOpen: ne[13] || (ne[13] = (he) => n("open", he))
      }, null, 8, ["open"]),
      F(f(nn), {
        visible: !!un.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: Cn,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": ne[14] || (ne[14] = (he) => {
          he || yr();
        }),
        onAfterHide: ds
      }, {
        header: se(() => [
          v("span", b0, [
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
            onClick: yr
          }, {
            default: se(() => [...ne[33] || (ne[33] = [
              ge("Cancel", -1)
            ])]),
            _: 1
          }),
          F(f(be), {
            severity: "danger",
            disabled: cn.value,
            loading: cn.value,
            onClick: fs
          }, {
            default: se(() => [
              cn.value ? K("", !0) : (y(), ce(f(re), {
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
          v("div", k0, [
            v("p", _0, [
              ne[31] || (ne[31] = ge("Delete ", -1)),
              v("strong", null, q(un.value?.title), 1),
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
            ge(q(u.value) + " ", 1),
            F(f(be), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: rt
            })
          ]),
          _: 1
        })) : K("", !0),
        p.value ? (y(), N("div", $0, [
          v("div", E0, [
            (y(), N(de, null, Te(3, (he) => v("div", {
              key: he,
              class: "wf-list-skeleton-row"
            }, [
              F(f(Tu), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              F(f(Tu), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (y(), N("div", x0, [
          ne[35] || (ne[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", S0, q(u.value), 1),
          F(f(be), {
            label: "Retry",
            onClick: rt
          })
        ])) : !U.value.length && !b.value.trim() && !le.value ? (y(), N("div", C0, [
          v("div", N0, [
            F(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          ne[36] || (ne[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          ne[37] || (ne[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : U.value.length ? E.value === "cards" ? (y(), ce(Z1, {
          key: 5,
          sections: Oe.value,
          "collapsed-keys": m.value,
          folders: l.value,
          "all-labels": Y.value,
          draggable: C.value === "folder" && l.value.length > 0,
          "show-headers": we.value,
          onOpen: wr,
          onLabelsSaved: z,
          onLabelError: ne[15] || (ne[15] = (he) => w.value = he),
          onExportError: ne[16] || (ne[16] = (he) => h.value = he),
          onShare: go,
          onAskDelete: mr,
          onToggleGroup: P,
          onMoveToFolder: Q,
          onRenameFolder: ye,
          onDeleteFolder: Ce
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (y(), ce(p1, {
          key: 6,
          items: ae.value,
          folders: l.value,
          "all-labels": Y.value,
          "show-folder-col": C.value !== "folder" && l.value.length > 0,
          draggable: C.value === "folder" && l.value.length > 0,
          onOpen: wr,
          onLabelsSaved: z,
          onLabelError: ne[17] || (ne[17] = (he) => w.value = he),
          onExportError: ne[18] || (ne[18] = (he) => h.value = he),
          onShare: go,
          onAskDelete: mr,
          onToggleGroup: P,
          onMoveToFolder: Q,
          onRenameFolder: ye,
          onDeleteFolder: Ce
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (y(), N("div", I0, [
          v("div", T0, [
            F(f(re), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          ne[38] || (ne[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", M0, q(le.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${b.value}".`), 1),
          le.value ? (y(), ce(f(be), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Me
          })) : K("", !0)
        ]))
      ], 2),
      x.value ? (y(), N("div", {
        key: 3,
        ref_key: "shareHost",
        ref: L
      }, null, 512)) : K("", !0)
    ], 512));
  }
});
function Wo(e) {
  return $f() ? (Xr(e), !0) : !1;
}
function Jt(e) {
  return typeof e == "function" ? e() : f(e);
}
const A0 = typeof window < "u" && typeof document < "u", R0 = (e) => typeof e < "u", D0 = Object.prototype.toString, P0 = (e) => D0.call(e) === "[object Object]", L0 = () => {
};
function B0(e, t) {
  function n(...r) {
    return new Promise((o, i) => {
      Promise.resolve(e(() => t.apply(this, r), { fn: t, thisArg: this, args: r })).then(o).catch(i);
    });
  }
  return n;
}
const ep = (e) => e();
function V0(e = ep) {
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
function ju(e, t = !1, n = "Timeout") {
  return new Promise((r, o) => {
    setTimeout(t ? () => o(n) : r, e);
  });
}
function F0(e, t, n = {}) {
  const {
    eventFilter: r = ep,
    ...o
  } = n;
  return Ne(
    e,
    B0(
      r,
      t
    ),
    o
  );
}
function Xn(e, t, n = {}) {
  const {
    eventFilter: r,
    ...o
  } = n, { eventFilter: i, pause: s, resume: a, isActive: l } = V0(r);
  return { stop: F0(
    e,
    t,
    {
      ...o,
      eventFilter: i
    }
  ), pause: s, resume: a, isActive: l };
}
function z0(e, t = {}) {
  if (!$l(e))
    return fy(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const r in e.value)
    n[r] = py(() => ({
      get() {
        return e.value[r];
      },
      set(o) {
        var i;
        if ((i = Jt(t.replaceRef)) != null ? i : !0)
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
function Fa(e, t = !1) {
  function n(d, { flush: p = "sync", deep: h = !1, timeout: w, throwOnTimeout: b } = {}) {
    let g = null;
    const C = [new Promise((E) => {
      g = Ne(
        e,
        (m) => {
          d(m) !== t && (g?.(), E(m));
        },
        {
          flush: p,
          deep: h,
          immediate: !0
        }
      );
    })];
    return w != null && C.push(
      ju(w, b).then(() => Jt(e)).finally(() => g?.())
    ), Promise.race(C);
  }
  function r(d, p) {
    if (!$l(d))
      return n((m) => m === d, p);
    const { flush: h = "sync", deep: w = !1, timeout: b, throwOnTimeout: g } = p ?? {};
    let $ = null;
    const E = [new Promise((m) => {
      $ = Ne(
        [e, d],
        ([S, _]) => {
          t !== (S === _) && ($?.(), m(S));
        },
        {
          flush: h,
          deep: w,
          immediate: !0
        }
      );
    })];
    return b != null && E.push(
      ju(b, g).then(() => Jt(e)).finally(() => ($?.(), Jt(e)))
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
      return w.includes(d) || w.includes(Jt(d));
    }, p);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, p) {
    let h = -1;
    return n(() => (h += 1, h >= d), p);
  }
  return Array.isArray(Jt(e)) ? {
    toMatch: n,
    toContains: l,
    changed: c,
    changedTimes: u,
    get not() {
      return Fa(e, !t);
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
      return Fa(e, !t);
    }
  };
}
function za(e) {
  return Fa(e);
}
function H0(e) {
  var t;
  const n = Jt(e);
  return (t = n?.$el) != null ? t : n;
}
const tp = A0 ? window : void 0;
function np(...e) {
  let t, n, r, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, r, o] = e, t = tp) : [t, n, r, o] = e, !t)
    return L0;
  Array.isArray(n) || (n = [n]), Array.isArray(r) || (r = [r]);
  const i = [], s = () => {
    i.forEach((u) => u()), i.length = 0;
  }, a = (u, d, p, h) => (u.addEventListener(d, p, h), () => u.removeEventListener(d, p, h)), l = Ne(
    () => [H0(t), Jt(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const p = P0(d) ? { ...d } : d;
      i.push(
        ...n.flatMap((h) => r.map((w) => a(u, h, w, p)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), s();
  };
  return Wo(c), c;
}
function U0(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Gu(...e) {
  let t, n, r = {};
  e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = tp,
    eventName: i = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = r, l = U0(t);
  return np(o, i, (u) => {
    u.repeat && Jt(a) || l(u) && n(u);
  }, s);
}
function q0(e) {
  return JSON.parse(JSON.stringify(e));
}
function xs(e, t, n, r = {}) {
  var o, i, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: p
  } = r, h = qn(), w = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (i = h?.proxy) == null ? void 0 : i.$emit) == null ? void 0 : s.bind(h?.proxy));
  let b = c;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const g = (E) => a ? typeof a == "function" ? a(E) : q0(E) : E, $ = () => R0(e[t]) ? g(e[t]) : d, C = (E) => {
    p ? p(E) && w(b, E) : w(b, E);
  };
  if (l) {
    const E = $(), m = X(E);
    let S = !1;
    return Ne(
      () => e[t],
      (_) => {
        S || (S = !0, m.value = g(_), qe(() => S = !1));
      }
    ), Ne(
      m,
      (_) => {
        !S && (_ !== e[t] || u) && C(_);
      },
      { deep: u }
    ), m;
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
var W0 = { value: () => {
} };
function Gi() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r))
      throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new Jr(n);
}
function Jr(e) {
  this._ = e;
}
function j0(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
Jr.prototype = Gi.prototype = {
  constructor: Jr,
  on: function(e, t) {
    var n = this._, r = j0(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; )
        if ((o = (e = r[i]).type) && (o = G0(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type)
        n[o] = Yu(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = Yu(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new Jr(e);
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
function G0(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Yu(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = W0, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Ha = "http://www.w3.org/1999/xhtml";
const Xu = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Ha,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Yi(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Xu.hasOwnProperty(t) ? { space: Xu[t], local: e } : e;
}
function Y0(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Ha && t.documentElement.namespaceURI === Ha ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function X0(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function op(e) {
  var t = Yi(e);
  return (t.local ? X0 : Y0)(t);
}
function K0() {
}
function Ll(e) {
  return e == null ? K0 : function() {
    return this.querySelector(e);
  };
}
function Z0(e) {
  typeof e != "function" && (e = Ll(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new mt(r, this._parents);
}
function J0(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Q0() {
  return [];
}
function rp(e) {
  return e == null ? Q0 : function() {
    return this.querySelectorAll(e);
  };
}
function ek(e) {
  return function() {
    return J0(e.apply(this, arguments));
  };
}
function tk(e) {
  typeof e == "function" ? e = ek(e) : e = rp(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new mt(r, o);
}
function ip(e) {
  return function() {
    return this.matches(e);
  };
}
function sp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var nk = Array.prototype.find;
function ok(e) {
  return function() {
    return nk.call(this.children, e);
  };
}
function rk() {
  return this.firstElementChild;
}
function ik(e) {
  return this.select(e == null ? rk : ok(typeof e == "function" ? e : sp(e)));
}
var sk = Array.prototype.filter;
function ak() {
  return Array.from(this.children);
}
function lk(e) {
  return function() {
    return sk.call(this.children, e);
  };
}
function uk(e) {
  return this.selectAll(e == null ? ak : lk(typeof e == "function" ? e : sp(e)));
}
function ck(e) {
  typeof e != "function" && (e = ip(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new mt(r, this._parents);
}
function ap(e) {
  return new Array(e.length);
}
function dk() {
  return new mt(this._enter || this._groups.map(ap), this._parents);
}
function yi(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
yi.prototype = {
  constructor: yi,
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
function fk(e) {
  return function() {
    return e;
  };
}
function pk(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new yi(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function hk(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new yi(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function vk(e) {
  return e.__data__;
}
function gk(e, t) {
  if (!arguments.length)
    return Array.from(this, vk);
  var n = t ? hk : pk, r = this._parents, o = this._groups;
  typeof e != "function" && (e = fk(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = mk(e.call(u, u && u.__data__, c, r)), w = h.length, b = a[c] = new Array(w), g = s[c] = new Array(w), $ = l[c] = new Array(p);
    n(u, d, b, g, $, h, t);
    for (var C = 0, E = 0, m, S; C < w; ++C)
      if (m = b[C]) {
        for (C >= E && (E = C + 1); !(S = g[E]) && ++E < w; )
          ;
        m._next = S || null;
      }
  }
  return s = new mt(s, r), s._enter = a, s._exit = l, s;
}
function mk(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function yk() {
  return new mt(this._exit || this._groups.map(ap), this._parents);
}
function wk(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function bk(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (p[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new mt(a, this._parents);
}
function kk() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function _k(e) {
  e || (e = $k);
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
function $k(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Ek() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function xk() {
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
function Ck() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function Nk() {
  return !this.node();
}
function Ik(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function Tk(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Mk(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Ok(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Ak(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Rk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Dk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Pk(e, t) {
  var n = Yi(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Mk : Tk : typeof t == "function" ? n.local ? Dk : Rk : n.local ? Ak : Ok)(n, t));
}
function lp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Lk(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Bk(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Vk(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function Fk(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Lk : typeof t == "function" ? Vk : Bk)(e, t, n ?? "")) : so(this.node(), e);
}
function so(e, t) {
  return e.style.getPropertyValue(t) || lp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function zk(e) {
  return function() {
    delete this[e];
  };
}
function Hk(e, t) {
  return function() {
    this[e] = t;
  };
}
function Uk(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function qk(e, t) {
  return arguments.length > 1 ? this.each((t == null ? zk : typeof t == "function" ? Uk : Hk)(e, t)) : this.node()[e];
}
function up(e) {
  return e.trim().split(/^|\s+/);
}
function Bl(e) {
  return e.classList || new cp(e);
}
function cp(e) {
  this._node = e, this._names = up(e.getAttribute("class") || "");
}
cp.prototype = {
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
function dp(e, t) {
  for (var n = Bl(e), r = -1, o = t.length; ++r < o; )
    n.add(t[r]);
}
function fp(e, t) {
  for (var n = Bl(e), r = -1, o = t.length; ++r < o; )
    n.remove(t[r]);
}
function Wk(e) {
  return function() {
    dp(this, e);
  };
}
function jk(e) {
  return function() {
    fp(this, e);
  };
}
function Gk(e, t) {
  return function() {
    (t.apply(this, arguments) ? dp : fp)(this, e);
  };
}
function Yk(e, t) {
  var n = up(e + "");
  if (arguments.length < 2) {
    for (var r = Bl(this.node()), o = -1, i = n.length; ++o < i; )
      if (!r.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Gk : t ? Wk : jk)(n, t));
}
function Xk() {
  this.textContent = "";
}
function Kk(e) {
  return function() {
    this.textContent = e;
  };
}
function Zk(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Jk(e) {
  return arguments.length ? this.each(e == null ? Xk : (typeof e == "function" ? Zk : Kk)(e)) : this.node().textContent;
}
function Qk() {
  this.innerHTML = "";
}
function e_(e) {
  return function() {
    this.innerHTML = e;
  };
}
function t_(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function n_(e) {
  return arguments.length ? this.each(e == null ? Qk : (typeof e == "function" ? t_ : e_)(e)) : this.node().innerHTML;
}
function o_() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function r_() {
  return this.each(o_);
}
function i_() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function s_() {
  return this.each(i_);
}
function a_(e) {
  var t = typeof e == "function" ? e : op(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function l_() {
  return null;
}
function u_(e, t) {
  var n = typeof e == "function" ? e : op(e), r = t == null ? l_ : typeof t == "function" ? t : Ll(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function c_() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function d_() {
  return this.each(c_);
}
function f_() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function p_() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function h_(e) {
  return this.select(e ? p_ : f_);
}
function v_(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function g_(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function m_(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function y_(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function w_(e, t, n) {
  return function() {
    var r = this.__on, o, i = g_(t);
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
function b_(e, t, n) {
  var r = m_(e + ""), o, i = r.length, s;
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
  for (a = t ? w_ : y_, o = 0; o < i; ++o)
    this.each(a(r[o], t, n));
  return this;
}
function pp(e, t, n) {
  var r = lp(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function k_(e, t) {
  return function() {
    return pp(this, e, t);
  };
}
function __(e, t) {
  return function() {
    return pp(this, e, t.apply(this, arguments));
  };
}
function $_(e, t) {
  return this.each((typeof t == "function" ? __ : k_)(e, t));
}
function* E_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var hp = [null];
function mt(e, t) {
  this._groups = e, this._parents = t;
}
function ur() {
  return new mt([[document.documentElement]], hp);
}
function x_() {
  return this;
}
mt.prototype = ur.prototype = {
  constructor: mt,
  select: Z0,
  selectAll: tk,
  selectChild: ik,
  selectChildren: uk,
  filter: ck,
  data: gk,
  enter: dk,
  exit: yk,
  join: wk,
  merge: bk,
  selection: x_,
  order: kk,
  sort: _k,
  call: Ek,
  nodes: xk,
  node: Sk,
  size: Ck,
  empty: Nk,
  each: Ik,
  attr: Pk,
  style: Fk,
  property: qk,
  classed: Yk,
  text: Jk,
  html: n_,
  raise: r_,
  lower: s_,
  append: a_,
  insert: u_,
  remove: d_,
  clone: h_,
  datum: v_,
  on: b_,
  dispatch: $_,
  [Symbol.iterator]: E_
};
function xt(e) {
  return typeof e == "string" ? new mt([[document.querySelector(e)]], [document.documentElement]) : new mt([[e]], hp);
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
const C_ = { passive: !1 }, jo = { capture: !0, passive: !1 };
function Ss(e) {
  e.stopImmediatePropagation();
}
function eo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function vp(e) {
  var t = e.document.documentElement, n = xt(e).on("dragstart.drag", eo, jo);
  "onselectstart" in t ? n.on("selectstart.drag", eo, jo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function gp(e, t) {
  var n = e.document.documentElement, r = xt(e).on("dragstart.drag", null);
  t && (r.on("click.drag", eo, jo), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Mr = (e) => () => e;
function Ua(e, {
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
Ua.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function N_(e) {
  return !e.ctrlKey && !e.button;
}
function I_() {
  return this.parentNode;
}
function T_(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function M_() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function O_() {
  var e = N_, t = I_, n = T_, r = M_, o = {}, i = Gi("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(m) {
    m.on("mousedown.drag", h).filter(r).on("touchstart.drag", g).on("touchmove.drag", $, C_).on("touchend.drag touchcancel.drag", C).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, S) {
    if (!(u || !e.call(this, m, S))) {
      var _ = E(this, t.call(this, m, S), m, S, "mouse");
      _ && (xt(m.view).on("mousemove.drag", w, jo).on("mouseup.drag", b, jo), vp(m.view), Ss(m), c = !1, a = m.clientX, l = m.clientY, _("start", m));
    }
  }
  function w(m) {
    if (eo(m), !c) {
      var S = m.clientX - a, _ = m.clientY - l;
      c = S * S + _ * _ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    xt(m.view).on("mousemove.drag mouseup.drag", null), gp(m.view, c), eo(m), o.mouse("end", m);
  }
  function g(m, S) {
    if (e.call(this, m, S)) {
      var _ = m.changedTouches, V = t.call(this, m, S), I = _.length, A, D;
      for (A = 0; A < I; ++A)
        (D = E(this, V, m, S, _[A].identifier, _[A])) && (Ss(m), D("start", m, _[A]));
    }
  }
  function $(m) {
    var S = m.changedTouches, _ = S.length, V, I;
    for (V = 0; V < _; ++V)
      (I = o[S[V].identifier]) && (eo(m), I("drag", m, S[V]));
  }
  function C(m) {
    var S = m.changedTouches, _ = S.length, V, I;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), V = 0; V < _; ++V)
      (I = o[S[V].identifier]) && (Ss(m), I("end", m, S[V]));
  }
  function E(m, S, _, V, I, A) {
    var D = i.copy(), R = At(A || _, S), M, H, k;
    if ((k = n.call(m, new Ua("beforestart", {
      sourceEvent: _,
      target: p,
      identifier: I,
      active: s,
      x: R[0],
      y: R[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), V)) != null)
      return M = k.x - R[0] || 0, H = k.y - R[1] || 0, function T(x, L, B) {
        var W = R, J;
        switch (x) {
          case "start":
            o[I] = T, J = s++;
            break;
          case "end":
            delete o[I], --s;
          case "drag":
            R = At(B || L, S), J = s;
            break;
        }
        D.call(
          x,
          m,
          new Ua(x, {
            sourceEvent: L,
            subject: k,
            target: p,
            identifier: I,
            active: J,
            x: R[0] + M,
            y: R[1] + H,
            dx: R[0] - W[0],
            dy: R[1] - W[1],
            dispatch: D
          }),
          V
        );
      };
  }
  return p.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Mr(!!m), p) : e;
  }, p.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Mr(m), p) : t;
  }, p.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Mr(m), p) : n;
  }, p.touchable = function(m) {
    return arguments.length ? (r = typeof m == "function" ? m : Mr(!!m), p) : r;
  }, p.on = function() {
    var m = i.on.apply(i, arguments);
    return m === i ? p : m;
  }, p.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, p) : Math.sqrt(d);
  }, p;
}
function Vl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function mp(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t)
    n[r] = t[r];
  return n;
}
function cr() {
}
var Go = 0.7, wi = 1 / Go, to = "\\s*([+-]?\\d+)\\s*", Yo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", zt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", A_ = /^#([0-9a-f]{3,8})$/, R_ = new RegExp(`^rgb\\(${to},${to},${to}\\)$`), D_ = new RegExp(`^rgb\\(${zt},${zt},${zt}\\)$`), P_ = new RegExp(`^rgba\\(${to},${to},${to},${Yo}\\)$`), L_ = new RegExp(`^rgba\\(${zt},${zt},${zt},${Yo}\\)$`), B_ = new RegExp(`^hsl\\(${Yo},${zt},${zt}\\)$`), V_ = new RegExp(`^hsla\\(${Yo},${zt},${zt},${Yo}\\)$`), Ku = {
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
Vl(cr, Fn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Zu,
  // Deprecated! Use color.formatHex.
  formatHex: Zu,
  formatHex8: F_,
  formatHsl: z_,
  formatRgb: Ju,
  toString: Ju
});
function Zu() {
  return this.rgb().formatHex();
}
function F_() {
  return this.rgb().formatHex8();
}
function z_() {
  return yp(this).formatHsl();
}
function Ju() {
  return this.rgb().formatRgb();
}
function Fn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = A_.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Qu(t) : n === 3 ? new vt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Or(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Or(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = R_.exec(e)) ? new vt(t[1], t[2], t[3], 1) : (t = D_.exec(e)) ? new vt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = P_.exec(e)) ? Or(t[1], t[2], t[3], t[4]) : (t = L_.exec(e)) ? Or(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = B_.exec(e)) ? nc(t[1], t[2] / 100, t[3] / 100, 1) : (t = V_.exec(e)) ? nc(t[1], t[2] / 100, t[3] / 100, t[4]) : Ku.hasOwnProperty(e) ? Qu(Ku[e]) : e === "transparent" ? new vt(NaN, NaN, NaN, 0) : null;
}
function Qu(e) {
  return new vt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Or(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new vt(e, t, n, r);
}
function H_(e) {
  return e instanceof cr || (e = Fn(e)), e ? (e = e.rgb(), new vt(e.r, e.g, e.b, e.opacity)) : new vt();
}
function qa(e, t, n, r) {
  return arguments.length === 1 ? H_(e) : new vt(e, t, n, r ?? 1);
}
function vt(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Vl(vt, qa, mp(cr, {
  brighter(e) {
    return e = e == null ? wi : Math.pow(wi, e), new vt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Go : Math.pow(Go, e), new vt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new vt(Dn(this.r), Dn(this.g), Dn(this.b), bi(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: ec,
  // Deprecated! Use color.formatHex.
  formatHex: ec,
  formatHex8: U_,
  formatRgb: tc,
  toString: tc
}));
function ec() {
  return `#${An(this.r)}${An(this.g)}${An(this.b)}`;
}
function U_() {
  return `#${An(this.r)}${An(this.g)}${An(this.b)}${An((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function tc() {
  const e = bi(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Dn(this.r)}, ${Dn(this.g)}, ${Dn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function bi(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Dn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function An(e) {
  return e = Dn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function nc(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new St(e, t, n, r);
}
function yp(e) {
  if (e instanceof St)
    return new St(e.h, e.s, e.l, e.opacity);
  if (e instanceof cr || (e = Fn(e)), !e)
    return new St();
  if (e instanceof St)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new St(s, a, l, e.opacity);
}
function q_(e, t, n, r) {
  return arguments.length === 1 ? yp(e) : new St(e, t, n, r ?? 1);
}
function St(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Vl(St, q_, mp(cr, {
  brighter(e) {
    return e = e == null ? wi : Math.pow(wi, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Go : Math.pow(Go, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new vt(
      Cs(e >= 240 ? e - 240 : e + 120, o, r),
      Cs(e, o, r),
      Cs(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new St(oc(this.h), Ar(this.s), Ar(this.l), bi(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = bi(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${oc(this.h)}, ${Ar(this.s) * 100}%, ${Ar(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function oc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Ar(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Cs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Fl = (e) => () => e;
function W_(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function j_(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function G_(e) {
  return (e = +e) == 1 ? wp : function(t, n) {
    return n - t ? j_(t, n, e) : Fl(isNaN(t) ? n : t);
  };
}
function wp(e, t) {
  var n = t - e;
  return n ? W_(e, n) : Fl(isNaN(e) ? t : e);
}
const ki = (function e(t) {
  var n = G_(t);
  function r(o, i) {
    var s = n((o = qa(o)).r, (i = qa(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = wp(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function Y_(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), o;
  return function(i) {
    for (o = 0; o < n; ++o)
      r[o] = e[o] * (1 - i) + t[o] * i;
    return r;
  };
}
function X_(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function K_(e, t) {
  var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, o = new Array(r), i = new Array(n), s;
  for (s = 0; s < r; ++s)
    o[s] = Lo(e[s], t[s]);
  for (; s < n; ++s)
    i[s] = t[s];
  return function(a) {
    for (s = 0; s < r; ++s)
      i[s] = o[s](a);
    return i;
  };
}
function Z_(e, t) {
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
function J_(e, t) {
  var n = {}, r = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = Lo(e[o], t[o]) : r[o] = t[o];
  return function(i) {
    for (o in n)
      r[o] = n[o](i);
    return r;
  };
}
var Wa = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ns = new RegExp(Wa.source, "g");
function Q_(e) {
  return function() {
    return e;
  };
}
function e$(e) {
  return function(t) {
    return e(t) + "";
  };
}
function bp(e, t) {
  var n = Wa.lastIndex = Ns.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = Wa.exec(e)) && (o = Ns.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Dt(r, o) })), n = Ns.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? e$(l[0].x) : Q_(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Lo(e, t) {
  var n = typeof t, r;
  return t == null || n === "boolean" ? Fl(t) : (n === "number" ? Dt : n === "string" ? (r = Fn(t)) ? (t = r, ki) : bp : t instanceof Fn ? ki : t instanceof Date ? Z_ : X_(t) ? Y_ : Array.isArray(t) ? K_ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? J_ : Dt)(e, t);
}
var rc = 180 / Math.PI, ja = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function kp(e, t, n, r, o, i) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * r) && (n -= e * l, r -= t * l), (a = Math.sqrt(n * n + r * r)) && (n /= a, r /= a, l /= a), e * r < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * rc,
    skewX: Math.atan(l) * rc,
    scaleX: s,
    scaleY: a
  };
}
var Rr;
function t$(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ja : kp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function n$(e) {
  return e == null || (Rr || (Rr = document.createElementNS("http://www.w3.org/2000/svg", "g")), Rr.setAttribute("transform", e), !(e = Rr.transform.baseVal.consolidate())) ? ja : (e = e.matrix, kp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function _p(e, t, n, r) {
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
      for (var w = -1, b = p.length, g; ++w < b; )
        d[(g = p[w]).i] = g.x(h);
      return d.join("");
    };
  };
}
var o$ = _p(t$, "px, ", "px)", "deg)"), r$ = _p(n$, ", ", ")", ")"), i$ = 1e-12;
function ic(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function s$(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function a$(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Qr = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], d = s[1], p = s[2], h = u - a, w = d - l, b = h * h + w * w, g, $;
    if (b < i$)
      $ = Math.log(p / c) / t, g = function(V) {
        return [
          a + V * h,
          l + V * w,
          c * Math.exp(t * V * $)
        ];
      };
    else {
      var C = Math.sqrt(b), E = (p * p - c * c + r * b) / (2 * c * n * C), m = (p * p - c * c - r * b) / (2 * p * n * C), S = Math.log(Math.sqrt(E * E + 1) - E), _ = Math.log(Math.sqrt(m * m + 1) - m);
      $ = (_ - S) / t, g = function(V) {
        var I = V * $, A = ic(S), D = c / (n * C) * (A * a$(t * I + S) - s$(S));
        return [
          a + D * h,
          l + D * w,
          c * A / ic(t * I + S)
        ];
      };
    }
    return g.duration = $ * 1e3 * t / Math.SQRT2, g;
  }
  return o.rho = function(i) {
    var s = Math.max(1e-3, +i), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var ao = 0, To = 0, xo = 0, $p = 1e3, _i, Mo, $i = 0, zn = 0, Xi = 0, Xo = typeof performance == "object" && performance.now ? performance : Date, Ep = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function zl() {
  return zn || (Ep(l$), zn = Xo.now() + Xi);
}
function l$() {
  zn = 0;
}
function Ei() {
  this._call = this._time = this._next = null;
}
Ei.prototype = xp.prototype = {
  constructor: Ei,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? zl() : +n) + (t == null ? 0 : +t), !this._next && Mo !== this && (Mo ? Mo._next = this : _i = this, Mo = this), this._call = e, this._time = n, Ga();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ga());
  }
};
function xp(e, t, n) {
  var r = new Ei();
  return r.restart(e, t, n), r;
}
function u$() {
  zl(), ++ao;
  for (var e = _i, t; e; )
    (t = zn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --ao;
}
function sc() {
  zn = ($i = Xo.now()) + Xi, ao = To = 0;
  try {
    u$();
  } finally {
    ao = 0, d$(), zn = 0;
  }
}
function c$() {
  var e = Xo.now(), t = e - $i;
  t > $p && (Xi -= t, $i = e);
}
function d$() {
  for (var e, t = _i, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : _i = n);
  Mo = e, Ga(r);
}
function Ga(e) {
  if (!ao) {
    To && (To = clearTimeout(To));
    var t = e - zn;
    t > 24 ? (e < 1 / 0 && (To = setTimeout(sc, e - Xo.now() - Xi)), xo && (xo = clearInterval(xo))) : (xo || ($i = Xo.now(), xo = setInterval(c$, $p)), ao = 1, Ep(sc));
  }
}
function ac(e, t, n) {
  var r = new Ei();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var f$ = Gi("start", "end", "cancel", "interrupt"), p$ = [], Sp = 0, lc = 1, Ya = 2, ei = 3, uc = 4, Xa = 5, ti = 6;
function Ki(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  h$(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: f$,
    tween: p$,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Sp
  });
}
function Hl(e, t) {
  var n = Mt(e, t);
  if (n.state > Sp)
    throw new Error("too late; already scheduled");
  return n;
}
function Wt(e, t) {
  var n = Mt(e, t);
  if (n.state > ei)
    throw new Error("too late; already running");
  return n;
}
function Mt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function h$(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = xp(i, 0, n.time);
  function i(c) {
    n.state = lc, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== lc)
      return l();
    for (u in r)
      if (h = r[u], h.name === n.name) {
        if (h.state === ei)
          return ac(s);
        h.state === uc ? (h.state = ti, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete r[u]) : +u < t && (h.state = ti, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete r[u]);
      }
    if (ac(function() {
      n.state === ei && (n.state = uc, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = Ya, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ya) {
      for (n.state = ei, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Xa, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === Xa && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = ti, n.timer.stop(), delete r[t];
    for (var c in r)
      return;
    delete e.__transition;
  }
}
function ni(e, t) {
  var n = e.__transition, r, o, i = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((r = n[s]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > Ya && r.state < Xa, r.state = ti, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function v$(e) {
  return this.each(function() {
    ni(this, e);
  });
}
function g$(e, t) {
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
function m$(e, t, n) {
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
function y$(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = Mt(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? g$ : m$)(n, e, t));
}
function Ul(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = Wt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Mt(o, r).value[t];
  };
}
function Cp(e, t) {
  var n;
  return (typeof t == "number" ? Dt : t instanceof Fn ? ki : (n = Fn(t)) ? (t = n, ki) : bp)(e, t);
}
function w$(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function b$(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function k$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function _$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function $$(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function E$(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function x$(e, t) {
  var n = Yi(e), r = n === "transform" ? r$ : Cp;
  return this.attrTween(e, typeof t == "function" ? (n.local ? E$ : $$)(n, r, Ul(this, "attr." + e, t)) : t == null ? (n.local ? b$ : w$)(n) : (n.local ? _$ : k$)(n, r, t));
}
function S$(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function C$(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function N$(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && C$(e, i)), n;
  }
  return o._value = t, o;
}
function I$(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && S$(e, i)), n;
  }
  return o._value = t, o;
}
function T$(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var r = Yi(e);
  return this.tween(n, (r.local ? N$ : I$)(r, t));
}
function M$(e, t) {
  return function() {
    Hl(this, e).delay = +t.apply(this, arguments);
  };
}
function O$(e, t) {
  return t = +t, function() {
    Hl(this, e).delay = t;
  };
}
function A$(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? M$ : O$)(t, e)) : Mt(this.node(), t).delay;
}
function R$(e, t) {
  return function() {
    Wt(this, e).duration = +t.apply(this, arguments);
  };
}
function D$(e, t) {
  return t = +t, function() {
    Wt(this, e).duration = t;
  };
}
function P$(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? R$ : D$)(t, e)) : Mt(this.node(), t).duration;
}
function L$(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Wt(this, e).ease = t;
  };
}
function B$(e) {
  var t = this._id;
  return arguments.length ? this.each(L$(t, e)) : Mt(this.node(), t).ease;
}
function V$(e, t) {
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
  return this.each(V$(this._id, e));
}
function z$(e) {
  typeof e != "function" && (e = ip(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new sn(r, this._parents, this._name, this._id);
}
function H$(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < r; ++a)
    s[a] = t[a];
  return new sn(s, this._parents, this._name, this._id);
}
function U$(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function q$(e, t, n) {
  var r, o, i = U$(t) ? Hl : Wt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function W$(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Mt(this.node(), n).on.on(e) : this.each(q$(n, e, t));
}
function j$(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function G$() {
  return this.on("end.remove", j$(this._id));
}
function Y$(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ll(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, Ki(c[p], t, n, p, c, Mt(u, n)));
  return new sn(i, this._parents, t, n);
}
function X$(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = rp(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, w = Mt(u, n), b = 0, g = p.length; b < g; ++b)
          (h = p[b]) && Ki(h, t, n, b, p, w);
        i.push(p), s.push(u);
      }
  return new sn(i, s, t, n);
}
var K$ = ur.prototype.constructor;
function Z$() {
  return new K$(this._groups, this._parents);
}
function J$(e, t) {
  var n, r, o;
  return function() {
    var i = so(this, e), s = (this.style.removeProperty(e), so(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Np(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Q$(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = so(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function eE(e, t, n) {
  var r, o, i;
  return function() {
    var s = so(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), so(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function tE(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = Wt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Np(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function nE(e, t, n) {
  var r = (e += "") == "transform" ? o$ : Cp;
  return t == null ? this.styleTween(e, J$(e, r)).on("end.style." + e, Np(e)) : typeof t == "function" ? this.styleTween(e, eE(e, r, Ul(this, "style." + e, t))).each(tE(this._id, e)) : this.styleTween(e, Q$(e, r, t), n).on("end.style." + e, null);
}
function oE(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function rE(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && oE(e, s, n)), r;
  }
  return i._value = t, i;
}
function iE(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2)
    return (r = this.tween(r)) && r._value;
  if (t == null)
    return this.tween(r, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(r, rE(e, t, n ?? ""));
}
function sE(e) {
  return function() {
    this.textContent = e;
  };
}
function aE(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function lE(e) {
  return this.tween("text", typeof e == "function" ? aE(Ul(this, "text", e)) : sE(e == null ? "" : e + ""));
}
function uE(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function cE(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && uE(o)), t;
  }
  return r._value = e, r;
}
function dE(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, cE(e));
}
function fE() {
  for (var e = this._name, t = this._id, n = Ip(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = Mt(l, t);
        Ki(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new sn(r, this._parents, e, n);
}
function pE() {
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
var hE = 0;
function sn(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Ip() {
  return ++hE;
}
var Kt = ur.prototype;
sn.prototype = {
  constructor: sn,
  select: Y$,
  selectAll: X$,
  selectChild: Kt.selectChild,
  selectChildren: Kt.selectChildren,
  filter: z$,
  merge: H$,
  selection: Z$,
  transition: fE,
  call: Kt.call,
  nodes: Kt.nodes,
  node: Kt.node,
  size: Kt.size,
  empty: Kt.empty,
  each: Kt.each,
  on: W$,
  attr: x$,
  attrTween: T$,
  style: nE,
  styleTween: iE,
  text: lE,
  textTween: dE,
  remove: G$,
  tween: y$,
  delay: A$,
  duration: P$,
  ease: B$,
  easeVarying: F$,
  end: pE,
  [Symbol.iterator]: Kt[Symbol.iterator]
};
function vE(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var gE = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: vE
};
function mE(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function yE(e) {
  var t, n;
  e instanceof sn ? (t = e._id, e = e._name) : (t = Ip(), (n = gE).time = zl(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && Ki(l, e, t, c, s, n || mE(l, t));
  return new sn(r, this._parents, e, t);
}
ur.prototype.interrupt = v$;
ur.prototype.transition = yE;
const Dr = (e) => () => e;
function wE(e, {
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
var lo = new Qt(1, 0, 0);
Qt.prototype;
function Is(e) {
  e.stopImmediatePropagation();
}
function So(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function bE(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function kE() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function cc() {
  return this.__zoom || lo;
}
function _E(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function $E() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function EE(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function xE() {
  var e = bE, t = kE, n = EE, r = _E, o = $E, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Qr, c = Gi("start", "zoom", "end"), u, d, p, h = 500, w = 150, b = 0, g = 10;
  function $(k) {
    k.property("__zoom", cc).on("wheel.zoom", I, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", R).on("touchmove.zoom", M).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  $.transform = function(k, T, x, L) {
    var B = k.selection ? k.selection() : k;
    B.property("__zoom", cc), k !== B ? S(k, T, x, L) : B.interrupt().each(function() {
      _(this, arguments).event(L).start().zoom(null, typeof T == "function" ? T.apply(this, arguments) : T).end();
    });
  }, $.scaleBy = function(k, T, x, L) {
    $.scaleTo(k, function() {
      var B = this.__zoom.k, W = typeof T == "function" ? T.apply(this, arguments) : T;
      return B * W;
    }, x, L);
  }, $.scaleTo = function(k, T, x, L) {
    $.transform(k, function() {
      var B = t.apply(this, arguments), W = this.__zoom, J = x == null ? m(B) : typeof x == "function" ? x.apply(this, arguments) : x, ie = W.invert(J), fe = typeof T == "function" ? T.apply(this, arguments) : T;
      return n(E(C(W, fe), J, ie), B, s);
    }, x, L);
  }, $.translateBy = function(k, T, x, L) {
    $.transform(k, function() {
      return n(this.__zoom.translate(
        typeof T == "function" ? T.apply(this, arguments) : T,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), s);
    }, null, L);
  }, $.translateTo = function(k, T, x, L, B) {
    $.transform(k, function() {
      var W = t.apply(this, arguments), J = this.__zoom, ie = L == null ? m(W) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(lo.translate(ie[0], ie[1]).scale(J.k).translate(
        typeof T == "function" ? -T.apply(this, arguments) : -T,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), W, s);
    }, L, B);
  };
  function C(k, T) {
    return T = Math.max(i[0], Math.min(i[1], T)), T === k.k ? k : new Qt(T, k.x, k.y);
  }
  function E(k, T, x) {
    var L = T[0] - x[0] * k.k, B = T[1] - x[1] * k.k;
    return L === k.x && B === k.y ? k : new Qt(k.k, L, B);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function S(k, T, x, L) {
    k.on("start.zoom", function() {
      _(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var B = this, W = arguments, J = _(B, W).event(L), ie = t.apply(B, W), fe = x == null ? m(ie) : typeof x == "function" ? x.apply(B, W) : x, Z = Math.max(ie[1][0] - ie[0][0], ie[1][1] - ie[0][1]), ee = B.__zoom, te = typeof T == "function" ? T.apply(B, W) : T, Y = l(ee.invert(fe).concat(Z / ee.k), te.invert(fe).concat(Z / te.k));
      return function(G) {
        if (G === 1)
          G = te;
        else {
          var U = Y(G), le = Z / U[2];
          G = new Qt(le, fe[0] - U[0] * le, fe[1] - U[1] * le);
        }
        J.zoom(null, G);
      };
    });
  }
  function _(k, T, x) {
    return !x && k.__zooming || new V(k, T);
  }
  function V(k, T) {
    this.that = k, this.args = T, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, T), this.taps = 0;
  }
  V.prototype = {
    event: function(k) {
      return k && (this.sourceEvent = k), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(k, T) {
      return this.mouse && k !== "mouse" && (this.mouse[1] = T.invert(this.mouse[0])), this.touch0 && k !== "touch" && (this.touch0[1] = T.invert(this.touch0[0])), this.touch1 && k !== "touch" && (this.touch1[1] = T.invert(this.touch1[0])), this.that.__zoom = T, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(k) {
      var T = xt(this.that).datum();
      c.call(
        k,
        this.that,
        new wE(k, {
          sourceEvent: this.sourceEvent,
          target: $,
          transform: this.that.__zoom,
          dispatch: c
        }),
        T
      );
    }
  };
  function I(k, ...T) {
    if (!e.apply(this, arguments))
      return;
    var x = _(this, T).event(k), L = this.__zoom, B = Math.max(i[0], Math.min(i[1], L.k * Math.pow(2, r.apply(this, arguments)))), W = At(k);
    if (x.wheel)
      (x.mouse[0][0] !== W[0] || x.mouse[0][1] !== W[1]) && (x.mouse[1] = L.invert(x.mouse[0] = W)), clearTimeout(x.wheel);
    else {
      if (L.k === B)
        return;
      x.mouse = [W, L.invert(W)], ni(this), x.start();
    }
    So(k), x.wheel = setTimeout(J, w), x.zoom("mouse", n(E(C(L, B), x.mouse[0], x.mouse[1]), x.extent, s));
    function J() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...T) {
    if (p || !e.apply(this, arguments))
      return;
    var x = k.currentTarget, L = _(this, T, !0).event(k), B = xt(k.view).on("mousemove.zoom", fe, !0).on("mouseup.zoom", Z, !0), W = At(k, x), J = k.clientX, ie = k.clientY;
    vp(k.view), Is(k), L.mouse = [W, this.__zoom.invert(W)], ni(this), L.start();
    function fe(ee) {
      if (So(ee), !L.moved) {
        var te = ee.clientX - J, Y = ee.clientY - ie;
        L.moved = te * te + Y * Y > b;
      }
      L.event(ee).zoom("mouse", n(E(L.that.__zoom, L.mouse[0] = At(ee, x), L.mouse[1]), L.extent, s));
    }
    function Z(ee) {
      B.on("mousemove.zoom mouseup.zoom", null), gp(ee.view, L.moved), So(ee), L.event(ee).end();
    }
  }
  function D(k, ...T) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, L = At(k.changedTouches ? k.changedTouches[0] : k, this), B = x.invert(L), W = x.k * (k.shiftKey ? 0.5 : 2), J = n(E(C(x, W), L, B), t.apply(this, T), s);
      So(k), a > 0 ? xt(this).transition().duration(a).call(S, J, L, k) : xt(this).call($.transform, J, L, k);
    }
  }
  function R(k, ...T) {
    if (e.apply(this, arguments)) {
      var x = k.touches, L = x.length, B = _(this, T, k.changedTouches.length === L).event(k), W, J, ie, fe;
      for (Is(k), J = 0; J < L; ++J)
        ie = x[J], fe = At(ie, this), fe = [fe, this.__zoom.invert(fe), ie.identifier], B.touch0 ? !B.touch1 && B.touch0[2] !== fe[2] && (B.touch1 = fe, B.taps = 0) : (B.touch0 = fe, W = !0, B.taps = 1 + !!u);
      u && (u = clearTimeout(u)), W && (B.taps < 2 && (d = fe[0], u = setTimeout(function() {
        u = null;
      }, h)), ni(this), B.start());
    }
  }
  function M(k, ...T) {
    if (this.__zooming) {
      var x = _(this, T).event(k), L = k.changedTouches, B = L.length, W, J, ie, fe;
      for (So(k), W = 0; W < B; ++W)
        J = L[W], ie = At(J, this), x.touch0 && x.touch0[2] === J.identifier ? x.touch0[0] = ie : x.touch1 && x.touch1[2] === J.identifier && (x.touch1[0] = ie);
      if (J = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ee = x.touch0[1], te = x.touch1[0], Y = x.touch1[1], G = (G = te[0] - Z[0]) * G + (G = te[1] - Z[1]) * G, U = (U = Y[0] - ee[0]) * U + (U = Y[1] - ee[1]) * U;
        J = C(J, Math.sqrt(G / U)), ie = [(Z[0] + te[0]) / 2, (Z[1] + te[1]) / 2], fe = [(ee[0] + Y[0]) / 2, (ee[1] + Y[1]) / 2];
      } else if (x.touch0)
        ie = x.touch0[0], fe = x.touch0[1];
      else
        return;
      x.zoom("touch", n(E(J, ie, fe), x.extent, s));
    }
  }
  function H(k, ...T) {
    if (this.__zooming) {
      var x = _(this, T).event(k), L = k.changedTouches, B = L.length, W, J;
      for (Is(k), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), W = 0; W < B; ++W)
        J = L[W], x.touch0 && x.touch0[2] === J.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === J.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0)
        x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (J = At(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < g)) {
        var ie = xt(this).on("dblclick.zoom");
        ie && ie.apply(this, arguments);
      }
    }
  }
  return $.wheelDelta = function(k) {
    return arguments.length ? (r = typeof k == "function" ? k : Dr(+k), $) : r;
  }, $.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : Dr(!!k), $) : e;
  }, $.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : Dr(!!k), $) : o;
  }, $.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : Dr([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), $) : t;
  }, $.scaleExtent = function(k) {
    return arguments.length ? (i[0] = +k[0], i[1] = +k[1], $) : [i[0], i[1]];
  }, $.translateExtent = function(k) {
    return arguments.length ? (s[0][0] = +k[0][0], s[1][0] = +k[1][0], s[0][1] = +k[0][1], s[1][1] = +k[1][1], $) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, $.constrain = function(k) {
    return arguments.length ? (n = k, $) : n;
  }, $.duration = function(k) {
    return arguments.length ? (a = +k, $) : a;
  }, $.interpolate = function(k) {
    return arguments.length ? (l = k, $) : l;
  }, $.on = function() {
    var k = c.on.apply(c, arguments);
    return k === c ? $ : k;
  }, $.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, $) : Math.sqrt(b);
  }, $.tapDistance = function(k) {
    return arguments.length ? (g = +k, $) : g;
  }, $;
}
var ke = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ke || {}), ql = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(ql || {}), Tn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Tn || {}), $n = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))($n || {}), xi = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(xi || {}), Bo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Bo || {}), Tp = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Tp || {});
const SE = ["INPUT", "SELECT", "TEXTAREA"], CE = typeof document < "u" ? document : null;
function Ka(e) {
  var t, n;
  const r = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof r?.hasAttribute == "function" ? r.hasAttribute("contenteditable") : !1, i = typeof r?.closest == "function" ? r.closest(".nokey") : null;
  return SE.includes(r?.nodeName) || o || !!i;
}
function NE(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function dc(e, t, n, r) {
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
function IE(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const r = TE(n.code, e);
    return Array.isArray(e) ? e.some((o) => dc(n[r], o, t, n.type === "keyup")) : dc(n[r], e, t, n.type === "keyup");
  };
}
function TE(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Vo(e, t) {
  const n = j(() => Pe(t?.target) ?? CE), r = ht(Pe(e) === !0);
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
  ), np(["blur", "contextmenu"], a), Gu(
    (...c) => s(...c),
    (c) => {
      var u, d;
      const p = Pe(t?.actInsideInputWithModifier) ?? !0, h = Pe(t?.preventDefault) ?? !1;
      if (o = NE(c), (!o || o && !p) && Ka(c))
        return;
      const b = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, g = b?.nodeName === "BUTTON" || b?.nodeName === "A";
      !h && (o || !g) && c.preventDefault(), r.value = !0;
    },
    { eventName: "keydown", target: n }
  ), Gu(
    (...c) => s(...c),
    (c) => {
      const u = Pe(t?.actInsideInputWithModifier) ?? !0;
      if (r.value) {
        if ((!o || o && !u) && Ka(c))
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
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), r.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? IE(c, i) : c;
  }
  return r;
}
const Mp = "vue-flow__node-desc", Op = "vue-flow__edge-desc", ME = "vue-flow__aria-live", Ap = ["Enter", " ", "Escape"], no = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function Si(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function Ci(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), r = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * r);
}
function Zi(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function an(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function Rp(e, t) {
  return {
    x: an(e.x, t[0][0], t[1][0]),
    y: an(e.y, t[0][1], t[1][1])
  };
}
function fc(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function En(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Pn(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !En(e);
}
function Oo(e) {
  return Pn(e) && "computedPosition" in e;
}
function Pr(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function OE(e) {
  return Pr(e.width) && Pr(e.height) && Pr(e.x) && Pr(e.y);
}
function AE(e, t, n) {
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
    data: Ze(e.data) ? e.data : {},
    events: pt(Ze(e.events) ? e.events : {})
  };
  return Object.assign(t ?? r, e, { id: e.id.toString(), parentNode: n });
}
function Dp(e, t, n) {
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
    data: Ze(e.data) ? e.data : {},
    events: pt(Ze(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? i, e, { id: e.id.toString() });
}
function Pp(e, t, n, r) {
  const o = typeof e == "string" ? e : e.id, i = /* @__PURE__ */ new Set(), s = r === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && i.add(a[r]);
  return t.filter((a) => i.has(a.id));
}
function RE(...e) {
  if (e.length === 3) {
    const [i, s, a] = e;
    return Pp(i, s, a, "target");
  }
  const [t, n] = e, r = typeof t == "string" ? t : t.id;
  return n.filter((i) => En(i) && i.source === r).map((i) => n.find((s) => Pn(s) && s.id === i.target));
}
function DE(...e) {
  if (e.length === 3) {
    const [i, s, a] = e;
    return Pp(i, s, a, "source");
  }
  const [t, n] = e, r = typeof t == "string" ? t : t.id;
  return n.filter((i) => En(i) && i.target === r).map((i) => n.find((s) => Pn(s) && s.id === i.source));
}
function Lp({ source: e, sourceHandle: t, target: n, targetHandle: r }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${r ?? ""}`;
}
function PE(e, t) {
  return t.some(
    (n) => En(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function Ko({ x: e, y: t }, { x: n, y: r, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + r
  };
}
function Zo({ x: e, y: t }, { x: n, y: r, zoom: o }, i = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / o,
    y: (t - r) / o
  };
  return i ? Ji(a, s) : a;
}
function Bp(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function Ni({ x: e, y: t, width: n, height: r }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + r
  };
}
function Vp({ x: e, y: t, x2: n, y2: r }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: r - t
  };
}
function LE(e, t) {
  return Vp(Bp(Ni(e), Ni(t)));
}
function Wl(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    t = Bp(
      t,
      Ni({
        ...r.computedPosition,
        ...r.dimensions
      })
    );
  }
  return Vp(t);
}
function Fp(e, t, n = { x: 0, y: 0, zoom: 1 }, r = !1, o = !1) {
  const i = {
    ...Zo(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, p = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const h = Ci(i, Si(a)), w = d === null || p === null, b = r && h > 0, g = (d ?? 0) * (p ?? 0);
    (w || b || h >= g || a.dragging) && s.push(a);
  }
  return s;
}
function Mn(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const r of e)
      n.add(r.id);
  return t.filter((r) => n.has(r.source) || n.has(r.target));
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
  return dr(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function BE(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const r = Kn(e, n), o = Kn(e, t);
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
    const r = Kn(e.top ?? e.y ?? 0, n), o = Kn(e.bottom ?? e.y ?? 0, n), i = Kn(e.left ?? e.x ?? 0, t), s = Kn(e.right ?? e.x ?? 0, t);
    return { top: r, right: s, bottom: o, left: i, x: i + s, y: r + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function VE(e, t, n, r, o, i) {
  const { x: s, y: a } = Ko(e, { x: t, y: n, zoom: r }), { x: l, y: c } = Ko(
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
function pc(e, t, n, r, o, i = 0.1) {
  const s = BE(i, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = an(c, r, o), d = e.x + e.width / 2, p = e.y + e.height / 2, h = t / 2 - d * u, w = n / 2 - p * u, b = VE(e, h, w, u, t, n), g = {
    left: Math.min(b.left - s.left, 0),
    top: Math.min(b.top - s.top, 0),
    right: Math.min(b.right - s.right, 0),
    bottom: Math.min(b.bottom - s.bottom, 0)
  };
  return {
    x: h - g.left + g.right,
    y: w - g.top + g.bottom,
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
function zp(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : zp(n, t) : !1;
}
function Jo(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((r) => `${r}=${e[r]}`).join("&")}`;
}
function Za(e) {
  const t = e.ctrlKey && Qo() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function hc(e, t, n) {
  return e < t ? an(Math.abs(e - t), 1, t) / t : e > n ? -an(Math.abs(e - n), 1, t) / t : 0;
}
function Hp(e, t, n = 15, r = 40) {
  const o = hc(e.x, r, t.width - r) * n, i = hc(e.y, r, t.height - r) * n;
  return [o, i];
}
function Ts(e, t) {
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
function vc(e, t) {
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
            if (Oo(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[i.indexOf(s.parentNode)];
              l && Oo(l) && Ts(s, l);
            }
            break;
          case "dimensions":
            if (Oo(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(r = a.dimensions) == null ? void 0 : r.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[i.indexOf(s.parentNode)];
              l && Oo(l) && (!!l.dimensions.width && !!l.dimensions.height ? Ts(s, l) : qe(() => {
                Ts(s, l);
              }));
            }
            break;
        }
  return t;
}
function vn(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function gc(e) {
  return {
    item: e,
    type: "add"
  };
}
function mc(e) {
  return {
    id: e,
    type: "remove"
  };
}
function yc(e, t, n, r, o) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: r || null,
    targetHandle: o || null,
    type: "remove"
  };
}
function mn(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const r = [];
  for (const [o, i] of e) {
    const s = t.has(o);
    !(i.selected === void 0 && !s) && i.selected !== s && (n && (i.selected = s), r.push(vn(i.id, s)));
  }
  return r;
}
const wc = () => {
};
function xe(e) {
  const t = /* @__PURE__ */ new Set();
  let n = wc, r = () => !1;
  const o = () => t.size > 0 || r(), i = (p) => {
    n = p;
  }, s = () => {
    n = wc;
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
      return Wo(h), { off: h };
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
function bc(e, t, n) {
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
function zE(e, t, n, r) {
  var o, i;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === r) && (!l.parentNode || !zp(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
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
function Ms({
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
function Up(e) {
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
function HE(e, t, n) {
  const [r, o, i, s] = typeof e != "string" ? Up(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + r],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - i
    ]
  ] : !1;
}
function UE(e, t, n, r) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && r && e.dimensions.width && e.dimensions.height) {
      const i = HE(o, e, r);
      i && (o = i);
    } else
      t(new nt(et.NODE_EXTENT_INVALID, e.id)), o = n;
  else if (Array.isArray(o)) {
    const i = r?.computedPosition.x || 0, s = r?.computedPosition.y || 0;
    o = [
      [o[0][0] + i, o[0][1] + s],
      [o[1][0] + i, o[1][1] + s]
    ];
  } else if (o !== "parent" && o?.range && Array.isArray(o.range)) {
    const [i, s, a, l] = Up(o.padding), c = r?.computedPosition.x || 0, u = r?.computedPosition.y || 0;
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
function qE({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function jl(e, t, n, r, o) {
  const i = qE(e.dimensions, UE(e, n, r, o)), s = Rp(t, i);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function uo(e, t, n = ke.Left, r = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, i = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? YE(e);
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
function kc(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function WE({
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
  const u = Ni({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), p = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * p) > 0;
}
function jE(e, t, n = !1) {
  const r = typeof e.zIndex == "number";
  let o = r ? e.zIndex : 0;
  const i = t(e.source), s = t(e.target);
  return !i || !s ? 0 : (n && (o = r ? e.zIndex : Math.max(i.computedPosition.z || 0, s.computedPosition.z || 0)), o);
}
var et = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(et || {});
const _c = {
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
    super((r = _c[t]) == null ? void 0 : r.call(_c, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function Gl(e) {
  return "clientX" in e;
}
function GE(e) {
  return "sourceEvent" in e;
}
function Pt(e, t) {
  const n = Gl(e);
  let r, o;
  return n ? (r = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (r = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (r = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (r = 0, o = 0), {
    x: r - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const Qo = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function YE(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function Ji(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const XE = () => !0;
function Os(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function KE(e, t, n) {
  const r = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const i of t.values())
    Ci(o, Si(i)) > 0 && r.push(i);
  return r;
}
const ZE = 250;
function JE(e, t, n, r) {
  var o, i;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = KE(e, n, t + ZE);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((i = c.handleBounds) == null ? void 0 : i.target) ?? []];
    for (const d of u) {
      if (r.nodeId === d.nodeId && r.type === d.type && r.id === d.id)
        continue;
      const { x: p, y: h } = uo(c, d, d.position, !0), w = Math.sqrt((p - e.x) ** 2 + (h - e.y) ** 2);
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
function $c(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: r,
  fromHandleId: o,
  fromType: i,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: c = XE
}, u, d, p, h) {
  const w = i === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: $ } = Pt(e), C = s.elementFromPoint(g, $), E = C?.classList.contains(`${a}-flow__handle`) ? C : b, m = {
    handleDomNode: E,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (E) {
    const S = qp(void 0, E), _ = E.getAttribute("data-nodeid"), V = E.getAttribute("data-handleid"), I = E.classList.contains("connectable"), A = E.classList.contains("connectableend");
    if (!_ || !S)
      return m;
    const D = {
      source: w ? _ : r,
      sourceHandle: w ? V : o,
      target: w ? r : _,
      targetHandle: w ? o : V
    };
    m.connection = D;
    const M = I && A && (n === $n.Strict ? w && S === "source" || !w && S === "target" : _ !== r || V !== o);
    m.isValid = M && c(D, {
      nodes: d,
      edges: u,
      sourceNode: p(D.source),
      targetNode: p(D.target)
    }), m.toHandle = Wp(_, S, V, h, n, !0);
  }
  return m;
}
function qp(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function QE(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function ex(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function Wp(e, t, n, r, o, i = !1) {
  var s, a, l;
  const c = r.get(e);
  if (!c)
    return null;
  const u = o === $n.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((p) => p.id === n) : u?.[0]) ?? null;
  return d && i ? { ...d, ...uo(c, d, d.position, !0) } : d;
}
const Ja = {
  [ke.Left]: ke.Right,
  [ke.Right]: ke.Left,
  [ke.Top]: ke.Bottom,
  [ke.Bottom]: ke.Top
}, tx = ["production", "prod"];
function dr(e, ...t) {
  jp() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function jp() {
  return !tx.includes("production");
}
function Ec(e, t, n, r, o) {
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
      ...Zi(s)
    };
  }) : null;
}
function Qa(e, t, n, r, o, i = !1, s) {
  o.value = !1, e.selected ? (i || e.selected && t) && (r([e]), qe(() => {
    s.blur();
  })) : n([e]);
}
function Ze(e) {
  return typeof f(e) < "u";
}
function nx(e, t, n, r) {
  if (!e || !e.source || !e.target)
    return n(new nt(et.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return En(e) ? o = e : o = {
    ...e,
    id: Lp(e)
  }, o = Dp(o, void 0, r), PE(o, t) ? !1 : o;
}
function ox(e, t, n, r, o) {
  if (!t.source || !t.target)
    return o(new nt(et.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new nt(et.EDGE_NOT_FOUND, e.id)), !1;
  const { id: i, ...s } = e;
  return {
    ...s,
    id: r ? Lp(t) : i,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function xc(e, t, n) {
  const r = {}, o = [];
  for (let i = 0; i < e.length; ++i) {
    const s = e[i];
    if (!Pn(s)) {
      n(
        new nt(et.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${i}]`
      );
      continue;
    }
    const a = AE(s, t(s.id), s.parentNode);
    s.parentNode && (r[s.parentNode] = !0), o[i] = a;
  }
  for (const i of o) {
    const s = t(i.parentNode) || o.find((a) => a.id === i.parentNode);
    i.parentNode && !s && n(new nt(et.NODE_MISSING_PARENT, i.id, i.parentNode)), (i.parentNode || r[i.id]) && (r[i.id] && (i.isParent = !0), s && (s.isParent = !0));
  }
  return o;
}
function Sc(e, t, n, r, o, i) {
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
function As(e, t, n) {
  e.clear();
  for (const r of n) {
    const { source: o, target: i, sourceHandle: s = null, targetHandle: a = null } = r, l = { edgeId: r.id, source: o, target: i, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${i}-${a}`, u = `${i}-${a}--${o}-${s}`;
    Sc("source", l, u, e, o, s), Sc("target", l, c, e, i, a);
  }
}
function Cc(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function Rs(e, t, n, r, o, i, s, a) {
  const l = [];
  for (const c of e) {
    const u = En(c) ? c : nx(c, a, o, i);
    if (!u)
      continue;
    const d = n(u.source), p = n(u.target);
    if (!d || !p) {
      o(new nt(et.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new nt(et.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!p) {
      o(new nt(et.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: p
    })) {
      o(new nt(et.EDGE_INVALID, u.id));
      continue;
    }
    const h = r(u.id);
    l.push({
      ...Dp(u, h, i),
      sourceNode: d,
      targetNode: p
    });
  }
  return l;
}
const Nc = Symbol("vueFlow"), Yl = Symbol("nodeId"), Gp = Symbol("nodeRef"), rx = Symbol("edgeId"), ix = Symbol("edgeRef"), Qi = Symbol("slots");
function Yp(e) {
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
    selectNodesOnDrag: g,
    removeSelectedElements: $,
    addSelectedNodes: C,
    updateNodePositions: E,
    emits: m
  } = He(), { onStart: S, onDrag: _, onStop: V, onClick: I, el: A, disabled: D, id: R, selectable: M, dragHandle: H } = e, k = ht(!1);
  let T = [], x, L = null, B = { x: void 0, y: void 0 }, W = { x: 0, y: 0 }, J = null, ie = !1, fe = !1, Z = 0, ee = !1;
  const te = Xp(), Y = ({ x: we, y: ae }) => {
    B = { x: we, y: ae };
    let O = !1;
    if (T = T.map((P) => {
      const z = { x: we - P.distance.x, y: ae - P.distance.y }, { computedPosition: Q } = jl(
        P,
        n.value ? Ji(z, r.value) : z,
        m.error,
        s.value,
        P.parentNode ? h(P.parentNode) : void 0
      );
      return O = O || P.position.x !== Q.x || P.position.y !== Q.y, P.position = Q, P;
    }), fe = fe || O, !!O && (E(T, !0, !0), k.value = !0, J)) {
      const [P, z] = Ms({
        id: R,
        dragItems: T,
        findNode: h
      });
      _({ event: J, node: P, nodes: z });
    }
  }, G = () => {
    if (!L)
      return;
    const [we, ae] = Hp(W, L, u.value);
    if (we !== 0 || ae !== 0) {
      const O = {
        x: (B.x ?? 0) - we / l.value.zoom,
        y: (B.y ?? 0) - ae / l.value.zoom
      };
      p({ x: we, y: ae }) && Y(O);
    }
    Z = requestAnimationFrame(G);
  }, U = (we, ae) => {
    ie = !0;
    const O = h(R);
    !g.value && !w.value && O && (O.selected || $()), O && Pe(M) && g.value && Qa(
      O,
      w.value,
      C,
      $,
      b,
      !1,
      ae
    );
    const P = te(we.sourceEvent);
    if (B = P, T = zE(i.value, d.value, P, R), T.length) {
      const [z, Q] = Ms({
        id: R,
        dragItems: T,
        findNode: h
      });
      S({ event: we.sourceEvent, node: z, nodes: Q });
    }
  }, le = (we, ae) => {
    var O;
    we.sourceEvent.type === "touchmove" && we.sourceEvent.touches.length > 1 || (fe = !1, a.value === 0 && U(we, ae), B = te(we.sourceEvent), L = ((O = t.value) == null ? void 0 : O.getBoundingClientRect()) || null, W = Pt(we.sourceEvent, L));
  }, _e = (we, ae) => {
    const O = te(we.sourceEvent);
    if (!ee && ie && c.value && (ee = !0, G()), !ie) {
      const P = O.xSnapped - (B.x ?? 0), z = O.ySnapped - (B.y ?? 0);
      Math.sqrt(P * P + z * z) > a.value && U(we, ae);
    }
    (B.x !== O.xSnapped || B.y !== O.ySnapped) && T.length && ie && (J = we.sourceEvent, W = Pt(we.sourceEvent, L), Y(O));
  }, Oe = (we) => {
    let ae = !1;
    if (!ie && !k.value && !w.value) {
      const O = we.sourceEvent, P = te(O), z = P.xSnapped - (B.x ?? 0), Q = P.ySnapped - (B.y ?? 0), oe = Math.sqrt(z * z + Q * Q);
      oe !== 0 && oe <= a.value && (I?.(O), ae = !0);
    }
    if (T.length && !ae) {
      fe && (E(T, !1, !1), fe = !1);
      const [O, P] = Ms({
        id: R,
        dragItems: T,
        findNode: h
      });
      V({ event: we.sourceEvent, node: O, nodes: P });
    }
    T = [], k.value = !1, ee = !1, ie = !1, B = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ne([() => Pe(D), A], ([we, ae], O, P) => {
    if (ae) {
      const z = xt(ae);
      we || (x = O_().on("start", (Q) => le(Q, ae)).on("drag", (Q) => _e(Q, ae)).on("end", (Q) => Oe(Q)).filter((Q) => {
        const oe = Q.target, ye = Pe(H);
        return !Q.button && (!o.value || !bc(oe, `.${o.value}`, ae) && (!ye || bc(oe, ye, ae)));
      }), z.call(x)), P(() => {
        z.on(".drag", null), x && (x.on("start", null), x.on("drag", null), x.on("end", null));
      });
    }
  }), k;
}
function sx() {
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
function ax(e, t) {
  const n = sx();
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
function Xp() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: r } = He();
  return (o) => {
    var i;
    const s = ((i = r.value) == null ? void 0 : i.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = GE(o) ? o.sourceEvent : o, { x: l, y: c } = Pt(a, s), u = Zo({ x: l, y: c }, e.value), { x: d, y: p } = n.value ? Ji(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: p,
      ...u
    };
  };
}
function Lr() {
  return !0;
}
function Kp({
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
    findNode: g,
    panBy: $,
    startConnection: C,
    updateConnection: E,
    endConnection: m,
    emits: S,
    viewport: _,
    edges: V,
    nodes: I,
    isValidConnection: A,
    nodeLookup: D
  } = He();
  let R = null, M = !1, H = null;
  function k(x) {
    var L;
    const B = Pe(n) === "target", W = Gl(x), J = fc(x.target), ie = x.currentTarget;
    if (ie && (W && x.button === 0 || !W)) {
      let fe = function(Ce) {
        O = Pt(Ce, Oe), Y = JE(
          Zo(O, _.value, !1, [1, 1]),
          u.value,
          D.value,
          Q
        ), P || (z(), P = !0);
        const Me = $c(
          Ce,
          {
            handle: Y,
            connectionMode: c.value,
            fromNodeId: Pe(t),
            fromHandleId: Pe(e),
            fromType: B ? "target" : "source",
            isValidConnection: te,
            doc: J,
            lib: "vue",
            flowId: a,
            nodeLookup: D.value
          },
          V.value,
          I.value,
          g,
          D.value
        );
        H = Me.handleDomNode, R = Me.connection, M = ex(!!Y, Me.isValid);
        const Re = {
          // from stays the same
          ...Ie,
          isValid: M,
          to: Me.toHandle && M ? Ko({ x: Me.toHandle.x, y: Me.toHandle.y }, _.value) : O,
          toHandle: Me.toHandle,
          toPosition: M && Me.toHandle ? Me.toHandle.position : Ja[Q.position],
          toNode: Me.toHandle ? D.value.get(Me.toHandle.nodeId) : null
        };
        if (M && Y && Ie?.toHandle && Re.toHandle && Ie.toHandle.type === Re.toHandle.type && Ie.toHandle.nodeId === Re.toHandle.nodeId && Ie.toHandle.id === Re.toHandle.id && Ie.to.x === Re.to.x && Ie.to.y === Re.to.y)
          return;
        const Be = Y ?? Me.toHandle;
        if (E(
          Be && M ? Ko(
            {
              x: Be.x,
              y: Be.y
            },
            _.value
          ) : O,
          Be,
          QE(!!Be, M)
        ), Ie = Re, !Y && !M && !H)
          return Os(ae);
        R && R.source !== R.target && H && (Os(ae), ae = H, H.classList.add("connecting", "vue-flow__handle-connecting"), H.classList.toggle("valid", !!M), H.classList.toggle("vue-flow__handle-valid", !!M));
      }, Z = function(Ce) {
        "touches" in Ce && Ce.touches.length > 0 || ((Y || H) && R && M && (i ? i(Ce, R) : S.connect(R)), S.connectEnd(Ce), o && s?.(Ce), Os(ae), cancelAnimationFrame(G), m(Ce), P = !1, M = !1, R = null, H = null, J.removeEventListener("mousemove", fe), J.removeEventListener("mouseup", Z), J.removeEventListener("touchmove", fe), J.removeEventListener("touchend", Z));
      };
      const ee = g(Pe(t));
      let te = Pe(r) || A.value || Lr;
      !te && ee && (te = (B ? ee.isValidSourcePos : ee.isValidTargetPos) || Lr);
      let Y, G = 0;
      const { x: U, y: le } = Pt(x), _e = qp(Pe(o), ie), Oe = (L = l.value) == null ? void 0 : L.getBoundingClientRect();
      if (!Oe || !_e)
        return;
      const we = Wp(Pe(t), _e, Pe(e), D.value, c.value);
      if (!we)
        return;
      let ae, O = Pt(x, Oe), P = !1;
      const z = () => {
        if (!w.value)
          return;
        const [Ce, Me] = Hp(O, Oe, b.value);
        $({ x: Ce, y: Me }), G = requestAnimationFrame(z);
      }, Q = {
        ...we,
        nodeId: Pe(t),
        type: _e,
        position: we.position
      }, oe = D.value.get(Pe(t)), $e = {
        inProgress: !0,
        isValid: null,
        from: uo(oe, Q, ke.Left, !0),
        fromHandle: Q,
        fromPosition: Q.position,
        fromNode: oe,
        to: O,
        toHandle: null,
        toPosition: Ja[Q.position],
        toNode: null
      };
      C(
        {
          nodeId: Pe(t),
          id: Pe(e),
          type: _e,
          position: ie?.getAttribute("data-handlepos") || ke.Top,
          ...O
        },
        {
          x: U - Oe.left,
          y: le - Oe.top
        }
      ), S.connectStart({ event: x, nodeId: Pe(t), handleId: Pe(e), handleType: _e });
      let Ie = $e;
      J.addEventListener("mousemove", fe), J.addEventListener("mouseup", Z), J.addEventListener("touchmove", fe), J.addEventListener("touchend", Z);
    }
  }
  function T(x) {
    var L, B;
    if (!d.value)
      return;
    const W = Pe(n) === "target";
    if (!p.value) {
      S.clickConnectStart({ event: x, nodeId: Pe(t), handleId: Pe(e) }), C(
        {
          nodeId: Pe(t),
          type: Pe(n),
          id: Pe(e),
          position: ke.Top,
          ...Pt(x)
        },
        void 0,
        !0
      );
      return;
    }
    let J = Pe(r) || A.value || Lr;
    const ie = g(Pe(t));
    if (!J && ie && (J = (W ? ie.isValidSourcePos : ie.isValidTargetPos) || Lr), ie && (typeof ie.connectable > "u" ? h.value : ie.connectable) === !1)
      return;
    const fe = fc(x.target), Z = $c(
      x,
      {
        handle: {
          nodeId: Pe(t),
          id: Pe(e),
          type: Pe(n),
          position: ke.Top,
          ...Pt(x)
        },
        connectionMode: c.value,
        fromNodeId: p.value.nodeId,
        fromHandleId: p.value.id ?? null,
        fromType: p.value.type,
        isValidConnection: J,
        doc: fe,
        lib: "vue",
        flowId: a,
        nodeLookup: D.value
      },
      V.value,
      I.value,
      g,
      D.value
    ), ee = ((L = Z.connection) == null ? void 0 : L.source) === ((B = Z.connection) == null ? void 0 : B.target);
    Z.isValid && Z.connection && !ee && S.connect(Z.connection), S.clickConnectEnd(x), m(x, !0);
  }
  return {
    handlePointerDown: k,
    handleClick: T
  };
}
function lx() {
  return qt(Yl, "");
}
function Zp(e) {
  const t = e ?? lx() ?? "", n = qt(Gp, X(null)), { findNode: r, edges: o, emits: i } = He(), s = r(t);
  return s || i.error(new nt(et.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: j(() => r(s.parentNode)),
    connectedEdges: j(() => Mn([s], o.value))
  };
}
function ux() {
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
function cx(e, t) {
  const n = ux();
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
function Jp() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: r, snapGrid: o, snapToGrid: i, nodesDraggable: s, emits: a } = He();
  return (l, c = !1) => {
    const u = i.value ? o.value[0] : 5, d = i.value ? o.value[1] : 5, p = c ? 4 : 1, h = l.x * u * p, w = l.y * d * p, b = [];
    for (const g of e.value)
      if (g.draggable || s && typeof g.draggable > "u") {
        const $ = { x: g.computedPosition.x + h, y: g.computedPosition.y + w }, { position: C } = jl(
          g,
          $,
          a.error,
          t.value,
          g.parentNode ? r(g.parentNode) : void 0
        );
        b.push({
          id: g.id,
          position: C,
          from: g.position,
          distance: { x: l.x, y: l.y },
          dimensions: g.dimensions
        });
      }
    n(b, !0, !1);
  };
}
const Br = 0.1, dx = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function hn() {
  return dr("Viewport not initialized yet."), Promise.resolve(!1);
}
const fx = {
  zoomIn: hn,
  zoomOut: hn,
  zoomTo: hn,
  fitView: hn,
  setCenter: hn,
  fitBounds: hn,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: hn,
  setTransform: hn,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function px(e) {
  function t(r, o) {
    return new Promise((i) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Lo : Qr).scaleBy(
        Ds(e.d3Selection, o?.duration, o?.ease, () => {
          i(!0);
        }),
        r
      ) : i(!1);
    });
  }
  function n(r, o, i, s) {
    return new Promise((a) => {
      var l;
      const { x: c, y: u } = Rp({ x: -r, y: -o }, e.translateExtent), d = lo.translate(-c, -u).scale(i);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Lo : Qr).transform(
        Ds(e.d3Selection, s?.duration, s?.ease, () => {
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(i?.interpolate === "linear" ? Lo : Qr).scaleTo(
        Ds(e.d3Selection, i?.duration, i?.ease, () => {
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
      padding: Br,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var i, s;
      const a = [];
      for (const p of e.nodes)
        p.dimensions.width && p.dimensions.height && (o?.includeHiddenNodes || !p.hidden) && (!((i = o.nodes) != null && i.length) || (s = o.nodes) != null && s.length && o.nodes.includes(p.id)) && a.push(p);
      if (!a.length)
        return Promise.resolve(!1);
      const l = Wl(a), { x: c, y: u, zoom: d } = pc(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? Br
      );
      return n(c, u, d, o);
    },
    setCenter: (o, i, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * a, c = e.dimensions.height / 2 - i * a;
      return n(l, c, a, s);
    },
    fitBounds: (o, i = { padding: Br }) => {
      const { x: s, y: a, zoom: l } = pc(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        i.padding ?? Br
      );
      return n(s, a, l, i);
    },
    project: (o) => Zo(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x - i,
          y: o.y - s
        };
        return Zo(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: o.x + i,
          y: o.y + s
        };
        return Ko(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : fx);
}
function Ds(e, t = 0, n = dx, r = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || r(), o ? e.transition().duration(t).ease(n).on("end", r) : e;
}
function hx(e, t, n) {
  const r = Ef(!0);
  return r.run(() => {
    const o = () => {
      r.run(() => {
        let b, g, $ = !!(n.nodes.value.length || n.edges.value.length);
        b = Xn([e.modelValue, () => {
          var C, E;
          return (E = (C = e.modelValue) == null ? void 0 : C.value) == null ? void 0 : E.length;
        }], ([C]) => {
          C && Array.isArray(C) && (g?.pause(), n.setElements(C), !g && !$ && C.length ? $ = !0 : g?.resume());
        }), g = Xn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([C, E]) => {
            var m;
            (m = e.modelValue) != null && m.value && Array.isArray(e.modelValue.value) && (b?.pause(), e.modelValue.value = [...C, ...E], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Xr(() => {
          b?.stop(), g?.stop();
        });
      });
    }, i = () => {
      r.run(() => {
        let b, g, $ = !!n.nodes.value.length;
        b = Xn([e.nodes, () => {
          var C, E;
          return (E = (C = e.nodes) == null ? void 0 : C.value) == null ? void 0 : E.length;
        }], ([C]) => {
          C && Array.isArray(C) && (g?.pause(), n.setNodes(C), !g && !$ && C.length ? $ = !0 : g?.resume());
        }), g = Xn(
          [n.nodes, () => n.nodes.value.length],
          ([C]) => {
            var E;
            (E = e.nodes) != null && E.value && Array.isArray(e.nodes.value) && (b?.pause(), e.nodes.value = [...C], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Xr(() => {
          b?.stop(), g?.stop();
        });
      });
    }, s = () => {
      r.run(() => {
        let b, g, $ = !!n.edges.value.length;
        b = Xn([e.edges, () => {
          var C, E;
          return (E = (C = e.edges) == null ? void 0 : C.value) == null ? void 0 : E.length;
        }], ([C]) => {
          C && Array.isArray(C) && (g?.pause(), n.setEdges(C), !g && !$ && C.length ? $ = !0 : g?.resume());
        }), g = Xn(
          [n.edges, () => n.edges.value.length],
          ([C]) => {
            var E;
            (E = e.edges) != null && E.value && Array.isArray(e.edges.value) && (b?.pause(), e.edges.value = [...C], qe(() => {
              b?.resume();
            }));
          },
          { immediate: $ }
        ), Xr(() => {
          b?.stop(), g?.stop();
        });
      });
    }, a = () => {
      r.run(() => {
        Ne(
          () => t.maxZoom,
          () => {
            t.maxZoom && Ze(t.maxZoom) && n.setMaxZoom(t.maxZoom);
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
            t.minZoom && Ze(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      r.run(() => {
        Ne(
          () => t.translateExtent,
          () => {
            t.translateExtent && Ze(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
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
            t.nodeExtent && Ze(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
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
            Ze(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, p = () => {
      r.run(() => {
        const b = async (g) => {
          let $ = g;
          typeof t.autoConnect == "function" && ($ = await t.autoConnect(g)), $ !== !1 && n.addEdges([$]);
        };
        Ne(
          () => t.autoConnect,
          () => {
            Ze(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ne(
          n.autoConnect,
          (g, $, C) => {
            g ? n.onConnect(b) : n.hooks.value.connect.off(b), C(() => {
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
      for (const g of Object.keys(t)) {
        const $ = g;
        if (!b.includes($)) {
          const C = De(() => t[$]), E = n[$];
          $l(E) && r.run(() => {
            Ne(
              C,
              (m) => {
                Ze(m) && (E.value = m);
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
function vx() {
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
    error: xe((e) => dr(e.message))
  };
}
function gx(e, t) {
  const n = qn();
  cy(() => {
    for (const [o, i] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      i.setEmitter(s), Wo(i.removeEmitter), i.setHasEmitListeners(() => r(o)), Wo(i.removeHasEmitListeners);
    }
  });
  function r(o) {
    var i;
    const s = mx(o);
    return !!((i = n?.vnode.props) == null ? void 0 : i[s]);
  }
}
function mx(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, i) => i.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Qp() {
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
    selectionMode: ql.Full,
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
    multiSelectionKeyCode: Qo() ? "Meta" : "Control",
    zoomActivationKeyCode: Qo() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: vx(),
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
const yx = [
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
function wx(e, t, n) {
  const r = px(e), o = (O) => {
    const P = O ?? [];
    e.hooks.updateNodeInternals.trigger(P);
  }, i = (O) => DE(O, e.nodes, e.edges), s = (O) => RE(O, e.nodes, e.edges), a = (O) => Mn(O, e.edges), l = ({ id: O, type: P, nodeId: z }) => {
    var Q;
    const oe = O ? `-${P}-${O}` : `-${P}`;
    return Array.from(((Q = e.connectionLookup.get(`${z}${oe}`)) == null ? void 0 : Q.values()) ?? []);
  }, c = (O) => {
    if (O)
      return t.value.get(O);
  }, u = (O) => {
    if (O)
      return n.value.get(O);
  }, d = (O, P, z) => {
    var Q, oe;
    const ye = [];
    for (const $e of O) {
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
  }, p = (O) => {
    if (!e.vueFlowRef)
      return;
    const P = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!P)
      return;
    const z = window.getComputedStyle(P), { m22: Q } = new window.DOMMatrixReadOnly(z.transform), oe = [];
    for (const ye of O) {
      const $e = ye, Ie = c($e.id);
      if (Ie) {
        const Ce = Zi($e.nodeElement);
        if (!!(Ce.width && Ce.height && (Ie.dimensions.width !== Ce.width || Ie.dimensions.height !== Ce.height || $e.forceUpdate))) {
          const Re = $e.nodeElement.getBoundingClientRect();
          Ie.dimensions = Ce, Ie.handleBounds.source = Ec("source", $e.nodeElement, Re, Q, Ie.id), Ie.handleBounds.target = Ec("target", $e.nodeElement, Re, Q, Ie.id), oe.push({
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
  }, h = (O, P) => {
    const z = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set();
    for (const $e of O)
      Pn($e) ? z.add($e.id) : En($e) && Q.add($e.id);
    const oe = mn(t.value, z, !0), ye = mn(n.value, Q);
    if (e.multiSelectionActive) {
      for (const $e of z)
        oe.push(vn($e, P));
      for (const $e of Q)
        ye.push(vn($e, P));
    }
    oe.length && e.hooks.nodesChange.trigger(oe), ye.length && e.hooks.edgesChange.trigger(ye);
  }, w = (O) => {
    if (e.multiSelectionActive) {
      const P = O.map((z) => vn(z.id, !0));
      e.hooks.nodesChange.trigger(P);
      return;
    }
    e.hooks.nodesChange.trigger(mn(t.value, new Set(O.map((P) => P.id)), !0)), e.hooks.edgesChange.trigger(mn(n.value));
  }, b = (O) => {
    if (e.multiSelectionActive) {
      const P = O.map((z) => vn(z.id, !0));
      e.hooks.edgesChange.trigger(P);
      return;
    }
    e.hooks.edgesChange.trigger(mn(n.value, new Set(O.map((P) => P.id)))), e.hooks.nodesChange.trigger(mn(t.value, /* @__PURE__ */ new Set(), !0));
  }, g = (O) => {
    h(O, !0);
  }, $ = (O) => {
    const z = (O || e.nodes).map((Q) => (Q.selected = !1, vn(Q.id, !1)));
    e.hooks.nodesChange.trigger(z);
  }, C = (O) => {
    const z = (O || e.edges).map((Q) => (Q.selected = !1, vn(Q.id, !1)));
    e.hooks.edgesChange.trigger(z);
  }, E = (O) => {
    if (!O || !O.length)
      return h([], !1);
    const P = O.reduce(
      (z, Q) => {
        const oe = vn(Q.id, !1);
        return Pn(Q) ? z.nodes.push(oe) : z.edges.push(oe), z;
      },
      { nodes: [], edges: [] }
    );
    P.nodes.length && e.hooks.nodesChange.trigger(P.nodes), P.edges.length && e.hooks.edgesChange.trigger(P.edges);
  }, m = (O) => {
    var P;
    (P = e.d3Zoom) == null || P.scaleExtent([O, e.maxZoom]), e.minZoom = O;
  }, S = (O) => {
    var P;
    (P = e.d3Zoom) == null || P.scaleExtent([e.minZoom, O]), e.maxZoom = O;
  }, _ = (O) => {
    var P;
    (P = e.d3Zoom) == null || P.translateExtent(O), e.translateExtent = O;
  }, V = (O) => {
    e.nodeExtent = O, o();
  }, I = (O) => {
    var P;
    (P = e.d3Zoom) == null || P.clickDistance(O);
  }, A = (O) => {
    e.nodesDraggable = O, e.nodesConnectable = O, e.elementsSelectable = O;
  }, D = (O) => {
    const P = O instanceof Function ? O(e.nodes) : O;
    !e.initialized && !P.length || (e.nodes = xc(P, c, e.hooks.error.trigger));
  }, R = (O) => {
    const P = O instanceof Function ? O(e.edges) : O;
    if (!e.initialized && !P.length)
      return;
    const z = Rs(
      P,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    As(e.connectionLookup, n.value, z), e.edges = z;
  }, M = (O) => {
    const P = O instanceof Function ? O([...e.nodes, ...e.edges]) : O;
    !e.initialized && !P.length || (D(P.filter(Pn)), R(P.filter(En)));
  }, H = (O) => {
    let P = O instanceof Function ? O(e.nodes) : O;
    P = Array.isArray(P) ? P : [P];
    const z = xc(P, c, e.hooks.error.trigger), Q = [];
    for (const oe of z)
      Q.push(gc(oe));
    Q.length && e.hooks.nodesChange.trigger(Q);
  }, k = (O) => {
    let P = O instanceof Function ? O(e.edges) : O;
    P = Array.isArray(P) ? P : [P];
    const z = Rs(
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
      Q.push(gc(oe));
    Q.length && e.hooks.edgesChange.trigger(Q);
  }, T = (O, P = !0, z = !1) => {
    const Q = O instanceof Function ? O(e.nodes) : O, oe = Array.isArray(Q) ? Q : [Q], ye = [], $e = [];
    function Ie(Me) {
      const Re = a(Me);
      for (const Be of Re)
        (!Ze(Be.deletable) || Be.deletable) && $e.push(yc(Be.id, Be.source, Be.target, Be.sourceHandle, Be.targetHandle));
    }
    function Ce(Me) {
      const Re = [];
      for (const Be of e.nodes)
        Be.parentNode === Me && Re.push(Be);
      if (Re.length) {
        for (const Be of Re)
          ye.push(mc(Be.id));
        P && Ie(Re);
        for (const Be of Re)
          Ce(Be.id);
      }
    }
    for (const Me of oe) {
      const Re = typeof Me == "string" ? c(Me) : Me;
      Re && (Ze(Re.deletable) && !Re.deletable || (ye.push(mc(Re.id)), P && Ie([Re]), z && Ce(Re.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), ye.length && e.hooks.nodesChange.trigger(ye);
  }, x = (O) => {
    const P = O instanceof Function ? O(e.edges) : O, z = Array.isArray(P) ? P : [P], Q = [];
    for (const oe of z) {
      const ye = typeof oe == "string" ? u(oe) : oe;
      ye && (Ze(ye.deletable) && !ye.deletable || Q.push(
        yc(
          typeof oe == "string" ? oe : oe.id,
          ye.source,
          ye.target,
          ye.sourceHandle,
          ye.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(Q);
  }, L = (O, P, z = !0) => {
    const Q = u(O.id);
    if (!Q)
      return !1;
    const oe = e.edges.indexOf(Q), ye = ox(O, P, Q, z, e.hooks.error.trigger);
    if (ye) {
      const [$e] = Rs(
        [ye],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, Ce) => Ce === oe ? $e : Ie), As(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, B = (O, P, z = { replace: !1 }) => {
    const Q = u(O);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    Q.data = z.replace ? oe : { ...Q.data, ...oe };
  }, W = (O) => vc(O, e.nodes), J = (O) => {
    const P = vc(O, e.edges);
    return As(e.connectionLookup, n.value, P), P;
  }, ie = (O, P, z = { replace: !1 }) => {
    const Q = c(O);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    z.replace ? e.nodes.splice(e.nodes.indexOf(Q), 1, oe) : Object.assign(Q, oe);
  }, fe = (O, P, z = { replace: !1 }) => {
    const Q = c(O);
    if (!Q)
      return;
    const oe = typeof P == "function" ? P(Q) : P;
    Q.data = z.replace ? oe : { ...Q.data, ...oe };
  }, Z = (O, P, z = !1) => {
    z ? e.connectionClickStartHandle = O : e.connectionStartHandle = O, e.connectionEndHandle = null, e.connectionStatus = null, P && (e.connectionPosition = P);
  }, ee = (O, P = null, z = null) => {
    e.connectionStartHandle && (e.connectionPosition = O, e.connectionEndHandle = P, e.connectionStatus = z);
  }, te = (O, P) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, P ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Y = (O) => {
    const P = OE(O), z = P ? null : Oo(O) ? O : c(O.id);
    return !P && !z ? [null, null, P] : [P ? O : Si(z), z, P];
  }, G = (O, P = !0, z = e.nodes) => {
    const [Q, oe, ye] = Y(O);
    if (!Q)
      return [];
    const $e = [];
    for (const Ie of z || e.nodes) {
      if (!ye && (Ie.id === oe.id || !Ie.computedPosition))
        continue;
      const Ce = Si(Ie), Me = Ci(Ce, Q);
      (P && Me > 0 || Me >= Ce.width * Ce.height || Me >= Number(Q.width) * Number(Q.height)) && $e.push(Ie);
    }
    return $e;
  }, U = (O, P, z = !0) => {
    const [Q] = Y(O);
    if (!Q)
      return !1;
    const oe = Ci(Q, P);
    return z && oe > 0 || oe >= Number(Q.width) * Number(Q.height);
  }, le = (O) => {
    const { viewport: P, dimensions: z, d3Zoom: Q, d3Selection: oe, translateExtent: ye } = e;
    if (!Q || !oe || !O.x && !O.y)
      return !1;
    const $e = lo.translate(P.x + O.x, P.y + O.y).scale(P.zoom), Ie = [
      [0, 0],
      [z.width, z.height]
    ], Ce = Q.constrain()($e, Ie, ye), Me = e.viewport.x !== Ce.x || e.viewport.y !== Ce.y || e.viewport.zoom !== Ce.k;
    return Q.transform(oe, Ce), Me;
  }, _e = (O) => {
    const P = O instanceof Function ? O(e) : O, z = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    Ze(P.defaultEdgeOptions) && (e.defaultEdgeOptions = P.defaultEdgeOptions);
    const Q = P.modelValue || P.nodes || P.edges ? [] : void 0;
    Q && (P.modelValue && Q.push(...P.modelValue), P.nodes && Q.push(...P.nodes), P.edges && Q.push(...P.edges), M(Q));
    const oe = () => {
      Ze(P.maxZoom) && S(P.maxZoom), Ze(P.minZoom) && m(P.minZoom), Ze(P.translateExtent) && _(P.translateExtent);
    };
    for (const ye of Object.keys(P)) {
      const $e = ye, Ie = P[$e];
      ![...yx, ...z].includes($e) && Ze(Ie) && (e[$e] = Ie);
    }
    za(() => e.d3Zoom).not.toBeNull().then(oe), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: p,
    setElements: M,
    setNodes: D,
    setEdges: R,
    addNodes: H,
    addEdges: k,
    removeNodes: T,
    removeEdges: x,
    findNode: c,
    findEdge: u,
    updateEdge: L,
    updateEdgeData: B,
    updateNode: ie,
    updateNodeData: fe,
    applyEdgeChanges: J,
    applyNodeChanges: W,
    addSelectedElements: g,
    addSelectedNodes: w,
    addSelectedEdges: b,
    setMinZoom: m,
    setMaxZoom: S,
    setTranslateExtent: _,
    setNodeExtent: V,
    setPaneClickDistance: I,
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
    fitView: (O) => r.value.fitView(O),
    zoomIn: (O) => r.value.zoomIn(O),
    zoomOut: (O) => r.value.zoomOut(O),
    zoomTo: (O, P) => r.value.zoomTo(O, P),
    setViewport: (O, P) => r.value.setViewport(O, P),
    setTransform: (O, P) => r.value.setTransform(O, P),
    getViewport: () => r.value.getViewport(),
    getTransform: () => r.value.getTransform(),
    setCenter: (O, P, z) => r.value.setCenter(O, P, z),
    fitBounds: (O, P) => r.value.fitBounds(O, P),
    project: (O) => r.value.project(O),
    screenToFlowCoordinate: (O) => r.value.screenToFlowCoordinate(O),
    flowToScreenCoordinate: (O) => r.value.flowToScreenCoordinate(O),
    toObject: () => {
      const O = [], P = [];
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
        O.push(Be);
      }
      for (const z of e.edges) {
        const { selected: Q, sourceNode: oe, targetNode: ye, events: $e, ...Ie } = z;
        P.push(Ie);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: O,
          edges: P,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (O) => new Promise((P) => {
      const { nodes: z, edges: Q, position: oe, zoom: ye, viewport: $e } = O;
      z && D(z), Q && R(Q);
      const [Ie, Ce] = $e?.x && $e?.y ? [$e.x, $e.y] : oe ?? [null, null];
      if (Ie && Ce) {
        const Me = $e?.zoom || ye || e.viewport.zoom;
        return za(() => r.value.viewportInitialized).toBe(!0).then(() => {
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
      const O = Qp();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const P = lo.translate(O.defaultViewport.x ?? 0, O.defaultViewport.y ?? 0).scale(an(O.defaultViewport.zoom ?? 1, O.minZoom, O.maxZoom)), z = e.viewportRef.getBoundingClientRect(), Q = [
          [0, 0],
          [z.width, z.height]
        ], oe = e.d3Zoom.constrain()(P, Q, O.translateExtent);
        e.d3Zoom.transform(e.d3Selection, oe);
      }
      _e(O);
    },
    $destroy: () => {
    }
  };
}
const bx = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], kx = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Ln = /* @__PURE__ */ Se({
  ...kx,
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
    } = He(), { id: h, node: w, nodeEl: b, connectedEdges: g } = Zp(), $ = X(), C = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), E = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), m = De(
      () => {
        var R, M, H, k, T, x;
        return ((R = s.value) == null ? void 0 : R.nodeId) === h && ((M = s.value) == null ? void 0 : M.id) === e.id && ((H = s.value) == null ? void 0 : H.type) === r.value || ((k = l.value) == null ? void 0 : k.nodeId) === h && ((T = l.value) == null ? void 0 : T.id) === e.id && ((x = l.value) == null ? void 0 : x.type) === r.value;
      }
    ), S = De(
      () => {
        var R, M, H;
        return ((R = a.value) == null ? void 0 : R.nodeId) === h && ((M = a.value) == null ? void 0 : M.id) === e.id && ((H = a.value) == null ? void 0 : H.type) === r.value;
      }
    ), { handlePointerDown: _, handleClick: V } = Kp({
      nodeId: h,
      handleId: e.id,
      isValidConnection: o,
      type: r
    }), I = j(() => typeof e.connectable == "string" && e.connectable === "single" ? !g.value.some((R) => {
      const M = R[`${r.value}Handle`];
      return R[r.value] !== h ? !1 : M ? M === e.id : !0;
    }) : typeof e.connectable == "number" ? g.value.filter((R) => {
      const M = R[`${r.value}Handle`];
      return R[r.value] !== h ? !1 : M ? M === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(w, g.value) : Ze(e.connectable) ? e.connectable : u.value);
    Ge(() => {
      var R;
      if (!w.dimensions.width || !w.dimensions.height)
        return;
      const M = (R = w.handleBounds[r.value]) == null ? void 0 : R.find((W) => W.id === e.id);
      if (!c.value || M)
        return;
      const H = c.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !$.value || !H || !e.id)
        return;
      const k = b.value.getBoundingClientRect(), T = $.value.getBoundingClientRect(), x = window.getComputedStyle(H), { m22: L } = new window.DOMMatrixReadOnly(x.transform), B = {
        id: e.id,
        position: e.position,
        x: (T.left - k.left) / L,
        y: (T.top - k.top) / L,
        type: r.value,
        nodeId: h,
        ...Zi($.value)
      };
      w.handleBounds[r.value] = [...w.handleBounds[r.value] ?? [], B];
    });
    function A(R) {
      const M = Gl(R);
      I.value && C.value && (M && R.button === 0 || !M) && _(R);
    }
    function D(R) {
      !h || !a.value && !C.value || I.value && V(R);
    }
    return t({
      handleClick: V,
      handlePointerDown: _,
      onClick: D,
      onPointerDown: A
    }), (R, M) => (y(), N("div", {
      ref_key: "handle",
      ref: $,
      "data-id": `${f(i)}-${f(h)}-${e.id}-${r.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(h),
      "data-handlepos": R.position,
      class: Ee(["vue-flow__handle", [
        `vue-flow__handle-${R.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(p),
        r.value,
        {
          connectable: I.value,
          connecting: S.value,
          connectablestart: C.value,
          connectableend: E.value,
          connectionindicator: I.value && (C.value && !m.value || E.value && m.value)
        }
      ]]),
      onMousedown: A,
      onTouchstartPassive: A,
      onClick: D
    }, [
      je(R.$slots, "default", { id: R.id })
    ], 42, bx));
  }
}), es = function({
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
    Ue(Ln, { type: "target", position: t, connectable: r, isValidConnection: o }),
    typeof a != "string" && a ? Ue(a) : Ue(de, [a]),
    Ue(Ln, { type: "source", position: e, connectable: r, isValidConnection: i })
  ];
};
es.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
es.inheritAttrs = !1;
es.compatConfig = { MODE: 3 };
const _x = es, ts = function({
  targetPosition: e = ke.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: r,
  data: o
}) {
  const i = o.label ?? t;
  return [
    Ue(Ln, { type: "target", position: e, connectable: n, isValidConnection: r }),
    typeof i != "string" && i ? Ue(i) : Ue(de, [i])
  ];
};
ts.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
ts.inheritAttrs = !1;
ts.compatConfig = { MODE: 3 };
const $x = ts, ns = function({
  sourcePosition: e = ke.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: r,
  data: o
}) {
  const i = o.label ?? t;
  return [
    typeof i != "string" && i ? Ue(i) : Ue(de, [i]),
    Ue(Ln, { type: "source", position: e, connectable: n, isValidConnection: r })
  ];
};
ns.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
ns.inheritAttrs = !1;
ns.compatConfig = { MODE: 3 };
const Ex = ns, xx = ["transform"], Sx = ["width", "height", "x", "y", "rx", "ry"], Cx = ["y"], Nx = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, Ix = /* @__PURE__ */ Se({
  ...Nx,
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
    Ge(o), Ne([() => e.x, () => e.y, n, () => e.label], o);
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
        style: Ye(i.labelBgStyle),
        rx: i.labelBgBorderRadius,
        ry: i.labelBgBorderRadius
      }, null, 12, Sx)) : K("", !0),
      v("text", Fo(i.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: i.labelStyle
      }), [
        je(i.$slots, "default", {}, () => [
          typeof i.label != "string" ? (y(), ce(bn(i.label), { key: 0 })) : (y(), N(de, { key: 1 }, [
            ge(q(i.label), 1)
          ], 64))
        ])
      ], 16, Cx)
    ], 8, xx));
  }
}), Tx = ["id", "d", "marker-end", "marker-start"], Mx = ["d", "stroke-width"], Ox = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, fr = /* @__PURE__ */ Se({
  ...Ox,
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
    const n = X(null), r = X(null), o = X(null), i = kl();
    return t({
      pathEl: n,
      interactionEl: r,
      labelEl: o
    }), (s, a) => (y(), N(de, null, [
      v("path", Fo(f(i), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, Tx),
      s.interactionWidth ? (y(), N("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: r,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, Mx)) : K("", !0),
      s.label && s.labelX && s.labelY ? (y(), ce(Ix, {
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
function eh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: r
}) {
  const o = Math.abs(n - e) / 2, i = n < e ? n + o : n - o, s = Math.abs(r - t) / 2, a = r < t ? r + s : r - s;
  return [i, a, o, s];
}
function th({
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
function Vr(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Ic({ pos: e, x1: t, y1: n, x2: r, y2: o, c: i }) {
  let s, a;
  switch (e) {
    case ke.Left:
      s = t - Vr(t - r, i), a = n;
      break;
    case ke.Right:
      s = t + Vr(r - t, i), a = n;
      break;
    case ke.Top:
      s = t, a = n - Vr(n - o, i);
      break;
    case ke.Bottom:
      s = t, a = n + Vr(o - n, i);
      break;
  }
  return [s, a];
}
function os(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = ke.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: s = ke.Top,
    curvature: a = 0.25
  } = e, [l, c] = Ic({
    pos: r,
    x1: t,
    y1: n,
    x2: o,
    y2: i,
    c: a
  }), [u, d] = Ic({
    pos: s,
    x1: o,
    y1: i,
    x2: t,
    y2: n,
    c: a
  }), [p, h, w, b] = th({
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
function Tc({ pos: e, x1: t, y1: n, x2: r, y2: o }) {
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
function nh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = ke.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: s = ke.Top
  } = e, [a, l] = Tc({
    pos: r,
    x1: t,
    y1: n,
    x2: o,
    y2: i
  }), [c, u] = Tc({
    pos: s,
    x1: o,
    y1: i,
    x2: t,
    y2: n
  }), [d, p, h, w] = th({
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
const Mc = {
  [ke.Left]: { x: -1, y: 0 },
  [ke.Right]: { x: 1, y: 0 },
  [ke.Top]: { x: 0, y: -1 },
  [ke.Bottom]: { x: 0, y: 1 }
};
function Ax({
  source: e,
  sourcePosition: t = ke.Bottom,
  target: n
}) {
  return t === ke.Left || t === ke.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Oc(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function Rx({
  source: e,
  sourcePosition: t = ke.Bottom,
  target: n,
  targetPosition: r = ke.Top,
  center: o,
  offset: i
}) {
  const s = Mc[t], a = Mc[r], l = { x: e.x + s.x * i, y: e.y + s.y * i }, c = { x: n.x + a.x * i, y: n.y + a.y * i }, u = Ax({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", p = u[d];
  let h, w, b;
  const g = { x: 0, y: 0 }, $ = { x: 0, y: 0 }, [C, E, m, S] = eh({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    w = o.x ?? C, b = o.y ?? E;
    const V = [
      { x: w, y: l.y },
      { x: w, y: c.y }
    ], I = [
      { x: l.x, y: b },
      { x: c.x, y: b }
    ];
    s[d] === p ? h = d === "x" ? V : I : h = d === "x" ? I : V;
  } else {
    const V = [{ x: l.x, y: c.y }], I = [{ x: c.x, y: l.y }];
    if (d === "x" ? h = s.x === p ? I : V : h = s.y === p ? V : I, t === r) {
      const H = Math.abs(e[d] - n[d]);
      if (H <= i) {
        const k = Math.min(i - 1, i - H);
        s[d] === p ? g[d] = (l[d] > e[d] ? -1 : 1) * k : $[d] = (c[d] > n[d] ? -1 : 1) * k;
      }
    }
    if (t !== r) {
      const H = d === "x" ? "y" : "x", k = s[d] === a[H], T = l[H] > c[H], x = l[H] < c[H];
      (s[d] === 1 && (!k && T || k && x) || s[d] !== 1 && (!k && x || k && T)) && (h = d === "x" ? V : I);
    }
    const A = { x: l.x + g.x, y: l.y + g.y }, D = { x: c.x + $.x, y: c.y + $.y }, R = Math.max(Math.abs(A.x - h[0].x), Math.abs(D.x - h[0].x)), M = Math.max(Math.abs(A.y - h[0].y), Math.abs(D.y - h[0].y));
    R >= M ? (w = (A.x + D.x) / 2, b = h[0].y) : (w = h[0].x, b = (A.y + D.y) / 2);
  }
  return [[
    e,
    { x: l.x + g.x, y: l.y + g.y },
    ...h,
    { x: c.x + $.x, y: c.y + $.y },
    n
  ], w, b, m, S];
}
function Dx(e, t, n, r) {
  const o = Math.min(Oc(e, t) / 2, Oc(t, n) / 2, r), { x: i, y: s } = t;
  if (e.x === i && i === n.x || e.y === s && s === n.y)
    return `L${i} ${s}`;
  if (e.y === s) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${i + o * c},${s}Q ${i},${s} ${i},${s + o * u}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${i},${s + o * l}Q ${i},${s} ${i + o * a},${s}`;
}
function el(e) {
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
  } = e, [d, p, h, w, b] = Rx({
    source: { x: t, y: n },
    sourcePosition: r,
    target: { x: o, y: i },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce(($, C, E) => {
    let m;
    return E > 0 && E < d.length - 1 ? m = Dx(d[E - 1], C, d[E + 1], a) : m = `${E === 0 ? "M" : "L"}${C.x} ${C.y}`, $ += m, $;
  }, ""), p, h, w, b];
}
function Px(e) {
  const { sourceX: t, sourceY: n, targetX: r, targetY: o } = e, [i, s, a, l] = eh({
    sourceX: t,
    sourceY: n,
    targetX: r,
    targetY: o
  });
  return [`M ${t},${n}L ${r},${o}`, i, s, a, l];
}
const Lx = Se({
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
      const [n, r, o] = Px(e);
      return Ue(fr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Bx = Lx, Vx = Se({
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
      const [n, r, o] = el({
        ...e,
        sourcePosition: e.sourcePosition ?? ke.Bottom,
        targetPosition: e.targetPosition ?? ke.Top
      });
      return Ue(fr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), oh = Vx, Fx = Se({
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
    return () => Ue(oh, { ...e, ...t, borderRadius: 0 });
  }
}), zx = Fx, Hx = Se({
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
      const [n, r, o] = os({
        ...e,
        sourcePosition: e.sourcePosition ?? ke.Bottom,
        targetPosition: e.targetPosition ?? ke.Top
      });
      return Ue(fr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Ux = Hx, qx = Se({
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
      const [n, r, o] = nh({
        ...e,
        sourcePosition: e.sourcePosition ?? ke.Bottom,
        targetPosition: e.targetPosition ?? ke.Top
      });
      return Ue(fr, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Wx = qx, jx = {
  input: Ex,
  default: _x,
  output: $x
}, Gx = {
  default: Ux,
  straight: Bx,
  step: zx,
  smoothstep: oh,
  simplebezier: Wx
};
function Yx(e, t, n) {
  const r = j(() => (b) => t.value.get(b)), o = j(() => (b) => n.value.get(b)), i = j(() => {
    const b = {
      ...Gx,
      ...e.edgeTypes
    }, g = Object.keys(b);
    for (const $ of e.edges)
      $.type && !g.includes($.type) && (b[$.type] = $.type);
    return b;
  }), s = j(() => {
    const b = {
      ...jx,
      ...e.nodeTypes
    }, g = Object.keys(b);
    for (const $ of e.nodes)
      $.type && !g.includes($.type) && (b[$.type] = $.type);
    return b;
  }), a = j(() => e.onlyRenderVisibleElements ? Fp(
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
      for (const g of e.edges) {
        const $ = t.value.get(g.source), C = t.value.get(g.target);
        WE({
          sourcePos: $.computedPosition || { x: 0, y: 0 },
          targetPos: C.computedPosition || { x: 0, y: 0 },
          sourceWidth: $.dimensions.width,
          sourceHeight: $.dimensions.height,
          targetWidth: C.dimensions.width,
          targetHeight: C.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && b.push(g);
      }
      return b;
    }
    return e.edges;
  }), c = j(() => [...a.value, ...l.value]), u = j(() => {
    const b = [];
    for (const g of e.nodes)
      g.selected && b.push(g);
    return b;
  }), d = j(() => {
    const b = [];
    for (const g of e.edges)
      g.selected && b.push(g);
    return b;
  }), p = j(() => [
    ...u.value,
    ...d.value
  ]), h = j(() => {
    const b = [];
    for (const g of e.nodes)
      g.dimensions.width && g.dimensions.height && g.handleBounds !== void 0 && b.push(g);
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
class On {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = qn()) == null ? void 0 : t.appContext.app, r = n?.config.globalProperties.$vueFlowStorage ?? On.instance;
    return On.instance = r ?? new On(), n && (n.config.globalProperties.$vueFlowStorage = On.instance), On.instance;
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
    const r = Qp(), o = _l(r), i = {};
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
    }), c = Yx(o, a, l), u = wx(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...i,
      ...c,
      ...u,
      ...z0(o),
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
  const t = On.getInstance(), n = $f(), r = typeof e == "object", o = r ? e : { id: e }, i = o.id, s = i ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = qt(Nc, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = i ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? Ef(!0)).run(() => {
      Ne(
        c.applyDefault,
        (d, p, h) => {
          const w = (g) => {
            c.applyNodeChanges(g);
          }, b = (g) => {
            c.applyEdgeChanges(g);
          };
          d ? (c.onNodesChange(w), c.onEdgesChange(b)) : (c.hooks.value.nodesChange.off(w), c.hooks.value.edgesChange.off(b)), h(() => {
            c.hooks.value.nodesChange.off(w), c.hooks.value.edgesChange.off(b);
          });
        },
        { immediate: !0 }
      ), Wo(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : dr(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    r && a.setState(o);
  if (n && (on(Nc, a), n.vueFlowId = a.id), r) {
    const l = qn();
    l?.type.name !== "VueFlow" && a.emits.error(new nt(et.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function Xx(e) {
  const { emits: t, dimensions: n } = He();
  let r;
  Ge(() => {
    const o = () => {
      var i, s;
      if (!e.value || !(((s = (i = e.value).checkVisibility) == null ? void 0 : s.call(i)) ?? !0))
        return;
      const a = Zi(e.value);
      (a.width === 0 || a.height === 0) && t.error(new nt(et.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (r = new ResizeObserver(() => o()), r.observe(e.value)), ot(() => {
      window.removeEventListener("resize", o), r && e.value && r.unobserve(e.value);
    });
  });
}
const Kx = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, Zx = /* @__PURE__ */ Se({
  ...Kx,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (y(), N("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Ye({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), Jx = ["tabIndex"], Qx = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, eS = /* @__PURE__ */ Se({
  ...Qx,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: r, noPanClassName: o, disableKeyboardA11y: i, userSelectionActive: s } = He(), a = Jp(), l = X(null), c = Yp({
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
    Ge(() => {
      var w;
      i.value || (w = l.value) == null || w.focus({ preventScroll: !0 });
    });
    const u = j(() => Wl(r.value)), d = j(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function p(w) {
      t.selectionContextMenu({ event: w, nodes: r.value });
    }
    function h(w) {
      i.value || no[w.key] && (w.preventDefault(), a(
        {
          x: no[w.key].x,
          y: no[w.key].y
        },
        w.shiftKey
      ));
    }
    return (w, b) => !f(s) && u.value.width && u.value.height ? (y(), N("div", {
      key: 0,
      class: Ee(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: Ye({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      v("div", {
        ref_key: "el",
        ref: l,
        class: Ee([{ dragging: f(c) }, "vue-flow__nodesselection-rect"]),
        style: Ye(d.value),
        tabIndex: f(i) ? void 0 : -1,
        onContextmenu: p,
        onKeydown: h
      }, null, 46, Jx)
    ], 6)) : K("", !0);
  }
});
function tS(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const nS = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, oS = /* @__PURE__ */ Se({
  ...nS,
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
      multiSelectionKeyCode: g,
      multiSelectionActive: $,
      edgeLookup: C,
      nodeLookup: E,
      connectionLookup: m,
      defaultEdgeOptions: S,
      connectionStartHandle: _,
      panOnDrag: V
    } = He(), I = ht(null), A = ht(/* @__PURE__ */ new Set()), D = ht(/* @__PURE__ */ new Set()), R = ht(null), M = De(() => l.value && (e.isSelecting || i.value)), H = De(() => _.value !== null);
    let k = !1, T = !1;
    const x = Vo(b, { actInsideInputWithModifier: !1 }), L = Vo(g);
    Ne(x, (te) => {
      te && (p(d.value), h(u.value), c.value = !1);
    }), Ne(L, (te) => {
      $.value = te;
    });
    function B(te, Y) {
      return (G) => {
        G.target === Y && te?.(G);
      };
    }
    function W(te) {
      if (k || H.value) {
        k = !1;
        return;
      }
      o.paneClick(te), s(), c.value = !1;
    }
    function J(te) {
      var Y;
      if (Array.isArray(V.value) && ((Y = V.value) != null && Y.includes(2))) {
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
      if (R.value = ((Y = t.value) == null ? void 0 : Y.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || te.button !== 0 || te.target !== I.value || !R.value)
        return;
      (U = (G = te.target) == null ? void 0 : G.setPointerCapture) == null || U.call(G, te.pointerId);
      const { x: le, y: _e } = tS(te, R.value);
      T = !0, k = !1, s(), a.value = {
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
      if (!R.value || !a.value)
        return;
      k = !0;
      const { x: G, y: U } = Pt(te, R.value), { startX: le = 0, startY: _e = 0 } = a.value, Oe = {
        startX: le,
        startY: _e,
        x: G < le ? G : le,
        y: U < _e ? U : _e,
        width: Math.abs(G - le),
        height: Math.abs(U - _e)
      }, we = A.value, ae = D.value;
      A.value = new Set(
        Fp(n.value, Oe, r.value, w.value === ql.Partial, !0).map(
          (P) => P.id
        )
      ), D.value = /* @__PURE__ */ new Set();
      const O = ((Y = S.value) == null ? void 0 : Y.selectable) ?? !0;
      for (const P of A.value) {
        const z = m.value.get(P);
        if (z)
          for (const { edgeId: Q } of z.values()) {
            const oe = C.value.get(Q);
            oe && (oe.selectable ?? O) && D.value.add(Q);
          }
      }
      if (!Cc(we, A.value)) {
        const P = mn(E.value, A.value, !0);
        o.nodesChange(P);
      }
      if (!Cc(ae, D.value)) {
        const P = mn(C.value, D.value);
        o.edgesChange(P);
      }
      a.value = Oe, i.value = !0, c.value = !1;
    }
    function ee(te) {
      var Y;
      te.button !== 0 || !T || ((Y = te.target) == null || Y.releasePointerCapture(te.pointerId), !i.value && a.value && te.target === I.value && W(te), i.value = !1, a.value = null, c.value = A.value.size > 0, o.selectionEnd(te), e.selectionKeyPressed && (k = !1), T = !1);
    }
    return (te, Y) => (y(), N("div", {
      ref_key: "container",
      ref: I,
      class: Ee(["vue-flow__pane vue-flow__container", { selection: te.isSelecting }]),
      onClick: Y[0] || (Y[0] = (G) => M.value ? void 0 : B(W, I.value)(G)),
      onContextmenu: Y[1] || (Y[1] = (G) => B(J, I.value)(G)),
      onWheelPassive: Y[2] || (Y[2] = (G) => B(ie, I.value)(G)),
      onPointerenter: Y[3] || (Y[3] = (G) => M.value ? void 0 : f(o).paneMouseEnter(G)),
      onPointerdown: Y[4] || (Y[4] = (G) => M.value ? fe(G) : f(o).paneMouseMove(G)),
      onPointermove: Y[5] || (Y[5] = (G) => M.value ? Z(G) : f(o).paneMouseMove(G)),
      onPointerup: Y[6] || (Y[6] = (G) => M.value ? ee(G) : void 0),
      onPointerleave: Y[7] || (Y[7] = (G) => f(o).paneMouseLeave(G))
    }, [
      je(te.$slots, "default"),
      f(i) && f(a) ? (y(), ce(Zx, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : K("", !0),
      f(c) && f(d).length ? (y(), ce(eS, { key: 1 })) : K("", !0)
    ], 34));
  }
}), rS = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, iS = /* @__PURE__ */ Se({
  ...rS,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: r } = He(), o = j(() => n.value ? !r.value : !1), i = j(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (y(), N("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ye({ transform: i.value, opacity: o.value ? 0 : void 0 })
    }, [
      je(s.$slots, "default")
    ], 4));
  }
}), sS = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, aS = /* @__PURE__ */ Se({
  ...sS,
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
      noWheelClassName: g,
      noPanClassName: $,
      emits: C,
      connectionStartHandle: E,
      userSelectionActive: m,
      paneDragging: S,
      d3Zoom: _,
      d3Selection: V,
      d3ZoomHandler: I,
      viewport: A,
      viewportRef: D,
      paneClickDistance: R
    } = He();
    Xx(D);
    const M = ht(!1), H = ht(!1);
    let k = null, T = !1, x = 0, L = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const B = Vo(a), W = Vo(s), J = Vo(i), ie = De(
      () => (!W.value || W.value && s.value === !0) && (B.value || d.value)
    ), fe = De(() => B.value || l.value), Z = De(() => s.value === !0 && ie.value !== !0), ee = De(
      () => W.value && s.value !== !0 || m.value || Z.value
    ), te = De(() => E.value !== null);
    Ge(() => {
      if (!D.value) {
        dr("Viewport element is missing");
        return;
      }
      const _e = D.value, Oe = _e.getBoundingClientRect(), we = xE().clickDistance(R.value).scaleExtent([t.value, n.value]).translateExtent(o.value), ae = xt(_e).call(we), O = ae.on("wheel.zoom"), P = lo.translate(r.value.x ?? 0, r.value.y ?? 0).scale(an(r.value.zoom ?? 1, t.value, n.value)), z = [
        [0, 0],
        [Oe.width, Oe.height]
      ], Q = we.constrain()(P, z, o.value);
      we.transform(ae, Q), we.wheelDelta(Za), _.value = we, V.value = ae, I.value = O, A.value = { x: Q.x, y: Q.y, zoom: Q.k }, we.on("start", (oe) => {
        var ye;
        if (!oe.sourceEvent)
          return null;
        x = oe.sourceEvent.button, M.value = !0;
        const $e = U(oe.transform);
        ((ye = oe.sourceEvent) == null ? void 0 : ye.type) === "mousedown" && (S.value = !0), L = $e, C.viewportChangeStart($e), C.moveStart({ event: oe, flowTransform: $e });
      }), we.on("end", (oe) => {
        if (!oe.sourceEvent)
          return null;
        if (M.value = !1, S.value = !1, Y(ie.value, x ?? 0) && !T && C.paneContextMenu(oe.sourceEvent), T = !1, G(L, oe.transform)) {
          const ye = U(oe.transform);
          L = ye, C.viewportChangeEnd(ye), C.moveEnd({ event: oe, flowTransform: ye });
        }
      }), we.filter((oe) => {
        var ye;
        const $e = J.value || w.value, Ie = h.value && oe.ctrlKey, Ce = oe.button, Me = oe.type === "wheel";
        if (Ce === 1 && oe.type === "mousedown" && (le(oe, "vue-flow__node") || le(oe, "vue-flow__edge")))
          return !0;
        if (!ie.value && !$e && !fe.value && !p.value && !h.value || m.value || te.value && !Me || !p.value && oe.type === "dblclick" || le(oe, g.value) && Me || le(oe, $.value) && (!Me || fe.value && Me && !J.value) || !h.value && oe.ctrlKey && Me || !$e && !fe.value && !Ie && Me)
          return !1;
        if (!h && oe.type === "touchstart" && ((ye = oe.touches) == null ? void 0 : ye.length) > 1)
          return oe.preventDefault(), !1;
        if (!ie.value && (oe.type === "mousedown" || oe.type === "touchstart") || Z.value && Array.isArray(d.value) && d.value.includes(0) && Ce === 0 || Array.isArray(d.value) && !d.value.includes(Ce) && (oe.type === "mousedown" || oe.type === "touchstart"))
          return !1;
        const Re = Array.isArray(d.value) && d.value.includes(Ce) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !Ce || Ce <= 1;
        return (!oe.ctrlKey || B.value || Me) && Re;
      }), Ne(
        [m, ie],
        () => {
          m.value && !M.value ? we.on("zoom", null) : m.value || we.on("zoom", (oe) => {
            A.value = { x: oe.transform.x, y: oe.transform.y, zoom: oe.transform.k };
            const ye = U(oe.transform);
            T = Y(ie.value, x ?? 0), C.viewportChange(ye), C.move({ event: oe, flowTransform: ye });
          });
        },
        { immediate: !0 }
      ), Ne(
        [m, fe, c, J, h, b, g],
        () => {
          fe.value && !J.value && !m.value ? ae.on(
            "wheel.zoom",
            (oe) => {
              if (le(oe, g.value))
                return !1;
              const ye = J.value || w.value, $e = h.value && oe.ctrlKey;
              if (!(!b.value || fe.value || ye || $e))
                return !1;
              oe.preventDefault(), oe.stopImmediatePropagation();
              const Ce = ae.property("__zoom").k || 1, Me = Qo();
              if (!B.value && oe.ctrlKey && h.value && Me) {
                const vo = At(oe), Wn = Za(oe), xn = Ce * 2 ** Wn;
                we.scaleTo(ae, xn, vo, oe);
                return;
              }
              const Re = oe.deltaMode === 1 ? 20 : 1;
              let Be = c.value === Bo.Vertical ? 0 : oe.deltaX * Re, rt = c.value === Bo.Horizontal ? 0 : oe.deltaY * Re;
              !Me && oe.shiftKey && c.value !== Bo.Vertical && !Be && rt && (Be = rt, rt = 0), we.translateBy(
                ae,
                -(Be / Ce) * u.value,
                -(rt / Ce) * u.value
              );
              const dt = U(ae.property("__zoom"));
              k && clearTimeout(k), H.value ? (C.move({ event: oe, flowTransform: dt }), C.viewportChange(dt), k = setTimeout(() => {
                C.moveEnd({ event: oe, flowTransform: dt }), C.viewportChangeEnd(dt), H.value = !1;
              }, 150)) : (H.value = !0, C.moveStart({ event: oe, flowTransform: dt }), C.viewportChangeStart(dt));
            },
            { passive: !1 }
          ) : typeof O < "u" && ae.on(
            "wheel.zoom",
            function(oe, ye) {
              const $e = !b.value && oe.type === "wheel" && !oe.ctrlKey, Ie = J.value || w.value, Ce = h.value && oe.ctrlKey;
              if (!Ie && !l.value && !Ce && oe.type === "wheel" || $e || le(oe, g.value))
                return null;
              oe.preventDefault(), O.call(this, oe, ye);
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
      ref: D,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      F(oS, {
        "is-selecting": ee.value,
        "selection-key-pressed": f(W),
        class: Ee({
          connecting: te.value,
          dragging: f(S),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: se(() => [
          F(iS, null, {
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
}), lS = ["id"], uS = ["id"], cS = ["id"], dS = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, fS = /* @__PURE__ */ Se({
  ...dS,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: r } = He();
    return (o, i) => (y(), N(de, null, [
      v("div", {
        id: `${f(Mp)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + q(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, lS),
      v("div", {
        id: `${f(Op)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, uS),
      f(n) ? K("", !0) : (y(), N("div", {
        key: 0,
        id: `${f(ME)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, q(f(r)), 9, cS))
    ], 64));
  }
});
function pS() {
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
function hS(e, t, n) {
  return n === ke.Left ? e - t : n === ke.Right ? e + t : e;
}
function vS(e, t, n) {
  return n === ke.Top ? e - t : n === ke.Bottom ? e + t : e;
}
const Xl = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: r = ke.Top,
  type: o
}) {
  return Ue("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: hS(t, e, r),
    cy: vS(n, e, r),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
Xl.props = ["radius", "centerX", "centerY", "position", "type"];
Xl.compatConfig = { MODE: 3 };
const Ac = Xl, gS = Se({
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
      edgesUpdatable: g,
      edgesFocusable: $,
      hooks: C
    } = He(), E = j(() => u(e.id)), { emit: m, on: S } = ax(E.value, i), _ = qt(Qi), V = qn(), I = X(!1), A = X(!1), D = X(""), R = X(null), M = X("source"), H = X(null), k = De(
      () => typeof E.value.selectable > "u" ? b.value : E.value.selectable
    ), T = De(() => typeof E.value.updatable > "u" ? g.value : E.value.updatable), x = De(() => typeof E.value.focusable > "u" ? $.value : E.value.focusable);
    on(rx, e.id), on(ix, H);
    const L = j(() => E.value.class instanceof Function ? E.value.class(E.value) : E.value.class), B = j(() => E.value.style instanceof Function ? E.value.style(E.value) : E.value.style), W = j(() => {
      const P = E.value.type || "default", z = _?.[`edge-${P}`];
      if (z)
        return z;
      let Q = E.value.template ?? l.value[P];
      if (typeof Q == "string" && V) {
        const oe = Object.keys(V.appContext.components);
        oe && oe.includes(P) && (Q = Sf(P, !1));
      }
      return Q && typeof Q != "string" ? Q : (i.error(new nt(et.EDGE_TYPE_MISSING, Q)), !1);
    }), { handlePointerDown: J } = Kp({
      nodeId: D,
      handleId: R,
      type: M,
      isValidConnection: p,
      edgeUpdaterType: M,
      onEdgeUpdate: Z,
      onEdgeUpdateEnd: ee
    });
    return () => {
      const P = d(E.value.source), z = d(E.value.target), Q = "pathOptions" in E.value ? E.value.pathOptions : {};
      if (!P && !z)
        return i.error(new nt(et.EDGE_SOURCE_TARGET_MISSING, E.value.id, E.value.source, E.value.target)), null;
      if (!P)
        return i.error(new nt(et.EDGE_SOURCE_MISSING, E.value.id, E.value.source)), null;
      if (!z)
        return i.error(new nt(et.EDGE_TARGET_MISSING, E.value.id, E.value.target)), null;
      if (!E.value || E.value.hidden || P.hidden || z.hidden)
        return null;
      let oe;
      r.value === $n.Strict ? oe = P.handleBounds.source : oe = [...P.handleBounds.source || [], ...P.handleBounds.target || []];
      const ye = kc(oe, E.value.sourceHandle);
      let $e;
      r.value === $n.Strict ? $e = z.handleBounds.target : $e = [...z.handleBounds.target || [], ...z.handleBounds.source || []];
      const Ie = kc($e, E.value.targetHandle), Ce = ye?.position || ke.Bottom, Me = Ie?.position || ke.Top, { x: Re, y: Be } = uo(P, ye, Ce), { x: rt, y: dt } = uo(z, Ie, Me);
      return E.value.sourceX = Re, E.value.sourceY = Be, E.value.targetX = rt, E.value.targetY = dt, Ue(
        "g",
        {
          ref: H,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${W.value === !1 ? "default" : E.value.type || "default"}`,
            a.value,
            L.value,
            {
              updating: I.value,
              selected: E.value.selected,
              animated: E.value.animated,
              inactive: !k.value && !C.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: x.value ? 0 : void 0,
          "aria-label": E.value.ariaLabel === null ? void 0 : E.value.ariaLabel ?? `Edge from ${E.value.source} to ${E.value.target}`,
          "aria-describedby": x.value ? `${Op}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: x.value ? "group" : "img",
          ...E.value.domAttributes,
          onClick: Y,
          onContextmenu: G,
          onDblclick: U,
          onMouseenter: le,
          onMousemove: _e,
          onMouseleave: Oe,
          onKeyDown: x.value ? O : void 0
        },
        [
          A.value ? null : Ue(W.value === !1 ? l.value.default : W.value, {
            id: e.id,
            sourceNode: P,
            targetNode: z,
            source: E.value.source,
            target: E.value.target,
            type: E.value.type,
            updatable: T.value,
            selected: E.value.selected,
            animated: E.value.animated,
            label: E.value.label,
            labelStyle: E.value.labelStyle,
            labelShowBg: E.value.labelShowBg,
            labelBgStyle: E.value.labelBgStyle,
            labelBgPadding: E.value.labelBgPadding,
            labelBgBorderRadius: E.value.labelBgBorderRadius,
            data: E.value.data,
            events: { ...E.value.events, ...S },
            style: B.value,
            markerStart: `url('#${Jo(E.value.markerStart, t)}')`,
            markerEnd: `url('#${Jo(E.value.markerEnd, t)}')`,
            sourcePosition: Ce,
            targetPosition: Me,
            sourceX: Re,
            sourceY: Be,
            targetX: rt,
            targetY: dt,
            sourceHandleId: E.value.sourceHandle,
            targetHandleId: E.value.targetHandle,
            interactionWidth: E.value.interactionWidth,
            ...Q
          }),
          [
            T.value === "source" || T.value === !0 ? [
              Ue(
                "g",
                {
                  onMousedown: we,
                  onMouseenter: ie,
                  onMouseout: fe
                },
                Ue(Ac, {
                  position: Ce,
                  centerX: Re,
                  centerY: Be,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            T.value === "target" || T.value === !0 ? [
              Ue(
                "g",
                {
                  onMousedown: ae,
                  onMouseenter: ie,
                  onMouseout: fe
                },
                Ue(Ac, {
                  position: Me,
                  centerX: rt,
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
      I.value = !0;
    }
    function fe() {
      I.value = !1;
    }
    function Z(P, z) {
      m.update({ event: P, edge: E.value, connection: z });
    }
    function ee(P) {
      m.updateEnd({ event: P, edge: E.value }), A.value = !1;
    }
    function te(P, z) {
      P.button === 0 && (A.value = !0, D.value = z ? E.value.target : E.value.source, R.value = (z ? E.value.targetHandle : E.value.sourceHandle) ?? null, M.value = z ? "target" : "source", m.updateStart({ event: P, edge: E.value }), J(P));
    }
    function Y(P) {
      var z;
      const Q = { event: P, edge: E.value };
      k.value && (s.value = !1, E.value.selected && h.value ? (c([E.value]), (z = H.value) == null || z.blur()) : n([E.value])), m.click(Q);
    }
    function G(P) {
      m.contextMenu({ event: P, edge: E.value });
    }
    function U(P) {
      m.doubleClick({ event: P, edge: E.value });
    }
    function le(P) {
      m.mouseEnter({ event: P, edge: E.value });
    }
    function _e(P) {
      m.mouseMove({ event: P, edge: E.value });
    }
    function Oe(P) {
      m.mouseLeave({ event: P, edge: E.value });
    }
    function we(P) {
      te(P, !0);
    }
    function ae(P) {
      te(P, !1);
    }
    function O(P) {
      var z;
      !w.value && Ap.includes(P.key) && k.value && (P.key === "Escape" ? ((z = H.value) == null || z.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), mS = gS, yS = Se({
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
    } = He(), p = (e = qt(Qi)) == null ? void 0 : e["connection-line"], h = j(() => {
      var C;
      return d((C = r.value) == null ? void 0 : C.nodeId);
    }), w = j(() => {
      var C;
      return d((C = o.value) == null ? void 0 : C.nodeId) ?? null;
    }), b = j(() => ({
      x: (i.value.x - u.value.x) / u.value.zoom,
      y: (i.value.y - u.value.y) / u.value.zoom
    })), g = j(
      () => l.value.markerStart ? `url(#${Jo(l.value.markerStart, t)})` : ""
    ), $ = j(
      () => l.value.markerEnd ? `url(#${Jo(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var C, E, m;
      if (!h.value || !r.value)
        return null;
      const S = r.value.id, _ = r.value.type, V = h.value.handleBounds;
      let I = V?.[_] ?? [];
      if (n.value === $n.Loose) {
        const B = V?.[_ === "source" ? "target" : "source"] ?? [];
        I = [...I, ...B];
      }
      if (!I)
        return null;
      const A = (S ? I.find((B) => B.id === S) : I[0]) ?? null, D = A?.position ?? ke.Top, { x: R, y: M } = uo(h.value, A, D);
      let H = null;
      w.value && (n.value === $n.Strict ? H = ((C = w.value.handleBounds[_ === "source" ? "target" : "source"]) == null ? void 0 : C.find(
        (B) => {
          var W;
          return B.id === ((W = o.value) == null ? void 0 : W.id);
        }
      )) || null : H = ((E = [...w.value.handleBounds.source ?? [], ...w.value.handleBounds.target ?? []]) == null ? void 0 : E.find(
        (B) => {
          var W;
          return B.id === ((W = o.value) == null ? void 0 : W.id);
        }
      )) || null);
      const k = ((m = o.value) == null ? void 0 : m.position) ?? (D ? Ja[D] : null);
      if (!D || !k)
        return null;
      const T = s.value ?? l.value.type ?? Tn.Bezier;
      let x = "";
      const L = {
        sourceX: R,
        sourceY: M,
        sourcePosition: D,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: k
      };
      return T === Tn.Bezier ? [x] = os(L) : T === Tn.Step ? [x] = el({
        ...L,
        borderRadius: 0
      }) : T === Tn.SmoothStep ? [x] = el(L) : T === Tn.SimpleBezier ? [x] = nh(L) : x = `M${R},${M} ${b.value.x},${b.value.y}`, Ue(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Ue(
          "g",
          { class: "vue-flow__connection" },
          p ? Ue(p, {
            sourceX: R,
            sourceY: M,
            sourcePosition: D,
            targetX: b.value.x,
            targetY: b.value.y,
            targetPosition: k,
            sourceNode: h.value,
            sourceHandle: A,
            targetNode: w.value,
            targetHandle: H,
            markerEnd: $.value,
            markerStart: g.value,
            connectionStatus: c.value
          }) : Ue("path", {
            d: x,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": $.value,
            "marker-start": g.value
          })
        )
      );
    };
  }
}), wS = yS, bS = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], kS = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, _S = /* @__PURE__ */ Se({
  ...kS,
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
      t.type === f(xi).ArrowClosed ? (y(), N("polyline", {
        key: 0,
        style: Ye({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : K("", !0),
      t.type === f(xi).Arrow ? (y(), N("polyline", {
        key: 1,
        style: Ye({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : K("", !0)
    ], 8, bS));
  }
}), $S = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, ES = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, xS = /* @__PURE__ */ Se({
  ...ES,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: r, defaultMarkerColor: o } = He(), i = j(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (c) => {
        if (c) {
          const u = Jo(c, t);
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
    return (s, a) => (y(), N("svg", $S, [
      v("defs", null, [
        (y(!0), N(de, null, Te(i.value, (l) => (y(), ce(_S, {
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
}), SS = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, CS = /* @__PURE__ */ Se({
  ...SS,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: r } = He();
    return (o, i) => (y(), N(de, null, [
      F(xS),
      (y(!0), N(de, null, Te(f(n), (s) => (y(), N("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ye({ zIndex: f(jE)(s, f(t), f(r)) })
      }, [
        F(f(mS), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      F(f(wS))
    ], 64));
  }
}), NS = Se({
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
      snapToGrid: g,
      snapGrid: $,
      nodeDragThreshold: C,
      nodesDraggable: E,
      elementsSelectable: m,
      nodesConnectable: S,
      nodesFocusable: _,
      hooks: V
    } = He(), I = X(null);
    on(Gp, I), on(Yl, e.id);
    const A = qt(Qi), D = qn(), R = Jp(), { node: M, parentNode: H } = Zp(e.id), { emit: k, on: T } = cx(M, s), x = De(() => typeof M.draggable > "u" ? E.value : M.draggable), L = De(() => typeof M.selectable > "u" ? m.value : M.selectable), B = De(() => typeof M.connectable > "u" ? S.value : M.connectable), W = De(() => typeof M.focusable > "u" ? _.value : M.focusable), J = j(
      () => L.value || x.value || V.value.nodeClick.hasListeners() || V.value.nodeDoubleClick.hasListeners() || V.value.nodeMouseEnter.hasListeners() || V.value.nodeMouseMove.hasListeners() || V.value.nodeMouseLeave.hasListeners()
    ), ie = De(() => !!M.dimensions.width && !!M.dimensions.height), fe = j(() => {
      const z = M.type || "default", Q = A?.[`node-${z}`];
      if (Q)
        return Q;
      let oe = M.template || d.value[z];
      if (typeof oe == "string" && D) {
        const ye = Object.keys(D.appContext.components);
        ye && ye.includes(z) && (oe = Sf(z, !1));
      }
      return oe && typeof oe != "string" ? oe : (s.error(new nt(et.NODE_TYPE_MISSING, oe)), !1);
    }), Z = Yp({
      id: e.id,
      el: I,
      disabled: () => !x.value,
      selectable: L,
      dragHandle: () => M.dragHandle,
      onStart(z) {
        k.dragStart(z);
      },
      onDrag(z) {
        k.drag(z);
      },
      onStop(z) {
        k.dragStop(z);
      },
      onClick(z) {
        O(z);
      }
    }), ee = j(() => M.class instanceof Function ? M.class(M) : M.class), te = j(() => {
      const z = (M.style instanceof Function ? M.style(M) : M.style) || {}, Q = M.width instanceof Function ? M.width(M) : M.width, oe = M.height instanceof Function ? M.height(M) : M.height;
      return !z.width && Q && (z.width = typeof Q == "string" ? Q : `${Q}px`), !z.height && oe && (z.height = typeof oe == "string" ? oe : `${oe}px`), z;
    }), Y = De(() => Number(M.zIndex ?? te.value.zIndex ?? 0));
    return u((z) => {
      (z.includes(e.id) || !z.length) && U();
    }), Ge(() => {
      Ne(
        () => M.hidden,
        (z = !1, Q, oe) => {
          !z && I.value && (e.resizeObserver.observe(I.value), oe(() => {
            I.value && e.resizeObserver.unobserve(I.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => M.type, () => M.sourcePosition, () => M.targetPosition], () => {
      qe(() => {
        c([{ id: e.id, nodeElement: I.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => M.position.x,
        () => M.position.y,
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
        () => M.selected,
        () => M.dimensions.height,
        () => M.dimensions.width,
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
          z: Ie + (h.value && M.selected ? 1e3 : 0)
        };
        typeof oe < "u" && typeof ye < "u" ? M.computedPosition = FE({ x: oe, y: ye, z: $e }, Ce) : M.computedPosition = Ce;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => M.extent, p], ([z, Q], [oe, ye]) => {
      (z !== oe || Q !== ye) && G();
    }), M.extent === "parent" || typeof M.extent == "object" && "range" in M.extent && M.extent.range === "parent" ? za(() => ie).toBe(!0).then(G) : G(), () => M.hidden ? null : Ue(
      "div",
      {
        ref: I,
        "data-id": M.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${fe.value === !1 ? "default" : M.type || "default"}`,
          {
            [n.value]: x.value,
            dragging: Z?.value,
            draggable: x.value,
            selected: M.selected,
            selectable: L.value,
            parent: M.isParent
          },
          ee.value
        ],
        style: {
          visibility: ie.value ? "visible" : "hidden",
          zIndex: M.computedPosition.z ?? Y.value,
          transform: `translate(${M.computedPosition.x}px,${M.computedPosition.y}px)`,
          pointerEvents: J.value ? "all" : "none",
          ...te.value
        },
        tabIndex: W.value ? 0 : void 0,
        role: W.value ? "group" : void 0,
        "aria-describedby": w.value ? void 0 : `${Mp}-${t}`,
        "aria-label": M.ariaLabel,
        "aria-roledescription": "node",
        ...M.domAttributes,
        onMouseenter: le,
        onMousemove: _e,
        onMouseleave: Oe,
        onContextmenu: we,
        onClick: O,
        onDblclick: ae,
        onKeydown: P
      },
      [
        Ue(fe.value === !1 ? d.value.default : fe.value, {
          id: M.id,
          type: M.type,
          data: M.data,
          events: { ...M.events, ...T },
          selected: M.selected,
          resizing: M.resizing,
          dragging: Z.value,
          connectable: B.value,
          position: M.computedPosition,
          dimensions: M.dimensions,
          isValidTargetPos: M.isValidTargetPos,
          isValidSourcePos: M.isValidSourcePos,
          parent: M.parentNode,
          parentNodeId: M.parentNode,
          zIndex: M.computedPosition.z ?? Y.value,
          targetPosition: M.targetPosition,
          sourcePosition: M.sourcePosition,
          label: M.label,
          dragHandle: M.dragHandle,
          onUpdateNodeInternals: U
        })
      ]
    );
    function G() {
      const z = M.computedPosition, { computedPosition: Q, position: oe } = jl(
        M,
        g.value ? Ji(z, $.value) : z,
        s.error,
        p.value,
        H.value
      );
      (M.computedPosition.x !== Q.x || M.computedPosition.y !== Q.y) && (M.computedPosition = { ...M.computedPosition, ...Q }), (M.position.x !== oe.x || M.position.y !== oe.y) && (M.position = oe);
    }
    function U() {
      I.value && c([{ id: e.id, nodeElement: I.value, forceUpdate: !0 }]);
    }
    function le(z) {
      Z?.value || k.mouseEnter({ event: z, node: M });
    }
    function _e(z) {
      Z?.value || k.mouseMove({ event: z, node: M });
    }
    function Oe(z) {
      Z?.value || k.mouseLeave({ event: z, node: M });
    }
    function we(z) {
      return k.contextMenu({ event: z, node: M });
    }
    function ae(z) {
      return k.doubleClick({ event: z, node: M });
    }
    function O(z) {
      L.value && (!r.value || !x.value || C.value > 0) && Qa(
        M,
        i.value,
        l,
        a,
        o,
        !1,
        I.value
      ), k.click({ event: z, node: M });
    }
    function P(z) {
      if (!(Ka(z) || w.value))
        if (Ap.includes(z.key) && L.value) {
          const Q = z.key === "Escape";
          Qa(
            M,
            i.value,
            l,
            a,
            o,
            Q,
            I.value
          );
        } else x.value && M.selected && no[z.key] && (z.preventDefault(), b.value = `Moved selected node ${z.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~M.position.x}, y: ${~~M.position.y}`, R(
          {
            x: no[z.key].x,
            y: no[z.key].y
          },
          z.shiftKey
        ));
    }
  }
}), IS = NS, TS = {
  height: "0",
  width: "0"
}, MS = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Rc = /* @__PURE__ */ Se({
  ...MS,
  setup(e) {
    const { viewportRef: t } = He(), n = De(() => {
      var r;
      return (r = t.value) == null ? void 0 : r.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (r, o) => (y(), N("svg", null, [
      (y(), N("foreignObject", TS, [
        (y(), ce(ly, {
          to: n.value,
          disabled: !n.value
        }, [
          je(r.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function OS(e = { includeHiddenNodes: !1 }) {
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
const AS = { class: "vue-flow__nodes vue-flow__container" }, RS = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, DS = /* @__PURE__ */ Se({
  ...RS,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: r } = He(), o = OS(), i = X();
    return Ne(
      o,
      (s) => {
        s && qe(() => {
          r.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), Ge(() => {
      i.value = new ResizeObserver((s) => {
        const a = s.map((l) => ({
          id: l.target.getAttribute("data-id"),
          nodeElement: l.target,
          forceUpdate: !0
        }));
        qe(() => n(a));
      });
    }), ot(() => {
      var s;
      return (s = i.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (y(), N("div", AS, [
      i.value ? (y(!0), N(de, { key: 0 }, Te(f(t), (l, c, u, d) => {
        const p = [l.id];
        if (d && d.key === l.id && dy(d, p))
          return d;
        const h = (y(), ce(f(IS), {
          id: l.id,
          key: l.id,
          "resize-observer": i.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = p, h;
      }, a, 0), 128)) : K("", !0)
    ]));
  }
});
function PS() {
  const { emits: e } = He();
  Ge(() => {
    if (jp()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new nt(et.MISSING_STYLES));
    }
  });
}
const LS = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), BS = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, rh = /* @__PURE__ */ Se({
  ...BS,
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
    const r = e, o = xf(), i = xs(r, "modelValue", n), s = xs(r, "nodes", n), a = xs(r, "edges", n), l = He(r), c = hx({ modelValue: i, nodes: s, edges: a }, r, l);
    return gx(n, l.hooks), pS(), PS(), on(Qi, o), uy(c), t(l), (u, d) => (y(), N("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      F(aS, null, {
        default: se(() => [
          F(CS),
          LS,
          F(DS),
          je(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      je(u.$slots, "default"),
      F(fS)
    ], 512));
  }
}), VS = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, ih = /* @__PURE__ */ Se({
  ...VS,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = He(), r = j(() => `${t.position}`.split("-"));
    return (o, i) => (y(), N("div", {
      class: Ee(["vue-flow__panel", r.value]),
      style: Ye({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      je(o.$slots, "default")
    ], 6));
  }
}), er = 268, pr = 96, tl = 64, Ao = 6, nl = 8, Ps = nl * 2, FS = 4, sh = 28, Ii = 304;
function ah(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), i = Math.max(
    1,
    Math.floor((Ii - Ps + Ao) / (tl + Ao))
  ), s = Math.min(o, FS, i), a = Math.ceil(o / s), l = o <= 2 ? er : Ps + s * tl + (s - 1) * Ao, c = Math.min(Ii, Math.max(er, l)), u = Math.floor((c - Ps - (s - 1) * Ao) / s);
  return {
    width: c,
    height: pr + Math.max(0, a - 1) * sh,
    columns: s,
    rows: a,
    cellWidth: u
  };
}
function tr(e) {
  return e === "combine";
}
function Kl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function zS(e) {
  return Kl(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function HS(e, t) {
  return zS(t);
}
function US(e) {
  return Kl(e).output_mode === "array" ? "array" : "object";
}
function qS(e, t, n) {
  return { kind: "combine", config: { ...Kl(e), mode: t, output_mode: n } };
}
function WS(e, t) {
  const n = e.nodes[t];
  if (!n || !tr(n.kind)) return null;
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
function jS(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function lh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const GS = 8;
function YS(e, t) {
  const n = lh(t), r = Number(n.batch_size), o = Number.isFinite(r) && r > 0 ? r : GS, i = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: i };
}
function XS(e, t) {
  return { kind: "for_each", config: {
    ...lh(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
function Zl(e, t) {
  if (t === "start") return "ok";
  const n = (e || "").toLowerCase();
  return n === "failed" || n === "error" ? "err" : n === "false" || n === "no" ? "false" : n === "reject" || n === "rejected" || n === "declined" || n === "timeout" || n === "timed_out" ? "reject" : n === "true" || n === "yes" || n === "approve" || n === "approved" || n === "result" || n === "done" || n === "out" || n === "" ? "ok" : "default";
}
function KS(e) {
  return e === "start" ? "Input Contract" : e === "finish" ? "Success Output" : e === "error" ? "Error Output" : null;
}
function ol(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ls(e, t) {
  const n = ol(e), r = ol(n.properties), o = Object.keys(r);
  if (!o.length) return t;
  const i = o.slice(0, 4).join(", ");
  return o.length > 4 ? `{ ${i}, +${o.length - 4} }` : `{ ${i} }`;
}
function Dc(e) {
  const t = e.trim();
  return t ? (t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (r) => r.toUpperCase()) : "";
}
function Pc(e) {
  if (typeof e == "string") {
    const t = e.trim().split(`
`)[0]?.trim() || "";
    return t.length > 36 ? `${t.slice(0, 35)}…` : t;
  }
  return typeof e == "number" || typeof e == "boolean" ? String(e) : Array.isArray(e) ? `${e.length} item${e.length === 1 ? "" : "s"}` : "";
}
function ZS(e, t = !1) {
  const n = ol(e.config);
  if (e.kind === "start")
    return Ls(n.input_schema ?? e.input_schema, "No input fields");
  if (e.kind === "finish")
    return Ls(n.output_schema ?? e.output_schema, "Pass-through output");
  if (e.kind === "error")
    return Ls(n.error_schema ?? e.error_schema, "{ code, message }");
  if (e.kind === "branch") {
    const r = typeof n.predicate == "string" ? n.predicate.trim() : typeof n.expression == "string" ? n.expression.trim() : "";
    return r ? `IF ${r}` : "Configure condition";
  }
  if (e.kind === "cycle") {
    const r = typeof n.predicate == "string" ? n.predicate.trim() : "";
    return r ? `WHILE ${r}` : "Loop while condition holds";
  }
  if (zo(e.kind)) {
    const r = typeof n.items == "string" ? n.items.trim() : "";
    return r ? `EACH ${r}` : "Iterate over items";
  }
  if (tr(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const r = e.child_interface, o = r?.input_schema ?? e.input_schema, i = r?.output_schema ?? e.output_schema;
    return o != null || i != null ? `${Au(o)} → ${Au(i)}` : void 0;
  }
  if (e.kind === "block") {
    const r = [];
    if (typeof n.agent_id == "string" && n.agent_id.trim() ? r.push(Dc(n.agent_id)) : typeof n.name == "string" && n.name.trim() && r.push(n.name.trim()), typeof n.model == "string" && n.model.trim()) {
      const i = n.model.trim().replace(/^class:/, "");
      r.push(i);
    }
    if (Array.isArray(n.tools) && n.tools.length && r.push(`${n.tools.length} tool${n.tools.length === 1 ? "" : "s"}`), r.length) return r.join(" · ");
    if (e.ref === "kickside.inbox:block.review") {
      const i = [];
      return typeof n.assignee == "string" && n.assignee.trim() ? i.push(Dc(n.assignee)) : i.push("Flow runner"), typeof n.priority == "string" && n.priority.trim() && i.push(n.priority.trim()), typeof n.timeout == "string" && n.timeout.trim() && i.push(`SLA ${n.timeout.trim()}`), i.join(" · ");
    }
    for (const i of ["code", "script", "expression", "query", "prompt", "instructions"]) {
      const s = n[i];
      if (typeof s == "string" && s.trim())
        return Pc(s);
    }
    const o = [];
    for (const [i, s] of Object.entries(n)) {
      if (s == null || s === "" || typeof s == "object") continue;
      const a = Pc(s);
      if (a && (o.push(`${i}: ${a}`), o.length >= 2))
        break;
    }
    if (o.length) return o.join(" · ");
  }
}
const uh = Symbol("wf-canvas-port-interaction"), JS = ["title", "aria-label"], QS = ["title"], eC = { class: "wfn-main" }, tC = { class: "wfn-well" }, nC = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, oC = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, rC = { class: "wfn-body" }, iC = { class: "wfn-eyebrow" }, sC = { class: "wfn-kind" }, aC = { class: "wfn-eyebrow-badges" }, lC = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, uC = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Test output pinned"
}, cC = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, dC = { class: "wfn-title" }, fC = ["title"], pC = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, hC = ["data-port-id", "onPointerdown", "onClick"], vC = ["title"], ch = /* @__PURE__ */ Se({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = qt(uh, null), r = j(() => t.id || t.data.id || ""), o = j(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), i = j(() => t.data.boundaryRole), s = j(() => t.data.direction || "TB"), a = j(() => i.value !== "start"), l = j(() => i.value !== "finish" && i.value !== "error"), c = j(() => a.value && s.value === "TB" && i.value !== "error"), u = j(() => a.value && (s.value === "LR" || i.value === "error")), d = j(() => KS(i.value) || t.data.kindLabel), p = j(() => t.data.summary || t.data.sub || ""), h = j(() => new Set(t.data.wiredPorts || [])), w = j(() => {
      if (!l.value) return [];
      const A = s.value === "LR" && !o.value ? ke.Right : ke.Bottom, D = [];
      if (o.value)
        for (const R of t.data.outPorts)
          D.push({
            handleId: R.id,
            portKey: R.id,
            label: R.label || R.id,
            tone: Zl(R.id, i.value),
            wired: h.value.has(R.id),
            isFailed: !1,
            position: ke.Bottom
          });
      else {
        const R = s.value === "LR" ? "out-right" : "out-bottom";
        D.push({
          handleId: R,
          portKey: "",
          label: i.value === "start" ? "Start" : "Result",
          tone: (i.value === "start", "ok"),
          wired: h.value.has("") || h.value.has("out") || h.value.has(R),
          isFailed: !1,
          position: A
        });
      }
      return t.data.failedPort && D.push({
        handleId: "failed",
        portKey: "failed",
        label: "Failed",
        tone: "err",
        wired: t.data.failedWired,
        isFailed: !0,
        position: ke.Bottom
      }), D;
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
    }, g = j(() => ah(t.data.outPorts, t.data.failedPort)), $ = j(() => ({
      width: `${g.value.width}px`,
      minHeight: `${l.value ? g.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(w.value.length || 1, g.value.columns || 1)),
      "--wfn-port-rows": String(g.value.rows),
      "--wfn-port-cell-width": `${g.value.cellWidth}px`,
      "--wfn-port-row-height": `${sh}px`,
      "--wfn-port-left": `${nl}px`,
      "--wfn-port-right": `${nl}px`,
      "--wfn-port-gap": `${Ao}px`,
      "--wfn-port-min-width": `${tl}px`
    })), C = j(() => {
      const A = t.data.runStatus;
      return A === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : A === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : A === "running" ? { tone: "wait", label: "Running" } : A === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let E = null;
    function m(A, D) {
      A.button === 0 && (E = { x: A.clientX, y: A.clientY, portId: D });
    }
    function S(A, D) {
      if (A.stopPropagation(), E && E.portId === D) {
        const H = Math.hypot(A.clientX - E.x, A.clientY - E.y);
        if (E = null, H > 6) return;
      } else
        E = null;
      const R = A.currentTarget;
      if (!R || !n || !r.value) return;
      const M = R.getBoundingClientRect();
      n.onPortClick(r.value, D, {
        left: M.left,
        top: M.top,
        right: M.right,
        bottom: M.bottom,
        width: M.width,
        height: M.height
      });
    }
    function _(A) {
      return !n || !r.value ? !1 : n.activePortKey.value === `${r.value}:${A}`;
    }
    function V() {
      n && r.value && n.onNodeHover(r.value);
    }
    function I() {
      n && n.hoveredNodeId.value === r.value && n.onNodeHover(null);
    }
    return (A, D) => (y(), N("div", {
      class: Ee(["wfn", [
        `wfn--${e.data.kind}`,
        f(Mf)(e.data.hueVar),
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
      style: Ye($.value),
      title: e.data.issue || e.data.ref || e.data.title,
      role: "group",
      "aria-label": `${e.data.kindLabel}: ${e.data.title}${e.data.runStatus !== "idle" ? `, ${e.data.runStatus}` : ""}`,
      onMouseenter: V,
      onMouseleave: I
    }, [
      e.data.issue ? (y(), N("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        F(f(re), { icon: "tabler:alert-triangle" })
      ], 8, QS)) : K("", !0),
      c.value ? (y(), ce(f(Ln), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(ke).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : K("", !0),
      u.value ? (y(), ce(f(Ln), {
        key: 2,
        id: "in-left",
        type: "target",
        position: f(ke).Left,
        class: "wfn-port wfn-port--in wfn-port--in-left",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : K("", !0),
      D[3] || (D[3] = v("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      v("div", eC, [
        v("div", tC, [
          F(f(re), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (y(), N("span", nC, [
            F(f(re), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (y(), N("span", oC, [
            F(f(re), { icon: "tabler:x" })
          ])) : K("", !0)
        ]),
        v("div", rC, [
          v("div", iC, [
            v("span", sC, q(d.value), 1),
            v("span", aC, [
              C.value ? (y(), N("span", {
                key: 0,
                class: Ee(["wfn-inline-run", [`wfn-inline-run--${C.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (y(), N("span", lC)) : K("", !0),
                v("span", null, q(C.value.label), 1)
              ], 2)) : K("", !0),
              e.data.pinnedOutput ? (y(), N("span", uC, [
                F(f(re), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                D[0] || (D[0] = v("span", null, "Pinned", -1))
              ])) : K("", !0),
              v("span", cC, [
                F(f(re), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", dC, q(e.data.title), 1),
          p.value ? (y(), N("div", {
            key: 0,
            class: "wfn-sub",
            title: p.value
          }, q(p.value), 9, fC)) : K("", !0)
        ])
      ]),
      l.value && w.value.length ? (y(), N("div", pC, [
        (y(!0), N(de, null, Te(w.value, (R) => (y(), N("div", {
          key: R.handleId,
          class: Ee(["wfn-port-pill", [
            `wfn-port-pill--${R.tone}`,
            R.isFailed && !R.wired && "is-unwired",
            _(R.portKey) && "is-active"
          ]]),
          "data-port-id": R.portKey,
          onPointerdown: (M) => m(M, R.portKey),
          onClick: (M) => S(M, R.portKey)
        }, [
          F(f(Ln), {
            id: R.handleId,
            type: "source",
            position: R.position,
            class: Ee(["wfn-port wfn-port--pill-handle", [`wfn-port--${R.handleId}`, R.isFailed && "wfn-port--failed"]]),
            style: b,
            "aria-label": `Connect from ${R.label}`,
            title: `Connect from ${R.label}`
          }, null, 8, ["id", "position", "class", "aria-label", "title"]),
          D[1] || (D[1] = v("span", {
            class: "wfn-port-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", {
            class: "wfn-port-text",
            title: R.label
          }, q(R.label), 9, vC),
          D[2] || (D[2] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, hC))), 128))
      ])) : K("", !0)
    ], 46, JS));
  }
});
var rl = "http://www.w3.org/1999/xhtml";
const Lc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: rl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function dh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Lc.hasOwnProperty(t) ? { space: Lc[t], local: e } : e;
}
function gC(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === rl && t.documentElement.namespaceURI === rl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function mC(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function fh(e) {
  var t = dh(e);
  return (t.local ? mC : gC)(t);
}
function yC() {
}
function ph(e) {
  return e == null ? yC : function() {
    return this.querySelector(e);
  };
}
function wC(e) {
  typeof e != "function" && (e = ph(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new $t(r, this._parents);
}
function bC(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function kC() {
  return [];
}
function _C(e) {
  return e == null ? kC : function() {
    return this.querySelectorAll(e);
  };
}
function $C(e) {
  return function() {
    return bC(e.apply(this, arguments));
  };
}
function EC(e) {
  typeof e == "function" ? e = $C(e) : e = _C(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new $t(r, o);
}
function xC(e) {
  return function() {
    return this.matches(e);
  };
}
function hh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var SC = Array.prototype.find;
function CC(e) {
  return function() {
    return SC.call(this.children, e);
  };
}
function NC() {
  return this.firstElementChild;
}
function IC(e) {
  return this.select(e == null ? NC : CC(typeof e == "function" ? e : hh(e)));
}
var TC = Array.prototype.filter;
function MC() {
  return Array.from(this.children);
}
function OC(e) {
  return function() {
    return TC.call(this.children, e);
  };
}
function AC(e) {
  return this.selectAll(e == null ? MC : OC(typeof e == "function" ? e : hh(e)));
}
function RC(e) {
  typeof e != "function" && (e = xC(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new $t(r, this._parents);
}
function vh(e) {
  return new Array(e.length);
}
function DC() {
  return new $t(this._enter || this._groups.map(vh), this._parents);
}
function Ti(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Ti.prototype = {
  constructor: Ti,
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
function PC(e) {
  return function() {
    return e;
  };
}
function LC(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new Ti(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function BC(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new Ti(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function VC(e) {
  return e.__data__;
}
function FC(e, t) {
  if (!arguments.length) return Array.from(this, VC);
  var n = t ? BC : LC, r = this._parents, o = this._groups;
  typeof e != "function" && (e = PC(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = zC(e.call(u, u && u.__data__, c, r)), w = h.length, b = a[c] = new Array(w), g = s[c] = new Array(w), $ = l[c] = new Array(p);
    n(u, d, b, g, $, h, t);
    for (var C = 0, E = 0, m, S; C < w; ++C)
      if (m = b[C]) {
        for (C >= E && (E = C + 1); !(S = g[E]) && ++E < w; ) ;
        m._next = S || null;
      }
  }
  return s = new $t(s, r), s._enter = a, s._exit = l, s;
}
function zC(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function HC() {
  return new $t(this._exit || this._groups.map(vh), this._parents);
}
function UC(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function qC(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (p[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new $t(a, this._parents);
}
function WC() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function jC(e) {
  e || (e = GC);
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
function GC(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function YC() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function XC() {
  return Array.from(this);
}
function KC() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function ZC() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function JC() {
  return !this.node();
}
function QC(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function e2(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function t2(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function n2(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function o2(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function r2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function i2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function s2(e, t) {
  var n = dh(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? t2 : e2 : typeof t == "function" ? n.local ? i2 : r2 : n.local ? o2 : n2)(n, t));
}
function gh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function a2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function l2(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function u2(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function c2(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? a2 : typeof t == "function" ? u2 : l2)(e, t, n ?? "")) : d2(this.node(), e);
}
function d2(e, t) {
  return e.style.getPropertyValue(t) || gh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function f2(e) {
  return function() {
    delete this[e];
  };
}
function p2(e, t) {
  return function() {
    this[e] = t;
  };
}
function h2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function v2(e, t) {
  return arguments.length > 1 ? this.each((t == null ? f2 : typeof t == "function" ? h2 : p2)(e, t)) : this.node()[e];
}
function mh(e) {
  return e.trim().split(/^|\s+/);
}
function Jl(e) {
  return e.classList || new yh(e);
}
function yh(e) {
  this._node = e, this._names = mh(e.getAttribute("class") || "");
}
yh.prototype = {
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
function wh(e, t) {
  for (var n = Jl(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function bh(e, t) {
  for (var n = Jl(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function g2(e) {
  return function() {
    wh(this, e);
  };
}
function m2(e) {
  return function() {
    bh(this, e);
  };
}
function y2(e, t) {
  return function() {
    (t.apply(this, arguments) ? wh : bh)(this, e);
  };
}
function w2(e, t) {
  var n = mh(e + "");
  if (arguments.length < 2) {
    for (var r = Jl(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? y2 : t ? g2 : m2)(n, t));
}
function b2() {
  this.textContent = "";
}
function k2(e) {
  return function() {
    this.textContent = e;
  };
}
function _2(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function $2(e) {
  return arguments.length ? this.each(e == null ? b2 : (typeof e == "function" ? _2 : k2)(e)) : this.node().textContent;
}
function E2() {
  this.innerHTML = "";
}
function x2(e) {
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
function C2(e) {
  return arguments.length ? this.each(e == null ? E2 : (typeof e == "function" ? S2 : x2)(e)) : this.node().innerHTML;
}
function N2() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function I2() {
  return this.each(N2);
}
function T2() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function M2() {
  return this.each(T2);
}
function O2(e) {
  var t = typeof e == "function" ? e : fh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function A2() {
  return null;
}
function R2(e, t) {
  var n = typeof e == "function" ? e : fh(e), r = t == null ? A2 : typeof t == "function" ? t : ph(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function D2() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function P2() {
  return this.each(D2);
}
function L2() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function B2() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function V2(e) {
  return this.select(e ? B2 : L2);
}
function F2(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function z2(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function H2(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function U2(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function q2(e, t, n) {
  return function() {
    var r = this.__on, o, i = z2(t);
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
function W2(e, t, n) {
  var r = H2(e + ""), o, i = r.length, s;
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
  for (a = t ? q2 : U2, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function kh(e, t, n) {
  var r = gh(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function j2(e, t) {
  return function() {
    return kh(this, e, t);
  };
}
function G2(e, t) {
  return function() {
    return kh(this, e, t.apply(this, arguments));
  };
}
function Y2(e, t) {
  return this.each((typeof t == "function" ? G2 : j2)(e, t));
}
function* X2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var K2 = [null];
function $t(e, t) {
  this._groups = e, this._parents = t;
}
function Z2() {
  return this;
}
$t.prototype = {
  constructor: $t,
  select: wC,
  selectAll: EC,
  selectChild: IC,
  selectChildren: AC,
  filter: RC,
  data: FC,
  enter: DC,
  exit: HC,
  join: UC,
  merge: qC,
  selection: Z2,
  order: WC,
  sort: jC,
  call: YC,
  nodes: XC,
  node: KC,
  size: ZC,
  empty: JC,
  each: QC,
  attr: s2,
  style: c2,
  property: v2,
  classed: w2,
  text: $2,
  html: C2,
  raise: I2,
  lower: M2,
  append: O2,
  insert: R2,
  remove: P2,
  clone: V2,
  datum: F2,
  on: W2,
  dispatch: Y2,
  [Symbol.iterator]: X2
};
function nr(e) {
  return typeof e == "string" ? new $t([[document.querySelector(e)]], [document.documentElement]) : new $t([[e]], K2);
}
function J2(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Bc(e, t) {
  if (e = J2(e), t === void 0 && (t = e.currentTarget), t) {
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
var Q2 = { value: () => {
} };
function _h() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new oi(n);
}
function oi(e) {
  this._ = e;
}
function eN(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
oi.prototype = _h.prototype = {
  constructor: oi,
  on: function(e, t) {
    var n = this._, r = eN(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = tN(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type) n[o] = Vc(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Vc(n[o], e.name, null);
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
function tN(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Vc(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = Q2, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const nN = { passive: !1 }, or = { capture: !0, passive: !1 };
function Bs(e) {
  e.stopImmediatePropagation();
}
function oo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function oN(e) {
  var t = e.document.documentElement, n = nr(e).on("dragstart.drag", oo, or);
  "onselectstart" in t ? n.on("selectstart.drag", oo, or) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function rN(e, t) {
  var n = e.document.documentElement, r = nr(e).on("dragstart.drag", null);
  t && (r.on("click.drag", oo, or), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Fr = (e) => () => e;
function il(e, {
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
il.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function iN(e) {
  return !e.ctrlKey && !e.button;
}
function sN() {
  return this.parentNode;
}
function aN(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function lN() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function uN() {
  var e = iN, t = sN, n = aN, r = lN, o = {}, i = _h("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function p(m) {
    m.on("mousedown.drag", h).filter(r).on("touchstart.drag", g).on("touchmove.drag", $, nN).on("touchend.drag touchcancel.drag", C).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, S) {
    if (!(u || !e.call(this, m, S))) {
      var _ = E(this, t.call(this, m, S), m, S, "mouse");
      _ && (nr(m.view).on("mousemove.drag", w, or).on("mouseup.drag", b, or), oN(m.view), Bs(m), c = !1, a = m.clientX, l = m.clientY, _("start", m));
    }
  }
  function w(m) {
    if (oo(m), !c) {
      var S = m.clientX - a, _ = m.clientY - l;
      c = S * S + _ * _ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    nr(m.view).on("mousemove.drag mouseup.drag", null), rN(m.view, c), oo(m), o.mouse("end", m);
  }
  function g(m, S) {
    if (e.call(this, m, S)) {
      var _ = m.changedTouches, V = t.call(this, m, S), I = _.length, A, D;
      for (A = 0; A < I; ++A)
        (D = E(this, V, m, S, _[A].identifier, _[A])) && (Bs(m), D("start", m, _[A]));
    }
  }
  function $(m) {
    var S = m.changedTouches, _ = S.length, V, I;
    for (V = 0; V < _; ++V)
      (I = o[S[V].identifier]) && (oo(m), I("drag", m, S[V]));
  }
  function C(m) {
    var S = m.changedTouches, _ = S.length, V, I;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), V = 0; V < _; ++V)
      (I = o[S[V].identifier]) && (Bs(m), I("end", m, S[V]));
  }
  function E(m, S, _, V, I, A) {
    var D = i.copy(), R = Bc(A || _, S), M, H, k;
    if ((k = n.call(m, new il("beforestart", {
      sourceEvent: _,
      target: p,
      identifier: I,
      active: s,
      x: R[0],
      y: R[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), V)) != null)
      return M = k.x - R[0] || 0, H = k.y - R[1] || 0, function T(x, L, B) {
        var W = R, J;
        switch (x) {
          case "start":
            o[I] = T, J = s++;
            break;
          case "end":
            delete o[I], --s;
          case "drag":
            R = Bc(B || L, S), J = s;
            break;
        }
        D.call(
          x,
          m,
          new il(x, {
            sourceEvent: L,
            subject: k,
            target: p,
            identifier: I,
            active: J,
            x: R[0] + M,
            y: R[1] + H,
            dx: R[0] - W[0],
            dy: R[1] - W[1],
            dispatch: D
          }),
          V
        );
      };
  }
  return p.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Fr(!!m), p) : e;
  }, p.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Fr(m), p) : t;
  }, p.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Fr(m), p) : n;
  }, p.touchable = function(m) {
    return arguments.length ? (r = typeof m == "function" ? m : Fr(!!m), p) : r;
  }, p.on = function() {
    var m = i.on.apply(i, arguments);
    return m === i ? p : m;
  }, p.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, p) : Math.sqrt(d);
  }, p;
}
var Hn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(Hn || {});
function cN({ width: e, prevWidth: t, height: n, prevHeight: r, invertX: o, invertY: i }) {
  const s = e - t, a = n - r, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && i && (l[1] = l[1] * -1), l;
}
const dN = {
  [Hn.Line]: "right",
  [Hn.Handle]: "bottom-right"
}, fN = {
  [Hn.Line]: "borderColor",
  [Hn.Handle]: "backgroundColor"
}, pN = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, Fc = /* @__PURE__ */ Se({
  ...pN,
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
    }, { findNode: i, emits: s, viewport: a, noDragClassName: l } = He(), c = Xp(), u = X();
    let d = o, p = r;
    const h = De(() => n.position ?? dN[n.variant]), w = j(() => h.value.split("-")), b = De(() => n.color ? { [fN[n.variant]]: n.color } : {}), g = De(() => n.variant === Hn.Handle), $ = j(() => g.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return Cf((C) => {
      if (!u.value || !n.nodeId)
        return;
      const E = nr(u.value), m = h.value.includes("right") || h.value.includes("left"), S = h.value.includes("bottom") || h.value.includes("top"), _ = h.value.includes("left"), V = h.value.includes("top"), I = uN().on("start", (A) => {
        const D = i(n.nodeId), { xSnapped: R, ySnapped: M } = c(A);
        p = {
          width: D?.dimensions.width ?? 0,
          height: D?.dimensions.height ?? 0,
          x: D?.position.x ?? 0,
          y: D?.position.y ?? 0
        }, d = {
          ...p,
          pointerX: R,
          pointerY: M,
          aspectRatio: p.width / p.height
        }, t("resizeStart", { event: A, params: p });
      }).on("drag", (A) => {
        var D;
        const { xSnapped: R, ySnapped: M } = c(A), H = i(n.nodeId);
        if (H) {
          const k = [], {
            pointerX: T,
            pointerY: x,
            width: L,
            height: B,
            x: W,
            y: J,
            aspectRatio: ie
          } = d, { x: fe, y: Z, width: ee, height: te } = p, Y = Math.floor(m ? R - T : 0), G = Math.floor(S ? M - x : 0);
          let U = an(L + (_ ? -Y : Y), n.minWidth, n.maxWidth), le = an(B + (V ? -G : G), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const P = U / le;
            let z = ie;
            typeof n.keepAspectRatio == "number" && P !== n.keepAspectRatio && (z = n.keepAspectRatio);
            const Q = m && S, oe = m && !S, ye = S && !m;
            U = P <= z && Q || ye ? le * z : U, le = P > z && Q || oe ? U / z : le, U >= n.maxWidth ? (U = n.maxWidth, le = n.maxWidth / z) : U <= n.minWidth && (U = n.minWidth, le = n.minWidth / z), le >= n.maxHeight ? (le = n.maxHeight, U = n.maxHeight * z) : le <= n.minHeight && (le = n.minHeight, U = n.minHeight * z);
          }
          const _e = U !== ee, Oe = le !== te;
          if (_ || V) {
            const P = _ ? W - (U - L) : W, z = V ? J - (le - B) : J, Q = P !== fe && _e, oe = z !== Z && Oe;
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
              k.push(ye), p.x = ye.position.x, p.y = ye.position.y;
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
            k.push(P), p.width = U, p.height = le;
          }
          if (k.length === 0)
            return;
          const we = cN({
            width: p.width,
            prevWidth: ee,
            height: p.height,
            prevHeight: te,
            invertX: _,
            invertY: V
          }), ae = { ...p, direction: we };
          if (((D = n.shouldResize) == null ? void 0 : D.call(n, A, ae)) === !1)
            return;
          t("resize", { event: A, params: ae }), s.nodesChange(k);
        }
      }).on("end", (A) => {
        if (n.nodeId) {
          const D = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: A, params: p }), s.nodesChange([D]);
        }
      });
      E.call(I), C(() => {
        E.on(".drag", null);
      });
    }), (C, E) => (y(), N("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: Ee(["vue-flow__resize-control", [...w.value, C.variant, f(l)]]),
      style: Ye({
        ...b.value,
        scale: $.value
      })
    }, [
      je(C.$slots, "default")
    ], 6));
  }
}), hN = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, $h = /* @__PURE__ */ Se({
  ...hN,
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
    const n = e, { findNode: r, emits: o } = He(), i = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = qt(Yl, null), l = De(() => typeof n.nodeId == "string" ? n.nodeId : a), c = j(() => r(l.value));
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
          const g = {
            id: b.id,
            type: "dimensions",
            updateStyle: !0,
            dimensions: {
              width: b.dimensions.width,
              height: b.dimensions.height
            }
          };
          u && b.dimensions.width < u && (g.dimensions.width = u), d && b.dimensions.height < d && (g.dimensions.height = d), p && b.dimensions.width > p && (g.dimensions.width = p), h && b.dimensions.height > h && (g.dimensions.height = h), (g.dimensions.width !== b.dimensions.width || g.dimensions.height !== b.dimensions.height) && o.nodesChange([g]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? (y(), N(de, { key: 0 }, [
      (y(), N(de, null, Te(s, (p) => F(Fc, {
        key: p,
        class: Ee(u.lineClassName),
        style: Ye(u.lineStyle),
        "node-id": l.value,
        position: p,
        variant: f(Hn).Line,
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
      (y(), N(de, null, Te(i, (p) => F(Fc, {
        key: p,
        class: Ee(u.handleClassName),
        style: Ye(u.handleStyle),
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
}), Ql = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function vN(e) {
  return Ql.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function eu(e) {
  return `wf-note--${Ql.find((n) => n.key === e)?.key || "amber"}`;
}
const Eh = 200, xh = 120, Sh = "wfPersistNoteSize";
function Ch(e, t) {
  const n = j(() => vN(t().color)), r = qt(Sh, null);
  function o(i) {
    const s = i.params;
    r?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const gN = ["source"], mN = {
  key: 1,
  class: "wf-note-empty"
}, Nh = /* @__PURE__ */ Se({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = Ch(t.id, () => t.data);
    return Ge(() => {
      Ui("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, i) => (y(), N(de, null, [
      F(f($h), {
        "min-width": f(Eh),
        "min-height": f(xh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: Ee(["wf-note", [e.selected && "wf-note--selected", f(eu)(e.data.color)]])
      }, [
        t.data.text ? (y(), N("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, gN)) : (y(), N("div", mN, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), yN = { class: "wf-frame-title" }, Ih = /* @__PURE__ */ Se({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = Ch(t.id, () => t.data), o = j(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (i, s) => (y(), N(de, null, [
      F(f($h), {
        "min-width": f(Eh),
        "min-height": f(xh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: Ee(["wf-frame", [e.selected && "wf-frame--selected", f(eu)(e.data.color)]])
      }, [
        v("div", yN, q(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), wN = { class: "wf-container-head" }, bN = { class: "wf-container-kind" }, kN = {
  key: 0,
  class: "wf-container-label"
}, Th = /* @__PURE__ */ Se({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (y(), N("div", {
      class: Ee(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", wN, [
        F(f(re), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", bN, q(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (y(), N("span", kN, q(e.data.label), 1)) : K("", !0)
      ])
    ], 2));
  }
});
function _N(e, t, n, r, o, i, s = 1) {
  const a = n - e, l = r - t, c = Math.max(Math.hypot(a, l), 1);
  let u = -l / c, d = a / c;
  d > 0 && (u = -u, d = -d);
  const p = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + u * p,
    y: t + l * 0.35 + d * p
  };
}
function Mi(e, t) {
  return Rt(e) || t === "error" ? "err" : Zl(e);
}
function $N(e, t, n, r, o) {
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
function EN(e, t, n, r, o, i = 20) {
  const a = t + 14, l = r - Math.max(16, i);
  if (l <= a + 20) {
    const [p, h, w] = os({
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
function xN(e) {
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
    return $N(t, n, o, i, b);
  }
  if (u != null && r === ke.Bottom && s === ke.Top && i - n > 150)
    return EN(t, n, o, i, u, d);
  const [p, h, w] = os({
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
const SN = ["d"], CN = ["title"], Mh = /* @__PURE__ */ Se({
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
    }), o = j(() => xN({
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
    })), i = j(() => t.data?.unmappedRequired?.length || 0), s = j(() => t.data?.contractUnavailable === !0), a = j(() => t.data?.tone === "err" && !t.data?.dimmed), l = j(() => t.data?.runPill || ""), c = j(() => _N(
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
      }, null, 8, SN)) : K("", !0),
      F(f(fr), {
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
      l.value ? (y(), ce(f(Rc), { key: 1 }, {
        default: se(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ye({ transform: `translate(-50%, -50%) translate(${o.value.labelX}px, ${o.value.labelY}px)` })
          }, q(l.value), 5)
        ]),
        _: 1
      })) : K("", !0),
      i.value || s.value ? (y(), ce(f(Rc), { key: 2 }, {
        default: se(() => [
          v("span", {
            class: Ee(["wf-edge-completeness-badge", s.value && "is-contract-unavailable"]),
            title: s.value ? "This step’s input fields are unavailable" : `${i.value} required field${i.value === 1 ? "" : "s"} need mapping`,
            style: Ye({ transform: `translate(-50%, -50%) translate(${c.value.x}px, ${c.value.y}px)` })
          }, q(s.value ? "!" : i.value), 15, CN)
        ]),
        _: 1
      })) : K("", !0)
    ], 64));
  }
});
function _t(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function ho(e) {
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
function tu(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : _t(e.properties) ? "object" : "any";
}
function Oh(e, t, n, r, o) {
  const i = _t(e.properties);
  if (!i) return [];
  const s = [];
  for (const [a, l] of Object.entries(i)) {
    const c = _t(l) || {}, u = n ? `${n}.${a}` : a, d = tu(c), p = d === "object" && _t(c.properties) && r + 1 < o ? Oh(c, t, u, r + 1, o) : [];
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
function Ah(e, t = "output", n = 4) {
  const r = ho(e);
  return r ? Oh(r, t, "", 0, n) : [];
}
function NN(e, t = "output") {
  const n = ho(e);
  if (!n || _t(n.properties)) return null;
  const r = tu(n);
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
function hr(e) {
  const t = ho(e);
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
function IN(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const r = Number(n);
    return Number.isFinite(r) && n.trim() !== "" ? String(r) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function Rh(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : IN(e.value, e.type);
}
function sl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const r = Rh(n);
    r !== null && t.push(`${n.key}: ${r}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function TN(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function nu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), r = [];
  for (const o of e) {
    if (!o.required) continue;
    const i = n.get(o.key);
    (!i || Rh(i) === null) && r.push(o.title || o.key);
  }
  return r;
}
function MN(e, t) {
  const n = nu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function Dh(e, t, n = "output") {
  const r = ho(e), o = r ? _t(r.properties) : null;
  if (!o) return [];
  const i = [];
  for (const s of hr(t)) {
    const a = _t(o[s.key]);
    if (!a) continue;
    const l = tu(a), c = s.type || "any";
    ou(l, c) && i.push({ key: s.key, mode: "expr", value: `${n}.${s.key}`, type: s.type });
  }
  return i;
}
function ou(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function ON(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : ou(e, t) ? "ok" : "mismatch";
}
function ru(e) {
  const t = (r) => {
    const o = r.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = _t(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function AN(e, t, n) {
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
function RN(e, t) {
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
function DN(e) {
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
function Ph(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const r = RN(n, ",");
  if (r === null) return null;
  const o = [];
  for (const i of r) {
    const s = i.trim();
    if (!s) continue;
    const a = DN(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function al(e, t) {
  const n = hr(e), r = TN(n), o = (t || "").trim();
  if (!o) return { rows: r, raw: "" };
  const i = Ph(o);
  if (!i) return { rows: r, raw: o };
  if (n.length) {
    const s = new Set(n.map((c) => c.key));
    if (i.some((c) => !s.has(c.key))) return { rows: r, raw: o };
    const a = new Map(i.map((c) => [c.key, c.rhs]));
    return { rows: r.map((c) => a.has(c.key) ? { key: c.key, mode: "expr", value: a.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: i.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const zc = 500, PN = new Set(Object.values(Xf));
function Lh(e) {
  const t = ru(e);
  return t ? AN(t, "input", "output") : "";
}
function Bh() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function bt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function it(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const LN = /* @__PURE__ */ new Set([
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
function BN(e) {
  return typeof e == "string" && LN.has(e) ? e : null;
}
function Vh(e) {
  const t = bt(e), n = Bh();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = Fh(bt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = zh(bt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = Hh(bt(s));
    a && (n.notes[a.id] = a);
  }
  const r = bt(t.layout), o = bt(r.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = bt(a);
    "x" in l && "y" in l && (n.positions[s] = Uh(l));
  }
  const i = bt(t.viewport ?? r.viewport);
  return ("zoom" in i || "x" in i && "y" in i) && (n.viewport = { x: it(i.x), y: it(i.y), zoom: it(i.zoom, 1) }), n.direction = r.direction === "LR" ? "LR" : "TB", n.params = bt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = it(t.head_seq), n.definitionEditSeq = it(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function Fh(e) {
  const t = String(e.id || ""), n = BN(e.kind);
  if (!t || !n) return null;
  const r = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (r.ref = String(e.ref)), e.ref_label != null && (r.ref_label = String(e.ref_label)), e.config != null && (r.config = bt(e.config));
  for (const o of Dl)
    e[o] !== void 0 && e[o] !== !1 && (r[o] = e[o]);
  return e.input_schema !== void 0 && (r.input_schema = e.input_schema), e.output_schema !== void 0 && (r.output_schema = e.output_schema), e.config_schema !== void 0 && (r.config_schema = e.config_schema), e.icon != null && (r.icon = String(e.icon)), e.pinned != null && (r.pinned = e.pinned === !0), e.deletable != null && (r.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (r.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (r.child_interface = e.child_interface), Array.isArray(e.ports) && (r.ports = e.ports), r;
}
function zh(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), r = String(e.target_id || "");
  if (!t || !n || !r) return null;
  const o = { id: t, source_id: n, target_id: r };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = Lh(e.transform)), o;
}
function Hh(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = it(e.width)), e.height != null && (n.height = it(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function Uh(e) {
  const t = { x: it(e.x), y: it(e.y) };
  return e.width != null && (t.width = it(e.width)), e.height != null && (t.height = it(e.height)), t;
}
function ri(e, t) {
  const n = bt(t.body);
  switch (t.type) {
    case Le.NODE_ADDED: {
      const r = Fh(n);
      return r ? (e.nodes = { ...e.nodes, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.NODE_UPDATED: {
      const r = String(n.id || ""), o = e.nodes[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      for (const s of ["kind", "title", "ref", "ref_label", "config", "input_schema", "output_schema", "config_schema", "icon", "pinned", "deletable", "boundary", "child_interface", "ports"])
        s in n && (i[s] = n[s]);
      for (const s of Dl)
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
      const r = zh(n);
      return r ? (e.edges = { ...e.edges, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.EDGE_UPDATED: {
      const r = String(n.id || ""), o = e.edges[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (i[s] = n[s]);
      return "transform" in n && (i.transform = Lh(n.transform)), e.edges = { ...e.edges, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
    }
    case Le.EDGE_REMOVED: {
      const r = String(n.id || "");
      if (!e.edges[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[r], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Le.NOTE_ADDED: {
      const r = Hh(n);
      return r ? (e.notes = { ...e.notes, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.NOTE_UPDATED: {
      const r = String(n.id || ""), o = e.notes[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      return "body" in n ? i.text = String(n.body ?? "") : "text" in n && (i.text = String(n.text ?? "")), (n.kind === "frame" || n.kind === "note") && (i.kind = n.kind), "width" in n && (i.width = it(n.width)), "height" in n && (i.height = it(n.height)), "color" in n && (i.color = String(n.color ?? "")), e.notes = { ...e.notes, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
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
      const o = e.positions[r], i = Uh(n);
      return o && (i.width == null && o.width != null && (i.width = o.width), i.height == null && o.height != null && (i.height = o.height)), e.positions = { ...e.positions, [r]: i }, { changed: !0, unknown: !1 };
    }
    case Le.LAYOUT_POSITION_CLEARED: {
      const r = String(n.node_id || "");
      if (!e.positions[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.positions };
      return delete o[r], e.positions = o, { changed: !0, unknown: !1 };
    }
    case Le.LAYOUT_VIEWPORT_SET:
      return e.viewport = { x: it(n.x), y: it(n.y), zoom: it(n.zoom, 1) }, { changed: !0, unknown: !1 };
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
function Oi(e, t) {
  for (const n of t) ri(e, { type: Xf[n.type], body: n.body });
}
class VN {
  doc = Bh();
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
      for (const t of this.pending.values()) Oi(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a fetched /state snapshot. It reflects everything at or below its
  // head_seq; confirmed events and undo/redo cursors beyond that stay in the doc.
  reset(t) {
    const { canUndo: n, canRedo: r } = this.doc;
    this.doc = Vh(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: r }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      ri(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), PN.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, r, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(r), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= zc));
  }
  matchEcho(t, n, r, o) {
    const i = this.echoes.findIndex(
      (s) => s.nodeId === t && s.x === Math.round(n) && s.y === Math.round(r) && o - s.ts <= zc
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
        if (d && this.matchEcho(d, it(u.x), it(u.y), r)) {
          this.confirmed && ri(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const c = ri(this.doc, l);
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
function rr(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((i, s) => rr(i, t[s]));
  const n = e, r = t, o = Object.keys(n);
  return o.length === Object.keys(r).length && o.every((i) => Object.hasOwn(r, i) && rr(n[i], r[i]));
}
function Hc(e) {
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
      } catch (g) {
        l = !0, i.unshift(b), s = null, await r(g);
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
  const w = Object.assign((b, g = !1) => {
    if (!b.length) return Promise.resolve();
    const $ = Hc(b);
    let C;
    if ($) {
      for (let E = i.length - 1; E >= 0; E--) {
        const m = Hc(i[E].commands);
        if (!m) break;
        if (m === $) {
          C = i[E];
          break;
        }
      }
      if (!C && !i.length && s && rr(s.commands, b)) return s.done;
    }
    if (C) {
      const E = [{ ...b[0], body: { ...C.commands[0].body, ...b[0].body } }];
      if (rr(C.commands, E)) return C.done;
      e.rejectCommands(C.stage), C.commands = E, C.stage = e.stageCommands(E);
    } else {
      let E;
      const m = new Promise((S) => {
        E = S;
      });
      C = { commands: b, stage: e.stageCommands(b), done: m, resolve: E }, i.push(C);
    }
    try {
      c();
    } catch (E) {
      return l = !0, r(E).then(() => {
        for (const m of i) m.resolve();
      }), C.done;
    }
    return n(g), l ? C.resolve() : d(), C.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (s || i.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(w, "pending", { get: () => !!s || i.length > 0 }), w;
}
function Uc(e) {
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
const zN = new Set(Object.values(ze));
function HN(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && zN.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class UN {
  constructor(t, n, r) {
    this.storage = r, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(Uc(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(HN)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const r = JSON.parse(JSON.stringify(t));
    return Uc(n).flatMap((o) => {
      const i = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === ze.NODE_ADD ? !r.nodes[l] : a.type === ze.EDGE_ADD ? !r.edges[l] : a.type === ze.NOTE_ADD ? !r.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(r));
      return Oi(r, i), rr(s, r) ? [] : [i];
    });
  }
}
const Ai = /* @__PURE__ */ new Map();
async function qN(e) {
  const t = Ai.get(e);
  t && await t.flush();
}
function WN(e, t) {
  Ai.set(e, t);
}
function jN(e, t) {
  const n = () => {
    e.flush();
  }, r = () => {
    document.visibilityState === "hidden" && n();
  };
  Ge(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", r);
  }), ot(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", r), e.flush().then(() => {
      Ai.get(t()) === e && Ai.delete(t());
    });
  });
}
function qh(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function GN(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function iu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function Je(e, t) {
  const n = (e || "").trim();
  if (n && !qh(n)) return n;
  const r = n || (t || "").trim();
  return r ? iu(GN(r)) || r : "";
}
function qc(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function su(e, t) {
  const n = Ru(e), r = Ru(t);
  if (!qc(n) || !qc(r)) return { status: "neutral" };
  const o = n.type, i = r.type;
  if (o && i && !Oy(o, i))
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
function YN(e, t) {
  return su(e, t).status === "error" ? "needs-mapping" : "ok";
}
const Wh = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Wc(e) {
  return !!e && Wh.has(e);
}
function Zn(e) {
  const t = e || void 0;
  return t && !Wh.has(t) ? t : void 0;
}
function jh(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = Zn(e.sourceHandle), r = Zn(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && Zn(o.source_port) === n && Zn(o.target_port) === r);
}
function XN(e, t, n) {
  const r = hr(t), o = r.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const i = ru(e.transform), s = al(t, i), a = i.trim() ? [] : Dh(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : nu(r, c)
  };
}
function KN(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Vs, jc;
function au() {
  if (jc) return Vs;
  jc = 1;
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
      Object.entries(this._nodes).forEach(function([b, g]) {
        u(b) && d.setNode(b, g);
      }), Object.values(this._edgeObjs).forEach(function(b) {
        d.hasNode(b.v) && d.hasNode(b.w) && d.setEdge(b, p.edge(b));
      });
      var h = {};
      function w(b) {
        var g = p.parent(b);
        return g === void 0 || d.hasNode(g) ? (h[b] = g, g) : g in h ? h[g] : w(g);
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
      var g = s(this._isDirected, u, d, p);
      if (Object.hasOwn(this._edgeLabels, g))
        return w && (this._edgeLabels[g] = h), this;
      if (p !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[g] = w ? h : this._defaultEdgeLabelFn(u, d, p);
      var $ = a(this._isDirected, u, d, p);
      return u = $.v, d = $.w, Object.freeze($), this._edgeObjs[g] = $, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][g] = $, this._out[u][g] = $, this._edgeCount++, this;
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
    var g = { v: h, w };
    return p && (g.name = p), g;
  }
  function l(c, u) {
    return s(c, u.v, u.w, u.name);
  }
  return Vs = r, Vs;
}
var Fs, Gc;
function ZN() {
  return Gc || (Gc = 1, Fs = "2.2.4"), Fs;
}
var zs, Yc;
function JN() {
  return Yc || (Yc = 1, zs = {
    Graph: au(),
    version: ZN()
  }), zs;
}
var Hs, Xc;
function QN() {
  if (Xc) return Hs;
  Xc = 1;
  var e = au();
  Hs = {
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
  return Hs;
}
var Us, Kc;
function eI() {
  if (Kc) return Us;
  Kc = 1, Us = e;
  function e(t) {
    var n = {}, r = [], o;
    function i(s) {
      Object.hasOwn(n, s) || (n[s] = !0, o.push(s), t.successors(s).forEach(i), t.predecessors(s).forEach(i));
    }
    return t.nodes().forEach(function(s) {
      o = [], i(s), o.length && r.push(o);
    }), r;
  }
  return Us;
}
var qs, Zc;
function Gh() {
  if (Zc) return qs;
  Zc = 1;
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
  return qs = e, qs;
}
var Ws, Jc;
function Yh() {
  if (Jc) return Ws;
  Jc = 1;
  var e = Gh();
  Ws = n;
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
      var w = h.v !== u ? h.v : h.w, b = l[w], g = s(h), $ = d.distance + g;
      if (g < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + g);
      $ < b.distance && (b.distance = $, b.predecessor = u, c.decrease(w, $));
    };
    for (o.nodes().forEach(function(h) {
      var w = h === i ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: w }, c.add(h, w);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      a(u).forEach(p);
    return l;
  }
  return Ws;
}
var js, Qc;
function tI() {
  if (Qc) return js;
  Qc = 1;
  var e = Yh();
  js = t;
  function t(n, r, o) {
    return n.nodes().reduce(function(i, s) {
      return i[s] = e(n, s, r, o), i;
    }, {});
  }
  return js;
}
var Gs, ed;
function Xh() {
  if (ed) return Gs;
  ed = 1, Gs = e;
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
  return Gs;
}
var Ys, td;
function nI() {
  if (td) return Ys;
  td = 1;
  var e = Xh();
  Ys = t;
  function t(n) {
    return e(n).filter(function(r) {
      return r.length > 1 || r.length === 1 && n.hasEdge(r[0], r[0]);
    });
  }
  return Ys;
}
var Xs, nd;
function oI() {
  if (nd) return Xs;
  nd = 1, Xs = t;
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
          var h = d[l], w = c[p], b = d[p], g = h.distance + w.distance;
          g < b.distance && (b.distance = g, b.predecessor = w.predecessor);
        });
      });
    }), s;
  }
  return Xs;
}
var Ks, od;
function Kh() {
  if (od) return Ks;
  od = 1;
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
  return Ks = e, e.CycleException = t, Ks;
}
var Zs, rd;
function rI() {
  if (rd) return Zs;
  rd = 1;
  var e = Kh();
  Zs = t;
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
  return Zs;
}
var Js, id;
function Zh() {
  if (id) return Js;
  id = 1, Js = e;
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
  return Js;
}
var Qs, sd;
function iI() {
  if (sd) return Qs;
  sd = 1;
  var e = Zh();
  Qs = t;
  function t(n, r) {
    return e(n, r, "post");
  }
  return Qs;
}
var ea, ad;
function sI() {
  if (ad) return ea;
  ad = 1;
  var e = Zh();
  ea = t;
  function t(n, r) {
    return e(n, r, "pre");
  }
  return ea;
}
var ta, ld;
function aI() {
  if (ld) return ta;
  ld = 1;
  var e = au(), t = Gh();
  ta = n;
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
  return ta;
}
var na, ud;
function lI() {
  return ud || (ud = 1, na = {
    components: eI(),
    dijkstra: Yh(),
    dijkstraAll: tI(),
    findCycles: nI(),
    floydWarshall: oI(),
    isAcyclic: rI(),
    postorder: iI(),
    preorder: sI(),
    prim: aI(),
    tarjan: Xh(),
    topsort: Kh()
  }), na;
}
var oa, cd;
function Tt() {
  if (cd) return oa;
  cd = 1;
  var e = JN();
  return oa = {
    Graph: e.Graph,
    json: QN(),
    alg: lI(),
    version: e.version
  }, oa;
}
var ra, dd;
function uI() {
  if (dd) return ra;
  dd = 1;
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
  return ra = e, ra;
}
var ia, fd;
function cI() {
  if (fd) return ia;
  fd = 1;
  let e = Tt().Graph, t = uI();
  ia = r;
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
        for (let g = u.length - 2; g > 0; --g)
          if (b = u[g].dequeue(), b) {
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
      let g = c.edge(b), $ = c.node(b.v);
      h && w.push({ v: b.v, w: b.w }), $.out -= g, a(u, d, $);
    }), c.outEdges(p.v).forEach((b) => {
      let g = c.edge(b), $ = b.w, C = c.node($);
      C.in -= g, a(u, d, C);
    }), c.removeNode(p.v), w;
  }
  function s(c, u) {
    let d = new e(), p = 0, h = 0;
    c.nodes().forEach((g) => {
      d.setNode(g, { v: g, in: 0, out: 0 });
    }), c.edges().forEach((g) => {
      let $ = d.edge(g.v, g.w) || 0, C = u(g), E = $ + C;
      d.setEdge(g.v, g.w, E), h = Math.max(h, d.node(g.v).out += C), p = Math.max(p, d.node(g.w).in += C);
    });
    let w = l(h + p + 3).map(() => new t()), b = p + 1;
    return d.nodes().forEach((g) => {
      a(w, b, d.node(g));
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
  return ia;
}
var sa, pd;
function tt() {
  if (pd) return sa;
  pd = 1;
  let e = Tt().Graph;
  sa = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: r,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: _,
    maxRank: w,
    normalizeRanks: l,
    notime: $,
    partition: b,
    pick: S,
    predecessorWeights: i,
    range: m,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: g,
    uniqueId: E,
    zipObject: V
  };
  function t(I, A, D, R) {
    for (var M = R; I.hasNode(M); )
      M = E(R);
    return D.dummy = A, I.setNode(M, D), M;
  }
  function n(I) {
    let A = new e().setGraph(I.graph());
    return I.nodes().forEach((D) => A.setNode(D, I.node(D))), I.edges().forEach((D) => {
      let R = A.edge(D.v, D.w) || { weight: 0, minlen: 1 }, M = I.edge(D);
      A.setEdge(D.v, D.w, {
        weight: R.weight + M.weight,
        minlen: Math.max(R.minlen, M.minlen)
      });
    }), A;
  }
  function r(I) {
    let A = new e({ multigraph: I.isMultigraph() }).setGraph(I.graph());
    return I.nodes().forEach((D) => {
      I.children(D).length || A.setNode(D, I.node(D));
    }), I.edges().forEach((D) => {
      A.setEdge(D, I.edge(D));
    }), A;
  }
  function o(I) {
    let A = I.nodes().map((D) => {
      let R = {};
      return I.outEdges(D).forEach((M) => {
        R[M.w] = (R[M.w] || 0) + I.edge(M).weight;
      }), R;
    });
    return V(I.nodes(), A);
  }
  function i(I) {
    let A = I.nodes().map((D) => {
      let R = {};
      return I.inEdges(D).forEach((M) => {
        R[M.v] = (R[M.v] || 0) + I.edge(M).weight;
      }), R;
    });
    return V(I.nodes(), A);
  }
  function s(I, A) {
    let D = I.x, R = I.y, M = A.x - D, H = A.y - R, k = I.width / 2, T = I.height / 2;
    if (!M && !H)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let x, L;
    return Math.abs(H) * k > Math.abs(M) * T ? (H < 0 && (T = -T), x = T * M / H, L = T) : (M < 0 && (k = -k), x = k, L = k * H / M), { x: D + x, y: R + L };
  }
  function a(I) {
    let A = m(w(I) + 1).map(() => []);
    return I.nodes().forEach((D) => {
      let R = I.node(D), M = R.rank;
      M !== void 0 && (A[M][R.order] = D);
    }), A;
  }
  function l(I) {
    let A = I.nodes().map((R) => {
      let M = I.node(R).rank;
      return M === void 0 ? Number.MAX_VALUE : M;
    }), D = h(Math.min, A);
    I.nodes().forEach((R) => {
      let M = I.node(R);
      Object.hasOwn(M, "rank") && (M.rank -= D);
    });
  }
  function c(I) {
    let A = I.nodes().map((k) => I.node(k).rank), D = h(Math.min, A), R = [];
    I.nodes().forEach((k) => {
      let T = I.node(k).rank - D;
      R[T] || (R[T] = []), R[T].push(k);
    });
    let M = 0, H = I.graph().nodeRankFactor;
    Array.from(R).forEach((k, T) => {
      k === void 0 && T % H !== 0 ? --M : k !== void 0 && M && k.forEach((x) => I.node(x).rank += M);
    });
  }
  function u(I, A, D, R) {
    let M = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (M.rank = D, M.order = R), t(I, "border", M, A);
  }
  function d(I, A = p) {
    const D = [];
    for (let R = 0; R < I.length; R += A) {
      const M = I.slice(R, R + A);
      D.push(M);
    }
    return D;
  }
  const p = 65535;
  function h(I, A) {
    if (A.length > p) {
      const D = d(A);
      return I.apply(null, D.map((R) => I.apply(null, R)));
    } else
      return I.apply(null, A);
  }
  function w(I) {
    const D = I.nodes().map((R) => {
      let M = I.node(R).rank;
      return M === void 0 ? Number.MIN_VALUE : M;
    });
    return h(Math.max, D);
  }
  function b(I, A) {
    let D = { lhs: [], rhs: [] };
    return I.forEach((R) => {
      A(R) ? D.lhs.push(R) : D.rhs.push(R);
    }), D;
  }
  function g(I, A) {
    let D = Date.now();
    try {
      return A();
    } finally {
      console.log(I + " time: " + (Date.now() - D) + "ms");
    }
  }
  function $(I, A) {
    return A();
  }
  let C = 0;
  function E(I) {
    var A = ++C;
    return I + ("" + A);
  }
  function m(I, A, D = 1) {
    A == null && (A = I, I = 0);
    let R = (H) => H < A;
    D < 0 && (R = (H) => A < H);
    const M = [];
    for (let H = I; R(H); H += D)
      M.push(H);
    return M;
  }
  function S(I, A) {
    const D = {};
    for (const R of A)
      I[R] !== void 0 && (D[R] = I[R]);
    return D;
  }
  function _(I, A) {
    let D = A;
    return typeof A == "string" && (D = (R) => R[A]), Object.entries(I).reduce((R, [M, H]) => (R[M] = D(H, M), R), {});
  }
  function V(I, A) {
    return I.reduce((D, R, M) => (D[R] = A[M], D), {});
  }
  return sa;
}
var aa, hd;
function dI() {
  if (hd) return aa;
  hd = 1;
  let e = cI(), t = tt().uniqueId;
  aa = {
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
  return aa;
}
var la, vd;
function fI() {
  if (vd) return la;
  vd = 1;
  let e = tt();
  la = {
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
  return la;
}
var ua, gd;
function Ri() {
  if (gd) return ua;
  gd = 1;
  const { applyWithChunking: e } = tt();
  ua = {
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
  return ua;
}
var ca, md;
function Jh() {
  if (md) return ca;
  md = 1;
  var e = Tt().Graph, t = Ri().slack;
  ca = n;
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
  return ca;
}
var da, yd;
function pI() {
  if (yd) return da;
  yd = 1;
  var e = Jh(), t = Ri().slack, n = Ri().longestPath, r = Tt().alg.preorder, o = Tt().alg.postorder, i = tt().simplify;
  da = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = p, s.enterEdge = h, s.exchangeEdges = w;
  function s(C) {
    C = i(C), n(C);
    var E = e(C);
    u(E), a(E, C);
    for (var m, S; m = p(E); )
      S = h(E, C, m), w(E, C, m, S);
  }
  function a(C, E) {
    var m = o(C, C.nodes());
    m = m.slice(0, m.length - 1), m.forEach((S) => l(C, E, S));
  }
  function l(C, E, m) {
    var S = C.node(m), _ = S.parent;
    C.edge(m, _).cutvalue = c(C, E, m);
  }
  function c(C, E, m) {
    var S = C.node(m), _ = S.parent, V = !0, I = E.edge(m, _), A = 0;
    return I || (V = !1, I = E.edge(_, m)), A = I.weight, E.nodeEdges(m).forEach((D) => {
      var R = D.v === m, M = R ? D.w : D.v;
      if (M !== _) {
        var H = R === V, k = E.edge(D).weight;
        if (A += H ? k : -k, g(C, m, M)) {
          var T = C.edge(m, M).cutvalue;
          A += H ? -T : T;
        }
      }
    }), A;
  }
  function u(C, E) {
    arguments.length < 2 && (E = C.nodes()[0]), d(C, {}, 1, E);
  }
  function d(C, E, m, S, _) {
    var V = m, I = C.node(S);
    return E[S] = !0, C.neighbors(S).forEach((A) => {
      Object.hasOwn(E, A) || (m = d(C, E, m, A, S));
    }), I.low = V, I.lim = m++, _ ? I.parent = _ : delete I.parent, m;
  }
  function p(C) {
    return C.edges().find((E) => C.edge(E).cutvalue < 0);
  }
  function h(C, E, m) {
    var S = m.v, _ = m.w;
    E.hasEdge(S, _) || (S = m.w, _ = m.v);
    var V = C.node(S), I = C.node(_), A = V, D = !1;
    V.lim > I.lim && (A = I, D = !0);
    var R = E.edges().filter((M) => D === $(C, C.node(M.v), A) && D !== $(C, C.node(M.w), A));
    return R.reduce((M, H) => t(E, H) < t(E, M) ? H : M);
  }
  function w(C, E, m, S) {
    var _ = m.v, V = m.w;
    C.removeEdge(_, V), C.setEdge(S.v, S.w, {}), u(C), a(C, E), b(C, E);
  }
  function b(C, E) {
    var m = C.nodes().find((_) => !E.node(_).parent), S = r(C, m);
    S = S.slice(1), S.forEach((_) => {
      var V = C.node(_).parent, I = E.edge(_, V), A = !1;
      I || (I = E.edge(V, _), A = !0), E.node(_).rank = E.node(V).rank + (A ? I.minlen : -I.minlen);
    });
  }
  function g(C, E, m) {
    return C.hasEdge(E, m);
  }
  function $(C, E, m) {
    return m.low <= E.lim && E.lim <= m.lim;
  }
  return da;
}
var fa, wd;
function hI() {
  if (wd) return fa;
  wd = 1;
  var e = Ri(), t = e.longestPath, n = Jh(), r = pI();
  fa = o;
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
  return fa;
}
var pa, bd;
function vI() {
  if (bd) return pa;
  bd = 1, pa = e;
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
  return pa;
}
var ha, kd;
function gI() {
  if (kd) return ha;
  kd = 1;
  let e = tt();
  ha = {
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
    let w = e.addBorderNode(s, "_bt"), b = e.addBorderNode(s, "_bb"), g = s.node(p);
    s.setParent(w, p), g.borderTop = w, s.setParent(b, p), g.borderBottom = b, h.forEach(($) => {
      n(s, a, l, c, u, d, $);
      let C = s.node($), E = C.borderTop ? C.borderTop : $, m = C.borderBottom ? C.borderBottom : $, S = C.borderTop ? c : 2 * c, _ = E !== m ? 1 : u - d[p] + 1;
      s.setEdge(w, E, {
        weight: S,
        minlen: _,
        nestingEdge: !0
      }), s.setEdge(m, b, {
        weight: S,
        minlen: _,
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
  return ha;
}
var va, _d;
function mI() {
  if (_d) return va;
  _d = 1;
  let e = tt();
  va = t;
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
  return va;
}
var ga, $d;
function yI() {
  if ($d) return ga;
  $d = 1, ga = {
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
  return ga;
}
var ma, Ed;
function wI() {
  if (Ed) return ma;
  Ed = 1;
  let e = tt();
  ma = t;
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
  return ma;
}
var ya, xd;
function bI() {
  if (xd) return ya;
  xd = 1;
  let e = tt().zipObject;
  ya = t;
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
  return ya;
}
var wa, Sd;
function kI() {
  if (Sd) return wa;
  Sd = 1, wa = e;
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
  return wa;
}
var ba, Cd;
function _I() {
  if (Cd) return ba;
  Cd = 1;
  let e = tt();
  ba = t;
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
  return ba;
}
var ka, Nd;
function $I() {
  if (Nd) return ka;
  Nd = 1;
  let e = tt();
  ka = t;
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
  return ka;
}
var _a, Id;
function EI() {
  if (Id) return _a;
  Id = 1;
  let e = kI(), t = _I(), n = $I();
  _a = r;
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
    let g = t(b, l);
    o(g, w);
    let $ = n(g, c);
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
  return _a;
}
var $a, Td;
function xI() {
  if (Td) return $a;
  Td = 1;
  let e = Tt().Graph, t = tt();
  $a = n;
  function n(o, i, s, a) {
    a || (a = o.nodes());
    let l = r(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return a.forEach((u) => {
      let d = o.node(u), p = o.parent(u);
      (d.rank === i || d.minRank <= i && i <= d.maxRank) && (c.setNode(u), c.setParent(u, p || l), o[s](u).forEach((h) => {
        let w = h.v === u ? h.w : h.v, b = c.edge(w, u), g = b !== void 0 ? b.weight : 0;
        c.setEdge(w, u, { weight: o.edge(h).weight + g });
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
  return $a;
}
var Ea, Md;
function SI() {
  if (Md) return Ea;
  Md = 1, Ea = e;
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
  return Ea;
}
var xa, Od;
function CI() {
  if (Od) return xa;
  Od = 1;
  let e = wI(), t = bI(), n = EI(), r = xI(), o = SI(), i = Tt().Graph, s = tt();
  xa = a;
  function a(d, p) {
    if (p && typeof p.customOrder == "function") {
      p.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), w = l(d, s.range(1, h + 1), "inEdges"), b = l(d, s.range(h - 1, -1, -1), "outEdges"), g = e(d);
    if (u(d, g), p && p.disableOptimalOrderHeuristic)
      return;
    let $ = Number.POSITIVE_INFINITY, C;
    for (let E = 0, m = 0; m < 4; ++E, ++m) {
      c(E % 2 ? w : b, E % 4 >= 2), g = s.buildLayerMatrix(d);
      let S = t(d, g);
      S < $ && (m = 0, C = Object.assign({}, g), $ = S);
    }
    u(d, C);
  }
  function l(d, p, h) {
    const w = /* @__PURE__ */ new Map(), b = (g, $) => {
      w.has(g) || w.set(g, []), w.get(g).push($);
    };
    for (const g of d.nodes()) {
      const $ = d.node(g);
      if (typeof $.rank == "number" && b($.rank, g), typeof $.minRank == "number" && typeof $.maxRank == "number")
        for (let C = $.minRank; C <= $.maxRank; C++)
          C !== $.rank && b(C, g);
    }
    return p.map(function(g) {
      return r(d, g, h, w.get(g) || []);
    });
  }
  function c(d, p) {
    let h = new i();
    d.forEach(function(w) {
      let b = w.graph().root, g = n(w, b, h, p);
      g.vs.forEach(($, C) => w.node($).order = C), o(w, h, g.vs);
    });
  }
  function u(d, p) {
    Object.values(p).forEach((h) => h.forEach((w, b) => d.node(w).order = b));
  }
  return xa;
}
var Sa, Ad;
function NI() {
  if (Ad) return Sa;
  Ad = 1;
  let e = Tt().Graph, t = tt();
  Sa = {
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
  function n(g, $) {
    let C = {};
    function E(m, S) {
      let _ = 0, V = 0, I = m.length, A = S[S.length - 1];
      return S.forEach((D, R) => {
        let M = o(g, D), H = M ? g.node(M).order : I;
        (M || D === A) && (S.slice(V, R + 1).forEach((k) => {
          g.predecessors(k).forEach((T) => {
            let x = g.node(T), L = x.order;
            (L < _ || H < L) && !(x.dummy && g.node(k).dummy) && i(C, T, k);
          });
        }), V = R + 1, _ = H);
      }), S;
    }
    return $.length && $.reduce(E), C;
  }
  function r(g, $) {
    let C = {};
    function E(S, _, V, I, A) {
      let D;
      t.range(_, V).forEach((R) => {
        D = S[R], g.node(D).dummy && g.predecessors(D).forEach((M) => {
          let H = g.node(M);
          H.dummy && (H.order < I || H.order > A) && i(C, M, D);
        });
      });
    }
    function m(S, _) {
      let V = -1, I, A = 0;
      return _.forEach((D, R) => {
        if (g.node(D).dummy === "border") {
          let M = g.predecessors(D);
          M.length && (I = g.node(M[0]).order, E(_, A, R, V, I), A = R, V = I);
        }
        E(_, A, _.length, I, S.length);
      }), _;
    }
    return $.length && $.reduce(m), C;
  }
  function o(g, $) {
    if (g.node($).dummy)
      return g.predecessors($).find((C) => g.node(C).dummy);
  }
  function i(g, $, C) {
    if ($ > C) {
      let m = $;
      $ = C, C = m;
    }
    let E = g[$];
    E || (g[$] = E = {}), E[C] = !0;
  }
  function s(g, $, C) {
    if ($ > C) {
      let E = $;
      $ = C, C = E;
    }
    return !!g[$] && Object.hasOwn(g[$], C);
  }
  function a(g, $, C, E) {
    let m = {}, S = {}, _ = {};
    return $.forEach((V) => {
      V.forEach((I, A) => {
        m[I] = I, S[I] = I, _[I] = A;
      });
    }), $.forEach((V) => {
      let I = -1;
      V.forEach((A) => {
        let D = E(A);
        if (D.length) {
          D = D.sort((M, H) => _[M] - _[H]);
          let R = (D.length - 1) / 2;
          for (let M = Math.floor(R), H = Math.ceil(R); M <= H; ++M) {
            let k = D[M];
            S[A] === A && I < _[k] && !s(C, A, k) && (S[k] = A, S[A] = m[A] = m[k], I = _[k]);
          }
        }
      });
    }), { root: m, align: S };
  }
  function l(g, $, C, E, m) {
    let S = {}, _ = c(g, $, C, m), V = m ? "borderLeft" : "borderRight";
    function I(R, M) {
      let H = _.nodes(), k = H.pop(), T = {};
      for (; k; )
        T[k] ? R(k) : (T[k] = !0, H.push(k), H = H.concat(M(k))), k = H.pop();
    }
    function A(R) {
      S[R] = _.inEdges(R).reduce((M, H) => Math.max(M, S[H.v] + _.edge(H)), 0);
    }
    function D(R) {
      let M = _.outEdges(R).reduce((k, T) => Math.min(k, S[T.w] - _.edge(T)), Number.POSITIVE_INFINITY), H = g.node(R);
      M !== Number.POSITIVE_INFINITY && H.borderType !== V && (S[R] = Math.max(S[R], M));
    }
    return I(A, _.predecessors.bind(_)), I(D, _.successors.bind(_)), Object.keys(E).forEach((R) => S[R] = S[C[R]]), S;
  }
  function c(g, $, C, E) {
    let m = new e(), S = g.graph(), _ = w(S.nodesep, S.edgesep, E);
    return $.forEach((V) => {
      let I;
      V.forEach((A) => {
        let D = C[A];
        if (m.setNode(D), I) {
          var R = C[I], M = m.edge(R, D);
          m.setEdge(R, D, Math.max(_(g, A, I), M || 0));
        }
        I = A;
      });
    }), m;
  }
  function u(g, $) {
    return Object.values($).reduce((C, E) => {
      let m = Number.NEGATIVE_INFINITY, S = Number.POSITIVE_INFINITY;
      Object.entries(E).forEach(([V, I]) => {
        let A = b(g, V) / 2;
        m = Math.max(I + A, m), S = Math.min(I - A, S);
      });
      const _ = m - S;
      return _ < C[0] && (C = [_, E]), C;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(g, $) {
    let C = Object.values($), E = t.applyWithChunking(Math.min, C), m = t.applyWithChunking(Math.max, C);
    ["u", "d"].forEach((S) => {
      ["l", "r"].forEach((_) => {
        let V = S + _, I = g[V];
        if (I === $) return;
        let A = Object.values(I), D = E - t.applyWithChunking(Math.min, A);
        _ !== "l" && (D = m - t.applyWithChunking(Math.max, A)), D && (g[V] = t.mapValues(I, (R) => R + D));
      });
    });
  }
  function p(g, $) {
    return t.mapValues(g.ul, (C, E) => {
      if ($)
        return g[$.toLowerCase()][E];
      {
        let m = Object.values(g).map((S) => S[E]).sort((S, _) => S - _);
        return (m[1] + m[2]) / 2;
      }
    });
  }
  function h(g) {
    let $ = t.buildLayerMatrix(g), C = Object.assign(
      n(g, $),
      r(g, $)
    ), E = {}, m;
    ["u", "d"].forEach((_) => {
      m = _ === "u" ? $ : Object.values($).reverse(), ["l", "r"].forEach((V) => {
        V === "r" && (m = m.map((R) => Object.values(R).reverse()));
        let I = (_ === "u" ? g.predecessors : g.successors).bind(g), A = a(g, m, C, I), D = l(
          g,
          m,
          A.root,
          A.align,
          V === "r"
        );
        V === "r" && (D = t.mapValues(D, (R) => -R)), E[_ + V] = D;
      });
    });
    let S = u(g, E);
    return d(E, S), p(E, g.graph().align);
  }
  function w(g, $, C) {
    return (E, m, S) => {
      let _ = E.node(m), V = E.node(S), I = 0, A;
      if (I += _.width / 2, Object.hasOwn(_, "labelpos"))
        switch (_.labelpos.toLowerCase()) {
          case "l":
            A = -_.width / 2;
            break;
          case "r":
            A = _.width / 2;
            break;
        }
      if (A && (I += C ? A : -A), A = 0, I += (_.dummy ? $ : g) / 2, I += (V.dummy ? $ : g) / 2, I += V.width / 2, Object.hasOwn(V, "labelpos"))
        switch (V.labelpos.toLowerCase()) {
          case "l":
            A = V.width / 2;
            break;
          case "r":
            A = -V.width / 2;
            break;
        }
      return A && (I += C ? A : -A), A = 0, I;
    };
  }
  function b(g, $) {
    return g.node($).width;
  }
  return Sa;
}
var Ca, Rd;
function II() {
  if (Rd) return Ca;
  Rd = 1;
  let e = tt(), t = NI().positionX;
  Ca = n;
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
  return Ca;
}
var Na, Dd;
function TI() {
  if (Dd) return Na;
  Dd = 1;
  let e = dI(), t = fI(), n = hI(), r = tt().normalizeRanks, o = vI(), i = tt().removeEmptyRanks, s = gI(), a = mI(), l = yI(), c = CI(), u = II(), d = tt(), p = Tt().Graph;
  Na = h;
  function h(Z, ee) {
    let te = ee && ee.debugTiming ? d.time : d.notime;
    te("layout", () => {
      let Y = te("  buildLayoutGraph", () => I(Z));
      te("  runLayout", () => w(Y, te, ee)), te("  updateInputGraph", () => b(Z, Y));
    });
  }
  function w(Z, ee, te) {
    ee("    makeSpaceForEdgeLabels", () => A(Z)), ee("    removeSelfEdges", () => B(Z)), ee("    acyclic", () => e.run(Z)), ee("    nestingGraph.run", () => s.run(Z)), ee("    rank", () => n(d.asNonCompoundGraph(Z))), ee("    injectEdgeLabelProxies", () => D(Z)), ee("    removeEmptyRanks", () => i(Z)), ee("    nestingGraph.cleanup", () => s.cleanup(Z)), ee("    normalizeRanks", () => r(Z)), ee("    assignRankMinMax", () => R(Z)), ee("    removeEdgeLabelProxies", () => M(Z)), ee("    normalize.run", () => t.run(Z)), ee("    parentDummyChains", () => o(Z)), ee("    addBorderSegments", () => a(Z)), ee("    order", () => c(Z, te)), ee("    insertSelfEdges", () => W(Z)), ee("    adjustCoordinateSystem", () => l.adjust(Z)), ee("    position", () => u(Z)), ee("    positionSelfEdges", () => J(Z)), ee("    removeBorderNodes", () => L(Z)), ee("    normalize.undo", () => t.undo(Z)), ee("    fixupEdgeLabelCoords", () => T(Z)), ee("    undoCoordinateSystem", () => l.undo(Z)), ee("    translateGraph", () => H(Z)), ee("    assignNodeIntersects", () => k(Z)), ee("    reversePoints", () => x(Z)), ee("    acyclic.undo", () => e.undo(Z));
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
  let g = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], $ = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, C = ["acyclicer", "ranker", "rankdir", "align"], E = ["width", "height", "rank"], m = { width: 0, height: 0 }, S = ["minlen", "weight", "width", "height", "labeloffset"], _ = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, V = ["labelpos"];
  function I(Z) {
    let ee = new p({ multigraph: !0, compound: !0 }), te = fe(Z.graph());
    return ee.setGraph(Object.assign(
      {},
      $,
      ie(te, g),
      d.pick(te, C)
    )), Z.nodes().forEach((Y) => {
      let G = fe(Z.node(Y));
      const U = ie(G, E);
      Object.keys(m).forEach((le) => {
        U[le] === void 0 && (U[le] = m[le]);
      }), ee.setNode(Y, U), ee.setParent(Y, Z.parent(Y));
    }), Z.edges().forEach((Y) => {
      let G = fe(Z.edge(Y));
      ee.setEdge(Y, Object.assign(
        {},
        _,
        ie(G, S),
        d.pick(G, V)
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
  function D(Z) {
    Z.edges().forEach((ee) => {
      let te = Z.edge(ee);
      if (te.width && te.height) {
        let Y = Z.node(ee.v), U = { rank: (Z.node(ee.w).rank - Y.rank) / 2 + Y.rank, e: ee };
        d.addDummyNode(Z, "edge-proxy", U, "_ep");
      }
    });
  }
  function R(Z) {
    let ee = 0;
    Z.nodes().forEach((te) => {
      let Y = Z.node(te);
      Y.borderTop && (Y.minRank = Z.node(Y.borderTop).rank, Y.maxRank = Z.node(Y.borderBottom).rank, ee = Math.max(ee, Y.maxRank));
    }), Z.graph().maxRank = ee;
  }
  function M(Z) {
    Z.nodes().forEach((ee) => {
      let te = Z.node(ee);
      te.dummy === "edge-proxy" && (Z.edge(te.e).labelRank = te.rank, Z.removeNode(ee));
    });
  }
  function H(Z) {
    let ee = Number.POSITIVE_INFINITY, te = 0, Y = Number.POSITIVE_INFINITY, G = 0, U = Z.graph(), le = U.marginx || 0, _e = U.marginy || 0;
    function Oe(we) {
      let ae = we.x, O = we.y, P = we.width, z = we.height;
      ee = Math.min(ee, ae - P / 2), te = Math.max(te, ae + P / 2), Y = Math.min(Y, O - z / 2), G = Math.max(G, O + z / 2);
    }
    Z.nodes().forEach((we) => Oe(Z.node(we))), Z.edges().forEach((we) => {
      let ae = Z.edge(we);
      Object.hasOwn(ae, "x") && Oe(ae);
    }), ee -= le, Y -= _e, Z.nodes().forEach((we) => {
      let ae = Z.node(we);
      ae.x -= ee, ae.y -= Y;
    }), Z.edges().forEach((we) => {
      let ae = Z.edge(we);
      ae.points.forEach((O) => {
        O.x -= ee, O.y -= Y;
      }), Object.hasOwn(ae, "x") && (ae.x -= ee), Object.hasOwn(ae, "y") && (ae.y -= Y);
    }), U.width = te - ee + le, U.height = G - Y + _e;
  }
  function k(Z) {
    Z.edges().forEach((ee) => {
      let te = Z.edge(ee), Y = Z.node(ee.v), G = Z.node(ee.w), U, le;
      te.points ? (U = te.points[0], le = te.points[te.points.length - 1]) : (te.points = [], U = G, le = Y), te.points.unshift(d.intersectRect(Y, U)), te.points.push(d.intersectRect(G, le));
    });
  }
  function T(Z) {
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
  function x(Z) {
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
  function B(Z) {
    Z.edges().forEach((ee) => {
      if (ee.v === ee.w) {
        var te = Z.node(ee.v);
        te.selfEdges || (te.selfEdges = []), te.selfEdges.push({ e: ee, label: Z.edge(ee) }), Z.removeEdge(ee);
      }
    });
  }
  function W(Z) {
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
  return Na;
}
var Ia, Pd;
function MI() {
  if (Pd) return Ia;
  Pd = 1;
  let e = tt(), t = Tt().Graph;
  Ia = {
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
  return Ia;
}
var Ta, Ld;
function OI() {
  return Ld || (Ld = 1, Ta = "1.1.8"), Ta;
}
var Ma, Bd;
function AI() {
  return Bd || (Bd = 1, Ma = {
    graphlib: Tt(),
    layout: TI(),
    debug: MI(),
    util: {
      time: tt().time,
      notime: tt().notime
    },
    version: OI()
  }), Ma;
}
var RI = AI();
const Vd = /* @__PURE__ */ KN(RI), zr = 26, Fd = 26, DI = 120;
function Qh(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function rs(e) {
  if (!Of(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const r = n;
  return r.kind === "flow" && typeof r.id == "string" && r.id.length > 0 && typeof r.version == "number" && Number.isInteger(r.version) && r.version > 0;
}
function Vt(e) {
  return rs(e) ? Qh(e).filter((t) => t.id !== Ft.id) : qi(e.kind, e.ref).filter((t) => t.id !== Ft.id);
}
function PI(e) {
  return (rs(e) ? void 0 : Ho(e.kind, e.ref).continuation) || Vt(e)[0]?.id || void 0;
}
function lu(e) {
  return rs(e) ? Qh(e).some((t) => t.id === Ft.id) : qi(e.kind, e.ref).some((t) => t.id === Ft.id);
}
function Ut(e) {
  const t = Vt(e);
  return ah(t, lu(e));
}
function ev(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function ll(e, t, n, r) {
  const o = e.positions[t];
  return ev(o) ? o : r[t] ? r[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function _n(e, t = "TB") {
  const r = Object.keys(e.nodes).some((i) => !ev(e.positions[i])) ? nv(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((i, s) => {
    o[i.id] = ll(e, i.id, s, r);
  }), o;
}
function LI(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function BI(e, t, n) {
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    r = Math.min(r, l.x), o = Math.min(o, l.y);
    const c = Ut(e.nodes[a]);
    i = Math.max(i, l.x + c.width), s = Math.max(s, l.y + c.height);
  }
  return Number.isFinite(r) || (r = 0, o = 0, i = er, s = pr), {
    x: r - zr,
    y: o - zr - Fd,
    width: i - r + zr * 2,
    height: s - o + zr * 2 + Fd
  };
}
function is(e, t, n) {
  const r = n || LI(e), o = {}, i = [], s = Object.values(e.nodes).filter((a) => zo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (r[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const p of r[d] || []) u.push(p.target_id);
      }
    }
    l.length && i.push({ id: a, kind: e.nodes[a].kind, members: l, box: BI(e, l, t) });
  }
  return { containers: i, parentOf: o };
}
function VI(e, t, n, r, o, i = DI) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = r[t], d = (h, w, b) => {
    const g = Ut(e.nodes[h]);
    s = Math.min(s, w), a = Math.min(a, b), l = Math.max(l, w + g.width), c = Math.max(c, b + g.height);
  };
  u && d(t, u.x, u.y);
  for (const h of n) {
    if (h === o) continue;
    const w = r[h];
    w && d(h, w.x, w.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = er, c = pr);
  const p = o && e.nodes[o] ? Ut(e.nodes[o]) : null;
  return {
    x: s - i,
    y: a - i,
    width: Math.max(l - s + i * 2, p?.width || 0),
    height: Math.max(c - a + i * 2, p?.height || 0)
  };
}
function FI(e, t, n, r = { width: er, height: pr }) {
  const o = Math.max(n.x, n.x + n.width - r.width), i = Math.max(n.y, n.y + n.height - r.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), i)
  };
}
function tv(e, t, n, r) {
  const { containers: o } = is(e, n, r);
  let i = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!i || a.width * a.height < i.box.width * i.box.height) && (i = s);
  }
  return i?.id ?? null;
}
function zI(e, t) {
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
function nv(e, t, n) {
  const r = Object.keys(e.nodes);
  if (!r.length) return {};
  const o = {}, i = zI(e, r).map((h) => {
    const w = new Set(h), b = new Vd.graphlib.Graph();
    b.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), b.setDefaultEdgeLabel(() => ({}));
    for (const _ of h) b.setNode(_, Ut(e.nodes[_]));
    const g = /* @__PURE__ */ new Set();
    for (const _ of Object.values(e.edges)) {
      if (!w.has(_.source_id) || !w.has(_.target_id)) continue;
      const V = `${_.source_id}->${_.target_id}`;
      g.has(V) || (g.add(V), b.setEdge(_.source_id, _.target_id));
    }
    Vd.layout(b);
    let $ = 1 / 0, C = 1 / 0, E = -1 / 0, m = -1 / 0;
    const S = {};
    for (const _ of h) {
      const V = b.node(_);
      if (!V) continue;
      const I = V.x - V.width / 2, A = V.y - V.height / 2;
      S[_] = { x: I, y: A }, $ = Math.min($, I), C = Math.min(C, A), E = Math.max(E, I + V.width), m = Math.max(m, A + V.height);
    }
    for (const _ of Object.values(S))
      _.x -= $, _.y -= C;
    return { ids: h, local: S, width: E - $, height: m - C };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Ii, (n?.width || 1200) / s - 80), l = Math.max(pr, (n?.height || 800) / s - 80), c = a <= Ii + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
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
const HI = 248, UI = 128, qI = 420, WI = 280;
function jI(e) {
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
function GI(e, t) {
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
function ov(e, t, n = "TB", r, o = !1, i = {}) {
  const s = [], a = Object.values(e.nodes), l = _n(e, n), c = {};
  for (const _ of Object.values(e.edges)) (c[_.source_id] ||= []).push(_);
  const u = Object.values(e.notes);
  u.forEach((_, V) => {
    if (_.kind !== "frame") return;
    const I = ll(e, _.id, V, {}), A = I.width || _.width || qI, D = I.height || _.height || WI;
    s.push({
      id: _.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${_.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: I.x, y: I.y },
      data: { text: _.text, kind: "frame", width: A, height: D, color: _.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${D}px` }
    });
  });
  const { containers: d } = is(e, l, c);
  for (const _ of d) {
    const V = e.nodes[_.id];
    s.push({
      id: `__box_${_.id}`,
      type: "wfContainer",
      position: { x: _.box.x, y: _.box.y },
      class: "wf-container-node",
      data: {
        kind: _.kind,
        label: Je(V.title, V.ref),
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
  u.forEach((_, V) => {
    if (_.kind === "frame") return;
    const I = ll(e, _.id, V, {}), A = I.width || _.width || HI, D = I.height || _.height || UI;
    s.push({
      id: _.id,
      type: "wfNote",
      ariaLabel: `Note: ${_.text || "Empty note"}`,
      focusable: !0,
      position: { x: I.x, y: I.y },
      data: { text: _.text, kind: "note", width: A, height: D, color: _.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${D}px` }
    });
  });
  let p = 0;
  for (const _ of a) {
    if (_.kind === "error") continue;
    const V = l[_.id];
    if (!V) continue;
    const I = Ut(_);
    p = Math.max(p, V.x + I.width);
  }
  const h = {};
  a.forEach((_) => {
    const V = Ho(_.kind, _.ref), I = l[_.id], A = El(_.kind) ? _.kind : void 0, D = !!A || _.pinned === !0 || !!_.boundary, R = rs(_), M = Vt(_), H = lu(_), k = c[_.id] || [], T = k.map((fe) => fe.source_port || ""), x = H && k.some((fe) => Rt(fe.source_port)), L = Je(_.title, _.ref), B = t?.node[_.id] || "idle", W = t?.durationMs?.[_.id], J = W != null ? Tl(W) : void 0, ie = ZS(_, R);
    h[_.id] = YI(M, A, H, n), s.push({
      id: _.id,
      type: "wfNode",
      ariaLabel: `${V.label} step: ${L}${B === "idle" ? "" : `, status ${B}`}`,
      focusable: !0,
      position: { x: I.x, y: I.y },
      zIndex: 1,
      data: {
        id: _.id,
        kind: _.kind,
        kindLabel: V.label,
        title: L,
        ref: _.ref_label || _.ref || "",
        icon: _.icon || V.icon,
        hueVar: V.hueVar,
        runStatus: B,
        runDurationLabel: J,
        outPorts: M,
        failedPort: H,
        failedWired: x,
        wiredPorts: T,
        pinned: D,
        pinnedOutput: i.pinnedOutputIds?.has(_.id) === !0,
        boundaryRole: A,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        sub: R ? ie : void 0,
        summary: ie,
        issue: r?.get(_.id)
      }
    });
  });
  const w = new Set(a.map((_) => _.id)), b = Object.values(e.edges).filter(
    (_) => w.has(_.source_id) && w.has(_.target_id)
  ), g = /* @__PURE__ */ new Map();
  for (const _ of b) {
    const V = g.get(_.target_id) || [];
    V.push(_), g.set(_.target_id, V);
  }
  let $ = 0;
  const C = /* @__PURE__ */ new Map();
  for (const _ of b) {
    if (n !== "TB") continue;
    const V = l[_.source_id], I = l[_.target_id], A = e.nodes[_.target_id];
    if (!V || !I || !A || A.kind === "error") continue;
    if (Mi(_.source_port, A.kind) === "false" && A.kind === "finish" && I.y - V.y > 150 && Math.abs(V.x - I.x) < 160) {
      const R = $++;
      C.set(_.id, {
        laneX: p + 26 + R * 24,
        landOffset: 18 + R * 8
      });
    }
  }
  const E = /* @__PURE__ */ new Map();
  for (const [_, V] of g) {
    const I = e.nodes[_];
    if (n !== "TB" || !I || I.kind !== "finish" || V.length < 2) continue;
    const A = [...V].sort((M, H) => {
      const k = C.has(M.id) ? 1 : 0, T = C.has(H.id) ? 1 : 0;
      return k !== T ? k - T : (l[M.source_id]?.y || 0) - (l[H.source_id]?.y || 0);
    }), D = Math.min(34, Math.floor(140 / Math.max(1, A.length - 1))), R = -Math.round((A.length - 1) * D / 2);
    A.forEach((M, H) => {
      E.set(M.id, R + H * D);
    });
  }
  const m = p + 28 + $ * 24, S = [];
  for (const _ of b) {
    const V = e.nodes[_.source_id], I = e.nodes[_.target_id], A = Cl(e, _), D = Wi(I), R = Nl(I, D), M = !_.transform && YN(A, D) === "needs-mapping", H = XN(_, D, A), k = Je(V.title, V.ref), T = Je(I.title, I.ref), x = Rt(_.source_port) ? "Failed" : Vt(V).find((le) => le.id === (_.source_port || ""))?.label, L = `Connection from ${k}${x ? `, ${x} output` : ""} to ${T}`, B = Mi(_.source_port, I.kind), W = C.get(_.id), J = `${_.source_id}:${_.source_port || ""}`, ie = i.focusPortKey || null, fe = i.focusNodeId || (ie ? ie.split(":")[0] : null), Z = !!ie && ie === J, ee = !!fe && (_.source_id === fe || _.target_id === fe), te = t?.edge[_.id], G = !!t && te !== "done" && te !== "active" || !!ie && !Z || !ie && !!fe && !ee, U = Z || !ie && ee;
    S.push(XI(
      _,
      t,
      !o && M,
      o ? [] : H.unmappedRequired,
      n,
      {
        sources: h[_.source_id]?.sources,
        targets: h[_.target_id]?.targets
      },
      !o && R,
      L,
      {
        tone: B,
        targetKind: I.kind,
        busX: B === "err" ? m : void 0,
        bypassLaneX: W?.laneX,
        bypassLandOffset: W?.landOffset,
        targetOffset: E.get(_.id),
        runPill: GI(_, t),
        dimmed: G,
        highlighted: U
      }
    ));
  }
  return { flowNodes: s, flowEdges: S };
}
function YI(e, t, n = !1, r = "TB") {
  const o = t === "start" ? [] : r === "LR" || t === "error" ? ["in-left"] : ["in-top"], i = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? i ? e.map((l) => l.id) : [r === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(Ft.id), { sources: a, targets: o };
}
function zd(e, t, n) {
  const r = e || n;
  return !t || t.includes(r) ? r : t.includes(n) ? n : t[0] ?? n;
}
function XI(e, t, n = !1, r = [], o = "TB", i, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Mi(e.source_port, l.targetKind), p = ["wf-edge", `wf-edge--tone-${d}`];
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
      type: xi.ArrowClosed,
      width: 14,
      height: 12,
      color: jI(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return w.sourceHandle = zd(
    e.source_port,
    i?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), w.targetHandle = zd(
    e.target_port,
    i?.targets,
    h
  ), w;
}
function Di(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function KI(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function ZI(e, t) {
  return Ah(e, t).map((r) => ({ name: r.name, expr: r.expr, type: r.type || "any" }));
}
function Hd(e, t) {
  const n = Di(e.key), r = e.type || "any";
  return t.filter((o) => Di(o.name) === n && ou(o.type, r));
}
function JI(e, t) {
  const n = Di(e.key);
  return t.some((o) => Di(o.name) === n) ? "type" : "none";
}
function QI(e, t) {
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
    why: KI({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: r })
  };
}
function eT(e, t, n = "output") {
  const r = hr(t);
  if (!r.length || !ho(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = ZI(e, n), i = [], s = [];
  for (const l of r) {
    const c = Hd(l, o);
    if (c.length === 1) {
      s.push(QI(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : JI(l, o);
      i.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : Hd(l, o)).map((d) => d.expr)
      });
    }
  }
  if (i.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: i };
  if (!s.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const a = s.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: s, transform: sl(a), unresolved: [] };
}
function tT(e, t) {
  const n = e.nodes[t];
  return n ? qi(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function nT(e, t, n, r = Nt) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [gi(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const i = e.nodes[o.source_id];
    return !n.available || !i || !tT(e, i.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        gi(o.id, { source_port: "failed", transform: "" })
      ],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  }
  if (n.kind === "condition") {
    const i = r(), s = r(), a = r(), l = [
      mi(o.id),
      hi({
        id: i,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      vi({
        id: s,
        source_id: o.source_id,
        target_id: i,
        source_port: o.source_port
      }),
      vi({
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
function oT(e, t, n) {
  const r = t.source, o = t.target;
  if (!r || !o) return null;
  const i = _n(e, n), { parentOf: s } = is(e, i), a = t.sourceHandle === "body" ? r : s[r];
  if (!a || s[o] === a || tv(e, i[o], i) === a) return null;
  const l = i[r];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function ul(e, t, n) {
  const r = e.nodes[t.source], o = e.nodes[t.target], i = Wc(t.sourceHandle) && r?.kind === "start" ? "out" : Zn(t.sourceHandle), s = Wc(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : Zn(t.targetHandle), a = {
    source: t.source,
    target: t.target,
    sourceHandle: i,
    targetHandle: s
  };
  if (!jh(a, Object.values(e.edges))) return null;
  const l = Nt(), c = [vi({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: i,
    target_port: s
  })], u = oT(e, t, n);
  u && c.push(Bt(t.target, u.x, u.y));
  const d = e.nodes[t.source], p = e.nodes[t.target], h = Cl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let w = Wi(p);
  const b = Ay(h, p);
  b && p && (c.push(Kf(p.id, { config: { ...p.config || {}, output_schema: b } })), w = b);
  const g = eT(h, w, "output"), $ = d ? qi(d.kind, d.ref) : [], C = !!d && $.some((m) => m.id === "failed");
  let E = b ? "adopt-finish" : Nl(p, w) ? "contract-unavailable" : "plain";
  return !b && E !== "contract-unavailable" && g.status === "auto" ? (c.push(gi(l, { transform: g.transform })), E = "auto") : !b && E !== "contract-unavailable" && g.status === "ambiguous" && (E = "ambiguous"), { edgeId: l, cmds: c, action: E, result: g, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: w, sourceFailureAvailable: C };
}
function rT(e, t, n, r, o) {
  const i = e.edges[t];
  if (!i) return null;
  const s = { ...e }, a = [...r, mi(t)];
  Oi(s, a);
  const l = s.nodes[n];
  if (!l || El(l.kind)) return null;
  const c = ul(s, {
    source: i.source_id,
    sourceHandle: i.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  Oi(s, c.cmds);
  const u = ul(s, {
    source: n,
    sourceHandle: PI(l) ?? null,
    target: i.target_id,
    targetHandle: i.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function iT(e) {
  const { engine: t, apply: n, select: r, layoutDir: o, viewingRun: i } = e, s = X(null), a = X(""), l = X(null), c = X(null), u = _l(/* @__PURE__ */ new Map()), d = X(0);
  function p() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function w(M) {
    if (!jh(M, Object.values(t.doc.edges)))
      return s.value = "error", a.value = M.source && M.source === M.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const H = t.doc.nodes[M.target || ""], k = Cl(t.doc, { source_id: M.source || "", source_port: M.sourceHandle || void 0 }), T = Wi(H);
    if (Nl(H, T))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const x = su(k, T);
    return x.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = x.status, a.value = "", x.status);
  }
  function b(M) {
    return "id" in M ? !0 : i.value ? !1 : w(M) !== "error";
  }
  function g() {
    s.value = null, a.value = "", l.value = null;
  }
  function $(M) {
    if (g(), i.value) return;
    const H = ul(t.doc, M, o.value);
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
    const M = !!c.value || u.size > 0;
    c.value = null, u.clear(), M && p();
  }
  function m(M) {
    const H = c.value;
    if (!H) return;
    const k = nT(t.doc, H, M);
    k && (k.commands.length && n(k.commands, k.refit), k.select && r(k.select.kind, k.select.id), c.value = null, p());
  }
  function S() {
    const M = c.value;
    M && (r("edge", M.id), c.value = null, p());
  }
  function _(M) {
    u.delete(M) && p();
  }
  function V(M) {
    r("edge", M), u.delete(M) && p();
  }
  function I(M) {
    for (const H of [...u.keys()])
      M.has(H) || u.delete(H);
    c.value && !M.has(c.value.id) && (c.value = null);
  }
  function A(M) {
    for (const H of M) {
      const k = String(H.id), T = c.value?.id === k ? "wf-edge--pending" : u.has(k) ? "wf-edge--auto" : "";
      if (!T) continue;
      const x = typeof H.class == "string" ? H.class : "";
      H.class = x ? `${x} ${T}` : T;
    }
  }
  function D() {
    g();
  }
  function R(M) {
    s.value && (l.value = { x: M.clientX, y: M.clientY });
  }
  return Ge(() => window.addEventListener("pointerup", g)), ot(() => window.removeEventListener("pointerup", g)), {
    connectStatus: s,
    connectMessage: a,
    connectXY: l,
    connectLineStyle: h,
    isValidConnection: b,
    resetConnectHint: g,
    onConnect: $,
    onConnectEnd: D,
    onCanvasMouseMove: R,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: C,
    clearIntentOverlays: E,
    acceptPending: m,
    openPendingMapper: S,
    dismissAutoMapped: _,
    openAutoMapped: V,
    pruneIntent: I,
    decorateEdges: A
  };
}
const uu = 28, rv = 8;
function sT(e, t = uu, n = rv) {
  const r = (e % n + n) % n;
  return { dx: r * t, dy: r * t };
}
const iv = 64;
function aT(e, t, n = iv) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function lT(e, t, n = uu, r = iv, o = 40) {
  let i = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => aT(i, a, r)); )
    i = { x: i.x + n, y: i.y + n }, s++;
  return i;
}
function uT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function cT(e, t, n, r = uu, o = 20, i = 24) {
  const s = (a) => !n.some((l) => uT({ ...a, ...t }, l, o));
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
function dT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function fT(e) {
  const { engine: t, layoutDir: n, apply: r, select: o, catalog: i, getViewport: s, screenToFlowCoordinate: a } = e, l = X(null);
  function c() {
    try {
      const m = s(), S = l.value?.getBoundingClientRect(), _ = S ? S.width / 2 : 400, V = S ? S.height / 2 : 260;
      return { x: Math.round((_ - m.x) / m.zoom), y: Math.round((V - m.y) / m.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = X(0);
  function d() {
    return Object.values(_n(t.doc, n.value));
  }
  function p(m = _n(t.doc, n.value)) {
    return Object.entries(m).flatMap(([S, _]) => {
      const V = t.doc.nodes[S];
      if (!V) return [];
      const I = Ut(V);
      return [{ x: _.x, y: _.y, width: I.width, height: I.height }];
    });
  }
  function h() {
    const m = c(), { dx: S, dy: _ } = sT(u.value);
    return u.value = (u.value + 1) % rv, lT({ x: m.x + S, y: m.y + _ }, d());
  }
  function w(m, S, _ = {}) {
    const V = S ? (u.value = 0, S) : h(), I = Nt(), A = [
      hi({
        id: I,
        kind: m.kind,
        title: m.title,
        ref: m.ref
      }),
      Bt(I, V.x, V.y)
    ], R = (_.edge ? rT(t.doc, _.edge, I, A, n.value) : null) ?? (_.bodyParent ? [...A, vi({ id: Nt(), source_id: _.bodyParent, target_id: I, source_port: "body" })] : A);
    return r(R), o("node", I), I;
  }
  function b(m) {
    const S = m ? (u.value = 0, m) : h(), _ = Nt();
    r([Hu({ id: _, text: "" }), Bt(_, S.x, S.y)]), o("note", _);
  }
  function g(m) {
    const S = m ? (u.value = 0, m) : h(), _ = Nt();
    r([
      Hu({ id: _, text: "Frame", kind: "frame", color: "slate" }),
      Bt(_, S.x, S.y, 420, 280)
    ]), o("note", _);
  }
  on(Sh, (m, S, _, V, I) => {
    t.recordLayoutEcho(m, S, _), r([Bt(m, S, _, V, I)]);
  });
  function C(m) {
    m.preventDefault();
    const S = m.dataTransfer?.getData("application/wf-item");
    if (!S) return;
    let _ = { x: 200, y: 160 };
    try {
      _ = a({ x: m.clientX, y: m.clientY });
    } catch {
    }
    if (S === "note:new") {
      b(_);
      return;
    }
    if (S === "frame:new") {
      g(_);
      return;
    }
    const V = i.value.find((M) => M.paletteId === S);
    if (!V) return;
    const I = _n(t.doc, n.value), A = tv(t.doc, _, I), D = Ut({ kind: V.kind, title: V.title }), R = A ? _ : cT(_, D, p(I));
    w(V, R, { edge: dT(m.target) ?? void 0, bodyParent: A || void 0 });
  }
  function E(m) {
    m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: w, placeNote: b, placeFrame: g, onDrop: C, onDragOver: E };
}
const pT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function sv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && pT.has(n.toUpperCase());
}
function hT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : sv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function vT(e) {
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
    if (sv(h.target)) {
      h.key === "Escape" && (h.target.blur?.(), c(h));
      return;
    }
    const w = hT({ key: h.key, ctrlKey: h.ctrlKey, metaKey: h.metaKey, shiftKey: h.shiftKey, target: h.target });
    w === "delete" ? (c(h), t()) : w === "undo" ? (c(h), n("undo")) : w === "redo" ? (c(h), n("redo")) : w === "palette" ? (c(h), r.value = !0, d()) : w === "fit" ? s && (c(h), s()) : w === "zoom-selection" ? a && o.value && (c(h), a()) : w === "escape" && o.value && (c(h), i());
  }
  return { rootEl: l, onKeyDown: p, focusPaletteSearch: d };
}
function gT(e) {
  const { engine: t, workflowId: n, rev: r, runState: o, viewingRun: i, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, p = X(null);
  let h = !1;
  function w() {
    p.value = null, i.value = null, s.value = [], o.value = Pf(), l(), a();
  }
  async function b() {
    const Y = p.value;
    if (!(!Y || h)) {
      h = !0;
      try {
        const { run: G, nodes: U, errorRouted: le } = await Kr(n, Y);
        if (p.value !== Y) return;
        const _e = qy(G.status);
        o.value = $s(t.doc, U, G.status, le), a(), !_e && G.status !== "completed" && (c.value = G.error || `Run ${G.status}.`);
      } catch (G) {
        c.value = We(G, "Couldn’t refresh this run.");
      } finally {
        h = !1;
      }
    }
  }
  const g = [];
  try {
    const Y = ui(`kickside.thread.${n}`, (U) => {
      Hy(U, n) && b();
    });
    typeof Y == "function" && g.push(Y);
    const G = ui("@visibility", (U) => {
      U === !0 && b();
    });
    typeof G == "function" && g.push(G);
  } catch {
  }
  const $ = X(!1), C = X([]), E = X(!1), m = X("");
  async function S() {
    E.value = !0, m.value = "";
    try {
      C.value = await zf(n, 20);
    } catch (Y) {
      m.value = We(Y, "Couldn’t load runs.");
    } finally {
      E.value = !1;
    }
  }
  function _() {
    $.value = !$.value, $.value && (I.value = !1, d.value = !1, S());
  }
  async function V(Y) {
    $.value = !1, w(), i.value = Y, u.value = !0;
    try {
      const { run: G, nodes: U, errorRouted: le } = await Kr(n, Y.run_id);
      if (i.value?.run_id !== Y.run_id) return;
      i.value = G, s.value = U, o.value = $s(t.doc, U, G.status, le), a();
    } catch (G) {
      c.value = We(G, "Couldn’t load this run.");
    }
  }
  const I = X(!1), A = X(!1), D = X({}), R = X(0), M = X(""), H = X(!0), k = j(() => {
    r.value;
    const Y = Uy(t.doc);
    return Y && t.doc.nodes[Y] || null;
  }), T = j(() => {
    const Y = k.value;
    return Y ? (Y.config || {}).input_schema ?? Y.input_schema : void 0;
  });
  function x(Y) {
    if (!Y || typeof Y != "object") return !1;
    const G = Y.properties;
    return !!G && typeof G == "object" && Object.keys(G).length > 0;
  }
  const L = j(() => x(T.value)), B = j(() => !A.value && H.value);
  function W(Y) {
    i.value && w(), $.value = !1, d.value = !1, c.value = "", M.value = "", D.value = Y, H.value = !0, R.value++, I.value = !0;
  }
  function J() {
    if (o.value.active) {
      w();
      return;
    }
    W({});
  }
  function ie() {
    I.value = !1;
  }
  async function fe(Y) {
    let G = {};
    try {
      const U = await Kr(n, Y.run_id);
      U.input && (G = U.input);
    } catch {
    }
    W(G);
  }
  function Z(Y) {
    D.value = Y || {};
  }
  function ee(Y) {
    H.value = Y;
  }
  async function te() {
    const Y = {};
    Y.input = D.value || {}, M.value = "", A.value = !0;
    try {
      p.value = await Jy(n, Y), o.value = $s(t.doc, [], "running"), I.value = !1, a(), await b();
    } catch (G) {
      M.value = We(G, "Couldn’t start the run.");
    } finally {
      A.value = !1;
    }
  }
  return ot(() => {
    for (const Y of g) Y();
  }), {
    runId: p,
    runsOpen: $,
    runRows: C,
    runsLoading: E,
    runsError: m,
    simOpen: I,
    simBusy: A,
    simInput: D,
    simInputKey: R,
    simError: M,
    simInputValid: H,
    startInputSchema: T,
    startHasFields: L,
    canRunSimulate: B,
    stopRun: w,
    loadRuns: S,
    toggleRuns: _,
    viewRun: V,
    openSim: J,
    closeSim: ie,
    rerunSameInput: fe,
    onSimInput: Z,
    onSimValid: ee,
    runSimulate: te
  };
}
function mT(e) {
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
  function g() {
    n.value = !1;
  }
  async function $() {
    return !a.value || !r.value ? !1 : (p = !0, r.value = !1, await qe(), await new Promise((C) => requestAnimationFrame(() => requestAnimationFrame(() => C()))), p = !1, !0);
  }
  return Ne([a, c], ([C, E], m) => {
    C && E && r.value && (r.value = !1), m && m[1] !== E && h();
  }), Ne(r, (C, E) => {
    C && a.value && c.value && (n.value = !1), C !== E && !p && h();
  }), Ge(() => {
    const C = t.value;
    if (!C || typeof ResizeObserver > "u") return;
    let E = !1;
    const m = (S) => {
      S <= 0 || (a.value = S <= 1180, l.value = S <= 640, E || (E = !0, l.value && r.value && (r.value = !1)));
    };
    m(C.getBoundingClientRect().width), u = new ResizeObserver((S) => m(S[0]?.contentRect.width || 0)), u.observe(C);
  }), ot(() => {
    u?.disconnect(), u = null;
  }), { compact: a, narrow: l, inspectorVisible: c, togglePalette: w, openInspector: b, closeInspector: g, prepareCanvasAction: $ };
}
const av = 0.7;
function lv(e = 250, t = 0.2, n = 1) {
  const r = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: av / r, maxZoom: 1 / r, duration: e };
}
function yT(e) {
  const t = X(null), n = X(null), r = X(null), o = j(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), i = j(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = j(() => (e.revision.value, r.value && e.doc().notes[r.value] || null)), a = j(() => !!(o.value || i.value || s.value));
  function l(S, _) {
    t.value = S === "node" ? _ : null, n.value = S === "edge" ? _ : null, r.value = S === "note" ? _ : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, r.value = null;
  }
  function u(S) {
    if (S.node.type === "wfContainer") return;
    const _ = S.node.type === "wfNote" || S.node.type === "wfFrame";
    if (e.readOnly()) {
      _ || l("node", S.node.id);
      return;
    }
    l(_ ? "note" : "node", S.node.id);
  }
  function d(S) {
    e.readOnly() || l("edge", S.edge.id);
  }
  function p(S) {
    o.value && e.apply([Kf(o.value.id, S)]);
  }
  function h(S) {
    i.value && e.apply([gi(i.value.id, S)]);
  }
  function w(S) {
    s.value && e.apply([Rw(s.value.id, S)]);
  }
  function b(S) {
    return S ? S.kind === "start" || S.kind === "finish" || S.kind === "error" || S.pinned === !0 || !!S.boundary : !1;
  }
  function g() {
    const S = o.value;
    if (S) {
      if (b(S)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(S, () => {
        e.readOnly() || !e.doc().nodes[S.id] || (t.value === S.id && c(), e.apply([Aw(S.id)]));
      });
    }
  }
  function $() {
    const S = i.value;
    S && (c(), e.apply([mi(S.id)]));
  }
  function C(S) {
    e.readOnly() || !e.doc().edges[S] || (n.value === S && c(), e.apply([mi(S)]));
  }
  function E() {
    const S = s.value;
    S && (c(), e.apply([Dw(S.id)]));
  }
  function m() {
    e.readOnly() || (i.value ? $() : s.value ? E() : o.value && g());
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
    removeSelectedNode: g,
    removeSelectedEdge: $,
    removeEdge: C,
    removeSelectedNote: E,
    deleteSelection: m
  };
}
function wT() {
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
function bT(e) {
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
    const k = o.value;
    if (k)
      return Rt(k.source_port) ? Af : Du(t.doc.nodes[k.source_id]);
  }), p = j(() => {
    n.value;
    const k = o.value;
    return k ? Wi(t.doc.nodes[k.target_id], d.value) : void 0;
  }), h = j(() => {
    n.value;
    const k = o.value, T = k ? t.doc.nodes[k.source_id] : null;
    return T ? Je(T.title, T.ref) : "";
  }), w = j(() => {
    n.value;
    const k = o.value, T = k ? t.doc.nodes[k.target_id] : null;
    return T ? Je(T.title, T.ref) : "";
  }), b = j(() => {
    n.value;
    const k = r.value;
    if (!k) return;
    const T = Object.values(t.doc.edges).filter((x) => x.target_id === k.id);
    if (T.length === 1)
      return Du(t.doc.nodes[T[0].source_id]);
  }), g = j(() => {
    n.value;
    const k = r.value;
    if (!k) return null;
    const T = WS(t.doc, k.id);
    if (!T) return null;
    const x = t.doc.nodes[T];
    return Je(x?.title, x?.ref) || "a Condition";
  }), $ = j(() => (n.value, r.value ? i.value.node[r.value.id] : void 0)), C = j(() => {
    n.value;
    const k = i.value.node;
    for (const T of Object.keys(t.doc.nodes))
      if (k[T] === "failed") return t.doc.nodes[T] || null;
    return null;
  }), E = j(() => {
    const k = C.value;
    return k ? Je(k.title, k.ref) || "A step" : "";
  }), m = j(() => Pu(s.value?.error)), S = j(() => m.value.generic ? "" : m.value.message), _ = j(() => Pu(a.value));
  function V() {
    const k = C.value;
    k && (u("node", k.id), c.value = !0);
  }
  const I = j(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function A(k, T) {
    return `${k} ${T}${k === 1 ? "" : "s"}`;
  }
  const D = j(() => `${A(I.value.nodes, "step")} · ${A(I.value.edges, "connection")}`), R = j(() => (n.value, t.doc.canUndo)), M = j(() => (n.value, t.doc.canRedo)), H = j(() => (n.value, !l.value && I.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: p,
    selectedEdgeSourceTitle: h,
    selectedEdgeTargetTitle: w,
    selectedNodeUpstream: b,
    selectedCombineConflict: g,
    selectedRunStatus: $,
    failedNode: C,
    failedNodeTitle: E,
    failedReason: S,
    runErrorView: m,
    errorView: _,
    openFailedDetails: V,
    counts: I,
    countLabel: D,
    canUndo: R,
    canRedo: M,
    isEmpty: H
  };
}
const kT = "Set a value or make it an input.", Ud = {
  node_config_missing: `This step is missing required configuration. ${kT}`,
  branch_predicate_missing: "Set the condition."
};
function _T(e) {
  if (e.code === "branch_predicate_missing") return Ud.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : Ud[e.code] || "This step isn’t ready to publish yet.";
}
function $T(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function ET(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const r = t.get(n.nodeId);
    r ? r.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function xT(e) {
  const { engine: t, workflowId: n, revision: r, error: o, notice: i, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = X(!1), d = X(0), p = X(!1);
  async function h() {
    try {
      const $ = await Uf(n);
      d.value = $.reduce((C, E) => Math.max(C, E.version), 0);
    } catch {
    }
  }
  async function w() {
    if (!(!d.value || p.value)) {
      p.value = !0, o.value = "";
      try {
        const $ = await Rl(n);
        ji(Pl($.title), $);
      } catch ($) {
        o.value = We($, "Couldn’t export this Workflow.");
      } finally {
        p.value = !1;
      }
    }
  }
  const b = j(() => (r.value, t.doc.definitionEditSeq));
  async function g() {
    s.value = !1, u.value = !0, o.value = "", i.value = "";
    try {
      const $ = await tw(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), $.version && (d.value = Math.max(d.value, $.version)), i.value = $.version ? `Published version ${$.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", $.version && e.published?.($.version);
    } catch ($) {
      o.value = We($, "Couldn’t publish this Workflow.");
      const C = /* @__PURE__ */ new Map();
      if ($ instanceof nw) {
        for (const [m, S] of ET($.issues)) C.set(m, _T(S[0]));
        const E = $T($.issues);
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
    doPublish: g
  };
}
const ST = "kickside-automation-manager", CT = "Triggers", NT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", cl = "Publish this Workflow before adding a trigger";
function uv(e) {
  return Number.isFinite(e) && e > 0;
}
function IT(e, t) {
  return {
    tag: ST,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function TT(e) {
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
  let g = null, $ = 0, C = !0;
  async function E(H = null) {
    u(), d(H), g?.dispose(), g = null;
    const k = ++$;
    if (n.value = !0, await qe(), !C || k !== $ || !r.value) return;
    const T = await Qf(r.value, t, "Workflow", m, (x) => {
      c.value = x;
    });
    if (!C || k !== $ || !n.value) {
      T?.dispose();
      return;
    }
    g = T;
  }
  function m() {
    $++, g?.dispose(), g = null, n.value = !1, p();
  }
  qn() && ot(() => {
    C = !1, $++, g?.dispose(), g = null;
  });
  function S(H = null) {
    u(), o.value || d(H), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function _() {
    o.value = !1, p();
  }
  function V(H = null) {
    if (!uv(l.value)) {
      c.value = `${cl}.`;
      return;
    }
    u(), d(H), i.value = !0, o.value = !1, s.value = !1, a.value = !1;
  }
  function I() {
    i.value = !1, p();
  }
  function A(H = null) {
    u(), d(H), h();
  }
  function D() {
    w(), p();
  }
  function R(H = null) {
    u(), s.value || d(H), b();
  }
  function M() {
    s.value = !1, p();
  }
  return {
    openShare: E,
    closeShare: m,
    toggleHistory: S,
    closeHistory: _,
    openAddTrigger: V,
    closeAddTrigger: I,
    openSim: A,
    closeRunDialog: D,
    toggleRuns: R,
    closeRuns: M
  };
}
function MT(e) {
  const { engine: t, layoutDir: n, viewingRun: r, canvasEl: o, apply: i, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(h) {
    const w = h.nodes?.length ? h.nodes : [h.node], b = _n(t.doc, n.value), { parentOf: g, containers: $ } = is(t.doc, b), C = [];
    for (const E of w) {
      if (!E) continue;
      let { x: m, y: S } = E.position;
      const _ = g[String(E.id)];
      if (_) {
        const V = $.find((I) => I.id === _);
        if (V) {
          const I = VI(t.doc, _, V.members, b, String(E.id)), A = t.doc.nodes[String(E.id)];
          ({ x: m, y: S } = FI(m, S, I, A ? Ut(A) : void 0));
        }
      }
      t.recordLayoutEcho(String(E.id), m, S), C.push(Bt(String(E.id), m, S));
    }
    i(C);
  }
  async function u(h = t.doc.direction) {
    if (r.value) return;
    await s();
    const w = o.value?.getBoundingClientRect(), b = nv(t.doc, h, w ? {
      width: w.width,
      height: w.height,
      minZoom: av
    } : void 0), g = Object.entries(b).map(([$, C]) => Bt($, C.x, C.y));
    h !== t.doc.direction && g.unshift(Pw(h)), g.length && await i(g, !0);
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
function OT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], r = e.nodes[t.target_id], o = n ? Je(n.title, n.ref) : "Missing source step", i = r ? Je(r.title, r.ref) : "Missing destination step", s = t.source_port ? t.source_port === Ft.id ? Ft.label : (n ? Vt(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${i}`
    };
  });
}
function AT(e) {
  const { engine: t, revision: n, layoutDir: r, clearIntentOverlays: o, rememberOverlayInvoker: i, restoreOverlayFocusFallback: s, onConnect: a } = e, l = X(!1), c = j(() => {
    n.value;
    const g = [];
    for (const $ of Object.values(t.doc.nodes)) {
      if ($.kind === "finish" || $.kind === "error") continue;
      const C = Je($.title, $.ref), E = Vt($), m = E.length > 1 || (E[0]?.id ?? "") !== "";
      for (const S of E) {
        const _ = m ? S.id : r.value === "LR" ? "out-right" : "out-bottom";
        g.push({
          key: JSON.stringify([$.id, _]),
          nodeId: $.id,
          handle: _,
          label: `${C} — ${S.label || "Output"}`
        });
      }
      lu($) && g.push({
        key: JSON.stringify([$.id, Ft.id]),
        nodeId: $.id,
        handle: Ft.id,
        label: `${C} — ${Ft.label}`
      });
    }
    return g;
  }), u = j(() => (n.value, Object.values(t.doc.nodes).filter((g) => g.kind !== "start").map((g) => ({ nodeId: g.id, label: Je(g.title, g.ref) })))), d = j(() => (n.value, OT(t.doc))), p = j(() => r.value === "LR" ? "in-left" : "in-top");
  function h(g = null) {
    o(), i(g), l.value = !0;
  }
  function w() {
    l.value = !1, s();
  }
  function b(g) {
    a(g);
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
function RT(e) {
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
  function w(R) {
    t.value || (R.preventDefault(), R.stopPropagation(), u.value = { x: R.clientX, y: R.clientY });
  }
  function b(R) {
    w(R);
  }
  function g(R) {
    R.event instanceof MouseEvent && (R.node.type === "wfFrame" || R.node.type === "wfNote") && w(R.event);
  }
  function $() {
    u.value = null;
  }
  function C() {
    const R = u.value;
    if (!R) return { x: 0, y: 0 };
    const M = r({ x: R.x, y: R.y });
    return { x: Math.round(M.x), y: Math.round(M.y) };
  }
  function E() {
    $(), n.value = !0, a();
  }
  function m() {
    const R = C();
    $(), i(R);
  }
  function S() {
    const R = C();
    $(), s(R);
  }
  function _(R) {
    h = !1, p = R?.nodeId && R?.handleType === "source" ? { node: R.nodeId, handle: R.handleId ?? void 0 } : null;
  }
  function V(R) {
    h = !0, l(R);
  }
  function I(R) {
    c();
    const M = p;
    if (p = null, h || !M || t.value || !(R instanceof MouseEvent)) return;
    const H = R.target;
    !H || !H.classList.contains("vue-flow__pane") || (d.value = { x: R.clientX, y: R.clientY, source: M.node, sourceHandle: M.handle });
  }
  function A() {
    d.value = null;
  }
  function D(R) {
    const M = d.value;
    if (!M) return;
    A();
    const H = r({ x: M.x, y: M.y }), k = o(R, { x: Math.round(H.x), y: Math.round(H.y) });
    l({ source: M.source, sourceHandle: M.sourceHandle ?? null, target: k, targetHandle: null });
  }
  return {
    paneMenu: u,
    openPaneMenu: w,
    onPaneContextMenu: b,
    onNodeContextMenu: g,
    closePaneMenu: $,
    menuAddStep: E,
    menuAddNote: m,
    menuAddFrame: S,
    dropPicker: d,
    onConnectStart: _,
    onConnect: V,
    onConnectEnd: I,
    closeDropPicker: A,
    dropPickerPick: D
  };
}
function qd(e, t, n, r, o = 12, i = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, c = t.top + r + i + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function DT(e, t, n, r) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - r - n,
    bottom: e.top - r
  };
}
function PT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), r = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * r;
}
function LT(e, t, n, r, o, i = 12, s = 14) {
  const a = [e];
  for (const u of o)
    a.push(
      { left: e.left, top: u.top - i },
      { left: e.left, top: u.bottom + r + s + i },
      { left: u.left - n / 2 - i, top: e.top },
      { left: u.right + n / 2 + i, top: e.top }
    );
  let l = qd(a[0], t, n, r, i, s), c = Number.POSITIVE_INFINITY;
  for (const u of a) {
    const d = qd(u, t, n, r, i, s), p = DT(d, n, r, s), h = o.reduce((g, $) => g + PT(p, $), 0), w = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, b = h * 1e6 + w;
    b < c && (l = d, c = b);
  }
  return l;
}
function BT(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function VT(e) {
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
  } = e, h = X(null), w = _l(/* @__PURE__ */ new Map()), b = X(0);
  Ne(l, () => {
    for (const A of [...w.keys()]) u.has(A) || w.delete(A);
    c.value || (h.value = null), p();
  }), Ne(() => c.value?.id, () => {
    h.value = null;
  });
  function g(A, D) {
    return !!A && Math.abs(A.width - D.width) < 0.5 && Math.abs(A.height - D.height) < 0.5;
  }
  function $(A) {
    g(h.value, A) || (h.value = A, b.value++);
  }
  function C(A, D) {
    g(w.get(A), D) || (w.set(A, D), b.value++);
  }
  function E(A) {
    const D = o(A);
    if (!D) return null;
    const R = D.computedPosition || D.position, M = D.dimensions || { width: 180, height: 64 };
    return R ? { x: R.x + (M.width || 180) / 2, y: R.y + (M.height || 64) / 2 } : null;
  }
  function m(A) {
    const D = i();
    return n.value.flatMap((R) => {
      const M = o(R.id);
      if (!M) return [];
      const H = M.computedPosition || M.position, k = M.dimensions || { width: 180, height: 64 };
      if (!H) return [];
      const T = A.left + D.x + H.x * D.zoom, x = A.top + D.y + H.y * D.zoom;
      return [{
        left: T,
        top: x,
        right: T + (k.width || 180) * D.zoom,
        bottom: x + (k.height || 64) * D.zoom
      }];
    });
  }
  function S(A, D, R) {
    const M = E(A), H = E(D);
    if (!M || !H) return null;
    const k = r.value?.getBoundingClientRect(), T = i(), x = (M.x + H.x) / 2, L = (M.y + H.y) / 2, B = { left: (k?.left || 0) + T.x + x * T.zoom, top: (k?.top || 0) + T.y + L * T.zoom };
    return k ? {
      ...LT(B, k, R.width, R.height, m(k)),
      maxHeight: Math.max(80, k.height - 24)
    } : { ...B, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const _ = j(() => {
    s.value, a.value, l.value, b.value;
    const A = c.value;
    return A ? S(A.sourceId, A.targetId, h.value || { width: 300, height: 1 }) : null;
  }), V = j(() => {
    s.value, a.value, l.value, b.value;
    const A = [];
    for (const D of u.values()) {
      if (!t.doc.edges[D.id]) continue;
      const R = w.get(D.id), M = S(D.sourceId, D.targetId, R || { width: 300, height: 1 });
      M && A.push({ id: D.id, entry: D, left: M.left, top: M.top, maxHeight: M.maxHeight, placed: !!R });
    }
    return A;
  }), I = j(() => d.value ? BT(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: w,
    pendingAnchor: _,
    autoMapAnchored: V,
    connectHintPosition: I,
    measurePending: $,
    measureAuto: C
  };
}
function FT(e) {
  return Array.isArray(e) ? e : [];
}
function lt(e) {
  if (e == null) return "";
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e;
    return lt(t.message ?? t.error ?? t.code);
  }
  return "";
}
async function zT(e, t) {
  try {
    const n = [];
    let r = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await po.get(`${e}${o}limit=100&offset=${r}`)).data;
      if (s && s.success === !1) return { rows: [], error: lt(s.error) || `${e} failed` };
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
function HT(e) {
  return {
    id: lt(e.id),
    label: lt(e.label) || lt(e.id),
    category: e.category ? lt(e.category) : void 0,
    icon: e.icon ? lt(e.icon) : void 0,
    hue: e.hue ? lt(e.hue) : void 0,
    blurb: lt(e.blurb),
    waits: e.waits === !0,
    ports: Array.isArray(e.ports) ? e.ports.map((t) => ({
      id: lt(t.id),
      label: lt(t.label) || iu(lt(t.id)) || "Output",
      condition: t.condition != null ? lt(t.condition) : void 0,
      direction: t.direction != null ? lt(t.direction) : void 0,
      schema: t.schema
    })) : void 0,
    input_schema: e.input_schema,
    config_schema: e.config_schema,
    config_wc: e.config_wc ? lt(e.config_wc) : void 0,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    source_kind: lt(e.source_kind) === "tool" ? "tool" : "block",
    tool: e.tool === !0 || lt(e.source_kind) === "tool",
    public: e.public === !0,
    execution: e.execution
  };
}
function UT(e) {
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
const qT = [
  { paletteId: "logic:branch", kind: "branch", category: "Logic", title: ct.branch.label, subtitle: "Choose a path from a condition", icon: ct.branch.icon },
  { paletteId: "logic:combine", kind: "combine", category: "Logic", title: ct.combine.label, subtitle: "Bring several paths back into one", icon: ct.combine.icon },
  { paletteId: "logic:for-each", kind: "for_each", category: "Logic", title: ct.for_each.label, subtitle: "Run the same steps once per array item", icon: ct.for_each.icon },
  { paletteId: "logic:cycle", kind: "cycle", category: "Logic", title: ct.cycle.label, subtitle: "Repeat while a condition holds", icon: ct.cycle.icon },
  {
    paletteId: "flow:published",
    kind: "flow",
    category: "Workflows",
    title: ct.flow.label,
    subtitle: "Compose an exact published Workflow",
    icon: ct.flow.icon
  }
], WT = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: ct.start.label, subtitle: "Declares the run input", icon: ct.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: ct.finish.label, subtitle: "Declares the successful output", icon: ct.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: ct.error.label, subtitle: "Declares the failed output", icon: ct.error.icon }
], jT = 12;
function GT(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), r = n.length >= 2 ? n[1] : n[0];
  return r ? iu(r) : "Other";
}
function YT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = GT(n.ref);
    t.has(r) || t.set(r, []), t.get(r).push(n);
  }
  return [...t.entries()].sort((n, r) => n[0].localeCompare(r[0])).map(([n, r]) => ({ module: n, items: [...r].sort((o, i) => o.title.localeCompare(i.title)) }));
}
const XT = "Notes";
function KT(e, t, n) {
  const r = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), i = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    r && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(r) || (o.has(s.category) || (o.set(s.category, []), i.push(s.category)), o.get(s.category).push(s));
  return i.filter((s) => s === XT || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function ZT() {
  const e = await zT("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(HT).filter((r) => r.id && r.public === !0);
  return ky(t), { items: [
    ...WT,
    ...t.map(UT),
    ...qT
  ], errors: e.error ? [e.error] : [] };
}
function JT(e) {
  const { workflowId: t, engine: n, catalog: r, catalogErrors: o, catalogLoading: i, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await ZT();
      r.value = d.items, o.value = d.errors;
    } catch (d) {
      r.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      i.value = !1;
    }
    await s(!0), a();
  }
  _f(c);
  let u = [];
  Ge(() => {
    try {
      u.push(
        ui(`workflow.${t}`, (d) => {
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
  }), ot(() => {
    for (const d of u)
      try {
        d();
      } catch {
      }
    u = [];
  });
}
const QT = "kickside.wf.pinned_outputs:";
function dl(e) {
  return `${QT}${e}`;
}
function cv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function Wd(e) {
  if (!e) return {};
  const t = cv();
  if (!t) return {};
  try {
    const n = t.getItem(dl(e));
    if (!n) return {};
    const r = JSON.parse(n);
    return r && typeof r == "object" && !Array.isArray(r) ? r : {};
  } catch {
    return {};
  }
}
function eM(e, t) {
  if (!e) return;
  const n = cv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(dl(e)) : n.setItem(dl(e), JSON.stringify(t));
    } catch {
    }
}
var en = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(en || {});
const dv = function({ dimensions: e, size: t, color: n }) {
  return Ue("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, fv = function({ radius: e, color: t }) {
  return Ue("circle", { cx: e, cy: e, r: e, fill: t });
};
en.Lines + "", en.Dots + "";
const tM = {
  [en.Dots]: "#81818a",
  [en.Lines]: "#eee"
}, nM = ["id", "x", "y", "width", "height", "patternTransform"], oM = {
  key: 2,
  height: "100",
  width: "100"
}, rM = ["fill"], iM = ["x", "y", "fill"], sM = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, pv = /* @__PURE__ */ Se({
  ...sM,
  props: {
    id: {},
    variant: { default: () => en.Dots },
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
    }), o = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), i = De(() => e.color || e.patternColor || tM[e.variant || en.Dots]);
    return (s, a) => (y(), N("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Ye({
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
            s.variant === f(en).Lines ? (y(), ce(f(dv), {
              key: 0,
              size: s.lineWidth,
              color: i.value,
              dimensions: r.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(en).Dots ? (y(), ce(f(fv), {
              key: 1,
              color: i.value,
              radius: r.value.size / 2
            }, null, 8, ["color", "radius"])) : K("", !0),
            s.bgColor ? (y(), N("svg", oM, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, rM)
            ])) : K("", !0)
          ])
        ], 8, nM)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, iM),
      je(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), aM = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, lM = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, o] of t)
    n[r] = o;
  return n;
}, uM = {
  type: "button",
  class: "vue-flow__controls-button"
};
function cM(e, t, n, r, o, i) {
  return y(), N("button", uM, [
    je(e.$slots, "default")
  ]);
}
const Hr = /* @__PURE__ */ lM(aM, [["render", cM]]), dM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, fM = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), pM = [
  fM
];
function hM(e, t) {
  return y(), N("svg", dM, pM);
}
const vM = { render: hM }, gM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, mM = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), yM = [
  mM
];
function wM(e, t) {
  return y(), N("svg", gM, yM);
}
const bM = { render: wM }, kM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, _M = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), $M = [
  _M
];
function EM(e, t) {
  return y(), N("svg", kM, $M);
}
const xM = { render: EM }, SM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, CM = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), NM = [
  CM
];
function IM(e, t) {
  return y(), N("svg", SM, NM);
}
const TM = { render: IM }, MM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, OM = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), AM = [
  OM
];
function RM(e, t) {
  return y(), N("svg", MM, AM);
}
const DM = { render: RM }, PM = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, LM = /* @__PURE__ */ Se({
  ...PM,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => Tp.BottomLeft }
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
    function g() {
      a(), t("zoomOut");
    }
    function $() {
      l(e.fitViewParams), t("fitView");
    }
    function C() {
      i(!p.value), t("interactionChange", !p.value);
    }
    return (E, m) => (y(), ce(f(ih), {
      class: "vue-flow__controls",
      position: E.position
    }, {
      default: se(() => [
        je(E.$slots, "top"),
        E.showZoom ? (y(), N(de, { key: 0 }, [
          je(E.$slots, "control-zoom-in", {}, () => [
            F(Hr, {
              class: "vue-flow__controls-zoomin",
              disabled: w.value,
              onClick: b
            }, {
              default: se(() => [
                je(E.$slots, "icon-zoom-in", {}, () => [
                  (y(), ce(bn(f(vM))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          je(E.$slots, "control-zoom-out", {}, () => [
            F(Hr, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: g
            }, {
              default: se(() => [
                je(E.$slots, "icon-zoom-out", {}, () => [
                  (y(), ce(bn(f(bM))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : K("", !0),
        E.showFitView ? je(E.$slots, "control-fit-view", { key: 1 }, () => [
          F(Hr, {
            class: "vue-flow__controls-fitview",
            onClick: $
          }, {
            default: se(() => [
              je(E.$slots, "icon-fit-view", {}, () => [
                (y(), ce(bn(f(xM))))
              ])
            ]),
            _: 3
          })
        ]) : K("", !0),
        E.showInteractive ? je(E.$slots, "control-interactive", { key: 2 }, () => [
          E.showInteractive ? (y(), ce(Hr, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: C
          }, {
            default: se(() => [
              p.value ? je(E.$slots, "icon-unlock", { key: 0 }, () => [
                (y(), ce(bn(f(DM))))
              ]) : K("", !0),
              p.value ? K("", !0) : je(E.$slots, "icon-lock", { key: 1 }, () => [
                (y(), ce(bn(f(TM))))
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
var BM = { value: () => {
} };
function cu() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new ii(n);
}
function ii(e) {
  this._ = e;
}
function VM(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
ii.prototype = cu.prototype = {
  constructor: ii,
  on: function(e, t) {
    var n = this._, r = VM(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = FM(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type) n[o] = jd(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = jd(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new ii(e);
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
function jd(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = BM, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var fl = "http://www.w3.org/1999/xhtml";
const Gd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: fl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ss(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Gd.hasOwnProperty(t) ? { space: Gd[t], local: e } : e;
}
function zM(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === fl && t.documentElement.namespaceURI === fl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function HM(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function hv(e) {
  var t = ss(e);
  return (t.local ? HM : zM)(t);
}
function UM() {
}
function du(e) {
  return e == null ? UM : function() {
    return this.querySelector(e);
  };
}
function qM(e) {
  typeof e != "function" && (e = du(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new yt(r, this._parents);
}
function WM(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function jM() {
  return [];
}
function vv(e) {
  return e == null ? jM : function() {
    return this.querySelectorAll(e);
  };
}
function GM(e) {
  return function() {
    return WM(e.apply(this, arguments));
  };
}
function YM(e) {
  typeof e == "function" ? e = GM(e) : e = vv(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new yt(r, o);
}
function gv(e) {
  return function() {
    return this.matches(e);
  };
}
function mv(e) {
  return function(t) {
    return t.matches(e);
  };
}
var XM = Array.prototype.find;
function KM(e) {
  return function() {
    return XM.call(this.children, e);
  };
}
function ZM() {
  return this.firstElementChild;
}
function JM(e) {
  return this.select(e == null ? ZM : KM(typeof e == "function" ? e : mv(e)));
}
var QM = Array.prototype.filter;
function eO() {
  return Array.from(this.children);
}
function tO(e) {
  return function() {
    return QM.call(this.children, e);
  };
}
function nO(e) {
  return this.selectAll(e == null ? eO : tO(typeof e == "function" ? e : mv(e)));
}
function oO(e) {
  typeof e != "function" && (e = gv(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new yt(r, this._parents);
}
function yv(e) {
  return new Array(e.length);
}
function rO() {
  return new yt(this._enter || this._groups.map(yv), this._parents);
}
function Pi(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Pi.prototype = {
  constructor: Pi,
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
function iO(e) {
  return function() {
    return e;
  };
}
function sO(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new Pi(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function aO(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, p = new Array(u), h;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", c.has(h) ? o[a] = l : c.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, i[a], a, i) + "", (l = c.get(h)) ? (r[a] = l, l.__data__ = i[a], c.delete(h)) : n[a] = new Pi(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(p[a]) === l && (o[a] = l);
}
function lO(e) {
  return e.__data__;
}
function uO(e, t) {
  if (!arguments.length) return Array.from(this, lO);
  var n = t ? aO : sO, r = this._parents, o = this._groups;
  typeof e != "function" && (e = iO(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], p = d.length, h = cO(e.call(u, u && u.__data__, c, r)), w = h.length, b = a[c] = new Array(w), g = s[c] = new Array(w), $ = l[c] = new Array(p);
    n(u, d, b, g, $, h, t);
    for (var C = 0, E = 0, m, S; C < w; ++C)
      if (m = b[C]) {
        for (C >= E && (E = C + 1); !(S = g[E]) && ++E < w; ) ;
        m._next = S || null;
      }
  }
  return s = new yt(s, r), s._enter = a, s._exit = l, s;
}
function cO(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function dO() {
  return new yt(this._exit || this._groups.map(yv), this._parents);
}
function fO(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function pO(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], d = c.length, p = a[l] = new Array(d), h, w = 0; w < d; ++w)
      (h = c[w] || u[w]) && (p[w] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new yt(a, this._parents);
}
function hO() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function vO(e) {
  e || (e = gO);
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
function gO(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function mO() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function yO() {
  return Array.from(this);
}
function wO() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function bO() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function kO() {
  return !this.node();
}
function _O(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function $O(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function EO(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function xO(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function SO(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function CO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function NO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function IO(e, t) {
  var n = ss(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? EO : $O : typeof t == "function" ? n.local ? NO : CO : n.local ? SO : xO)(n, t));
}
function wv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function TO(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function MO(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function OO(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function AO(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? TO : typeof t == "function" ? OO : MO)(e, t, n ?? "")) : co(this.node(), e);
}
function co(e, t) {
  return e.style.getPropertyValue(t) || wv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function RO(e) {
  return function() {
    delete this[e];
  };
}
function DO(e, t) {
  return function() {
    this[e] = t;
  };
}
function PO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function LO(e, t) {
  return arguments.length > 1 ? this.each((t == null ? RO : typeof t == "function" ? PO : DO)(e, t)) : this.node()[e];
}
function bv(e) {
  return e.trim().split(/^|\s+/);
}
function fu(e) {
  return e.classList || new kv(e);
}
function kv(e) {
  this._node = e, this._names = bv(e.getAttribute("class") || "");
}
kv.prototype = {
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
function _v(e, t) {
  for (var n = fu(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function $v(e, t) {
  for (var n = fu(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function BO(e) {
  return function() {
    _v(this, e);
  };
}
function VO(e) {
  return function() {
    $v(this, e);
  };
}
function FO(e, t) {
  return function() {
    (t.apply(this, arguments) ? _v : $v)(this, e);
  };
}
function zO(e, t) {
  var n = bv(e + "");
  if (arguments.length < 2) {
    for (var r = fu(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? FO : t ? BO : VO)(n, t));
}
function HO() {
  this.textContent = "";
}
function UO(e) {
  return function() {
    this.textContent = e;
  };
}
function qO(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function WO(e) {
  return arguments.length ? this.each(e == null ? HO : (typeof e == "function" ? qO : UO)(e)) : this.node().textContent;
}
function jO() {
  this.innerHTML = "";
}
function GO(e) {
  return function() {
    this.innerHTML = e;
  };
}
function YO(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function XO(e) {
  return arguments.length ? this.each(e == null ? jO : (typeof e == "function" ? YO : GO)(e)) : this.node().innerHTML;
}
function KO() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function ZO() {
  return this.each(KO);
}
function JO() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function QO() {
  return this.each(JO);
}
function eA(e) {
  var t = typeof e == "function" ? e : hv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function tA() {
  return null;
}
function nA(e, t) {
  var n = typeof e == "function" ? e : hv(e), r = t == null ? tA : typeof t == "function" ? t : du(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function oA() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function rA() {
  return this.each(oA);
}
function iA() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function sA() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function aA(e) {
  return this.select(e ? sA : iA);
}
function lA(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function uA(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function cA(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function dA(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function fA(e, t, n) {
  return function() {
    var r = this.__on, o, i = uA(t);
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
function pA(e, t, n) {
  var r = cA(e + ""), o, i = r.length, s;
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
  for (a = t ? fA : dA, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function Ev(e, t, n) {
  var r = wv(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function hA(e, t) {
  return function() {
    return Ev(this, e, t);
  };
}
function vA(e, t) {
  return function() {
    return Ev(this, e, t.apply(this, arguments));
  };
}
function gA(e, t) {
  return this.each((typeof t == "function" ? vA : hA)(e, t));
}
function* mA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var xv = [null];
function yt(e, t) {
  this._groups = e, this._parents = t;
}
function vr() {
  return new yt([[document.documentElement]], xv);
}
function yA() {
  return this;
}
yt.prototype = vr.prototype = {
  constructor: yt,
  select: qM,
  selectAll: YM,
  selectChild: JM,
  selectChildren: nO,
  filter: oO,
  data: uO,
  enter: rO,
  exit: dO,
  join: fO,
  merge: pO,
  selection: yA,
  order: hO,
  sort: vO,
  call: mO,
  nodes: yO,
  node: wO,
  size: bO,
  empty: kO,
  each: _O,
  attr: IO,
  style: AO,
  property: LO,
  classed: zO,
  text: WO,
  html: XO,
  raise: ZO,
  lower: QO,
  append: eA,
  insert: nA,
  remove: rA,
  clone: aA,
  datum: lA,
  on: pA,
  dispatch: gA,
  [Symbol.iterator]: mA
};
function kn(e) {
  return typeof e == "string" ? new yt([[document.querySelector(e)]], [document.documentElement]) : new yt([[e]], xv);
}
function wA(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function gn(e, t) {
  if (e = wA(e), t === void 0 && (t = e.currentTarget), t) {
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
const pl = { capture: !0, passive: !1 };
function hl(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function bA(e) {
  var t = e.document.documentElement, n = kn(e).on("dragstart.drag", hl, pl);
  "onselectstart" in t ? n.on("selectstart.drag", hl, pl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function kA(e, t) {
  var n = e.document.documentElement, r = kn(e).on("dragstart.drag", null);
  t && (r.on("click.drag", hl, pl), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function pu(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Sv(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function gr() {
}
var ir = 0.7, Li = 1 / ir, ro = "\\s*([+-]?\\d+)\\s*", sr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Ht = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", _A = /^#([0-9a-f]{3,8})$/, $A = new RegExp(`^rgb\\(${ro},${ro},${ro}\\)$`), EA = new RegExp(`^rgb\\(${Ht},${Ht},${Ht}\\)$`), xA = new RegExp(`^rgba\\(${ro},${ro},${ro},${sr}\\)$`), SA = new RegExp(`^rgba\\(${Ht},${Ht},${Ht},${sr}\\)$`), CA = new RegExp(`^hsl\\(${sr},${Ht},${Ht}\\)$`), NA = new RegExp(`^hsla\\(${sr},${Ht},${Ht},${sr}\\)$`), Yd = {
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
pu(gr, ar, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Xd,
  // Deprecated! Use color.formatHex.
  formatHex: Xd,
  formatHex8: IA,
  formatHsl: TA,
  formatRgb: Kd,
  toString: Kd
});
function Xd() {
  return this.rgb().formatHex();
}
function IA() {
  return this.rgb().formatHex8();
}
function TA() {
  return Cv(this).formatHsl();
}
function Kd() {
  return this.rgb().formatRgb();
}
function ar(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = _A.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Zd(t) : n === 3 ? new gt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Ur(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Ur(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = $A.exec(e)) ? new gt(t[1], t[2], t[3], 1) : (t = EA.exec(e)) ? new gt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = xA.exec(e)) ? Ur(t[1], t[2], t[3], t[4]) : (t = SA.exec(e)) ? Ur(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = CA.exec(e)) ? ef(t[1], t[2] / 100, t[3] / 100, 1) : (t = NA.exec(e)) ? ef(t[1], t[2] / 100, t[3] / 100, t[4]) : Yd.hasOwnProperty(e) ? Zd(Yd[e]) : e === "transparent" ? new gt(NaN, NaN, NaN, 0) : null;
}
function Zd(e) {
  return new gt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Ur(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new gt(e, t, n, r);
}
function MA(e) {
  return e instanceof gr || (e = ar(e)), e ? (e = e.rgb(), new gt(e.r, e.g, e.b, e.opacity)) : new gt();
}
function vl(e, t, n, r) {
  return arguments.length === 1 ? MA(e) : new gt(e, t, n, r ?? 1);
}
function gt(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
pu(gt, vl, Sv(gr, {
  brighter(e) {
    return e = e == null ? Li : Math.pow(Li, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ir : Math.pow(ir, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new gt(Bn(this.r), Bn(this.g), Bn(this.b), Bi(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Jd,
  // Deprecated! Use color.formatHex.
  formatHex: Jd,
  formatHex8: OA,
  formatRgb: Qd,
  toString: Qd
}));
function Jd() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}`;
}
function OA() {
  return `#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}${Rn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Qd() {
  const e = Bi(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Bn(this.r)}, ${Bn(this.g)}, ${Bn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Bi(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Bn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Rn(e) {
  return e = Bn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function ef(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Ct(e, t, n, r);
}
function Cv(e) {
  if (e instanceof Ct) return new Ct(e.h, e.s, e.l, e.opacity);
  if (e instanceof gr || (e = ar(e)), !e) return new Ct();
  if (e instanceof Ct) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Ct(s, a, l, e.opacity);
}
function AA(e, t, n, r) {
  return arguments.length === 1 ? Cv(e) : new Ct(e, t, n, r ?? 1);
}
function Ct(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
pu(Ct, AA, Sv(gr, {
  brighter(e) {
    return e = e == null ? Li : Math.pow(Li, e), new Ct(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ir : Math.pow(ir, e), new Ct(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new gt(
      Oa(e >= 240 ? e - 240 : e + 120, o, r),
      Oa(e, o, r),
      Oa(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new Ct(tf(this.h), qr(this.s), qr(this.l), Bi(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Bi(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${tf(this.h)}, ${qr(this.s) * 100}%, ${qr(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function tf(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function qr(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Oa(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Nv = (e) => () => e;
function RA(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function DA(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function PA(e) {
  return (e = +e) == 1 ? Iv : function(t, n) {
    return n - t ? DA(t, n, e) : Nv(isNaN(t) ? n : t);
  };
}
function Iv(e, t) {
  var n = t - e;
  return n ? RA(e, n) : Nv(isNaN(e) ? t : e);
}
const nf = (function e(t) {
  var n = PA(t);
  function r(o, i) {
    var s = n((o = vl(o)).r, (i = vl(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = Iv(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function yn(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var gl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Aa = new RegExp(gl.source, "g");
function LA(e) {
  return function() {
    return e;
  };
}
function BA(e) {
  return function(t) {
    return e(t) + "";
  };
}
function VA(e, t) {
  var n = gl.lastIndex = Aa.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = gl.exec(e)) && (o = Aa.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: yn(r, o) })), n = Aa.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? BA(l[0].x) : LA(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var of = 180 / Math.PI, ml = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Tv(e, t, n, r, o, i) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * r) && (n -= e * l, r -= t * l), (a = Math.sqrt(n * n + r * r)) && (n /= a, r /= a, l /= a), e * r < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * of,
    skewX: Math.atan(l) * of,
    scaleX: s,
    scaleY: a
  };
}
var Wr;
function FA(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ml : Tv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function zA(e) {
  return e == null || (Wr || (Wr = document.createElementNS("http://www.w3.org/2000/svg", "g")), Wr.setAttribute("transform", e), !(e = Wr.transform.baseVal.consolidate())) ? ml : (e = e.matrix, Tv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Mv(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, d, p, h, w) {
    if (c !== d || u !== p) {
      var b = h.push("translate(", null, t, null, n);
      w.push({ i: b - 4, x: yn(c, d) }, { i: b - 2, x: yn(u, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(c, u, d, p) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), p.push({ i: d.push(o(d) + "rotate(", null, r) - 2, x: yn(c, u) })) : u && d.push(o(d) + "rotate(" + u + r);
  }
  function a(c, u, d, p) {
    c !== u ? p.push({ i: d.push(o(d) + "skewX(", null, r) - 2, x: yn(c, u) }) : u && d.push(o(d) + "skewX(" + u + r);
  }
  function l(c, u, d, p, h, w) {
    if (c !== d || u !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      w.push({ i: b - 4, x: yn(c, d) }, { i: b - 2, x: yn(u, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(c, u) {
    var d = [], p = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, d, p), s(c.rotate, u.rotate, d, p), a(c.skewX, u.skewX, d, p), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, p), c = u = null, function(h) {
      for (var w = -1, b = p.length, g; ++w < b; ) d[(g = p[w]).i] = g.x(h);
      return d.join("");
    };
  };
}
var HA = Mv(FA, "px, ", "px)", "deg)"), UA = Mv(zA, ", ", ")", ")"), qA = 1e-12;
function rf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function WA(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function jA(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const GA = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], d = s[1], p = s[2], h = u - a, w = d - l, b = h * h + w * w, g, $;
    if (b < qA)
      $ = Math.log(p / c) / t, g = function(V) {
        return [
          a + V * h,
          l + V * w,
          c * Math.exp(t * V * $)
        ];
      };
    else {
      var C = Math.sqrt(b), E = (p * p - c * c + r * b) / (2 * c * n * C), m = (p * p - c * c - r * b) / (2 * p * n * C), S = Math.log(Math.sqrt(E * E + 1) - E), _ = Math.log(Math.sqrt(m * m + 1) - m);
      $ = (_ - S) / t, g = function(V) {
        var I = V * $, A = rf(S), D = c / (n * C) * (A * jA(t * I + S) - WA(S));
        return [
          a + D * h,
          l + D * w,
          c * A / rf(t * I + S)
        ];
      };
    }
    return g.duration = $ * 1e3 * t / Math.SQRT2, g;
  }
  return o.rho = function(i) {
    var s = Math.max(1e-3, +i), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var fo = 0, Ro = 0, Co = 0, Ov = 1e3, Vi, Do, Fi = 0, Un = 0, as = 0, lr = typeof performance == "object" && performance.now ? performance : Date, Av = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function hu() {
  return Un || (Av(YA), Un = lr.now() + as);
}
function YA() {
  Un = 0;
}
function zi() {
  this._call = this._time = this._next = null;
}
zi.prototype = Rv.prototype = {
  constructor: zi,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? hu() : +n) + (t == null ? 0 : +t), !this._next && Do !== this && (Do ? Do._next = this : Vi = this, Do = this), this._call = e, this._time = n, yl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, yl());
  }
};
function Rv(e, t, n) {
  var r = new zi();
  return r.restart(e, t, n), r;
}
function XA() {
  hu(), ++fo;
  for (var e = Vi, t; e; )
    (t = Un - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --fo;
}
function sf() {
  Un = (Fi = lr.now()) + as, fo = Ro = 0;
  try {
    XA();
  } finally {
    fo = 0, ZA(), Un = 0;
  }
}
function KA() {
  var e = lr.now(), t = e - Fi;
  t > Ov && (as -= t, Fi = e);
}
function ZA() {
  for (var e, t = Vi, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Vi = n);
  Do = e, yl(r);
}
function yl(e) {
  if (!fo) {
    Ro && (Ro = clearTimeout(Ro));
    var t = e - Un;
    t > 24 ? (e < 1 / 0 && (Ro = setTimeout(sf, e - lr.now() - as)), Co && (Co = clearInterval(Co))) : (Co || (Fi = lr.now(), Co = setInterval(KA, Ov)), fo = 1, Av(sf));
  }
}
function af(e, t, n) {
  var r = new zi();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var JA = cu("start", "end", "cancel", "interrupt"), QA = [], Dv = 0, lf = 1, wl = 2, si = 3, uf = 4, bl = 5, ai = 6;
function ls(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  eR(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: JA,
    tween: QA,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Dv
  });
}
function vu(e, t) {
  var n = Ot(e, t);
  if (n.state > Dv) throw new Error("too late; already scheduled");
  return n;
}
function jt(e, t) {
  var n = Ot(e, t);
  if (n.state > si) throw new Error("too late; already running");
  return n;
}
function Ot(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function eR(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = Rv(i, 0, n.time);
  function i(c) {
    n.state = lf, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, p, h;
    if (n.state !== lf) return l();
    for (u in r)
      if (h = r[u], h.name === n.name) {
        if (h.state === si) return af(s);
        h.state === uf ? (h.state = ai, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete r[u]) : +u < t && (h.state = ai, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete r[u]);
      }
    if (af(function() {
      n.state === si && (n.state = uf, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = wl, n.on.call("start", e, e.__data__, n.index, n.group), n.state === wl) {
      for (n.state = si, o = new Array(p = n.tween.length), u = 0, d = -1; u < p; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = bl, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, u);
    n.state === bl && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = ai, n.timer.stop(), delete r[t];
    for (var c in r) return;
    delete e.__transition;
  }
}
function li(e, t) {
  var n = e.__transition, r, o, i = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((r = n[s]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > wl && r.state < bl, r.state = ai, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function tR(e) {
  return this.each(function() {
    li(this, e);
  });
}
function nR(e, t) {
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
function oR(e, t, n) {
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
function rR(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = Ot(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? nR : oR)(n, e, t));
}
function gu(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = jt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ot(o, r).value[t];
  };
}
function Pv(e, t) {
  var n;
  return (typeof t == "number" ? yn : t instanceof ar ? nf : (n = ar(t)) ? (t = n, nf) : VA)(e, t);
}
function iR(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function sR(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function aR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function lR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function uR(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function cR(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function dR(e, t) {
  var n = ss(e), r = n === "transform" ? UA : Pv;
  return this.attrTween(e, typeof t == "function" ? (n.local ? cR : uR)(n, r, gu(this, "attr." + e, t)) : t == null ? (n.local ? sR : iR)(n) : (n.local ? lR : aR)(n, r, t));
}
function fR(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function pR(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function hR(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && pR(e, i)), n;
  }
  return o._value = t, o;
}
function vR(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && fR(e, i)), n;
  }
  return o._value = t, o;
}
function gR(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var r = ss(e);
  return this.tween(n, (r.local ? hR : vR)(r, t));
}
function mR(e, t) {
  return function() {
    vu(this, e).delay = +t.apply(this, arguments);
  };
}
function yR(e, t) {
  return t = +t, function() {
    vu(this, e).delay = t;
  };
}
function wR(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? mR : yR)(t, e)) : Ot(this.node(), t).delay;
}
function bR(e, t) {
  return function() {
    jt(this, e).duration = +t.apply(this, arguments);
  };
}
function kR(e, t) {
  return t = +t, function() {
    jt(this, e).duration = t;
  };
}
function _R(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? bR : kR)(t, e)) : Ot(this.node(), t).duration;
}
function $R(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    jt(this, e).ease = t;
  };
}
function ER(e) {
  var t = this._id;
  return arguments.length ? this.each($R(t, e)) : Ot(this.node(), t).ease;
}
function xR(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    jt(this, e).ease = n;
  };
}
function SR(e) {
  if (typeof e != "function") throw new Error();
  return this.each(xR(this._id, e));
}
function CR(e) {
  typeof e != "function" && (e = gv(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new ln(r, this._parents, this._name, this._id);
}
function NR(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), p, h = 0; h < u; ++h)
      (p = l[h] || c[h]) && (d[h] = p);
  for (; a < r; ++a)
    s[a] = t[a];
  return new ln(s, this._parents, this._name, this._id);
}
function IR(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function TR(e, t, n) {
  var r, o, i = IR(t) ? vu : jt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function MR(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(TR(n, e, t));
}
function OR(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function AR() {
  return this.on("end.remove", OR(this._id));
}
function RR(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = du(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, d, p = 0; p < l; ++p)
      (u = a[p]) && (d = e.call(u, u.__data__, p, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[p] = d, ls(c[p], t, n, p, c, Ot(u, n)));
  return new ln(i, this._parents, t, n);
}
function DR(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = vv(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var p = e.call(u, u.__data__, d, l), h, w = Ot(u, n), b = 0, g = p.length; b < g; ++b)
          (h = p[b]) && ls(h, t, n, b, p, w);
        i.push(p), s.push(u);
      }
  return new ln(i, s, t, n);
}
var PR = vr.prototype.constructor;
function LR() {
  return new PR(this._groups, this._parents);
}
function BR(e, t) {
  var n, r, o;
  return function() {
    var i = co(this, e), s = (this.style.removeProperty(e), co(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Lv(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function VR(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = co(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function FR(e, t, n) {
  var r, o, i;
  return function() {
    var s = co(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), co(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function zR(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = jt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Lv(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function HR(e, t, n) {
  var r = (e += "") == "transform" ? HA : Pv;
  return t == null ? this.styleTween(e, BR(e, r)).on("end.style." + e, Lv(e)) : typeof t == "function" ? this.styleTween(e, FR(e, r, gu(this, "style." + e, t))).each(zR(this._id, e)) : this.styleTween(e, VR(e, r, t), n).on("end.style." + e, null);
}
function UR(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function qR(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && UR(e, s, n)), r;
  }
  return i._value = t, i;
}
function WR(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, qR(e, t, n ?? ""));
}
function jR(e) {
  return function() {
    this.textContent = e;
  };
}
function GR(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function YR(e) {
  return this.tween("text", typeof e == "function" ? GR(gu(this, "text", e)) : jR(e == null ? "" : e + ""));
}
function XR(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function KR(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && XR(o)), t;
  }
  return r._value = e, r;
}
function ZR(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, KR(e));
}
function JR() {
  for (var e = this._name, t = this._id, n = Bv(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = Ot(l, t);
        ls(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new ln(r, this._parents, e, n);
}
function QR() {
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
var eD = 0;
function ln(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Bv() {
  return ++eD;
}
var Zt = vr.prototype;
ln.prototype = {
  constructor: ln,
  select: RR,
  selectAll: DR,
  selectChild: Zt.selectChild,
  selectChildren: Zt.selectChildren,
  filter: CR,
  merge: NR,
  selection: LR,
  transition: JR,
  call: Zt.call,
  nodes: Zt.nodes,
  node: Zt.node,
  size: Zt.size,
  empty: Zt.empty,
  each: Zt.each,
  on: MR,
  attr: dR,
  attrTween: gR,
  style: HR,
  styleTween: WR,
  text: YR,
  textTween: ZR,
  remove: AR,
  tween: rR,
  delay: wR,
  duration: _R,
  ease: ER,
  easeVarying: SR,
  end: QR,
  [Symbol.iterator]: Zt[Symbol.iterator]
};
function tD(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var nD = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: tD
};
function oD(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function rD(e) {
  var t, n;
  e instanceof ln ? (t = e._id, e = e._name) : (t = Bv(), (n = nD).time = hu(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && ls(l, e, t, c, s, n || oD(l, t));
  return new ln(r, this._parents, e, t);
}
vr.prototype.interrupt = tR;
vr.prototype.transition = rD;
const jr = (e) => () => e;
function iD(e, {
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
var mu = new tn(1, 0, 0);
tn.prototype;
function Ra(e) {
  e.stopImmediatePropagation();
}
function No(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function sD(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function aD() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function cf() {
  return this.__zoom || mu;
}
function lD(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function uD() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function cD(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function dD() {
  var e = sD, t = aD, n = cD, r = lD, o = uD, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = GA, c = cu("start", "zoom", "end"), u, d, p, h = 500, w = 150, b = 0, g = 10;
  function $(k) {
    k.property("__zoom", cf).on("wheel.zoom", I, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", R).on("touchmove.zoom", M).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  $.transform = function(k, T, x, L) {
    var B = k.selection ? k.selection() : k;
    B.property("__zoom", cf), k !== B ? S(k, T, x, L) : B.interrupt().each(function() {
      _(this, arguments).event(L).start().zoom(null, typeof T == "function" ? T.apply(this, arguments) : T).end();
    });
  }, $.scaleBy = function(k, T, x, L) {
    $.scaleTo(k, function() {
      var B = this.__zoom.k, W = typeof T == "function" ? T.apply(this, arguments) : T;
      return B * W;
    }, x, L);
  }, $.scaleTo = function(k, T, x, L) {
    $.transform(k, function() {
      var B = t.apply(this, arguments), W = this.__zoom, J = x == null ? m(B) : typeof x == "function" ? x.apply(this, arguments) : x, ie = W.invert(J), fe = typeof T == "function" ? T.apply(this, arguments) : T;
      return n(E(C(W, fe), J, ie), B, s);
    }, x, L);
  }, $.translateBy = function(k, T, x, L) {
    $.transform(k, function() {
      return n(this.__zoom.translate(
        typeof T == "function" ? T.apply(this, arguments) : T,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), s);
    }, null, L);
  }, $.translateTo = function(k, T, x, L, B) {
    $.transform(k, function() {
      var W = t.apply(this, arguments), J = this.__zoom, ie = L == null ? m(W) : typeof L == "function" ? L.apply(this, arguments) : L;
      return n(mu.translate(ie[0], ie[1]).scale(J.k).translate(
        typeof T == "function" ? -T.apply(this, arguments) : -T,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), W, s);
    }, L, B);
  };
  function C(k, T) {
    return T = Math.max(i[0], Math.min(i[1], T)), T === k.k ? k : new tn(T, k.x, k.y);
  }
  function E(k, T, x) {
    var L = T[0] - x[0] * k.k, B = T[1] - x[1] * k.k;
    return L === k.x && B === k.y ? k : new tn(k.k, L, B);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function S(k, T, x, L) {
    k.on("start.zoom", function() {
      _(this, arguments).event(L).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(L).end();
    }).tween("zoom", function() {
      var B = this, W = arguments, J = _(B, W).event(L), ie = t.apply(B, W), fe = x == null ? m(ie) : typeof x == "function" ? x.apply(B, W) : x, Z = Math.max(ie[1][0] - ie[0][0], ie[1][1] - ie[0][1]), ee = B.__zoom, te = typeof T == "function" ? T.apply(B, W) : T, Y = l(ee.invert(fe).concat(Z / ee.k), te.invert(fe).concat(Z / te.k));
      return function(G) {
        if (G === 1) G = te;
        else {
          var U = Y(G), le = Z / U[2];
          G = new tn(le, fe[0] - U[0] * le, fe[1] - U[1] * le);
        }
        J.zoom(null, G);
      };
    });
  }
  function _(k, T, x) {
    return !x && k.__zooming || new V(k, T);
  }
  function V(k, T) {
    this.that = k, this.args = T, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, T), this.taps = 0;
  }
  V.prototype = {
    event: function(k) {
      return k && (this.sourceEvent = k), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(k, T) {
      return this.mouse && k !== "mouse" && (this.mouse[1] = T.invert(this.mouse[0])), this.touch0 && k !== "touch" && (this.touch0[1] = T.invert(this.touch0[0])), this.touch1 && k !== "touch" && (this.touch1[1] = T.invert(this.touch1[0])), this.that.__zoom = T, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(k) {
      var T = kn(this.that).datum();
      c.call(
        k,
        this.that,
        new iD(k, {
          sourceEvent: this.sourceEvent,
          target: $,
          transform: this.that.__zoom,
          dispatch: c
        }),
        T
      );
    }
  };
  function I(k, ...T) {
    if (!e.apply(this, arguments)) return;
    var x = _(this, T).event(k), L = this.__zoom, B = Math.max(i[0], Math.min(i[1], L.k * Math.pow(2, r.apply(this, arguments)))), W = gn(k);
    if (x.wheel)
      (x.mouse[0][0] !== W[0] || x.mouse[0][1] !== W[1]) && (x.mouse[1] = L.invert(x.mouse[0] = W)), clearTimeout(x.wheel);
    else {
      if (L.k === B) return;
      x.mouse = [W, L.invert(W)], li(this), x.start();
    }
    No(k), x.wheel = setTimeout(J, w), x.zoom("mouse", n(E(C(L, B), x.mouse[0], x.mouse[1]), x.extent, s));
    function J() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...T) {
    if (p || !e.apply(this, arguments)) return;
    var x = k.currentTarget, L = _(this, T, !0).event(k), B = kn(k.view).on("mousemove.zoom", fe, !0).on("mouseup.zoom", Z, !0), W = gn(k, x), J = k.clientX, ie = k.clientY;
    bA(k.view), Ra(k), L.mouse = [W, this.__zoom.invert(W)], li(this), L.start();
    function fe(ee) {
      if (No(ee), !L.moved) {
        var te = ee.clientX - J, Y = ee.clientY - ie;
        L.moved = te * te + Y * Y > b;
      }
      L.event(ee).zoom("mouse", n(E(L.that.__zoom, L.mouse[0] = gn(ee, x), L.mouse[1]), L.extent, s));
    }
    function Z(ee) {
      B.on("mousemove.zoom mouseup.zoom", null), kA(ee.view, L.moved), No(ee), L.event(ee).end();
    }
  }
  function D(k, ...T) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, L = gn(k.changedTouches ? k.changedTouches[0] : k, this), B = x.invert(L), W = x.k * (k.shiftKey ? 0.5 : 2), J = n(E(C(x, W), L, B), t.apply(this, T), s);
      No(k), a > 0 ? kn(this).transition().duration(a).call(S, J, L, k) : kn(this).call($.transform, J, L, k);
    }
  }
  function R(k, ...T) {
    if (e.apply(this, arguments)) {
      var x = k.touches, L = x.length, B = _(this, T, k.changedTouches.length === L).event(k), W, J, ie, fe;
      for (Ra(k), J = 0; J < L; ++J)
        ie = x[J], fe = gn(ie, this), fe = [fe, this.__zoom.invert(fe), ie.identifier], B.touch0 ? !B.touch1 && B.touch0[2] !== fe[2] && (B.touch1 = fe, B.taps = 0) : (B.touch0 = fe, W = !0, B.taps = 1 + !!u);
      u && (u = clearTimeout(u)), W && (B.taps < 2 && (d = fe[0], u = setTimeout(function() {
        u = null;
      }, h)), li(this), B.start());
    }
  }
  function M(k, ...T) {
    if (this.__zooming) {
      var x = _(this, T).event(k), L = k.changedTouches, B = L.length, W, J, ie, fe;
      for (No(k), W = 0; W < B; ++W)
        J = L[W], ie = gn(J, this), x.touch0 && x.touch0[2] === J.identifier ? x.touch0[0] = ie : x.touch1 && x.touch1[2] === J.identifier && (x.touch1[0] = ie);
      if (J = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ee = x.touch0[1], te = x.touch1[0], Y = x.touch1[1], G = (G = te[0] - Z[0]) * G + (G = te[1] - Z[1]) * G, U = (U = Y[0] - ee[0]) * U + (U = Y[1] - ee[1]) * U;
        J = C(J, Math.sqrt(G / U)), ie = [(Z[0] + te[0]) / 2, (Z[1] + te[1]) / 2], fe = [(ee[0] + Y[0]) / 2, (ee[1] + Y[1]) / 2];
      } else if (x.touch0) ie = x.touch0[0], fe = x.touch0[1];
      else return;
      x.zoom("touch", n(E(J, ie, fe), x.extent, s));
    }
  }
  function H(k, ...T) {
    if (this.__zooming) {
      var x = _(this, T).event(k), L = k.changedTouches, B = L.length, W, J;
      for (Ra(k), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), W = 0; W < B; ++W)
        J = L[W], x.touch0 && x.touch0[2] === J.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === J.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0) x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (J = gn(J, this), Math.hypot(d[0] - J[0], d[1] - J[1]) < g)) {
        var ie = kn(this).on("dblclick.zoom");
        ie && ie.apply(this, arguments);
      }
    }
  }
  return $.wheelDelta = function(k) {
    return arguments.length ? (r = typeof k == "function" ? k : jr(+k), $) : r;
  }, $.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : jr(!!k), $) : e;
  }, $.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : jr(!!k), $) : o;
  }, $.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : jr([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), $) : t;
  }, $.scaleExtent = function(k) {
    return arguments.length ? (i[0] = +k[0], i[1] = +k[1], $) : [i[0], i[1]];
  }, $.translateExtent = function(k) {
    return arguments.length ? (s[0][0] = +k[0][0], s[1][0] = +k[1][0], s[0][1] = +k[0][1], s[1][1] = +k[1][1], $) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, $.constrain = function(k) {
    return arguments.length ? (n = k, $) : n;
  }, $.duration = function(k) {
    return arguments.length ? (a = +k, $) : a;
  }, $.interpolate = function(k) {
    return arguments.length ? (l = k, $) : l;
  }, $.on = function() {
    var k = c.on.apply(c, arguments);
    return k === c ? $ : k;
  }, $.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, $) : Math.sqrt(b);
  }, $.tapDistance = function(k) {
    return arguments.length ? (g = +k, $) : g;
  }, $;
}
const Vv = Symbol("MiniMapSlots"), fD = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], pD = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, hD = /* @__PURE__ */ Se({
  ...pD,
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
    const n = e, r = qt(Vv), o = kl(), i = De(() => o.style ?? {});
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
      f(r)[`node-${n.type}`] ? (y(), ce(bn(f(r)[`node-${n.type}`]), vy(Fo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (y(), N("rect", Fo({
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
      }), null, 16, fD))
    ], 64)) : K("", !0);
  }
}), vD = ["width", "height", "viewBox", "aria-labelledby"], gD = ["id"], mD = ["d", "fill", "stroke", "stroke-width"], yD = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, wD = /* @__PURE__ */ Se({
  ...yD,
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
    const n = xf(), r = kl(), o = 200, i = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: p, d3Zoom: h, getNodesInitialized: w } = He(), b = X();
    on(Vv, n);
    const g = De(() => {
      var B;
      return e.width ?? ((B = r.style) == null ? void 0 : B.width) ?? o;
    }), $ = De(() => {
      var B;
      return e.height ?? ((B = r.style) == null ? void 0 : B.height) ?? i;
    }), C = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", E = j(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), m = j(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), S = j(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), _ = j(() => Wl(w.value.filter((B) => !B.hidden))), V = j(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), I = j(
      () => w.value && w.value.length ? LE(_.value, V.value) : V.value
    ), A = j(() => {
      const B = I.value.width / g.value, W = I.value.height / $.value;
      return Math.max(B, W);
    }), D = j(() => {
      const B = A.value * g.value, W = A.value * $.value, J = e.offsetScale * A.value;
      return {
        offset: J,
        x: I.value.x - (B - I.value.width) / 2 - J,
        y: I.value.y - (W - I.value.height) / 2 - J,
        width: B + J * 2,
        height: W + J * 2
      };
    }), R = j(() => !D.value.x || !D.value.y ? "" : `
    M${D.value.x - D.value.offset},${D.value.y - D.value.offset}
    h${D.value.width + D.value.offset * 2}
    v${D.value.height + D.value.offset * 2}
    h${-D.value.width - D.value.offset * 2}z
    M${V.value.x + e.maskBorderRadius},${V.value.y}
    h${V.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${V.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(V.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(V.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Cf(
      (B) => {
        if (b.value) {
          const W = kn(b.value), J = (Z) => {
            if (Z.sourceEvent.type !== "wheel" || !p.value || !h.value)
              return;
            const ee = Z.sourceEvent.ctrlKey && Qo() ? 10 : 1, te = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Y = l.value.zoom * 2 ** (te * ee);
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
            ], G = mu.translate(te.x, te.y).scale(l.value.zoom), U = h.value.constrain()(G, Y, c.value);
            h.value.transform(p.value, U);
          }, fe = dD().wheelDelta((Z) => Za(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? ie : () => {
          }).on("zoom.wheel", e.zoomable ? J : () => {
          });
          W.call(fe), B(() => {
            W.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function M(B) {
      const [W, J] = gn(B);
      t("click", { event: B, position: { x: W, y: J } });
    }
    function H(B, W) {
      const J = { event: B, node: W, connectedEdges: Mn([W], a.value) };
      d.miniMapNodeClick(J), t("nodeClick", J);
    }
    function k(B, W) {
      const J = { event: B, node: W, connectedEdges: Mn([W], a.value) };
      d.miniMapNodeDoubleClick(J), t("nodeDblclick", J);
    }
    function T(B, W) {
      const J = { event: B, node: W, connectedEdges: Mn([W], a.value) };
      d.miniMapNodeMouseEnter(J), t("nodeMouseenter", J);
    }
    function x(B, W) {
      const J = { event: B, node: W, connectedEdges: Mn([W], a.value) };
      d.miniMapNodeMouseMove(J), t("nodeMousemove", J);
    }
    function L(B, W) {
      const J = { event: B, node: W, connectedEdges: Mn([W], a.value) };
      d.miniMapNodeMouseLeave(J), t("nodeMouseleave", J);
    }
    return (B, W) => (y(), ce(f(ih), {
      position: B.position,
      class: Ee(["vue-flow__minimap", { pannable: B.pannable, zoomable: B.zoomable }])
    }, {
      default: se(() => [
        (y(), N("svg", {
          ref_key: "el",
          ref: b,
          width: g.value,
          height: $.value,
          viewBox: [D.value.x, D.value.y, D.value.width, D.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(s)}`,
          onClick: M
        }, [
          B.ariaLabel ? (y(), N("title", {
            key: 0,
            id: `vue-flow__minimap-${f(s)}`
          }, q(B.ariaLabel), 9, gD)) : K("", !0),
          (y(!0), N(de, null, Te(f(w), (J) => (y(), ce(hD, {
            id: J.id,
            key: J.id,
            f: "",
            position: J.computedPosition,
            dimensions: J.dimensions,
            selected: J.selected,
            dragging: J.dragging,
            style: Ye(J.style),
            class: Ee(S.value(J)),
            color: E.value(J),
            "border-radius": B.nodeBorderRadius,
            "stroke-color": m.value(J),
            "stroke-width": B.nodeStrokeWidth,
            "shape-rendering": f(C),
            type: J.type,
            hidden: J.hidden,
            onClick: (ie) => H(ie, J),
            onDblclick: (ie) => k(ie, J),
            onMouseenter: (ie) => T(ie, J),
            onMousemove: (ie) => x(ie, J),
            onMouseleave: (ie) => L(ie, J)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: R.value,
            fill: B.maskColor,
            stroke: B.maskStrokeColor,
            "stroke-width": B.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, mD)
        ], 8, vD))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), bD = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, kD = { class: "wf-palette-scroll" }, _D = {
  key: 0,
  class: "wf-palette-loading"
}, $D = ["id"], ED = { class: "wf-palette-ico wf-palette-ico--note" }, xD = { class: "wf-palette-ico wf-palette-ico--note" }, SD = { class: "wf-palette-count" }, CD = ["id"], ND = { class: "wf-palette-count" }, ID = { class: "wf-palette-item-body" }, TD = { class: "wf-palette-item-t" }, MD = {
  key: 0,
  class: "wf-palette-item-s"
}, OD = /* @__PURE__ */ Se({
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
    const l = j(() => KT(n.items, o.value, _y));
    function c(E) {
      const m = new Set(i.value);
      m.has(E) ? m.delete(E) : m.add(E), i.value = m;
    }
    function u(E) {
      return `palette-group-${E.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = X(/* @__PURE__ */ new Set());
    function p(E, m) {
      return `${E}::${m}`;
    }
    function h(E, m) {
      return s.value || d.value.has(p(E, m));
    }
    function w(E, m) {
      const S = p(E, m), _ = new Set(d.value);
      _.has(S) ? _.delete(S) : _.add(S), d.value = _;
    }
    function b(E) {
      if (E.items.length < jT)
        return E.items.map((S) => ({ kind: "item", key: S.paletteId, item: S }));
      const m = [];
      for (const S of YT(E.items)) {
        const _ = h(E.cat, S.module);
        if (m.push({ kind: "sub", key: `s:${S.module}`, module: S.module, count: S.items.length, open: _ }), _) for (const V of S.items) m.push({ kind: "item", key: `${S.module}:${V.paletteId}`, item: V });
      }
      return m;
    }
    function g(E, m) {
      E.dataTransfer && (E.dataTransfer.setData("application/wf-item", m.paletteId), E.dataTransfer.effectAllowed = "copy");
    }
    function $(E) {
      E.dataTransfer && (E.dataTransfer.setData("application/wf-item", "note:new"), E.dataTransfer.effectAllowed = "copy");
    }
    function C(E) {
      E.dataTransfer && (E.dataTransfer.setData("application/wf-item", "frame:new"), E.dataTransfer.effectAllowed = "copy");
    }
    return (E, m) => (y(), N("div", bD, [
      F(f(Bf), { class: "wf-palette-search" }, {
        default: se(() => [
          F(f(Vf), null, {
            default: se(() => [
              F(f(re), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          F(f(ut), {
            modelValue: o.value,
            "onUpdate:modelValue": m[0] || (m[0] = (S) => o.value = S),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      v("div", kD, [
        e.loading ? (y(), N("div", _D, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          m[3] || (m[3] = v("span", null, "Loading the catalog…", -1))
        ])) : K("", !0),
        (y(!0), N(de, null, Te(e.loading ? [] : l.value, (S) => (y(), N("div", {
          key: S.cat,
          class: "wf-palette-group"
        }, [
          S.cat === "Notes" ? (y(), N(de, { key: 0 }, [
            F(f(be), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(S.cat),
              "aria-controls": u(S.cat),
              onClick: (_) => c(S.cat)
            }, {
              default: se(() => [
                F(f(re), {
                  icon: a(S.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                m[4] || (m[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(S.cat) ? (y(), N("div", {
              key: 0,
              id: u(S.cat)
            }, [
              F(f(be), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[1] || (m[1] = (_) => r("place-note")),
                onDragstart: $
              }, {
                default: se(() => [
                  v("span", ED, [
                    F(f(re), {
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
              a(S.cat) ? (y(), ce(f(be), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[2] || (m[2] = (_) => r("place-frame")),
                onDragstart: C
              }, {
                default: se(() => [
                  v("span", xD, [
                    F(f(re), {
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
              })) : K("", !0)
            ], 8, $D)) : K("", !0)
          ], 64)) : (y(), N(de, { key: 1 }, [
            F(f(be), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(S.cat),
              "aria-controls": u(S.cat),
              onClick: (_) => c(S.cat)
            }, {
              default: se(() => [
                F(f(re), {
                  icon: a(S.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, q(S.cat), 1),
                v("span", SD, q(S.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(S.cat) ? (y(), N("div", {
              key: 0,
              id: u(S.cat)
            }, [
              (y(!0), N(de, null, Te(b(S), (_) => (y(), N(de, {
                key: _.key
              }, [
                _.kind === "sub" ? (y(), ce(f(be), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": _.open,
                  onClick: (V) => w(S.cat, _.module)
                }, {
                  default: se(() => [
                    F(f(re), {
                      icon: _.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, q(_.module), 1),
                    v("span", ND, q(_.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (y(), ce(f(be), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (V) => r("place", _.item),
                  onDragstart: (V) => g(V, _.item)
                }, {
                  default: se(() => [
                    v("span", {
                      class: Ee(["wf-palette-ico", `wf-palette-ico--${_.item.kind}`])
                    }, [
                      F(f(re), {
                        icon: _.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", ID, [
                      v("span", TD, q(_.item.title), 1),
                      _.item.subtitle ? (y(), N("span", MD, q(_.item.subtitle), 1)) : K("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, CD)) : K("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (y(), ce(f(Xe), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: se(() => [
            ge(" Some catalogs couldn’t load. " + q(e.errors[0]), 1)
          ]),
          _: 1
        })) : K("", !0)
      ])
    ]));
  }
});
function AD(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const RD = {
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
function DD(e, t = []) {
  const n = new Map(t.map((o) => [o.engine_node_id, o]));
  function r(o) {
    const i = /* @__PURE__ */ new Set();
    let s = n.get(o);
    for (; s && !i.has(s.engine_node_id); ) {
      i.add(s.engine_node_id);
      const a = s.title.trim();
      if (a && !qh(a)) return a;
      s = n.get(s.parent_engine_node_id || "");
    }
    return "Step";
  }
  return e.map((o, i) => {
    const s = o.raw && typeof o.raw == "object" && !Array.isArray(o.raw) ? o.raw : {};
    let a = RD[o.type] || "Activity recorded";
    if (o.type === "node.updated") {
      const l = typeof s.status == "string" ? s.status : "", c = Wy(l);
      a = l === "waiting" ? "Waiting" : c === "idle" ? "Updated" : c.charAt(0).toUpperCase() + c.slice(1);
    }
    if (o.type === "flow.failed") {
      const l = Il({ status: "failed", error: typeof s.error == "string" ? s.error : void 0 });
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
const PD = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, LD = { class: "wf-run-section-h" }, BD = {
  key: 0,
  class: "wf-panel-note"
}, VD = {
  key: 2,
  class: "wf-panel-hint"
}, FD = {
  key: 3,
  class: "wf-timeline-list"
}, zD = { class: "wf-timeline-head" }, HD = { class: "wf-timeline-type" }, UD = { class: "wf-timeline-when" }, qD = { class: "wf-timeline-outcome" }, WD = /* @__PURE__ */ Se({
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
        const l = a ? 0 : i.value?.next_offset ?? 0, c = await Qy(t.workflowId, t.runId, 100, l);
        !a && i.value && (c.events = [...i.value.events, ...c.events]), i.value = c;
      } catch (l) {
        o.value = We(l, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        n.value = !1, r.value = !1;
      }
    }
    return Ne(() => [t.workflowId, t.runId], () => {
      s();
    }), Ge(() => {
      s();
    }), (a, l) => (y(), N("section", PD, [
      v("div", LD, [
        F(f(re), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        l[2] || (l[2] = v("span", null, "Timeline", -1))
      ]),
      l[5] || (l[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      n.value ? (y(), N("div", BD, [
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
          ge(q(o.value) + " ", 1),
          F(f(be), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: l[0] || (l[0] = (c) => s())
          })
        ]),
        _: 1
      })) : i.value?.events.length ? (y(), N("ol", FD, [
        (y(!0), N(de, null, Te(f(DD)(i.value.events, e.nodeHeaders), (c) => (y(), N("li", {
          key: c.key,
          class: "wf-timeline-event"
        }, [
          v("div", zD, [
            v("span", HD, q(c.title), 1)
          ]),
          v("span", UD, q(f(rn)(c.occurredAt)), 1),
          v("p", qD, q(c.outcome), 1)
        ]))), 128))
      ])) : (y(), N("p", VD, "No activity was recorded for this run.")),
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
}), jD = { class: "wf-panel wf-panel--run" }, GD = { class: "wf-panel-hdr wf-panel-hdr--run" }, YD = { class: "wf-panel-how" }, XD = { key: 0 }, KD = { class: "wf-run-actions" }, ZD = { class: "wf-run-actions" }, JD = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, QD = { class: "wf-panel-label" }, e3 = {
  key: 0,
  class: "wf-run-status"
}, t3 = {
  key: 0,
  class: "wf-run-timing"
}, n3 = {
  key: 1,
  class: "wf-panel-note"
}, o3 = {
  key: 0,
  class: "wf-run-fail"
}, r3 = { class: "wf-run-fail-h" }, i3 = {
  key: 0,
  class: "wf-run-fail-code"
}, s3 = {
  key: 1,
  class: "wf-run-fail-note"
}, a3 = {
  key: 1,
  class: "wf-pin-bar"
}, l3 = { class: "wf-pin-bar-txt" }, u3 = { key: 0 }, c3 = {
  key: 5,
  class: "wf-run-trace"
}, d3 = { class: "wf-run-section-h" }, f3 = { class: "wf-panel-hint" }, p3 = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, h3 = { key: 0 }, v3 = {
  key: 1,
  class: "wf-run-tool-id"
}, g3 = {
  key: 6,
  class: "wf-panel-hint"
}, df = /* @__PURE__ */ Se({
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
      const k = c(H);
      return a.value[d(H)] || u(k.title) || u(k.name) || "Tool";
    }
    function h(H) {
      return u(c(H).name);
    }
    async function w(H, k) {
      const T = [...new Set(H.flatMap((x) => x.toolCalls.map(d).filter(Boolean)))];
      if (T.length)
        try {
          const { data: x } = await po.get(`/api/v1/agents/tools?ids=${encodeURIComponent(T.join(","))}`);
          if (k !== l) return;
          const L = {}, B = Array.isArray(x?.tools) ? x.tools : [];
          for (const W of B) {
            const J = u(W?.id), ie = u(W?.title);
            J && ie && (L[J] = ie);
          }
          a.value = L;
        } catch {
        }
    }
    async function b() {
      const H = ++l;
      i.value = null, a.value = {}, s.value = "";
      const k = n.node;
      if (k) {
        o.value = !0;
        try {
          const T = await Hf(n.workflowId, n.run.run_id, k.id), x = jy(T, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (H !== l) return;
          i.value = x, w(x.agentActions, H);
        } catch {
          s.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ne(() => [n.run.run_id, n.node?.id, n.nodeStatus], b, { immediate: !0 }), Ge(() => {
      Ui("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const g = j(() => Je(n.node?.title, n.node?.ref) || "Step"), $ = j(() => {
      const H = i.value?.timing.durationMs;
      return H != null ? Tl(H) : "";
    }), C = j(() => {
      const H = i.value?.output;
      return H ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), E = j(() => {
      const H = i.value;
      return !!H && (H.input != null || C.value != null || H.error != null || H.agentActions.length > 0);
    }), m = j(() => {
      const H = n.run.step_data_retention_days, k = Date.parse(n.run.finished_at ?? "");
      return H != null && Number.isFinite(k) && Date.now() - k > H * 864e5;
    }), S = j(() => {
      const H = i.value;
      return H ? H.dataUnavailable || m.value && !E.value : !1;
    }), _ = j(() => C.value != null), V = j(() => Po(n.run.flow_ref?.version ?? 0)), I = X("overview"), A = X(!1), D = X("");
    function R(H) {
      const k = di(H);
      return k === "ok" ? "success" : k === "error" ? "danger" : "info";
    }
    async function M() {
      if (!A.value) {
        A.value = !0, D.value = "";
        try {
          ji(AD(n.run.run_id), await ew(n.workflowId, n.run.run_id));
        } catch {
          D.value = "Couldn’t download the run details. Try again.";
        } finally {
          A.value = !1;
        }
      }
    }
    return (H, k) => (y(), N("aside", jD, [
      F(f(be), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: k[0] || (k[0] = (T) => r("close"))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", GD, [
        F(f(re), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        k[5] || (k[5] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", YD, [
        F(f(kt), {
          class: "wf-run-status-tag",
          severity: R(f(Uo)(e.run)),
          value: f(io)(f(Uo)(e.run))
        }, null, 8, ["severity", "value"]),
        F(f(kt), {
          class: "wf-run-version-tag",
          severity: V.value.kind === "published" ? "secondary" : "warn",
          value: V.value.label,
          title: V.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          ge(" Run " + q(f(fi)(e.run.run_id)) + " · started " + q(f(rn)(e.run.started_at)), 1),
          e.run.finished_at ? (y(), N("span", XD, " · finished " + q(f(rn)(e.run.finished_at)), 1)) : K("", !0),
          k[6] || (k[6] = ge(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", KD, [
        F(f(be), {
          severity: "secondary",
          outlined: "",
          onClick: k[1] || (k[1] = (T) => r("rerun"))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            k[7] || (k[7] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        F(f(be), {
          severity: "secondary",
          outlined: "",
          onClick: k[2] || (k[2] = (T) => r("exit-run"))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            k[8] || (k[8] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", ZD, [
        F(f(be), {
          severity: "secondary",
          outlined: "",
          disabled: A.value,
          loading: A.value,
          onClick: M
        }, {
          default: se(() => [
            A.value ? K("", !0) : (y(), ce(f(re), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            k[9] || (k[9] = v("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      D.value ? (y(), ce(f(Xe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: se(() => [
          ge(q(D.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      F(f(lw), {
        value: I.value,
        "onUpdate:value": k[3] || (k[3] = (T) => I.value = T),
        class: "wf-run-tabs"
      }, {
        default: se(() => [
          F(f(aw), { "aria-label": "Run inspector sections" }, {
            default: se(() => [
              F(f(Vu), { value: "overview" }, {
                default: se(() => [...k[10] || (k[10] = [
                  ge("Overview", -1)
                ])]),
                _: 1
              }),
              F(f(Vu), { value: "timeline" }, {
                default: se(() => [...k[11] || (k[11] = [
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
      I.value === "timeline" ? (y(), ce(WD, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (y(), N(de, { key: 3 }, [
        v("div", QD, q(g.value), 1),
        e.nodeStatus ? (y(), N("p", e3, [
          F(f(kt), {
            class: "wf-run-status-tag",
            severity: R(e.nodeStatus),
            value: f(io)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          $.value ? (y(), N("span", t3, [
            F(f(re), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            ge(q($.value), 1)
          ])) : K("", !0)
        ])) : K("", !0),
        o.value ? (y(), N("div", n3, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          k[12] || (k[12] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (y(), ce(f(Xe), {
          key: 2,
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(q(s.value), 1)
          ]),
          _: 1
        })) : i.value ? (y(), N(de, { key: 3 }, [
          i.value.error ? (y(), N("div", o3, [
            v("div", r3, [
              F(f(re), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, q(i.value.error.message), 1)
            ]),
            i.value.error.code ? (y(), N("span", i3, q(i.value.error.code), 1)) : K("", !0),
            i.value.error.hasDetail ? i.value.error.detail != null ? (y(), ce($o, {
              key: 2,
              value: i.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : K("", !0) : (y(), N("p", s3, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : K("", !0),
          _.value ? (y(), N("div", a3, [
            v("div", l3, [
              v("strong", null, q(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, q(e.pinnedOutput ? "Downstream steps reuse this snapshot while editing." : "Freeze this output to test downstream steps without re-running."), 1)
            ]),
            v("button", {
              type: "button",
              class: Ee(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: k[4] || (k[4] = (T) => r("toggle-pin", e.node.id, C.value))
            }, [
              F(f(re), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, q(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : K("", !0),
          S.value ? (y(), ce(f(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: se(() => [
              k[13] || (k[13] = ge("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (y(), N("span", u3, ". Step data is kept for " + q(e.run.step_data_retention_days) + " days.", 1)) : K("", !0)
            ]),
            _: 1
          })) : K("", !0),
          i.value.input != null ? (y(), ce($o, {
            key: 3,
            value: i.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : K("", !0),
          _.value ? (y(), ce($o, {
            key: 4,
            value: C.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : K("", !0),
          i.value.agentActions.length ? (y(), N("section", c3, [
            v("div", d3, [
              F(f(re), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              k[14] || (k[14] = v("span", null, "Agent trace", -1))
            ]),
            (y(!0), N(de, null, Te(i.value.agentActions, (T, x) => (y(), N("div", {
              key: x,
              class: "wf-run-trace-item"
            }, [
              v("p", f3, q(T.toolCalls.length ? `Called ${T.toolCalls.length} tool${T.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              T.toolCalls.length ? (y(), N(de, { key: 0 }, [
                v("ul", p3, [
                  (y(!0), N(de, null, Te(T.toolCalls, (L, B) => (y(), N("li", { key: B }, [
                    v("strong", null, q(p(L)), 1),
                    h(L) && h(L) !== p(L) ? (y(), N("span", h3, " · " + q(h(L)), 1)) : K("", !0),
                    d(L) ? (y(), N("code", v3, q(d(L)), 1)) : K("", !0)
                  ]))), 128))
                ]),
                F($o, {
                  value: T.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : K("", !0),
              F($o, {
                value: T.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : K("", !0),
          !E.value && !S.value ? (y(), N("p", g3, "This step recorded no input or output in this run.")) : K("", !0)
        ], 64)) : K("", !0)
      ], 64)) : (y(), N("p", JD, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), m3 = {
  key: 0,
  class: "wf-runs-loading"
}, y3 = {
  key: 2,
  class: "wf-sim-note"
}, w3 = {
  key: 3,
  class: "wf-runs-body"
}, b3 = { class: "wf-runs-summary" }, k3 = { class: "wf-runs-count" }, _3 = {
  key: 0,
  class: "wf-runs-tallies"
}, $3 = {
  key: 0,
  class: "wf-runs-tally wf-runs-tally--error"
}, E3 = {
  key: 1,
  class: "wf-runs-tally wf-runs-tally--pending"
}, x3 = { class: "wf-runs-list" }, S3 = { class: "wf-runs-status-cell" }, C3 = { class: "wf-runs-meta" }, N3 = ["title"], I3 = { class: "wf-runs-sub" }, T3 = ["title"], M3 = {
  key: 0,
  class: "wf-runs-dot",
  "aria-hidden": "true"
}, O3 = {
  key: 1,
  class: "wf-runs-origin"
}, A3 = ["title"], R3 = {
  class: "wf-runs-duration",
  title: "Duration"
}, D3 = { class: "wf-runs-ver-cell" }, P3 = /* @__PURE__ */ Se({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => Gy(n.rows).map((l) => ({
      row: l,
      status: Uo(l),
      ver: Po(l.flow_ref?.version ?? 0),
      cause: Il(l),
      origin: Yy(l),
      duration: l.started_at && l.finished_at ? Tl(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
    }))), i = j(() => {
      const l = o.value.length;
      let c = 0, u = 0;
      for (const d of o.value)
        di(d.status) === "error" ? c += 1 : d.status.toLowerCase() === "waiting" && (u += 1);
      return { total: l, failed: c, waiting: u };
    });
    function s(l) {
      const c = di(l);
      return c === "ok" ? "success" : c === "error" ? "danger" : "info";
    }
    function a(l) {
      l || r("close");
    }
    return (l, c) => (y(), ce(f(nn), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: se(() => [
        e.loading ? (y(), N("div", m3, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          c[0] || (c[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (y(), ce(f(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(q(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (y(), N("div", w3, [
          v("div", b3, [
            v("span", k3, q(i.value.total) + " " + q(i.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            i.value.failed || i.value.waiting ? (y(), N("span", _3, [
              i.value.failed ? (y(), N("span", $3, q(i.value.failed) + " failed", 1)) : K("", !0),
              i.value.waiting ? (y(), N("span", E3, q(i.value.waiting) + " waiting", 1)) : K("", !0)
            ])) : K("", !0)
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
          v("div", x3, [
            (y(!0), N(de, null, Te(o.value, ({ row: u, status: d, ver: p, cause: h, origin: w, duration: b }) => (y(), ce(f(be), {
              key: u.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (g) => r("select", u)
            }, {
              default: se(() => [
                v("span", S3, [
                  F(f(kt), {
                    class: "wf-run-status-tag",
                    severity: s(d),
                    value: f(io)(d)
                  }, null, 8, ["severity", "value"])
                ]),
                v("span", C3, [
                  v("span", {
                    class: "wf-runs-time",
                    title: u.started_at || u.finished_at || ""
                  }, "Started " + q(f(rn)(u.started_at || u.finished_at)), 9, N3),
                  v("span", I3, [
                    v("span", {
                      class: "wf-runs-id",
                      title: u.run_id
                    }, q(f(fi)(u.run_id)), 9, T3),
                    w ? (y(), N("span", M3, "·")) : K("", !0),
                    w ? (y(), N("span", O3, q(w), 1)) : K("", !0)
                  ]),
                  h ? (y(), N("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: h
                  }, q(h), 9, A3)) : K("", !0)
                ]),
                v("span", R3, q(b), 1),
                v("span", D3, [
                  F(f(kt), {
                    class: "wf-run-version-tag",
                    severity: p.kind === "published" ? "secondary" : "warn",
                    value: p.label,
                    title: p.title
                  }, null, 8, ["severity", "value", "title"])
                ]),
                F(f(re), {
                  icon: "tabler:chevron-right",
                  class: "wf-runs-go",
                  "aria-hidden": "true"
                })
              ]),
              _: 2
            }, 1032, ["onClick"]))), 128))
          ])
        ])) : (y(), N("p", y3, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function L3(e, t) {
  return t == null ? !1 : e > t;
}
function Da(e, t) {
  return t ?? e.length;
}
function B3(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], r = e?.error_keys ?? [], o = Da(t, e?.input_count), i = Da(n, e?.output_count), s = Da(r, e?.error_count);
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
function Pa(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function V3(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function F3(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", r = typeof e.target_id == "string" ? e.target_id : "";
  return n && r ? `${n} → ${r}` : t;
}
function z3(e) {
  return e.map((t) => ({ id: t.id, name: F3(t.after || t.before, t.id) }));
}
function H3(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", r = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${r}`;
}
function U3(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const q3 = {
  key: 0,
  class: "wf-runs-loading"
}, W3 = {
  key: 0,
  class: "wf-sim-note"
}, j3 = { key: 0 }, G3 = { key: 1 }, Y3 = { class: "wf-vers-list" }, X3 = { class: "wf-vers-meta" }, K3 = { class: "wf-vers-when" }, Z3 = {
  key: 0,
  class: "wf-vers-current"
}, J3 = { class: "wf-vers-who" }, Q3 = {
  key: 0,
  class: "wf-vers-detail"
}, eP = {
  key: 0,
  class: "wf-runs-loading"
}, tP = { class: "wf-vers-detail-h" }, nP = { class: "wf-vers-detail-title" }, oP = {
  key: 0,
  class: "wf-sim-note"
}, rP = {
  key: 1,
  class: "wf-vers-io"
}, iP = { class: "wf-vers-io-row" }, sP = { class: "wf-vers-io-row" }, aP = { class: "wf-vers-io-row" }, lP = { class: "wf-vers-actions" }, uP = {
  key: 0,
  class: "wf-vers-compare"
}, cP = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, dP = { class: "wf-vers-detail-h" }, fP = { class: "wf-vers-detail-title" }, pP = {
  key: 0,
  class: "wf-panel-hint"
}, hP = /* @__PURE__ */ Se({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(!1), i = X(""), s = X([]), a = X(null), l = X(null), c = X(!1), u = X(""), d = X(null), p = X(null), h = X(!1), w = X(""), b = X(!1), g = X(""), $ = Ff();
    async function C() {
      o.value = !0, i.value = "";
      try {
        s.value = await Uf(n.workflowId), s.value.length && E(s.value[0].version);
      } catch (T) {
        i.value = We(T, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function E(T) {
      a.value = T, l.value = null, u.value = "", p.value = null, w.value = "", c.value = !0;
      try {
        const x = await qf(n.workflowId, T);
        if (a.value !== T) return;
        l.value = x;
      } catch (x) {
        u.value = We(x, "Couldn’t load this version.");
      } finally {
        a.value === T && (c.value = !1);
      }
    }
    Ge(C), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, C();
    });
    const m = j(() => s.value[0] ?? null), S = j(() => L3(n.definitionEditSeq, m.value?.def_seq)), _ = j(() => l.value ? B3(l.value.interface) : null), V = j(() => {
      const T = s.value.findIndex((x) => x.version === a.value);
      return T >= 0 ? s.value[T + 1]?.version ?? null : null;
    }), I = j(() => d.value || V.value), A = j(() => s.value.filter((T) => T.version !== a.value)), D = j(() => [
      { label: "previous version", value: null },
      ...A.value.map((T) => ({ label: `v${T.version}`, value: T.version }))
    ]);
    async function R() {
      if (!(a.value == null || I.value == null || h.value)) {
        h.value = !0, w.value = "", p.value = null;
        try {
          const T = Math.min(a.value, I.value), x = Math.max(a.value, I.value);
          p.value = await ow(n.workflowId, T, x);
        } catch (T) {
          w.value = We(T, "Couldn’t load this version diff.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function M() {
      if (!(a.value == null || b.value)) {
        b.value = !0, g.value = "";
        try {
          r("restore", await rw(n.workflowId, a.value));
        } catch (T) {
          g.value = We(T, "Couldn’t restore this version as a new draft.");
        } finally {
          b.value = !1;
        }
      }
    }
    function H() {
      if (a.value == null || b.value) return;
      const T = {
        group: "version-restore",
        header: "Restore as new draft",
        message: V3(a.value),
        rejectLabel: "Cancel",
        acceptLabel: "Create new draft",
        accept: () => {
          M();
        }
      };
      $.require(T);
    }
    function k(T) {
      T || r("close");
    }
    return (T, x) => (y(), N(de, null, [
      F(f(Wf), { group: "version-restore" }),
      F(f(nn), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": k
      }, {
        default: se(() => [
          o.value ? (y(), N("div", q3, [
            F(f(It), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            x[1] || (x[1] = v("span", null, "Loading versions…", -1))
          ])) : i.value ? (y(), ce(f(Xe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: se(() => [
              ge(q(i.value), 1)
            ]),
            _: 1
          })) : (y(), N(de, { key: 2 }, [
            s.value.length ? (y(), N(de, { key: 1 }, [
              v("p", {
                class: Ee(["wf-vers-draft", S.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                F(f(re), {
                  icon: S.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                S.value ? (y(), N("span", j3, "Draft has unpublished edits since v" + q(m.value?.version) + ".", 1)) : (y(), N("span", G3, "Draft matches v" + q(m.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", Y3, [
                (y(!0), N(de, null, Te(s.value, (L, B) => (y(), ce(f(be), {
                  key: L.version,
                  class: Ee(["wf-vers-row", L.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (W) => E(L.version)
                }, {
                  default: se(() => [
                    F(f(kt), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${L.version}`
                    }, null, 8, ["value"]),
                    v("span", X3, [
                      v("span", K3, [
                        ge(q(f(rn)(L.created_at)), 1),
                        B === 0 ? (y(), N("span", Z3, "Current")) : K("", !0)
                      ]),
                      v("span", J3, q(L.created_by || "Unknown"), 1)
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
              a.value != null ? (y(), N("section", Q3, [
                c.value ? (y(), N("div", eP, [
                  F(f(It), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + q(a.value) + "…", 1)
                ])) : u.value ? (y(), ce(f(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: se(() => [
                    ge(q(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && _.value ? (y(), N(de, { key: 2 }, [
                  v("div", tP, [
                    v("span", nP, "v" + q(l.value.version) + " inputs and results", 1),
                    x[2] || (x[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  _.value.empty ? (y(), N("p", oP, "This version does not define expected input, a result, or error details.")) : (y(), N("dl", rP, [
                    v("div", iP, [
                      x[3] || (x[3] = v("dt", null, "In", -1)),
                      v("dd", null, q(f(Pa)(_.value.input, _.value.inputCount)), 1)
                    ]),
                    v("div", sP, [
                      x[4] || (x[4] = v("dt", null, "Out", -1)),
                      v("dd", null, q(f(Pa)(_.value.output, _.value.outputCount)), 1)
                    ]),
                    v("div", aP, [
                      x[5] || (x[5] = v("dt", null, "Error", -1)),
                      v("dd", null, q(f(Pa)(_.value.error, _.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", lP, [
                    A.value.length ? (y(), N("label", uP, [
                      x[6] || (x[6] = ge("Compare with ", -1)),
                      F(f(Lt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": x[0] || (x[0] = (L) => d.value = L),
                        options: D.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : K("", !0),
                    F(f(be), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !I.value || h.value,
                      loading: h.value,
                      onClick: R
                    }, {
                      default: se(() => [
                        h.value ? K("", !0) : (y(), ce(f(re), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        x[7] || (x[7] = v("span", null, "Compare", -1))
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
                        x[8] || (x[8] = v("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  g.value ? (y(), ce(f(Xe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: se(() => [
                      ge(q(g.value), 1)
                    ]),
                    _: 1
                  })) : K("", !0),
                  p.value ? (y(), N("section", cP, [
                    v("div", dP, [
                      v("span", fP, "Changes from v" + q(p.value.from_version) + " to v" + q(p.value.to_version), 1),
                      x[9] || (x[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(U3)(p.value) ? (y(), N(de, { key: 1 }, [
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
                            x[10] || (x[10] = v("strong", null, "Expected input or result changed", -1)),
                            (y(!0), N(de, null, Te(p.value.interface.changes, (L, B) => (y(), N("span", { key: B }, q(f(H3)(L)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : K("", !0),
                      (y(!0), N(de, null, Te([{ label: "Steps added", rows: p.value.graph.nodes.added }, { label: "Steps removed", rows: p.value.graph.nodes.removed }, { label: "Steps changed", rows: p.value.graph.nodes.changed }, { label: "Connections added", rows: p.value.graph.edges.added }, { label: "Connections removed", rows: p.value.graph.edges.removed }, { label: "Connections changed", rows: p.value.graph.edges.changed }], (L) => wn((y(), N("div", {
                        key: L.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, q(L.label), 1),
                        (y(!0), N(de, null, Te(f(z3)(L.rows), (B) => (y(), N("span", {
                          key: B.id
                        }, q(B.name), 1))), 128))
                      ])), [
                        [Io, L.rows.length]
                      ])), 128))
                    ], 64)) : (y(), N("p", pP, "No input, result, step, or connection changes were recorded."))
                  ])) : K("", !0)
                ], 64)) : K("", !0)
              ])) : K("", !0)
            ], 64)) : (y(), N("p", W3, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), vP = {
  "aria-label": "Run published Workflow",
  class: "wf-published-run"
}, gP = {
  key: 0,
  role: "alert"
}, mP = {
  key: 1,
  role: "status"
}, yP = {
  key: 0,
  role: "alert"
}, wP = /* @__PURE__ */ Se({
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
        const h = await qf(n.workflowId, n.publishedVersion);
        if (p !== c) return;
        if (h.version !== n.publishedVersion) throw new Error("Published version does not match the request");
        o.value = h.input_schema, a.value = !0;
      } catch (h) {
        p === c && (l.value = uw(h, "Could not read the published Workflow"));
      }
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), ot(() => {
      c += 1;
    }), (p, h) => (y(), N("section", vP, [
      v("header", null, [
        h[3] || (h[3] = v("h2", null, "Run published Workflow", -1)),
        v("button", {
          type: "button",
          class: "p-button p-button-secondary",
          onClick: h[0] || (h[0] = (w) => r("close"))
        }, "Close published run")
      ]),
      v("p", null, "Run published version " + q(e.publishedVersion) + " with the selected account. Follow its progress in Past runs.", 1),
      l.value ? (y(), N("p", gP, q(l.value), 1)) : a.value ? (y(), N(de, { key: 2 }, [
        F(Ol, {
          mode: "value",
          schema: o.value,
          "model-value": i.value,
          "reset-key": f(c),
          rows: 5,
          "onUpdate:modelValue": h[1] || (h[1] = (w) => i.value = w),
          onValid: h[2] || (h[2] = (w) => s.value = w)
        }, null, 8, ["schema", "model-value", "reset-key"]),
        s.value ? K("", !0) : (y(), N("p", yP, "Fix the input before queuing a run.")),
        s.value ? (y(), ce(Zr, {
          key: 1,
          tag: "wc-manual-task-launcher",
          attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
        }, null, 8, ["attrs"])) : K("", !0)
      ], 64)) : (y(), N("p", mP, "Loading published input…"))
    ]));
  }
}), bP = { class: "wf-trigger-description" }, kP = { class: "wf-trigger-body" }, _P = {
  key: 2,
  class: "wf-trigger-loading"
}, $P = /* @__PURE__ */ Se({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => IT(n.workflowId, n.publishedVersion)), i = X(!1), s = X("");
    Ge(async () => {
      try {
        await Ui(o.value.tag, { timeoutMs: 8e3 }), i.value = !0;
      } catch {
        s.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function a(l) {
      l || r("close");
    }
    return (l, c) => (y(), ce(f(nn), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(CT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: se(() => [
        v("p", bP, q(f(NT)), 1),
        v("div", kP, [
          i.value ? (y(), ce(bn(o.value.tag), Fo({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => r("close"))
          }), null, 16)) : s.value ? (y(), ce(f(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: se(() => [
              ge(q(s.value), 1)
            ]),
            _: 1
          })) : (y(), N("div", _P, [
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
}), EP = {
  key: 0,
  class: "wf-callpick-selected"
}, xP = { class: "wf-callpick-selected-top" }, SP = { class: "wf-callpick-badges" }, CP = { class: "wf-callpick-io" }, NP = { class: "wf-callpick-ico" }, IP = { class: "wf-callpick-main" }, TP = { class: "wf-callpick-title" }, MP = { class: "wf-callpick-meta" }, OP = { key: 0 }, AP = { key: 1 }, RP = { class: "wf-callpick-schema" }, DP = ["title"], PP = /* @__PURE__ */ Se({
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
        const g = await Sl({ filter: "published" });
        s.value = g.map(($) => Dy($, {}, [], n.workflowId)).filter(($) => $.callable && !!$.published_version);
      } catch (g) {
        i.value = g instanceof Error ? g.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    Ge(a), Ne(() => n.workflowId, a);
    function l(g, $) {
      return g.title.toLowerCase().includes($) || g.trigger_label.toLowerCase().includes($) || g.id.toLowerCase().includes($);
    }
    const c = j(() => s.value.find((g) => g.id === n.selectedId) || null);
    function u(g) {
      return su(n.upstreamSchema, g.input_schema);
    }
    function d(g) {
      const $ = u(g).status;
      return $ === "error" ? "tabler:alert-triangle" : $ === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function p(g) {
      const $ = u(g);
      return $.status === "error" ? $.message || "Needs mapping" : $.status === "ok" ? "Input matches" : "Input unknown";
    }
    function h(g) {
      return [g.id === n.selectedId && "is-selected", g.is_current && "is-current"];
    }
    function w(g) {
      return g.is_current;
    }
    function b(g) {
      return g.id === n.selectedId;
    }
    return (g, $) => (y(), ce(Ry, {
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
        c.value ? (y(), N("div", EP, [
          v("div", xP, [
            F(f(re), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, q(c.value.title), 1)
          ]),
          v("div", SP, [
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
          v("div", CP, [
            v("span", null, [
              $[1] || ($[1] = v("strong", null, "In", -1)),
              ge(q(c.value.input_summary), 1)
            ]),
            v("span", null, [
              $[2] || ($[2] = v("strong", null, "Child out", -1)),
              ge(q(c.value.output_summary), 1)
            ]),
            $[3] || ($[3] = v("span", null, [
              v("strong", null, "Step out"),
              ge("Run details")
            ], -1))
          ])
        ])) : K("", !0)
      ]),
      row: se(({ item: C }) => [
        v("span", NP, [
          F(f(re), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", IP, [
          v("span", TP, q(C.title), 1),
          v("span", MP, [
            C.is_current ? (y(), N("span", OP, "Current")) : K("", !0),
            v("span", null, "v" + q(C.published_version), 1),
            C.has_draft_changes ? (y(), N("span", AP, "Draft")) : K("", !0)
          ]),
          v("span", RP, [
            v("span", null, [
              $[4] || ($[4] = v("strong", null, "In", -1)),
              ge(q(C.input_summary), 1)
            ]),
            v("span", null, [
              $[5] || ($[5] = v("strong", null, "Out", -1)),
              ge(q(C.output_summary), 1)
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
        ], 10, DP)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), LP = {
  class: "wf-retries",
  "aria-label": "Retries"
}, BP = { class: "wf-retry-heading" }, VP = { class: "wf-panel-hint" }, FP = { class: "wf-retry-field" }, zP = { class: "wf-panel-hint" }, HP = ["for"], UP = { class: "wf-panel-hint" }, qP = { class: "wf-retry-field" }, WP = { class: "wf-panel-hint" }, jP = { class: "wf-retry-field" }, GP = { class: "wf-panel-hint" }, YP = { class: "wf-retry-heading" }, XP = ["for"], KP = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, ZP = { class: "wf-panel-hint" }, JP = /* @__PURE__ */ Se({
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
      const g = { ...o.value, [w]: b };
      b === void 0 && delete g[w], r("update-node", { retry_policy: g });
    }
    function p(w) {
      return typeof w == "number" ? `${w}ms` : String(w ?? "");
    }
    function h(w) {
      return w.target.value.trim();
    }
    return (w, b) => (y(), N("section", LP, [
      v("div", BP, [
        b[5] || (b[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (y(), ce(f(be), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: b[1] || (b[1] = (g) => r("update-node", { retry_policy: !1 }))
        })) : (y(), ce(f(be), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: b[0] || (b[0] = (g) => r("update-node", { retry_policy: { ...i.value } }))
        }))
      ]),
      v("p", VP, q(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (y(), N(de, { key: 0 }, [
        v("div", FP, [
          b[6] || (b[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          F(f(qo), {
            "input-id": "wf-retry-attempts",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.maximum_attempts ?? 3,
            "aria-label": "Maximum attempts",
            "use-grouping": !1,
            min: 0,
            max: Number.MAX_SAFE_INTEGER,
            "max-fraction-digits": 0,
            "onUpdate:modelValue": b[2] || (b[2] = (g) => d("maximum_attempts", g ?? void 0))
          }, null, 8, ["model-value", "max"]),
          v("p", zP, "Block default: " + q(i.value ? i.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (y(), N(de, null, Te(c, (g) => v("div", {
          key: g.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, q(g.label), 9, HP),
          F(f(ut), {
            id: `wf-retry-${g.field}`,
            class: "wf-input",
            "model-value": p(o.value[g.field]),
            "aria-label": g.label,
            placeholder: g.default,
            onChange: ($) => d(g.field, h($) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", UP, "Block default: " + q(p(i.value?.[g.field]) || (i.value ? g.default : "no policy")), 1)
        ])), 64)),
        v("div", qP, [
          b[7] || (b[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          F(f(qo), {
            "input-id": "wf-retry-backoff",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.backoff_coefficient ?? 2,
            "aria-label": "Backoff coefficient",
            min: 1,
            "max-fraction-digits": 6,
            "use-grouping": !1,
            "onUpdate:modelValue": b[3] || (b[3] = (g) => d("backoff_coefficient", g ?? void 0))
          }, null, 8, ["model-value"]),
          v("p", WP, "Block default: " + q(i.value ? i.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", jP, [
          b[8] || (b[8] = v("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          F(f(pi), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": b[4] || (b[4] = (g) => d("non_retryable_error_types", g ?? []))
          }, null, 8, ["model-value"]),
          v("p", GP, "Block default: " + q(i.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : K("", !0),
      (y(), N(de, null, Te(u, (g) => v("div", {
        key: g.field,
        class: "wf-retry-field"
      }, [
        v("div", YP, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, q(g.label), 9, XP),
          e.node[g.field] !== void 0 && e.node[g.field] !== !1 ? (y(), ce(f(be), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${g.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: ($) => r("update-node", { [g.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : K("", !0)
        ]),
        F(f(ut), {
          id: `wf-retry-${g.field}`,
          class: "wf-input",
          "model-value": p(e.node[g.field] || e.execution[g.field]),
          "aria-label": g.label,
          "aria-required": g.field === "schedule_to_close_timeout" && s.value,
          invalid: g.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: ($) => r("update-node", { [g.field]: h($) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        g.field === "schedule_to_close_timeout" && a.value ? (y(), N("p", KP, "A zero attempt limit requires a positive total window.")) : K("", !0),
        v("p", ZP, "Block default: " + q(p(e.execution[g.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), QP = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", e4 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", t4 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", n4 = "How many items run at the same time. Default 8.", o4 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", r4 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", i4 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function s4(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function a4(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function l4(e) {
  return "config" in e;
}
const Gr = "The assistant couldn’t draft these settings.";
async function u4(e) {
  let t;
  try {
    t = (await po.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (r) {
    const o = r?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Jn(o, Gr) } : Lf(r) === 404 ? { error: Fu, unavailable: !0 } : o ? { error: Jn(o, Gr) } : { error: r instanceof Error && r.message ? r.message : Gr };
  }
  if (!t || typeof t != "object") return { error: Fu, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Jn(n, Gr) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const c4 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, d4 = ["for"], f4 = { class: "wf-config-assist__compose" }, p4 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, h4 = { class: "wf-config-assist__preview-head" }, v4 = {
  key: 0,
  class: "wf-config-assist__notes"
}, g4 = { class: "wf-config-assist__changes" }, m4 = {
  key: 0,
  class: "wf-config-assist__before"
}, y4 = { class: "wf-config-assist__after" }, w4 = { class: "wf-config-assist__actions" }, La = "This step changed while the draft was being prepared. Review the current settings and draft again.", Fv = /* @__PURE__ */ Se({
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
    function w(T) {
      const x = /* @__PURE__ */ new WeakSet();
      function L(B, W) {
        if (W > 20) return "[max-depth]";
        if (!B || typeof B != "object") return B;
        if (x.has(B)) return "[cycle]";
        if (x.add(B), Array.isArray(B)) {
          const ie = B.map((fe) => L(fe, W + 1));
          return x.delete(B), ie;
        }
        const J = {};
        for (const ie of Object.keys(B).sort())
          J[ie] = L(B[ie], W + 1);
        return x.delete(B), J;
      }
      try {
        return JSON.stringify(L(T, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const b = j(() => w([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), g = j(() => c.value || n.configSchema || {}), $ = j(() => w(n.currentConfig)), C = j(() => w([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function E() {
      const T = i.value || l.value !== null;
      p += 1, h = "", o.value = "", i.value = !1, s.value = T ? La : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(b, E, { flush: "sync" }), Ne($, (T) => {
      if (h && T === h) {
        h = "";
        return;
      }
      const x = i.value || l.value !== null;
      p += 1, i.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, x && (s.value = La);
    }, { flush: "sync" }), ot(() => {
      p += 1;
    });
    function m(T, x) {
      return w(T) === w(x);
    }
    function S(T) {
      const x = g.value.properties;
      if (x && typeof x == "object" && !Array.isArray(x)) {
        const L = x[T];
        if (L && typeof L == "object" && !Array.isArray(L)) {
          const B = L.title;
          if (typeof B == "string" && B.trim()) return B.trim();
        }
      }
      return T.replace(/_/g, " ").replace(/^./, (L) => L.toUpperCase());
    }
    function _(T) {
      if (T === void 0) return "Not set";
      if (typeof T == "string") return T || "Empty";
      if (Array.isArray(T)) return `${T.length} item${T.length === 1 ? "" : "s"}`;
      if (T && typeof T == "object") {
        const x = T, L = x.properties && typeof x.properties == "object" && !Array.isArray(x.properties) ? Object.keys(x.properties) : [];
        if (x.type === "object" || L.length) {
          const B = Array.isArray(x.required) ? x.required.length : 0;
          return `${L.length} field${L.length === 1 ? "" : "s"}${B ? ` · ${B} required` : ""}`;
        }
        try {
          return JSON.stringify(x, null, 2);
        } catch {
          return "Settings";
        }
      }
      try {
        return JSON.stringify(T);
      } catch {
        return String(T);
      }
    }
    const V = j(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((T) => ({
      key: T,
      label: S(T),
      before: n.currentConfig[T],
      after: l.value?.[T],
      changed: !m(n.currentConfig[T], l.value?.[T])
    })));
    function I(T, x = 0) {
      if (!T || typeof T != "object" || Array.isArray(T) || x > 12) return x > 12;
      const L = T;
      if (L.picker != null || L.class != null) return !0;
      const B = L.properties;
      return B && typeof B == "object" && !Array.isArray(B) && Object.values(B).some((W) => I(W, x + 1)) || I(L.items, x + 1) ? !0 : I(L.additionalProperties, x + 1);
    }
    function A(T, x, L) {
      const B = L && typeof L == "object" && !Array.isArray(L) ? L : {};
      if (!(B.type === "object" || !!B.properties && typeof B.properties == "object" && !Array.isArray(B.properties)) || !T || typeof T != "object" || Array.isArray(T) || !x || typeof x != "object" || Array.isArray(x)) return x;
      const J = B.properties && typeof B.properties == "object" && !Array.isArray(B.properties) ? B.properties : {}, ie = { ...T };
      for (const [fe, Z] of Object.entries(x)) {
        const ee = J[fe] ?? (B.additionalProperties && typeof B.additionalProperties == "object" ? B.additionalProperties : void 0);
        ie[fe] = A(ie[fe], Z, ee);
      }
      return ie;
    }
    function D(T) {
      const x = g.value.properties, L = x && typeof x == "object" && !Array.isArray(x) ? x : {};
      if (!Object.keys(L).length) return { ...n.currentConfig, ...T };
      const B = {};
      for (const [W, J] of Object.entries(T)) {
        const ie = L[W], fe = ie && typeof ie == "object" && !Array.isArray(ie) ? ie : {};
        I(fe) || (B[W] = J);
      }
      return A(n.currentConfig, B, g.value);
    }
    async function R() {
      const T = o.value.trim();
      if (!T || i.value) return;
      i.value = !0;
      const x = ++p, L = C.value;
      s.value = "", d.value = !1;
      const B = await u4({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: T,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (x === p) {
        if (L !== C.value) {
          i.value = !1, l.value = null, a.value = "", s.value = La;
          return;
        }
        if (i.value = !1, !l4(B)) {
          s.value = B.error, l.value = null, a.value = "";
          return;
        }
        B.configSchema && (c.value = B.configSchema), l.value = D(B.config), a.value = B.notes || "";
      }
    }
    function M() {
      l.value = null, a.value = "", s.value = "";
    }
    function H() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const T = { ...l.value };
      h = w(T), r("accept", T), l.value = null, a.value = "", d.value = !0;
    }
    function k() {
      if (!u.value) return;
      const T = { ...u.value };
      h = w(T), r("undo", T), u.value = null, d.value = !1;
    }
    return (T, x) => (y(), N("section", c4, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, d4),
      v("div", f4, [
        F(f(Ml), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": x[0] || (x[0] = (L) => o.value = L),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            Qe(Ae(R, ["meta", "prevent"]), ["enter"]),
            Qe(Ae(R, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        F(f(be), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || i.value,
          loading: i.value,
          onClick: R
        }, {
          default: se(() => [
            i.value ? K("", !0) : (y(), ce(f(re), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            v("span", null, q(i.value ? "Drafting…" : "Draft with AI"), 1)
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
          ge(q(s.value), 1)
        ]),
        _: 1
      })) : K("", !0),
      l.value ? (y(), N("div", p4, [
        v("div", h4, [
          x[1] || (x[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, q(V.value.filter((L) => L.changed).length) + " changed", 1)
        ]),
        a.value ? (y(), N("p", v4, q(a.value), 1)) : K("", !0),
        v("dl", g4, [
          (y(!0), N(de, null, Te(V.value, (L) => (y(), N("div", {
            key: L.key,
            class: Ee({ "is-unchanged": !L.changed })
          }, [
            v("dt", null, q(L.label), 1),
            v("dd", null, [
              L.changed ? (y(), N("span", m4, q(_(L.before)), 1)) : K("", !0),
              v("span", y4, q(_(L.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", w4, [
          F(f(be), {
            class: "wf-config-assist__accept",
            onClick: H
          }, {
            default: se(() => [...x[2] || (x[2] = [
              ge("Accept", -1)
            ])]),
            _: 1
          }),
          F(f(be), {
            severity: "secondary",
            text: "",
            onClick: M
          }, {
            default: se(() => [...x[3] || (x[3] = [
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
          x[5] || (x[5] = v("span", null, "Draft applied. You can edit every field below.", -1)),
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: k
          }, {
            default: se(() => [...x[4] || (x[4] = [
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
function Yr(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function b4(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function zv(e, t = !1) {
  const n = [];
  function r(o, i = "", s = 0) {
    if (s > 10) return;
    const a = Yr(o), l = Yr(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Yr(u), p = i ? `${i}.${c}` : c, h = b4(d), w = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: p, label: w, type: h }) : h === "unknown" && Object.keys(Yr(d.properties)).length ? r(d, p, s + 1) : t || n.push({ path: p, label: w, type: h });
    }
  }
  return r(e), n;
}
function ff(e) {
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
function k4(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function _4(e, t, n = "output") {
  const r = e.field.trim();
  if (!r) return "";
  const o = `${n}.${r}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const i = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!i) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : k4(s);
  return `${o} ${i} ${a}`;
}
function $4(e, t = "output") {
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
const E4 = ["aria-label"], x4 = {
  key: 0,
  class: "wf-predicate-row"
}, S4 = { key: 0 }, C4 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, N4 = { class: "wf-predicate-advanced" }, pf = /* @__PURE__ */ Se({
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
    const n = e, r = t, o = j(() => zv(n.schema)), i = X({ field: "", operator: "eq", value: "" }), s = X(!0), a = X("");
    let l = !1;
    const c = j(() => o.value.find((m) => m.path === i.value.field)), u = j(() => ff(c.value?.type || "unknown")), d = j(() => i.value.operator !== "truthy" && i.value.operator !== "falsy"), p = j(() => c.value?.type === "number" ? "number" : "text"), h = j(() => {
      const m = Number(i.value.value);
      return i.value.value.trim() !== "" && Number.isFinite(m) ? m : null;
    });
    function w(m) {
      a.value = m || "";
      const S = $4(m || "", n.root);
      S && o.value.some((_) => _.path === S.field) ? (i.value = S, s.value = !0) : (i.value = { field: "", operator: "eq", value: "" }, s.value = !m);
    }
    Ne(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      w(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function b(m) {
      l = !0, a.value = m, r("update:modelValue", m);
    }
    function g() {
      const m = _4(i.value, c.value?.type || "unknown", n.root);
      b(m);
    }
    function $(m) {
      i.value.value = m == null ? "" : String(m), g();
    }
    function C(m) {
      i.value.field = m || "";
      const S = ff(c.value?.type || "unknown").map((_) => _.value);
      S.includes(i.value.operator) || (i.value.operator = S[0] || "eq"), i.value.value = "", g();
    }
    function E(m) {
      m && (i.value.operator = m, g());
    }
    return (m, S) => (y(), N("section", {
      class: Ee(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (y(), N("div", x4, [
        v("label", null, [
          S[4] || (S[4] = v("span", null, "Field", -1)),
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
          S[5] || (S[5] = v("span", null, "Check", -1)),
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
        d.value ? (y(), N("label", S4, [
          S[6] || (S[6] = v("span", null, "Value", -1)),
          p.value === "number" ? (y(), ce(f(qo), {
            key: 0,
            "model-value": h.value,
            disabled: !i.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "disabled"])) : (y(), ce(f(ut), {
            key: 1,
            modelValue: i.value.value,
            "onUpdate:modelValue": S[0] || (S[0] = (_) => i.value.value = _),
            disabled: !i.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: g
          }, null, 8, ["modelValue", "disabled"]))
        ])) : K("", !0)
      ])) : (y(), N("p", C4, "Connect a step with declared output fields to build this visually.")),
      F(f(cw), {
        collapsed: s.value,
        "onUpdate:collapsed": S[3] || (S[3] = (_) => s.value = _),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: se(() => [
          v("div", N4, [
            F(f(ut), {
              modelValue: a.value,
              "onUpdate:modelValue": S[1] || (S[1] = (_) => a.value = _),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: S[2] || (S[2] = (_) => b(a.value.trim()))
            }, null, 8, ["modelValue"]),
            S[7] || (S[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, E4));
  }
}), I4 = { class: "wf-panel-hint" }, T4 = { class: "wf-panel-hint" }, M4 = { class: "wf-panel-hint" }, O4 = { class: "wf-panel-hint" }, A4 = { class: "wf-panel-hint" }, R4 = { class: "wf-panel-hint" }, D4 = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, P4 = /* @__PURE__ */ Se({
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
      n.node?.kind === "branch" && (i.value = s4(o.value));
    }, { immediate: !0 });
    function s() {
      r("update-node", { config: a4(o.value, i.value) });
    }
    function a(T) {
      i.value = T, s();
    }
    function l(T) {
      a(typeof T.predicate == "string" ? T.predicate : "");
    }
    const c = X(""), u = X(0);
    Ne(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const T = Number(o.value.max_iterations);
      u.value = Number.isFinite(T) && T > 0 ? T : 0;
    }, { immediate: !0 });
    function d() {
      const T = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? T.max_iterations = Math.round(u.value) : delete T.max_iterations, r("update-node", { config: T });
    }
    function p(T) {
      const x = Number(T);
      u.value = Number.isFinite(x) ? x : 0, d();
    }
    function h(T) {
      c.value = T, d();
    }
    const w = X(""), b = X(8), g = X(!1), $ = j(() => zv(n.upstreamSchema, !0)), C = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!zo(n.node?.kind)) return;
      const T = YS(n.node?.kind, o.value);
      w.value = T.sourceKey, b.value = T.batchSize, g.value = T.continueOnError;
    }, { immediate: !0 });
    function E() {
      r("update-node", XS(o.value, {
        sourceKey: w.value,
        batchSize: b.value,
        continueOnError: g.value
      }));
    }
    function m(T) {
      w.value = T || "", E();
    }
    function S(T) {
      g.value = T, E();
    }
    function _(T) {
      const x = Number(T);
      b.value = Math.max(1, Math.round(Number.isFinite(x) ? x : 1)), E();
    }
    const V = X("wait_all"), I = X("object"), A = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], D = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      tr(n.node?.kind) && (V.value = HS(n.node?.kind, o.value), I.value = US(o.value));
    }, { immediate: !0 });
    const R = j(
      () => V.value === "wait_all" && n.combineBranchConflict ? jS(n.combineBranchConflict) : ""
    );
    function M() {
      r("update-node", qS(o.value, V.value, I.value));
    }
    function H(T) {
      T && (V.value = T, M());
    }
    function k(T) {
      T && (I.value = T, M());
    }
    return (T, x) => e.node.kind === "branch" ? (y(), N(de, { key: 0 }, [
      x[1] || (x[1] = v("p", { class: "wf-panel-hint" }, [
        ge("Set the condition, then connect "),
        v("strong", null, "True"),
        ge(" and "),
        v("strong", null, "False"),
        ge(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      x[2] || (x[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      F(pf, {
        "model-value": i.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      F(Fv, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: i.value },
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
    ], 64)) : e.node.kind === "cycle" ? (y(), N(de, { key: 1 }, [
      x[4] || (x[4] = v("p", { class: "wf-panel-hint" }, [
        ge("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        ge(" port; the "),
        v("strong", null, "when done"),
        ge(" port continues after the loop.")
      ], -1)),
      x[5] || (x[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      F(pf, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", I4, q(f(QP)), 1),
      x[6] || (x[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      F(f(qo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value"]),
      v("p", T4, q(f(e4)), 1)
    ], 64)) : f(zo)(e.node.kind) ? (y(), N(de, { key: 2 }, [
      v("p", M4, q(f(t4)), 1),
      x[7] || (x[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      $.value.length ? (y(), ce(f(Lt), {
        key: 0,
        "model-value": w.value || null,
        options: $.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": m
      }, null, 8, ["model-value", "options"])) : (y(), ce(f(ut), {
        key: 1,
        modelValue: w.value,
        "onUpdate:modelValue": x[0] || (x[0] = (L) => w.value = L),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: E
      }, null, 8, ["modelValue"])),
      x[8] || (x[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      x[9] || (x[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      F(f(qo), {
        "model-value": b.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      v("p", O4, q(f(n4)), 1),
      x[10] || (x[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      F(f(Lt), {
        "model-value": g.value,
        options: C,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": S
      }, null, 8, ["model-value"]),
      v("p", A4, q(g.value ? f(o4) : f(r4)), 1)
    ], 64)) : f(tr)(e.node.kind) ? (y(), N(de, { key: 3 }, [
      x[11] || (x[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      x[12] || (x[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      F(f(Lt), {
        "model-value": V.value,
        options: A,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": H
      }, null, 8, ["model-value"]),
      v("p", R4, q(V.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      R.value ? (y(), N("p", D4, [
        F(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ge(" " + q(R.value), 1)
      ])) : K("", !0),
      x[13] || (x[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      F(f(Lt), {
        "model-value": I.value,
        options: D,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": k
      }, null, 8, ["model-value"]),
      x[14] || (x[14] = v("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : K("", !0);
  }
}), L4 = { class: "fm-top" }, B4 = {
  key: 0,
  class: "fm-note"
}, V4 = {
  key: 1,
  class: "fm-err"
}, F4 = {
  key: 2,
  class: "fm-armbar"
}, z4 = {
  key: 3,
  class: "fm-contract-missing"
}, H4 = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, U4 = {
  key: 5,
  class: "fm-cols"
}, q4 = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, W4 = { class: "fm-col-hd" }, j4 = { class: "fm-pills" }, G4 = ["aria-expanded", "aria-label", "onClick"], Y4 = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, X4 = ["title", "onClick", "onDragstart"], K4 = { class: "fm-pill-name" }, Z4 = { class: "fm-pill-type" }, J4 = {
  key: 0,
  class: "fm-empty"
}, Q4 = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, e8 = { class: "fm-col-hd" }, t8 = { class: "fm-raw" }, n8 = ["value", "placeholder"], o8 = {
  key: 1,
  class: "fm-rows"
}, r8 = {
  key: 0,
  class: "fm-empty"
}, i8 = ["data-test", "onDragover", "onDragleave", "onDrop"], s8 = ["aria-label", "onClick"], a8 = { class: "fm-row-name" }, l8 = {
  key: 0,
  class: "fm-req"
}, u8 = { class: "fm-row-type" }, c8 = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, d8 = {
  key: 0,
  class: "fm-simple-row"
}, f8 = ["value", "aria-label", "onChange"], p8 = { value: "" }, h8 = ["value"], v8 = ["aria-label", "onClick"], g8 = {
  key: 1,
  class: "fm-row-body"
}, m8 = ["value", "aria-label", "onChange"], y8 = {
  key: 0,
  value: "skip"
}, w8 = ["onClick"], b8 = ["value", "placeholder", "aria-label", "onInput"], k8 = ["value", "placeholder", "aria-label", "onInput"], _8 = ["aria-label", "onClick"], $8 = {
  key: 2,
  class: "fm-empty"
}, E8 = /* @__PURE__ */ Se({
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
    const n = e, r = t, o = X([]), i = X(!1), s = X(""), a = X(null), l = X({}), c = X(null), u = X(!1), d = X(!1), p = j(() => n.sourceRoot || "output"), h = j(() => Ah(n.sourceSchema, p.value)), w = j(() => NN(n.sourceSchema, p.value)), b = j(() => h.value.length ? h.value : w.value ? [w.value] : []), g = j(() => hr(n.targetSchema)), $ = j(() => g.value.length > 0), C = j(() => !!a.value), E = j(() => {
      const O = /* @__PURE__ */ new Map(), P = (z) => z.forEach((Q) => {
        O.set(Q.expr, Q), Q.children.length && P(Q.children);
      });
      return P(b.value), O;
    }), m = j(() => {
      const O = [], P = (z) => {
        for (const Q of z)
          O.push(Q), Q.expandable && l.value[Q.path] && P(Q.children);
      };
      return P(b.value), O;
    }), S = j(() => {
      const O = [], P = (z) => z.forEach((Q) => {
        O.push(Q), P(Q.children);
      });
      return P(b.value), O;
    }), _ = j(() => i.value ? s.value.trim() ? [] : g.value.filter((O) => O.required).map((O) => O.title || O.key) : nu(g.value, o.value)), V = j(() => i.value ? "" : MN(g.value, o.value)), I = j(() => ho(n.targetSchema)), A = j(() => I.value ? !$.value && !i.value ? "No mapping needed" : $.value ? V.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), D = j(() => !!V.value || !I.value), R = j(() => d.value ? "" : i.value ? s.value.trim() : sl(o.value));
    function M() {
      if (a.value = null, d.value = !1, !$.value) {
        s.value = ru(n.modelValue), i.value = s.value !== "", o.value = [];
        return;
      }
      const O = al(n.targetSchema, n.modelValue), P = (n.modelValue || "").trim() ? [] : Dh(n.sourceSchema, n.targetSchema, p.value), z = new Map(P.map((Q) => [Q.key, Q]));
      o.value = O.rows.map((Q) => z.get(Q.key) || Q), d.value = P.length > 0, s.value = O.raw, i.value = O.raw !== "";
    }
    Ne(() => n.resetKey, M, { immediate: !0 }), Ne(R, (O) => r("update:modelValue", O)), Ne(_, (O) => r("update:missing", O), { immediate: !0 });
    function H(O) {
      return o.value.find((P) => P.key === O) || { key: O, mode: "skip", value: "" };
    }
    function k(O) {
      return (O.mode === "expr" || O.mode === "static") && (O.value ?? "") !== "";
    }
    function T(O) {
      const P = H(O.key);
      if (P.mode !== "expr" || !P.value) return "neutral";
      const z = E.value.get(P.value.trim());
      return z ? ON(z.type, O.type) : "neutral";
    }
    function x(O) {
      a.value = a.value === O ? null : O;
    }
    function L(O) {
      l.value = { ...l.value, [O]: !l.value[O] };
    }
    function B(O, P) {
      d.value = !1, o.value = o.value.map((z) => z.key === O ? { ...z, mode: "expr", value: P } : z);
    }
    function W(O) {
      a.value && (B(O, a.value), a.value = null);
    }
    function J(O, P) {
      P ? B(O, P) : Z(O), a.value = null;
    }
    function ie(O, P) {
      d.value = !1, o.value = o.value.map((z) => z.key === O ? { ...z, mode: P } : z);
    }
    function fe(O, P) {
      d.value = !1, o.value = o.value.map((z) => z.key === O ? { ...z, value: P } : z);
    }
    function Z(O) {
      d.value = !1;
      const P = g.value.find((z) => z.key === O);
      o.value = o.value.map((z) => z.key === O ? { key: O, mode: P?.required ? "static" : "skip", value: "", type: z.type } : z), a.value = null;
    }
    function ee(O, P) {
      O.dataTransfer && (O.dataTransfer.setData("text/plain", P), O.dataTransfer.effectAllowed = "copy"), a.value = P;
    }
    function te(O, P) {
      O.preventDefault(), c.value = P;
    }
    function Y(O) {
      c.value === O && (c.value = null);
    }
    function G(O, P) {
      O.preventDefault();
      const z = O.dataTransfer?.getData("text/plain") || a.value;
      z && (B(P, z), a.value = null), c.value = null;
    }
    function U() {
      d.value = !1, s.value = sl(o.value), i.value = !0, a.value = null;
    }
    function le() {
      const O = al(n.targetSchema, s.value);
      o.value = O.rows, O.raw === "" && (i.value = !1);
    }
    function _e(O) {
      s.value = O.target.value;
    }
    function Oe(O) {
      O.key === "Escape" && a.value && (a.value = null, O.stopPropagation());
    }
    function we(O) {
      if (O.mode === "static" && O.value) return `Fixed value: ${O.value}`;
      if (O.mode === "expr" && O.value) {
        const P = `${p.value}.`;
        return O.value.startsWith(P) ? `From ${O.value.slice(P.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const ae = j(() => `{ field: ${p.value}.value }`);
    return (O, P) => (y(), N("div", {
      class: Ee(["fm", { "fm--armed": C.value }]),
      onKeydown: Oe
    }, [
      v("div", L4, [
        v("span", {
          class: Ee(["fm-status", D.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          F(f(re), {
            icon: D.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, q(A.value), 1)
        ], 2),
        e.showAssist && I.value ? (y(), N("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: P[0] || (P[0] = (z) => e.assistPending ? r("cancel-assist") : r("assist"))
        }, [
          F(f(re), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, q(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : K("", !0)
      ]),
      e.assistPending ? (y(), N("p", B4, "Drafting a field mapping…")) : e.assistError ? (y(), N("p", V4, [
        F(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ge(" " + q(e.assistError), 1)
      ])) : K("", !0),
      C.value ? (y(), N("div", F4, [
        F(f(re), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          P[2] || (P[2] = ge("Mapping ", -1)),
          v("code", null, q(a.value), 1),
          P[3] || (P[3] = ge(" — pick a target field, or press Esc.", -1))
        ])
      ])) : K("", !0),
      e.simple && !I.value ? (y(), N("div", z4, [
        F(f(re), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        P[4] || (P[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !$.value && !i.value ? (y(), N("p", H4, " This step takes no input fields, so the connection passes through without a mapping. ")) : (y(), N("div", U4, [
        v("section", q4, [
          v("div", W4, q(e.sourceTitle || "From"), 1),
          v("div", j4, [
            (y(!0), N(de, null, Te(m.value, (z) => (y(), N("div", {
              key: z.expr,
              class: "fm-pill-row",
              style: Ye({ "--fm-depth": `${z.depth * 14}px` })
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
              ], 8, G4)) : (y(), N("span", Y4)),
              v("button", {
                type: "button",
                class: Ee(["fm-pill", { "is-sel": a.value === z.expr }]),
                draggable: "true",
                title: z.description || z.expr,
                onClick: (Q) => x(z.expr),
                onDragstart: (Q) => ee(Q, z.expr)
              }, [
                v("span", K4, q(z.name), 1),
                v("span", Z4, q(z.type), 1)
              ], 42, X4)
            ], 4))), 128)),
            m.value.length ? K("", !0) : (y(), N("p", J4, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", Q4, [
          v("div", e8, q(e.targetTitle || "To"), 1),
          i.value && (!e.simple || u.value) ? (y(), N(de, { key: 0 }, [
            v("label", t8, [
              P[5] || (P[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: ae.value,
                "aria-label": "Mapping expression",
                onInput: _e
              }, null, 40, n8)
            ]),
            P[6] || (P[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : i.value ? (y(), N("p", $8, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (y(), N("div", o8, [
            g.value.length ? K("", !0) : (y(), N("p", r8, "This target takes no input — nothing to map.")),
            (y(!0), N(de, null, Te(g.value, (z) => (y(), N("div", {
              key: z.key,
              class: Ee(["fm-row", {
                "fm-row--needed": z.required && _.value.includes(z.title || z.key),
                "is-drop": c.value === z.key,
                "is-mapped": k(H(z.key))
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
                onClick: (Q) => W(z.key)
              }, [
                v("span", a8, q(z.title), 1),
                z.required ? (y(), N("span", l8, "required")) : K("", !0),
                v("span", u8, q(z.type || "any"), 1),
                T(z) === "mismatch" ? (y(), N("span", c8, "type?")) : K("", !0),
                C.value ? (y(), ce(f(re), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : K("", !0)
              ], 8, s8),
              e.simple && !u.value ? (y(), N("div", d8, [
                v("select", {
                  class: "fm-simple-value",
                  value: H(z.key).mode === "expr" ? H(z.key).value : "",
                  "aria-label": `Choose a source field for ${z.title}`,
                  onChange: (Q) => J(z.key, Q.target.value)
                }, [
                  v("option", p8, q(we(H(z.key))), 1),
                  (y(!0), N(de, null, Te(S.value, (Q) => (y(), N("option", {
                    key: Q.expr,
                    value: Q.expr
                  }, q(Q.name), 9, h8))), 128))
                ], 40, f8),
                k(H(z.key)) ? (y(), N("button", {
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
                ], 8, v8)) : K("", !0)
              ])) : (y(), N("div", g8, [
                v("select", {
                  class: "fm-mode",
                  value: H(z.key).mode,
                  "aria-label": `How to fill ${z.title}`,
                  onChange: (Q) => ie(z.key, Q.target.value)
                }, [
                  P[7] || (P[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  P[8] || (P[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  z.required ? K("", !0) : (y(), N("option", y8, "Leave empty"))
                ], 40, m8),
                H(z.key).mode === "skip" ? (y(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (Q) => W(z.key)
                }, q(C.value ? "Drop it here" : "Left empty"), 9, w8)) : H(z.key).mode === "static" ? (y(), N("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: H(z.key).value,
                  placeholder: z.description || "value",
                  "aria-label": `${z.title} fixed value`,
                  onInput: (Q) => fe(z.key, Q.target.value)
                }, null, 40, b8)) : (y(), N("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: H(z.key).value,
                  placeholder: a.value || `${p.value}.field`,
                  "aria-label": `${z.title} expression`,
                  onInput: (Q) => fe(z.key, Q.target.value)
                }, null, 40, k8)),
                k(H(z.key)) ? (y(), N("button", {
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
                ], 8, _8)) : K("", !0)
              ]))
            ], 42, i8))), 128))
          ]))
        ])
      ])),
      e.simple && ($.value || i.value) ? (y(), N("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: P[1] || (P[1] = (z) => u.value = !u.value)
      }, q(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : $.value && !i.value ? (y(), N("button", {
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
}), Hi = "The assistant couldn’t generate a mapping.", Hv = 11e4;
function Uv(e) {
  if (Lf(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? Jn(t, e instanceof Error && e.message ? e.message : Hi) : e instanceof Error && e.message ? e.message : Hi;
}
async function x8(e, t, n, r, o = {}, i) {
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
    const { data: a } = await po.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: Hv, signal: i });
    return a && a.success === !1 ? { error: Jn(a, Hi) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: Uv(s) };
  }
}
async function S8(e, t, n, r, o, i, s, a = {}, l) {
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
    const { data: u } = await po.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: Hv, signal: l });
    return u && u.success === !1 ? { error: Jn(u, Hi) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: Uv(c) };
  }
}
function C8(e) {
  return "transform" in e && typeof e.transform == "string";
}
function N8(e) {
  return "kind" in e;
}
const I8 = { class: "wf-edge-route" }, T8 = ["title"], M8 = ["title"], O8 = { class: "wf-panel-foot" }, A8 = /* @__PURE__ */ Se({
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
        const b = await zf(n.workflowId, 5);
        for (const g of b) {
          const $ = await Hf(n.workflowId, g.run_id, w), C = Xy($);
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
      const g = await d(n.edge.source_id);
      if (w.signal.aborted || a !== w || n.edge.id !== b) return;
      const $ = await x8(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        g != null ? { upstreamSample: g } : {},
        w.signal
      );
      w.signal.aborted || a !== w || n.edge.id !== b || (a = null, C8($) ? (o.value = $.transform, r("update-edge", { transform: $.transform }), i.value = null, s.value++) : i.value = { kind: "error", message: $.error });
    }
    function h() {
      l();
    }
    return ot(l), (w, b) => (y(), N(de, null, [
      b[2] || (b[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", I8, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, q(e.sourceTitle || "Previous step"), 9, T8),
        F(f(re), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, q(e.targetTitle || "Next step"), 9, M8)
      ]),
      b[3] || (b[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      b[4] || (b[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      F(E8, {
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
      v("div", O8, [
        F(f(be), {
          severity: "danger",
          onClick: b[0] || (b[0] = (g) => r("remove-edge"))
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
}), R8 = { class: "wf-panel-hdr wf-panel-hdr--note" }, D8 = { class: "wf-panel-hdr-kind" }, P8 = { class: "wf-sr-only" }, L8 = { class: "wf-panel-foot" }, B8 = /* @__PURE__ */ Se({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.note?.kind === "frame"), i = [...Ql], s = j({
      get: () => n.note?.color || "amber",
      set: (l) => r("update-note", { color: l })
    }), a = X("");
    return Ne(() => n.note?.id, () => {
      a.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (y(), N(de, null, [
      v("div", R8, [
        v("span", D8, q(o.value ? "Frame" : "Note"), 1)
      ]),
      F(f(pi), {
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
            class: Ee(["wf-note-color-dot", f(eu)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", P8, q(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (y(), N(de, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        F(f(ut), {
          modelValue: a.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => a.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => r("update-note", { text: a.value })),
          onKeydown: c[3] || (c[3] = Qe((u) => r("update-note", { text: a.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = v("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (y(), N(de, { key: 1 }, [
        F(f(Ml), {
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
      v("div", L8, [
        F(f(be), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => r("remove-note"))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            v("span", null, "Delete " + q(o.value ? "frame" : "note"), 1)
          ]),
          _: 1
        })
      ])
    ], 64));
  }
});
function V8(e) {
  const t = Py(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const r = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [i, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    r.has(i) && (a.required = !0), o[i] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function F8(e) {
  const t = V8(e);
  return t ? { config_schema: t } : null;
}
const z8 = { class: "wf-panel" }, H8 = { class: "wf-panel-hdr-kind" }, U8 = { class: "wf-panel-how" }, q8 = {
  class: "wf-ins-tabs",
  role: "tablist",
  "aria-label": "Step inspector tabs"
}, W8 = ["aria-selected"], j8 = ["aria-selected"], G8 = ["aria-selected"], Y8 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Test output pinned",
  "aria-hidden": "true"
}, X8 = ["aria-selected"], K8 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, Z8 = { class: "wf-boundary-tag" }, J8 = { class: "wf-panel-hint" }, Q8 = {
  key: 0,
  class: "wf-panel-hint"
}, eL = {
  key: 1,
  class: "wf-mod-panel"
}, tL = { class: "wf-mod-panel-bar" }, nL = { class: "wf-mod-panel-title" }, oL = {
  key: 0,
  class: "wf-mod-panel-pill"
}, rL = { class: "wf-mod-panel-inner" }, iL = { class: "wf-panel-label" }, sL = {
  key: 0,
  class: "wf-panel-hint"
}, aL = {
  key: 0,
  class: "wf-panel-label"
}, lL = {
  key: 1,
  class: "wf-panel-hint"
}, uL = { class: "wf-panel-hint" }, cL = {
  key: 4,
  class: "wf-ins-card"
}, dL = ["onClick"], fL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, pL = { class: "wf-ins-card" }, hL = { class: "wf-ins-card-title" }, vL = {
  key: 0,
  class: "wf-ins-card-meta"
}, gL = {
  key: 1,
  class: "wf-panel-hint"
}, mL = { class: "wf-ins-card" }, yL = {
  key: 1,
  class: "wf-panel-hint"
}, wL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, bL = { class: "wf-pin-bar" }, kL = { class: "wf-pin-bar-txt" }, _L = {
  key: 0,
  class: "wf-ins-card"
}, $L = {
  key: 0,
  class: "wf-pin-err"
}, EL = { class: "wf-pin-actions" }, xL = { class: "wf-ins-card" }, SL = { class: "wf-ins-card-title" }, CL = {
  key: 1,
  class: "wf-panel-hint"
}, NL = {
  key: 1,
  class: "wf-ins-card"
}, IL = { class: "wf-ins-card" }, TL = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, ML = {
  key: 1,
  class: "wf-ins-card"
}, OL = { class: "wf-ins-card" }, AL = { class: "wf-ins-kv" }, RL = {
  key: 0,
  class: "is-ok"
}, DL = {
  key: 1,
  class: "is-warn"
}, PL = {
  key: 0,
  class: "wf-panel-foot"
}, LL = { class: "wf-panel-hint wf-panel-pinned-note" }, BL = {
  key: 1,
  class: "wf-panel-foot"
}, VL = "wc-schema-form", hf = /* @__PURE__ */ Se({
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
    const l = j(() => n.node ? Ho(n.node.kind, n.node.ref) : null), c = X({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      c.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function u(ae) {
      c.value = ae, r("update-node", { config: ae });
    }
    const d = j(() => n.node?.kind === "block" && !!n.node.ref), p = j(() => n.node?.ref ? _s[n.node.ref]?.execution : void 0), h = j(() => d.value && ["function", "tool"].includes(p.value?.kind || "")), w = j(() => d.value && $y(n.node?.ref)), b = j(() => {
      const ae = n.node?.ref || "";
      if (!ae) return "";
      const O = ae.split(":")[0] || "", P = O.split("."), z = P[P.length - 1] || O;
      return z ? `${z.charAt(0).toUpperCase()}${z.slice(1)} module` : "";
    }), g = j(() => !n.node || !d.value ? null : F8(Mu(n.node.ref))), $ = j(() => n.node?.ref === "kickside.inbox:block.review" && g.value?.config_schema.assignee?.readOnly === !0), C = j(() => $.value && typeof c.value.assignee == "string" && c.value.assignee !== ""), E = j(() => {
      const ae = g.value;
      if (!ae || !$.value) return ae;
      const O = { ...ae.config_schema };
      return delete O.assignee, { config_schema: O };
    });
    function m() {
      if (!C.value) return;
      const ae = { ...c.value };
      delete ae.assignee, u(ae);
    }
    const S = j(() => n.node && d.value ? Ey(n.node.ref) : void 0), _ = j(() => Ly(E.value, "workflow-extension-node")), V = j(() => By(E.value, "workflow-extension-node")), I = j(() => {
      const ae = V.value && typeof V.value == "object" ? V.value.properties : null;
      return ae && typeof ae == "object" && !Array.isArray(ae) ? Object.keys(ae) : [];
    }), A = j(() => Object.fromEntries(
      I.value.filter((ae) => c.value[ae] !== void 0).map((ae) => [ae, c.value[ae]])
    )), D = j(() => !!n.node && El(n.node.kind)), R = j(() => !!n.node && (D.value || n.node.pinned === !0 || !!n.node.boundary)), M = j(() => n.node && D.value ? xy[n.node.kind] : ""), H = j(() => {
      const ae = c.value[M.value];
      return ae && typeof ae == "object" && !Array.isArray(ae) ? ae : { type: "object", properties: {} };
    }), k = j(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function T(ae) {
      M.value && u({ ...c.value, [M.value]: ae });
    }
    function x(ae) {
      !n.node || !ae || typeof ae != "object" || Array.isArray(ae) || u({ ...c.value, ...ae });
    }
    function L(ae) {
      if (!_.value || !ae || typeof ae != "object" || Array.isArray(ae)) return;
      const O = _.value.key;
      O in ae && u({ ...c.value, [O]: ae[O] });
    }
    function B(ae) {
      if (!n.node) return;
      const O = { ...c.value };
      for (const P of I.value) delete O[P];
      Object.assign(O, ae), u(O);
    }
    const W = j(() => {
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
      return ae === "branch" || ae === "cycle" || zo(ae) || tr(ae);
    }), fe = X("");
    Ne(() => n.node?.id, () => {
      fe.value = Je(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function Z() {
      const ae = fe.value.trim();
      n.node && ae && ae !== n.node.title && r("update-node", { title: ae });
    }
    function ee(ae) {
      if (!ae || typeof ae != "object" || Array.isArray(ae)) return [];
      const O = ae.properties;
      return !O || typeof O != "object" || Array.isArray(O) ? [] : Object.entries(O).map(([P, z]) => {
        const Q = z && typeof z == "object" && !Array.isArray(z) ? String(z.type || "any") : "any";
        return { key: P, type: Q };
      });
    }
    const te = j(() => ee(n.nodeUpstreamSchema)), Y = j(() => {
      if (!n.node) return [];
      const ae = n.node.output_schema ?? (n.node.ref ? _s[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return ee(ae);
    }), G = j(() => {
      if (!n.node) return [];
      const ae = n.node.error_schema ?? (n.node.ref ? _s[n.node.ref]?.error_schema : void 0) ?? Af;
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
      for (const O of Y.value)
        ae[O.key] = O.type === "number" || O.type === "integer" ? 0 : O.type === "boolean" ? !0 : O.type === "array" ? [] : O.type === "object" ? {} : "";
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
    return (ae, O) => (y(), N("aside", z8, [
      F(f(be), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: O[0] || (O[0] = (P) => r("close"))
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
          class: Ee(["wf-panel-hdr", f(Mf)(l.value.hueVar)])
        }, [
          O[15] || (O[15] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", H8, q(l.value.label), 1)
        ], 2),
        F(f(ut), {
          modelValue: fe.value,
          "onUpdate:modelValue": O[1] || (O[1] = (P) => fe.value = P),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: Z,
          onKeydown: Qe(Z, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", U8, q(l.value.blurb), 1),
        v("nav", q8, [
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "settings" && "is-active"]),
            "aria-selected": o.value === "settings",
            onClick: O[2] || (O[2] = (P) => o.value = "settings")
          }, "Settings", 10, W8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "input" && "is-active"]),
            "aria-selected": o.value === "input",
            onClick: O[3] || (O[3] = (P) => o.value = "input")
          }, "Input", 10, j8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "output" && "is-active"]),
            "aria-selected": o.value === "output",
            onClick: O[4] || (O[4] = (P) => o.value = "output")
          }, [
            O[16] || (O[16] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (y(), N("span", Y8)) : K("", !0)
          ], 10, G8),
          v("button", {
            type: "button",
            role: "tab",
            class: Ee(["wf-ins-tab", o.value === "retries" && "is-active"]),
            "aria-selected": o.value === "retries",
            onClick: O[5] || (O[5] = (P) => o.value = "retries")
          }, "Retries", 10, X8)
        ]),
        wn(v("div", K8, [
          D.value ? (y(), N(de, { key: 0 }, [
            v("div", Z8, [
              F(f(re), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              O[17] || (O[17] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            F(Ol, {
              mode: "schema",
              "model-value": H.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: k.value,
              onChange: T
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", J8, q(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : K("", !0),
          d.value ? (y(), N(de, { key: 1 }, [
            $.value ? (y(), N(de, { key: 0 }, [
              O[19] || (O[19] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              C.value ? (y(), N("p", Q8, "This step has a saved assignee from an earlier version.")) : K("", !0),
              C.value ? (y(), ce(f(be), {
                key: 1,
                severity: "secondary",
                text: "",
                onClick: m
              }, {
                default: se(() => [...O[18] || (O[18] = [
                  ge("Use Flow runner", -1)
                ])]),
                _: 1
              })) : K("", !0)
            ], 64)) : K("", !0),
            S.value ? (y(), N("div", eL, [
              v("div", tL, [
                v("span", nL, q(l.value.label) + " Configuration", 1),
                b.value ? (y(), N("span", oL, q(b.value), 1)) : K("", !0)
              ]),
              v("div", rL, [
                F(Zr, {
                  tag: S.value,
                  schema: f(Mu)(e.node.ref),
                  config: c.value,
                  onChange: x
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : _.value ? (y(), N(de, { key: 2 }, [
              v("div", iL, q(w.value ? "Fixed input overrides" : _.value.title || "Configuration"), 1),
              w.value ? (y(), N("p", sL, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : K("", !0),
              F(Zr, {
                tag: _.value.tag,
                schema: _.value.schema,
                config: c.value,
                attrs: { value: c.value },
                onChange: L
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : K("", !0),
            !S.value && V.value ? (y(), N(de, { key: 3 }, [
              _.value ? K("", !0) : (y(), N("div", aL, q(w.value ? "Fixed input overrides" : "Configuration"), 1)),
              w.value && !_.value ? (y(), N("p", lL, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : K("", !0),
              F(Fv, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": V.value,
                "current-config": A.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: B,
                onUndo: B
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              F(Zr, {
                tag: VL,
                schema: V.value,
                config: c.value,
                onChange: x
              }, null, 8, ["schema", "config"])
            ], 64)) : K("", !0)
          ], 64)) : K("", !0),
          f(Of)(e.node.kind) ? (y(), N(de, { key: 2 }, [
            O[20] || (O[20] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            F(PP, {
              "workflow-id": n.workflowId,
              "selected-id": W.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: J
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", uL, q(f(i4)), 1)
          ], 64)) : K("", !0),
          ie.value ? (y(), ce(P4, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: O[6] || (O[6] = (P) => r("update-node", P))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : K("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (y(), N("div", cL, [
            O[21] || (O[21] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (y(!0), N(de, null, Te(e.nodeOutEdges, (P) => (y(), N("button", {
              key: P.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (z) => r("select-edge", P.edgeId)
            }, [
              v("span", null, q(P.portLabel), 1),
              v("code", {
                class: Ee(P.tone === "err" && "is-err")
              }, "→ " + q(P.targetTitle), 3)
            ], 8, dL))), 128))
          ])) : K("", !0)
        ], 512), [
          [Io, o.value === "settings"]
        ]),
        wn(v("div", fL, [
          v("div", pL, [
            v("div", hL, [
              O[22] || (O[22] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (y(), N("span", vL, q(e.upstreamSourceTitle), 1)) : K("", !0)
            ]),
            U.value != null ? (y(), ce(Bu, {
              key: 0,
              text: f(Lu)(U.value)
            }, null, 8, ["text"])) : (y(), N("p", gL, "Run this workflow or pin an upstream step’s output to inspect live incoming data."))
          ]),
          v("div", mL, [
            O[23] || (O[23] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            te.value.length ? (y(!0), N(de, { key: 0 }, Te(te.value, (P) => (y(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, q(P.key), 1),
              v("code", null, q(P.type), 1)
            ]))), 128)) : (y(), N("p", yL, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [Io, o.value === "input"]
        ]),
        wn(v("div", wL, [
          v("div", bL, [
            v("div", kL, [
              v("strong", null, q(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, q(e.hasPinnedOutput ? "Downstream steps reuse this snapshot without re-calling this step." : "Freeze a sample output to iterate downstream steps quickly."), 1)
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
              v("span", null, q(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          i.value ? (y(), N("div", _L, [
            O[26] || (O[26] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            wn(v("textarea", {
              "onUpdate:modelValue": O[7] || (O[7] = (P) => s.value = P),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [Nf, s.value]
            ]),
            a.value ? (y(), N("p", $L, q(a.value), 1)) : K("", !0),
            v("div", EL, [
              F(f(be), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: O[8] || (O[8] = (P) => i.value = !1)
              }, {
                default: se(() => [...O[24] || (O[24] = [
                  ge("Cancel", -1)
                ])]),
                _: 1
              }),
              F(f(be), {
                size: "small",
                onClick: we
              }, {
                default: se(() => [...O[25] || (O[25] = [
                  ge("Save pin", -1)
                ])]),
                _: 1
              })
            ])
          ])) : K("", !0),
          v("div", xL, [
            v("div", SL, [
              v("span", null, q(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            le.value != null ? (y(), ce(Bu, {
              key: 0,
              text: f(Lu)(le.value)
            }, null, 8, ["text"])) : (y(), N("p", CL, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          Y.value.length ? (y(), N("div", NL, [
            O[27] || (O[27] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (y(!0), N(de, null, Te(Y.value, (P) => (y(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, q(P.key), 1),
              v("code", null, q(P.type), 1)
            ]))), 128))
          ])) : K("", !0),
          v("div", IL, [
            O[28] || (O[28] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (y(!0), N(de, null, Te(G.value, (P) => (y(), N("div", {
              key: P.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, q(P.key), 1),
              v("code", null, q(P.type), 1)
            ]))), 128))
          ])
        ], 512), [
          [Io, o.value === "output"]
        ]),
        wn(v("div", TL, [
          e.node && h.value && p.value ? (y(), ce(JP, {
            key: e.node.id,
            node: e.node,
            execution: p.value,
            onUpdateNode: O[9] || (O[9] = (P) => r("update-node", P))
          }, null, 8, ["node", "execution"])) : (y(), N("div", ML, [...O[29] || (O[29] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", OL, [
            O[31] || (O[31] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", AL, [
              O[30] || (O[30] = v("span", null, "On Failed", -1)),
              _e.value ? (y(), N("code", RL, "→ " + q(_e.value.targetTitle), 1)) : (y(), N("code", DL, "Unwired"))
            ])
          ])
        ], 512), [
          [Io, o.value === "retries"]
        ]),
        R.value ? (y(), N("div", PL, [
          v("p", LL, [
            F(f(re), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            O[32] || (O[32] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (y(), N("div", BL, [
          F(f(be), {
            severity: "danger",
            outlined: "",
            onClick: O[10] || (O[10] = (P) => r("remove-node"))
          }, {
            default: se(() => [
              F(f(re), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              O[33] || (O[33] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (y(), ce(A8, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: O[11] || (O[11] = (P) => r("update-edge", P)),
        onRemoveEdge: O[12] || (O[12] = (P) => r("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (y(), ce(B8, {
        key: 2,
        note: e.note,
        onUpdateNote: O[13] || (O[13] = (P) => r("update-note", P)),
        onRemoveNote: O[14] || (O[14] = (P) => r("remove-note"))
      }, null, 8, ["note"])) : K("", !0)
    ]));
  }
}), FL = {
  key: 0,
  class: "wf-sim-field"
}, zL = {
  key: 1,
  class: "wf-sim-note"
}, HL = /* @__PURE__ */ Se({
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
    return (o, i) => (y(), ce(f(nn), {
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
        e.hasFields ? (y(), N("div", FL, [
          i[4] || (i[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          F(Ol, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": i[0] || (i[0] = (s) => n("update:modelValue", s)),
            onValid: i[1] || (i[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (y(), N("p", zL, "This Workflow needs no input.")),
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
            ge(q(e.errorMessage), 1)
          ]),
          _: 1
        })) : K("", !0)
      ]),
      _: 1
    }));
  }
});
function qv(e) {
  const t = X(null);
  let n = null;
  function r() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return Ge(async () => {
    await qe(), r(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(r), n.observe(t.value));
  }), ot(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const vf = "Mapped automatically", Ba = "Mapped automatically — view", UL = "Click to open the full mapper.";
function qL(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const WL = "What should flow here?", gf = "e.g. use the first search result’s link", jL = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", GL = "Draft", YL = "Drafting from your description — this can take up to a minute.", XL = "Here’s the mapping I drafted", KL = "Apply", mf = "Open mapper", yf = "Redraft", wf = "Dismiss", bf = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", ZL = "The connection stays — it needs a mapping before this Workflow can run.", JL = { class: "wf-intent-hd" }, QL = {
  key: 0,
  class: "wf-intent-needs"
}, e5 = {
  key: 1,
  class: "wf-intent-note"
}, t5 = {
  key: 2,
  class: "wf-intent-help"
}, n5 = { class: "wf-intent-foot" }, o5 = { class: "wf-intent-hd" }, r5 = {
  key: 0,
  class: "wf-intent-summary"
}, i5 = {
  key: 1,
  class: "wf-intent-rows"
}, s5 = { class: "wf-intent-src" }, a5 = { class: "wf-intent-tgt" }, l5 = {
  key: 1,
  class: "wf-intent-raw"
}, u5 = {
  key: 2,
  class: "wf-intent-topology"
}, c5 = { class: "wf-intent-step" }, d5 = { class: "wf-intent-raw" }, f5 = {
  key: 3,
  class: "wf-intent-topology"
}, p5 = {
  key: 4,
  class: "wf-intent-topology"
}, h5 = { class: "wf-intent-step" }, v5 = { class: "wf-intent-foot" }, g5 = { class: "wf-intent-hd wf-intent-hd--err" }, m5 = { class: "wf-intent-help" }, y5 = { class: "wf-intent-foot" }, w5 = /* @__PURE__ */ Se({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, r = t, { overlayEl: o } = qv((S) => r("measure", S)), i = X("intent"), s = X(""), a = X(null), l = X(""), c = X(null);
    let u = null;
    function d() {
      const S = c.value?.$el;
      S instanceof HTMLInputElement && S.focus();
    }
    Ge(() => qe(d));
    function p() {
      u?.abort(), u = null, i.value = "intent", s.value = "", a.value = null, l.value = "", qe(d);
    }
    Ne(() => n.edge.id, p), ot(() => u?.abort());
    const h = j(() => n.edge.unresolved.map((S) => S.title).filter(Boolean)), w = j(() => {
      const S = a.value?.kind === "mapping" ? a.value.transform : "", _ = Ph(S);
      return _ && _.length ? _ : null;
    }), b = j(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : XL), g = j(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), $ = j(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : KL);
    async function C() {
      const S = s.value.trim();
      if (!S || i.value === "drafting") return;
      u?.abort();
      const _ = new AbortController(), V = n.edge.id;
      u = _, i.value = "drafting", l.value = "";
      const I = await S8(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        S,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        _.signal
      );
      _.signal.aborted || u !== _ || n.edge.id !== V || (u = null, N8(I) ? (a.value = I, i.value = "preview") : (l.value = I.error || bf, i.value = "error"));
    }
    function E() {
      const S = a.value;
      S && (S.kind === "insert_node" ? r("suggest-node", S.block_id) : (S.kind !== "failure_route" || S.available) && r("accept", S));
    }
    function m() {
      i.value = "intent", qe(d);
    }
    return (S, _) => (y(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: _[6] || (_[6] = Qe(Ae((V) => r("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: _[7] || (_[7] = Ae(() => {
      }, ["stop"]))
    }, [
      F(f(be), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(wf),
        onClick: _[0] || (_[0] = (V) => r("dismiss"))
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
        v("div", JL, [
          F(f(re), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, q(f(WL)), 1)
        ]),
        h.value.length ? (y(), N("p", QL, [
          _[8] || (_[8] = ge("Needs ", -1)),
          v("strong", null, q(h.value.join(", ")), 1),
          _[9] || (_[9] = ge(".", -1))
        ])) : K("", !0),
        F(f(ut), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[1] || (_[1] = (V) => s.value = V),
          class: "wf-intent-input",
          placeholder: f(gf),
          disabled: i.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: Qe(Ae(C, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        i.value === "drafting" ? (y(), N("p", e5, [
          F(f(It), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          ge(" " + q(f(YL)), 1)
        ])) : (y(), N("p", t5, q(f(jL)), 1)),
        v("div", n5, [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: _[2] || (_[2] = (V) => r("dismiss"))
          }, {
            default: se(() => [
              ge(q(f(wf)), 1)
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
              v("span", null, q(f(GL)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : i.value === "preview" ? (y(), N(de, { key: 1 }, [
        v("div", o5, [
          F(f(re), {
            icon: g.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, q(b.value), 1)
        ]),
        a.value?.summary ? (y(), N("p", r5, q(a.value.summary), 1)) : K("", !0),
        a.value?.kind === "mapping" ? (y(), N("div", i5, [
          w.value && w.value.length ? (y(!0), N(de, { key: 0 }, Te(w.value, (V) => (y(), N("div", {
            key: V.key,
            class: "wf-intent-row"
          }, [
            v("code", s5, q(V.rhs), 1),
            F(f(re), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", a5, q(V.key), 1)
          ]))), 128)) : (y(), N("code", l5, q(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (y(), N("div", u5, [
          v("span", c5, [
            F(f(re), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            _[10] || (_[10] = ge("Condition", -1))
          ]),
          v("code", d5, q(a.value.predicate), 1),
          _[11] || (_[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (y(), N("div", f5, [
          v("span", {
            class: Ee(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            F(f(re), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            _[12] || (_[12] = ge("Failed", -1))
          ], 2),
          a.value.available ? K("", !0) : (y(), ce(f(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: se(() => [..._[13] || (_[13] = [
              ge("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (y(), N("div", p5, [
          v("span", h5, [
            F(f(re), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            ge(q(a.value.block_title), 1)
          ]),
          _[14] || (_[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : K("", !0),
        v("div", v5, [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: se(() => [
              ge(q(f(yf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (y(), ce(f(be), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: _[3] || (_[3] = (V) => r("open-mapper"))
          }, {
            default: se(() => [
              ge(q(f(mf)), 1)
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
              v("span", null, q($.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (y(), N(de, { key: 2 }, [
        v("div", g5, [
          F(f(re), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          _[15] || (_[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        F(f(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: se(() => [
            ge(q(l.value || f(bf)), 1)
          ]),
          _: 1
        }),
        F(f(ut), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[4] || (_[4] = (V) => s.value = V),
          class: "wf-intent-input",
          placeholder: f(gf),
          "aria-label": "What should flow across this connection",
          onKeydown: Qe(Ae(C, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", m5, q(f(ZL)), 1),
        v("div", y5, [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            onClick: _[5] || (_[5] = (V) => r("open-mapper"))
          }, {
            default: se(() => [
              ge(q(f(mf)), 1)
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
              v("span", null, q(f(yf)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), b5 = { class: "wf-automap-hd" }, k5 = { class: "wf-automap-title" }, _5 = { class: "wf-automap-count" }, $5 = { class: "wf-automap-pairs" }, E5 = ["title"], x5 = { class: "wf-automap-src" }, S5 = { class: "wf-automap-tgt" }, C5 = { class: "wf-automap-hint" }, N5 = { class: "wf-automap-tracelbl" }, I5 = {
  key: 0,
  class: "wf-automap-why"
}, T5 = 2600, M5 = 1200, O5 = /* @__PURE__ */ Se({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, r = t, { overlayEl: o } = qv((h) => r("measure", h)), i = X("reveal"), s = X(!1);
    let a = null;
    const l = j(() => n.entry.result.fields), c = j(() => qL(l.value.length));
    function u(h) {
      a && clearTimeout(a), a = setTimeout(() => {
        i.value = "trace";
      }, h);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function p() {
      i.value === "reveal" && u(M5);
    }
    return Ge(() => u(T5)), ot(() => {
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
        "aria-label": `${f(vf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: p,
        onClick: w[0] || (w[0] = (b) => r("open", e.entry.id))
      }, {
        default: se(() => [
          v("span", b5, [
            F(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", k5, q(f(vf)), 1),
            v("span", _5, q(c.value), 1)
          ]),
          v("span", $5, [
            (y(!0), N(de, null, Te(l.value, (b) => (y(), N("span", {
              key: b.key,
              class: "wf-automap-pair",
              title: b.why
            }, [
              v("code", x5, q(b.sourceName), 1),
              F(f(re), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", S5, q(b.title), 1)
            ], 8, E5))), 128))
          ]),
          v("span", C5, q(f(UL)), 1)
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
          "aria-label": f(Ba),
          title: f(Ba),
          onClick: w[1] || (w[1] = (b) => r("open", e.entry.id))
        }, {
          default: se(() => [
            F(f(re), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", N5, q(f(Ba)), 1)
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
        s.value ? (y(), N("div", I5, [
          (y(!0), N(de, null, Te(l.value, (b) => (y(), N("p", {
            key: b.key,
            class: "wf-automap-whyline"
          }, q(b.why), 1))), 128))
        ])) : K("", !0)
      ], 34))
    ], 544));
  }
}), A5 = { class: "wf-top" }, R5 = { class: "wf-top-identity" }, D5 = ["title"], P5 = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, L5 = ["title"], B5 = { class: "wf-top-status-full" }, V5 = { class: "wf-top-status-short" }, F5 = {
  key: 3,
  class: "wf-top-count"
}, z5 = { class: "wf-toolbar-menu-wrap" }, H5 = ["disabled"], U5 = ["aria-pressed"], q5 = { class: "wf-toolbar-menu-wrap" }, W5 = ["disabled"], j5 = /* @__PURE__ */ Se({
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
    const n = e, r = j(() => uv(n.publishedVersion)), o = j(() => r.value ? "Choose when this Workflow runs" : cl), i = j(() => r.value ? "Add trigger" : `Add trigger unavailable. ${cl}.`), s = j(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
      const E = X(!1), m = X(null), S = X(null);
      async function _() {
        E.value = !E.value, E.value && (await qe(), S.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function V(D = !1) {
        E.value && (E.value = !1, D && qe(() => m.value?.focus()));
      }
      async function I(D) {
        E.value = !1, await qe(), m.value?.focus(), D();
      }
      function A(D) {
        if (D.key === "Escape") {
          D.preventDefault(), V(!0);
          return;
        }
        if (D.key !== "ArrowDown" && D.key !== "ArrowUp" && D.key !== "Home" && D.key !== "End") return;
        const R = Array.from(S.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!R.length) return;
        D.preventDefault();
        const M = R.indexOf(document.activeElement), H = D.key === "Home" ? 0 : D.key === "End" ? R.length - 1 : D.key === "ArrowDown" ? (M + 1 + R.length) % R.length : (M - 1 + R.length) % R.length;
        R[H].focus();
      }
      return { open: E, button: m, menu: S, toggle: _, close: V, choose: I, onKeydown: A };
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
      const m = E?.$el;
      return m instanceof HTMLElement ? m : null;
    }
    function b(E) {
      u.button.value = w(E);
    }
    function g(E) {
      u.menu.value = w(E);
    }
    function $(E) {
      d.button.value = w(E);
    }
    function C(E) {
      d.menu.value = w(E);
    }
    return (E, m) => (y(), N("header", A5, [
      v("div", R5, [
        F(f(be), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: m[0] || (m[0] = (S) => a("back"))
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
          v("span", null, q(e.workflowFolder), 1)
        ], 8, D5)) : K("", !0),
        e.workflowFolder && e.workflowTitle ? (y(), N("span", P5, "/")) : K("", !0),
        e.workflowTitle ? (y(), N("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, q(e.workflowTitle), 9, L5)) : K("", !0),
        v("span", {
          class: Ee(["wf-top-status", `is-${s.value.tone}`])
        }, [
          m[20] || (m[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", B5, q(s.value.full), 1),
          v("span", V5, q(s.value.short), 1)
        ], 2),
        e.countLabel ? (y(), N("span", F5, q(e.countLabel), 1)) : K("", !0)
      ]),
      m[32] || (m[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      F(f(dw), { class: "wf-edit-actions" }, {
        default: se(() => [
          F(f(be), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: m[1] || (m[1] = (S) => a("undo"))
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
            onClick: m[2] || (m[2] = (S) => a("redo"))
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
            onClick: m[3] || (m[3] = (S) => a("edit-connections", l(S)))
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
      m[33] || (m[33] = v("span", { class: "wf-vsep" }, null, -1)),
      v("div", z5, [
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
            m[21] || (m[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(u).open.value ? (y(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[4] || (m[4] = (S) => f(u).close())
        })) : K("", !0),
        f(u).open.value ? (y(), N("div", {
          key: 1,
          ref: g,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: m[9] || (m[9] = //@ts-ignore
          (...S) => f(u).onKeydown && f(u).onKeydown(...S))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[5] || (m[5] = (S) => f(u).choose(() => a("fit")))
          }, [
            F(f(re), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            m[22] || (m[22] = ge("Fit view", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: m[6] || (m[6] = (S) => f(u).choose(() => a("auto-layout")))
          }, [
            F(f(re), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            m[23] || (m[23] = ge("Auto layout", -1))
          ], 8, H5),
          v("button", {
            role: "menuitem",
            onClick: m[7] || (m[7] = (S) => f(u).choose(() => a("toggle-direction")))
          }, [
            F(f(re), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ge("Lay out " + q(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
          ]),
          m[24] || (m[24] = v("span", {
            class: "wf-toolbar-menu-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            role: "menuitem",
            "data-testid": "palette-toggle",
            "aria-pressed": e.paletteOpen,
            onClick: m[8] || (m[8] = (S) => f(u).choose(() => a("toggle-palette")))
          }, [
            F(f(re), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ge(q(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, U5)
        ], 544)) : K("", !0)
      ]),
      F(f(be), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: m[10] || (m[10] = (S) => a("toggle-runs", l(S)))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          m[25] || (m[25] = v("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      F(f(be), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: m[11] || (m[11] = (S) => a("toggle-history", l(S)))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          m[26] || (m[26] = v("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      m[34] || (m[34] = v("span", { class: "wf-vsep" }, null, -1)),
      F(f(be), {
        class: "wf-toolbar-compactable wf-hide-phone",
        severity: "secondary",
        outlined: "",
        disabled: !r.value,
        title: o.value,
        "aria-label": i.value,
        onClick: m[12] || (m[12] = (S) => a("add-trigger", l(S)))
      }, {
        default: se(() => [
          F(f(re), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          m[27] || (m[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      m[35] || (m[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? K("", !0) : (y(), ce(f(be), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: m[13] || (m[13] = (S) => a("run", l(S)))
      }, {
        default: se(() => [
          e.simBusy ? K("", !0) : (y(), ce(f(re), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          v("span", null, q(e.runActive ? "Close run" : "Run"), 1)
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
        onClick: m[14] || (m[14] = (S) => a("run-published", l(S)))
      }, {
        default: se(() => [...m[28] || (m[28] = [
          ge("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", q5, [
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
          onClick: m[15] || (m[15] = (S) => f(d).close())
        })) : K("", !0),
        f(d).open.value ? (y(), N("div", {
          key: 1,
          ref: C,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: m[18] || (m[18] = //@ts-ignore
          (...S) => f(d).onKeydown && f(d).onKeydown(...S))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[16] || (m[16] = (S) => f(d).choose(() => a("share", f(d).button.value)))
          }, [
            F(f(re), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            m[29] || (m[29] = ge("Share", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: m[17] || (m[17] = (S) => f(d).choose(() => a("export")))
          }, [
            F(f(re), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            m[30] || (m[30] = ge("Export", -1))
          ], 8, W5)
        ], 544)) : K("", !0)
      ]),
      F(f(be), {
        class: "wf-publish-btn",
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: m[19] || (m[19] = (S) => a("publish"))
      }, {
        default: se(() => [
          e.publishBusy ? K("", !0) : (y(), ce(f(re), {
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
}), G5 = { class: "kx-modal-head-icon" }, Y5 = { class: "kx-modal-body" }, X5 = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, K5 = { class: "wf-connections-field" }, Z5 = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, J5 = { class: "wf-connections-field" }, Q5 = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, e6 = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, t6 = { key: 1 }, n6 = /* @__PURE__ */ Se({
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
    return (b, g) => (y(), ce(f(nn), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": p,
      onKeydownCapture: Qe(h, ["esc"])
    }, {
      header: se(() => [
        v("span", G5, [
          F(f(re), {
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
      footer: se(() => [
        F(f(be), {
          severity: "secondary",
          text: "",
          onClick: g[2] || (g[2] = ($) => r("close"))
        }, {
          default: se(() => [...g[8] || (g[8] = [
            ge("Close", -1)
          ])]),
          _: 1
        }),
        F(f(be), {
          disabled: e.disabled,
          onClick: w
        }, {
          default: se(() => [...g[9] || (g[9] = [
            ge("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: se(() => [
        v("div", Y5, [
          v("div", X5, [
            v("div", K5, [
              g[4] || (g[4] = v("label", { for: "wf-connection-source" }, [
                ge("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              F(f(Lt), {
                modelValue: i.value,
                "onUpdate:modelValue": g[0] || (g[0] = ($) => i.value = $),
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
              u.value ? (y(), N("small", Z5, "Choose a source step and output.")) : K("", !0)
            ]),
            v("div", J5, [
              g[5] || (g[5] = v("label", { for: "wf-connection-target" }, [
                ge("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              F(f(Lt), {
                modelValue: s.value,
                "onUpdate:modelValue": g[1] || (g[1] = ($) => s.value = $),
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
              d.value ? (y(), N("small", Q5, "Choose a destination step.")) : K("", !0)
            ])
          ]),
          v("section", e6, [
            g[7] || (g[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (y(), N("ul", t6, [
              (y(!0), N(de, null, Te(e.edges, ($) => (y(), N("li", {
                key: $.id
              }, [
                v("span", null, q($.label), 1),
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
              default: se(() => [...g[6] || (g[6] = [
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
}), o6 = { class: "wf-drop-search" }, r6 = {
  class: "wf-drop-list",
  role: "listbox"
}, i6 = ["aria-selected", "onMouseenter", "onClick"], s6 = { class: "wf-drop-title" }, a6 = { class: "wf-drop-cat" }, l6 = {
  key: 0,
  class: "wf-drop-empty"
}, u6 = /* @__PURE__ */ Se({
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
    return Ge(() => {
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
        style: Ye({ left: e.x + "px", top: e.y + "px" })
      }, [
        v("div", o6, [
          F(f(re), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          wn(v("input", {
            ref_key: "inputEl",
            ref: s,
            "onUpdate:modelValue": p[2] || (p[2] = (h) => o.value = h),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [Nf, o.value]
          ])
        ]),
        v("ul", r6, [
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
              v("span", s6, q(h.title), 1),
              v("span", a6, q(h.category), 1)
            ], 42, i6)
          ]))), 128)),
          a.value.length ? K("", !0) : (y(), N("li", l6, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), c6 = ["aria-label"], d6 = { class: "wf-pp-head" }, f6 = { class: "wf-pp-title" }, p6 = { class: "wf-pp-sec-label" }, h6 = { class: "wf-pp-step-list" }, v6 = ["onClick"], g6 = { class: "wf-pp-action-label" }, m6 = { class: "wf-pp-conn-to" }, y6 = { class: "wf-pp-conn-map" }, w6 = ["onClick"], b6 = { class: "wf-pp-action-label" }, k6 = { class: "wf-pp-sec-label" }, _6 = ["onClick"], $6 = { class: "wf-pp-action-label" }, E6 = {
  key: 2,
  class: "wf-pp-empty"
}, x6 = /* @__PURE__ */ Se({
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
    return Ge(() => window.addEventListener("keydown", u)), ot(() => window.removeEventListener("keydown", u)), (d, p) => (y(), N(de, null, [
      v("div", {
        class: "wf-port-pop-backdrop",
        onClick: p[0] || (p[0] = (h) => r("close"))
      }),
      v("div", {
        class: Ee(["wf-port-pop", [`wf-port-pop--${e.tone}`, `wf-port-pop--caret-${e.caretSide}`]]),
        role: "dialog",
        "aria-label": `${e.portLabel} port connection`,
        style: Ye({ left: `${e.left}px`, top: `${e.top}px` }),
        onClick: p[7] || (p[7] = Ae(() => {
        }, ["stop"]))
      }, [
        v("div", d6, [
          v("div", f6, [
            v("span", {
              class: Ee(["wf-pp-badge", `wf-pp-badge--${e.tone}`])
            }, q(e.portLabel), 3),
            v("span", null, q(s.value ? "Port Connection" : "Connect / Add Step"), 1)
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
          v("div", p6, [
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
          v("div", h6, [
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
              v("span", g6, q(h.title), 1)
            ], 8, v6))), 128))
          ])
        ], 64)) : s.value ? (y(), N(de, { key: 1 }, [
          (y(!0), N(de, null, Te(e.connections, (h) => (y(), N("div", {
            key: h.edgeId,
            class: "wf-pp-conn"
          }, [
            v("div", m6, "→ " + q(h.targetTitle), 1),
            v("div", y6, q(h.mappingSummary), 1)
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
            v("span", null, "Jump to “" + q(s.value.targetTitle) + "”", 1)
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
            v("span", null, q(a.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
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
            v("span", null, "Disconnect " + q(e.portLabel) + " edge", 1)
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
              v("span", b6, "Route to " + q(h.title), 1)
            ], 8, w6))), 128))
          ], 64)) : K("", !0),
          e.quickSteps.length && !e.readOnly ? (y(), N(de, { key: 1 }, [
            v("div", k6, "Or add a new step on " + q(e.portLabel), 1),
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
              v("span", $6, "+ Add " + q(h.title), 1)
            ], 8, _6))), 128))
          ], 64)) : K("", !0),
          e.readOnly ? (y(), N("p", E6, "This port is not connected in this run.")) : K("", !0)
        ], 64))
      ], 14, c6)
    ], 64));
  }
}), S6 = ["title"], C6 = {
  key: 0,
  class: "wf-err-code"
}, N6 = { class: "wf-body" }, I6 = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, T6 = ["x1", "x2"], M6 = ["y1", "y2"], O6 = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, A6 = {
  key: 3,
  class: "wf-empty-canvas"
}, R6 = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, D6 = { class: "wf-run-fail-strip-txt" }, P6 = { key: 0 }, L6 = {
  key: 7,
  class: "wf-canvas-loading"
}, B6 = /* @__PURE__ */ Se({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, r = n.workflowId, o = If(n.model), i = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = t;
    return (c, u) => (y(), N("div", {
      ref_key: "rootEl",
      ref: i,
      class: Ee(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[25] || (u[25] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      F(f(Wf), { group: "node-delete" }),
      F(j5, {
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
      f(o).publishedRunOpen ? (y(), ce(wP, {
        key: 0,
        "workflow-id": f(r),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : K("", !0),
      f(o).connectionsOpen ? (y(), ce(n6, {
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
      f(o).runsOpen ? (y(), ce(P3, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : K("", !0),
      f(o).simOpen ? (y(), ce(HL, {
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
      f(o).historyOpen ? (y(), ce(hP, {
        key: 4,
        "workflow-id": f(r),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : K("", !0),
      f(o).addTriggerOpen ? (y(), ce($P, {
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
      f(o).dropPicker ? (y(), ce(u6, {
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
          style: Ye({ left: f(o).paneMenu.x + "px", top: f(o).paneMenu.y + "px" })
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
      F(f(sw), { position: "top-center" }),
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
            severity: f(Po)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Po)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Po)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(fi)(f(o).viewingRun.run_id)} · ${f(io)(f(Uo)(f(o).viewingRun))} · started ${f(rn)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + q(f(fi)(f(o).viewingRun.run_id)) + " · " + q(f(io)(f(Uo)(f(o).viewingRun))) + " · started " + q(f(rn)(f(o).viewingRun.started_at)) + " — read-only.", 9, S6),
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
        pt: { content: { class: "wf-err-content" } },
        severity: "error",
        closable: "",
        onClose: u[10] || (u[10] = (d) => f(o).error = "")
      }, {
        default: se(() => [
          v("span", null, q(f(o).errorView.message), 1),
          f(o).errorView.code ? (y(), N("span", C6, q(f(o).errorView.code), 1)) : K("", !0)
        ]),
        _: 1
      })) : K("", !0),
      v("div", N6, [
        f(o).paletteOpen && !f(o).viewingRun ? (y(), ce(OD, {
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
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (y(), N("svg", I6, [
            f(o).dragGuideScreen.x != null ? (y(), N("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, T6)) : K("", !0),
            f(o).dragGuideScreen.y != null ? (y(), N("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, M6)) : K("", !0)
          ])) : K("", !0),
          F(f(rh), {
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
              F(f(pv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              F(f(LM), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? K("", !0) : (y(), ce(f(wD), {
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
          f(o).dragHudText ? (y(), N("div", O6, q(f(o).dragHudText), 1)) : K("", !0),
          f(o).portPopoverModel ? (y(), ce(x6, {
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
          f(o).isEmpty ? (y(), N("div", A6, [...u[30] || (u[30] = [
            gy('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : K("", !0),
          f(o).viewingRun && f(o).failedNode ? (y(), N("div", R6, [
            F(f(re), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", D6, [
              v("strong", null, q(f(o).failedNodeTitle), 1),
              u[31] || (u[31] = ge(" failed", -1)),
              f(o).failedReason ? (y(), N("span", P6, ": " + q(f(o).failedReason), 1)) : K("", !0),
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
            style: Ye({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            F(f(re), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, q(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : K("", !0),
          (y(!0), N(de, null, Te(f(o).autoMapAnchored, (d) => (y(), ce(O5, {
            key: d.id,
            entry: d.entry,
            style: Ye({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (p) => f(o).measureAuto(d.id, p),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (y(), ce(w5, {
            key: f(o).pendingEdge.id,
            "workflow-id": f(r),
            edge: f(o).pendingEdge,
            "available-steps": f(o).availableSteps,
            style: Ye({ left: f(o).pendingAnchor.left + "px", top: f(o).pendingAnchor.top + "px", visibility: f(o).pendingOverlaySize ? "visible" : "hidden", "--wf-overlay-max-height": f(o).pendingAnchor.maxHeight + "px" }),
            onMeasure: f(o).measurePending,
            onAccept: f(o).acceptPending,
            onSuggestNode: f(o).showSuggestedNode,
            onOpenMapper: f(o).openPendingMapper,
            onDismiss: f(o).dismissPending
          }, null, 8, ["workflow-id", "edge", "available-steps", "style", "onMeasure", "onAccept", "onSuggestNode", "onOpenMapper", "onDismiss"])) : K("", !0),
          f(o).loading ? (y(), N("div", L6, [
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
        f(o).narrowEditor ? (y(), ce(f(iw), {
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
            f(o).viewingRun ? (y(), ce(df, {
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
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "onClose", "onExitRun", "onTogglePin"])) : f(o).hasSelection ? (y(), ce(hf, {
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
          f(o).panelOpen && f(o).viewingRun ? (y(), ce(df, {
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
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "onClose", "onExitRun", "onTogglePin"])) : f(o).panelOpen && f(o).hasSelection ? (y(), ce(hf, {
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
}), V6 = /* @__PURE__ */ Se({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = X(""), i = X(""), s = X(!1), a = j(() => (n.workflowTitle || "").trim() || o.value), l = j(() => (n.workflowFolder || "").trim() || i.value), c = new VN(), u = X(0), d = X(!0), p = X(""), h = ht(null), w = ht(null);
    let b = 0;
    function g(ue = null) {
      b += 1;
      const pe = Nn.value?.getRootNode();
      h.value = pe?.activeElement instanceof HTMLElement ? pe.activeElement : null, w.value = ue ?? Nn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function $() {
      const ue = b, pe = h.value, me = w.value ?? Nn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await qe();
      const Ve = Nn.value?.getRootNode();
      await jf({
        root: Ve ?? null,
        target: pe,
        fallback: me,
        isCurrent: () => ue === b
      }) && (b += 1, h.value = null, w.value = null);
    }
    const C = ht([]), E = ht([]), m = X(/* @__PURE__ */ new Map()), S = X(Wd(n.workflowId));
    Ne(() => n.workflowId, (ue) => {
      S.value = Wd(ue);
    });
    const _ = j(() => new Set(Object.keys(S.value)));
    function V(ue, pe) {
      const me = { ...S.value };
      ue in me && pe === void 0 || ue in me && pe !== void 0 && JSON.stringify(me[ue]) === JSON.stringify(pe) ? delete me[ue] : me[ue] = pe, S.value = me, eM(n.workflowId, me), wt();
    }
    const I = X(null), A = X(null), D = j(() => A.value ? `${A.value.nodeId}:${A.value.portId}` : null);
    function R() {
      A.value && (A.value = null, wt());
    }
    function M(ue) {
      I.value !== ue && (I.value = ue, wt());
    }
    const H = X(""), k = X({ x: null, y: null }), T = j(() => (u.value, c.doc.direction)), x = X([]), L = X([]), B = X(!0), W = j(() => {
      const ue = /* @__PURE__ */ new Map();
      for (const pe of x.value) {
        const me = String(pe.kind);
        pe.ref || me === "start" || me === "finish" || me === "error" || ue.has(me) || ue.set(me, pe.title);
      }
      return [...ue].map(([pe, me]) => ({ kind: pe, title: me }));
    }), J = X(Pf()), ie = X(""), fe = Zy(), Z = Ff();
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
    } = wT(), {
      selectedNode: we,
      selectedEdge: ae,
      selectedNote: O,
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
      removeEdge: rt,
      removeSelectedNote: dt,
      deleteSelection: vo
    } = yT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!ee.value,
      apply: (ue) => _r(ue),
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
          message: `Delete “${Je(ue.title, ue.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: "Delete step",
          accept: pe
        });
      }
    });
    function Wn(ue) {
      R(), oe(ue);
    }
    function xn(ue) {
      R(), ye(ue);
    }
    function un() {
      R(), $e();
    }
    function cn(ue, pe, me) {
      const Ve = `${ue}:${pe}`;
      if (D.value === Ve) {
        R();
        return;
      }
      c.doc.nodes[ue] && z("node", ue), A.value = { nodeId: ue, portId: pe, rect: me }, wt();
    }
    on(uh, {
      activePortKey: D,
      hoveredNodeId: I,
      onPortClick: cn,
      onNodeHover: M
    });
    const {
      publishBusy: Sn,
      publishedVersion: Cn,
      exportBusy: us,
      loadPublishedState: cs,
      exportDefinition: mr,
      definitionEditSeq: yr,
      doPublish: ds
    } = xT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: p,
      notice: ie,
      historyOpen: U,
      publishIssues: m,
      rebuild: wt,
      select: z,
      published: (ue) => r("published", { kind: "flow", id: n.workflowId, version: ue })
    }), fs = { wfNode: pt(ch), wfNote: pt(Nh), wfFrame: pt(Ih), wfContainer: pt(Th) }, Gt = { "mapping-completeness": pt(Mh) }, dn = `wf-${n.workflowId}`, { fitView: Yt, screenToFlowCoordinate: go, getViewport: mo, onNodesInitialized: wr, findNode: ps, getSelectedNodes: ve } = He(dn), ne = X(0);
    function he() {
      if (ne.value++, !A.value) return;
      const ue = Nn.value, pe = A.value, me = ue?.querySelector(
        `[data-id="${CSS.escape(pe.nodeId)}"] [data-port-id="${CSS.escape(pe.portId)}"]`
      );
      if (!me) return;
      const Ve = me.getBoundingClientRect();
      Ve.width > 0 && Ve.height > 0 && (A.value = {
        ...pe,
        rect: { left: Ve.left, top: Ve.top, right: Ve.right, bottom: Ve.bottom, width: Ve.width, height: Ve.height }
      });
    }
    let Ke = !1;
    wr(() => {
      Ke || d.value || (Ke = !0, qe(() => Yt(Er())));
    });
    const st = bT({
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
    } = st, ag = j(() => {
      u.value;
      const ue = we.value;
      if (!ue) return [];
      const pe = Vt(ue);
      return Object.values(c.doc.edges).filter((me) => me.source_id === ue.id).map((me) => {
        const Ve = c.doc.nodes[me.target_id], at = me.source_port || "", Et = Rt(at) ? "Failed" : pe.find((ft) => ft.id === at)?.label || (ue.kind === "start" ? "Start" : "Result");
        return {
          edgeId: me.id,
          portId: at,
          portLabel: Et,
          targetId: me.target_id,
          targetTitle: Ve ? Je(Ve.title, Ve.ref) : me.target_id,
          tone: Mi(me.source_port, Ve?.kind)
        };
      });
    }), lg = j(() => !!we.value && we.value.id in S.value), ug = j(() => we.value ? S.value[we.value.id] : void 0), yu = j(() => {
      u.value;
      const ue = we.value;
      if (!ue) return null;
      const pe = Object.values(c.doc.edges).filter((me) => me.target_id === ue.id);
      return pe.length && c.doc.nodes[pe[0].source_id] || null;
    }), cg = j(() => {
      const ue = yu.value;
      return ue ? Je(ue.title, ue.ref) : "";
    }), dg = j(() => {
      const ue = yu.value;
      return ue && ue.id in S.value ? S.value[ue.id] : void 0;
    }), fg = j(() => {
      u.value, ne.value;
      const ue = A.value;
      if (!ue) return null;
      const pe = c.doc.nodes[ue.nodeId];
      if (!pe) return null;
      const me = wo.value?.getBoundingClientRect(), Ve = Vt(pe), at = Rt(ue.portId) ? "Failed" : Ve.find((Fe) => Fe.id === ue.portId)?.label || (pe.kind === "start" ? "Start" : "Result"), Et = Zl(ue.portId, pe.kind === "start" ? "start" : void 0), ft = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === ue.nodeId && (Fe.source_port || "") === ue.portId).map((Fe) => {
        const pn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: pn ? Je(pn.title, pn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Rt(ue.portId) ? "code, message → error" : "Pass-through"
        };
      }), Xt = new Set(ft.map((Fe) => Fe.targetId)), In = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== ue.nodeId && Fe.kind !== "start" && !Xt.has(Fe.id)).sort((Fe, pn) => {
        const ey = Rt(ue.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, ty = Rt(ue.portId) ? pn.kind === "error" ? 0 : pn.kind === "finish" ? 1 : 2 : pn.kind === "finish" ? 0 : pn.kind === "error" ? 2 : 1;
        return ey - ty;
      }).slice(0, 4).map((Fe) => ({
        nodeId: Fe.id,
        title: Je(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || Ho(Fe.kind, Fe.ref).icon
      })), bo = x.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error").slice(0, 6), fn = 260, ko = 260, ks = me ? ue.rect.right - me.left + 20 : ue.rect.right + 20, Sr = me ? ue.rect.top - me.top - 42 : ue.rect.top - 42, Cr = me ? me.width : window.innerWidth, Nr = me ? me.height : window.innerHeight;
      let Yn = ks, _o = "left";
      Yn + fn > Cr - 14 && (Yn = Math.max(12, (me ? ue.rect.left - me.left : ue.rect.left) - fn - 20), _o = "right");
      const Ir = Math.max(12, Math.min(Nr - ko - 14, Sr));
      return {
        nodeId: ue.nodeId,
        portId: ue.portId,
        portLabel: at,
        tone: Et,
        connections: ft,
        routeTargets: In,
        quickSteps: bo,
        left: Yn,
        top: Ir,
        caretSide: _o
      };
    });
    function pg(ue) {
      R(), c.doc.nodes[ue] && z("node", ue);
    }
    function hg(ue) {
      R(), c.doc.edges[ue] && z("edge", ue);
    }
    function vg(ue) {
      rt(ue), wt();
    }
    function gg(ue) {
      const pe = A.value;
      if (!pe) return;
      const me = c.doc.nodes[pe.nodeId], Ve = me ? Vt(me) : [], at = Ve.length > 1 || (Ve[0]?.id ?? "") !== "", Et = pe.portId || (at ? Ve[0]?.id : T.value === "LR" ? "out-right" : "out-bottom");
      xr({
        source: pe.nodeId,
        sourceHandle: Et || null,
        target: ue,
        targetHandle: null
      }), R();
    }
    function mg(ue, pe) {
      const me = A.value;
      if (!me) return;
      const Ve = _n(c.doc, T.value), at = Ve[me.nodeId] || { x: 120, y: 120 };
      if (pe && c.doc.edges[pe]) {
        const Et = c.doc.edges[pe], ft = Ve[Et.target_id] || { x: at.x, y: at.y + 160 }, Xt = { x: Math.round((at.x + ft.x) / 2), y: Math.round((at.y + ft.y) / 2) };
        $r(ue, Xt, { edge: pe });
      } else {
        const Et = { x: at.x + (Rt(me.portId) ? 280 : 0), y: at.y + 140 }, ft = $r(ue, Et), Xt = c.doc.nodes[me.nodeId], In = Xt ? Vt(Xt) : [], bo = In.length > 1 || (In[0]?.id ?? "") !== "", fn = me.portId || (bo ? In[0]?.id : T.value === "LR" ? "out-right" : "out-bottom");
        xr({
          source: me.nodeId,
          sourceHandle: fn || null,
          target: ft,
          targetHandle: null
        });
      }
      R();
    }
    function wt(ue = !1) {
      Vy(c.doc.nodes, x.value);
      const pe = J.value.active || !!ee.value, me = ov(
        c.doc,
        pe ? J.value : void 0,
        T.value,
        m.value,
        !!ee.value,
        {
          pinnedOutputIds: _.value,
          focusNodeId: I.value,
          focusPortKey: D.value
        }
      );
      Fg(new Set(me.flowEdges.map((Ve) => String(Ve.id)))), zg(me.flowEdges), C.value = me.flowNodes, E.value = me.flowEdges, u.value++, ue && qe(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Yt(Er());
        } catch {
        }
      })));
    }
    let yo = null, hs = !1, vs = !1, jn = null, br = "";
    const kr = X(!1);
    async function yg() {
      try {
        if (!jn) {
          const pe = await Tf("/api/v1/user/me"), me = ci(pe.user), Ve = String(me.id || me.email || "");
          if (!Ve) throw new Error("Unable to identify the Workflow editor session.");
          br = `${Ve}:${n.workflowId}`, await qN(br), jn = new UN(Ve, n.workflowId, localStorage);
        }
        const ue = await Df(n.workflowId);
        if (c.reset(ue), !kr.value) {
          const pe = jn.read(c.doc);
          jn.write(pe), kr.value = !0, WN(br, Gn);
          for (const me of pe) Gn(me);
        }
        m.value = /* @__PURE__ */ new Map(), p.value = "", wt(vs), vs = !1;
      } catch (ue) {
        p.value = We(ue, "Couldn’t load this Workflow.");
      }
    }
    function gs(ue = !1) {
      return vs ||= ue, yo ? (hs = !0, yo) : (yo = (async () => {
        d.value = !0;
        do
          hs = !1, await yg();
        while (hs);
        d.value = !1, yo = null;
      })(), yo);
    }
    async function wg() {
      try {
        const pe = (await Sl()).find((me) => me.id === n.workflowId);
        if (!pe) return;
        pe.title && (o.value = pe.title), (pe.breadcrumb || pe.parent_name) && (i.value = pe.breadcrumb || pe.parent_name || ""), s.value = pe.has_draft_changes === !0;
      } catch {
      }
    }
    Ge(() => {
      wg();
    });
    const Gn = FN({
      checkpoint: (ue) => {
        if (!jn) throw new Error("Workflow edits are not ready to save.");
        jn.write(ue);
      },
      engine: c,
      request: async (ue) => {
        const pe = await Rf(n.workflowId, ue);
        return p.value = "", pe;
      },
      rebuild: wt,
      recover: async (ue) => {
        const pe = We(ue, "Couldn’t save the change.");
        await gs(), p.value = pe;
      }
    });
    jN(Gn, () => br);
    async function wu(ue) {
      await Gn.flush() && ue();
    }
    async function _r(ue, pe = !1) {
      if (ee.value) {
        p.value = "Exit run view to edit this Workflow.";
        return;
      }
      if (ue.length) {
        if (!kr.value) {
          p.value = "Wait for Workflow edits to finish loading.";
          return;
        }
        try {
          await Gn(ue, pe);
        } catch (me) {
          p.value = We(me, "Couldn’t preserve the pending change.");
        }
      }
    }
    async function bu(ue) {
      if (!ee.value && !(ue === "undo" && !c.doc.canUndo) && !(ue === "redo" && !c.doc.canRedo))
        try {
          if (!await Gn.flush()) return;
          c.applyResponse(await (ue === "undo" ? Fy : zy)(n.workflowId)), wt(), await gs();
        } catch (pe) {
          p.value = We(pe, ue === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let ku = async () => !1;
    const { canvasEl: wo, placeItem: $r, placeNote: _u, placeFrame: $u, onDrop: bg, onDragOver: kg } = fT({
      engine: c,
      layoutDir: T,
      apply: _r,
      select: z,
      catalog: x,
      getViewport: mo,
      screenToFlowCoordinate: go
    }), { onNodeDragStop: _g, runAutoLayout: $g, toggleDir: Eg, fit: Eu } = MT({
      engine: c,
      layoutDir: T,
      viewingRun: ee,
      canvasEl: wo,
      apply: _r,
      prepareCanvasAction: () => ku(),
      fitView: Yt,
      canvasFitOptions: Er
    });
    function xg(ue) {
      const pe = ue.node;
      if (!pe) return;
      R();
      const me = c.doc.nodes[String(pe.id)], Ve = me ? Je(me.title, me.ref) : String(pe.id), at = Math.round(pe.position.x), Et = Math.round(pe.position.y);
      H.value = `Dragging “${Ve}” · x: ${at}, y: ${Et}`;
      const ft = mo(), Xt = me ? Ut(me) : { width: 268, height: 96 }, In = pe.position.x + Xt.width / 2, bo = pe.position.y + Xt.height / 2;
      let fn = null, ko = null;
      const ks = _n(c.doc, T.value);
      for (const [Sr, Cr] of Object.entries(ks)) {
        if (Sr === String(pe.id)) continue;
        const Nr = c.doc.nodes[Sr];
        if (!Nr) continue;
        const Yn = Ut(Nr), _o = Cr.x + Yn.width / 2, Ir = Cr.y + Yn.height / 2;
        fn == null && Math.abs(In - _o) <= 10 && (fn = _o * ft.zoom + ft.x), ko == null && Math.abs(bo - Ir) <= 10 && (ko = Ir * ft.zoom + ft.y);
      }
      k.value = { x: fn, y: ko };
    }
    function Sg(ue) {
      H.value = "", k.value = { x: null, y: null }, _g(ue);
    }
    function Er(ue = 250) {
      const pe = wo.value?.getBoundingClientRect().width || 0, me = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return lv(ue, pe > 0 && pe <= 640 ? 0.04 : 0.14, me);
    }
    const {
      connectStatus: Cg,
      connectMessage: Ng,
      connectXY: Ig,
      connectLineStyle: Tg,
      isValidConnection: Mg,
      onConnect: xr,
      onConnectEnd: Og,
      onCanvasMouseMove: Ag,
      pendingEdge: xu,
      autoMapped: Rg,
      intentRev: Dg,
      dismissPending: Su,
      acceptPending: Pg,
      openPendingMapper: Lg,
      dismissAutoMapped: Bg,
      openAutoMapped: Vg,
      clearIntentOverlays: ms,
      pruneIntent: Fg,
      decorateEdges: zg
    } = iT({
      engine: c,
      apply: _r,
      select: z,
      layoutDir: T,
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
    } = AT({
      engine: c,
      revision: u,
      layoutDir: T,
      clearIntentOverlays: ms,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: $,
      onConnect: xr
    }), {
      pendingOverlaySize: Kg,
      pendingAnchor: Zg,
      autoMapAnchored: Jg,
      connectHintPosition: Qg,
      measurePending: em,
      measureAuto: tm
    } = VT({
      engine: c,
      flowNodes: C,
      canvasEl: wo,
      findNode: ps,
      getViewport: mo,
      revision: u,
      viewportRevision: ne,
      intentRevision: Dg,
      pendingEdge: xu,
      autoMapped: Rg,
      connectXY: Ig,
      rebuild: wt
    }), {
      runsOpen: ys,
      runRows: nm,
      runsLoading: om,
      runsError: rm,
      simOpen: ws,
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
      viewRun: Cu,
      openSim: vm,
      closeSim: gm,
      rerunSameInput: mm,
      onSimInput: ym,
      onSimValid: wm,
      runSimulate: bm
    } = gT({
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
    } = TT({
      workflowId: n.workflowId,
      shareOpen: _e,
      shareHost: Oe,
      historyOpen: U,
      addTriggerOpen: le,
      runsOpen: ys,
      simOpen: ws,
      publishedVersion: Cn,
      error: p,
      clearIntentOverlays: ms,
      rememberOverlayInvoker: g,
      restoreOverlayFocusFallback: $,
      openRunDialog: vm,
      closeSim: gm,
      toggleRunsPanel: hm
    }), bs = X(!1);
    function Tm(ue = null) {
      !Cn.value || ee.value || (ms(), g(ue), bs.value = !0, U.value = !1, ys.value = !1, ws.value = !1, le.value = !1);
    }
    function Mm() {
      bs.value = !1, $();
    }
    const { rootEl: Nn, onKeyDown: Om, focusPaletteSearch: Am } = vT({
      deleteSelection: vo,
      runHistory: bu,
      paletteOpen: G,
      hasSelection: P,
      clearSelection: Q,
      fit: () => Eu(),
      zoomSelection: () => {
        const ue = ve.value.map((pe) => pe.id);
        ue.length && Yt({ nodes: ue, padding: 0.4, duration: 200, maxZoom: 1.2 });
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
    } = RT({
      viewingRun: ee,
      paletteOpen: G,
      screenToFlowCoordinate: go,
      placeItem: $r,
      placeNote: _u,
      placeFrame: $u,
      focusPaletteSearch: Am,
      onConnect: xr,
      settleConnectHint: Og
    }), Nu = mT({
      rootEl: Nn,
      panelOpen: Y,
      paletteOpen: G,
      hasSelection: P,
      viewingRun: ee,
      reframe: () => {
        try {
          Yt(Er(180));
        } catch {
        }
      }
    }), { narrow: Gm, inspectorVisible: Ym, togglePalette: Xm, openInspector: Km, closeInspector: Zm } = Nu;
    ku = Nu.prepareCanvasAction;
    function Jm(ue) {
      const pe = x.value.find((me) => !me.ref && String(me.kind) === ue);
      Su(), G.value = !0, ie.value = pe ? `Suggested step: ${pe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let Iu = "";
    Ne(d, async (ue) => {
      const pe = n.runId || "";
      if (!(ue || !pe || pe === Iu || p.value)) {
        Iu = pe;
        try {
          const { run: me } = await Kr(n.workflowId, pe);
          Cu(me);
        } catch (me) {
          p.value = We(me, "Couldn’t load this run.");
        }
      }
    }), JT({
      workflowId: n.workflowId,
      engine: c,
      catalog: x,
      catalogErrors: L,
      catalogLoading: B,
      load: gs,
      loadPublishedState: cs,
      rebuild: wt
    });
    const Qm = If({
      rootEl: Nn,
      canvasEl: wo,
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
      layoutDir: T,
      runsOpen: ys,
      simBusy: im,
      publishedVersion: Cn,
      exportBusy: us,
      historyOpen: U,
      publishBusy: Sn,
      publishedRunOpen: bs,
      openPublishedRun: Tm,
      closePublishedRun: Mm,
      togglePalette: Xm,
      runHistory: bu,
      fit: Eu,
      runAutoLayout: $g,
      toggleDir: Eg,
      openConnections: Gg,
      toggleRuns: Nm,
      openAddTrigger: Em,
      openShare: km,
      openSim: Sm,
      exportDefinition: mr,
      toggleHistory: _m,
      doPublish: ds,
      connectionsOpen: Hg,
      connectionSources: Ug,
      connectionTargets: qg,
      connectionEdges: Wg,
      connectionTargetHandle: jg,
      removeEdge: rt,
      closeConnections: Yg,
      createConnection: Xg,
      runRows: nm,
      runsLoading: om,
      runsError: rm,
      viewRun: Cu,
      closeRuns: Im,
      simOpen: ws,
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
      definitionEditSeq: yr,
      closeHistory: $m,
      addTriggerOpen: le,
      closeAddTrigger: xm,
      shareOpen: _e,
      dropPicker: zm,
      catalog: x,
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
      catalogLoading: B,
      catalogErrors: L,
      placeItem: $r,
      placeNote: _u,
      placeFrame: $u,
      onDrop: bg,
      onDragOver: kg,
      onCanvasMouseMove: Ag,
      flowId: dn,
      flowNodes: C,
      flowEdges: E,
      nodeTypes: fs,
      edgeTypes: Gt,
      connectLineStyle: Tg,
      isValidConnection: Mg,
      onNodeClick: Wn,
      onEdgeClick: xn,
      onPaneClick: un,
      onPaneContextMenu: Dm,
      onNodeContextMenu: Pm,
      onConnectStart: Hm,
      onConnect: Um,
      onConnectEnd: qm,
      onNodeDrag: xg,
      onNodeDragStop: Sg,
      onViewportMove: he,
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
      pendingEdge: xu,
      pendingAnchor: Zg,
      availableSteps: W,
      pendingOverlaySize: Kg,
      measurePending: em,
      acceptPending: Pg,
      showSuggestedNode: Jm,
      openPendingMapper: Lg,
      dismissPending: Su,
      loading: d,
      documentReady: kr,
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
      selectedNote: O,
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
      togglePinOutput: V,
      select: z,
      portPopoverModel: fg,
      closePortPopover: R,
      portJumpToNode: pg,
      portEditEdge: hg,
      portDisconnectEdge: vg,
      portConnectExisting: gg,
      portInsertStep: mg,
      dragHudText: H,
      dragGuideScreen: k
    });
    return (ue, pe) => (y(), ce(B6, {
      "workflow-id": n.workflowId,
      model: f(Qm),
      onBack: pe[0] || (pe[0] = (me) => wu(() => r("back"))),
      onOpenWorkflow: pe[1] || (pe[1] = (me) => wu(() => r("open-workflow", me)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), F6 = { class: "wfp" }, z6 = {
  key: 0,
  class: "wfp-state"
}, H6 = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, U6 = /* @__PURE__ */ Se({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: pt(ch), wfNote: pt(Nh), wfFrame: pt(Ih), wfContainer: pt(Th) }, r = { "mapping-completeness": pt(Mh) }, o = `wf-preview-${t.workflowId}`, { fitView: i, onNodesInitialized: s } = He(o);
    s(() => {
      i(lv(0));
    });
    const a = ht([]), l = ht([]), c = X(!0), u = X("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const p = Vh(await Df(t.workflowId)), h = ov(p);
        a.value = h.flowNodes, l.value = h.flowEdges;
      } catch (p) {
        u.value = p instanceof Error ? p.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (p, h) => (y(), N("div", F6, [
      c.value ? (y(), N("div", z6, [
        F(f(re), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = ge(" Loading workflow…", -1))
      ])) : u.value ? (y(), N("div", H6, q(u.value), 1)) : (y(), ce(f(rh), {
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
          F(f(pv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), q6 = /* @__PURE__ */ Se({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = kf(), n = ny(), r = X(null), o = X("");
    Ne(
      () => t.value?.route,
      () => {
        r.value = null;
      }
    );
    const i = j(() => r.value ?? t.value?.route ?? ""), s = j(() => i.value.replace(/^\//, "").split("/")), a = j(() => s.value[1] === "return" ? decodeURIComponent(s.value[2] || "") : ""), l = j(() => {
      const b = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(i.value.trim()), g = b ? b[1] : "";
      return g && g !== "/" ? g : "";
    }), c = j(() => s.value[1] === "runs" ? decodeURIComponent(s.value[2] || "") : "");
    function u(b, g) {
      g !== void 0 ? o.value = g : b || (o.value = ""), r.value = b, n("navigate", { route: b });
    }
    function d() {
      a.value ? n("navigate", { route: a.value }) : u("");
    }
    function p() {
      a.value && n("navigate", { route: a.value });
    }
    const h = X(null), w = j(() => t.value?.mode === "preview");
    return (b, g) => (y(), N("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      w.value && l.value ? (y(), ce(U6, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (y(), ce(V6, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: p
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (y(), ce(O0, {
        key: 2,
        onOpen: g[0] || (g[0] = ($, C) => u($, C))
      }))
    ], 512));
  }
}), W6 = {
  install(e) {
    e.use(ry), e.use(iy);
  }
}, MB = {
  rootComponent: q6,
  plugins: [oy, W6]
};
export {
  MB as mountConfig
};
