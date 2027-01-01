import { u as tp, b as np, a as pw, P as hw } from "./wc-runtime-BGqR6wyP.js";
import vw from "primevue/confirmationservice";
import gw from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as rt, defineComponent as Ce, ref as G, nextTick as ze, openBlock as w, createElementBlock as C, normalizeStyle as Ge, renderSlot as Ye, createCommentVNode as Y, computed as q, onMounted as je, onUpdated as mw, createElementVNode as v, createVNode as V, unref as f, normalizeClass as _e, toDisplayString as j, withCtx as ae, withModifiers as Re, Fragment as de, renderList as Oe, createTextVNode as me, withKeys as nt, createBlock as ue, withDirectives as Vt, createPropsRestProxy as yw, toRef as De, getCurrentScope as op, inject as Tt, effectScope as ip, provide as an, getCurrentInstance as jn, useAttrs as Dl, mergeProps as Ho, Teleport as ww, useSlots as rp, onUnmounted as bw, reactive as Pl, onScopeDispose as er, resolveDynamicComponent as kn, onBeforeMount as kw, shallowRef as vt, isMemoSame as _w, toValue as Le, isRef as Ll, toRefs as $w, customRef as Ew, resolveComponent as sp, h as qe, markRaw as ht, readonly as xw, watchEffect as ap, normalizeProps as Sw, vShow as Mo, vModelText as pr, proxyRefs as lp, createStaticVNode as Cw } from "vue";
import { on as Qn, api as vo, loadByTagName as jr, host as up } from "@wippy-fe/proxy";
import { v as Nw, l as Iw } from "./cutTitle-6veEhyuz.js";
import ct from "primevue/inputtext";
import ye from "primevue/button";
import Xe from "primevue/message";
import nc from "primevue/skeleton";
import Ut from "primevue/dialog";
import { Icon as se } from "@iconify/vue";
import { p as Mw, a as hr, s as Tw, g as cp, h as We, i as Uo, b as dp, c as Lt, F as qt, o as Gr, d as fp, k as qo, e as hi, f as pp, K as dt, r as Ow, C as Aw, j as Ds, l as Rw, m as oc, n as Dw, B as Pw } from "./node-policy-DPNYAcJ6.js";
import { n as zn, s as Bl, a as Lw, u as Bw, c as Vw, d as Fw, l as Vl, b as zw, e as ic, f as hp, g as Hw, h as rc, i as sc, t as Uw, j as Fl, k as Yr, m as zl, o as qw, p as ac, _ as Ww, q as jw, r as Gw, v as Yw, w as Xw, x as Kw, y as Zw, z as Jw, A as vp } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as Gt, a as vr, b as ao, c as Hl, f as Ul, i as Qw, s as eb, d as lc, e as uc, g as gp, h as mp, p as cc, n as tb, j as Lo, k as Wo, l as gr, m as yp, o as nb, q as ob, t as wp, u as ib, v as dc } from "./run-gone-BgAa8l9C.js";
import bp from "primevue/iconfield";
import kp from "primevue/inputicon";
import zt from "primevue/select";
import mr from "primevue/selectbutton";
import xt from "primevue/progressspinner";
import $t from "primevue/tag";
import rb from "primevue/fileupload";
import ql from "primevue/textarea";
import { useConfirm as _p } from "primevue/useconfirm";
import { useToast as sb } from "primevue/usetoast";
import { g as fc, s as ab, l as Ja, _ as $p, a as lb, b as Eo, c as Wl, e as ub, d as pc } from "./RunGone.vue_vue_type_script_setup_true_lang-Dir-c1Pi.js";
import { p as cb, P as db, l as Ep, g as xp, a as fb, r as pb } from "./versions-CXDRgYPz.js";
import Sp from "primevue/confirmdialog";
import hb from "primevue/drawer";
import vb from "primevue/toast";
import hc from "primevue/tab";
import gb from "primevue/tablist";
import mb from "primevue/tabs";
import { _ as tr } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as yb } from "./errMsg-CxKGcp1F.js";
import { _ as jl, h as eo, A as vc } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-B-J-g8ZG.js";
import jo from "primevue/inputnumber";
import wb from "primevue/panel";
import bb from "primevue/buttongroup";
function xo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function kb(e, t) {
  return e;
}
function _b(e, t, n) {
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
      meta: kb(xo(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function $b(e, t) {
  const n = _b(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Eb(e, t, n, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function s(u, c) {
    const d = e.value.find((E) => t(E) === u), p = r.get(u), h = c?.job_id || p?.state.deletion_job_id || d?.deletion_job_id, g = p ? p.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((p || d?.deleting_at) && h === g || h && p?.superseded.has(h)) return;
    const b = {
      deleting_at: p?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, y = new Set(p?.superseded);
    for (const E of [p?.state.deletion_job_id, d?.deletion_job_id])
      E && E !== h && y.add(E);
    r.set(u, { state: b, superseded: y }), d && (Object.assign(d, b), d.deletion_job = void 0);
  }
  const a = Ne(() => e.value, (u, c = []) => {
    const d = u.filter((p) => !o.has(t(p)));
    for (const p of c)
      o.has(t(p)) || d.some((h) => t(h) === t(p)) || p.deleting_at && i?.(t(p));
    if (d.length !== u.length) {
      e.value = d;
      return;
    }
    for (const p of u) {
      p.deleting_at && p.deletion_job === void 0 && !c.includes(p) && (p.deletion_job = null);
      const h = r.get(t(p));
      if (h) {
        const b = p.deletion_job_id;
        p.deleting_at && b && b !== h.state.deletion_job_id && !h.superseded.has(b) && (h.state.deletion_job_id && h.superseded.add(h.state.deletion_job_id), h.state.deletion_job_id = b), b !== h.state.deletion_job_id && (p.deletion_job = void 0), Object.assign(p, h.state);
      }
      const g = c.find((b) => t(b) === t(p));
      p.deletion_job === void 0 && g?.deletion_job_id === p.deletion_job_id && (p.deletion_job = g?.deletion_job);
    }
  }, { immediate: !0 }), l = Qn("@message", (u) => {
    const c = $b(u);
    if (!c) return;
    const d = e.value.find((p) => t(p) === c.component_id);
    c.event === "component.deleted" ? (d && !o.has(c.component_id) && i?.(c.component_id), o.add(c.component_id), r.delete(c.component_id), e.value = e.value.filter((p) => t(p) !== c.component_id)) : d && s(c.component_id, { job_id: c.deletion_job_id });
  });
  return rt(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function Gl(e, t) {
  const n = zn(t), i = await Mw(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = hr(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return zn(r);
}
function gc(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function xb(e) {
  const t = gc(e), n = gc(t.document);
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
  const t = await cp(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return xb(t.flow);
}
async function Sb(e) {
  let t;
  try {
    t = (await vo.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const s = Tw(r);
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
async function Cp({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Ri(e?.activeElement ?? null) || (t && Ri(t) && t.focus(), !Ri(e?.activeElement ?? null) && n && Ri(n) && n.focus()), !0) : !1;
}
const Cb = "__ungrouped__", Nb = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function Ib(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function Mb(e) {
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
function Tb(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function Ob(e, t) {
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
function Ab(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const i = vr(n.status), o = n.started_at || n.finished_at || null, r = Gt(o, t), s = ao(n.status), a = Hl(n), l = Ob(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: i,
    icon: Nb[i],
    label: o ? r : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? r : "", l, a].filter(Boolean).join(" · ")
  };
}
function Rb(e, t = Date.now()) {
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
    labels: zn(e.labels),
    groupId: e.group_id ?? null,
    groupName: (e.group_name ?? "").trim(),
    groupColor: e.group_color ?? "slate",
    preview: e.preview ?? null,
    location: Tb(e),
    subline: Ib(n, i),
    status: Mb(e),
    lastRun: Ab(e, t),
    updated: e.updated_at ? Gt(e.updated_at, t) : "No edits"
  };
}
function Db(e, t = Date.now()) {
  return e.map((n) => Rb(n, t));
}
function Pb(e, t, n) {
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
    key: `folder:${Cb}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: r
  }), i;
}
function Lb(e) {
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
const Qa = "", Bb = "No label";
function Vb(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Bl(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function Np(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Bl(i, n)) ? e : [...e, n];
}
function Ip(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Bl(i, n)) : e;
}
function Fb(e) {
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
  return n.length && i.push({ key: Qa, header: Bb, rows: n }), i;
}
class zb {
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
}, Mp = {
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
function Tp(e, t) {
  return { type: He.NODE_UPDATE, body: { id: e, ...t } };
}
function mc(e) {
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
function el(e) {
  const t = { id: e.id || gt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: He.NOTE_ADD, body: t };
}
function Hb(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: He.NOTE_UPDATE, body: n };
}
function yc(e) {
  return { type: He.NOTE_REMOVE, body: { id: e } };
}
function _t(e, t, n, i, o) {
  const r = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(i) && i && (r.width = Math.round(i)), Number.isFinite(o) && o && (r.height = Math.round(o)), { type: He.LAYOUT_SET_POSITION, body: r };
}
function Ub(e) {
  return { type: He.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const wc = { type: "object", properties: {} };
function qb() {
  const e = gt(), t = gt();
  return [
    Go({ id: e, kind: "start", title: "Start", config: { input_schema: wc } }),
    _t(e, 240, 80),
    Go({ id: t, kind: "finish", title: "Finish", config: { output_schema: wc } }),
    _t(t, 240, 340)
  ];
}
const Wb = 2e3;
function bc(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), s = Math.min(Math.max(0, e.requestedWidth), r), a = e.align === "right" ? e.anchor.right - s : e.anchor.left, l = Math.max(t, Math.min(a, i - t - s)), u = Math.max(0, o - e.anchor.bottom - n - t), c = Math.max(0, e.anchor.top - n - t), d = u < e.requestedMaxHeight && c > u ? "above" : "below", p = d === "above" ? c : u, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), p)), g = Math.min(Math.max(0, e.panelHeight ?? h), h), b = d === "above" ? e.anchor.top - n - g : e.anchor.bottom + n, y = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - y.left),
    width: Math.round(s),
    maxHeight: h,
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
    zIndex: { default: Wb }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(null), r = G({ position: "fixed", visibility: "hidden" });
    function s() {
      const b = n.anchor, y = o.value;
      if (!b || !y) return;
      const E = b.getBoundingClientRect(), S = n.width === "anchor" ? Math.max(n.minWidth, E.width) : Math.max(n.minWidth, n.width), _ = {
        anchor: E,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: S,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, m = bc(_);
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
      const N = y.getBoundingClientRect(), $ = bc({
        ..._,
        containingBlockOrigin: { left: N.left, top: N.top },
        panelHeight: N.height
      }), T = {
        position: "fixed",
        left: `${$.left}px`,
        top: `${$.top}px`,
        width: `${$.width}px`,
        maxHeight: `${$.maxHeight}px`,
        "--anchored-panel-available-height": `${$.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      r.value = T;
    }
    let a = null, l = !1;
    function u() {
      l || !n.open || (l = !0, requestAnimationFrame(() => {
        l = !1, n.open && s();
      }));
    }
    function c() {
      typeof ResizeObserver > "u" || (a = new ResizeObserver(u), o.value && a.observe(o.value), n.anchor && a.observe(n.anchor));
    }
    function d() {
      a?.disconnect(), a = null, l = !1;
    }
    Ne(() => n.open, async (b) => {
      d(), b && (r.value = { position: "fixed", visibility: "hidden" }, await ze(), s(), c());
    }, { immediate: !0 });
    function p(b) {
      if (!n.open) return;
      const y = b.composedPath();
      o.value && y.includes(o.value) || n.anchor && y.includes(n.anchor) || i("update:open", !1);
    }
    function h(b) {
      !n.open || b.key !== "Escape" || (b.preventDefault(), b.stopImmediatePropagation(), i("update:open", !1));
    }
    function g() {
      n.open && s();
    }
    return document.addEventListener("click", p), document.addEventListener("keydown", h, !0), window.addEventListener("resize", g), window.addEventListener("scroll", g, !0), rt(() => {
      d(), document.removeEventListener("click", p), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", g), window.removeEventListener("scroll", g, !0);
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
}), jb = { class: "kx-head-icon" }, Gb = { class: "kx-head-text" }, Yb = { class: "wf-head-title-row" }, Xb = { class: "kx-head-actions" }, Kb = { class: "wf-view-lbl" }, Zb = {
  key: 0,
  class: "wf-filter-count"
}, Jb = { class: "wf-pop-head" }, Qb = { class: "wf-pop-chips" }, e1 = ["onClick"], t1 = { class: "wf-pop-sec" }, n1 = { class: "wf-pop-chips wf-pop-chips--scroll" }, o1 = ["onClick"], i1 = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, r1 = {
  key: 0,
  class: "wf-pop-empty"
}, s1 = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", a1 = /* @__PURE__ */ Ce({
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
    ], a = G(null), l = G(!1), u = G(null), c = G(""), d = q(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((T) => ({ label: T, count: 0 }))), p = q(() => {
      const T = c.value.trim().toLowerCase();
      return T ? d.value.filter((M) => M.label.toLowerCase().includes(T)) : d.value;
    }), h = q(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), g = q(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
    function b(T) {
      T && i("update:viewMode", T);
    }
    function y(T) {
      T && i("update:groupBy", T);
    }
    function E(T) {
      u.value = T.currentTarget instanceof HTMLElement ? T.currentTarget : null, l.value = !l.value;
    }
    function S(T) {
      const M = T.toLowerCase(), D = n.selectedLabels.some((z) => z.toLowerCase() === M) ? n.selectedLabels.filter((z) => z.toLowerCase() !== M) : [...n.selectedLabels, T];
      i("update:selectedLabels", D);
    }
    function _(T) {
      const M = T.toLowerCase();
      return n.selectedLabels.some((A) => A.toLowerCase() === M);
    }
    function m() {
      i("update:statusFilter", null), i("update:selectedLabels", []), c.value = "";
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
    je(N), mw(N);
    function $(T) {
      return T.currentTarget instanceof HTMLElement ? T.currentTarget : null;
    }
    return (T, M) => (w(), C("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", jb, [
        V(f(se), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Gb, [
        v("div", Yb, [
          v("h1", {
            class: "kx-title",
            title: s1
          }, "Workflows"),
          v("span", {
            class: _e(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, j(g.value), 3)
        ])
      ]),
      v("div", Xb, [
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
            v("span", Kb, j(A.label), 1)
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
        V(f(bp), { class: "kx-search" }, {
          default: ae(() => [
            V(f(kp), null, {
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
          severity: h.value > 0 ? void 0 : "secondary",
          outlined: h.value === 0,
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
            h.value > 0 ? (w(), C("span", Zb, j(h.value), 1)) : Y("", !0)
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
          onClick: M[1] || (M[1] = (A) => i("create-folder", $(A)))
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
          onClick: M[2] || (M[2] = (A) => i("import", $(A)))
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
          onClick: M[3] || (M[3] = (A) => i("create", $(A)))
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
        anchor: u.value,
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
            v("div", Jb, [
              M[11] || (M[11] = v("span", null, "Filter workflows", -1)),
              h.value > 0 ? (w(), C("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: m
              }, "Reset")) : Y("", !0)
            ]),
            M[12] || (M[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", Qb, [
              (w(), C(de, null, Oe(s, (A) => v("button", {
                key: A.label,
                type: "button",
                class: _e(["wf-pop-chip", { "is-selected": e.statusFilter === A.value }]),
                onClick: (D) => i("update:statusFilter", A.value)
              }, j(A.label), 11, e1)), 64))
            ]),
            d.value.length ? (w(), C(de, { key: 0 }, [
              v("div", t1, "Labels (" + j(d.value.length) + ")", 1),
              V(f(ct), {
                modelValue: c.value,
                "onUpdate:modelValue": M[4] || (M[4] = (A) => c.value = A),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", n1, [
                (w(!0), C(de, null, Oe(p.value, (A) => (w(), C("button", {
                  key: A.label,
                  type: "button",
                  class: _e(["wf-pop-chip", { "is-selected": _(A.label) }]),
                  onClick: (D) => S(A.label)
                }, [
                  v("span", null, j(A.label), 1),
                  A.count > 0 ? (w(), C("span", i1, j(A.count), 1)) : Y("", !0)
                ], 10, o1))), 128)),
                p.value.length ? Y("", !0) : (w(), C("span", r1, "No matching labels"))
              ])
            ], 64)) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), l1 = { key: 0 }, Op = /* @__PURE__ */ Ce({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = q(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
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
          e.state.deletion_job?.last_error ? (w(), C("span", l1, ": " + j(e.state.deletion_job.last_error), 1)) : Y("", !0)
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
function Xl(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function Kr(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const u1 = ["viewBox"], c1 = ["d"], d1 = ["x", "y", "width", "height"], f1 = ["x", "y"], p1 = ["x", "y"], h1 = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, v1 = {
  key: 6,
  points: "20 6 9 17 4 12"
}, g1 = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, m1 = ["x", "y"], y1 = ["cx", "cy"], w1 = {
  key: 1,
  class: "wf-dag-empty"
}, Ap = /* @__PURE__ */ Ce({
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
    const r = q(() => {
      const s = t.preview;
      if (!s || !s.nodes.length) return { nodes: [], edges: [] };
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((M) => Math.round(M.x / 10) * 10))].sort((M, A) => M - A), u = /* @__PURE__ */ new Map();
      l.forEach((M, A) => u.set(M, A));
      const c = Math.max(1, l.length), d = 14, p = c >= 6 ? 10 : 14, h = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - p * (c - 1)) / c))), g = 24, b = c * h + (c - 1) * p, y = Math.max(d, (t.width - b) / 2), E = t.topPad, _ = Math.max(g, t.height - E - 14 - g), m = Math.max(4, Math.floor((h - 24) / 4.8)), N = /* @__PURE__ */ new Map();
      a.forEach((M, A) => {
        const D = u.get(Math.round(M.x / 10) * 10) ?? 0, z = N.get(D) ?? [];
        z.push(A), N.set(D, z);
      });
      const $ = new Array(a.length);
      for (const [M, A] of N.entries()) {
        A.sort((R, J) => a[R].y - a[J].y);
        const D = A.length, z = y + M * (h + p);
        A.forEach((R, J) => {
          const k = a[R];
          let I;
          if (D === 1)
            I = E + k.y / 100 * _;
          else {
            const P = Math.min(g + 10, _ / Math.max(1, D - 1)), L = P * (D - 1);
            I = E + (_ - L) / 2 + J * P;
          }
          const x = k.l.length > m ? `${k.l.slice(0, m - 1)}…` : k.l;
          $[R] = { id: k.id, k: k.k, label: x, x: z, y: I, w: h, h: g };
        });
      }
      const T = [];
      return s.edges.slice(0, 24).forEach((M, A) => {
        const D = $[M[0]], z = $[M[1]];
        if (!D || !z) return;
        const R = D.x + D.w, J = D.y + D.h / 2, k = z.x, I = z.y + z.h / 2, x = Math.max(10, Math.abs(k - R) * 0.48), P = `M ${R.toFixed(1)} ${J.toFixed(1)} C ${(R + x).toFixed(1)} ${J.toFixed(1)}, ${(k - x).toFixed(1)} ${I.toFixed(1)}, ${k.toFixed(1)} ${I.toFixed(1)}`;
        T.push({ key: `e-${A}`, d: P, branch: M[2] ?? "" });
      }), { nodes: $, edges: T };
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
        (w(!0), C(de, null, Oe(r.value.edges, (l) => (w(), C("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: _e(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, c1))), 128)),
        (w(!0), C(de, null, Oe(r.value.nodes, (l) => (w(), C("g", {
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
          }, null, 8, d1),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, f1),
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
            l.k === "trigger" ? (w(), C("polygon", h1)) : l.k === "agent" ? (w(), C(de, { key: 1 }, [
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
            ], 64)) : l.k === "end" ? (w(), C("polyline", v1)) : (w(), C("polygon", g1))
          ], 8, p1)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, j(l.label), 9, m1),
          e.runTone === "ok" || e.runTone === "error" ? (w(), C("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: _e(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, y1)) : Y("", !0)
        ], 2))), 128))
      ], 8, u1)) : (w(), C("div", w1, "No steps yet"))
    ], 512));
  }
}), b1 = {
  class: "wf-table-head",
  role: "row"
}, k1 = {
  key: 0,
  role: "columnheader"
}, _1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], $1 = ["title"], E1 = { class: "wf-group-count" }, x1 = {
  key: 2,
  class: "wf-group-summary"
}, S1 = ["aria-label", "onClick"], C1 = ["aria-label", "onClick"], N1 = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], I1 = {
  class: "wf-row-main",
  role: "cell"
}, M1 = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, T1 = { class: "wf-row-ico" }, O1 = { class: "wf-row-text" }, A1 = { class: "wf-title-line" }, R1 = { class: "wf-row-name" }, D1 = ["title"], P1 = ["title", "aria-label", "disabled", "onClick"], L1 = ["aria-label", "disabled", "onClick"], B1 = { key: 0 }, V1 = ["title"], F1 = {
  key: 2,
  class: "wf-row-sub"
}, z1 = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, H1 = ["title"], U1 = { class: "wf-folder-pill-name" }, q1 = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, W1 = ["aria-label", "title", "onClick"], j1 = ["title"], G1 = {
  key: 0,
  class: "wf-fs-extra"
}, Y1 = {
  key: 1,
  class: "wf-flow-empty"
}, X1 = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, K1 = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, Z1 = ["title"], J1 = {
  key: 1,
  class: "wf-last-run-meta"
}, Q1 = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, e0 = ["aria-label"], t0 = { class: "wf-pop-head" }, n0 = ["title"], o0 = { class: "wf-pop-sec" }, i0 = { class: "wf-pop-chips" }, r0 = ["aria-label", "disabled", "onClick"], s0 = {
  key: 0,
  class: "wf-pop-empty"
}, a0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, l0 = ["disabled", "onClick"], u0 = ["aria-label"], c0 = { class: "wf-dag-pop-head" }, d0 = { class: "wf-dag-pop-titles" }, f0 = { class: "wf-dag-pop-name" }, p0 = { class: "wf-dag-pop-sub" }, h0 = { class: "wf-dag-pop-canvas" }, v0 = { class: "wf-dag-pop-foot" }, g0 = { class: "wf-dag-pop-meta" }, m0 = ["onClick"], y0 = { class: "wf-menu-grow" }, w0 = ["disabled", "title"], b0 = /* @__PURE__ */ Ce({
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
    const r = e, s = t, a = G(null), l = G(null), u = G(""), c = G(""), d = G(null), p = q({
      get: () => a.value !== null,
      set: (ee) => {
        ee || z();
      }
    }), h = q(() => A(a.value)), g = G(null), b = G(null), y = q({
      get: () => g.value !== null,
      set: (ee) => {
        ee || J();
      }
    }), E = q(() => A(g.value)), S = G(null), _ = G(""), m = G(null), N = q({
      get: () => S.value !== null,
      set: (ee) => {
        ee || U();
      }
    }), $ = q(() => A(S.value)), T = G(null), M = G(null);
    function A(ee) {
      if (!ee) return null;
      const X = r.items.find((W) => W.kind === "row" && W.row.id === ee);
      return X?.kind === "row" ? X.row : null;
    }
    function D(ee, X) {
      if (X.stopPropagation(), U(), J(), a.value === ee) {
        z();
        return;
      }
      a.value = ee, l.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null, u.value = "", s("label-error", ""), ze(() => {
        const W = d.value?.$el;
        W instanceof HTMLInputElement && W.focus();
      });
    }
    function z() {
      a.value = null, l.value = null, u.value = "";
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
    const k = q(() => {
      const ee = h.value;
      if (!ee) return [];
      const X = new Set(ee.labels.map((ce) => ce.toLowerCase())), W = u.value.trim().toLowerCase();
      return r.allLabels.filter((ce) => !X.has(ce.toLowerCase()) && (!W || ce.toLowerCase().includes(W))).slice(0, 14);
    });
    async function I(ee, X) {
      c.value = ee, s("label-error", "");
      try {
        const W = await Gl(ee, X);
        s("labels-saved", ee, W);
      } catch (W) {
        s("label-error", We(W, "Couldn’t update labels."));
      } finally {
        c.value = "";
      }
    }
    async function x(ee, X) {
      const W = X ?? u.value, ce = zn(ee.labels), be = Np(ce, W);
      X || (u.value = ""), be !== ce && await I(ee.id, be);
    }
    async function P(ee, X) {
      await I(ee.id, Ip(zn(ee.labels), X));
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
      U(), _.value = ee.id, s("export-error", "");
      try {
        const X = await Yl(ee.id);
        Kr(Xl(ee.title), X);
      } catch (X) {
        s("export-error", We(X, "Couldn’t export this Workflow."));
      } finally {
        _.value = "";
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
      const W = T.value || X.dataTransfer?.getData("text/plain") || "";
      T.value = null, M.value = null, W && s("move-to-folder", W, ee);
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
        v("div", b1, [
          X[19] || (X[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (w(), C("span", k1, "Folder")) : Y("", !0),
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
        (w(!0), C(de, null, Oe(e.items, (W) => (w(), C(de, {
          key: W.key
        }, [
          W.kind === "header" ? (w(), C("div", {
            key: 0,
            class: _e(["wf-group-head", {
              "wf-group-head--empty": W.empty,
              "is-collapsed": W.collapsed,
              "is-drag-over": M.value === W.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (ce) => s("toggle-group", W.key),
            onKeydown: [
              nt(Re((ce) => s("toggle-group", W.key), ["prevent"]), ["enter"]),
              nt(Re((ce) => s("toggle-group", W.key), ["prevent"]), ["space"])
            ],
            onDragover: (ce) => Z(W.key, ce),
            onDragleave: (ce) => M.value === W.key && (M.value = null),
            onDrop: (ce) => ie(W.folderId, ce)
          }, [
            V(f(se), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            W.color ? (w(), C("span", {
              key: 0,
              class: _e(["wf-folder-dot", `wf-dot--${W.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (w(), ue(f(se), {
              key: 1,
              icon: W.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: W.header
            }, j(W.header), 9, $1),
            v("span", E1, j(W.count), 1),
            W.summary ? (w(), C("span", x1, j(W.summary), 1)) : Y("", !0),
            W.editable && W.folderId ? (w(), C("span", {
              key: 3,
              class: "wf-group-actions",
              onClick: X[0] || (X[0] = Re(() => {
              }, ["stop"]))
            }, [
              v("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${W.header}`,
                title: "Rename folder",
                onClick: (ce) => s("rename-folder", W.folderId)
              }, [
                V(f(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                X[25] || (X[25] = v("span", null, "Rename", -1))
              ], 8, S1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${W.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (ce) => s("delete-folder", W.folderId)
              }, [
                V(f(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, C1)
            ])) : Y("", !0)
          ], 42, _1)) : (w(), C("div", {
            key: 1,
            class: _e(["kx-row wf-row", {
              "kx-row-deleting": !!W.row.deleting_at,
              "is-dragging": T.value === W.row.id
            }]),
            role: "row",
            tabindex: W.row.deleting_at ? -1 : 0,
            "aria-disabled": W.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !W.row.deleting_at,
            onDragstart: (ce) => Q(W.row.id, ce),
            onDragend: le,
            onClick: (ce) => !W.row.deleting_at && s("open", W.row.id),
            onKeydown: nt(Re((ce) => !W.row.deleting_at && s("open", W.row.id), ["self"]), ["enter"])
          }, [
            v("span", I1, [
              e.draggable ? (w(), C("span", M1, [
                V(f(se), { icon: "tabler:grip-vertical" })
              ])) : Y("", !0),
              v("span", T1, [
                V(f(se), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", O1, [
                v("span", A1, [
                  Vt((w(), C("span", R1, [
                    me(j(W.row.title), 1)
                  ])), [
                    [f(Nw)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: X[1] || (X[1] = Re(() => {
                    }, ["stop"]))
                  }, [
                    (w(!0), C(de, null, Oe(W.row.labels, (ce, be) => (w(), C("span", {
                      key: ce,
                      class: _e(["wf-label-chip", be >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: ce
                      }, j(ce), 9, D1)
                    ], 2))), 128)),
                    W.row.labels.length > 2 ? (w(), C("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ne(W.row.labels),
                      "aria-label": `Manage all ${W.row.labels.length} labels for ${W.row.title}`,
                      disabled: !!W.row.deleting_at || c.value === W.row.id,
                      onClick: Re((ce) => D(W.row.id, ce), ["stop"])
                    }, "+" + j(W.row.labels.length - 2), 9, P1)) : (w(), C("button", {
                      key: 1,
                      type: "button",
                      class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !W.row.labels.length }]),
                      "aria-label": `Manage labels for ${W.row.title}`,
                      disabled: !!W.row.deleting_at || c.value === W.row.id,
                      onClick: Re((ce) => D(W.row.id, ce), ["stop"])
                    }, [
                      V(f(se), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      W.row.labels.length ? Y("", !0) : (w(), C("span", B1, "Label"))
                    ], 10, L1))
                  ])
                ]),
                W.row.deleting_at ? (w(), ue(Op, {
                  key: 0,
                  state: W.row,
                  inline: ""
                }, null, 8, ["state"])) : W.row.description ? (w(), C("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: W.row.description
                }, j(W.row.description), 9, V1)) : W.row.subline ? (w(), C("span", F1, j(W.row.subline), 1)) : Y("", !0)
              ])
            ]),
            e.showFolderCol ? (w(), C("span", z1, [
              W.row.groupName ? (w(), C("span", {
                key: 0,
                class: "wf-folder-pill",
                title: W.row.groupName
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${W.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", U1, j(W.row.groupName), 1)
              ], 8, H1)) : (w(), C("span", q1, "Uncategorized"))
            ])) : Y("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: X[2] || (X[2] = Re(() => {
              }, ["stop"]))
            }, [
              W.row.preview && W.row.preview.nodes.length ? (w(), C("button", {
                key: 0,
                type: "button",
                class: _e(["wf-flow-strip", { "is-active": g.value === W.row.id }]),
                "aria-label": `Preview workflow graph for ${W.row.title}`,
                title: `Preview ${W.row.preview.n} steps`,
                onClick: Re((ce) => R(W.row.id, ce), ["stop"])
              }, [
                (w(!0), C(de, null, Oe(W.row.preview.nodes.slice(0, 5), (ce, be) => (w(), C(de, {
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
                  ], 10, j1)
                ], 64))), 128)),
                W.row.preview.n > 5 ? (w(), C("span", G1, "+" + j(W.row.preview.n - 5), 1)) : Y("", !0)
              ], 10, W1)) : (w(), C("span", Y1, j(W.row.steps > 0 ? `${W.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", X1, [
              V(f($t), {
                class: "wf-status-tag",
                severity: n(W.row.status.tone),
                title: W.row.status.hasDraft && W.row.status.published ? "Published, with unpublished draft edits" : W.row.status.published ? "Published" : "Not published yet"
              }, {
                default: ae(() => [
                  W.row.status.hasDraft && W.row.status.published ? (w(), ue(f(se), {
                    key: 0,
                    icon: "tabler:pencil",
                    class: "wf-pill-ico",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  me(" " + j(W.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            v("span", K1, [
              V(f($t), {
                class: "wf-last-run-tag",
                severity: i(W.row),
                title: W.row.lastRun.title
              }, {
                default: ae(() => [
                  W.row.lastRun.present && W.row.lastRun.tone === "pending" ? (w(), ue(f(xt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (w(), ue(f(se), {
                    key: 1,
                    icon: W.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  v("span", null, j(W.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              W.row.lastRun.cause ? (w(), C("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: W.row.lastRun.cause
              }, j(W.row.lastRun.cause), 9, Z1)) : W.row.lastRun.duration || W.row.runs > 0 ? (w(), C("span", J1, j([W.row.lastRun.duration, W.row.runs > 0 ? `${W.row.runs} run${W.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Y("", !0)
            ]),
            v("span", Q1, j(W.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: X[3] || (X[3] = Re(() => {
              }, ["stop"]))
            }, [
              V(f(ye), {
                class: _e(["wf-row-menu-btn", S.value === W.row.id && "is-open"]),
                disabled: !!W.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${W.row.title}`,
                "aria-expanded": S.value === W.row.id,
                onClick: Re((ce) => L(W.row.id, ce), ["stop"])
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
          ], 42, N1))
        ], 64))), 128))
      ], 2),
      V(to, {
        open: p.value,
        "onUpdate:open": X[7] || (X[7] = (W) => p.value = W),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          h.value ? (w(), C("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${h.value.title}`,
            onClick: X[6] || (X[6] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", t0, [
              v("span", {
                class: "wf-pop-title",
                title: h.value.title
              }, j(h.value.title), 9, n0),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: z
              }, "×")
            ]),
            v("div", o0, "Assigned (" + j(h.value.labels.length) + ")", 1),
            v("div", i0, [
              (w(!0), C(de, null, Oe(h.value.labels, (W) => (w(), C("span", {
                key: W,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(W), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${W} from ${h.value.title}`,
                  disabled: c.value === h.value.id,
                  onClick: (ce) => P(h.value, W)
                }, "×", 8, r0)
              ]))), 128)),
              h.value.labels.length ? Y("", !0) : (w(), C("span", s0, "No labels assigned"))
            ]),
            X[26] || (X[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            V(f(ct), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: u.value,
              "onUpdate:modelValue": X[4] || (X[4] = (W) => u.value = W),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${h.value.title}`,
              onKeydown: [
                X[5] || (X[5] = nt(Re((W) => x(h.value), ["stop", "prevent"]), ["enter"])),
                nt(Re(z, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            k.value.length ? (w(), C("div", a0, [
              (w(!0), C(de, null, Oe(k.value, (W) => (w(), C("button", {
                key: W,
                type: "button",
                class: "wf-pop-chip",
                disabled: c.value === h.value.id,
                onClick: (ce) => x(h.value, W)
              }, "+ " + j(W), 9, l0))), 128))
            ])) : Y("", !0)
          ], 8, e0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(to, {
        open: y.value,
        "onUpdate:open": X[10] || (X[10] = (W) => y.value = W),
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
            v("div", c0, [
              v("div", d0, [
                v("div", f0, j(E.value.title), 1),
                v("div", p0, j(E.value.preview ? `${E.value.preview.n} steps · ${E.value.preview.e} connections` : E.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: J
              }, "×")
            ]),
            v("div", h0, [
              V(Ap, {
                preview: E.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": E.value.lastRun.present ? E.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", v0, [
              v("span", g0, j(E.value.lastRun.title), 1),
              V(f(ye), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: X[8] || (X[8] = (W) => {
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
          ], 8, u0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(to, {
        open: N.value,
        "onUpdate:open": X[18] || (X[18] = (W) => N.value = W),
        anchor: m.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          $.value ? (w(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: X[17] || (X[17] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), C(de, { key: 0 }, [
              X[30] || (X[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), C(de, null, Oe(e.folders, (W) => (w(), C("button", {
                key: W.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (ce) => {
                  s("move-to-folder", $.value.id, W.id), U();
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${W.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", y0, j(W.name), 1),
                $.value.groupId === W.id ? (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, m0))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: X[11] || (X[11] = (W) => {
                  s("move-to-folder", $.value.id, null), U();
                })
              }, [
                X[28] || (X[28] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                X[29] || (X[29] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                $.value.groupId ? Y("", !0) : (w(), ue(f(se), {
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
            $.value.preview && $.value.preview.nodes.length ? (w(), C("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[12] || (X[12] = (W) => R($.value.id, { currentTarget: m.value, stopPropagation() {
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
              onClick: X[13] || (X[13] = (W) => D($.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              V(f(se), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              v("span", null, "Manage labels (" + j($.value.labels.length) + ")", 1)
            ]),
            v("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[14] || (X[14] = (W) => {
                s("share", $.value, m.value), U();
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
              disabled: !$.value.status.published || _.value === $.value.id,
              title: $.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: X[15] || (X[15] = (W) => te($.value))
            }, [
              V(f(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j(_.value === $.value.id ? "Exporting…" : "Export"), 1)
            ], 8, w0),
            X[36] || (X[36] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              "aria-label": "Delete",
              onClick: X[16] || (X[16] = (W) => {
                s("ask-delete", $.value, m.value), U();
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
}), k0 = { class: "wf-cards-root" }, _0 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], $0 = ["title"], E0 = { class: "wf-group-count" }, x0 = { class: "wf-group-summary" }, S0 = ["aria-label", "onClick"], C0 = ["aria-label", "onClick"], N0 = {
  key: 1,
  class: "wf-cards-grid"
}, I0 = ["draggable", "onDragstart", "onClick"], M0 = { class: "wf-card-canvas" }, T0 = { class: "wf-card-canvas-badges" }, O0 = {
  key: 0,
  class: "wf-canvas-badge"
}, A0 = {
  key: 1,
  class: "wf-canvas-badge"
}, R0 = { class: "wf-canvas-badge" }, D0 = { class: "wf-card-body" }, P0 = { class: "wf-card-title-row" }, L0 = ["title"], B0 = ["title"], V0 = {
  key: 2,
  class: "wf-card-desc"
}, F0 = ["title"], z0 = ["title", "disabled", "onClick"], H0 = ["disabled", "onClick"], U0 = { key: 0 }, q0 = ["title"], W0 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, j0 = ["aria-label"], G0 = { class: "wf-pop-head" }, Y0 = { class: "wf-pop-title" }, X0 = { class: "wf-pop-sec" }, K0 = { class: "wf-pop-chips" }, Z0 = ["onClick"], J0 = {
  key: 0,
  class: "wf-pop-empty"
}, Q0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, ek = ["onClick"], tk = ["onClick"], nk = { class: "wf-menu-grow" }, ok = ["disabled"], ik = /* @__PURE__ */ Ce({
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
    const i = e, o = t, r = G(null), s = G(null), a = G(""), l = G(""), u = G(null), c = q({
      get: () => r.value !== null,
      set: (x) => {
        x || (r.value = null, s.value = null);
      }
    }), d = G(null), p = G(null), h = G(""), g = q({
      get: () => d.value !== null,
      set: (x) => {
        x || (d.value = null, p.value = null);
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
    const S = q(() => E(r.value)), _ = q(() => E(d.value)), m = q(() => {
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
    function $(x, P) {
      if (P.stopPropagation(), d.value = null, r.value === x) {
        r.value = null;
        return;
      }
      r.value = x, s.value = P.currentTarget instanceof HTMLElement ? P.currentTarget : null, a.value = "", ze(() => {
        const L = u.value?.$el;
        L instanceof HTMLInputElement && L.focus();
      });
    }
    async function T(x, P) {
      l.value = x, o("label-error", "");
      try {
        const L = await Gl(x, P);
        o("labels-saved", x, L);
      } catch (L) {
        o("label-error", We(L, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function M(x, P) {
      const L = P ?? a.value, U = zn(x.labels), te = Np(U, L);
      P || (a.value = ""), te !== U && await T(x.id, te);
    }
    async function A(x, P) {
      await T(x.id, Ip(zn(x.labels), P));
    }
    function D(x, P) {
      if (P.stopPropagation(), r.value = null, d.value === x) {
        d.value = null;
        return;
      }
      d.value = x, p.value = P.currentTarget instanceof HTMLElement ? P.currentTarget : null;
    }
    async function z(x) {
      d.value = null, h.value = x.id, o("export-error", "");
      try {
        const P = await Yl(x.id);
        Kr(Xl(x.title), P);
      } catch (P) {
        o("export-error", We(P, "Couldn’t export this Workflow."));
      } finally {
        h.value = "";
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
      v("div", k0, [
        (w(!0), C(de, null, Oe(e.sections, (L) => (w(), C("section", {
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
            }, j(L.header), 9, $0),
            v("span", E0, j(L.rows.length), 1),
            v("span", x0, j(N(L)), 1),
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
              ], 8, S0),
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
              ], 8, C0)
            ])) : Y("", !0)
          ], 42, _0)) : Y("", !0),
          e.collapsedKeys.has(L.key) ? Y("", !0) : (w(), C("div", N0, [
            (w(!0), C(de, null, Oe(L.rows, (U) => (w(), C("article", {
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
              v("div", M0, [
                v("div", T0, [
                  U.groupName && !e.showHeaders ? (w(), C("span", O0, [
                    v("span", {
                      class: _e(["wf-folder-dot", `wf-dot--${U.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, j(U.groupName), 1)
                  ])) : (w(), C("span", A0, j(U.updated), 1)),
                  v("span", R0, j(U.steps) + " step" + j(U.steps === 1 ? "" : "s"), 1)
                ]),
                V(Ap, {
                  preview: U.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": U.lastRun.present ? U.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", D0, [
                v("div", P0, [
                  v("span", {
                    class: "wf-card-title",
                    title: U.title
                  }, j(U.title), 9, L0),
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
                U.deleting_at ? (w(), ue(Op, {
                  key: 0,
                  state: U,
                  inline: ""
                }, null, 8, ["state"])) : U.description ? (w(), C("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: U.description
                }, j(U.description), 9, B0)) : U.subline ? (w(), C("p", V0, j(U.subline), 1)) : Y("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: P[1] || (P[1] = Re(() => {
                  }, ["stop"]))
                }, [
                  (w(!0), C(de, null, Oe(U.labels, (te, Q) => (w(), C("span", {
                    key: te,
                    class: _e(["wf-label-chip", Q >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: te
                    }, j(te), 9, F0)
                  ], 2))), 128)),
                  U.labels.length > 2 ? (w(), C("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: U.labels.slice(2).join(", "),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((te) => $(U.id, te), ["stop"])
                  }, "+" + j(U.labels.length - 2), 9, z0)) : (w(), C("button", {
                    key: 1,
                    type: "button",
                    class: _e(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.labels.length }]),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((te) => $(U.id, te), ["stop"])
                  }, [
                    V(f(se), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    U.labels.length ? Y("", !0) : (w(), C("span", U0, "Label"))
                  ], 10, H0))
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
                  U.runs > 0 ? (w(), C("span", W0, "· " + j(U.runs) + " run" + j(U.runs === 1 ? "" : "s"), 1)) : Y("", !0)
                ], 10, q0),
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
            ], 42, I0))), 128))
          ]))
        ]))), 128))
      ]),
      V(to, {
        open: c.value,
        "onUpdate:open": P[8] || (P[8] = (L) => c.value = L),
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
            v("div", G0, [
              v("span", Y0, j(S.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: P[3] || (P[3] = (L) => c.value = !1)
              }, "×")
            ]),
            v("div", X0, "Assigned (" + j(S.value.labels.length) + ")", 1),
            v("div", K0, [
              (w(!0), C(de, null, Oe(S.value.labels, (L) => (w(), C("span", {
                key: L,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(L), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (U) => A(S.value, L)
                }, "×", 8, Z0)
              ]))), 128)),
              S.value.labels.length ? Y("", !0) : (w(), C("span", J0, "No labels assigned"))
            ]),
            P[16] || (P[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            V(f(ct), {
              ref_key: "labelInputRef",
              ref: u,
              modelValue: a.value,
              "onUpdate:modelValue": P[4] || (P[4] = (L) => a.value = L),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                P[5] || (P[5] = nt(Re((L) => M(S.value), ["stop", "prevent"]), ["enter"])),
                P[6] || (P[6] = nt(Re((L) => c.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            m.value.length ? (w(), C("div", Q0, [
              (w(!0), C(de, null, Oe(m.value, (L) => (w(), C("button", {
                key: L,
                type: "button",
                class: "wf-pop-chip",
                onClick: (U) => M(S.value, L)
              }, "+ " + j(L), 9, ek))), 128))
            ])) : Y("", !0)
          ], 8, j0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      V(to, {
        open: g.value,
        "onUpdate:open": P[14] || (P[14] = (L) => g.value = L),
        anchor: p.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          _.value ? (w(), C("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: P[13] || (P[13] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), C(de, { key: 0 }, [
              P[19] || (P[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), C(de, null, Oe(e.folders, (L) => (w(), C("button", {
                key: L.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (U) => {
                  o("move-to-folder", _.value.id, L.id), g.value = !1;
                }
              }, [
                v("span", {
                  class: _e(["wf-folder-dot", `wf-dot--${L.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", nk, j(L.name), 1),
                _.value.groupId === L.id ? (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, tk))), 128)),
              v("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: P[9] || (P[9] = (L) => {
                  o("move-to-folder", _.value.id, null), g.value = !1;
                })
              }, [
                P[17] || (P[17] = v("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                P[18] || (P[18] = v("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                _.value.groupId ? Y("", !0) : (w(), ue(f(se), {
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
                o("share", _.value, p.value), g.value = !1;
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
              disabled: !_.value.status.published || h.value === _.value.id,
              onClick: P[11] || (P[11] = (L) => z(_.value))
            }, [
              V(f(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j(h.value === _.value.id ? "Exporting…" : "Export"), 1)
            ], 8, ok),
            P[24] || (P[24] = v("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            v("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: P[12] || (P[12] = (L) => {
                o("ask-delete", _.value, p.value), g.value = !1;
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
}), rk = { class: "kx-modal-head-icon" }, sk = { class: "kx-modal-body" }, ak = { class: "kx-field" }, lk = { class: "kx-field" }, uk = /* @__PURE__ */ Ce({
  __name: "ImportModal",
  props: {
    open: { type: Boolean }
  },
  emits: ["close", "open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(!1), s = G(""), a = G(null), l = { severity: "secondary", outlined: !0 }, u = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    Ne(() => n.open, (h) => {
      h && (o.value = "", s.value = "", a.value?.clear());
    });
    function c(h) {
      h || i("close");
    }
    async function d(h) {
      const g = Array.isArray(h.files) ? h.files[0] : void 0;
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
    async function p() {
      if (r.value) return;
      const h = o.value.trim();
      if (!h) {
        s.value = "Paste a Workflow export, or choose a file.";
        return;
      }
      let g;
      try {
        g = JSON.parse(h);
      } catch {
        s.value = "That isn’t valid JSON — paste a Workflow export.";
        return;
      }
      r.value = !0, s.value = "";
      try {
        const { flowId: b } = await Sb(g);
        i("open", b);
      } catch (b) {
        s.value = We(b, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (h, g) => (w(), ue(f(Ut), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: u,
      "aria-label": "Import Workflow",
      "onUpdate:visible": c
    }, {
      header: ae(() => [
        v("span", rk, [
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
          onClick: p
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
        v("div", sk, [
          v("div", ak, [
            V(f(rb), {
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
          v("div", lk, [
            g[3] || (g[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            V(f(ql), {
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
}), Ps = "kickside-share";
function ck(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Rp(e, t, n, i, o) {
  if (e.innerHTML = "", !customElements.get(Ps))
    try {
      await jr(Ps, { timeoutMs: 8e3 });
    } catch (p) {
      const h = p instanceof Error && p.message ? p.message : "Could not load sharing dialog.";
      return o?.(h), i(), null;
    }
  const r = document.createElement(Ps);
  r.setAttribute("config", JSON.stringify(ck(t, n))), r.style.display = "block";
  let s = null, a = !1, l = !1;
  const u = () => {
    l || (l = !0, s?.disconnect(), s = null, r.removeEventListener("close", c), r.remove());
  }, c = () => {
    l || (u(), i());
  }, d = () => {
    !!r.shadowRoot?.querySelector('[role="dialog"]') ? a = !0 : a && c();
  };
  return r.addEventListener("close", c), e.appendChild(r), queueMicrotask(() => {
    l || !r.shadowRoot || (s = new MutationObserver(d), s.observe(r.shadowRoot, { childList: !0, subtree: !0 }), d());
  }), { el: r, dispose: u };
}
const dk = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, fk = {
  key: 0,
  class: "wf-af-pill"
}, pk = ["aria-label", "onClick"], hk = { class: "kx-modal-head-icon" }, vk = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, gk = { class: "kx-modal-head-title" }, mk = { class: "kx-modal-body" }, yk = { class: "kx-field" }, wk = { class: "kx-field" }, bk = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, kk = ["aria-label", "aria-checked", "onClick"], _k = { class: "kx-modal-head-icon" }, $k = { class: "kx-modal-body" }, Ek = { class: "kx-field" }, xk = { class: "kx-field" }, Sk = {
  key: 0,
  class: "wf-create-place"
}, Ck = { class: "kx-modal-head-icon wf-del-icon" }, Nk = { class: "kx-modal-body" }, Ik = { class: "wf-del-note" }, Mk = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, Tk = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, Ok = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, Ak = { class: "kx-empty-sub" }, Rk = {
  key: 3,
  class: "kx-empty"
}, Dk = { class: "kx-empty-ico" }, Pk = {
  key: 4,
  class: "kx-empty"
}, Lk = { class: "kx-empty-ico" }, Bk = { class: "kx-empty-sub" }, kc = "kickside.workflows.collapsedGroups", Vk = /* @__PURE__ */ Ce({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = tp(), o = q(() => {
      const ge = i.value || {};
      return (typeof ge.parentId == "string" ? ge.parentId : "").trim();
    });
    function r() {
      try {
        const ge = localStorage.getItem(kc);
        if (!ge) return /* @__PURE__ */ new Set();
        const re = JSON.parse(ge);
        return Array.isArray(re) ? new Set(re.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(ge) {
      try {
        localStorage.setItem(kc, JSON.stringify([...ge]));
      } catch {
      }
    }
    const a = G([]), l = G([]), u = G(!0), c = G(""), d = G(!1), p = q(() => u.value && a.value.length === 0), h = G(""), g = G(""), b = G(""), y = G([]), E = G(null), S = G("folder"), _ = G("list"), m = G(r()), N = G(""), $ = G(""), T = G(!1), M = G(!1), A = G(!1), D = G(!1), z = G(null), R = G(""), J = G("coral"), k = G(!1), I = ["coral", "blue", "emerald", "amber", "violet", "slate"], x = G(null), P = G(null), L = G(null), U = G(null), te = G(null);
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
      await Cp({
        root: Ze ?? null,
        target: re,
        fallback: ve,
        isCurrent: () => ge === Q
      }) && (Q += 1, U.value = null, te.value = null);
    }
    const ie = new zb({
      createWorkflow: (ge, re) => Hw(ge, re),
      applyScaffold: (ge) => hp(ge, qb()).then(() => {
      }),
      setLabels: (ge, re) => Gl(ge, re).then(() => {
      }),
      deleteWorkflow: (ge) => ic(ge)
    }), ne = q(() => Db(a.value)), ee = q(() => Vb(ne.value)), X = q(() => {
      const ge = /* @__PURE__ */ new Map();
      for (const re of ne.value)
        for (const ve of re.labels) {
          const Ze = ve.toLowerCase(), Qe = ge.get(Ze);
          Qe ? Qe.count += 1 : ge.set(Ze, { label: ve, count: 1 });
        }
      return [...ge.values()].sort((re, ve) => ve.count - re.count || re.label.localeCompare(ve.label, void 0, { sensitivity: "base" }));
    }), W = q(() => {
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
    }), ce = q(() => !!E.value || y.value.length > 0);
    function be(ge) {
      if (!ge.length) return "Empty — drop workflows here";
      const re = ge.filter((Ze) => Ze.status.published).length, ve = ge.length - re;
      return [re > 0 ? `${re} published` : "", ve > 0 ? `${ve} draft` : ""].filter(Boolean).join(" · ");
    }
    const Ae = q(() => {
      if (S.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: W.value
        }];
      if (S.value === "folder") {
        const ge = !b.value.trim() && !ce.value;
        return Pb(W.value, l.value, ge);
      }
      return S.value === "status" ? Lb(W.value) : Fb(W.value).map((ge) => ({
        key: `label:${ge.key}`,
        folderId: void 0,
        header: ge.header,
        color: ge.key === Qa ? "slate" : "coral",
        empty: ge.key === Qa,
        editable: !1,
        rows: ge.rows
      }));
    }), we = q(() => !(S.value === "flat" || S.value === "folder" && l.value.length === 0)), xe = q(() => {
      if (!we.value)
        return W.value.map((re) => ({ kind: "row", key: re.id, row: re }));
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
    }), B = q(() => a.value.length);
    function F(ge) {
      const re = new Set(m.value);
      re.has(ge) ? re.delete(ge) : re.add(ge), m.value = re, s(re);
    }
    function O(ge, re) {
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
        await Lw(ge, re);
      } catch (Qe) {
        a.value = Ze, h.value = We(Qe, "Couldn’t move this Workflow.");
      }
    }
    function K() {
      le(), z.value = null, R.value = "", J.value = "coral", h.value = "", D.value = !0;
    }
    function pe(ge) {
      const re = l.value.find((ve) => ve.id === ge);
      re && (le(), z.value = re.id, R.value = re.name, J.value = re.color, h.value = "", D.value = !0);
    }
    function $e() {
      D.value = !1, Z();
    }
    async function Ie() {
      const ge = R.value.trim();
      if (!(!ge || k.value)) {
        k.value = !0, h.value = "";
        try {
          if (z.value) {
            const re = await Bw(z.value, { name: ge, color: J.value });
            l.value = l.value.map((ve) => ve.id === re.id ? { ...ve, ...re } : ve), a.value = a.value.map(
              (ve) => ve.group_id === re.id ? { ...ve, group_name: re.name, group_color: re.color } : ve
            );
          } else {
            const re = await Vw(ge, J.value);
            l.value = [...l.value, re], S.value = "folder";
          }
          D.value = !1;
        } catch (re) {
          h.value = We(re, "Couldn’t save folder.");
        } finally {
          k.value = !1;
        }
      }
    }
    async function ke(ge) {
      h.value = "";
      try {
        await Fw(ge), l.value = l.value.filter((re) => re.id !== ge), a.value = a.value.map(
          (re) => re.group_id === ge ? { ...re, group_id: null, group_name: void 0, group_color: void 0 } : re
        );
      } catch (re) {
        h.value = We(re, "Couldn’t delete folder.");
      }
    }
    function Me() {
      E.value = null, y.value = [];
    }
    function Pe(ge) {
      y.value = y.value.filter((re) => re.toLowerCase() !== ge.toLowerCase());
    }
    const Ve = Iw();
    async function lt() {
      const ge = Ve();
      u.value = !0, c.value = "";
      try {
        const re = await Vl({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!ge()) return;
        a.value = re, d.value = !0;
        const ve = await zw().catch(() => null);
        ge() && ve && (l.value = ve.groups);
      } catch (re) {
        ge() && (c.value = We(re, "Couldn’t load your Workflows."));
      } finally {
        ge() && (u.value = !1);
      }
    }
    const ft = q(() => !!N.value.trim() && !T.value);
    function mo() {
      le(), N.value = "", $.value = "", h.value = "", M.value = !0;
    }
    function Gn() {
      M.value = !1, Z(), ie.pendingDraftId && ie.abandon().then(lt);
    }
    async function Sn() {
      if (!M.value || T.value) return;
      const ge = N.value.trim();
      if (!ge) {
        h.value = "Name your Workflow first.";
        return;
      }
      T.value = !0, h.value = "";
      try {
        const re = await ie.create(ge, $.value, o.value || void 0);
        M.value = !1, n("open", re, ge);
      } catch (re) {
        h.value = We(re, "Couldn’t create the Workflow.");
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
        fn.value = !0, h.value = "";
        try {
          await ic(ge.id), ys(ge.id), await lt(), pn.value = !0, dn.value = null;
        } catch (re) {
          h.value = We(re, "Couldn’t delete this Workflow.");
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
      const Ze = await Rp(P.value, ge.id, ge.title, ms, (Qe) => {
        h.value = Qe;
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
    np(lt);
    const { acceptDeletion: ys } = Eb(a, (ge) => ge.id, void 0, lt);
    return (ge, re) => (w(), C("div", {
      ref_key: "rootEl",
      ref: L,
      class: "wf-list kx"
    }, [
      V(a1, {
        "total-count": d.value ? B.value : null,
        "filtered-count": d.value ? W.value.length : null,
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
        "view-mode": _.value,
        "onUpdate:viewMode": re[4] || (re[4] = (ve) => _.value = ve),
        onCreateFolder: K,
        onImport: ps,
        onCreate: mo
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      ce.value ? (w(), C("div", dk, [
        re[19] || (re[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        E.value ? (w(), C("span", fk, [
          v("span", null, "Status: " + j(E.value === "published" ? "Published" : E.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: re[5] || (re[5] = (ve) => E.value = null)
          }, "×")
        ])) : Y("", !0),
        (w(!0), C(de, null, Oe(y.value, (ve) => (w(), C("span", {
          key: ve,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + j(ve), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${ve}`,
            onClick: (Ze) => Pe(ve)
          }, "×", 8, pk)
        ]))), 128)),
        v("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Me
        }, "Clear all")
      ])) : Y("", !0),
      h.value ? (w(), ue(f(Xe), {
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
          v("span", hk, [
            V(f(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", vk, [
            v("div", gk, j(z.value ? "Rename folder" : "New workflow folder"), 1),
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
          v("div", mk, [
            v("div", yk, [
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
            v("div", wk, [
              re[22] || (re[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", bk, [
                (w(), C(de, null, Oe(I, (ve) => v("button", {
                  key: ve,
                  type: "button",
                  class: _e(["wf-color-opt", [`wf-dot--${ve}`, J.value === ve && "is-selected"]]),
                  "aria-label": ve,
                  "aria-checked": J.value === ve,
                  role: "radio",
                  onClick: (Ze) => J.value = ve
                }, null, 10, kk)), 64))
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
          ve || Gn();
        })
      }, {
        header: ae(() => [
          v("span", _k, [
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
            onClick: Gn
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
          v("div", $k, [
            v("div", Ek, [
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
            v("div", xk, [
              re[26] || (re[26] = v("label", { class: "kx-field-lbl" }, [
                me("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              V(f(ct), {
                modelValue: $.value,
                "onUpdate:modelValue": re[11] || (re[11] = (ve) => $.value = ve),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: nt(Sn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (w(), C("p", Sk, [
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
      V(uk, {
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
          v("span", Ck, [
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
          v("div", Nk, [
            v("p", Ik, [
              re[31] || (re[31] = me("Delete ", -1)),
              v("strong", null, j(dn.value?.title), 1),
              re[32] || (re[32] = me("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      v("main", {
        class: _e(["kx-body", { "kx-body--state": !p.value && !W.value.length }])
      }, [
        c.value && a.value.length ? (w(), ue(f(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ae(() => [
            me(j(c.value) + " ", 1),
            V(f(ye), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: lt
            })
          ]),
          _: 1
        })) : Y("", !0),
        p.value ? (w(), C("div", Mk, [
          v("div", Tk, [
            (w(), C(de, null, Oe(3, (ve) => v("div", {
              key: ve,
              class: "wf-list-skeleton-row"
            }, [
              V(f(nc), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              V(f(nc), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : c.value && !a.value.length ? (w(), C("div", Ok, [
          re[35] || (re[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", Ak, j(c.value), 1),
          V(f(ye), {
            label: "Retry",
            onClick: lt
          })
        ])) : !W.value.length && !b.value.trim() && !ce.value ? (w(), C("div", Rk, [
          v("div", Dk, [
            V(f(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          re[36] || (re[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          re[37] || (re[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : W.value.length ? _.value === "cards" ? (w(), ue(ik, {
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
          onExportError: re[16] || (re[16] = (ve) => h.value = ve),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: F,
          onMoveToFolder: H,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (w(), ue(b0, {
          key: 6,
          items: xe.value,
          folders: l.value,
          "all-labels": ee.value,
          "show-folder-col": S.value !== "folder" && l.value.length > 0,
          draggable: S.value === "folder" && l.value.length > 0,
          onOpen: Si,
          onLabelsSaved: O,
          onLabelError: re[17] || (re[17] = (ve) => g.value = ve),
          onExportError: re[18] || (re[18] = (ve) => h.value = ve),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: F,
          onMoveToFolder: H,
          onRenameFolder: pe,
          onDeleteFolder: ke
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (w(), C("div", Pk, [
          v("div", Lk, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          re[38] || (re[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", Bk, j(ce.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${b.value}".`), 1),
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
  return op() ? (er(e), !0) : !1;
}
function tn(e) {
  return typeof e == "function" ? e() : f(e);
}
const Fk = typeof window < "u" && typeof document < "u", zk = (e) => typeof e < "u", Hk = Object.prototype.toString, Uk = (e) => Hk.call(e) === "[object Object]", qk = () => {
};
function Wk(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const Dp = (e) => e();
function jk(e = Dp) {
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
  return { isActive: xw(t), pause: n, resume: i, eventFilter: o };
}
function _c(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function Gk(e, t, n = {}) {
  const {
    eventFilter: i = Dp,
    ...o
  } = n;
  return Ne(
    e,
    Wk(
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
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = jk(i);
  return { stop: Gk(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function Yk(e, t = {}) {
  if (!Ll(e))
    return $w(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = Ew(() => ({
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
  function n(d, { flush: p = "sync", deep: h = !1, timeout: g, throwOnTimeout: b } = {}) {
    let y = null;
    const S = [new Promise((_) => {
      y = Ne(
        e,
        (m) => {
          d(m) !== t && (y?.(), _(m));
        },
        {
          flush: p,
          deep: h,
          immediate: !0
        }
      );
    })];
    return g != null && S.push(
      _c(g, b).then(() => tn(e)).finally(() => y?.())
    ), Promise.race(S);
  }
  function i(d, p) {
    if (!Ll(d))
      return n((m) => m === d, p);
    const { flush: h = "sync", deep: g = !1, timeout: b, throwOnTimeout: y } = p ?? {};
    let E = null;
    const _ = [new Promise((m) => {
      E = Ne(
        [e, d],
        ([N, $]) => {
          t !== (N === $) && (E?.(), m(N));
        },
        {
          flush: h,
          deep: g,
          immediate: !0
        }
      );
    })];
    return b != null && _.push(
      _c(b, y).then(() => tn(e)).finally(() => (E?.(), tn(e)))
    ), Promise.race(_);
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
      const g = Array.from(h);
      return g.includes(d) || g.includes(tn(d));
    }, p);
  }
  function u(d) {
    return c(1, d);
  }
  function c(d = 1, p) {
    let h = -1;
    return n(() => (h += 1, h >= d), p);
  }
  return Array.isArray(tn(e)) ? {
    toMatch: n,
    toContains: l,
    changed: u,
    changedTimes: c,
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
    changed: u,
    changedTimes: c,
    get not() {
      return tl(e, !t);
    }
  };
}
function nl(e) {
  return tl(e);
}
function Xk(e) {
  var t;
  const n = tn(e);
  return (t = n?.$el) != null ? t : n;
}
const Pp = Fk ? window : void 0;
function Lp(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = Pp) : [t, n, i, o] = e, !t)
    return qk;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], s = () => {
    r.forEach((c) => c()), r.length = 0;
  }, a = (c, d, p, h) => (c.addEventListener(d, p, h), () => c.removeEventListener(d, p, h)), l = Ne(
    () => [Xk(t), tn(o)],
    ([c, d]) => {
      if (s(), !c)
        return;
      const p = Uk(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((h) => i.map((g) => a(c, h, g, p)))
      );
    },
    { immediate: !0, flush: "post" }
  ), u = () => {
    l(), s();
  };
  return Ko(u), u;
}
function Kk(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function $c(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = Pp,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = i, l = Kk(t);
  return Lp(o, r, (c) => {
    c.repeat && tn(a) || l(c) && n(c);
  }, s);
}
function Zk(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ls(e, t, n, i = {}) {
  var o, r, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: u,
    deep: c = !1,
    defaultValue: d,
    shouldEmit: p
  } = i, h = jn(), g = n || h?.emit || ((o = h?.$emit) == null ? void 0 : o.bind(h)) || ((s = (r = h?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(h?.proxy));
  let b = u;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const y = (_) => a ? typeof a == "function" ? a(_) : Zk(_) : _, E = () => zk(e[t]) ? y(e[t]) : d, S = (_) => {
    p ? p(_) && g(b, _) : g(b, _);
  };
  if (l) {
    const _ = E(), m = G(_);
    let N = !1;
    return Ne(
      () => e[t],
      ($) => {
        N || (N = !0, m.value = y($), ze(() => N = !1));
      }
    ), Ne(
      m,
      ($) => {
        !N && ($ !== e[t] || c) && S($);
      },
      { deep: c }
    ), m;
  } else
    return q({
      get() {
        return E();
      },
      set(_) {
        S(_);
      }
    });
}
var Jk = { value: () => {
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
function Qk(e, t) {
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
    var n = this._, i = Qk(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((o = (e = i[r]).type) && (o = e_(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type)
        n[o] = Ec(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = Ec(n[o], e.name, null);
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
function e_(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Ec(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Jk, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var ol = "http://www.w3.org/1999/xhtml";
const xc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ol,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Jr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), xc.hasOwnProperty(t) ? { space: xc[t], local: e } : e;
}
function t_(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === ol && t.documentElement.namespaceURI === ol ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function n_(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Bp(e) {
  var t = Jr(e);
  return (t.local ? n_ : t_)(t);
}
function o_() {
}
function Kl(e) {
  return e == null ? o_ : function() {
    return this.querySelector(e);
  };
}
function i_(e) {
  typeof e != "function" && (e = Kl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new wt(i, this._parents);
}
function r_(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function s_() {
  return [];
}
function Vp(e) {
  return e == null ? s_ : function() {
    return this.querySelectorAll(e);
  };
}
function a_(e) {
  return function() {
    return r_(e.apply(this, arguments));
  };
}
function l_(e) {
  typeof e == "function" ? e = a_(e) : e = Vp(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && (i.push(e.call(l, l.__data__, u, s)), o.push(l));
  return new wt(i, o);
}
function Fp(e) {
  return function() {
    return this.matches(e);
  };
}
function zp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var u_ = Array.prototype.find;
function c_(e) {
  return function() {
    return u_.call(this.children, e);
  };
}
function d_() {
  return this.firstElementChild;
}
function f_(e) {
  return this.select(e == null ? d_ : c_(typeof e == "function" ? e : zp(e)));
}
var p_ = Array.prototype.filter;
function h_() {
  return Array.from(this.children);
}
function v_(e) {
  return function() {
    return p_.call(this.children, e);
  };
}
function g_(e) {
  return this.selectAll(e == null ? h_ : v_(typeof e == "function" ? e : zp(e)));
}
function m_(e) {
  typeof e != "function" && (e = Fp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new wt(i, this._parents);
}
function Hp(e) {
  return new Array(e.length);
}
function y_() {
  return new wt(this._enter || this._groups.map(Hp), this._parents);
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
function w_(e) {
  return function() {
    return e;
  };
}
function b_(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new wr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function k_(e, t, n, i, o, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, p = new Array(c), h;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", u.has(h) ? o[a] = l : u.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = u.get(h)) ? (i[a] = l, l.__data__ = r[a], u.delete(h)) : n[a] = new wr(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(p[a]) === l && (o[a] = l);
}
function __(e) {
  return e.__data__;
}
function $_(e, t) {
  if (!arguments.length)
    return Array.from(this, __);
  var n = t ? k_ : b_, i = this._parents, o = this._groups;
  typeof e != "function" && (e = w_(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = i[u], d = o[u], p = d.length, h = E_(e.call(c, c && c.__data__, u, i)), g = h.length, b = a[u] = new Array(g), y = s[u] = new Array(g), E = l[u] = new Array(p);
    n(c, d, b, y, E, h, t);
    for (var S = 0, _ = 0, m, N; S < g; ++S)
      if (m = b[S]) {
        for (S >= _ && (_ = S + 1); !(N = y[_]) && ++_ < g; )
          ;
        m._next = N || null;
      }
  }
  return s = new wt(s, i), s._enter = a, s._exit = l, s;
}
function E_(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function x_() {
  return new wt(this._exit || this._groups.map(Hp), this._parents);
}
function S_(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function C_(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var u = n[l], c = i[l], d = u.length, p = a[l] = new Array(d), h, g = 0; g < d; ++g)
      (h = u[g] || c[g]) && (p[g] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new wt(a, this._parents);
}
function N_() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function I_(e) {
  e || (e = M_);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new wt(o, this._parents).order();
}
function M_(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function T_() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function O_() {
  return Array.from(this);
}
function A_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s)
        return s;
    }
  return null;
}
function R_() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function D_() {
  return !this.node();
}
function P_(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function L_(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function B_(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function V_(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function F_(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function z_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function H_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function U_(e, t) {
  var n = Jr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? B_ : L_ : typeof t == "function" ? n.local ? H_ : z_ : n.local ? F_ : V_)(n, t));
}
function Up(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function q_(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function W_(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function j_(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function G_(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? q_ : typeof t == "function" ? j_ : W_)(e, t, n ?? "")) : lo(this.node(), e);
}
function lo(e, t) {
  return e.style.getPropertyValue(t) || Up(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Y_(e) {
  return function() {
    delete this[e];
  };
}
function X_(e, t) {
  return function() {
    this[e] = t;
  };
}
function K_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Z_(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Y_ : typeof t == "function" ? K_ : X_)(e, t)) : this.node()[e];
}
function qp(e) {
  return e.trim().split(/^|\s+/);
}
function Zl(e) {
  return e.classList || new Wp(e);
}
function Wp(e) {
  this._node = e, this._names = qp(e.getAttribute("class") || "");
}
Wp.prototype = {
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
function jp(e, t) {
  for (var n = Zl(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function Gp(e, t) {
  for (var n = Zl(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function J_(e) {
  return function() {
    jp(this, e);
  };
}
function Q_(e) {
  return function() {
    Gp(this, e);
  };
}
function e$(e, t) {
  return function() {
    (t.apply(this, arguments) ? jp : Gp)(this, e);
  };
}
function t$(e, t) {
  var n = qp(e + "");
  if (arguments.length < 2) {
    for (var i = Zl(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? e$ : t ? J_ : Q_)(n, t));
}
function n$() {
  this.textContent = "";
}
function o$(e) {
  return function() {
    this.textContent = e;
  };
}
function i$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function r$(e) {
  return arguments.length ? this.each(e == null ? n$ : (typeof e == "function" ? i$ : o$)(e)) : this.node().textContent;
}
function s$() {
  this.innerHTML = "";
}
function a$(e) {
  return function() {
    this.innerHTML = e;
  };
}
function l$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function u$(e) {
  return arguments.length ? this.each(e == null ? s$ : (typeof e == "function" ? l$ : a$)(e)) : this.node().innerHTML;
}
function c$() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function d$() {
  return this.each(c$);
}
function f$() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function p$() {
  return this.each(f$);
}
function h$(e) {
  var t = typeof e == "function" ? e : Bp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function v$() {
  return null;
}
function g$(e, t) {
  var n = typeof e == "function" ? e : Bp(e), i = t == null ? v$ : typeof t == "function" ? t : Kl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function m$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function y$() {
  return this.each(m$);
}
function w$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function b$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function k$(e) {
  return this.select(e ? b$ : w$);
}
function _$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function $$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function E$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function x$(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function S$(e, t, n) {
  return function() {
    var i = this.__on, o, r = $$(t);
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
function C$(e, t, n) {
  var i = E$(e + ""), o, r = i.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, u = a.length, c; l < u; ++l)
        for (o = 0, c = a[l]; o < r; ++o)
          if ((s = i[o]).type === c.type && s.name === c.name)
            return c.value;
    }
    return;
  }
  for (a = t ? S$ : x$, o = 0; o < r; ++o)
    this.each(a(i[o], t, n));
  return this;
}
function Yp(e, t, n) {
  var i = Up(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function N$(e, t) {
  return function() {
    return Yp(this, e, t);
  };
}
function I$(e, t) {
  return function() {
    return Yp(this, e, t.apply(this, arguments));
  };
}
function M$(e, t) {
  return this.each((typeof t == "function" ? I$ : N$)(e, t));
}
function* T$() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var Xp = [null];
function wt(e, t) {
  this._groups = e, this._parents = t;
}
function vi() {
  return new wt([[document.documentElement]], Xp);
}
function O$() {
  return this;
}
wt.prototype = vi.prototype = {
  constructor: wt,
  select: i_,
  selectAll: l_,
  selectChild: f_,
  selectChildren: g_,
  filter: m_,
  data: $_,
  enter: y_,
  exit: x_,
  join: S_,
  merge: C_,
  selection: O$,
  order: N_,
  sort: I_,
  call: T_,
  nodes: O_,
  node: A_,
  size: R_,
  empty: D_,
  each: P_,
  attr: U_,
  style: G_,
  property: Z_,
  classed: t$,
  text: r$,
  html: u$,
  raise: d$,
  lower: p$,
  append: h$,
  insert: g$,
  remove: y$,
  clone: k$,
  datum: _$,
  on: C$,
  dispatch: M$,
  [Symbol.iterator]: T$
};
function Ct(e) {
  return typeof e == "string" ? new wt([[document.querySelector(e)]], [document.documentElement]) : new wt([[e]], Xp);
}
function A$(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function Pt(e, t) {
  if (e = A$(e), t === void 0 && (t = e.currentTarget), t) {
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
const R$ = { passive: !1 }, Zo = { capture: !0, passive: !1 };
function Bs(e) {
  e.stopImmediatePropagation();
}
function no(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Kp(e) {
  var t = e.document.documentElement, n = Ct(e).on("dragstart.drag", no, Zo);
  "onselectstart" in t ? n.on("selectstart.drag", no, Zo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Zp(e, t) {
  var n = e.document.documentElement, i = Ct(e).on("dragstart.drag", null);
  t && (i.on("click.drag", no, Zo), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Di = (e) => () => e;
function il(e, {
  sourceEvent: t,
  subject: n,
  target: i,
  identifier: o,
  active: r,
  x: s,
  y: a,
  dx: l,
  dy: u,
  dispatch: c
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
    dy: { value: u, enumerable: !0, configurable: !0 },
    _: { value: c }
  });
}
il.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function D$(e) {
  return !e.ctrlKey && !e.button;
}
function P$() {
  return this.parentNode;
}
function L$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function B$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function V$() {
  var e = D$, t = P$, n = L$, i = B$, o = {}, r = Zr("start", "drag", "end"), s = 0, a, l, u, c, d = 0;
  function p(m) {
    m.on("mousedown.drag", h).filter(i).on("touchstart.drag", y).on("touchmove.drag", E, R$).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, N) {
    if (!(c || !e.call(this, m, N))) {
      var $ = _(this, t.call(this, m, N), m, N, "mouse");
      $ && (Ct(m.view).on("mousemove.drag", g, Zo).on("mouseup.drag", b, Zo), Kp(m.view), Bs(m), u = !1, a = m.clientX, l = m.clientY, $("start", m));
    }
  }
  function g(m) {
    if (no(m), !u) {
      var N = m.clientX - a, $ = m.clientY - l;
      u = N * N + $ * $ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    Ct(m.view).on("mousemove.drag mouseup.drag", null), Zp(m.view, u), no(m), o.mouse("end", m);
  }
  function y(m, N) {
    if (e.call(this, m, N)) {
      var $ = m.changedTouches, T = t.call(this, m, N), M = $.length, A, D;
      for (A = 0; A < M; ++A)
        (D = _(this, T, m, N, $[A].identifier, $[A])) && (Bs(m), D("start", m, $[A]));
    }
  }
  function E(m) {
    var N = m.changedTouches, $ = N.length, T, M;
    for (T = 0; T < $; ++T)
      (M = o[N[T].identifier]) && (no(m), M("drag", m, N[T]));
  }
  function S(m) {
    var N = m.changedTouches, $ = N.length, T, M;
    for (c && clearTimeout(c), c = setTimeout(function() {
      c = null;
    }, 500), T = 0; T < $; ++T)
      (M = o[N[T].identifier]) && (Bs(m), M("end", m, N[T]));
  }
  function _(m, N, $, T, M, A) {
    var D = r.copy(), z = Pt(A || $, N), R, J, k;
    if ((k = n.call(m, new il("beforestart", {
      sourceEvent: $,
      target: p,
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
          new il(x, {
            sourceEvent: P,
            subject: k,
            target: p,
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
  return p.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Di(!!m), p) : e;
  }, p.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Di(m), p) : t;
  }, p.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Di(m), p) : n;
  }, p.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Di(!!m), p) : i;
  }, p.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? p : m;
  }, p.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, p) : Math.sqrt(d);
  }, p;
}
function Jl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Jp(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function gi() {
}
var Jo = 0.7, br = 1 / Jo, oo = "\\s*([+-]?\\d+)\\s*", Qo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Wt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", F$ = /^#([0-9a-f]{3,8})$/, z$ = new RegExp(`^rgb\\(${oo},${oo},${oo}\\)$`), H$ = new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`), U$ = new RegExp(`^rgba\\(${oo},${oo},${oo},${Qo}\\)$`), q$ = new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${Qo}\\)$`), W$ = new RegExp(`^hsl\\(${Qo},${Wt},${Wt}\\)$`), j$ = new RegExp(`^hsla\\(${Qo},${Wt},${Wt},${Qo}\\)$`), Sc = {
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
Jl(gi, Hn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Cc,
  // Deprecated! Use color.formatHex.
  formatHex: Cc,
  formatHex8: G$,
  formatHsl: Y$,
  formatRgb: Nc,
  toString: Nc
});
function Cc() {
  return this.rgb().formatHex();
}
function G$() {
  return this.rgb().formatHex8();
}
function Y$() {
  return Qp(this).formatHsl();
}
function Nc() {
  return this.rgb().formatRgb();
}
function Hn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = F$.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Ic(t) : n === 3 ? new mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Pi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Pi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = z$.exec(e)) ? new mt(t[1], t[2], t[3], 1) : (t = H$.exec(e)) ? new mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = U$.exec(e)) ? Pi(t[1], t[2], t[3], t[4]) : (t = q$.exec(e)) ? Pi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = W$.exec(e)) ? Oc(t[1], t[2] / 100, t[3] / 100, 1) : (t = j$.exec(e)) ? Oc(t[1], t[2] / 100, t[3] / 100, t[4]) : Sc.hasOwnProperty(e) ? Ic(Sc[e]) : e === "transparent" ? new mt(NaN, NaN, NaN, 0) : null;
}
function Ic(e) {
  return new mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Pi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new mt(e, t, n, i);
}
function X$(e) {
  return e instanceof gi || (e = Hn(e)), e ? (e = e.rgb(), new mt(e.r, e.g, e.b, e.opacity)) : new mt();
}
function rl(e, t, n, i) {
  return arguments.length === 1 ? X$(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Jl(mt, rl, Jp(gi, {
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
    return new mt(Ln(this.r), Ln(this.g), Ln(this.b), kr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Mc,
  // Deprecated! Use color.formatHex.
  formatHex: Mc,
  formatHex8: K$,
  formatRgb: Tc,
  toString: Tc
}));
function Mc() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}`;
}
function K$() {
  return `#${Dn(this.r)}${Dn(this.g)}${Dn(this.b)}${Dn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Tc() {
  const e = kr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Ln(this.r)}, ${Ln(this.g)}, ${Ln(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function kr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Ln(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Dn(e) {
  return e = Ln(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Oc(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nt(e, t, n, i);
}
function Qp(e) {
  if (e instanceof Nt)
    return new Nt(e.h, e.s, e.l, e.opacity);
  if (e instanceof gi || (e = Hn(e)), !e)
    return new Nt();
  if (e instanceof Nt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Nt(s, a, l, e.opacity);
}
function Z$(e, t, n, i) {
  return arguments.length === 1 ? Qp(e) : new Nt(e, t, n, i ?? 1);
}
function Nt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Jl(Nt, Z$, Jp(gi, {
  brighter(e) {
    return e = e == null ? br : Math.pow(br, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new Nt(this.h, this.s, this.l * e, this.opacity);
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
    return new Nt(Ac(this.h), Li(this.s), Li(this.l), kr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = kr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ac(this.h)}, ${Li(this.s) * 100}%, ${Li(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ac(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Li(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Vs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Ql = (e) => () => e;
function J$(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function Q$(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function eE(e) {
  return (e = +e) == 1 ? eh : function(t, n) {
    return n - t ? Q$(t, n, e) : Ql(isNaN(t) ? n : t);
  };
}
function eh(e, t) {
  var n = t - e;
  return n ? J$(e, n) : Ql(isNaN(e) ? t : e);
}
const _r = (function e(t) {
  var n = eE(t);
  function i(o, r) {
    var s = n((o = rl(o)).r, (r = rl(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), u = eh(o.opacity, r.opacity);
    return function(c) {
      return o.r = s(c), o.g = a(c), o.b = l(c), o.opacity = u(c), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function tE(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function nE(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function oE(e, t) {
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
function iE(e, t) {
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
function rE(e, t) {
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
var sl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Fs = new RegExp(sl.source, "g");
function sE(e) {
  return function() {
    return e;
  };
}
function aE(e) {
  return function(t) {
    return e(t) + "";
  };
}
function th(e, t) {
  var n = sl.lastIndex = Fs.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = sl.exec(e)) && (o = Fs.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Bt(i, o) })), n = Fs.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? aE(l[0].x) : sE(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c)
      a[(d = l[c]).i] = d.x(u);
    return a.join("");
  });
}
function Bo(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Ql(t) : (n === "number" ? Bt : n === "string" ? (i = Hn(t)) ? (t = i, _r) : th : t instanceof Hn ? _r : t instanceof Date ? iE : nE(t) ? tE : Array.isArray(t) ? oE : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? rE : Bt)(e, t);
}
var Rc = 180 / Math.PI, al = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function nh(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Rc,
    skewX: Math.atan(l) * Rc,
    scaleX: s,
    scaleY: a
  };
}
var Bi;
function lE(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? al : nh(t.a, t.b, t.c, t.d, t.e, t.f);
}
function uE(e) {
  return e == null || (Bi || (Bi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Bi.setAttribute("transform", e), !(e = Bi.transform.baseVal.consolidate())) ? al : (e = e.matrix, nh(e.a, e.b, e.c, e.d, e.e, e.f));
}
function oh(e, t, n, i) {
  function o(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, p, h, g) {
    if (u !== d || c !== p) {
      var b = h.push("translate(", null, t, null, n);
      g.push({ i: b - 4, x: Bt(u, d) }, { i: b - 2, x: Bt(c, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(u, c, d, p) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), p.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Bt(u, c) })) : c && d.push(o(d) + "rotate(" + c + i);
  }
  function a(u, c, d, p) {
    u !== c ? p.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Bt(u, c) }) : c && d.push(o(d) + "skewX(" + c + i);
  }
  function l(u, c, d, p, h, g) {
    if (u !== d || c !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      g.push({ i: b - 4, x: Bt(u, d) }, { i: b - 2, x: Bt(c, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(u, c) {
    var d = [], p = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, p), s(u.rotate, c.rotate, d, p), a(u.skewX, c.skewX, d, p), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, p), u = c = null, function(h) {
      for (var g = -1, b = p.length, y; ++g < b; )
        d[(y = p[g]).i] = y.x(h);
      return d.join("");
    };
  };
}
var cE = oh(lE, "px, ", "px)", "deg)"), dE = oh(uE, ", ", ")", ")"), fE = 1e-12;
function Dc(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function pE(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function hE(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const or = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], p = s[2], h = c - a, g = d - l, b = h * h + g * g, y, E;
    if (b < fE)
      E = Math.log(p / u) / t, y = function(T) {
        return [
          a + T * h,
          l + T * g,
          u * Math.exp(t * T * E)
        ];
      };
    else {
      var S = Math.sqrt(b), _ = (p * p - u * u + i * b) / (2 * u * n * S), m = (p * p - u * u - i * b) / (2 * p * n * S), N = Math.log(Math.sqrt(_ * _ + 1) - _), $ = Math.log(Math.sqrt(m * m + 1) - m);
      E = ($ - N) / t, y = function(T) {
        var M = T * E, A = Dc(N), D = u / (n * S) * (A * hE(t * M + N) - pE(N));
        return [
          a + D * h,
          l + D * g,
          u * A / Dc(t * M + N)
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
var uo = 0, To = 0, So = 0, ih = 1e3, $r, Oo, Er = 0, Un = 0, Qr = 0, ei = typeof performance == "object" && performance.now ? performance : Date, rh = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function eu() {
  return Un || (rh(vE), Un = ei.now() + Qr);
}
function vE() {
  Un = 0;
}
function xr() {
  this._call = this._time = this._next = null;
}
xr.prototype = sh.prototype = {
  constructor: xr,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? eu() : +n) + (t == null ? 0 : +t), !this._next && Oo !== this && (Oo ? Oo._next = this : $r = this, Oo = this), this._call = e, this._time = n, ll();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ll());
  }
};
function sh(e, t, n) {
  var i = new xr();
  return i.restart(e, t, n), i;
}
function gE() {
  eu(), ++uo;
  for (var e = $r, t; e; )
    (t = Un - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --uo;
}
function Pc() {
  Un = (Er = ei.now()) + Qr, uo = To = 0;
  try {
    gE();
  } finally {
    uo = 0, yE(), Un = 0;
  }
}
function mE() {
  var e = ei.now(), t = e - Er;
  t > ih && (Qr -= t, Er = e);
}
function yE() {
  for (var e, t = $r, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : $r = n);
  Oo = e, ll(i);
}
function ll(e) {
  if (!uo) {
    To && (To = clearTimeout(To));
    var t = e - Un;
    t > 24 ? (e < 1 / 0 && (To = setTimeout(Pc, e - ei.now() - Qr)), So && (So = clearInterval(So))) : (So || (Er = ei.now(), So = setInterval(mE, ih)), uo = 1, rh(Pc));
  }
}
function Lc(e, t, n) {
  var i = new xr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var wE = Zr("start", "end", "cancel", "interrupt"), bE = [], ah = 0, Bc = 1, ul = 2, ir = 3, Vc = 4, cl = 5, rr = 6;
function es(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  kE(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: wE,
    tween: bE,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: ah
  });
}
function tu(e, t) {
  var n = Ot(e, t);
  if (n.state > ah)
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
function kE(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = sh(r, 0, n.time);
  function r(u) {
    n.state = Bc, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, p, h;
    if (n.state !== Bc)
      return l();
    for (c in i)
      if (h = i[c], h.name === n.name) {
        if (h.state === ir)
          return Lc(s);
        h.state === Vc ? (h.state = rr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[c]) : +c < t && (h.state = rr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[c]);
      }
    if (Lc(function() {
      n.state === ir && (n.state = Vc, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = ul, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ul) {
      for (n.state = ir, o = new Array(p = n.tween.length), c = 0, d = -1; c < p; ++c)
        (h = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = cl, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, c);
    n.state === cl && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = rr, n.timer.stop(), delete i[t];
    for (var u in i)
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
function _E(e) {
  return this.each(function() {
    sr(this, e);
  });
}
function $E(e, t) {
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
function EE(e, t, n) {
  var i, o;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var r = Xt(this, e), s = r.tween;
    if (s !== i) {
      o = (i = s).slice();
      for (var a = { name: t, value: n }, l = 0, u = o.length; l < u; ++l)
        if (o[l].name === t) {
          o[l] = a;
          break;
        }
      l === u && o.push(a);
    }
    r.tween = o;
  };
}
function xE(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Ot(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? $E : EE)(n, e, t));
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
function lh(e, t) {
  var n;
  return (typeof t == "number" ? Bt : t instanceof Hn ? _r : (n = Hn(t)) ? (t = n, _r) : th)(e, t);
}
function SE(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function CE(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function NE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function IE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function ME(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function TE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function OE(e, t) {
  var n = Jr(e), i = n === "transform" ? dE : lh;
  return this.attrTween(e, typeof t == "function" ? (n.local ? TE : ME)(n, i, nu(this, "attr." + e, t)) : t == null ? (n.local ? CE : SE)(n) : (n.local ? IE : NE)(n, i, t));
}
function AE(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function RE(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function DE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && RE(e, r)), n;
  }
  return o._value = t, o;
}
function PE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && AE(e, r)), n;
  }
  return o._value = t, o;
}
function LE(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = Jr(e);
  return this.tween(n, (i.local ? DE : PE)(i, t));
}
function BE(e, t) {
  return function() {
    tu(this, e).delay = +t.apply(this, arguments);
  };
}
function VE(e, t) {
  return t = +t, function() {
    tu(this, e).delay = t;
  };
}
function FE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? BE : VE)(t, e)) : Ot(this.node(), t).delay;
}
function zE(e, t) {
  return function() {
    Xt(this, e).duration = +t.apply(this, arguments);
  };
}
function HE(e, t) {
  return t = +t, function() {
    Xt(this, e).duration = t;
  };
}
function UE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? zE : HE)(t, e)) : Ot(this.node(), t).duration;
}
function qE(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Xt(this, e).ease = t;
  };
}
function WE(e) {
  var t = this._id;
  return arguments.length ? this.each(qE(t, e)) : Ot(this.node(), t).ease;
}
function jE(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Xt(this, e).ease = n;
  };
}
function GE(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(jE(this._id, e));
}
function YE(e) {
  typeof e != "function" && (e = Fp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new ln(i, this._parents, this._name, this._id);
}
function XE(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), p, h = 0; h < c; ++h)
      (p = l[h] || u[h]) && (d[h] = p);
  for (; a < i; ++a)
    s[a] = t[a];
  return new ln(s, this._parents, this._name, this._id);
}
function KE(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function ZE(e, t, n) {
  var i, o, r = KE(t) ? tu : Xt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function JE(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(ZE(n, e, t));
}
function QE(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function ex() {
  return this.on("end.remove", QE(this._id));
}
function tx(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Kl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, u = r[s] = new Array(l), c, d, p = 0; p < l; ++p)
      (c = a[p]) && (d = e.call(c, c.__data__, p, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[p] = d, es(u[p], t, n, p, u, Ot(c, n)));
  return new ln(r, this._parents, t, n);
}
function nx(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Vp(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var p = e.call(c, c.__data__, d, l), h, g = Ot(c, n), b = 0, y = p.length; b < y; ++b)
          (h = p[b]) && es(h, t, n, b, p, g);
        r.push(p), s.push(c);
      }
  return new ln(r, s, t, n);
}
var ox = vi.prototype.constructor;
function ix() {
  return new ox(this._groups, this._parents);
}
function rx(e, t) {
  var n, i, o;
  return function() {
    var r = lo(this, e), s = (this.style.removeProperty(e), lo(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function uh(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function sx(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = lo(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function ax(e, t, n) {
  var i, o, r;
  return function() {
    var s = lo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), lo(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function lx(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Xt(this, e), u = l.on, c = l.value[r] == null ? a || (a = uh(t)) : void 0;
    (u !== n || o !== c) && (i = (n = u).copy()).on(s, o = c), l.on = i;
  };
}
function ux(e, t, n) {
  var i = (e += "") == "transform" ? cE : lh;
  return t == null ? this.styleTween(e, rx(e, i)).on("end.style." + e, uh(e)) : typeof t == "function" ? this.styleTween(e, ax(e, i, nu(this, "style." + e, t))).each(lx(this._id, e)) : this.styleTween(e, sx(e, i, t), n).on("end.style." + e, null);
}
function cx(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function dx(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && cx(e, s, n)), i;
  }
  return r._value = t, r;
}
function fx(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, dx(e, t, n ?? ""));
}
function px(e) {
  return function() {
    this.textContent = e;
  };
}
function hx(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function vx(e) {
  return this.tween("text", typeof e == "function" ? hx(nu(this, "text", e)) : px(e == null ? "" : e + ""));
}
function gx(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function mx(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && gx(o)), t;
  }
  return i._value = e, i;
}
function yx(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, mx(e));
}
function wx() {
  for (var e = this._name, t = this._id, n = ch(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = Ot(l, t);
        es(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new ln(i, this._parents, e, n);
}
function bx() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var u = Xt(this, i), c = u.on;
      c !== e && (t = (e = c).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), u.on = t;
    }), o === 0 && r();
  });
}
var kx = 0;
function ln(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function ch() {
  return ++kx;
}
var Qt = vi.prototype;
ln.prototype = {
  constructor: ln,
  select: tx,
  selectAll: nx,
  selectChild: Qt.selectChild,
  selectChildren: Qt.selectChildren,
  filter: YE,
  merge: XE,
  selection: ix,
  transition: wx,
  call: Qt.call,
  nodes: Qt.nodes,
  node: Qt.node,
  size: Qt.size,
  empty: Qt.empty,
  each: Qt.each,
  on: JE,
  attr: OE,
  attrTween: LE,
  style: ux,
  styleTween: fx,
  text: vx,
  textTween: yx,
  remove: ex,
  tween: xE,
  delay: FE,
  duration: UE,
  ease: WE,
  easeVarying: GE,
  end: bx,
  [Symbol.iterator]: Qt[Symbol.iterator]
};
function _x(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var $x = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: _x
};
function Ex(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function xx(e) {
  var t, n;
  e instanceof ln ? (t = e._id, e = e._name) : (t = ch(), (n = $x).time = eu(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && es(l, e, t, u, s, n || Ex(l, t));
  return new ln(i, this._parents, e, t);
}
vi.prototype.interrupt = _E;
vi.prototype.transition = xx;
const Vi = (e) => () => e;
function Sx(e, {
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
function zs(e) {
  e.stopImmediatePropagation();
}
function Co(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Cx(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Nx() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Fc() {
  return this.__zoom || co;
}
function Ix(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Mx() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Tx(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function Ox() {
  var e = Cx, t = Nx, n = Tx, i = Ix, o = Mx, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = or, u = Zr("start", "zoom", "end"), c, d, p, h = 500, g = 150, b = 0, y = 10;
  function E(k) {
    k.property("__zoom", Fc).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", z).on("touchmove.zoom", R).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(k, I, x, P) {
    var L = k.selection ? k.selection() : k;
    L.property("__zoom", Fc), k !== L ? N(k, I, x, P) : L.interrupt().each(function() {
      $(this, arguments).event(P).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, E.scaleBy = function(k, I, x, P) {
    E.scaleTo(k, function() {
      var L = this.__zoom.k, U = typeof I == "function" ? I.apply(this, arguments) : I;
      return L * U;
    }, x, P);
  }, E.scaleTo = function(k, I, x, P) {
    E.transform(k, function() {
      var L = t.apply(this, arguments), U = this.__zoom, te = x == null ? m(L) : typeof x == "function" ? x.apply(this, arguments) : x, Q = U.invert(te), le = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(_(S(U, le), te, Q), L, s);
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
  function _(k, I, x) {
    var P = I[0] - x[0] * k.k, L = I[1] - x[1] * k.k;
    return P === k.x && L === k.y ? k : new nn(k.k, P, L);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function N(k, I, x, P) {
    k.on("start.zoom", function() {
      $(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      $(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, te = $(L, U).event(P), Q = t.apply(L, U), le = x == null ? m(Q) : typeof x == "function" ? x.apply(L, U) : x, Z = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), ie = L.__zoom, ne = typeof I == "function" ? I.apply(L, U) : I, ee = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
      return function(X) {
        if (X === 1)
          X = ne;
        else {
          var W = ee(X), ce = Z / W[2];
          X = new nn(ce, le[0] - W[0] * ce, le[1] - W[1] * ce);
        }
        te.zoom(null, X);
      };
    });
  }
  function $(k, I, x) {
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
      u.call(
        k,
        this.that,
        new Sx(k, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: u
        }),
        I
      );
    }
  };
  function M(k, ...I) {
    if (!e.apply(this, arguments))
      return;
    var x = $(this, I).event(k), P = this.__zoom, L = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, i.apply(this, arguments)))), U = Pt(k);
    if (x.wheel)
      (x.mouse[0][0] !== U[0] || x.mouse[0][1] !== U[1]) && (x.mouse[1] = P.invert(x.mouse[0] = U)), clearTimeout(x.wheel);
    else {
      if (P.k === L)
        return;
      x.mouse = [U, P.invert(U)], sr(this), x.start();
    }
    Co(k), x.wheel = setTimeout(te, g), x.zoom("mouse", n(_(S(P, L), x.mouse[0], x.mouse[1]), x.extent, s));
    function te() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...I) {
    if (p || !e.apply(this, arguments))
      return;
    var x = k.currentTarget, P = $(this, I, !0).event(k), L = Ct(k.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = Pt(k, x), te = k.clientX, Q = k.clientY;
    Kp(k.view), zs(k), P.mouse = [U, this.__zoom.invert(U)], sr(this), P.start();
    function le(ie) {
      if (Co(ie), !P.moved) {
        var ne = ie.clientX - te, ee = ie.clientY - Q;
        P.moved = ne * ne + ee * ee > b;
      }
      P.event(ie).zoom("mouse", n(_(P.that.__zoom, P.mouse[0] = Pt(ie, x), P.mouse[1]), P.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), Zp(ie.view, P.moved), Co(ie), P.event(ie).end();
    }
  }
  function D(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, P = Pt(k.changedTouches ? k.changedTouches[0] : k, this), L = x.invert(P), U = x.k * (k.shiftKey ? 0.5 : 2), te = n(_(S(x, U), P, L), t.apply(this, I), s);
      Co(k), a > 0 ? Ct(this).transition().duration(a).call(N, te, P, k) : Ct(this).call(E.transform, te, P, k);
    }
  }
  function z(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = k.touches, P = x.length, L = $(this, I, k.changedTouches.length === P).event(k), U, te, Q, le;
      for (zs(k), te = 0; te < P; ++te)
        Q = x[te], le = Pt(Q, this), le = [le, this.__zoom.invert(le), Q.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!c);
      c && (c = clearTimeout(c)), U && (L.taps < 2 && (d = le[0], c = setTimeout(function() {
        c = null;
      }, h)), sr(this), L.start());
    }
  }
  function R(k, ...I) {
    if (this.__zooming) {
      var x = $(this, I).event(k), P = k.changedTouches, L = P.length, U, te, Q, le;
      for (Co(k), U = 0; U < L; ++U)
        te = P[U], Q = Pt(te, this), x.touch0 && x.touch0[2] === te.identifier ? x.touch0[0] = Q : x.touch1 && x.touch1[2] === te.identifier && (x.touch1[0] = Q);
      if (te = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ie = x.touch0[1], ne = x.touch1[0], ee = x.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, W = (W = ee[0] - ie[0]) * W + (W = ee[1] - ie[1]) * W;
        te = S(te, Math.sqrt(X / W)), Q = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + ee[0]) / 2, (ie[1] + ee[1]) / 2];
      } else if (x.touch0)
        Q = x.touch0[0], le = x.touch0[1];
      else
        return;
      x.zoom("touch", n(_(te, Q, le), x.extent, s));
    }
  }
  function J(k, ...I) {
    if (this.__zooming) {
      var x = $(this, I).event(k), P = k.changedTouches, L = P.length, U, te;
      for (zs(k), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), U = 0; U < L; ++U)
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
    var k = u.on.apply(u, arguments);
    return k === u ? E : k;
  }, E.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, E) : Math.sqrt(b);
  }, E.tapDistance = function(k) {
    return arguments.length ? (y = +k, E) : y;
  }, E;
}
var Ee = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(Ee || {}), ou = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(ou || {}), On = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(On || {}), En = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(En || {}), Sr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Sr || {}), Vo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Vo || {}), dh = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(dh || {});
const Ax = ["INPUT", "SELECT", "TEXTAREA"], Rx = typeof document < "u" ? document : null;
function dl(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return Ax.includes(i?.nodeName) || o || !!r;
}
function Dx(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function zc(e, t, n, i) {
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
function Px(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = Lx(n.code, e);
    return Array.isArray(e) ? e.some((o) => zc(n[i], o, t, n.type === "keyup")) : zc(n[i], e, t, n.type === "keyup");
  };
}
function Lx(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Fo(e, t) {
  const n = q(() => Le(t?.target) ?? Rx), i = vt(Le(e) === !0);
  let o = !1;
  const r = /* @__PURE__ */ new Set();
  let s = l(Le(e));
  Ne(
    () => Le(e),
    (u, c) => {
      typeof c == "boolean" && typeof u != "boolean" && a(), s = l(u);
    },
    {
      immediate: !0
    }
  ), Lp(["blur", "contextmenu"], a), $c(
    (...u) => s(...u),
    (u) => {
      var c, d;
      const p = Le(t?.actInsideInputWithModifier) ?? !0, h = Le(t?.preventDefault) ?? !1;
      if (o = Dx(u), (!o || o && !p) && dl(u))
        return;
      const b = ((d = (c = u.composedPath) == null ? void 0 : c.call(u)) == null ? void 0 : d[0]) || u.target, y = b?.nodeName === "BUTTON" || b?.nodeName === "A";
      !h && (o || !y) && u.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), $c(
    (...u) => s(...u),
    (u) => {
      const c = Le(t?.actInsideInputWithModifier) ?? !0;
      if (i.value) {
        if ((!o || o && !c) && dl(u))
          return;
        o = !1, i.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function a() {
    o = !1, r.clear(), i.value = Le(e) === !0;
  }
  function l(u) {
    return u === null ? (a(), () => !1) : typeof u == "boolean" ? (a(), i.value = u, () => !1) : Array.isArray(u) || typeof u == "string" ? Px(u, r) : u;
  }
  return i;
}
const fh = "vue-flow__node-desc", ph = "vue-flow__edge-desc", Bx = "vue-flow__aria-live", hh = ["Enter", " ", "Escape"], io = {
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
function vh(e, t) {
  return {
    x: un(e.x, t[0][0], t[1][0]),
    y: un(e.y, t[0][1], t[1][1])
  };
}
function Hc(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function xn(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Bn(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !xn(e);
}
function Ao(e) {
  return Bn(e) && "computedPosition" in e;
}
function Fi(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Vx(e) {
  return Fi(e.width) && Fi(e.height) && Fi(e.x) && Fi(e.y);
}
function Fx(e, t, n) {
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
function gh(e, t, n) {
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
function mh(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = i === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && r.add(a[i]);
  return t.filter((a) => r.has(a.id));
}
function zx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return mh(r, s, a, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.source === i).map((r) => n.find((s) => Bn(s) && s.id === r.target));
}
function Hx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return mh(r, s, a, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => xn(r) && r.target === i).map((r) => n.find((s) => Bn(s) && s.id === r.source));
}
function yh({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function Ux(e, t) {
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
function wh(e, t) {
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
function bh({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function qx(e, t) {
  return bh(wh(Ir(e), Ir(t)));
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
    t = wh(
      t,
      Ir({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return bh(t);
}
function kh(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...ni(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: u = !0, hidden: c = !1 } = a, d = l.width ?? a.width ?? null, p = l.height ?? a.height ?? null;
    if (o && !u || c)
      continue;
    const h = Nr(r, Cr(a)), g = d === null || p === null, b = i && h > 0, y = (d ?? 0) * (p ?? 0);
    (g || b || h >= y || a.dragging) && s.push(a);
  }
  return s;
}
function An(e, t) {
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
function Wx(e, t, n) {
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
function jx(e, t, n, i, o, r) {
  const { x: s, y: a } = ti(e, { x: t, y: n, zoom: i }), { x: l, y: u } = ti(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: i
    }
  ), c = o - l, d = r - u;
  return {
    left: Math.floor(s),
    top: Math.floor(a),
    right: Math.floor(c),
    bottom: Math.floor(d)
  };
}
function Uc(e, t, n, i, o, r = 0.1) {
  const s = Wx(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, u = Math.min(a, l), c = un(u, i, o), d = e.x + e.width / 2, p = e.y + e.height / 2, h = t / 2 - d * c, g = n / 2 - p * c, b = jx(e, h, g, c, t, n), y = {
    left: Math.min(b.left - s.left, 0),
    top: Math.min(b.top - s.top, 0),
    right: Math.min(b.right - s.right, 0),
    bottom: Math.min(b.bottom - s.bottom, 0)
  };
  return {
    x: h - y.left + y.right,
    y: g - y.top + y.bottom,
    zoom: c
  };
}
function Gx(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function _h(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : _h(n, t) : !1;
}
function oi(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function fl(e) {
  const t = e.ctrlKey && ii() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function qc(e, t, n) {
  return e < t ? un(Math.abs(e - t), 1, t) / t : e > n ? -un(Math.abs(e - n), 1, t) / t : 0;
}
function $h(e, t, n = 15, i = 40) {
  const o = qc(e.x, i, t.width - i) * n, r = qc(e.y, i, t.height - i) * n;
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
function Wc(e, t) {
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
              l && Ao(l) && Hs(s, l);
            }
            break;
          case "dimensions":
            if (Ao(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = a.dimensions) == null ? void 0 : i.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && Ao(l) && (!!l.dimensions.width && !!l.dimensions.height ? Hs(s, l) : ze(() => {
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
function jc(e) {
  return {
    item: e,
    type: "add"
  };
}
function Gc(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Yc(e, t, n, i, o) {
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
const Xc = () => {
};
function Se(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Xc, i = () => !1;
  const o = () => t.size > 0 || i(), r = (p) => {
    n = p;
  }, s = () => {
    n = Xc;
  }, a = (p) => {
    i = p;
  }, l = () => {
    i = () => !1;
  }, u = (p) => {
    t.delete(p);
  };
  return {
    on: (p) => {
      t.add(p);
      const h = () => u(p);
      return Ko(h), { off: h };
    },
    off: u,
    trigger: (p) => {
      const h = [n];
      return o() ? h.push(...t) : e && h.push(e), Promise.allSettled(h.map((g) => g(p)));
    },
    hasListeners: o,
    listeners: t,
    setEmitter: r,
    removeEmitter: s,
    setHasEmitListeners: a,
    removeHasEmitListeners: l
  };
}
function Kc(e, t, n) {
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
function Yx(e, t, n, i) {
  var o, r;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === i) && (!l.parentNode || !_h(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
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
function Eh(e) {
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
function Xx(e, t, n) {
  const [i, o, r, s] = typeof e != "string" ? Eh(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Kx(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = Xx(o, e, i);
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
    const [r, s, a, l] = Eh(o.padding), u = i?.computedPosition.x || 0, c = i?.computedPosition.y || 0;
    o = [
      [o.range[0][0] + u + l, o.range[0][1] + c + r],
      [o.range[1][0] + u - s, o.range[1][1] + c - a]
    ];
  }
  return o === "parent" ? [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
  ] : o;
}
function Zx({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function ru(e, t, n, i, o) {
  const r = Zx(e.dimensions, Kx(e, n, i, o)), s = vh(t, r);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function fo(e, t, n = Ee.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? tS(e);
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
function Zc(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function Jx({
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
  const u = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + o),
    y2: Math.max(e.y + i, t.y + r)
  };
  u.x === u.x2 && (u.x2 += 1), u.y === u.y2 && (u.y2 += 1);
  const c = Ir({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(c.x2, u.x2) - Math.max(c.x, u.x)), p = Math.max(0, Math.min(c.y2, u.y2) - Math.max(c.y, u.y));
  return Math.ceil(d * p) > 0;
}
function Qx(e, t, n = !1) {
  const i = typeof e.zIndex == "number";
  let o = i ? e.zIndex : 0;
  const r = t(e.source), s = t(e.target);
  return !r || !s ? 0 : (n && (o = i ? e.zIndex : Math.max(r.computedPosition.z || 0, s.computedPosition.z || 0)), o);
}
var ot = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(ot || {});
const Jc = {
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
    super((i = Jc[t]) == null ? void 0 : i.call(Jc, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function su(e) {
  return "clientX" in e;
}
function eS(e) {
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
const ii = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function tS(e) {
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
const nS = () => !0;
function qs(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function oS(e, t, n) {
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
const iS = 250;
function rS(e, t, n, i) {
  var o, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = oS(e, n, t + iS);
  for (const u of l) {
    const c = [...((o = u.handleBounds) == null ? void 0 : o.source) ?? [], ...((r = u.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of c) {
      if (i.nodeId === d.nodeId && i.type === d.type && i.id === d.id)
        continue;
      const { x: p, y: h } = fo(u, d, d.position, !0), g = Math.sqrt((p - e.x) ** 2 + (h - e.y) ** 2);
      g > t || (g < a ? (s = [{ ...d, x: p, y: h }], a = g) : g === a && s.push({ ...d, x: p, y: h }));
    }
  }
  if (!s.length)
    return null;
  if (s.length > 1) {
    const u = i.type === "source" ? "target" : "source";
    return s.find((c) => c.type === u) ?? s[0];
  }
  return s[0];
}
function Qc(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: i,
  fromHandleId: o,
  fromType: r,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: u = nS
}, c, d, p, h) {
  const g = r === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: y, y: E } = Ft(e), S = s.elementFromPoint(y, E), _ = S?.classList.contains(`${a}-flow__handle`) ? S : b, m = {
    handleDomNode: _,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (_) {
    const N = xh(void 0, _), $ = _.getAttribute("data-nodeid"), T = _.getAttribute("data-handleid"), M = _.classList.contains("connectable"), A = _.classList.contains("connectableend");
    if (!$ || !N)
      return m;
    const D = {
      source: g ? $ : i,
      sourceHandle: g ? T : o,
      target: g ? i : $,
      targetHandle: g ? o : T
    };
    m.connection = D;
    const R = M && A && (n === En.Strict ? g && N === "source" || !g && N === "target" : $ !== i || T !== o);
    m.isValid = R && u(D, {
      nodes: d,
      edges: c,
      sourceNode: p(D.source),
      targetNode: p(D.target)
    }), m.toHandle = Sh($, N, T, h, n, !0);
  }
  return m;
}
function xh(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function sS(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function aS(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function Sh(e, t, n, i, o, r = !1) {
  var s, a, l;
  const u = i.get(e);
  if (!u)
    return null;
  const c = o === En.Strict ? (s = u.handleBounds) == null ? void 0 : s[t] : [...((a = u.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = u.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? c?.find((p) => p.id === n) : c?.[0]) ?? null;
  return d && r ? { ...d, ...fo(u, d, d.position, !0) } : d;
}
const pl = {
  [Ee.Left]: Ee.Right,
  [Ee.Right]: Ee.Left,
  [Ee.Top]: Ee.Bottom,
  [Ee.Bottom]: Ee.Top
}, lS = ["production", "prod"];
function mi(e, ...t) {
  Ch() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function Ch() {
  return !lS.includes("production");
}
function ed(e, t, n, i, o) {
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
function hl(e, t, n, i, o, r = !1, s) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), ze(() => {
    s.blur();
  })) : n([e]);
}
function et(e) {
  return typeof f(e) < "u";
}
function uS(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new st(ot.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return xn(e) ? o = e : o = {
    ...e,
    id: yh(e)
  }, o = gh(o, void 0, i), Ux(o, t) ? !1 : o;
}
function cS(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new st(ot.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new st(ot.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: i ? yh(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function td(e, t, n) {
  const i = {}, o = [];
  for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    if (!Bn(s)) {
      n(
        new st(ot.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = Fx(s, t(s.id), s.parentNode);
    s.parentNode && (i[s.parentNode] = !0), o[r] = a;
  }
  for (const r of o) {
    const s = t(r.parentNode) || o.find((a) => a.id === r.parentNode);
    r.parentNode && !s && n(new st(ot.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || i[r.id]) && (i[r.id] && (r.isParent = !0), s && (s.isParent = !0));
  }
  return o;
}
function nd(e, t, n, i, o, r) {
  let s = o;
  const a = i.get(s) || /* @__PURE__ */ new Map();
  i.set(s, a.set(n, t)), s = `${o}-${e}`;
  const l = i.get(s) || /* @__PURE__ */ new Map();
  if (i.set(s, l.set(n, t)), r) {
    s = `${o}-${e}-${r}`;
    const u = i.get(s) || /* @__PURE__ */ new Map();
    i.set(s, u.set(n, t));
  }
}
function Ws(e, t, n) {
  e.clear();
  for (const i of n) {
    const { source: o, target: r, sourceHandle: s = null, targetHandle: a = null } = i, l = { edgeId: i.id, source: o, target: r, sourceHandle: s, targetHandle: a }, u = `${o}-${s}--${r}-${a}`, c = `${r}-${a}--${o}-${s}`;
    nd("source", l, c, e, o, s), nd("target", l, u, e, r, a);
  }
}
function od(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function js(e, t, n, i, o, r, s, a) {
  const l = [];
  for (const u of e) {
    const c = xn(u) ? u : uS(u, a, o, r);
    if (!c)
      continue;
    const d = n(c.source), p = n(c.target);
    if (!d || !p) {
      o(new st(ot.EDGE_SOURCE_TARGET_MISSING, c.id, c.source, c.target));
      continue;
    }
    if (!d) {
      o(new st(ot.EDGE_SOURCE_MISSING, c.id, c.source));
      continue;
    }
    if (!p) {
      o(new st(ot.EDGE_TARGET_MISSING, c.id, c.target));
      continue;
    }
    if (t && !t(c, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: p
    })) {
      o(new st(ot.EDGE_INVALID, c.id));
      continue;
    }
    const h = i(c.id);
    l.push({
      ...gh(c, h, r),
      sourceNode: d,
      targetNode: p
    });
  }
  return l;
}
const id = Symbol("vueFlow"), au = Symbol("nodeId"), Nh = Symbol("nodeRef"), dS = Symbol("edgeId"), fS = Symbol("edgeRef"), os = Symbol("slots");
function Ih(e) {
  const {
    vueFlowRef: t,
    snapToGrid: n,
    snapGrid: i,
    noDragClassName: o,
    nodeLookup: r,
    nodeExtent: s,
    nodeDragThreshold: a,
    viewport: l,
    autoPanOnNodeDrag: u,
    autoPanSpeed: c,
    nodesDraggable: d,
    panBy: p,
    findNode: h,
    multiSelectionActive: g,
    nodesSelectionActive: b,
    selectNodesOnDrag: y,
    removeSelectedElements: E,
    addSelectedNodes: S,
    updateNodePositions: _,
    emits: m
  } = Ue(), { onStart: N, onDrag: $, onStop: T, onClick: M, el: A, disabled: D, id: z, selectable: R, dragHandle: J } = e, k = vt(!1);
  let I = [], x, P = null, L = { x: void 0, y: void 0 }, U = { x: 0, y: 0 }, te = null, Q = !1, le = !1, Z = 0, ie = !1;
  const ne = Mh(), ee = ({ x: we, y: xe }) => {
    L = { x: we, y: xe };
    let B = !1;
    if (I = I.map((F) => {
      const O = { x: we - F.distance.x, y: xe - F.distance.y }, { computedPosition: H } = ru(
        F,
        n.value ? ns(O, i.value) : O,
        m.error,
        s.value,
        F.parentNode ? h(F.parentNode) : void 0
      );
      return B = B || F.position.x !== H.x || F.position.y !== H.y, F.position = H, F;
    }), le = le || B, !!B && (_(I, !0, !0), k.value = !0, te)) {
      const [F, O] = Us({
        id: z,
        dragItems: I,
        findNode: h
      });
      $({ event: te, node: F, nodes: O });
    }
  }, X = () => {
    if (!P)
      return;
    const [we, xe] = $h(U, P, c.value);
    if (we !== 0 || xe !== 0) {
      const B = {
        x: (L.x ?? 0) - we / l.value.zoom,
        y: (L.y ?? 0) - xe / l.value.zoom
      };
      p({ x: we, y: xe }) && ee(B);
    }
    Z = requestAnimationFrame(X);
  }, W = (we, xe) => {
    Q = !0;
    const B = h(z);
    !y.value && !g.value && B && (B.selected || E()), B && Le(R) && y.value && hl(
      B,
      g.value,
      S,
      E,
      b,
      !1,
      xe
    );
    const F = ne(we.sourceEvent);
    if (L = F, I = Yx(r.value, d.value, F, z), I.length) {
      const [O, H] = Us({
        id: z,
        dragItems: I,
        findNode: h
      });
      N({ event: we.sourceEvent, node: O, nodes: H });
    }
  }, ce = (we, xe) => {
    var B;
    we.sourceEvent.type === "touchmove" && we.sourceEvent.touches.length > 1 || (le = !1, a.value === 0 && W(we, xe), L = ne(we.sourceEvent), P = ((B = t.value) == null ? void 0 : B.getBoundingClientRect()) || null, U = Ft(we.sourceEvent, P));
  }, be = (we, xe) => {
    const B = ne(we.sourceEvent);
    if (!ie && Q && u.value && (ie = !0, X()), !Q) {
      const F = B.xSnapped - (L.x ?? 0), O = B.ySnapped - (L.y ?? 0);
      Math.sqrt(F * F + O * O) > a.value && W(we, xe);
    }
    (L.x !== B.xSnapped || L.y !== B.ySnapped) && I.length && Q && (te = we.sourceEvent, U = Ft(we.sourceEvent, P), ee(B));
  }, Ae = (we) => {
    let xe = !1;
    if (!Q && !k.value && !g.value) {
      const B = we.sourceEvent, F = ne(B), O = F.xSnapped - (L.x ?? 0), H = F.ySnapped - (L.y ?? 0), K = Math.sqrt(O * O + H * H);
      K !== 0 && K <= a.value && (M?.(B), xe = !0);
    }
    if (I.length && !xe) {
      le && (_(I, !1, !1), le = !1);
      const [B, F] = Us({
        id: z,
        dragItems: I,
        findNode: h
      });
      T({ event: we.sourceEvent, node: B, nodes: F });
    }
    I = [], k.value = !1, ie = !1, Q = !1, L = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ne([() => Le(D), A], ([we, xe], B, F) => {
    if (xe) {
      const O = Ct(xe);
      we || (x = V$().on("start", (H) => ce(H, xe)).on("drag", (H) => be(H, xe)).on("end", (H) => Ae(H)).filter((H) => {
        const K = H.target, pe = Le(J);
        return !H.button && (!o.value || !Kc(K, `.${o.value}`, xe) && (!pe || Kc(K, pe, xe)));
      }), O.call(x)), F(() => {
        O.on(".drag", null), x && (x.on("start", null), x.on("drag", null), x.on("end", null));
      });
    }
  }), k;
}
function pS() {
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
function hS(e, t) {
  const n = pS();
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
function Mh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = Ue();
  return (o) => {
    var r;
    const s = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = eS(o) ? o.sourceEvent : o, { x: l, y: u } = Ft(a, s), c = ni({ x: l, y: u }, e.value), { x: d, y: p } = n.value ? ns(c, t.value) : c;
    return {
      xSnapped: d,
      ySnapped: p,
      ...c
    };
  };
}
function zi() {
  return !0;
}
function Th({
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
    connectionMode: u,
    connectionRadius: c,
    connectOnClick: d,
    connectionClickStartHandle: p,
    nodesConnectable: h,
    autoPanOnConnect: g,
    autoPanSpeed: b,
    findNode: y,
    panBy: E,
    startConnection: S,
    updateConnection: _,
    endConnection: m,
    emits: N,
    viewport: $,
    edges: T,
    nodes: M,
    isValidConnection: A,
    nodeLookup: D
  } = Ue();
  let z = null, R = !1, J = null;
  function k(x) {
    var P;
    const L = Le(n) === "target", U = su(x), te = Hc(x.target), Q = x.currentTarget;
    if (Q && (U && x.button === 0 || !U)) {
      let le = function(ke) {
        B = Ft(ke, Ae), ee = rS(
          ni(B, $.value, !1, [1, 1]),
          c.value,
          D.value,
          H
        ), F || (O(), F = !0);
        const Me = Qc(
          ke,
          {
            handle: ee,
            connectionMode: u.value,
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
        J = Me.handleDomNode, z = Me.connection, R = aS(!!ee, Me.isValid);
        const Pe = {
          // from stays the same
          ...Ie,
          isValid: R,
          to: Me.toHandle && R ? ti({ x: Me.toHandle.x, y: Me.toHandle.y }, $.value) : B,
          toHandle: Me.toHandle,
          toPosition: R && Me.toHandle ? Me.toHandle.position : pl[H.position],
          toNode: Me.toHandle ? D.value.get(Me.toHandle.nodeId) : null
        };
        if (R && ee && Ie?.toHandle && Pe.toHandle && Ie.toHandle.type === Pe.toHandle.type && Ie.toHandle.nodeId === Pe.toHandle.nodeId && Ie.toHandle.id === Pe.toHandle.id && Ie.to.x === Pe.to.x && Ie.to.y === Pe.to.y)
          return;
        const Ve = ee ?? Me.toHandle;
        if (_(
          Ve && R ? ti(
            {
              x: Ve.x,
              y: Ve.y
            },
            $.value
          ) : B,
          Ve,
          sS(!!Ve, R)
        ), Ie = Pe, !ee && !R && !J)
          return qs(xe);
        z && z.source !== z.target && J && (qs(xe), xe = J, J.classList.add("connecting", "vue-flow__handle-connecting"), J.classList.toggle("valid", !!R), J.classList.toggle("vue-flow__handle-valid", !!R));
      }, Z = function(ke) {
        "touches" in ke && ke.touches.length > 0 || ((ee || J) && z && R && (r ? r(ke, z) : N.connect(z)), N.connectEnd(ke), o && s?.(ke), qs(xe), cancelAnimationFrame(X), m(ke), F = !1, R = !1, z = null, J = null, te.removeEventListener("mousemove", le), te.removeEventListener("mouseup", Z), te.removeEventListener("touchmove", le), te.removeEventListener("touchend", Z));
      };
      const ie = y(Le(t));
      let ne = Le(i) || A.value || zi;
      !ne && ie && (ne = (L ? ie.isValidSourcePos : ie.isValidTargetPos) || zi);
      let ee, X = 0;
      const { x: W, y: ce } = Ft(x), be = xh(Le(o), Q), Ae = (P = l.value) == null ? void 0 : P.getBoundingClientRect();
      if (!Ae || !be)
        return;
      const we = Sh(Le(t), be, Le(e), D.value, u.value);
      if (!we)
        return;
      let xe, B = Ft(x, Ae), F = !1;
      const O = () => {
        if (!g.value)
          return;
        const [ke, Me] = $h(B, Ae, b.value);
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
        toPosition: pl[H.position],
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
          x: W - Ae.left,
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
    if (!p.value) {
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
    if (!te && Q && (te = (U ? Q.isValidSourcePos : Q.isValidTargetPos) || zi), Q && (typeof Q.connectable > "u" ? h.value : Q.connectable) === !1)
      return;
    const le = Hc(x.target), Z = Qc(
      x,
      {
        handle: {
          nodeId: Le(t),
          id: Le(e),
          type: Le(n),
          position: Ee.Top,
          ...Ft(x)
        },
        connectionMode: u.value,
        fromNodeId: p.value.nodeId,
        fromHandleId: p.value.id ?? null,
        fromType: p.value.type,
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
function vS() {
  return Tt(au, "");
}
function Oh(e) {
  const t = e ?? vS() ?? "", n = Tt(Nh, G(null)), { findNode: i, edges: o, emits: r } = Ue(), s = i(t);
  return s || r.error(new st(ot.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: q(() => i(s.parentNode)),
    connectedEdges: q(() => An([s], o.value))
  };
}
function gS() {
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
function mS(e, t) {
  const n = gS();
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
function Ah() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: s, emits: a } = Ue();
  return (l, u = !1) => {
    const c = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, p = u ? 4 : 1, h = l.x * c * p, g = l.y * d * p, b = [];
    for (const y of e.value)
      if (y.draggable || s && typeof y.draggable > "u") {
        const E = { x: y.computedPosition.x + h, y: y.computedPosition.y + g }, { position: S } = ru(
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
const Hi = 0.1, yS = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function gn() {
  return mi("Viewport not initialized yet."), Promise.resolve(!1);
}
const wS = {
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
function bS(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Bo : or).scaleBy(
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
      const { x: u, y: c } = vh({ x: -i, y: -o }, e.translateExtent), d = co.translate(-u, -c).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Bo : or).transform(
        Gs(e.d3Selection, s?.duration, s?.ease, () => {
          a(!0);
        }),
        d
      ) : a(!1);
    });
  }
  return q(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (o) => t(1.2, o),
    zoomOut: (o) => t(1 / 1.2, o),
    zoomTo: (o, r) => new Promise((s) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Bo : or).scaleTo(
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
      padding: Hi,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const p of e.nodes)
        p.dimensions.width && p.dimensions.height && (o?.includeHiddenNodes || !p.hidden) && (!((r = o.nodes) != null && r.length) || (s = o.nodes) != null && s.length && o.nodes.includes(p.id)) && a.push(p);
      if (!a.length)
        return Promise.resolve(!1);
      const l = iu(a), { x: u, y: c, zoom: d } = Uc(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? Hi
      );
      return n(u, c, d, o);
    },
    setCenter: (o, r, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * a, u = e.dimensions.height / 2 - r * a;
      return n(l, u, a, s);
    },
    fitBounds: (o, r = { padding: Hi }) => {
      const { x: s, y: a, zoom: l } = Uc(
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
  } : wS);
}
function Gs(e, t = 0, n = yS, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function kS(e, t, n) {
  const i = ip(!0);
  return i.run(() => {
    const o = () => {
      i.run(() => {
        let b, y, E = !!(n.nodes.value.length || n.edges.value.length);
        b = Zn([e.modelValue, () => {
          var S, _;
          return (_ = (S = e.modelValue) == null ? void 0 : S.value) == null ? void 0 : _.length;
        }], ([S]) => {
          S && Array.isArray(S) && (y?.pause(), n.setElements(S), !y && !E && S.length ? E = !0 : y?.resume());
        }), y = Zn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([S, _]) => {
            var m;
            (m = e.modelValue) != null && m.value && Array.isArray(e.modelValue.value) && (b?.pause(), e.modelValue.value = [...S, ..._], ze(() => {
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
          var S, _;
          return (_ = (S = e.nodes) == null ? void 0 : S.value) == null ? void 0 : _.length;
        }], ([S]) => {
          S && Array.isArray(S) && (y?.pause(), n.setNodes(S), !y && !E && S.length ? E = !0 : y?.resume());
        }), y = Zn(
          [n.nodes, () => n.nodes.value.length],
          ([S]) => {
            var _;
            (_ = e.nodes) != null && _.value && Array.isArray(e.nodes.value) && (b?.pause(), e.nodes.value = [...S], ze(() => {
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
          var S, _;
          return (_ = (S = e.edges) == null ? void 0 : S.value) == null ? void 0 : _.length;
        }], ([S]) => {
          S && Array.isArray(S) && (y?.pause(), n.setEdges(S), !y && !E && S.length ? E = !0 : y?.resume());
        }), y = Zn(
          [n.edges, () => n.edges.value.length],
          ([S]) => {
            var _;
            (_ = e.edges) != null && _.value && Array.isArray(e.edges.value) && (b?.pause(), e.edges.value = [...S], ze(() => {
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
    }, u = () => {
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
    }, c = () => {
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
      for (const y of Object.keys(t)) {
        const E = y;
        if (!b.includes(E)) {
          const S = De(() => t[E]), _ = n[E];
          Ll(_) && i.run(() => {
            Ne(
              S,
              (m) => {
                et(m) && (_.value = m);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      o(), r(), s(), l(), a(), u(), c(), d(), p(), h();
    })();
  }), () => i.stop();
}
function _S() {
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
function $S(e, t) {
  const n = jn();
  kw(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      r.setEmitter(s), Ko(r.removeEmitter), r.setHasEmitListeners(() => i(o)), Ko(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const s = ES(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function ES(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Rh() {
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
      type: On.Bezier,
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
    hooks: _S(),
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
const xS = [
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
function SS(e, t, n) {
  const i = bS(e), o = (B) => {
    const F = B ?? [];
    e.hooks.updateNodeInternals.trigger(F);
  }, r = (B) => Hx(B, e.nodes, e.edges), s = (B) => zx(B, e.nodes, e.edges), a = (B) => An(B, e.edges), l = ({ id: B, type: F, nodeId: O }) => {
    var H;
    const K = B ? `-${F}-${B}` : `-${F}`;
    return Array.from(((H = e.connectionLookup.get(`${O}${K}`)) == null ? void 0 : H.values()) ?? []);
  }, u = (B) => {
    if (B)
      return t.value.get(B);
  }, c = (B) => {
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
        const ke = u($e.parentNode);
        Ie.position = {
          x: Ie.position.x - (((H = ke?.computedPosition) == null ? void 0 : H.x) ?? 0),
          y: Ie.position.y - (((K = ke?.computedPosition) == null ? void 0 : K.y) ?? 0)
        };
      }
      pe.push(Ie);
    }
    pe?.length && e.hooks.nodesChange.trigger(pe);
  }, p = (B) => {
    if (!e.vueFlowRef)
      return;
    const F = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!F)
      return;
    const O = window.getComputedStyle(F), { m22: H } = new window.DOMMatrixReadOnly(O.transform), K = [];
    for (const pe of B) {
      const $e = pe, Ie = u($e.id);
      if (Ie) {
        const ke = ts($e.nodeElement);
        if (!!(ke.width && ke.height && (Ie.dimensions.width !== ke.width || Ie.dimensions.height !== ke.height || $e.forceUpdate))) {
          const Pe = $e.nodeElement.getBoundingClientRect();
          Ie.dimensions = ke, Ie.handleBounds.source = ed("source", $e.nodeElement, Pe, H, Ie.id), Ie.handleBounds.target = ed("target", $e.nodeElement, Pe, H, Ie.id), K.push({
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
    const O = /* @__PURE__ */ new Set(), H = /* @__PURE__ */ new Set();
    for (const $e of B)
      Bn($e) ? O.add($e.id) : xn($e) && H.add($e.id);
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
    h(B, !0);
  }, E = (B) => {
    const O = (B || e.nodes).map((H) => (H.selected = !1, mn(H.id, !1)));
    e.hooks.nodesChange.trigger(O);
  }, S = (B) => {
    const O = (B || e.edges).map((H) => (H.selected = !1, mn(H.id, !1)));
    e.hooks.edgesChange.trigger(O);
  }, _ = (B) => {
    if (!B || !B.length)
      return h([], !1);
    const F = B.reduce(
      (O, H) => {
        const K = mn(H.id, !1);
        return Bn(H) ? O.nodes.push(K) : O.edges.push(K), O;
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
  }, $ = (B) => {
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
    !e.initialized && !F.length || (e.nodes = td(F, u, e.hooks.error.trigger));
  }, z = (B) => {
    const F = B instanceof Function ? B(e.edges) : B;
    if (!e.initialized && !F.length)
      return;
    const O = js(
      F,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Ws(e.connectionLookup, n.value, O), e.edges = O;
  }, R = (B) => {
    const F = B instanceof Function ? B([...e.nodes, ...e.edges]) : B;
    !e.initialized && !F.length || (D(F.filter(Bn)), z(F.filter(xn)));
  }, J = (B) => {
    let F = B instanceof Function ? B(e.nodes) : B;
    F = Array.isArray(F) ? F : [F];
    const O = td(F, u, e.hooks.error.trigger), H = [];
    for (const K of O)
      H.push(jc(K));
    H.length && e.hooks.nodesChange.trigger(H);
  }, k = (B) => {
    let F = B instanceof Function ? B(e.edges) : B;
    F = Array.isArray(F) ? F : [F];
    const O = js(
      F,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), H = [];
    for (const K of O)
      H.push(jc(K));
    H.length && e.hooks.edgesChange.trigger(H);
  }, I = (B, F = !0, O = !1) => {
    const H = B instanceof Function ? B(e.nodes) : B, K = Array.isArray(H) ? H : [H], pe = [], $e = [];
    function Ie(Me) {
      const Pe = a(Me);
      for (const Ve of Pe)
        (!et(Ve.deletable) || Ve.deletable) && $e.push(Yc(Ve.id, Ve.source, Ve.target, Ve.sourceHandle, Ve.targetHandle));
    }
    function ke(Me) {
      const Pe = [];
      for (const Ve of e.nodes)
        Ve.parentNode === Me && Pe.push(Ve);
      if (Pe.length) {
        for (const Ve of Pe)
          pe.push(Gc(Ve.id));
        F && Ie(Pe);
        for (const Ve of Pe)
          ke(Ve.id);
      }
    }
    for (const Me of K) {
      const Pe = typeof Me == "string" ? u(Me) : Me;
      Pe && (et(Pe.deletable) && !Pe.deletable || (pe.push(Gc(Pe.id)), F && Ie([Pe]), O && ke(Pe.id)));
    }
    $e.length && e.hooks.edgesChange.trigger($e), pe.length && e.hooks.nodesChange.trigger(pe);
  }, x = (B) => {
    const F = B instanceof Function ? B(e.edges) : B, O = Array.isArray(F) ? F : [F], H = [];
    for (const K of O) {
      const pe = typeof K == "string" ? c(K) : K;
      pe && (et(pe.deletable) && !pe.deletable || H.push(
        Yc(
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
    const H = c(B.id);
    if (!H)
      return !1;
    const K = e.edges.indexOf(H), pe = cS(B, F, H, O, e.hooks.error.trigger);
    if (pe) {
      const [$e] = js(
        [pe],
        e.isValidConnection,
        u,
        c,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, ke) => ke === K ? $e : Ie), Ws(e.connectionLookup, n.value, [$e]), $e;
    }
    return !1;
  }, L = (B, F, O = { replace: !1 }) => {
    const H = c(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    H.data = O.replace ? K : { ...H.data, ...K };
  }, U = (B) => Wc(B, e.nodes), te = (B) => {
    const F = Wc(B, e.edges);
    return Ws(e.connectionLookup, n.value, F), F;
  }, Q = (B, F, O = { replace: !1 }) => {
    const H = u(B);
    if (!H)
      return;
    const K = typeof F == "function" ? F(H) : F;
    O.replace ? e.nodes.splice(e.nodes.indexOf(H), 1, K) : Object.assign(H, K);
  }, le = (B, F, O = { replace: !1 }) => {
    const H = u(B);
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
    const F = Vx(B), O = F ? null : Ao(B) ? B : u(B.id);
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
  }, W = (B, F, O = !0) => {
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
      et(F.maxZoom) && N(F.maxZoom), et(F.minZoom) && m(F.minZoom), et(F.translateExtent) && $(F.translateExtent);
    };
    for (const pe of Object.keys(F)) {
      const $e = pe, Ie = F[$e];
      ![...xS, ...O].includes($e) && et(Ie) && (e[$e] = Ie);
    }
    nl(() => e.d3Zoom).not.toBeNull().then(K), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: p,
    setElements: R,
    setNodes: D,
    setEdges: z,
    addNodes: J,
    addEdges: k,
    removeNodes: I,
    removeEdges: x,
    findNode: u,
    findEdge: c,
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
    setTranslateExtent: $,
    setNodeExtent: T,
    setPaneClickDistance: M,
    removeSelectedElements: _,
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
    isNodeIntersecting: W,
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
        return nl(() => i.value.viewportInitialized).toBe(!0).then(() => {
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
      const B = Rh();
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
const CS = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], NS = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Vn = /* @__PURE__ */ Ce({
  ...NS,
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
    const n = yw(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = De(() => n.type ?? "source"), o = De(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: u,
      nodesConnectable: c,
      noDragClassName: d,
      noPanClassName: p
    } = Ue(), { id: h, node: g, nodeEl: b, connectedEdges: y } = Oh(), E = G(), S = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), _ = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), m = De(
      () => {
        var z, R, J, k, I, x;
        return ((z = s.value) == null ? void 0 : z.nodeId) === h && ((R = s.value) == null ? void 0 : R.id) === e.id && ((J = s.value) == null ? void 0 : J.type) === i.value || ((k = l.value) == null ? void 0 : k.nodeId) === h && ((I = l.value) == null ? void 0 : I.id) === e.id && ((x = l.value) == null ? void 0 : x.type) === i.value;
      }
    ), N = De(
      () => {
        var z, R, J;
        return ((z = a.value) == null ? void 0 : z.nodeId) === h && ((R = a.value) == null ? void 0 : R.id) === e.id && ((J = a.value) == null ? void 0 : J.type) === i.value;
      }
    ), { handlePointerDown: $, handleClick: T } = Th({
      nodeId: h,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), M = q(() => typeof e.connectable == "string" && e.connectable === "single" ? !y.value.some((z) => {
      const R = z[`${i.value}Handle`];
      return z[i.value] !== h ? !1 : R ? R === e.id : !0;
    }) : typeof e.connectable == "number" ? y.value.filter((z) => {
      const R = z[`${i.value}Handle`];
      return z[i.value] !== h ? !1 : R ? R === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(g, y.value) : et(e.connectable) ? e.connectable : c.value);
    je(() => {
      var z;
      if (!g.dimensions.width || !g.dimensions.height)
        return;
      const R = (z = g.handleBounds[i.value]) == null ? void 0 : z.find((U) => U.id === e.id);
      if (!u.value || R)
        return;
      const J = u.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !E.value || !J || !e.id)
        return;
      const k = b.value.getBoundingClientRect(), I = E.value.getBoundingClientRect(), x = window.getComputedStyle(J), { m22: P } = new window.DOMMatrixReadOnly(x.transform), L = {
        id: e.id,
        position: e.position,
        x: (I.left - k.left) / P,
        y: (I.top - k.top) / P,
        type: i.value,
        nodeId: h,
        ...ts(E.value)
      };
      g.handleBounds[i.value] = [...g.handleBounds[i.value] ?? [], L];
    });
    function A(z) {
      const R = su(z);
      M.value && S.value && (R && z.button === 0 || !R) && $(z);
    }
    function D(z) {
      !h || !a.value && !S.value || M.value && T(z);
    }
    return t({
      handleClick: T,
      handlePointerDown: $,
      onClick: D,
      onPointerDown: A
    }), (z, R) => (w(), C("div", {
      ref_key: "handle",
      ref: E,
      "data-id": `${f(r)}-${f(h)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(h),
      "data-handlepos": z.position,
      class: _e(["vue-flow__handle", [
        `vue-flow__handle-${z.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(p),
        i.value,
        {
          connectable: M.value,
          connecting: N.value,
          connectablestart: S.value,
          connectableend: _.value,
          connectionindicator: M.value && (S.value && !m.value || _.value && m.value)
        }
      ]]),
      onMousedown: A,
      onTouchstartPassive: A,
      onClick: D
    }, [
      Ye(z.$slots, "default", { id: z.id })
    ], 42, CS));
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
    qe(Vn, { type: "target", position: t, connectable: i, isValidConnection: o }),
    typeof a != "string" && a ? qe(a) : qe(de, [a]),
    qe(Vn, { type: "source", position: e, connectable: i, isValidConnection: r })
  ];
};
is.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
is.inheritAttrs = !1;
is.compatConfig = { MODE: 3 };
const IS = is, rs = function({
  targetPosition: e = Ee.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    qe(Vn, { type: "target", position: e, connectable: n, isValidConnection: i }),
    typeof r != "string" && r ? qe(r) : qe(de, [r])
  ];
};
rs.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
rs.inheritAttrs = !1;
rs.compatConfig = { MODE: 3 };
const MS = rs, ss = function({
  sourcePosition: e = Ee.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    typeof r != "string" && r ? qe(r) : qe(de, [r]),
    qe(Vn, { type: "source", position: e, connectable: n, isValidConnection: i })
  ];
};
ss.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
ss.inheritAttrs = !1;
ss.compatConfig = { MODE: 3 };
const TS = ss, OS = ["transform"], AS = ["width", "height", "x", "y", "rx", "ry"], RS = ["y"], DS = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, PS = /* @__PURE__ */ Ce({
  ...DS,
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
    const t = G({ x: 0, y: 0, width: 0, height: 0 }), n = G(null), i = q(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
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
      }, null, 12, AS)) : Y("", !0),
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
      ], 16, RS)
    ], 8, OS));
  }
}), LS = ["id", "d", "marker-end", "marker-start"], BS = ["d", "stroke-width"], VS = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, yi = /* @__PURE__ */ Ce({
  ...VS,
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
      v("path", Ho(f(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, LS),
      s.interactionWidth ? (w(), C("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, BS)) : Y("", !0),
      s.label && s.labelX && s.labelY ? (w(), ue(PS, {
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
function Dh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, s = Math.abs(i - t) / 2, a = i < t ? i + s : i - s;
  return [r, a, o, s];
}
function Ph({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i,
  sourceControlX: o,
  sourceControlY: r,
  targetControlX: s,
  targetControlY: a
}) {
  const l = e * 0.125 + o * 0.375 + s * 0.375 + n * 0.125, u = t * 0.125 + r * 0.375 + a * 0.375 + i * 0.125, c = Math.abs(l - e), d = Math.abs(u - t);
  return [l, u, c, d];
}
function Ui(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function rd({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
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
  } = e, [l, u] = rd({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: a
  }), [c, d] = rd({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [p, h, g, b] = Ph({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: r,
    sourceControlX: l,
    sourceControlY: u,
    targetControlX: c,
    targetControlY: d
  });
  return [
    `M${t},${n} C${l},${u} ${c},${d} ${o},${r}`,
    p,
    h,
    g,
    b
  ];
}
function sd({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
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
function Lh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = Ee.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = Ee.Top
  } = e, [a, l] = sd({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [u, c] = sd({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, p, h, g] = Ph({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: r,
    sourceControlX: a,
    sourceControlY: l,
    targetControlX: u,
    targetControlY: c
  });
  return [
    `M${t},${n} C${a},${l} ${u},${c} ${o},${r}`,
    d,
    p,
    h,
    g
  ];
}
const ad = {
  [Ee.Left]: { x: -1, y: 0 },
  [Ee.Right]: { x: 1, y: 0 },
  [Ee.Top]: { x: 0, y: -1 },
  [Ee.Bottom]: { x: 0, y: 1 }
};
function FS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n
}) {
  return t === Ee.Left || t === Ee.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function ld(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function zS({
  source: e,
  sourcePosition: t = Ee.Bottom,
  target: n,
  targetPosition: i = Ee.Top,
  center: o,
  offset: r
}) {
  const s = ad[t], a = ad[i], l = { x: e.x + s.x * r, y: e.y + s.y * r }, u = { x: n.x + a.x * r, y: n.y + a.y * r }, c = FS({
    source: l,
    sourcePosition: t,
    target: u
  }), d = c.x !== 0 ? "x" : "y", p = c[d];
  let h, g, b;
  const y = { x: 0, y: 0 }, E = { x: 0, y: 0 }, [S, _, m, N] = Dh({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    g = o.x ?? S, b = o.y ?? _;
    const T = [
      { x: g, y: l.y },
      { x: g, y: u.y }
    ], M = [
      { x: l.x, y: b },
      { x: u.x, y: b }
    ];
    s[d] === p ? h = d === "x" ? T : M : h = d === "x" ? M : T;
  } else {
    const T = [{ x: l.x, y: u.y }], M = [{ x: u.x, y: l.y }];
    if (d === "x" ? h = s.x === p ? M : T : h = s.y === p ? T : M, t === i) {
      const J = Math.abs(e[d] - n[d]);
      if (J <= r) {
        const k = Math.min(r - 1, r - J);
        s[d] === p ? y[d] = (l[d] > e[d] ? -1 : 1) * k : E[d] = (u[d] > n[d] ? -1 : 1) * k;
      }
    }
    if (t !== i) {
      const J = d === "x" ? "y" : "x", k = s[d] === a[J], I = l[J] > u[J], x = l[J] < u[J];
      (s[d] === 1 && (!k && I || k && x) || s[d] !== 1 && (!k && x || k && I)) && (h = d === "x" ? T : M);
    }
    const A = { x: l.x + y.x, y: l.y + y.y }, D = { x: u.x + E.x, y: u.y + E.y }, z = Math.max(Math.abs(A.x - h[0].x), Math.abs(D.x - h[0].x)), R = Math.max(Math.abs(A.y - h[0].y), Math.abs(D.y - h[0].y));
    z >= R ? (g = (A.x + D.x) / 2, b = h[0].y) : (g = h[0].x, b = (A.y + D.y) / 2);
  }
  return [[
    e,
    { x: l.x + y.x, y: l.y + y.y },
    ...h,
    { x: u.x + E.x, y: u.y + E.y },
    n
  ], g, b, m, N];
}
function HS(e, t, n, i) {
  const o = Math.min(ld(e, t) / 2, ld(t, n) / 2, i), { x: r, y: s } = t;
  if (e.x === r && r === n.x || e.y === s && s === n.y)
    return `L${r} ${s}`;
  if (e.y === s) {
    const u = e.x < n.x ? -1 : 1, c = e.y < n.y ? 1 : -1;
    return `L ${r + o * u},${s}Q ${r},${s} ${r},${s + o * c}`;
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
    centerY: u,
    offset: c = 20
  } = e, [d, p, h, g, b] = zS({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: s,
    center: { x: l, y: u },
    offset: c
  });
  return [d.reduce((E, S, _) => {
    let m;
    return _ > 0 && _ < d.length - 1 ? m = HS(d[_ - 1], S, d[_ + 1], a) : m = `${_ === 0 ? "M" : "L"}${S.x} ${S.y}`, E += m, E;
  }, ""), p, h, g, b];
}
function US(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, s, a, l] = Dh({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, s, a, l];
}
const qS = Ce({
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
      const [n, i, o] = US(e);
      return qe(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), WS = qS, jS = Ce({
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
      return qe(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Bh = jS, GS = Ce({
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
    return () => qe(Bh, { ...e, ...t, borderRadius: 0 });
  }
}), YS = GS, XS = Ce({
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
}), KS = XS, ZS = Ce({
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
      const [n, i, o] = Lh({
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
}), JS = ZS, QS = {
  input: TS,
  default: IS,
  output: MS
}, eC = {
  default: KS,
  straight: WS,
  step: YS,
  smoothstep: Bh,
  simplebezier: JS
};
function tC(e, t, n) {
  const i = q(() => (b) => t.value.get(b)), o = q(() => (b) => n.value.get(b)), r = q(() => {
    const b = {
      ...eC,
      ...e.edgeTypes
    }, y = Object.keys(b);
    for (const E of e.edges)
      E.type && !y.includes(E.type) && (b[E.type] = E.type);
    return b;
  }), s = q(() => {
    const b = {
      ...QS,
      ...e.nodeTypes
    }, y = Object.keys(b);
    for (const E of e.nodes)
      E.type && !y.includes(E.type) && (b[E.type] = E.type);
    return b;
  }), a = q(() => e.onlyRenderVisibleElements ? kh(
    e.nodes,
    {
      x: 0,
      y: 0,
      width: e.dimensions.width,
      height: e.dimensions.height
    },
    e.viewport,
    !0
  ) : e.nodes), l = q(() => {
    if (e.onlyRenderVisibleElements) {
      const b = [];
      for (const y of e.edges) {
        const E = t.value.get(y.source), S = t.value.get(y.target);
        Jx({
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
  }), u = q(() => [...a.value, ...l.value]), c = q(() => {
    const b = [];
    for (const y of e.nodes)
      y.selected && b.push(y);
    return b;
  }), d = q(() => {
    const b = [];
    for (const y of e.edges)
      y.selected && b.push(y);
    return b;
  }), p = q(() => [
    ...c.value,
    ...d.value
  ]), h = q(() => {
    const b = [];
    for (const y of e.nodes)
      y.dimensions.width && y.dimensions.height && y.handleBounds !== void 0 && b.push(y);
    return b;
  }), g = q(
    () => a.value.length > 0 && h.value.length === a.value.length
  );
  return {
    getNode: i,
    getEdge: o,
    getElements: u,
    getEdgeTypes: r,
    getNodeTypes: s,
    getEdges: l,
    getNodes: a,
    getSelectedElements: p,
    getSelectedNodes: c,
    getSelectedEdges: d,
    getNodesInitialized: h,
    areNodesInitialized: g
  };
}
class Rn {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = jn()) == null ? void 0 : t.appContext.app, i = n?.config.globalProperties.$vueFlowStorage ?? Rn.instance;
    return Rn.instance = i ?? new Rn(), n && (n.config.globalProperties.$vueFlowStorage = Rn.instance), Rn.instance;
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
    const i = Rh(), o = Pl(i), r = {};
    for (const [p, h] of Object.entries(o.hooks)) {
      const g = `on${p.charAt(0).toUpperCase() + p.slice(1)}`;
      r[g] = h.on;
    }
    const s = {};
    for (const [p, h] of Object.entries(o.hooks))
      s[p] = h.trigger;
    const a = q(() => {
      const p = /* @__PURE__ */ new Map();
      for (const h of o.nodes)
        p.set(h.id, h);
      return p;
    }), l = q(() => {
      const p = /* @__PURE__ */ new Map();
      for (const h of o.edges)
        p.set(h.id, h);
      return p;
    }), u = tC(o, a, l), c = SS(o, a, l);
    c.setState({ ...o, ...n });
    const d = {
      ...r,
      ...u,
      ...c,
      ...Yk(o),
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
  const t = Rn.getInstance(), n = op(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Tt(id, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), u = t.create(l, o);
    a = u, (n ?? ip(!0)).run(() => {
      Ne(
        u.applyDefault,
        (d, p, h) => {
          const g = (y) => {
            u.applyNodeChanges(y);
          }, b = (y) => {
            u.applyEdgeChanges(y);
          };
          d ? (u.onNodesChange(g), u.onEdgesChange(b)) : (u.hooks.value.nodesChange.off(g), u.hooks.value.edgesChange.off(b)), h(() => {
            u.hooks.value.nodesChange.off(g), u.hooks.value.edgesChange.off(b);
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
  if (n && (an(id, a), n.vueFlowId = a.id), i) {
    const l = jn();
    l?.type.name !== "VueFlow" && a.emits.error(new st(ot.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function nC(e) {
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
const oC = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, iC = /* @__PURE__ */ Ce({
  ...oC,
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
}), rC = ["tabIndex"], sC = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, aC = /* @__PURE__ */ Ce({
  ...sC,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: s } = Ue(), a = Ah(), l = G(null), u = Ih({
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
    const c = q(() => iu(i.value)), d = q(() => ({
      width: `${c.value.width}px`,
      height: `${c.value.height}px`,
      top: `${c.value.y}px`,
      left: `${c.value.x}px`
    }));
    function p(g) {
      t.selectionContextMenu({ event: g, nodes: i.value });
    }
    function h(g) {
      r.value || io[g.key] && (g.preventDefault(), a(
        {
          x: io[g.key].x,
          y: io[g.key].y
        },
        g.shiftKey
      ));
    }
    return (g, b) => !f(s) && c.value.width && c.value.height ? (w(), C("div", {
      key: 0,
      class: _e(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: Ge({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      v("div", {
        ref_key: "el",
        ref: l,
        class: _e([{ dragging: f(u) }, "vue-flow__nodesselection-rect"]),
        style: Ge(d.value),
        tabIndex: f(r) ? void 0 : -1,
        onContextmenu: p,
        onKeydown: h
      }, null, 46, rC)
    ], 6)) : Y("", !0);
  }
});
function lC(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const uC = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, cC = /* @__PURE__ */ Ce({
  ...uC,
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
      nodesSelectionActive: u,
      getSelectedEdges: c,
      getSelectedNodes: d,
      removeNodes: p,
      removeEdges: h,
      selectionMode: g,
      deleteKeyCode: b,
      multiSelectionKeyCode: y,
      multiSelectionActive: E,
      edgeLookup: S,
      nodeLookup: _,
      connectionLookup: m,
      defaultEdgeOptions: N,
      connectionStartHandle: $,
      panOnDrag: T
    } = Ue(), M = vt(null), A = vt(/* @__PURE__ */ new Set()), D = vt(/* @__PURE__ */ new Set()), z = vt(null), R = De(() => l.value && (e.isSelecting || r.value)), J = De(() => $.value !== null);
    let k = !1, I = !1;
    const x = Fo(b, { actInsideInputWithModifier: !1 }), P = Fo(y);
    Ne(x, (ne) => {
      ne && (p(d.value), h(c.value), u.value = !1);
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
      o.paneClick(ne), s(), u.value = !1;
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
      var ee, X, W;
      if (z.value = ((ee = t.value) == null ? void 0 : ee.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ne.button !== 0 || ne.target !== M.value || !z.value)
        return;
      (W = (X = ne.target) == null ? void 0 : X.setPointerCapture) == null || W.call(X, ne.pointerId);
      const { x: ce, y: be } = lC(ne, z.value);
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
      const { x: X, y: W } = Ft(ne, z.value), { startX: ce = 0, startY: be = 0 } = a.value, Ae = {
        startX: ce,
        startY: be,
        x: X < ce ? X : ce,
        y: W < be ? W : be,
        width: Math.abs(X - ce),
        height: Math.abs(W - be)
      }, we = A.value, xe = D.value;
      A.value = new Set(
        kh(n.value, Ae, i.value, g.value === ou.Partial, !0).map(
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
      if (!od(we, A.value)) {
        const F = wn(_.value, A.value, !0);
        o.nodesChange(F);
      }
      if (!od(xe, D.value)) {
        const F = wn(S.value, D.value);
        o.edgesChange(F);
      }
      a.value = Ae, r.value = !0, u.value = !1;
    }
    function ie(ne) {
      var ee;
      ne.button !== 0 || !I || ((ee = ne.target) == null || ee.releasePointerCapture(ne.pointerId), !r.value && a.value && ne.target === M.value && U(ne), r.value = !1, a.value = null, u.value = A.value.size > 0, o.selectionEnd(ne), e.selectionKeyPressed && (k = !1), I = !1);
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
      f(r) && f(a) ? (w(), ue(iC, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : Y("", !0),
      f(u) && f(d).length ? (w(), ue(aC, { key: 1 })) : Y("", !0)
    ], 34));
  }
}), dC = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, fC = /* @__PURE__ */ Ce({
  ...dC,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = Ue(), o = q(() => n.value ? !i.value : !1), r = q(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (w(), C("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      Ye(s.$slots, "default")
    ], 4));
  }
}), pC = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, hC = /* @__PURE__ */ Ce({
  ...pC,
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
      panOnScrollMode: u,
      panOnScrollSpeed: c,
      panOnDrag: d,
      zoomOnDoubleClick: p,
      zoomOnPinch: h,
      zoomOnScroll: g,
      preventScrolling: b,
      noWheelClassName: y,
      noPanClassName: E,
      emits: S,
      connectionStartHandle: _,
      userSelectionActive: m,
      paneDragging: N,
      d3Zoom: $,
      d3Selection: T,
      d3ZoomHandler: M,
      viewport: A,
      viewportRef: D,
      paneClickDistance: z
    } = Ue();
    nC(D);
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
    ), ne = De(() => _.value !== null);
    je(() => {
      if (!D.value) {
        mi("Viewport element is missing");
        return;
      }
      const be = D.value, Ae = be.getBoundingClientRect(), we = Ox().clickDistance(z.value).scaleExtent([t.value, n.value]).translateExtent(o.value), xe = Ct(be).call(we), B = xe.on("wheel.zoom"), F = co.translate(i.value.x ?? 0, i.value.y ?? 0).scale(un(i.value.zoom ?? 1, t.value, n.value)), O = [
        [0, 0],
        [Ae.width, Ae.height]
      ], H = we.constrain()(F, O, o.value);
      we.transform(xe, H), we.wheelDelta(fl), $.value = we, T.value = xe, M.value = B, A.value = { x: H.x, y: H.y, zoom: H.k }, we.on("start", (K) => {
        var pe;
        if (!K.sourceEvent)
          return null;
        x = K.sourceEvent.button, R.value = !0;
        const $e = W(K.transform);
        ((pe = K.sourceEvent) == null ? void 0 : pe.type) === "mousedown" && (N.value = !0), P = $e, S.viewportChangeStart($e), S.moveStart({ event: K, flowTransform: $e });
      }), we.on("end", (K) => {
        if (!K.sourceEvent)
          return null;
        if (R.value = !1, N.value = !1, ee(Q.value, x ?? 0) && !I && S.paneContextMenu(K.sourceEvent), I = !1, X(P, K.transform)) {
          const pe = W(K.transform);
          P = pe, S.viewportChangeEnd(pe), S.moveEnd({ event: K, flowTransform: pe });
        }
      }), we.filter((K) => {
        var pe;
        const $e = te.value || g.value, Ie = h.value && K.ctrlKey, ke = K.button, Me = K.type === "wheel";
        if (ke === 1 && K.type === "mousedown" && (ce(K, "vue-flow__node") || ce(K, "vue-flow__edge")))
          return !0;
        if (!Q.value && !$e && !le.value && !p.value && !h.value || m.value || ne.value && !Me || !p.value && K.type === "dblclick" || ce(K, y.value) && Me || ce(K, E.value) && (!Me || le.value && Me && !te.value) || !h.value && K.ctrlKey && Me || !$e && !le.value && !Ie && Me)
          return !1;
        if (!h && K.type === "touchstart" && ((pe = K.touches) == null ? void 0 : pe.length) > 1)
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
            const pe = W(K.transform);
            I = ee(Q.value, x ?? 0), S.viewportChange(pe), S.move({ event: K, flowTransform: pe });
          });
        },
        { immediate: !0 }
      ), Ne(
        [m, le, u, te, h, b, y],
        () => {
          le.value && !te.value && !m.value ? xe.on(
            "wheel.zoom",
            (K) => {
              if (ce(K, y.value))
                return !1;
              const pe = te.value || g.value, $e = h.value && K.ctrlKey;
              if (!(!b.value || le.value || pe || $e))
                return !1;
              K.preventDefault(), K.stopImmediatePropagation();
              const ke = xe.property("__zoom").k || 1, Me = ii();
              if (!L.value && K.ctrlKey && h.value && Me) {
                const mo = Pt(K), Gn = fl(K), Sn = ke * 2 ** Gn;
                we.scaleTo(xe, Sn, mo, K);
                return;
              }
              const Pe = K.deltaMode === 1 ? 20 : 1;
              let Ve = u.value === Vo.Vertical ? 0 : K.deltaX * Pe, lt = u.value === Vo.Horizontal ? 0 : K.deltaY * Pe;
              !Me && K.shiftKey && u.value !== Vo.Vertical && !Ve && lt && (Ve = lt, lt = 0), we.translateBy(
                xe,
                -(Ve / ke) * c.value,
                -(lt / ke) * c.value
              );
              const ft = W(xe.property("__zoom"));
              k && clearTimeout(k), J.value ? (S.move({ event: K, flowTransform: ft }), S.viewportChange(ft), k = setTimeout(() => {
                S.moveEnd({ event: K, flowTransform: ft }), S.viewportChangeEnd(ft), J.value = !1;
              }, 150)) : (J.value = !0, S.moveStart({ event: K, flowTransform: ft }), S.viewportChangeStart(ft));
            },
            { passive: !1 }
          ) : typeof B < "u" && xe.on(
            "wheel.zoom",
            function(K, pe) {
              const $e = !b.value && K.type === "wheel" && !K.ctrlKey, Ie = te.value || g.value, ke = h.value && K.ctrlKey;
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
    function W(be) {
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
      V(cC, {
        "is-selecting": ie.value,
        "selection-key-pressed": f(U),
        class: _e({
          connecting: ne.value,
          dragging: f(N),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: ae(() => [
          V(fC, null, {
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
}), vC = ["id"], gC = ["id"], mC = ["id"], yC = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, wC = /* @__PURE__ */ Ce({
  ...yC,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = Ue();
    return (o, r) => (w(), C(de, null, [
      v("div", {
        id: `${f(fh)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + j(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, vC),
      v("div", {
        id: `${f(ph)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, gC),
      f(n) ? Y("", !0) : (w(), C("div", {
        key: 0,
        id: `${f(Bx)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, j(f(i)), 9, mC))
    ], 64));
  }
});
function bC() {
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
function kC(e, t, n) {
  return n === Ee.Left ? e - t : n === Ee.Right ? e + t : e;
}
function _C(e, t, n) {
  return n === Ee.Top ? e - t : n === Ee.Bottom ? e + t : e;
}
const lu = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: i = Ee.Top,
  type: o
}) {
  return qe("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: kC(t, e, i),
    cy: _C(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
lu.props = ["radius", "centerX", "centerY", "position", "type"];
lu.compatConfig = { MODE: 3 };
const ud = lu, $C = Ce({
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
      removeSelectedEdges: u,
      findEdge: c,
      findNode: d,
      isValidConnection: p,
      multiSelectionActive: h,
      disableKeyboardA11y: g,
      elementsSelectable: b,
      edgesUpdatable: y,
      edgesFocusable: E,
      hooks: S
    } = Ue(), _ = q(() => c(e.id)), { emit: m, on: N } = hS(_.value, r), $ = Tt(os), T = jn(), M = G(!1), A = G(!1), D = G(""), z = G(null), R = G("source"), J = G(null), k = De(
      () => typeof _.value.selectable > "u" ? b.value : _.value.selectable
    ), I = De(() => typeof _.value.updatable > "u" ? y.value : _.value.updatable), x = De(() => typeof _.value.focusable > "u" ? E.value : _.value.focusable);
    an(dS, e.id), an(fS, J);
    const P = q(() => _.value.class instanceof Function ? _.value.class(_.value) : _.value.class), L = q(() => _.value.style instanceof Function ? _.value.style(_.value) : _.value.style), U = q(() => {
      const F = _.value.type || "default", O = $?.[`edge-${F}`];
      if (O)
        return O;
      let H = _.value.template ?? l.value[F];
      if (typeof H == "string" && T) {
        const K = Object.keys(T.appContext.components);
        K && K.includes(F) && (H = sp(F, !1));
      }
      return H && typeof H != "string" ? H : (r.error(new st(ot.EDGE_TYPE_MISSING, H)), !1);
    }), { handlePointerDown: te } = Th({
      nodeId: D,
      handleId: z,
      type: R,
      isValidConnection: p,
      edgeUpdaterType: R,
      onEdgeUpdate: Z,
      onEdgeUpdateEnd: ie
    });
    return () => {
      const F = d(_.value.source), O = d(_.value.target), H = "pathOptions" in _.value ? _.value.pathOptions : {};
      if (!F && !O)
        return r.error(new st(ot.EDGE_SOURCE_TARGET_MISSING, _.value.id, _.value.source, _.value.target)), null;
      if (!F)
        return r.error(new st(ot.EDGE_SOURCE_MISSING, _.value.id, _.value.source)), null;
      if (!O)
        return r.error(new st(ot.EDGE_TARGET_MISSING, _.value.id, _.value.target)), null;
      if (!_.value || _.value.hidden || F.hidden || O.hidden)
        return null;
      let K;
      i.value === En.Strict ? K = F.handleBounds.source : K = [...F.handleBounds.source || [], ...F.handleBounds.target || []];
      const pe = Zc(K, _.value.sourceHandle);
      let $e;
      i.value === En.Strict ? $e = O.handleBounds.target : $e = [...O.handleBounds.target || [], ...O.handleBounds.source || []];
      const Ie = Zc($e, _.value.targetHandle), ke = pe?.position || Ee.Bottom, Me = Ie?.position || Ee.Top, { x: Pe, y: Ve } = fo(F, pe, ke), { x: lt, y: ft } = fo(O, Ie, Me);
      return _.value.sourceX = Pe, _.value.sourceY = Ve, _.value.targetX = lt, _.value.targetY = ft, qe(
        "g",
        {
          ref: J,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${U.value === !1 ? "default" : _.value.type || "default"}`,
            a.value,
            P.value,
            {
              updating: M.value,
              selected: _.value.selected,
              animated: _.value.animated,
              inactive: !k.value && !S.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: x.value ? 0 : void 0,
          "aria-label": _.value.ariaLabel === null ? void 0 : _.value.ariaLabel ?? `Edge from ${_.value.source} to ${_.value.target}`,
          "aria-describedby": x.value ? `${ph}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: x.value ? "group" : "img",
          ..._.value.domAttributes,
          onClick: ee,
          onContextmenu: X,
          onDblclick: W,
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
            source: _.value.source,
            target: _.value.target,
            type: _.value.type,
            updatable: I.value,
            selected: _.value.selected,
            animated: _.value.animated,
            label: _.value.label,
            labelStyle: _.value.labelStyle,
            labelShowBg: _.value.labelShowBg,
            labelBgStyle: _.value.labelBgStyle,
            labelBgPadding: _.value.labelBgPadding,
            labelBgBorderRadius: _.value.labelBgBorderRadius,
            data: _.value.data,
            events: { ..._.value.events, ...N },
            style: L.value,
            markerStart: `url('#${oi(_.value.markerStart, t)}')`,
            markerEnd: `url('#${oi(_.value.markerEnd, t)}')`,
            sourcePosition: ke,
            targetPosition: Me,
            sourceX: Pe,
            sourceY: Ve,
            targetX: lt,
            targetY: ft,
            sourceHandleId: _.value.sourceHandle,
            targetHandleId: _.value.targetHandle,
            interactionWidth: _.value.interactionWidth,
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
                qe(ud, {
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
                qe(ud, {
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
      m.update({ event: F, edge: _.value, connection: O });
    }
    function ie(F) {
      m.updateEnd({ event: F, edge: _.value }), A.value = !1;
    }
    function ne(F, O) {
      F.button === 0 && (A.value = !0, D.value = O ? _.value.target : _.value.source, z.value = (O ? _.value.targetHandle : _.value.sourceHandle) ?? null, R.value = O ? "target" : "source", m.updateStart({ event: F, edge: _.value }), te(F));
    }
    function ee(F) {
      var O;
      const H = { event: F, edge: _.value };
      k.value && (s.value = !1, _.value.selected && h.value ? (u([_.value]), (O = J.value) == null || O.blur()) : n([_.value])), m.click(H);
    }
    function X(F) {
      m.contextMenu({ event: F, edge: _.value });
    }
    function W(F) {
      m.doubleClick({ event: F, edge: _.value });
    }
    function ce(F) {
      m.mouseEnter({ event: F, edge: _.value });
    }
    function be(F) {
      m.mouseMove({ event: F, edge: _.value });
    }
    function Ae(F) {
      m.mouseLeave({ event: F, edge: _.value });
    }
    function we(F) {
      ne(F, !0);
    }
    function xe(F) {
      ne(F, !1);
    }
    function B(F) {
      var O;
      !g.value && hh.includes(F.key) && k.value && (F.key === "Escape" ? ((O = J.value) == null || O.blur(), u([c(e.id)])) : n([c(e.id)]));
    }
  }
}), EC = $C, xC = Ce({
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
      connectionStatus: u,
      viewport: c,
      findNode: d
    } = Ue(), p = (e = Tt(os)) == null ? void 0 : e["connection-line"], h = q(() => {
      var S;
      return d((S = i.value) == null ? void 0 : S.nodeId);
    }), g = q(() => {
      var S;
      return d((S = o.value) == null ? void 0 : S.nodeId) ?? null;
    }), b = q(() => ({
      x: (r.value.x - c.value.x) / c.value.zoom,
      y: (r.value.y - c.value.y) / c.value.zoom
    })), y = q(
      () => l.value.markerStart ? `url(#${oi(l.value.markerStart, t)})` : ""
    ), E = q(
      () => l.value.markerEnd ? `url(#${oi(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var S, _, m;
      if (!h.value || !i.value)
        return null;
      const N = i.value.id, $ = i.value.type, T = h.value.handleBounds;
      let M = T?.[$] ?? [];
      if (n.value === En.Loose) {
        const L = T?.[$ === "source" ? "target" : "source"] ?? [];
        M = [...M, ...L];
      }
      if (!M)
        return null;
      const A = (N ? M.find((L) => L.id === N) : M[0]) ?? null, D = A?.position ?? Ee.Top, { x: z, y: R } = fo(h.value, A, D);
      let J = null;
      g.value && (n.value === En.Strict ? J = ((S = g.value.handleBounds[$ === "source" ? "target" : "source"]) == null ? void 0 : S.find(
        (L) => {
          var U;
          return L.id === ((U = o.value) == null ? void 0 : U.id);
        }
      )) || null : J = ((_ = [...g.value.handleBounds.source ?? [], ...g.value.handleBounds.target ?? []]) == null ? void 0 : _.find(
        (L) => {
          var U;
          return L.id === ((U = o.value) == null ? void 0 : U.id);
        }
      )) || null);
      const k = ((m = o.value) == null ? void 0 : m.position) ?? (D ? pl[D] : null);
      if (!D || !k)
        return null;
      const I = s.value ?? l.value.type ?? On.Bezier;
      let x = "";
      const P = {
        sourceX: z,
        sourceY: R,
        sourcePosition: D,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: k
      };
      return I === On.Bezier ? [x] = as(P) : I === On.Step ? [x] = vl({
        ...P,
        borderRadius: 0
      }) : I === On.SmoothStep ? [x] = vl(P) : I === On.SimpleBezier ? [x] = Lh(P) : x = `M${z},${R} ${b.value.x},${b.value.y}`, qe(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        qe(
          "g",
          { class: "vue-flow__connection" },
          p ? qe(p, {
            sourceX: z,
            sourceY: R,
            sourcePosition: D,
            targetX: b.value.x,
            targetY: b.value.y,
            targetPosition: k,
            sourceNode: h.value,
            sourceHandle: A,
            targetNode: g.value,
            targetHandle: J,
            markerEnd: E.value,
            markerStart: y.value,
            connectionStatus: u.value
          }) : qe("path", {
            d: x,
            class: [l.value.class, u.value, "vue-flow__connection-path"],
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
}), SC = xC, CC = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], NC = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, IC = /* @__PURE__ */ Ce({
  ...NC,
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
    ], 8, CC));
  }
}), MC = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, TC = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, OC = /* @__PURE__ */ Ce({
  ...TC,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: i, defaultMarkerColor: o } = Ue(), r = q(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (u) => {
        if (u) {
          const c = oi(u, t);
          s.has(c) || (typeof u == "object" ? a.push({ ...u, id: c, color: u.color || o.value }) : a.push({ id: c, color: o.value, type: u }), s.add(c));
        }
      };
      for (const u of [i.value.markerEnd, i.value.markerStart])
        l(u);
      for (const u of n.value)
        for (const c of [u.markerStart, u.markerEnd])
          l(c);
      return a.sort((u, c) => u.id.localeCompare(c.id));
    });
    return (s, a) => (w(), C("svg", MC, [
      v("defs", null, [
        (w(!0), C(de, null, Oe(r.value, (l) => (w(), ue(IC, {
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
}), AC = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, RC = /* @__PURE__ */ Ce({
  ...AC,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = Ue();
    return (o, r) => (w(), C(de, null, [
      V(OC),
      (w(!0), C(de, null, Oe(f(n), (s) => (w(), C("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(Qx)(s, f(t), f(i)) })
      }, [
        V(f(EC), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      V(f(SC))
    ], 64));
  }
}), DC = Ce({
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
      updateNodeDimensions: u,
      onUpdateNodeInternals: c,
      getNodeTypes: d,
      nodeExtent: p,
      elevateNodesOnSelect: h,
      disableKeyboardA11y: g,
      ariaLiveMessage: b,
      snapToGrid: y,
      snapGrid: E,
      nodeDragThreshold: S,
      nodesDraggable: _,
      elementsSelectable: m,
      nodesConnectable: N,
      nodesFocusable: $,
      hooks: T
    } = Ue(), M = G(null);
    an(Nh, M), an(au, e.id);
    const A = Tt(os), D = jn(), z = Ah(), { node: R, parentNode: J } = Oh(e.id), { emit: k, on: I } = mS(R, s), x = De(() => typeof R.draggable > "u" ? _.value : R.draggable), P = De(() => typeof R.selectable > "u" ? m.value : R.selectable), L = De(() => typeof R.connectable > "u" ? N.value : R.connectable), U = De(() => typeof R.focusable > "u" ? $.value : R.focusable), te = q(
      () => P.value || x.value || T.value.nodeClick.hasListeners() || T.value.nodeDoubleClick.hasListeners() || T.value.nodeMouseEnter.hasListeners() || T.value.nodeMouseMove.hasListeners() || T.value.nodeMouseLeave.hasListeners()
    ), Q = De(() => !!R.dimensions.width && !!R.dimensions.height), le = q(() => {
      const O = R.type || "default", H = A?.[`node-${O}`];
      if (H)
        return H;
      let K = R.template || d.value[O];
      if (typeof K == "string" && D) {
        const pe = Object.keys(D.appContext.components);
        pe && pe.includes(O) && (K = sp(O, !1));
      }
      return K && typeof K != "string" ? K : (s.error(new st(ot.NODE_TYPE_MISSING, K)), !1);
    }), Z = Ih({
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
    }), ie = q(() => R.class instanceof Function ? R.class(R) : R.class), ne = q(() => {
      const O = (R.style instanceof Function ? R.style(R) : R.style) || {}, H = R.width instanceof Function ? R.width(R) : R.width, K = R.height instanceof Function ? R.height(R) : R.height;
      return !O.width && H && (O.width = typeof H == "string" ? H : `${H}px`), !O.height && K && (O.height = typeof K == "string" ? K : `${K}px`), O;
    }), ee = De(() => Number(R.zIndex ?? ne.value.zIndex ?? 0));
    return c((O) => {
      (O.includes(e.id) || !O.length) && W();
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
        u([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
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
          z: Ie + (h.value && R.selected ? 1e3 : 0)
        };
        typeof K < "u" && typeof pe < "u" ? R.computedPosition = Gx({ x: K, y: pe, z: $e }, ke) : R.computedPosition = ke;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => R.extent, p], ([O, H], [K, pe]) => {
      (O !== K || H !== pe) && X();
    }), R.extent === "parent" || typeof R.extent == "object" && "range" in R.extent && R.extent.range === "parent" ? nl(() => Q).toBe(!0).then(X) : X(), () => R.hidden ? null : qe(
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
        "aria-describedby": g.value ? void 0 : `${fh}-${t}`,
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
          onUpdateNodeInternals: W
        })
      ]
    );
    function X() {
      const O = R.computedPosition, { computedPosition: H, position: K } = ru(
        R,
        y.value ? ns(O, E.value) : O,
        s.error,
        p.value,
        J.value
      );
      (R.computedPosition.x !== H.x || R.computedPosition.y !== H.y) && (R.computedPosition = { ...R.computedPosition, ...H }), (R.position.x !== K.x || R.position.y !== K.y) && (R.position = K);
    }
    function W() {
      M.value && u([{ id: e.id, nodeElement: M.value, forceUpdate: !0 }]);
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
      P.value && (!i.value || !x.value || S.value > 0) && hl(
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
      if (!(dl(O) || g.value))
        if (hh.includes(O.key) && P.value) {
          const H = O.key === "Escape";
          hl(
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
}), PC = DC, LC = {
  height: "0",
  width: "0"
}, BC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Ys = /* @__PURE__ */ Ce({
  ...BC,
  setup(e) {
    const { viewportRef: t } = Ue(), n = De(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (w(), C("svg", null, [
      (w(), C("foreignObject", LC, [
        (w(), ue(ww, {
          to: n.value,
          disabled: !n.value
        }, [
          Ye(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function VC(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = Ue();
  return q(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const FC = { class: "vue-flow__nodes vue-flow__container" }, zC = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, HC = /* @__PURE__ */ Ce({
  ...zC,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = Ue(), o = VC(), r = G();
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
    }), (s, a) => (w(), C("div", FC, [
      r.value ? (w(!0), C(de, { key: 0 }, Oe(f(t), (l, u, c, d) => {
        const p = [l.id];
        if (d && d.key === l.id && _w(d, p))
          return d;
        const h = (w(), ue(f(PC), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = p, h;
      }, a, 0), 128)) : Y("", !0)
    ]));
  }
});
function UC() {
  const { emits: e } = Ue();
  je(() => {
    if (Ch()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new st(ot.MISSING_STYLES));
    }
  });
}
const qC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), WC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Vh = /* @__PURE__ */ Ce({
  ...WC,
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
    const i = e, o = rp(), r = Ls(i, "modelValue", n), s = Ls(i, "nodes", n), a = Ls(i, "edges", n), l = Ue(i), u = kS({ modelValue: r, nodes: s, edges: a }, i, l);
    return $S(n, l.hooks), bC(), UC(), an(os, o), bw(u), t(l), (c, d) => (w(), C("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      V(hC, null, {
        default: ae(() => [
          V(RC),
          qC,
          V(HC),
          Ye(c.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Ye(c.$slots, "default"),
      V(wC)
    ], 512));
  }
}), jC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Fh = /* @__PURE__ */ Ce({
  ...jC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Ue(), i = q(() => `${t.position}`.split("-"));
    return (o, r) => (w(), C("div", {
      class: _e(["vue-flow__panel", i.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      Ye(o.$slots, "default")
    ], 6));
  }
}), ri = 268, wi = 96, gl = 64, Ro = 6, ml = 8, Xs = ml * 2, GC = 4, zh = 28, Mr = 304;
function Hh(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), r = Math.max(
    1,
    Math.floor((Mr - Xs + Ro) / (gl + Ro))
  ), s = Math.min(o, GC, r), a = Math.ceil(o / s), l = o <= 2 ? ri : Xs + s * gl + (s - 1) * Ro, u = Math.min(Mr, Math.max(ri, l)), c = Math.floor((u - Xs - (s - 1) * Ro) / s);
  return {
    width: u,
    height: wi + Math.max(0, a - 1) * zh,
    columns: s,
    rows: a,
    cellWidth: c
  };
}
function si(e) {
  return e === "combine";
}
function uu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function YC(e) {
  return uu(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function XC(e, t) {
  return YC(t);
}
function KC(e) {
  return uu(e).output_mode === "array" ? "array" : "object";
}
function ZC(e, t, n) {
  return { kind: "combine", config: { ...uu(e), mode: t, output_mode: n } };
}
function JC(e, t) {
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
function QC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function Uh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const e2 = 8;
function t2(e, t) {
  const n = Uh(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : e2, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function n2(e, t) {
  return { kind: "for_each", config: {
    ...Uh(e),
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
function o2(e) {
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
function cd(e) {
  const t = e.trim();
  return t ? (t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (i) => i.toUpperCase()) : "";
}
function dd(e) {
  if (typeof e == "string") {
    const t = e.trim().split(`
`)[0]?.trim() || "";
    return t.length > 36 ? `${t.slice(0, 35)}…` : t;
  }
  return typeof e == "number" || typeof e == "boolean" ? String(e) : Array.isArray(e) ? `${e.length} item${e.length === 1 ? "" : "s"}` : "";
}
function i2(e, t = !1) {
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
  if (Uo(e.kind)) {
    const i = typeof n.items == "string" ? n.items.trim() : "";
    return i ? `EACH ${i}` : "Iterate over items";
  }
  if (si(e.kind))
    return n.mode === "first_wins" ? "First path wins" : "Wait for all paths";
  if (t) {
    const i = e.child_interface, o = i?.input_schema ?? e.input_schema, r = i?.output_schema ?? e.output_schema;
    return o != null || r != null ? `${rc(o)} → ${rc(r)}` : void 0;
  }
  if (e.kind === "block") {
    const i = [];
    if (typeof n.agent_id == "string" && n.agent_id.trim() ? i.push(cd(n.agent_id)) : typeof n.name == "string" && n.name.trim() && i.push(n.name.trim()), typeof n.model == "string" && n.model.trim()) {
      const r = n.model.trim().replace(/^class:/, "");
      i.push(r);
    }
    if (Array.isArray(n.tools) && n.tools.length && i.push(`${n.tools.length} tool${n.tools.length === 1 ? "" : "s"}`), i.length) return i.join(" · ");
    if (e.ref === "kickside.inbox:block.review") {
      const r = [];
      return typeof n.assignee == "string" && n.assignee.trim() ? r.push(cd(n.assignee)) : r.push("Flow runner"), typeof n.priority == "string" && n.priority.trim() && r.push(n.priority.trim()), typeof n.timeout == "string" && n.timeout.trim() && r.push(`SLA ${n.timeout.trim()}`), r.join(" · ");
    }
    for (const r of ["code", "script", "expression", "query", "prompt", "instructions"]) {
      const s = n[r];
      if (typeof s == "string" && s.trim())
        return dd(s);
    }
    const o = [];
    for (const [r, s] of Object.entries(n)) {
      if (s == null || s === "" || typeof s == "object") continue;
      const a = dd(s);
      if (a && (o.push(`${r}: ${a}`), o.length >= 2))
        break;
    }
    if (o.length) return o.join(" · ");
  }
}
const du = Symbol("wf-canvas-port-interaction"), r2 = ["title", "aria-label"], s2 = ["title"], a2 = { class: "wfn-main" }, l2 = { class: "wfn-well" }, u2 = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, c2 = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, d2 = { class: "wfn-body" }, f2 = { class: "wfn-eyebrow" }, p2 = { class: "wfn-kind" }, h2 = { class: "wfn-eyebrow-badges" }, v2 = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, g2 = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Sample output pinned locally"
}, m2 = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, y2 = { class: "wfn-title" }, w2 = ["title"], b2 = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, k2 = ["data-port-id", "onPointerdown", "onClick"], _2 = ["title"], qh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = Tt(du, null), i = q(() => t.id || t.data.id || ""), o = q(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = q(() => t.data.boundaryRole), s = q(() => t.data.direction || "TB"), a = q(() => r.value !== "start"), l = q(() => r.value !== "finish" && r.value !== "error"), u = q(() => a.value && s.value === "TB" && r.value !== "error"), c = q(() => a.value && (s.value === "LR" || r.value === "error")), d = q(() => o2(r.value) || t.data.kindLabel), p = q(() => t.data.summary || t.data.sub || ""), h = q(() => new Set(t.data.wiredPorts || [])), g = q(() => {
      if (!l.value) return [];
      const D = s.value === "LR" && !o.value ? Ee.Right : Ee.Bottom, z = [];
      if (o.value)
        for (const R of t.data.outPorts)
          z.push({
            handleId: R.id,
            portKey: R.id,
            label: R.label || R.id,
            tone: cu(R.id, r.value),
            wired: h.value.has(R.id),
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
          wired: h.value.has("") || h.value.has("out") || h.value.has(R),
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
    }, y = q(() => Hh(t.data.outPorts, t.data.failedPort)), E = q(() => ({
      width: `${y.value.width}px`,
      minHeight: `${l.value ? y.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(g.value.length || 1, y.value.columns || 1)),
      "--wfn-port-rows": String(y.value.rows),
      "--wfn-port-cell-width": `${y.value.cellWidth}px`,
      "--wfn-port-row-height": `${zh}px`,
      "--wfn-port-left": `${ml}px`,
      "--wfn-port-right": `${ml}px`,
      "--wfn-port-gap": `${Ro}px`,
      "--wfn-port-min-width": `${gl}px`
    })), S = q(() => {
      const D = t.data.runStatus;
      return D === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : D === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : D === "running" ? { tone: "wait", label: "Running" } : D === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let _ = null;
    function m(D, z) {
      D.button === 0 && (_ = { x: D.clientX, y: D.clientY, portId: z });
    }
    function N(D, z) {
      if (D.stopPropagation(), _ && _.portId === z) {
        const k = Math.hypot(D.clientX - _.x, D.clientY - _.y);
        if (_ = null, k > 6) return;
      } else
        _ = null;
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
    function $(D) {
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
        f(dp)(e.data.hueVar),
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
      ], 8, s2)) : Y("", !0),
      u.value ? (w(), ue(f(Vn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(Ee).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      c.value ? (w(), ue(f(Vn), {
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
      v("div", a2, [
        v("div", l2, [
          V(f(se), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (w(), C("span", u2, [
            V(f(se), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (w(), C("span", c2, [
            V(f(se), { icon: "tabler:x" })
          ])) : Y("", !0)
        ]),
        v("div", d2, [
          v("div", f2, [
            v("span", p2, j(d.value), 1),
            v("span", h2, [
              S.value ? (w(), C("span", {
                key: 0,
                class: _e(["wfn-inline-run", [`wfn-inline-run--${S.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (w(), C("span", v2)) : Y("", !0),
                v("span", null, j(S.value.label), 1)
              ], 2)) : Y("", !0),
              e.data.pinnedOutput ? (w(), C("span", g2, [
                V(f(se), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                z[0] || (z[0] = v("span", null, "Pinned", -1))
              ])) : Y("", !0),
              v("span", m2, [
                V(f(se), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", y2, j(e.data.title), 1),
          p.value ? (w(), C("div", {
            key: 0,
            class: "wfn-sub",
            title: p.value
          }, j(p.value), 9, w2)) : Y("", !0),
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
      l.value && g.value.length ? (w(), C("div", b2, [
        (w(!0), C(de, null, Oe(g.value, (R) => (w(), C("div", {
          key: R.handleId,
          class: _e(["wfn-port-pill", [
            `wfn-port-pill--${R.tone}`,
            R.isFailed && !R.wired && "is-unwired",
            $(R.portKey) && "is-active"
          ]]),
          "data-port-id": R.portKey,
          onPointerdown: (J) => m(J, R.portKey),
          onClick: (J) => N(J, R.portKey)
        }, [
          V(f(Vn), {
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
          }, j(R.label), 9, _2),
          z[3] || (z[3] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, k2))), 128))
      ])) : Y("", !0)
    ], 46, r2));
  }
});
var wl = "http://www.w3.org/1999/xhtml";
const fd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: wl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Wh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), fd.hasOwnProperty(t) ? { space: fd[t], local: e } : e;
}
function $2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === wl && t.documentElement.namespaceURI === wl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function E2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function jh(e) {
  var t = Wh(e);
  return (t.local ? E2 : $2)(t);
}
function x2() {
}
function Gh(e) {
  return e == null ? x2 : function() {
    return this.querySelector(e);
  };
}
function S2(e) {
  typeof e != "function" && (e = Gh(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new St(i, this._parents);
}
function C2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function N2() {
  return [];
}
function I2(e) {
  return e == null ? N2 : function() {
    return this.querySelectorAll(e);
  };
}
function M2(e) {
  return function() {
    return C2(e.apply(this, arguments));
  };
}
function T2(e) {
  typeof e == "function" ? e = M2(e) : e = I2(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && (i.push(e.call(l, l.__data__, u, s)), o.push(l));
  return new St(i, o);
}
function O2(e) {
  return function() {
    return this.matches(e);
  };
}
function Yh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var A2 = Array.prototype.find;
function R2(e) {
  return function() {
    return A2.call(this.children, e);
  };
}
function D2() {
  return this.firstElementChild;
}
function P2(e) {
  return this.select(e == null ? D2 : R2(typeof e == "function" ? e : Yh(e)));
}
var L2 = Array.prototype.filter;
function B2() {
  return Array.from(this.children);
}
function V2(e) {
  return function() {
    return L2.call(this.children, e);
  };
}
function F2(e) {
  return this.selectAll(e == null ? B2 : V2(typeof e == "function" ? e : Yh(e)));
}
function z2(e) {
  typeof e != "function" && (e = O2(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new St(i, this._parents);
}
function Xh(e) {
  return new Array(e.length);
}
function H2() {
  return new St(this._enter || this._groups.map(Xh), this._parents);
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
function U2(e) {
  return function() {
    return e;
  };
}
function q2(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Tr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function W2(e, t, n, i, o, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, p = new Array(c), h;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", u.has(h) ? o[a] = l : u.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = u.get(h)) ? (i[a] = l, l.__data__ = r[a], u.delete(h)) : n[a] = new Tr(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(p[a]) === l && (o[a] = l);
}
function j2(e) {
  return e.__data__;
}
function G2(e, t) {
  if (!arguments.length) return Array.from(this, j2);
  var n = t ? W2 : q2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = U2(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = i[u], d = o[u], p = d.length, h = Y2(e.call(c, c && c.__data__, u, i)), g = h.length, b = a[u] = new Array(g), y = s[u] = new Array(g), E = l[u] = new Array(p);
    n(c, d, b, y, E, h, t);
    for (var S = 0, _ = 0, m, N; S < g; ++S)
      if (m = b[S]) {
        for (S >= _ && (_ = S + 1); !(N = y[_]) && ++_ < g; ) ;
        m._next = N || null;
      }
  }
  return s = new St(s, i), s._enter = a, s._exit = l, s;
}
function Y2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function X2() {
  return new St(this._exit || this._groups.map(Xh), this._parents);
}
function K2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function Z2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var u = n[l], c = i[l], d = u.length, p = a[l] = new Array(d), h, g = 0; g < d; ++g)
      (h = u[g] || c[g]) && (p[g] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new St(a, this._parents);
}
function J2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function Q2(e) {
  e || (e = eN);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new St(o, this._parents).order();
}
function eN(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function tN() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function nN() {
  return Array.from(this);
}
function oN() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function iN() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function rN() {
  return !this.node();
}
function sN(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function aN(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function lN(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function uN(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function cN(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function dN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function fN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function pN(e, t) {
  var n = Wh(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? lN : aN : typeof t == "function" ? n.local ? fN : dN : n.local ? cN : uN)(n, t));
}
function Kh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function hN(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function vN(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function gN(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function mN(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? hN : typeof t == "function" ? gN : vN)(e, t, n ?? "")) : yN(this.node(), e);
}
function yN(e, t) {
  return e.style.getPropertyValue(t) || Kh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function wN(e) {
  return function() {
    delete this[e];
  };
}
function bN(e, t) {
  return function() {
    this[e] = t;
  };
}
function kN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function _N(e, t) {
  return arguments.length > 1 ? this.each((t == null ? wN : typeof t == "function" ? kN : bN)(e, t)) : this.node()[e];
}
function Zh(e) {
  return e.trim().split(/^|\s+/);
}
function fu(e) {
  return e.classList || new Jh(e);
}
function Jh(e) {
  this._node = e, this._names = Zh(e.getAttribute("class") || "");
}
Jh.prototype = {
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
function Qh(e, t) {
  for (var n = fu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function ev(e, t) {
  for (var n = fu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function $N(e) {
  return function() {
    Qh(this, e);
  };
}
function EN(e) {
  return function() {
    ev(this, e);
  };
}
function xN(e, t) {
  return function() {
    (t.apply(this, arguments) ? Qh : ev)(this, e);
  };
}
function SN(e, t) {
  var n = Zh(e + "");
  if (arguments.length < 2) {
    for (var i = fu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? xN : t ? $N : EN)(n, t));
}
function CN() {
  this.textContent = "";
}
function NN(e) {
  return function() {
    this.textContent = e;
  };
}
function IN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function MN(e) {
  return arguments.length ? this.each(e == null ? CN : (typeof e == "function" ? IN : NN)(e)) : this.node().textContent;
}
function TN() {
  this.innerHTML = "";
}
function ON(e) {
  return function() {
    this.innerHTML = e;
  };
}
function AN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function RN(e) {
  return arguments.length ? this.each(e == null ? TN : (typeof e == "function" ? AN : ON)(e)) : this.node().innerHTML;
}
function DN() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function PN() {
  return this.each(DN);
}
function LN() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function BN() {
  return this.each(LN);
}
function VN(e) {
  var t = typeof e == "function" ? e : jh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function FN() {
  return null;
}
function zN(e, t) {
  var n = typeof e == "function" ? e : jh(e), i = t == null ? FN : typeof t == "function" ? t : Gh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function HN() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function UN() {
  return this.each(HN);
}
function qN() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function WN() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function jN(e) {
  return this.select(e ? WN : qN);
}
function GN(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function YN(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function XN(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function KN(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function ZN(e, t, n) {
  return function() {
    var i = this.__on, o, r = YN(t);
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
function JN(e, t, n) {
  var i = XN(e + ""), o, r = i.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, u = a.length, c; l < u; ++l)
        for (o = 0, c = a[l]; o < r; ++o)
          if ((s = i[o]).type === c.type && s.name === c.name)
            return c.value;
    }
    return;
  }
  for (a = t ? ZN : KN, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function tv(e, t, n) {
  var i = Kh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function QN(e, t) {
  return function() {
    return tv(this, e, t);
  };
}
function eI(e, t) {
  return function() {
    return tv(this, e, t.apply(this, arguments));
  };
}
function tI(e, t) {
  return this.each((typeof t == "function" ? eI : QN)(e, t));
}
function* nI() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var oI = [null];
function St(e, t) {
  this._groups = e, this._parents = t;
}
function iI() {
  return this;
}
St.prototype = {
  constructor: St,
  select: S2,
  selectAll: T2,
  selectChild: P2,
  selectChildren: F2,
  filter: z2,
  data: G2,
  enter: H2,
  exit: X2,
  join: K2,
  merge: Z2,
  selection: iI,
  order: J2,
  sort: Q2,
  call: tN,
  nodes: nN,
  node: oN,
  size: iN,
  empty: rN,
  each: sN,
  attr: pN,
  style: mN,
  property: _N,
  classed: SN,
  text: MN,
  html: RN,
  raise: PN,
  lower: BN,
  append: VN,
  insert: zN,
  remove: UN,
  clone: jN,
  datum: GN,
  on: JN,
  dispatch: tI,
  [Symbol.iterator]: nI
};
function ai(e) {
  return typeof e == "string" ? new St([[document.querySelector(e)]], [document.documentElement]) : new St([[e]], oI);
}
function rI(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function pd(e, t) {
  if (e = rI(e), t === void 0 && (t = e.currentTarget), t) {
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
var sI = { value: () => {
} };
function nv() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new ar(n);
}
function ar(e) {
  this._ = e;
}
function aI(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
ar.prototype = nv.prototype = {
  constructor: ar,
  on: function(e, t) {
    var n = this._, i = aI(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = lI(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = hd(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = hd(n[o], e.name, null);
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
function lI(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function hd(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = sI, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const uI = { passive: !1 }, li = { capture: !0, passive: !1 };
function Zs(e) {
  e.stopImmediatePropagation();
}
function ro(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function cI(e) {
  var t = e.document.documentElement, n = ai(e).on("dragstart.drag", ro, li);
  "onselectstart" in t ? n.on("selectstart.drag", ro, li) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function dI(e, t) {
  var n = e.document.documentElement, i = ai(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ro, li), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const qi = (e) => () => e;
function bl(e, {
  sourceEvent: t,
  subject: n,
  target: i,
  identifier: o,
  active: r,
  x: s,
  y: a,
  dx: l,
  dy: u,
  dispatch: c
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
    dy: { value: u, enumerable: !0, configurable: !0 },
    _: { value: c }
  });
}
bl.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function fI(e) {
  return !e.ctrlKey && !e.button;
}
function pI() {
  return this.parentNode;
}
function hI(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function vI() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function gI() {
  var e = fI, t = pI, n = hI, i = vI, o = {}, r = nv("start", "drag", "end"), s = 0, a, l, u, c, d = 0;
  function p(m) {
    m.on("mousedown.drag", h).filter(i).on("touchstart.drag", y).on("touchmove.drag", E, uI).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(m, N) {
    if (!(c || !e.call(this, m, N))) {
      var $ = _(this, t.call(this, m, N), m, N, "mouse");
      $ && (ai(m.view).on("mousemove.drag", g, li).on("mouseup.drag", b, li), cI(m.view), Zs(m), u = !1, a = m.clientX, l = m.clientY, $("start", m));
    }
  }
  function g(m) {
    if (ro(m), !u) {
      var N = m.clientX - a, $ = m.clientY - l;
      u = N * N + $ * $ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    ai(m.view).on("mousemove.drag mouseup.drag", null), dI(m.view, u), ro(m), o.mouse("end", m);
  }
  function y(m, N) {
    if (e.call(this, m, N)) {
      var $ = m.changedTouches, T = t.call(this, m, N), M = $.length, A, D;
      for (A = 0; A < M; ++A)
        (D = _(this, T, m, N, $[A].identifier, $[A])) && (Zs(m), D("start", m, $[A]));
    }
  }
  function E(m) {
    var N = m.changedTouches, $ = N.length, T, M;
    for (T = 0; T < $; ++T)
      (M = o[N[T].identifier]) && (ro(m), M("drag", m, N[T]));
  }
  function S(m) {
    var N = m.changedTouches, $ = N.length, T, M;
    for (c && clearTimeout(c), c = setTimeout(function() {
      c = null;
    }, 500), T = 0; T < $; ++T)
      (M = o[N[T].identifier]) && (Zs(m), M("end", m, N[T]));
  }
  function _(m, N, $, T, M, A) {
    var D = r.copy(), z = pd(A || $, N), R, J, k;
    if ((k = n.call(m, new bl("beforestart", {
      sourceEvent: $,
      target: p,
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
            z = pd(L || P, N), te = s;
            break;
        }
        D.call(
          x,
          m,
          new bl(x, {
            sourceEvent: P,
            subject: k,
            target: p,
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
  return p.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : qi(!!m), p) : e;
  }, p.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : qi(m), p) : t;
  }, p.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : qi(m), p) : n;
  }, p.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : qi(!!m), p) : i;
  }, p.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? p : m;
  }, p.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, p) : Math.sqrt(d);
  }, p;
}
var qn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(qn || {});
function mI({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const s = e - t, a = n - i, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && r && (l[1] = l[1] * -1), l;
}
const yI = {
  [qn.Line]: "right",
  [qn.Handle]: "bottom-right"
}, wI = {
  [qn.Line]: "borderColor",
  [qn.Handle]: "backgroundColor"
}, bI = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, vd = /* @__PURE__ */ Ce({
  ...bI,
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
    }, { findNode: r, emits: s, viewport: a, noDragClassName: l } = Ue(), u = Mh(), c = G();
    let d = o, p = i;
    const h = De(() => n.position ?? yI[n.variant]), g = q(() => h.value.split("-")), b = De(() => n.color ? { [wI[n.variant]]: n.color } : {}), y = De(() => n.variant === qn.Handle), E = q(() => y.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return ap((S) => {
      if (!c.value || !n.nodeId)
        return;
      const _ = ai(c.value), m = h.value.includes("right") || h.value.includes("left"), N = h.value.includes("bottom") || h.value.includes("top"), $ = h.value.includes("left"), T = h.value.includes("top"), M = gI().on("start", (A) => {
        const D = r(n.nodeId), { xSnapped: z, ySnapped: R } = u(A);
        p = {
          width: D?.dimensions.width ?? 0,
          height: D?.dimensions.height ?? 0,
          x: D?.position.x ?? 0,
          y: D?.position.y ?? 0
        }, d = {
          ...p,
          pointerX: z,
          pointerY: R,
          aspectRatio: p.width / p.height
        }, t("resizeStart", { event: A, params: p });
      }).on("drag", (A) => {
        var D;
        const { xSnapped: z, ySnapped: R } = u(A), J = r(n.nodeId);
        if (J) {
          const k = [], {
            pointerX: I,
            pointerY: x,
            width: P,
            height: L,
            x: U,
            y: te,
            aspectRatio: Q
          } = d, { x: le, y: Z, width: ie, height: ne } = p, ee = Math.floor(m ? z - I : 0), X = Math.floor(N ? R - x : 0);
          let W = un(P + ($ ? -ee : ee), n.minWidth, n.maxWidth), ce = un(L + (T ? -X : X), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const F = W / ce;
            let O = Q;
            typeof n.keepAspectRatio == "number" && F !== n.keepAspectRatio && (O = n.keepAspectRatio);
            const H = m && N, K = m && !N, pe = N && !m;
            W = F <= O && H || pe ? ce * O : W, ce = F > O && H || K ? W / O : ce, W >= n.maxWidth ? (W = n.maxWidth, ce = n.maxWidth / O) : W <= n.minWidth && (W = n.minWidth, ce = n.minWidth / O), ce >= n.maxHeight ? (ce = n.maxHeight, W = n.maxHeight * O) : ce <= n.minHeight && (ce = n.minHeight, W = n.minHeight * O);
          }
          const be = W !== ie, Ae = ce !== ne;
          if ($ || T) {
            const F = $ ? U - (W - P) : U, O = T ? te - (ce - L) : te, H = F !== le && be, K = O !== Z && Ae;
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
              k.push(pe), p.x = pe.position.x, p.y = pe.position.y;
            }
          }
          if (n.nodeId && (be || Ae)) {
            const F = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: W,
                height: ce
              }
            };
            k.push(F), p.width = W, p.height = ce;
          }
          if (k.length === 0)
            return;
          const we = mI({
            width: p.width,
            prevWidth: ie,
            height: p.height,
            prevHeight: ne,
            invertX: $,
            invertY: T
          }), xe = { ...p, direction: we };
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
          t("resizeEnd", { event: A, params: p }), s.nodesChange([D]);
        }
      });
      _.call(M), S(() => {
        _.on(".drag", null);
      });
    }), (S, _) => (w(), C("div", {
      ref_key: "resizeControlRef",
      ref: c,
      class: _e(["vue-flow__resize-control", [...g.value, S.variant, f(l)]]),
      style: Ge({
        ...b.value,
        scale: E.value
      })
    }, [
      Ye(S.$slots, "default")
    ], 6));
  }
}), kI = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, ov = /* @__PURE__ */ Ce({
  ...kI,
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
    const n = e, { findNode: i, emits: o } = Ue(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], s = ["top", "right", "bottom", "left"], a = Tt(au, null), l = De(() => typeof n.nodeId == "string" ? n.nodeId : a), u = q(() => i(l.value));
    return Ne(
      [
        () => n.minWidth,
        () => n.minHeight,
        () => n.maxWidth,
        () => n.maxHeight,
        () => {
          var c;
          return !!((c = u.value) != null && c.dimensions.width) && !!u.value.dimensions.height;
        }
      ],
      ([c, d, p, h, g]) => {
        const b = u.value;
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
          c && b.dimensions.width < c && (y.dimensions.width = c), d && b.dimensions.height < d && (y.dimensions.height = d), p && b.dimensions.width > p && (y.dimensions.width = p), h && b.dimensions.height > h && (y.dimensions.height = h), (y.dimensions.width !== b.dimensions.width || y.dimensions.height !== b.dimensions.height) && o.nodesChange([y]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (c, d) => c.isVisible ? (w(), C(de, { key: 0 }, [
      (w(), C(de, null, Oe(s, (p) => V(vd, {
        key: p,
        class: _e(c.lineClassName),
        style: Ge(c.lineStyle),
        "node-id": l.value,
        position: p,
        variant: f(qn).Line,
        color: c.color,
        "min-width": c.minWidth,
        "min-height": c.minHeight,
        "max-width": c.maxWidth,
        "max-height": c.maxHeight,
        "should-resize": c.shouldResize,
        "keep-aspect-ratio": c.keepAspectRatio,
        "auto-scale": c.autoScale,
        onResizeStart: d[0] || (d[0] = (h) => t("resizeStart", h)),
        onResize: d[1] || (d[1] = (h) => t("resize", h)),
        onResizeEnd: d[2] || (d[2] = (h) => t("resizeEnd", h))
      }, null, 8, ["class", "style", "node-id", "position", "variant", "color", "min-width", "min-height", "max-width", "max-height", "should-resize", "keep-aspect-ratio", "auto-scale"])), 64)),
      (w(), C(de, null, Oe(r, (p) => V(vd, {
        key: p,
        class: _e(c.handleClassName),
        style: Ge(c.handleStyle),
        "node-id": l.value,
        position: p,
        color: c.color,
        "min-width": c.minWidth,
        "min-height": c.minHeight,
        "max-width": c.maxWidth,
        "max-height": c.maxHeight,
        "should-resize": c.shouldResize,
        "keep-aspect-ratio": c.keepAspectRatio,
        "auto-scale": c.autoScale,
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
function _I(e) {
  return pu.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function hu(e) {
  return `wf-note--${pu.find((n) => n.key === e)?.key || "amber"}`;
}
const iv = 200, rv = 120, sv = "wfPersistNoteSize";
function av(e, t) {
  const n = q(() => _I(t().color)), i = Tt(sv, null);
  function o(r) {
    const s = r.params;
    i?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const $I = ["source"], EI = {
  key: 1,
  class: "wf-note-empty"
}, lv = /* @__PURE__ */ Ce({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = av(t.id, () => t.data);
    return je(() => {
      jr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (w(), C(de, null, [
      V(f(ov), {
        "min-width": f(iv),
        "min-height": f(rv),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-note", [e.selected && "wf-note--selected", f(hu)(e.data.color)]])
      }, [
        t.data.text ? (w(), C("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, $I)) : (w(), C("div", EI, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), xI = { class: "wf-frame-title" }, uv = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = av(t.id, () => t.data), o = q(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, s) => (w(), C(de, null, [
      V(f(ov), {
        "min-width": f(iv),
        "min-height": f(rv),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: _e(["wf-frame", [e.selected && "wf-frame--selected", f(hu)(e.data.color)]])
      }, [
        v("div", xI, j(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), SI = { class: "wf-container-head" }, CI = { class: "wf-container-kind" }, NI = {
  key: 0,
  class: "wf-container-label"
}, cv = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (w(), C("div", {
      class: _e(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", SI, [
        V(f(se), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", CI, j(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (w(), C("span", NI, j(e.data.label), 1)) : Y("", !0)
      ])
    ], 2));
  }
});
function II(e, t, n, i, o, r, s = 1) {
  const a = n - e, l = i - t, u = Math.max(Math.hypot(a, l), 1);
  let c = -l / u, d = a / u;
  d > 0 && (c = -c, d = -d);
  const p = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + c * p,
    y: t + l * 0.35 + d * p
  };
}
function Or(e, t) {
  return Lt(e) || t === "error" ? "err" : cu(e);
}
function MI(e, t, n, i, o) {
  const s = t + 14, a = Math.max(o, e + 20), l = i - s, u = l >= 0 ? 1 : -1;
  if (Math.abs(l) < 20) {
    const p = i, h = Math.min(10, Math.max(4, Math.abs(p - t) / 2));
    return { path: `M ${e} ${t} L ${e} ${p - h} Q ${e} ${p} ${e + h} ${p} L ${n} ${i}`, labelX: (e + n) / 2, labelY: p, isBus: !0 };
  }
  const c = n >= a ? 1 : -1;
  return {
    path: [
      `M ${e} ${t}`,
      `L ${e} ${s - 10}`,
      `Q ${e} ${s} ${e + 10} ${s}`,
      `L ${a - 10} ${s}`,
      `Q ${a} ${s} ${a} ${s + u * 10}`,
      `L ${a} ${i - u * 10}`,
      `Q ${a} ${i} ${a + c * 10} ${i}`,
      `L ${n} ${i}`
    ].join(" "),
    labelX: a,
    labelY: (s + i) / 2,
    isBus: !0
  };
}
function TI(e, t, n, i, o, r = 20) {
  const a = t + 14, l = i - Math.max(16, r);
  if (l <= a + 20) {
    const [p, h, g] = as({
      sourceX: e,
      sourceY: t,
      sourcePosition: Ee.Bottom,
      targetX: n,
      targetY: i,
      targetPosition: Ee.Top
    });
    return { path: p, labelX: h, labelY: g, isBus: !1 };
  }
  const u = o >= e ? 1 : -1, c = n >= o ? 1 : -1;
  return {
    path: [
      `M ${e} ${t}`,
      `L ${e} ${a - 10}`,
      `Q ${e} ${a} ${e + u * 10} ${a}`,
      `L ${o - u * 10} ${a}`,
      `Q ${o} ${a} ${o} ${a + 10}`,
      `L ${o} ${l - 10}`,
      `Q ${o} ${l} ${o + c * 10} ${l}`,
      `L ${n - c * 10} ${l}`,
      `Q ${n} ${l} ${n} ${l + 10}`,
      `L ${n} ${i}`
    ].join(" "),
    labelX: o,
    labelY: (a + l) / 2,
    isBus: !0
  };
}
function OI(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i,
    targetX: o,
    targetY: r,
    targetPosition: s,
    curvature: a,
    tone: l,
    busX: u,
    bypassLaneX: c,
    bypassLandOffset: d
  } = e;
  if (l === "err" && i === Ee.Bottom && s === Ee.Left && o > t + 24) {
    const b = u != null ? Math.min(o - 36, Math.max(u, t + 28)) : (t + o) / 2;
    return MI(t, n, o, r, b);
  }
  if (c != null && i === Ee.Bottom && s === Ee.Top && r - n > 150)
    return TI(t, n, o, r, c, d);
  const [p, h, g] = as({
    sourceX: t,
    sourceY: n,
    sourcePosition: i,
    targetX: o,
    targetY: r,
    targetPosition: s,
    curvature: a
  });
  return { path: p, labelX: h, labelY: g, isBus: !1 };
}
const AI = ["d"], RI = ["title"], dv = /* @__PURE__ */ Ce({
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
    const t = e, { getViewport: n } = Ue(), i = Tt(du, null), o = q(() => {
      const S = t.data?.targetOffset || 0;
      return (t.targetPosition || Ee.Top) === Ee.Top ? t.targetX + S : t.targetX;
    }), r = q(() => OI({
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
    })), s = q(() => t.data?.unmappedRequired?.length || 0), a = q(() => t.data?.contractUnavailable === !0), l = q(() => t.data?.runPill || ""), u = q(() => {
      const S = i?.activePortKey.value || null, _ = i?.hoveredNodeId.value || (S ? S.split(":")[0] : null), m = `${t.source}:${t.data?.sourcePort || ""}`, N = !!S && S === m, $ = !!_ && (t.source === _ || t.target === _), T = t.data?.dimmed === !0 || !!S && !N || !S && !!_ && !$, M = t.data?.highlighted === !0 || N || !S && $;
      return { dimmed: T, highlighted: M };
    }), c = q(() => t.data?.tone === "err" && !u.value.dimmed), d = q(() => i?.hoveredEdgeId.value === t.id), p = q(() => !i?.readOnly.value && !l.value), h = q(() => d.value || t.selected === !0), g = q(() => II(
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
    return (S, _) => (w(), C(de, null, [
      v("g", {
        class: _e([u.value.dimmed && "wf-edge--dim", u.value.highlighted && "wf-edge--highlight"])
      }, [
        c.value ? (w(), C("path", {
          key: 0,
          d: r.value.path,
          class: "wf-edge-halo",
          fill: "none"
        }, null, 8, AI)) : Y("", !0),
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
      l.value ? (w(), ue(f(Ys), { key: 0 }, {
        default: ae(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` })
          }, j(l.value), 5)
        ]),
        _: 1
      })) : Y("", !0),
      p.value ? (w(), ue(f(Ys), { key: 1 }, {
        default: ae(() => [
          v("button", {
            type: "button",
            class: _e(["wf-edge-insert-btn", { "is-visible": h.value }]),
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
      s.value || a.value ? (w(), ue(f(Ys), { key: 2 }, {
        default: ae(() => [
          v("span", {
            class: _e(["wf-edge-completeness-badge", a.value && "is-contract-unavailable"]),
            title: a.value ? "This step’s input fields are unavailable" : `${s.value} required field${s.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${g.value.x}px, ${g.value.y}px)` })
          }, j(a.value ? "!" : s.value), 15, RI)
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
function vu(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : Et(e.properties) ? "object" : "any";
}
function fv(e, t, n, i, o) {
  const r = Et(e.properties);
  if (!r) return [];
  const s = [];
  for (const [a, l] of Object.entries(r)) {
    const u = Et(l) || {}, c = n ? `${n}.${a}` : a, d = vu(u), p = d === "object" && Et(u.properties) && i + 1 < o ? fv(u, t, c, i + 1, o) : [];
    s.push({
      name: a,
      path: c,
      expr: `${t}.${c}`,
      type: d,
      description: typeof u.description == "string" ? u.description : void 0,
      depth: i,
      children: p,
      expandable: p.length > 0
    });
  }
  return s;
}
function pv(e, t = "output", n = 4) {
  const i = go(e);
  return i ? fv(i, t, "", 0, n) : [];
}
function DI(e, t = "output") {
  const n = go(e);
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
function PI(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function hv(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : PI(e.value, e.type);
}
function kl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = hv(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function LI(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function gu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || hv(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function BI(e, t) {
  const n = gu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function vv(e, t, n = "output") {
  const i = go(e), o = i ? Et(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const s of bi(t)) {
    const a = Et(o[s.key]);
    if (!a) continue;
    const l = vu(a), u = s.type || "any";
    mu(l, u) && r.push({ key: s.key, mode: "expr", value: `${n}.${s.key}`, type: s.type });
  }
  return r;
}
function mu(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function VI(e, t) {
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
function FI(e, t, n) {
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
function zI(e, t) {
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
function HI(e) {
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
function gv(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const i = zI(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const s = r.trim();
    if (!s) continue;
    const a = HI(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const u = s.slice(a + 1).trim();
    if (!u || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: u });
  }
  return o;
}
function _l(e, t) {
  const n = bi(e), i = LI(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = gv(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const s = new Set(n.map((u) => u.key));
    if (r.some((u) => !s.has(u.key))) return { rows: i, raw: o };
    const a = new Map(r.map((u) => [u.key, u.rhs]));
    return { rows: i.map((u) => a.has(u.key) ? { key: u.key, mode: "expr", value: a.get(u.key), type: u.type } : u), raw: "" };
  }
  return { rows: r.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const gd = 500, UI = new Set(Object.values(Mp));
function mv(e) {
  const t = yu(e);
  return t ? FI(t, "input", "output") : "";
}
function yv() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function kt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function at(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const qI = /* @__PURE__ */ new Set([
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
function WI(e) {
  return typeof e == "string" && qI.has(e) ? e : null;
}
function wv(e) {
  const t = kt(e), n = yv();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = bv(kt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = kv(kt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = _v(kt(s));
    a && (n.notes[a.id] = a);
  }
  const i = kt(t.layout), o = kt(i.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = kt(a);
    "x" in l && "y" in l && (n.positions[s] = $v(l));
  }
  const r = kt(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: at(r.x), y: at(r.y), zoom: at(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = kt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = at(t.head_seq), n.definitionEditSeq = at(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function bv(e) {
  const t = String(e.id || ""), n = WI(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = kt(e.config));
  for (const o of Xr)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function kv(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = mv(e.transform)), o;
}
function _v(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = at(e.width)), e.height != null && (n.height = at(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function $v(e) {
  const t = { x: at(e.x), y: at(e.y) };
  return e.width != null && (t.width = at(e.width)), e.height != null && (t.height = at(e.height)), t;
}
function lr(e, t) {
  const n = kt(t.body);
  switch (t.type) {
    case Be.NODE_ADDED: {
      const i = bv(n);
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
      const i = kv(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (r[s] = n[s]);
      return "transform" in n && (r.transform = mv(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Be.NOTE_ADDED: {
      const i = _v(n);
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
      const o = e.positions[i], r = $v(n);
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
  for (const n of t) lr(e, { type: Mp[n.type], body: n.body });
}
class jI {
  doc = yv();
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
    this.doc = wv(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: i }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      lr(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), UI.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, i, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(i), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= gd));
  }
  matchEcho(t, n, i, o) {
    const r = this.echoes.findIndex(
      (s) => s.nodeId === t && s.x === Math.round(n) && s.y === Math.round(i) && o - s.ts <= gd
    );
    return r < 0 ? !1 : (this.echoes.splice(r, 1), !0);
  }
  // Apply a batch of events (from an apply response or the topic). Events are
  // ordered by seq; duplicates and own echoes are handled per the invariants above.
  ingest(t, n = {}) {
    this.confirmed && (this.doc = this.confirmed);
    const i = n.now ?? Date.now();
    this.pruneEchoes(i);
    const o = [...t].sort((l, u) => l.seq - u.seq), r = [];
    let s = !1, a = !1;
    for (const l of o) {
      if (l.seq <= this.lastAppliedSeq) continue;
      if (this.tail.push(l), l.type === Be.LAYOUT_POSITION_SET) {
        const c = kt(l.body), d = String(c.node_id || "");
        if (d && this.matchEcho(d, at(c.x), at(c.y), i)) {
          this.confirmed && lr(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const u = lr(this.doc, l);
      this.lastAppliedSeq = l.seq, this.advanceHead(l), u.unknown || l.type === Be.VERSION_PUBLISHED || l.type === Be.VERSION_RESTORED ? s = !0 : u.changed && (r.push(l), a = !0);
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
function md(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function GI({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
  const r = [];
  let s = null, a = null, l = !1;
  const u = () => o?.([...s ? [s.commands] : [], ...r.map((b) => b.commands)]);
  async function c() {
    for (; r.length; ) {
      const b = r.shift();
      s = b;
      try {
        u(), e.applyResponse(await t(b.commands), Date.now(), b.stage), b.resolve(!0), s = null, u(), n();
      } catch (y) {
        l = !0, r.unshift(b), s = null, await i(y);
        for (const E of r) E.resolve(!1);
        return !1;
      }
    }
    return !0;
  }
  function d() {
    return !a && !l && (a = Promise.resolve().then(c).finally(() => {
      a = null, r.length && !l && d();
    })), a ?? Promise.resolve(!l);
  }
  const g = Object.assign((b, y = !1) => {
    if (!b.length) return Promise.resolve(!0);
    const E = md(b);
    let S;
    if (E) {
      for (let _ = r.length - 1; _ >= 0; _--) {
        const m = md(r[_].commands);
        if (!m) break;
        if (m === E) {
          S = r[_];
          break;
        }
      }
      if (!S && !r.length && s && ui(s.commands, b)) return s.done;
    }
    if (S) {
      const _ = [{ ...b[0], body: { ...S.commands[0].body, ...b[0].body } }];
      if (ui(S.commands, _)) return S.done;
      e.rejectCommands(S.stage), S.commands = _, S.stage = e.stageCommands(_);
    } else {
      let _;
      const m = new Promise((N) => {
        _ = N;
      });
      S = { commands: b, stage: e.stageCommands(b), done: m, resolve: _ }, r.push(S);
    }
    try {
      u();
    } catch (_) {
      return l = !0, i(_).then(() => {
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
function yd(e) {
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
const YI = new Set(Object.values(He));
function XI(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && YI.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class KI {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(yd(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(XI)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return yd(n).flatMap((o) => {
      const r = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === He.NODE_ADD ? !i.nodes[l] : a.type === He.EDGE_ADD ? !i.edges[l] : a.type === He.NOTE_ADD ? !i.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(i));
      return Ar(i, r), ui(s, i) ? [] : [r];
    });
  }
}
const Rr = /* @__PURE__ */ new Map();
async function ZI(e) {
  const t = Rr.get(e);
  t && await t.flush();
}
function JI(e, t) {
  Rr.set(e, t);
}
function QI(e, t) {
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
function Ev(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function eM(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function wu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function tt(e, t) {
  const n = (e || "").trim();
  if (n && !Ev(n)) return n;
  const i = n || (t || "").trim();
  return i ? wu(eM(i)) || i : "";
}
function wd(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function bu(e, t) {
  const n = sc(e), i = sc(t);
  if (!wd(n) || !wd(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !Uw(o, r))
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
function tM(e, t) {
  return bu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const xv = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Dr(e) {
  return !!e && xv.has(e);
}
function $n(e) {
  const t = e || void 0;
  return t && !xv.has(t) ? t : void 0;
}
function Sv(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = $n(e.sourceHandle), i = $n(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && $n(o.source_port) === n && $n(o.target_port) === i);
}
function nM(e, t, n) {
  const i = bi(t), o = i.filter((c) => c.required).map((c) => c.title || c.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = yu(e.transform), s = _l(t, r), a = r.trim() ? [] : vv(n, t), l = new Map(a.map((c) => [c.key, c])), u = s.rows.map((c) => l.get(c.key) || c);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : gu(i, u)
  };
}
function oM(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Js, bd;
function ku() {
  if (bd) return Js;
  bd = 1;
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
    constructor(c) {
      c && (this._isDirected = Object.hasOwn(c, "directed") ? c.directed : !0, this._isMultigraph = Object.hasOwn(c, "multigraph") ? c.multigraph : !1, this._isCompound = Object.hasOwn(c, "compound") ? c.compound : !1), this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {});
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
    setGraph(c) {
      return this._label = c, this;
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
    setDefaultNodeLabel(c) {
      return this._defaultNodeLabelFn = c, typeof c != "function" && (this._defaultNodeLabelFn = () => c), this;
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
      var c = this;
      return this.nodes().filter((d) => Object.keys(c._in[d]).length === 0);
    }
    /**
     * Gets list of nodes without out-edges.
     * Complexity: O(|V|).
     */
    sinks() {
      var c = this;
      return this.nodes().filter((d) => Object.keys(c._out[d]).length === 0);
    }
    /**
     * Invokes setNode method for each node in names list.
     * Complexity: O(|names|).
     */
    setNodes(c, d) {
      var p = arguments, h = this;
      return c.forEach(function(g) {
        p.length > 1 ? h.setNode(g, d) : h.setNode(g);
      }), this;
    }
    /**
     * Creates or updates the value for the node v in the graph. If label is supplied
     * it is set as the value for the node. If label is not supplied and the node was
     * created by this call then the default node label will be assigned.
     * Complexity: O(1).
     */
    setNode(c, d) {
      return Object.hasOwn(this._nodes, c) ? (arguments.length > 1 && (this._nodes[c] = d), this) : (this._nodes[c] = arguments.length > 1 ? d : this._defaultNodeLabelFn(c), this._isCompound && (this._parent[c] = t, this._children[c] = {}, this._children[t][c] = !0), this._in[c] = {}, this._preds[c] = {}, this._out[c] = {}, this._sucs[c] = {}, ++this._nodeCount, this);
    }
    /**
     * Gets the label of node with specified name.
     * Complexity: O(|V|).
     */
    node(c) {
      return this._nodes[c];
    }
    /**
     * Detects whether graph has a node with specified name or not.
     */
    hasNode(c) {
      return Object.hasOwn(this._nodes, c);
    }
    /**
     * Remove the node with the name from the graph or do nothing if the node is not in
     * the graph. If the node was removed this function also removes any incident
     * edges.
     * Complexity: O(1).
     */
    removeNode(c) {
      var d = this;
      if (Object.hasOwn(this._nodes, c)) {
        var p = (h) => d.removeEdge(d._edgeObjs[h]);
        delete this._nodes[c], this._isCompound && (this._removeFromParentsChildList(c), delete this._parent[c], this.children(c).forEach(function(h) {
          d.setParent(h);
        }), delete this._children[c]), Object.keys(this._in[c]).forEach(p), delete this._in[c], delete this._preds[c], Object.keys(this._out[c]).forEach(p), delete this._out[c], delete this._sucs[c], --this._nodeCount;
      }
      return this;
    }
    /**
     * Sets node p as a parent for node v if it is defined, or removes the
     * parent for v if p is undefined. Method throws an exception in case of
     * invoking it in context of noncompound graph.
     * Average-case complexity: O(1).
     */
    setParent(c, d) {
      if (!this._isCompound)
        throw new Error("Cannot set parent in a non-compound graph");
      if (d === void 0)
        d = t;
      else {
        d += "";
        for (var p = d; p !== void 0; p = this.parent(p))
          if (p === c)
            throw new Error("Setting " + d + " as parent of " + c + " would create a cycle");
        this.setNode(d);
      }
      return this.setNode(c), this._removeFromParentsChildList(c), this._parent[c] = d, this._children[d][c] = !0, this;
    }
    _removeFromParentsChildList(c) {
      delete this._children[this._parent[c]][c];
    }
    /**
     * Gets parent node for node v.
     * Complexity: O(1).
     */
    parent(c) {
      if (this._isCompound) {
        var d = this._parent[c];
        if (d !== t)
          return d;
      }
    }
    /**
     * Gets list of direct children of node v.
     * Complexity: O(1).
     */
    children(c = t) {
      if (this._isCompound) {
        var d = this._children[c];
        if (d)
          return Object.keys(d);
      } else {
        if (c === t)
          return this.nodes();
        if (this.hasNode(c))
          return [];
      }
    }
    /**
     * Return all nodes that are predecessors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    predecessors(c) {
      var d = this._preds[c];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are successors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    successors(c) {
      var d = this._sucs[c];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are predecessors or successors of the specified node or undefined if
     * node v is not in the graph.
     * Complexity: O(|V|).
     */
    neighbors(c) {
      var d = this.predecessors(c);
      if (d) {
        const h = new Set(d);
        for (var p of this.successors(c))
          h.add(p);
        return Array.from(h.values());
      }
    }
    isLeaf(c) {
      var d;
      return this.isDirected() ? d = this.successors(c) : d = this.neighbors(c), d.length === 0;
    }
    /**
     * Creates new graph with nodes filtered via filter. Edges incident to rejected node
     * are also removed. In case of compound graph, if parent is rejected by filter,
     * than all its children are rejected too.
     * Average-case complexity: O(|E|+|V|).
     */
    filterNodes(c) {
      var d = new this.constructor({
        directed: this._isDirected,
        multigraph: this._isMultigraph,
        compound: this._isCompound
      });
      d.setGraph(this.graph());
      var p = this;
      Object.entries(this._nodes).forEach(function([b, y]) {
        c(b) && d.setNode(b, y);
      }), Object.values(this._edgeObjs).forEach(function(b) {
        d.hasNode(b.v) && d.hasNode(b.w) && d.setEdge(b, p.edge(b));
      });
      var h = {};
      function g(b) {
        var y = p.parent(b);
        return y === void 0 || d.hasNode(y) ? (h[b] = y, y) : y in h ? h[y] : g(y);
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
    setDefaultEdgeLabel(c) {
      return this._defaultEdgeLabelFn = c, typeof c != "function" && (this._defaultEdgeLabelFn = () => c), this;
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
    setPath(c, d) {
      var p = this, h = arguments;
      return c.reduce(function(g, b) {
        return h.length > 1 ? p.setEdge(g, b, d) : p.setEdge(g, b), b;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var c, d, p, h, g = !1, b = arguments[0];
      typeof b == "object" && b !== null && "v" in b ? (c = b.v, d = b.w, p = b.name, arguments.length === 2 && (h = arguments[1], g = !0)) : (c = b, d = arguments[1], p = arguments[3], arguments.length > 2 && (h = arguments[2], g = !0)), c = "" + c, d = "" + d, p !== void 0 && (p = "" + p);
      var y = s(this._isDirected, c, d, p);
      if (Object.hasOwn(this._edgeLabels, y))
        return g && (this._edgeLabels[y] = h), this;
      if (p !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(c), this.setNode(d), this._edgeLabels[y] = g ? h : this._defaultEdgeLabelFn(c, d, p);
      var E = a(this._isDirected, c, d, p);
      return c = E.v, d = E.w, Object.freeze(E), this._edgeObjs[y] = E, o(this._preds[d], c), o(this._sucs[c], d), this._in[d][y] = E, this._out[c][y] = E, this._edgeCount++, this;
    }
    /**
     * Gets the label for the specified edge.
     * Complexity: O(1).
     */
    edge(c, d, p) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, c, d, p);
      return this._edgeLabels[h];
    }
    /**
     * Gets the label for the specified edge and converts it to an object.
     * Complexity: O(1)
     */
    edgeAsObj() {
      const c = this.edge(...arguments);
      return typeof c != "object" ? { label: c } : c;
    }
    /**
     * Detects whether the graph contains specified edge or not. No subgraphs are considered.
     * Complexity: O(1).
     */
    hasEdge(c, d, p) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, c, d, p);
      return Object.hasOwn(this._edgeLabels, h);
    }
    /**
     * Removes the specified edge from the graph. No subgraphs are considered.
     * Complexity: O(1).
     */
    removeEdge(c, d, p) {
      var h = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, c, d, p), g = this._edgeObjs[h];
      return g && (c = g.v, d = g.w, delete this._edgeLabels[h], delete this._edgeObjs[h], r(this._preds[d], c), r(this._sucs[c], d), delete this._in[d][h], delete this._out[c][h], this._edgeCount--), this;
    }
    /**
     * Return all edges that point to the node v. Optionally filters those edges down to just those
     * coming from node u. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    inEdges(c, d) {
      var p = this._in[c];
      if (p) {
        var h = Object.values(p);
        return d ? h.filter((g) => g.v === d) : h;
      }
    }
    /**
     * Return all edges that are pointed at by node v. Optionally filters those edges down to just
     * those point to w. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    outEdges(c, d) {
      var p = this._out[c];
      if (p) {
        var h = Object.values(p);
        return d ? h.filter((g) => g.w === d) : h;
      }
    }
    /**
     * Returns all edges to or from node v regardless of direction. Optionally filters those edges
     * down to just those between nodes v and w regardless of direction.
     * Complexity: O(|E|).
     */
    nodeEdges(c, d) {
      var p = this.inEdges(c, d);
      if (p)
        return p.concat(this.outEdges(c, d));
    }
  }
  function o(u, c) {
    u[c] ? u[c]++ : u[c] = 1;
  }
  function r(u, c) {
    --u[c] || delete u[c];
  }
  function s(u, c, d, p) {
    var h = "" + c, g = "" + d;
    if (!u && h > g) {
      var b = h;
      h = g, g = b;
    }
    return h + n + g + n + (p === void 0 ? e : p);
  }
  function a(u, c, d, p) {
    var h = "" + c, g = "" + d;
    if (!u && h > g) {
      var b = h;
      h = g, g = b;
    }
    var y = { v: h, w: g };
    return p && (y.name = p), y;
  }
  function l(u, c) {
    return s(u, c.v, c.w, c.name);
  }
  return Js = i, Js;
}
var Qs, kd;
function iM() {
  return kd || (kd = 1, Qs = "2.2.4"), Qs;
}
var ea, _d;
function rM() {
  return _d || (_d = 1, ea = {
    Graph: ku(),
    version: iM()
  }), ea;
}
var ta, $d;
function sM() {
  if ($d) return ta;
  $d = 1;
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
      var a = r.node(s), l = r.parent(s), u = { v: s };
      return a !== void 0 && (u.value = a), l !== void 0 && (u.parent = l), u;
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
var na, Ed;
function aM() {
  if (Ed) return na;
  Ed = 1, na = e;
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
var oa, xd;
function Cv() {
  if (xd) return oa;
  xd = 1;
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
var ia, Sd;
function Nv() {
  if (Sd) return ia;
  Sd = 1;
  var e = Cv();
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
    var l = {}, u = new e(), c, d, p = function(h) {
      var g = h.v !== c ? h.v : h.w, b = l[g], y = s(h), E = d.distance + y;
      if (y < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + y);
      E < b.distance && (b.distance = E, b.predecessor = c, u.decrease(g, E));
    };
    for (o.nodes().forEach(function(h) {
      var g = h === r ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: g }, u.add(h, g);
    }); u.size() > 0 && (c = u.removeMin(), d = l[c], d.distance !== Number.POSITIVE_INFINITY); )
      a(c).forEach(p);
    return l;
  }
  return ia;
}
var ra, Cd;
function lM() {
  if (Cd) return ra;
  Cd = 1;
  var e = Nv();
  ra = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, s) {
      return r[s] = e(n, s, i, o), r;
    }, {});
  }
  return ra;
}
var sa, Nd;
function Iv() {
  if (Nd) return sa;
  Nd = 1, sa = e;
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
        var u = [], c;
        do
          c = i.pop(), o[c].onStack = !1, u.push(c);
        while (a !== c);
        r.push(u);
      }
    }
    return t.nodes().forEach(function(a) {
      Object.hasOwn(o, a) || s(a);
    }), r;
  }
  return sa;
}
var aa, Id;
function uM() {
  if (Id) return aa;
  Id = 1;
  var e = Iv();
  aa = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return aa;
}
var la, Md;
function cM() {
  if (Md) return la;
  Md = 1, la = t;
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
      s[l] = {}, s[l][l] = { distance: 0 }, a.forEach(function(u) {
        l !== u && (s[l][u] = { distance: Number.POSITIVE_INFINITY });
      }), r(l).forEach(function(u) {
        var c = u.v === l ? u.w : u.v, d = o(u);
        s[l][c] = { distance: d, predecessor: l };
      });
    }), a.forEach(function(l) {
      var u = s[l];
      a.forEach(function(c) {
        var d = s[c];
        a.forEach(function(p) {
          var h = d[l], g = u[p], b = d[p], y = h.distance + g.distance;
          y < b.distance && (b.distance = y, b.predecessor = g.predecessor);
        });
      });
    }), s;
  }
  return la;
}
var ua, Td;
function Mv() {
  if (Td) return ua;
  Td = 1;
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
var ca, Od;
function dM() {
  if (Od) return ca;
  Od = 1;
  var e = Mv();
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
var da, Ad;
function Tv() {
  if (Ad) return da;
  Ad = 1, da = e;
  function e(o, r, s) {
    Array.isArray(r) || (r = [r]);
    var a = o.isDirected() ? (d) => o.successors(d) : (d) => o.neighbors(d), l = s === "post" ? t : n, u = [], c = {};
    return r.forEach((d) => {
      if (!o.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      l(d, a, c, u);
    }), u;
  }
  function t(o, r, s, a) {
    for (var l = [[o, !1]]; l.length > 0; ) {
      var u = l.pop();
      u[1] ? a.push(u[0]) : Object.hasOwn(s, u[0]) || (s[u[0]] = !0, l.push([u[0], !0]), i(r(u[0]), (c) => l.push([c, !1])));
    }
  }
  function n(o, r, s, a) {
    for (var l = [o]; l.length > 0; ) {
      var u = l.pop();
      Object.hasOwn(s, u) || (s[u] = !0, a.push(u), i(r(u), (c) => l.push(c)));
    }
  }
  function i(o, r) {
    for (var s = o.length; s--; )
      r(o[s], s, o);
    return o;
  }
  return da;
}
var fa, Rd;
function fM() {
  if (Rd) return fa;
  Rd = 1;
  var e = Tv();
  fa = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return fa;
}
var pa, Dd;
function pM() {
  if (Dd) return pa;
  Dd = 1;
  var e = Tv();
  pa = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return pa;
}
var ha, Pd;
function hM() {
  if (Pd) return ha;
  Pd = 1;
  var e = ku(), t = Cv();
  ha = n;
  function n(i, o) {
    var r = new e(), s = {}, a = new t(), l;
    function u(d) {
      var p = d.v === l ? d.w : d.v, h = a.priority(p);
      if (h !== void 0) {
        var g = o(d);
        g < h && (s[p] = l, a.decrease(p, g));
      }
    }
    if (i.nodeCount() === 0)
      return r;
    i.nodes().forEach(function(d) {
      a.add(d, Number.POSITIVE_INFINITY), r.setNode(d);
    }), a.decrease(i.nodes()[0], 0);
    for (var c = !1; a.size() > 0; ) {
      if (l = a.removeMin(), Object.hasOwn(s, l))
        r.setEdge(l, s[l]);
      else {
        if (c)
          throw new Error("Input graph is not connected: " + i);
        c = !0;
      }
      i.nodeEdges(l).forEach(u);
    }
    return r;
  }
  return ha;
}
var va, Ld;
function vM() {
  return Ld || (Ld = 1, va = {
    components: aM(),
    dijkstra: Nv(),
    dijkstraAll: lM(),
    findCycles: uM(),
    floydWarshall: cM(),
    isAcyclic: dM(),
    postorder: fM(),
    preorder: pM(),
    prim: hM(),
    tarjan: Iv(),
    topsort: Mv()
  }), va;
}
var ga, Bd;
function Mt() {
  if (Bd) return ga;
  Bd = 1;
  var e = rM();
  return ga = {
    Graph: e.Graph,
    json: sM(),
    alg: vM(),
    version: e.version
  }, ga;
}
var ma, Vd;
function gM() {
  if (Vd) return ma;
  Vd = 1;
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
var ya, Fd;
function mM() {
  if (Fd) return ya;
  Fd = 1;
  let e = Mt().Graph, t = gM();
  ya = i;
  let n = () => 1;
  function i(u, c) {
    if (u.nodeCount() <= 1)
      return [];
    let d = s(u, c || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((h) => u.outEdges(h.v, h.w));
  }
  function o(u, c, d) {
    let p = [], h = c[c.length - 1], g = c[0], b;
    for (; u.nodeCount(); ) {
      for (; b = g.dequeue(); )
        r(u, c, d, b);
      for (; b = h.dequeue(); )
        r(u, c, d, b);
      if (u.nodeCount()) {
        for (let y = c.length - 2; y > 0; --y)
          if (b = c[y].dequeue(), b) {
            p = p.concat(r(u, c, d, b, !0));
            break;
          }
      }
    }
    return p;
  }
  function r(u, c, d, p, h) {
    let g = h ? [] : void 0;
    return u.inEdges(p.v).forEach((b) => {
      let y = u.edge(b), E = u.node(b.v);
      h && g.push({ v: b.v, w: b.w }), E.out -= y, a(c, d, E);
    }), u.outEdges(p.v).forEach((b) => {
      let y = u.edge(b), E = b.w, S = u.node(E);
      S.in -= y, a(c, d, S);
    }), u.removeNode(p.v), g;
  }
  function s(u, c) {
    let d = new e(), p = 0, h = 0;
    u.nodes().forEach((y) => {
      d.setNode(y, { v: y, in: 0, out: 0 });
    }), u.edges().forEach((y) => {
      let E = d.edge(y.v, y.w) || 0, S = c(y), _ = E + S;
      d.setEdge(y.v, y.w, _), h = Math.max(h, d.node(y.v).out += S), p = Math.max(p, d.node(y.w).in += S);
    });
    let g = l(h + p + 3).map(() => new t()), b = p + 1;
    return d.nodes().forEach((y) => {
      a(g, b, d.node(y));
    }), { graph: d, buckets: g, zeroIdx: b };
  }
  function a(u, c, d) {
    d.out ? d.in ? u[d.out - d.in + c].enqueue(d) : u[u.length - 1].enqueue(d) : u[0].enqueue(d);
  }
  function l(u) {
    const c = [];
    for (let d = 0; d < u; d++)
      c.push(d);
    return c;
  }
  return ya;
}
var wa, zd;
function it() {
  if (zd) return wa;
  zd = 1;
  let e = Mt().Graph;
  wa = {
    addBorderNode: c,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: i,
    buildLayerMatrix: a,
    intersectRect: s,
    mapValues: $,
    maxRank: g,
    normalizeRanks: l,
    notime: E,
    partition: b,
    pick: N,
    predecessorWeights: r,
    range: m,
    removeEmptyRanks: u,
    simplify: n,
    successorWeights: o,
    time: y,
    uniqueId: _,
    zipObject: T
  };
  function t(M, A, D, z) {
    for (var R = z; M.hasNode(R); )
      R = _(z);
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
    }), D = h(Math.min, A);
    M.nodes().forEach((z) => {
      let R = M.node(z);
      Object.hasOwn(R, "rank") && (R.rank -= D);
    });
  }
  function u(M) {
    let A = M.nodes().map((k) => M.node(k).rank), D = h(Math.min, A), z = [];
    M.nodes().forEach((k) => {
      let I = M.node(k).rank - D;
      z[I] || (z[I] = []), z[I].push(k);
    });
    let R = 0, J = M.graph().nodeRankFactor;
    Array.from(z).forEach((k, I) => {
      k === void 0 && I % J !== 0 ? --R : k !== void 0 && R && k.forEach((x) => M.node(x).rank += R);
    });
  }
  function c(M, A, D, z) {
    let R = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (R.rank = D, R.order = z), t(M, "border", R, A);
  }
  function d(M, A = p) {
    const D = [];
    for (let z = 0; z < M.length; z += A) {
      const R = M.slice(z, z + A);
      D.push(R);
    }
    return D;
  }
  const p = 65535;
  function h(M, A) {
    if (A.length > p) {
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
    return h(Math.max, D);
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
  function _(M) {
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
  function $(M, A) {
    let D = A;
    return typeof A == "string" && (D = (z) => z[A]), Object.entries(M).reduce((z, [R, J]) => (z[R] = D(J, R), z), {});
  }
  function T(M, A) {
    return M.reduce((D, z, R) => (D[z] = A[R], D), {});
  }
  return wa;
}
var ba, Hd;
function yM() {
  if (Hd) return ba;
  Hd = 1;
  let e = mM(), t = it().uniqueId;
  ba = {
    run: n,
    undo: o
  };
  function n(r) {
    (r.graph().acyclicer === "greedy" ? e(r, a(r)) : i(r)).forEach((l) => {
      let u = r.edge(l);
      r.removeEdge(l), u.forwardName = l.name, u.reversed = !0, r.setEdge(l.w, l.v, u, t("rev"));
    });
    function a(l) {
      return (u) => l.edge(u).weight;
    }
  }
  function i(r) {
    let s = [], a = {}, l = {};
    function u(c) {
      Object.hasOwn(l, c) || (l[c] = !0, a[c] = !0, r.outEdges(c).forEach((d) => {
        Object.hasOwn(a, d.w) ? s.push(d) : u(d.w);
      }), delete a[c]);
    }
    return r.nodes().forEach(u), s;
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
var ka, Ud;
function wM() {
  if (Ud) return ka;
  Ud = 1;
  let e = it();
  ka = {
    run: t,
    undo: i
  };
  function t(o) {
    o.graph().dummyChains = [], o.edges().forEach((r) => n(o, r));
  }
  function n(o, r) {
    let s = r.v, a = o.node(s).rank, l = r.w, u = o.node(l).rank, c = r.name, d = o.edge(r), p = d.labelRank;
    if (u === a + 1) return;
    o.removeEdge(r);
    let h, g, b;
    for (b = 0, ++a; a < u; ++b, ++a)
      d.points = [], g = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: r,
        rank: a
      }, h = e.addDummyNode(o, "edge", g, "_d"), a === p && (g.width = d.width, g.height = d.height, g.dummy = "edge-label", g.labelpos = d.labelpos), o.setEdge(s, h, { weight: d.weight }, c), b === 0 && o.graph().dummyChains.push(h), s = h;
    o.setEdge(s, l, { weight: d.weight }, c);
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
var _a, qd;
function Pr() {
  if (qd) return _a;
  qd = 1;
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
      let l = i.outEdges(s).map((c) => c == null ? Number.POSITIVE_INFINITY : r(c.w) - i.edge(c).minlen);
      var u = e(Math.min, l);
      return u === Number.POSITIVE_INFINITY && (u = 0), a.rank = u;
    }
    i.sources().forEach(r);
  }
  function n(i, o) {
    return i.node(o.w).rank - i.node(o.v).rank - i.edge(o).minlen;
  }
  return _a;
}
var $a, Wd;
function Ov() {
  if (Wd) return $a;
  Wd = 1;
  var e = Mt().Graph, t = Pr().slack;
  $a = n;
  function n(s) {
    var a = new e({ directed: !1 }), l = s.nodes()[0], u = s.nodeCount();
    a.setNode(l, {});
    for (var c, d; i(a, s) < u; )
      c = o(a, s), d = a.hasNode(c.v) ? t(s, c) : -t(s, c), r(a, s, d);
    return a;
  }
  function i(s, a) {
    function l(u) {
      a.nodeEdges(u).forEach((c) => {
        var d = c.v, p = u === d ? c.w : d;
        !s.hasNode(p) && !t(a, c) && (s.setNode(p, {}), s.setEdge(u, p, {}), l(p));
      });
    }
    return s.nodes().forEach(l), s.nodeCount();
  }
  function o(s, a) {
    return a.edges().reduce((u, c) => {
      let d = Number.POSITIVE_INFINITY;
      return s.hasNode(c.v) !== s.hasNode(c.w) && (d = t(a, c)), d < u[0] ? [d, c] : u;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function r(s, a, l) {
    s.nodes().forEach((u) => a.node(u).rank += l);
  }
  return $a;
}
var Ea, jd;
function bM() {
  if (jd) return Ea;
  jd = 1;
  var e = Ov(), t = Pr().slack, n = Pr().longestPath, i = Mt().alg.preorder, o = Mt().alg.postorder, r = it().simplify;
  Ea = s, s.initLowLimValues = c, s.initCutValues = a, s.calcCutValue = u, s.leaveEdge = p, s.enterEdge = h, s.exchangeEdges = g;
  function s(S) {
    S = r(S), n(S);
    var _ = e(S);
    c(_), a(_, S);
    for (var m, N; m = p(_); )
      N = h(_, S, m), g(_, S, m, N);
  }
  function a(S, _) {
    var m = o(S, S.nodes());
    m = m.slice(0, m.length - 1), m.forEach((N) => l(S, _, N));
  }
  function l(S, _, m) {
    var N = S.node(m), $ = N.parent;
    S.edge(m, $).cutvalue = u(S, _, m);
  }
  function u(S, _, m) {
    var N = S.node(m), $ = N.parent, T = !0, M = _.edge(m, $), A = 0;
    return M || (T = !1, M = _.edge($, m)), A = M.weight, _.nodeEdges(m).forEach((D) => {
      var z = D.v === m, R = z ? D.w : D.v;
      if (R !== $) {
        var J = z === T, k = _.edge(D).weight;
        if (A += J ? k : -k, y(S, m, R)) {
          var I = S.edge(m, R).cutvalue;
          A += J ? -I : I;
        }
      }
    }), A;
  }
  function c(S, _) {
    arguments.length < 2 && (_ = S.nodes()[0]), d(S, {}, 1, _);
  }
  function d(S, _, m, N, $) {
    var T = m, M = S.node(N);
    return _[N] = !0, S.neighbors(N).forEach((A) => {
      Object.hasOwn(_, A) || (m = d(S, _, m, A, N));
    }), M.low = T, M.lim = m++, $ ? M.parent = $ : delete M.parent, m;
  }
  function p(S) {
    return S.edges().find((_) => S.edge(_).cutvalue < 0);
  }
  function h(S, _, m) {
    var N = m.v, $ = m.w;
    _.hasEdge(N, $) || (N = m.w, $ = m.v);
    var T = S.node(N), M = S.node($), A = T, D = !1;
    T.lim > M.lim && (A = M, D = !0);
    var z = _.edges().filter((R) => D === E(S, S.node(R.v), A) && D !== E(S, S.node(R.w), A));
    return z.reduce((R, J) => t(_, J) < t(_, R) ? J : R);
  }
  function g(S, _, m, N) {
    var $ = m.v, T = m.w;
    S.removeEdge($, T), S.setEdge(N.v, N.w, {}), c(S), a(S, _), b(S, _);
  }
  function b(S, _) {
    var m = S.nodes().find(($) => !_.node($).parent), N = i(S, m);
    N = N.slice(1), N.forEach(($) => {
      var T = S.node($).parent, M = _.edge($, T), A = !1;
      M || (M = _.edge(T, $), A = !0), _.node($).rank = _.node(T).rank + (A ? M.minlen : -M.minlen);
    });
  }
  function y(S, _, m) {
    return S.hasEdge(_, m);
  }
  function E(S, _, m) {
    return m.low <= _.lim && _.lim <= m.lim;
  }
  return Ea;
}
var xa, Gd;
function kM() {
  if (Gd) return xa;
  Gd = 1;
  var e = Pr(), t = e.longestPath, n = Ov(), i = bM();
  xa = o;
  function o(l) {
    var u = l.graph().ranker;
    if (u instanceof Function)
      return u(l);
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
var Sa, Yd;
function _M() {
  if (Yd) return Sa;
  Yd = 1, Sa = e;
  function e(i) {
    let o = n(i);
    i.graph().dummyChains.forEach((r) => {
      let s = i.node(r), a = s.edgeObj, l = t(i, o, a.v, a.w), u = l.path, c = l.lca, d = 0, p = u[d], h = !0;
      for (; r !== a.w; ) {
        if (s = i.node(r), h) {
          for (; (p = u[d]) !== c && i.node(p).maxRank < s.rank; )
            d++;
          p === c && (h = !1);
        }
        if (!h) {
          for (; d < u.length - 1 && i.node(p = u[d + 1]).minRank <= s.rank; )
            d++;
          p = u[d];
        }
        i.setParent(r, p), r = i.successors(r)[0];
      }
    });
  }
  function t(i, o, r, s) {
    let a = [], l = [], u = Math.min(o[r].low, o[s].low), c = Math.max(o[r].lim, o[s].lim), d, p;
    d = r;
    do
      d = i.parent(d), a.push(d);
    while (d && (o[d].low > u || c > o[d].lim));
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
  return Sa;
}
var Ca, Xd;
function $M() {
  if (Xd) return Ca;
  Xd = 1;
  let e = it();
  Ca = {
    run: t,
    cleanup: r
  };
  function t(s) {
    let a = e.addDummyNode(s, "root", {}, "_root"), l = i(s), u = Object.values(l), c = e.applyWithChunking(Math.max, u) - 1, d = 2 * c + 1;
    s.graph().nestingRoot = a, s.edges().forEach((h) => s.edge(h).minlen *= d);
    let p = o(s) + 1;
    s.children().forEach((h) => n(s, a, d, p, c, l, h)), s.graph().nodeRankFactor = d;
  }
  function n(s, a, l, u, c, d, p) {
    let h = s.children(p);
    if (!h.length) {
      p !== a && s.setEdge(a, p, { weight: 0, minlen: l });
      return;
    }
    let g = e.addBorderNode(s, "_bt"), b = e.addBorderNode(s, "_bb"), y = s.node(p);
    s.setParent(g, p), y.borderTop = g, s.setParent(b, p), y.borderBottom = b, h.forEach((E) => {
      n(s, a, l, u, c, d, E);
      let S = s.node(E), _ = S.borderTop ? S.borderTop : E, m = S.borderBottom ? S.borderBottom : E, N = S.borderTop ? u : 2 * u, $ = _ !== m ? 1 : c - d[p] + 1;
      s.setEdge(g, _, {
        weight: N,
        minlen: $,
        nestingEdge: !0
      }), s.setEdge(m, b, {
        weight: N,
        minlen: $,
        nestingEdge: !0
      });
    }), s.parent(p) || s.setEdge(a, g, { weight: 0, minlen: c + d[p] });
  }
  function i(s) {
    var a = {};
    function l(u, c) {
      var d = s.children(u);
      d && d.length && d.forEach((p) => l(p, c + 1)), a[u] = c;
    }
    return s.children().forEach((u) => l(u, 1)), a;
  }
  function o(s) {
    return s.edges().reduce((a, l) => a + s.edge(l).weight, 0);
  }
  function r(s) {
    var a = s.graph();
    s.removeNode(a.nestingRoot), delete a.nestingRoot, s.edges().forEach((l) => {
      var u = s.edge(l);
      u.nestingEdge && s.removeEdge(l);
    });
  }
  return Ca;
}
var Na, Kd;
function EM() {
  if (Kd) return Na;
  Kd = 1;
  let e = it();
  Na = t;
  function t(i) {
    function o(r) {
      let s = i.children(r), a = i.node(r);
      if (s.length && s.forEach(o), Object.hasOwn(a, "minRank")) {
        a.borderLeft = [], a.borderRight = [];
        for (let l = a.minRank, u = a.maxRank + 1; l < u; ++l)
          n(i, "borderLeft", "_bl", r, a, l), n(i, "borderRight", "_br", r, a, l);
      }
    }
    i.children().forEach(o);
  }
  function n(i, o, r, s, a, l) {
    let u = { width: 0, height: 0, rank: l, borderType: o }, c = a[o][l - 1], d = e.addDummyNode(i, "border", u, r);
    a[o][l] = d, i.setParent(d, s), c && i.setEdge(c, d, { weight: 1 });
  }
  return Na;
}
var Ia, Zd;
function xM() {
  if (Zd) return Ia;
  Zd = 1, Ia = {
    adjust: e,
    undo: t
  };
  function e(l) {
    let u = l.graph().rankdir.toLowerCase();
    (u === "lr" || u === "rl") && n(l);
  }
  function t(l) {
    let u = l.graph().rankdir.toLowerCase();
    (u === "bt" || u === "rl") && o(l), (u === "lr" || u === "rl") && (s(l), n(l));
  }
  function n(l) {
    l.nodes().forEach((u) => i(l.node(u))), l.edges().forEach((u) => i(l.edge(u)));
  }
  function i(l) {
    let u = l.width;
    l.width = l.height, l.height = u;
  }
  function o(l) {
    l.nodes().forEach((u) => r(l.node(u))), l.edges().forEach((u) => {
      let c = l.edge(u);
      c.points.forEach(r), Object.hasOwn(c, "y") && r(c);
    });
  }
  function r(l) {
    l.y = -l.y;
  }
  function s(l) {
    l.nodes().forEach((u) => a(l.node(u))), l.edges().forEach((u) => {
      let c = l.edge(u);
      c.points.forEach(a), Object.hasOwn(c, "x") && a(c);
    });
  }
  function a(l) {
    let u = l.x;
    l.x = l.y, l.y = u;
  }
  return Ia;
}
var Ma, Jd;
function SM() {
  if (Jd) return Ma;
  Jd = 1;
  let e = it();
  Ma = t;
  function t(n) {
    let i = {}, o = n.nodes().filter((c) => !n.children(c).length), r = o.map((c) => n.node(c).rank), s = e.applyWithChunking(Math.max, r), a = e.range(s + 1).map(() => []);
    function l(c) {
      if (i[c]) return;
      i[c] = !0;
      let d = n.node(c);
      a[d.rank].push(c), n.successors(c).forEach(l);
    }
    return o.sort((c, d) => n.node(c).rank - n.node(d).rank).forEach(l), a;
  }
  return Ma;
}
var Ta, Qd;
function CM() {
  if (Qd) return Ta;
  Qd = 1;
  let e = it().zipObject;
  Ta = t;
  function t(i, o) {
    let r = 0;
    for (let s = 1; s < o.length; ++s)
      r += n(i, o[s - 1], o[s]);
    return r;
  }
  function n(i, o, r) {
    let s = e(r, r.map((p, h) => h)), a = o.flatMap((p) => i.outEdges(p).map((h) => ({ pos: s[h.w], weight: i.edge(h).weight })).sort((h, g) => h.pos - g.pos)), l = 1;
    for (; l < r.length; ) l <<= 1;
    let u = 2 * l - 1;
    l -= 1;
    let c = new Array(u).fill(0), d = 0;
    return a.forEach((p) => {
      let h = p.pos + l;
      c[h] += p.weight;
      let g = 0;
      for (; h > 0; )
        h % 2 && (g += c[h + 1]), h = h - 1 >> 1, c[h] += p.weight;
      d += p.weight * g;
    }), d;
  }
  return Ta;
}
var Oa, ef;
function NM() {
  if (ef) return Oa;
  ef = 1, Oa = e;
  function e(t, n = []) {
    return n.map((i) => {
      let o = t.inEdges(i);
      if (o.length) {
        let r = o.reduce((s, a) => {
          let l = t.edge(a), u = t.node(a.v);
          return {
            sum: s.sum + l.weight * u.order,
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
var Aa, tf;
function IM() {
  if (tf) return Aa;
  tf = 1;
  let e = it();
  Aa = t;
  function t(o, r) {
    let s = {};
    o.forEach((l, u) => {
      let c = s[l.v] = {
        indegree: 0,
        in: [],
        out: [],
        vs: [l.v],
        i: u
      };
      l.barycenter !== void 0 && (c.barycenter = l.barycenter, c.weight = l.weight);
    }), r.edges().forEach((l) => {
      let u = s[l.v], c = s[l.w];
      u !== void 0 && c !== void 0 && (c.indegree++, u.out.push(s[l.w]));
    });
    let a = Object.values(s).filter((l) => !l.indegree);
    return n(a);
  }
  function n(o) {
    let r = [];
    function s(l) {
      return (u) => {
        u.merged || (u.barycenter === void 0 || l.barycenter === void 0 || u.barycenter >= l.barycenter) && i(l, u);
      };
    }
    function a(l) {
      return (u) => {
        u.in.push(l), --u.indegree === 0 && o.push(u);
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
var Ra, nf;
function MM() {
  if (nf) return Ra;
  nf = 1;
  let e = it();
  Ra = t;
  function t(o, r) {
    let s = e.partition(o, (g) => Object.hasOwn(g, "barycenter")), a = s.lhs, l = s.rhs.sort((g, b) => b.i - g.i), u = [], c = 0, d = 0, p = 0;
    a.sort(i(!!r)), p = n(u, l, p), a.forEach((g) => {
      p += g.vs.length, u.push(g.vs), c += g.barycenter * g.weight, d += g.weight, p = n(u, l, p);
    });
    let h = { vs: u.flat(!0) };
    return d && (h.barycenter = c / d, h.weight = d), h;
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
var Da, of;
function TM() {
  if (of) return Da;
  of = 1;
  let e = NM(), t = IM(), n = MM();
  Da = i;
  function i(s, a, l, u) {
    let c = s.children(a), d = s.node(a), p = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, g = {};
    p && (c = c.filter((S) => S !== p && S !== h));
    let b = e(s, c);
    b.forEach((S) => {
      if (s.children(S.v).length) {
        let _ = i(s, S.v, l, u);
        g[S.v] = _, Object.hasOwn(_, "barycenter") && r(S, _);
      }
    });
    let y = t(b, l);
    o(y, g);
    let E = n(y, u);
    if (p && (E.vs = [p, E.vs, h].flat(!0), s.predecessors(p).length)) {
      let S = s.node(s.predecessors(p)[0]), _ = s.node(s.predecessors(h)[0]);
      Object.hasOwn(E, "barycenter") || (E.barycenter = 0, E.weight = 0), E.barycenter = (E.barycenter * E.weight + S.order + _.order) / (E.weight + 2), E.weight += 2;
    }
    return E;
  }
  function o(s, a) {
    s.forEach((l) => {
      l.vs = l.vs.flatMap((u) => a[u] ? a[u].vs : u);
    });
  }
  function r(s, a) {
    s.barycenter !== void 0 ? (s.barycenter = (s.barycenter * s.weight + a.barycenter * a.weight) / (s.weight + a.weight), s.weight += a.weight) : (s.barycenter = a.barycenter, s.weight = a.weight);
  }
  return Da;
}
var Pa, rf;
function OM() {
  if (rf) return Pa;
  rf = 1;
  let e = Mt().Graph, t = it();
  Pa = n;
  function n(o, r, s, a) {
    a || (a = o.nodes());
    let l = i(o), u = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((c) => o.node(c));
    return a.forEach((c) => {
      let d = o.node(c), p = o.parent(c);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (u.setNode(c), u.setParent(c, p || l), o[s](c).forEach((h) => {
        let g = h.v === c ? h.w : h.v, b = u.edge(g, c), y = b !== void 0 ? b.weight : 0;
        u.setEdge(g, c, { weight: o.edge(h).weight + y });
      }), Object.hasOwn(d, "minRank") && u.setNode(c, {
        borderLeft: d.borderLeft[r],
        borderRight: d.borderRight[r]
      }));
    }), u;
  }
  function i(o) {
    for (var r; o.hasNode(r = t.uniqueId("_root")); ) ;
    return r;
  }
  return Pa;
}
var La, sf;
function AM() {
  if (sf) return La;
  sf = 1, La = e;
  function e(t, n, i) {
    let o = {}, r;
    i.forEach((s) => {
      let a = t.parent(s), l, u;
      for (; a; ) {
        if (l = t.parent(a), l ? (u = o[l], o[l] = a) : (u = r, r = a), u && u !== a) {
          n.setEdge(u, a);
          return;
        }
        a = l;
      }
    });
  }
  return La;
}
var Ba, af;
function RM() {
  if (af) return Ba;
  af = 1;
  let e = SM(), t = CM(), n = TM(), i = OM(), o = AM(), r = Mt().Graph, s = it();
  Ba = a;
  function a(d, p) {
    if (p && typeof p.customOrder == "function") {
      p.customOrder(d, a);
      return;
    }
    let h = s.maxRank(d), g = l(d, s.range(1, h + 1), "inEdges"), b = l(d, s.range(h - 1, -1, -1), "outEdges"), y = e(d);
    if (c(d, y), p && p.disableOptimalOrderHeuristic)
      return;
    let E = Number.POSITIVE_INFINITY, S;
    for (let _ = 0, m = 0; m < 4; ++_, ++m) {
      u(_ % 2 ? g : b, _ % 4 >= 2), y = s.buildLayerMatrix(d);
      let N = t(d, y);
      N < E && (m = 0, S = Object.assign({}, y), E = N);
    }
    c(d, S);
  }
  function l(d, p, h) {
    const g = /* @__PURE__ */ new Map(), b = (y, E) => {
      g.has(y) || g.set(y, []), g.get(y).push(E);
    };
    for (const y of d.nodes()) {
      const E = d.node(y);
      if (typeof E.rank == "number" && b(E.rank, y), typeof E.minRank == "number" && typeof E.maxRank == "number")
        for (let S = E.minRank; S <= E.maxRank; S++)
          S !== E.rank && b(S, y);
    }
    return p.map(function(y) {
      return i(d, y, h, g.get(y) || []);
    });
  }
  function u(d, p) {
    let h = new r();
    d.forEach(function(g) {
      let b = g.graph().root, y = n(g, b, h, p);
      y.vs.forEach((E, S) => g.node(E).order = S), o(g, h, y.vs);
    });
  }
  function c(d, p) {
    Object.values(p).forEach((h) => h.forEach((g, b) => d.node(g).order = b));
  }
  return Ba;
}
var Va, lf;
function DM() {
  if (lf) return Va;
  lf = 1;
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
    findSmallestWidthAlignment: c,
    balance: p
  };
  function n(y, E) {
    let S = {};
    function _(m, N) {
      let $ = 0, T = 0, M = m.length, A = N[N.length - 1];
      return N.forEach((D, z) => {
        let R = o(y, D), J = R ? y.node(R).order : M;
        (R || D === A) && (N.slice(T, z + 1).forEach((k) => {
          y.predecessors(k).forEach((I) => {
            let x = y.node(I), P = x.order;
            (P < $ || J < P) && !(x.dummy && y.node(k).dummy) && r(S, I, k);
          });
        }), T = z + 1, $ = J);
      }), N;
    }
    return E.length && E.reduce(_), S;
  }
  function i(y, E) {
    let S = {};
    function _(N, $, T, M, A) {
      let D;
      t.range($, T).forEach((z) => {
        D = N[z], y.node(D).dummy && y.predecessors(D).forEach((R) => {
          let J = y.node(R);
          J.dummy && (J.order < M || J.order > A) && r(S, R, D);
        });
      });
    }
    function m(N, $) {
      let T = -1, M, A = 0;
      return $.forEach((D, z) => {
        if (y.node(D).dummy === "border") {
          let R = y.predecessors(D);
          R.length && (M = y.node(R[0]).order, _($, A, z, T, M), A = z, T = M);
        }
        _($, A, $.length, M, N.length);
      }), $;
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
    let _ = y[E];
    _ || (y[E] = _ = {}), _[S] = !0;
  }
  function s(y, E, S) {
    if (E > S) {
      let _ = E;
      E = S, S = _;
    }
    return !!y[E] && Object.hasOwn(y[E], S);
  }
  function a(y, E, S, _) {
    let m = {}, N = {}, $ = {};
    return E.forEach((T) => {
      T.forEach((M, A) => {
        m[M] = M, N[M] = M, $[M] = A;
      });
    }), E.forEach((T) => {
      let M = -1;
      T.forEach((A) => {
        let D = _(A);
        if (D.length) {
          D = D.sort((R, J) => $[R] - $[J]);
          let z = (D.length - 1) / 2;
          for (let R = Math.floor(z), J = Math.ceil(z); R <= J; ++R) {
            let k = D[R];
            N[A] === A && M < $[k] && !s(S, A, k) && (N[k] = A, N[A] = m[A] = m[k], M = $[k]);
          }
        }
      });
    }), { root: m, align: N };
  }
  function l(y, E, S, _, m) {
    let N = {}, $ = u(y, E, S, m), T = m ? "borderLeft" : "borderRight";
    function M(z, R) {
      let J = $.nodes(), k = J.pop(), I = {};
      for (; k; )
        I[k] ? z(k) : (I[k] = !0, J.push(k), J = J.concat(R(k))), k = J.pop();
    }
    function A(z) {
      N[z] = $.inEdges(z).reduce((R, J) => Math.max(R, N[J.v] + $.edge(J)), 0);
    }
    function D(z) {
      let R = $.outEdges(z).reduce((k, I) => Math.min(k, N[I.w] - $.edge(I)), Number.POSITIVE_INFINITY), J = y.node(z);
      R !== Number.POSITIVE_INFINITY && J.borderType !== T && (N[z] = Math.max(N[z], R));
    }
    return M(A, $.predecessors.bind($)), M(D, $.successors.bind($)), Object.keys(_).forEach((z) => N[z] = N[S[z]]), N;
  }
  function u(y, E, S, _) {
    let m = new e(), N = y.graph(), $ = g(N.nodesep, N.edgesep, _);
    return E.forEach((T) => {
      let M;
      T.forEach((A) => {
        let D = S[A];
        if (m.setNode(D), M) {
          var z = S[M], R = m.edge(z, D);
          m.setEdge(z, D, Math.max($(y, A, M), R || 0));
        }
        M = A;
      });
    }), m;
  }
  function c(y, E) {
    return Object.values(E).reduce((S, _) => {
      let m = Number.NEGATIVE_INFINITY, N = Number.POSITIVE_INFINITY;
      Object.entries(_).forEach(([T, M]) => {
        let A = b(y, T) / 2;
        m = Math.max(M + A, m), N = Math.min(M - A, N);
      });
      const $ = m - N;
      return $ < S[0] && (S = [$, _]), S;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(y, E) {
    let S = Object.values(E), _ = t.applyWithChunking(Math.min, S), m = t.applyWithChunking(Math.max, S);
    ["u", "d"].forEach((N) => {
      ["l", "r"].forEach(($) => {
        let T = N + $, M = y[T];
        if (M === E) return;
        let A = Object.values(M), D = _ - t.applyWithChunking(Math.min, A);
        $ !== "l" && (D = m - t.applyWithChunking(Math.max, A)), D && (y[T] = t.mapValues(M, (z) => z + D));
      });
    });
  }
  function p(y, E) {
    return t.mapValues(y.ul, (S, _) => {
      if (E)
        return y[E.toLowerCase()][_];
      {
        let m = Object.values(y).map((N) => N[_]).sort((N, $) => N - $);
        return (m[1] + m[2]) / 2;
      }
    });
  }
  function h(y) {
    let E = t.buildLayerMatrix(y), S = Object.assign(
      n(y, E),
      i(y, E)
    ), _ = {}, m;
    ["u", "d"].forEach(($) => {
      m = $ === "u" ? E : Object.values(E).reverse(), ["l", "r"].forEach((T) => {
        T === "r" && (m = m.map((z) => Object.values(z).reverse()));
        let M = ($ === "u" ? y.predecessors : y.successors).bind(y), A = a(y, m, S, M), D = l(
          y,
          m,
          A.root,
          A.align,
          T === "r"
        );
        T === "r" && (D = t.mapValues(D, (z) => -z)), _[$ + T] = D;
      });
    });
    let N = c(y, _);
    return d(_, N), p(_, y.graph().align);
  }
  function g(y, E, S) {
    return (_, m, N) => {
      let $ = _.node(m), T = _.node(N), M = 0, A;
      if (M += $.width / 2, Object.hasOwn($, "labelpos"))
        switch ($.labelpos.toLowerCase()) {
          case "l":
            A = -$.width / 2;
            break;
          case "r":
            A = $.width / 2;
            break;
        }
      if (A && (M += S ? A : -A), A = 0, M += ($.dummy ? E : y) / 2, M += (T.dummy ? E : y) / 2, M += T.width / 2, Object.hasOwn(T, "labelpos"))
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
  return Va;
}
var Fa, uf;
function PM() {
  if (uf) return Fa;
  uf = 1;
  let e = it(), t = DM().positionX;
  Fa = n;
  function n(o) {
    o = e.asNonCompoundGraph(o), i(o), Object.entries(t(o)).forEach(([r, s]) => o.node(r).x = s);
  }
  function i(o) {
    let r = e.buildLayerMatrix(o), s = o.graph().ranksep, a = 0;
    r.forEach((l) => {
      const u = l.reduce((c, d) => {
        const p = o.node(d).height;
        return c > p ? c : p;
      }, 0);
      l.forEach((c) => o.node(c).y = a + u / 2), a += u + s;
    });
  }
  return Fa;
}
var za, cf;
function LM() {
  if (cf) return za;
  cf = 1;
  let e = yM(), t = wM(), n = kM(), i = it().normalizeRanks, o = _M(), r = it().removeEmptyRanks, s = $M(), a = EM(), l = xM(), u = RM(), c = PM(), d = it(), p = Mt().Graph;
  za = h;
  function h(Z, ie) {
    let ne = ie && ie.debugTiming ? d.time : d.notime;
    ne("layout", () => {
      let ee = ne("  buildLayoutGraph", () => M(Z));
      ne("  runLayout", () => g(ee, ne, ie)), ne("  updateInputGraph", () => b(Z, ee));
    });
  }
  function g(Z, ie, ne) {
    ie("    makeSpaceForEdgeLabels", () => A(Z)), ie("    removeSelfEdges", () => L(Z)), ie("    acyclic", () => e.run(Z)), ie("    nestingGraph.run", () => s.run(Z)), ie("    rank", () => n(d.asNonCompoundGraph(Z))), ie("    injectEdgeLabelProxies", () => D(Z)), ie("    removeEmptyRanks", () => r(Z)), ie("    nestingGraph.cleanup", () => s.cleanup(Z)), ie("    normalizeRanks", () => i(Z)), ie("    assignRankMinMax", () => z(Z)), ie("    removeEdgeLabelProxies", () => R(Z)), ie("    normalize.run", () => t.run(Z)), ie("    parentDummyChains", () => o(Z)), ie("    addBorderSegments", () => a(Z)), ie("    order", () => u(Z, ne)), ie("    insertSelfEdges", () => U(Z)), ie("    adjustCoordinateSystem", () => l.adjust(Z)), ie("    position", () => c(Z)), ie("    positionSelfEdges", () => te(Z)), ie("    removeBorderNodes", () => P(Z)), ie("    normalize.undo", () => t.undo(Z)), ie("    fixupEdgeLabelCoords", () => I(Z)), ie("    undoCoordinateSystem", () => l.undo(Z)), ie("    translateGraph", () => J(Z)), ie("    assignNodeIntersects", () => k(Z)), ie("    reversePoints", () => x(Z)), ie("    acyclic.undo", () => e.undo(Z));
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
  let y = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], E = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, S = ["acyclicer", "ranker", "rankdir", "align"], _ = ["width", "height", "rank"], m = { width: 0, height: 0 }, N = ["minlen", "weight", "width", "height", "labeloffset"], $ = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, T = ["labelpos"];
  function M(Z) {
    let ie = new p({ multigraph: !0, compound: !0 }), ne = le(Z.graph());
    return ie.setGraph(Object.assign(
      {},
      E,
      Q(ne, y),
      d.pick(ne, S)
    )), Z.nodes().forEach((ee) => {
      let X = le(Z.node(ee));
      const W = Q(X, _);
      Object.keys(m).forEach((ce) => {
        W[ce] === void 0 && (W[ce] = m[ce]);
      }), ie.setNode(ee, W), ie.setParent(ee, Z.parent(ee));
    }), Z.edges().forEach((ee) => {
      let X = le(Z.edge(ee));
      ie.setEdge(ee, Object.assign(
        {},
        $,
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
        let ee = Z.node(ie.v), W = { rank: (Z.node(ie.w).rank - ee.rank) / 2 + ee.rank, e: ie };
        d.addDummyNode(Z, "edge-proxy", W, "_ep");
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
    let ie = Number.POSITIVE_INFINITY, ne = 0, ee = Number.POSITIVE_INFINITY, X = 0, W = Z.graph(), ce = W.marginx || 0, be = W.marginy || 0;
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
    }), W.width = ne - ie + ce, W.height = X - ee + be;
  }
  function k(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie), ee = Z.node(ie.v), X = Z.node(ie.w), W, ce;
      ne.points ? (W = ne.points[0], ce = ne.points[ne.points.length - 1]) : (ne.points = [], W = X, ce = ee), ne.points.unshift(d.intersectRect(ee, W)), ne.points.push(d.intersectRect(X, ce));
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
        let ne = Z.node(ie), ee = Z.node(ne.borderTop), X = Z.node(ne.borderBottom), W = Z.node(ne.borderLeft[ne.borderLeft.length - 1]), ce = Z.node(ne.borderRight[ne.borderRight.length - 1]);
        ne.width = Math.abs(ce.x - W.x), ne.height = Math.abs(X.y - ee.y), ne.x = W.x + ne.width / 2, ne.y = ee.y + ne.height / 2;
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
      ne.forEach((X, W) => {
        var ce = Z.node(X);
        ce.order = W + ee, (ce.selfEdges || []).forEach((be) => {
          d.addDummyNode(Z, "selfedge", {
            width: be.label.width,
            height: be.label.height,
            rank: ce.rank,
            order: W + ++ee,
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
        var ee = Z.node(ne.e.v), X = ee.x + ee.width / 2, W = ee.y, ce = ne.x - X, be = ee.height / 2;
        Z.setEdge(ne.e, ne.label), Z.removeNode(ie), ne.label.points = [
          { x: X + 2 * ce / 3, y: W - be },
          { x: X + 5 * ce / 6, y: W - be },
          { x: X + ce, y: W },
          { x: X + 5 * ce / 6, y: W + be },
          { x: X + 2 * ce / 3, y: W + be }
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
  return za;
}
var Ha, df;
function BM() {
  if (df) return Ha;
  df = 1;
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
      r.setNode(l, { rank: "same" }), s.reduce((u, c) => (r.setEdge(u, c, { style: "invis" }), c));
    }), r;
  }
  return Ha;
}
var Ua, ff;
function VM() {
  return ff || (ff = 1, Ua = "1.1.8"), Ua;
}
var qa, pf;
function FM() {
  return pf || (pf = 1, qa = {
    graphlib: Mt(),
    layout: LM(),
    debug: BM(),
    util: {
      time: it().time,
      notime: it().notime
    },
    version: VM()
  }), qa;
}
var zM = FM();
const hf = /* @__PURE__ */ oM(zM), Wi = 26, vf = 26, HM = 120;
function Av(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function ls(e) {
  if (!fp(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function Ht(e) {
  return ls(e) ? Av(e).filter((t) => t.id !== qt.id) : Gr(e.kind, e.ref).filter((t) => t.id !== qt.id);
}
function UM(e) {
  return (ls(e) ? void 0 : qo(e.kind, e.ref).continuation) || Ht(e)[0]?.id || void 0;
}
function _u(e) {
  return ls(e) ? Av(e).some((t) => t.id === qt.id) : Gr(e.kind, e.ref).some((t) => t.id === qt.id);
}
function Yt(e) {
  const t = Ht(e);
  return Hh(t, _u(e));
}
function Rv(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function $l(e, t, n, i) {
  const o = e.positions[t];
  return Rv(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function sn(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Rv(e.positions[r])) ? Pv(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, s) => {
    o[r.id] = $l(e, r.id, s, i);
  }), o;
}
function qM(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function WM(e, t, n) {
  let i = 1 / 0, o = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    i = Math.min(i, l.x), o = Math.min(o, l.y);
    const u = Yt(e.nodes[a]);
    r = Math.max(r, l.x + u.width), s = Math.max(s, l.y + u.height);
  }
  return Number.isFinite(i) || (i = 0, o = 0, r = ri, s = wi), {
    x: i - Wi,
    y: o - Wi - vf,
    width: r - i + Wi * 2,
    height: s - o + Wi * 2 + vf
  };
}
function us(e, t, n) {
  const i = n || qM(e), o = {}, r = [], s = Object.values(e.nodes).filter((a) => Uo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], u = /* @__PURE__ */ new Set(), c = (i[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; c.length; ) {
      const d = c.pop();
      if (!(d === a || u.has(d) || !e.nodes[d]) && (u.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const p of i[d] || []) c.push(p.target_id);
      }
    }
    l.length && r.push({ id: a, kind: e.nodes[a].kind, members: l, box: WM(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function jM(e, t, n, i, o, r = HM) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, u = -1 / 0;
  const c = i[t], d = (h, g, b) => {
    const y = Yt(e.nodes[h]);
    s = Math.min(s, g), a = Math.min(a, b), l = Math.max(l, g + y.width), u = Math.max(u, b + y.height);
  };
  c && d(t, c.x, c.y);
  for (const h of n) {
    if (h === o) continue;
    const g = i[h];
    g && d(h, g.x, g.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = ri, u = wi);
  const p = o && e.nodes[o] ? Yt(e.nodes[o]) : null;
  return {
    x: s - r,
    y: a - r,
    width: Math.max(l - s + r * 2, p?.width || 0),
    height: Math.max(u - a + r * 2, p?.height || 0)
  };
}
function GM(e, t, n, i = { width: ri, height: wi }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function Dv(e, t, n, i) {
  const { containers: o } = us(e, n, i);
  let r = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!r || a.width * a.height < r.box.width * r.box.height) && (r = s);
  }
  return r?.id ?? null;
}
function YM(e, t) {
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
      for (const u of n.get(l) || []) i.has(u) || (i.add(u), a.push(u));
    }
    o.push(s);
  }
  return o;
}
function Pv(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = YM(e, i).map((h) => {
    const g = new Set(h), b = new hf.graphlib.Graph();
    b.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), b.setDefaultEdgeLabel(() => ({}));
    for (const $ of h) b.setNode($, Yt(e.nodes[$]));
    const y = /* @__PURE__ */ new Set();
    for (const $ of Object.values(e.edges)) {
      if (!g.has($.source_id) || !g.has($.target_id)) continue;
      const T = `${$.source_id}->${$.target_id}`;
      y.has(T) || (y.add(T), b.setEdge($.source_id, $.target_id));
    }
    hf.layout(b);
    let E = 1 / 0, S = 1 / 0, _ = -1 / 0, m = -1 / 0;
    const N = {};
    for (const $ of h) {
      const T = b.node($);
      if (!T) continue;
      const M = T.x - T.width / 2, A = T.y - T.height / 2;
      N[$] = { x: M, y: A }, E = Math.min(E, M), S = Math.min(S, A), _ = Math.max(_, M + T.width), m = Math.max(m, A + T.height);
    }
    for (const $ of Object.values(N))
      $.x -= E, $.y -= S;
    return { ids: h, local: N, width: _ - E, height: m - S };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Mr, (n?.width || 1200) / s - 80), l = Math.max(wi, (n?.height || 800) / s - 80), u = a <= Mr + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
  let c = 40, d = 40, p = 0;
  for (const h of r)
    if (t === "TB") {
      c > 40 && c + h.width > 40 + a && (c = 40, d += p + u, p = 0);
      for (const g of h.ids) o[g] = { x: Math.round(c + h.local[g].x), y: Math.round(d + h.local[g].y) };
      c += h.width + u, p = Math.max(p, h.height);
    } else {
      d > 40 && d + h.height > 40 + l && (d = 40, c += p + u, p = 0);
      for (const g of h.ids) o[g] = { x: Math.round(c + h.local[g].x), y: Math.round(d + h.local[g].y) };
      d += h.height + u, p = Math.max(p, h.width);
    }
  return o;
}
const XM = 248, KM = 128, ZM = 420, JM = 280;
function QM(e) {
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
function eT(e, t) {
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
function Lv(e, t, n = "TB", i, o = !1, r = {}) {
  const s = [], a = Object.values(e.nodes), l = sn(e, n), u = {};
  for (const $ of Object.values(e.edges)) (u[$.source_id] ||= []).push($);
  const c = Object.values(e.notes);
  c.forEach(($, T) => {
    if ($.kind !== "frame") return;
    const M = $l(e, $.id, T, {}), A = M.width || $.width || ZM, D = M.height || $.height || JM;
    s.push({
      id: $.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${$.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: $.text, kind: "frame", width: A, height: D, color: $.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${D}px` }
    });
  });
  const { containers: d } = us(e, l, u);
  for (const $ of d) {
    const T = e.nodes[$.id];
    s.push({
      id: `__box_${$.id}`,
      type: "wfContainer",
      position: { x: $.box.x, y: $.box.y },
      class: "wf-container-node",
      data: {
        kind: $.kind,
        label: tt(T.title, T.ref),
        icon: qo($.kind).icon
      },
      zIndex: 0,
      selectable: !1,
      draggable: !1,
      focusable: !1,
      style: {
        width: `${$.box.width}px`,
        height: `${$.box.height}px`,
        pointerEvents: "none"
      }
    });
  }
  c.forEach(($, T) => {
    if ($.kind === "frame") return;
    const M = $l(e, $.id, T, {}), A = M.width || $.width || XM, D = M.height || $.height || KM;
    s.push({
      id: $.id,
      type: "wfNote",
      ariaLabel: `Note: ${$.text || "Empty note"}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      data: { text: $.text, kind: "note", width: A, height: D, color: $.color },
      zIndex: 0,
      style: { width: `${A}px`, height: `${D}px` }
    });
  });
  let p = 0;
  for (const $ of a) {
    if ($.kind === "error") continue;
    const T = l[$.id];
    if (!T) continue;
    const M = Yt($);
    p = Math.max(p, T.x + M.width);
  }
  const h = {};
  a.forEach(($) => {
    const T = qo($.kind, $.ref), M = l[$.id], A = hi($.kind) ? $.kind : void 0, D = !!A || $.pinned === !0 || !!$.boundary, z = ls($), R = Ht($), J = _u($), k = u[$.id] || [], I = k.map((le) => le.source_port || ""), x = J && k.some((le) => Lt(le.source_port)), P = tt($.title, $.ref), L = t?.node[$.id] || "idle", U = t?.durationMs?.[$.id], te = U != null ? Ul(U) : void 0, Q = i2($, z);
    h[$.id] = tT(R, A, J, n), s.push({
      id: $.id,
      type: "wfNode",
      ariaLabel: `${T.label} step: ${P}${L === "idle" ? "" : `, status ${L}`}`,
      focusable: !0,
      position: { x: M.x, y: M.y },
      zIndex: 1,
      data: {
        id: $.id,
        kind: $.kind,
        kindLabel: T.label,
        title: P,
        ref: $.ref_label || $.ref || "",
        icon: $.icon || T.icon,
        hueVar: T.hueVar,
        runStatus: L,
        runDurationLabel: te,
        outPorts: R,
        failedPort: J,
        failedWired: x,
        wiredPorts: I,
        pinned: D,
        pinnedOutput: r.pinnedOutputIds?.has($.id) === !0,
        boundaryRole: A,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        answerRoute: L === "awaiting" ? t?.answerRoute?.[$.id] : void 0,
        sub: z ? Q : void 0,
        summary: Q,
        issue: i?.get($.id)
      }
    });
  });
  const g = new Set(a.map(($) => $.id)), b = Object.values(e.edges).filter(
    ($) => g.has($.source_id) && g.has($.target_id)
  ), y = /* @__PURE__ */ new Map();
  for (const $ of b) {
    const T = y.get($.target_id) || [];
    T.push($), y.set($.target_id, T);
  }
  let E = 0;
  const S = /* @__PURE__ */ new Map();
  for (const $ of b) {
    if (n !== "TB") continue;
    const T = l[$.source_id], M = l[$.target_id], A = e.nodes[$.target_id];
    if (!T || !M || !A || A.kind === "error") continue;
    if (Or($.source_port, A.kind) === "false" && A.kind === "finish" && M.y - T.y > 150 && Math.abs(T.x - M.x) < 160) {
      const z = E++;
      S.set($.id, {
        laneX: p + 26 + z * 24,
        landOffset: 18 + z * 8
      });
    }
  }
  const _ = /* @__PURE__ */ new Map();
  for (const [$, T] of y) {
    const M = e.nodes[$];
    if (n !== "TB" || !M || M.kind !== "finish" || T.length < 2) continue;
    const A = [...T].sort((R, J) => {
      const k = S.has(R.id) ? 1 : 0, I = S.has(J.id) ? 1 : 0;
      return k !== I ? k - I : (l[R.source_id]?.y || 0) - (l[J.source_id]?.y || 0);
    }), D = Math.min(34, Math.floor(140 / Math.max(1, A.length - 1))), z = -Math.round((A.length - 1) * D / 2);
    A.forEach((R, J) => {
      _.set(R.id, z + J * D);
    });
  }
  const m = p + 28 + E * 24, N = [];
  for (const $ of b) {
    const T = e.nodes[$.source_id], M = e.nodes[$.target_id], A = Fl(e, $), D = Yr(M), z = zl(M, D), R = !$.transform && tM(A, D) === "needs-mapping", J = nM($, D, A), k = tt(T.title, T.ref), I = tt(M.title, M.ref), x = Lt($.source_port) ? "Failed" : Ht(T).find((ce) => ce.id === ($.source_port || ""))?.label, P = `Connection from ${k}${x ? `, ${x} output` : ""} to ${I}`, L = Or($.source_port, M.kind), U = S.get($.id), te = `${$.source_id}:${$.source_port || ""}`, Q = r.focusPortKey || null, le = r.focusNodeId || (Q ? Q.split(":")[0] : null), Z = !!Q && Q === te, ie = !!le && ($.source_id === le || $.target_id === le), ne = t?.edge[$.id], X = !!t && ne !== "done" && ne !== "active" || !!Q && !Z || !Q && !!le && !ie, W = Z || !Q && ie;
    N.push(nT(
      $,
      t,
      !o && R,
      o ? [] : J.unmappedRequired,
      n,
      {
        sources: h[$.source_id]?.sources,
        targets: h[$.target_id]?.targets
      },
      !o && z,
      P,
      {
        tone: L,
        targetKind: M.kind,
        busX: L === "err" ? m : void 0,
        bypassLaneX: U?.laneX,
        bypassLandOffset: U?.landOffset,
        targetOffset: _.get($.id),
        runPill: eT($, t),
        dimmed: X,
        highlighted: W
      }
    ));
  }
  return { flowNodes: s, flowEdges: N };
}
function tT(e, t, n = !1, i = "TB") {
  const o = t === "start" ? [] : i === "LR" || t === "error" ? ["in-left"] : ["in-top"], r = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? r ? e.map((l) => l.id) : [i === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(qt.id), { sources: a, targets: o };
}
function gf(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function nT(e, t, n = !1, i = [], o = "TB", r, s = !1, a, l = {}) {
  const u = t?.edge[e.id] === "active", c = t?.edge[e.id] === "done", d = l.tone || Or(e.source_port, l.targetKind), p = ["wf-edge", `wf-edge--tone-${d}`];
  u ? p.push("wf-edge--active") : c ? p.push("wf-edge--done") : n && p.push("wf-edge--needs-map"), i.length && p.push("wf-edge--unmapped-required"), s && p.push("wf-edge--contract-unavailable"), l.dimmed && p.push("wf-edge--dim"), l.highlighted && p.push("wf-edge--highlight");
  const h = o === "LR" || l.targetKind === "error" ? "in-left" : "in-top", g = {
    id: e.id,
    source: e.source_id,
    target: e.target_id,
    type: "mapping-completeness",
    ariaLabel: a,
    focusable: !0,
    animated: u,
    data: {
      active: u,
      done: c,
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
    style: { strokeWidth: l.highlighted ? 2.6 : u ? 2.4 : 1.9 },
    markerEnd: {
      type: Sr.ArrowClosed,
      width: 14,
      height: 12,
      color: QM(d)
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return g.sourceHandle = gf(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), g.targetHandle = gf(
    e.target_port,
    r?.targets,
    h
  ), g;
}
function Lr(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function oT(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function iT(e, t) {
  return pv(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function mf(e, t) {
  const n = Lr(e.key), i = e.type || "any";
  return t.filter((o) => Lr(o.name) === n && mu(o.type, i));
}
function rT(e, t) {
  const n = Lr(e.key);
  return t.some((o) => Lr(o.name) === n) ? "type" : "none";
}
function sT(e, t) {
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
    why: oT({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function aT(e, t, n = "output") {
  const i = bi(t);
  if (!i.length || !go(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = iT(e, n), r = [], s = [];
  for (const l of i) {
    const u = mf(l, o);
    if (u.length === 1) {
      s.push(sT(l, u[0]));
      continue;
    }
    if (l.required) {
      const c = u.length > 1 ? "multiple" : rT(l, o);
      r.push({
        key: l.key,
        title: l.title || l.key,
        reason: c,
        candidates: (u.length > 1 ? u : mf(l, o)).map((d) => d.expr)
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
function lT(e, t) {
  const n = e.nodes[t];
  return n ? Gr(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function uT(e, t, n, i = gt) {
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
    return !n.available || !r || !lT(e, r.id) ? null : {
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
    ], u = e.positions[o.source_id], c = e.positions[o.target_id];
    return u && c && l.push(_t(
      r,
      (u.x + c.x) / 2,
      (u.y + c.y) / 2
    )), {
      commands: l,
      select: { kind: "node", id: r },
      refit: !0
    };
  }
  return { commands: [], select: null, refit: !1 };
}
function cT(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = sn(e, n), { parentOf: s } = us(e, r), a = t.sourceHandle === "body" ? i : s[i];
  if (!a || s[o] === a || Dv(e, r[o], r) === a) return null;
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
  if (!Sv(a, Object.values(e.edges))) return null;
  const l = gt(), u = [Yo({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: s
  })], c = cT(e, t, n);
  c && u.push(_t(t.target, c.x, c.y));
  const d = e.nodes[t.source], p = e.nodes[t.target], h = Fl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let g = Yr(p);
  const b = qw(h, p);
  b && p && (u.push(Tp(p.id, { config: { ...p.config || {}, output_schema: b } })), g = b);
  const y = aT(h, g, "output"), E = d ? Gr(d.kind, d.ref) : [], S = !!d && E.some((m) => m.id === "failed");
  let _ = b ? "adopt-finish" : zl(p, g) ? "contract-unavailable" : "plain";
  return !b && _ !== "contract-unavailable" && y.status === "auto" ? (u.push(yr(l, { transform: y.transform })), _ = "auto") : !b && _ !== "contract-unavailable" && y.status === "ambiguous" && (_ = "ambiguous"), { edgeId: l, cmds: u, action: _, result: y, sourceId: t.source, targetId: t.target, sourceSchema: h, targetSchema: g, sourceFailureAvailable: S };
}
function dT(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const s = { ...e }, a = [...i, Xo(t)];
  Ar(s, a);
  const l = s.nodes[n];
  if (!l || hi(l.kind)) return null;
  const u = Br(s, {
    source: r.source_id,
    sourceHandle: r.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!u) return null;
  Ar(s, u.cmds);
  const c = Br(s, {
    source: n,
    sourceHandle: UM(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return c ? [...a, ...u.cmds, ...c.cmds] : null;
}
function fT(e, t, n, i) {
  const o = e.edges[t];
  if (!o) return null;
  const r = e.nodes[n.source], s = e.nodes[n.target], a = Dr(n.sourceHandle) && r?.kind === "start" ? "out" : $n(n.sourceHandle), l = Dr(n.targetHandle) && (s?.kind === "finish" || s?.kind === "error") ? "in" : $n(n.targetHandle);
  if (n.source === o.source_id && n.target === o.target_id && (a || void 0) === (o.source_port || void 0) && (l || void 0) === (o.target_port || void 0))
    return null;
  const u = { ...e.edges };
  delete u[t];
  const c = { ...e, edges: u }, d = Br(c, n, i);
  return d ? {
    ...d,
    cmds: [Xo(t), ...d.cmds]
  } : null;
}
function pT(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, s = G(null), a = G(""), l = G(null), u = G(null), c = Pl(/* @__PURE__ */ new Map()), d = G(0);
  function p() {
    d.value++;
  }
  function h() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function g(k) {
    if (!Sv(k, Object.values(t.doc.edges)))
      return s.value = "error", a.value = k.source && k.source === k.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const I = t.doc.nodes[k.target || ""], x = Fl(t.doc, { source_id: k.source || "", source_port: k.sourceHandle || void 0 }), P = Yr(I);
    if (zl(I, P))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const L = bu(x, P);
    return L.status === "error" ? (s.value = "warn", a.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (s.value = L.status, a.value = "", L.status);
  }
  function b(k) {
    return "id" in k ? !0 : r.value ? !1 : g(k) !== "error";
  }
  function y() {
    s.value = null, a.value = "", l.value = null;
  }
  function E(k) {
    c.clear(), u.value = null, n(k.cmds), k.action === "auto" ? (c.set(k.edgeId, { id: k.edgeId, sourceId: k.sourceId, targetId: k.targetId, result: k.result }), u.value = null, p()) : k.action === "ambiguous" ? (u.value = {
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
    if (y(), r.value) return;
    const I = Br(t.doc, k, o.value);
    I && E(I);
  }
  function _(k) {
    if (y(), r.value || !k?.edge?.id || !k?.connection) return;
    const I = fT(t.doc, String(k.edge.id), k.connection, o.value);
    I && E(I);
  }
  function m() {
    u.value = null, p();
  }
  function N() {
    const k = !!u.value || c.size > 0;
    u.value = null, c.clear(), k && p();
  }
  function $(k) {
    const I = u.value;
    if (!I) return;
    const x = uT(t.doc, I, k);
    x && (x.commands.length && n(x.commands, x.refit), x.select && i(x.select.kind, x.select.id), u.value = null, p());
  }
  function T() {
    const k = u.value;
    k && (i("edge", k.id), u.value = null, p());
  }
  function M(k) {
    c.delete(k) && p();
  }
  function A(k) {
    i("edge", k), c.delete(k) && p();
  }
  function D(k) {
    for (const I of [...c.keys()])
      k.has(I) || c.delete(I);
    u.value && !k.has(u.value.id) && (u.value = null);
  }
  function z(k) {
    for (const I of k) {
      const x = String(I.id), P = u.value?.id === x ? "wf-edge--pending" : c.has(x) ? "wf-edge--auto" : "";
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
    connectLineStyle: h,
    isValidConnection: b,
    resetConnectHint: y,
    onConnect: S,
    onEdgeUpdate: _,
    onConnectEnd: R,
    onCanvasMouseMove: J,
    // intent-edge
    pendingEdge: u,
    autoMapped: c,
    intentRev: d,
    dismissPending: m,
    clearIntentOverlays: N,
    acceptPending: $,
    openPendingMapper: T,
    dismissAutoMapped: M,
    openAutoMapped: A,
    pruneIntent: D,
    decorateEdges: z
  };
}
const $u = 28, Bv = 8;
function hT(e, t = $u, n = Bv) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const Vv = 64;
function vT(e, t, n = Vv) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function gT(e, t, n = $u, i = Vv, o = 40) {
  let r = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => vT(r, a, i)); )
    r = { x: r.x + n, y: r.y + n }, s++;
  return r;
}
function mT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function yT(e, t, n, i = $u, o = 20, r = 24) {
  const s = (a) => !n.some((l) => mT({ ...a, ...t }, l, o));
  if (s(e)) return { ...e };
  for (let a = 1; a <= r; a++) {
    const l = a * i, c = [
      { x: e.x + l, y: e.y },
      { x: e.x, y: e.y + l },
      { x: e.x - l, y: e.y },
      { x: e.x, y: e.y - l },
      { x: e.x + l, y: e.y + l },
      { x: e.x - l, y: e.y + l },
      { x: e.x + l, y: e.y - l },
      { x: e.x - l, y: e.y - l }
    ].find(s);
    if (c) return c;
  }
  return { x: e.x + r * i, y: e.y + r * i };
}
function wT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function bT(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: s, screenToFlowCoordinate: a } = e, l = G(null);
  function u() {
    try {
      const m = s(), N = l.value?.getBoundingClientRect(), $ = N ? N.width / 2 : 400, T = N ? N.height / 2 : 260;
      return { x: Math.round(($ - m.x) / m.zoom), y: Math.round((T - m.y) / m.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const c = G(0);
  function d() {
    return Object.values(sn(t.doc, n.value));
  }
  function p(m = sn(t.doc, n.value)) {
    return Object.entries(m).flatMap(([N, $]) => {
      const T = t.doc.nodes[N];
      if (!T) return [];
      const M = Yt(T);
      return [{ x: $.x, y: $.y, width: M.width, height: M.height }];
    });
  }
  function h() {
    const m = u(), { dx: N, dy: $ } = hT(c.value);
    return c.value = (c.value + 1) % Bv, gT({ x: m.x + N, y: m.y + $ }, d());
  }
  function g(m, N, $ = {}) {
    const T = N ? (c.value = 0, N) : h(), M = gt(), A = [
      Go({
        id: M,
        kind: m.kind,
        title: m.title,
        ref: m.ref
      }),
      _t(M, T.x, T.y)
    ], z = ($.edge ? dT(t.doc, $.edge, M, A, n.value) : null) ?? ($.bodyParent ? [...A, Yo({ id: gt(), source_id: $.bodyParent, target_id: M, source_port: "body" })] : A);
    return i(z), o("node", M), M;
  }
  function b(m) {
    const N = m ? (c.value = 0, m) : h(), $ = gt();
    i([el({ id: $, text: "" }), _t($, N.x, N.y)]), o("note", $);
  }
  function y(m) {
    const N = m ? (c.value = 0, m) : h(), $ = gt();
    i([
      el({ id: $, text: "Frame", kind: "frame", color: "slate" }),
      _t($, N.x, N.y, 420, 280)
    ]), o("note", $);
  }
  an(sv, (m, N, $, T, M) => {
    t.recordLayoutEcho(m, N, $), i([_t(m, N, $, T, M)]);
  });
  function S(m) {
    m.preventDefault();
    const N = m.dataTransfer?.getData("application/wf-item");
    if (!N) return;
    let $ = { x: 200, y: 160 };
    try {
      $ = a({ x: m.clientX, y: m.clientY });
    } catch {
    }
    if (N === "note:new") {
      b($);
      return;
    }
    if (N === "frame:new") {
      y($);
      return;
    }
    const T = r.value.find((R) => R.paletteId === N);
    if (!T) return;
    const M = sn(t.doc, n.value), A = Dv(t.doc, $, M), D = Yt({ kind: T.kind, title: T.title }), z = A ? $ : yT($, D, p(M));
    g(T, z, { edge: wT(m.target) ?? void 0, bodyParent: A || void 0 });
  }
  function _(m) {
    m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: g, placeNote: b, placeFrame: y, onDrop: S, onDragOver: _ };
}
const kT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Fv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && kT.has(n.toUpperCase());
}
function _T(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Fv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && !e.shiftKey && (e.key === "c" || e.key === "C") ? "copy" : t && !e.shiftKey && (e.key === "v" || e.key === "V") ? "paste" : t && !e.shiftKey && (e.key === "d" || e.key === "D") ? "duplicate" : t && !e.shiftKey && (e.key === "a" || e.key === "A") ? "select-all" : t && e.key === "Enter" ? "run" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
const $T = [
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
function ET(e, t) {
  if (!e || typeof e != "object") return !1;
  let n = "nodeType" in e && e.nodeType === 3 ? e.parentElement : e;
  for (; n; ) {
    if (n === t) return !1;
    if (n.isContentEditable || typeof n.matches == "function" && n.matches($T)) return !0;
    if (n.parentElement)
      n = n.parentElement;
    else {
      const i = typeof n.getRootNode == "function" ? n.getRootNode() : null;
      n = i && "host" in i ? i.host : null;
    }
  }
  return !1;
}
function xT(e) {
  const {
    deleteSelection: t,
    runHistory: n,
    paletteOpen: i,
    hasSelection: o,
    clearSelection: r,
    dismissOpenMenu: s,
    leaveInspectorLevel: a,
    fit: l,
    zoomSelection: u,
    copySelection: c,
    pasteSelection: d,
    duplicateSelection: p,
    selectAll: h,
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
  function _() {
    ze(() => {
      b.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function m(T) {
    if (S(T)) return;
    const M = (typeof T.composedPath == "function" ? T.composedPath()[0] : void 0) ?? T.target;
    if (Fv(M)) {
      T.key === "Escape" && (M.blur?.(), E(T));
      return;
    }
    if ((T.key === " " || T.code === "Space") && !T.ctrlKey && !T.metaKey && !T.altKey && !ET(M, b.value)) {
      y.value = !0, E(T);
      return;
    }
    const A = _T({ key: T.key, ctrlKey: T.ctrlKey, metaKey: T.metaKey, shiftKey: T.shiftKey, target: M });
    A === "delete" ? (E(T), t()) : A === "undo" ? (E(T), n("undo")) : A === "redo" ? (E(T), n("redo")) : A === "palette" ? (E(T), i.value = !0, _()) : A === "copy" ? c && (E(T), c()) : A === "paste" ? d && (E(T), d()) : A === "duplicate" ? p && (E(T), p()) : A === "select-all" ? h && (E(T), h()) : A === "run" ? g && (E(T), g()) : A === "fit" ? l && (E(T), l()) : A === "zoom-selection" ? u && o.value && (E(T), u()) : A === "escape" && (s?.() ? E(T) : o.value ? (E(T), r(), b.value?.focus({ preventScroll: !0 })) : a?.() && E(T));
  }
  function N(T) {
    (T.key === " " || T.code === "Space") && (y.value = !1);
  }
  function $() {
    y.value = !1;
  }
  return je(() => {
    window.addEventListener("keyup", N), window.addEventListener("blur", $);
  }), rt(() => {
    window.removeEventListener("keyup", N), window.removeEventListener("blur", $);
  }), { rootEl: b, spacePanning: y, onKeyDown: m, onKeyUp: N, focusPaletteSearch: _ };
}
function ST(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: u, panelOpen: c, historyOpen: d } = e, p = G(null);
  let h = !1, g = !1, b = { id: "", viewed: !1 }, y = "";
  const E = G(!1);
  let S = null;
  function _(B) {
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
    _(""), b = { id: "", viewed: !1 }, E.value = !1, r.value = null, s.value = [], o.value = mp(), l(), a();
  }
  async function N() {
    const B = b;
    if (B.id) {
      if (h) {
        g = !0;
        return;
      }
      h = !0;
      try {
        const { run: F, nodes: O, errorRouted: H } = await fc(n, B.id);
        if (b !== B) return;
        p.value = F, B.viewed && (r.value = F, s.value = O), o.value = lc(t.doc, O, F.status, H), a(), _(uc(F.status) && F.dataflow_id || ""), !B.viewed && !uc(F.status) && F.status !== "completed" && (u.value = F.error || `Run ${F.status}.`);
      } catch (F) {
        if (b !== B) return;
        if (gp(F)) {
          p.value?.run_id === B.id && (p.value = null), m(), E.value = !0;
          return;
        }
        B.viewed && !r.value && m(), u.value = We(F, "Couldn’t load this run.");
      } finally {
        h = !1, g && (g = !1, N());
      }
    }
  }
  const $ = [];
  try {
    for (const B of [
      Qn(`kickside.thread.${n}`, (F) => {
        Qw(F, n) && N();
      }),
      Qn("@visibility", (F) => {
        F === !0 && N();
      }),
      Qn("@reconnect", () => {
        N();
      })
    ]) typeof B == "function" && $.push(B);
  } catch {
  }
  const T = G(!1), M = G([]), A = G(!1), D = G("");
  async function z() {
    A.value = !0, D.value = "";
    try {
      const B = await Ja(n, 20);
      M.value = B, B.length && !p.value && (p.value = B[0]);
    } catch (B) {
      D.value = We(B, "Couldn’t load runs.");
    } finally {
      A.value = !1;
    }
  }
  async function R() {
    if (!p.value)
      try {
        const B = await Ja(n, 1);
        B.length && !p.value && (p.value = B[0]);
      } catch {
      }
  }
  function J() {
    T.value = !T.value, T.value && (x.value = !1, d.value = !1, z());
  }
  function k(B, F = null) {
    return T.value = !1, m(), b = { id: B, viewed: !0 }, r.value = F, c.value = !0, N();
  }
  function I(B) {
    return k(B.run_id, B);
  }
  const x = G(!1), P = G(!1), L = G({}), U = G(0), te = G(""), Q = G(!0), le = q(() => {
    i.value;
    const B = eb(t.doc);
    return B && t.doc.nodes[B] || null;
  }), Z = q(() => {
    const B = le.value;
    return B ? (B.config || {}).input_schema ?? B.input_schema : void 0;
  });
  function ie(B) {
    if (!B || typeof B != "object") return !1;
    const F = B.properties;
    return !!F && typeof F == "object" && Object.keys(F).length > 0;
  }
  const ne = q(() => ie(Z.value)), ee = q(() => !P.value && Q.value);
  function X(B) {
    b.viewed && m(), T.value = !1, d.value = !1, u.value = "", E.value = !1, te.value = "", L.value = B, Q.value = !0, U.value++, x.value = !0;
  }
  function W() {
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
      const H = await fc(n, B.run_id);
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
      await e.requireSavedEdits();
      const O = await ab(n, B);
      if (b !== F) return;
      b = { id: O, viewed: !1 }, o.value = lc(t.doc, [], "running"), x.value = !1, a(), await N();
    } catch (O) {
      te.value = We(O, "Couldn’t start the run.");
    } finally {
      P.value = !1;
    }
  }
  return rt(() => {
    b = { id: "", viewed: !1 }, _("");
    for (const B of $) B();
  }), {
    latestRun: p,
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
    loadRuns: z,
    seedLatestRun: R,
    toggleRuns: J,
    viewRun: I,
    openRun: k,
    openSim: W,
    closeSim: ce,
    rerunSameInput: be,
    onSimInput: Ae,
    onSimValid: we,
    runSimulate: xe
  };
}
function yf(e, t, n = /* @__PURE__ */ new Set()) {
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
function CT(e, t, n, i, o, r = 10) {
  const s = t.x + n.width / 2, a = t.y + n.height / 2;
  let l = null, u = null;
  for (let c = 0; c < o.length; c++) {
    const d = o[c];
    if (d.id !== e && (l === null && Math.abs(s - d.cx) <= r && (l = d.cx * i.zoom + i.x), u === null && Math.abs(a - d.cy) <= r && (u = d.cy * i.zoom + i.y), l !== null && u !== null))
      break;
  }
  return { x: l, y: u };
}
const NT = 48;
function IT(e) {
  return e ? hi(e.kind) || e.pinned === !0 || !!e.boundary : !0;
}
function zo(e) {
  return e === void 0 ? e : JSON.parse(JSON.stringify(e));
}
function zv(e, t, n, i) {
  const o = [...new Set(n)].filter((p) => !IT(e.nodes[p])), r = [...new Set(i)].filter((p) => !!e.notes[p]);
  if (!o.length && !r.length) return null;
  const s = new Set(o), a = sn(e, t), l = {}, u = o.map((p) => {
    const h = e.nodes[p], g = a[p] || e.positions[p] || { x: 120, y: 120 };
    return l[p] = { x: Math.round(g.x), y: Math.round(g.y) }, zo(h);
  }), c = r.map((p) => {
    const h = e.notes[p], g = e.positions[p];
    return l[p] = {
      x: Math.round(g?.x ?? 120),
      y: Math.round(g?.y ?? 120),
      width: g?.width ?? h.width,
      height: g?.height ?? h.height
    }, zo(h);
  }), d = Object.values(e.edges).filter((p) => s.has(p.source_id) && s.has(p.target_id)).map((p) => zo(p));
  return { nodes: u, edges: d, notes: c, positions: l };
}
function Hv(e, t = 1) {
  const n = Math.max(1, t) * NT, i = /* @__PURE__ */ new Map(), o = [], r = [], s = [];
  for (const a of e.nodes) {
    const l = gt();
    i.set(a.id, l), r.push(l);
    const u = {
      id: l,
      kind: a.kind,
      title: a.title,
      ref: a.ref,
      config: a.config ? zo(a.config) : void 0
    };
    for (const d of Xr)
      a[d] !== void 0 && (u[d] = zo(a[d]));
    o.push(Go(u));
    const c = e.positions[a.id] || { x: 120, y: 120 };
    o.push(_t(l, c.x + n, c.y + n));
  }
  for (const a of e.notes) {
    const l = gt();
    s.push(l);
    const u = e.positions[a.id] || { x: 120, y: 120 };
    o.push(el({
      id: l,
      text: a.text,
      kind: a.kind,
      width: u.width,
      height: u.height,
      color: a.color
    })), o.push(_t(l, u.x + n, u.y + n, u.width, u.height));
  }
  for (const a of e.edges) {
    const l = i.get(a.source_id), u = i.get(a.target_id);
    !l || !u || o.push(Yo({
      id: gt(),
      source_id: l,
      target_id: u,
      source_port: a.source_port,
      target_port: a.target_port,
      transform: a.transform
    }));
  }
  return { commands: o, newNodeIds: r, newNoteIds: s };
}
function MT(e, t, n, i) {
  const o = zv(e, t, n, i);
  return o ? Hv(o, 1) : null;
}
async function wf(e, t, n, i) {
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
function TT(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: i, hasSelection: o, viewingRun: r, clearSelection: s, reframe: a } = e, l = G(!1), u = G(!1), c = q(() => n.value && (o.value || !!r.value));
  let d = null, p = 0, h = !1;
  function g() {
    const m = ++p;
    ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      m === p && a();
    })));
  }
  function b() {
    const m = !i.value;
    m && l.value && c.value && (n.value = !1), i.value = m;
  }
  function y() {
    l.value && (i.value = !1), n.value = !0;
  }
  function E() {
    n.value = !1;
  }
  function S() {
    return c.value ? (r.value && o.value ? s() : E(), !0) : !1;
  }
  async function _() {
    return !l.value || !i.value ? !1 : (h = !0, i.value = !1, await ze(), await new Promise((m) => requestAnimationFrame(() => requestAnimationFrame(() => m()))), h = !1, !0);
  }
  return Ne([l, c], ([m, N], $) => {
    m && N && i.value && (i.value = !1), $ && $[1] !== N && g();
  }), Ne(i, (m, N) => {
    m && l.value && c.value && (n.value = !1), m !== N && !h && g();
  }), je(() => {
    const m = t.value;
    if (!m || typeof ResizeObserver > "u") return;
    let N = !1;
    const $ = (T) => {
      T <= 0 || (l.value = T <= 1180, u.value = T <= 640, N || (N = !0, u.value && i.value && (i.value = !1)));
    };
    $(m.getBoundingClientRect().width), d = new ResizeObserver((T) => $(T[0]?.contentRect.width || 0)), d.observe(m);
  }), rt(() => {
    d?.disconnect(), d = null;
  }), { compact: l, narrow: u, inspectorVisible: c, togglePalette: b, openInspector: y, closeInspector: E, leaveInspectorLevel: S, prepareCanvasAction: _ };
}
const Uv = 0.7;
function qv(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: Uv / i, maxZoom: 1 / i, duration: e };
}
function OT(e) {
  const t = G(null), n = G(null), i = G(null), o = q(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = q(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), s = q(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), a = q(() => !!(o.value || r.value || s.value));
  function l($, T) {
    t.value = $ === "node" ? T : null, n.value = $ === "edge" ? T : null, i.value = $ === "note" ? T : null, e.openInspector();
  }
  function u() {
    t.value = null, n.value = null, i.value = null;
  }
  function c($) {
    if ($.node.type === "wfContainer") return;
    const T = $.node.type === "wfNote" || $.node.type === "wfFrame";
    if (e.readOnly()) {
      T || l("node", $.node.id);
      return;
    }
    l(T ? "note" : "node", $.node.id);
  }
  function d($) {
    e.readOnly() || l("edge", $.edge.id);
  }
  function p($) {
    o.value && e.apply([Tp(o.value.id, $)]);
  }
  function h($) {
    r.value && e.apply([yr(r.value.id, $)]);
  }
  function g($) {
    s.value && e.apply([Hb(s.value.id, $)]);
  }
  function b($) {
    return $ ? $.kind === "start" || $.kind === "finish" || $.kind === "error" || $.pinned === !0 || !!$.boundary : !1;
  }
  function y($) {
    const T = e.doc().nodes[$];
    if (T) {
      if (b(T)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(T, () => {
        e.readOnly() || !e.doc().nodes[T.id] || (t.value === T.id && u(), e.apply([mc(T.id)]));
      });
    }
  }
  function E() {
    o.value && y(o.value.id);
  }
  function S() {
    const $ = r.value;
    $ && (u(), e.apply([Xo($.id)]));
  }
  function _($) {
    e.readOnly() || !e.doc().edges[$] || (n.value === $ && u(), e.apply([Xo($)]));
  }
  function m() {
    const $ = s.value;
    $ && (u(), e.apply([yc($.id)]));
  }
  function N() {
    if (e.readOnly()) return;
    const $ = e.doc(), T = [...new Set(e.getMultiSelectedIds?.() || [])];
    if (T.length > 1) {
      const M = [], A = T.filter((R) => $.nodes[R] && b($.nodes[R])).length, D = [];
      for (const R of T) {
        const J = $.nodes[R];
        if (J) {
          b(J) || M.push(J);
          continue;
        }
        $.notes[R] && D.push(R);
      }
      if (!M.length && !D.length) {
        A > 0 && e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      const z = () => {
        if (e.readOnly()) return;
        const R = e.doc(), J = [];
        for (const k of M)
          R.nodes[k.id] && J.push(mc(k.id));
        for (const k of D)
          R.notes[k] && J.push(yc(k));
        u(), J.length && e.apply(J);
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
    clearSelection: u,
    onNodeClick: c,
    onEdgeClick: d,
    onPaneClick: u,
    updateNode: p,
    updateEdge: h,
    updateNote: g,
    removeNodeById: y,
    removeSelectedNode: E,
    removeSelectedEdge: S,
    removeEdge: _,
    removeSelectedNote: m,
    deleteSelection: N
  };
}
function AT() {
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
function RT(e) {
  const {
    engine: t,
    revision: n,
    selectedNode: i,
    selectedEdge: o,
    runState: r,
    viewingRun: s,
    error: a,
    loading: l,
    panelOpen: u,
    select: c
  } = e, d = q(() => {
    n.value;
    const k = o.value;
    if (k)
      return Lt(k.source_port) ? pp : ac(t.doc.nodes[k.source_id]);
  }), p = q(() => {
    n.value;
    const k = o.value;
    return k ? Yr(t.doc.nodes[k.target_id], d.value) : void 0;
  }), h = q(() => {
    n.value;
    const k = o.value, I = k ? t.doc.nodes[k.source_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), g = q(() => {
    n.value;
    const k = o.value, I = k ? t.doc.nodes[k.target_id] : null;
    return I ? tt(I.title, I.ref) : "";
  }), b = q(() => {
    n.value;
    const k = i.value;
    if (!k) return;
    const I = Object.values(t.doc.edges).filter((x) => x.target_id === k.id);
    if (I.length === 1)
      return ac(t.doc.nodes[I[0].source_id]);
  }), y = q(() => {
    n.value;
    const k = i.value;
    if (!k) return null;
    const I = JC(t.doc, k.id);
    if (!I) return null;
    const x = t.doc.nodes[I];
    return tt(x?.title, x?.ref) || "a Condition";
  }), E = q(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), S = q(() => {
    n.value;
    const k = r.value.node;
    for (const I of Object.keys(t.doc.nodes))
      if (k[I] === "failed") return t.doc.nodes[I] || null;
    return null;
  }), _ = q(() => {
    const k = S.value;
    return k ? tt(k.title, k.ref) || "A step" : "";
  }), m = q(() => cc(s.value?.error)), N = q(() => m.value.generic ? "" : m.value.message), $ = q(() => cc(a.value));
  function T() {
    const k = S.value;
    k && (c("node", k.id), u.value = !0);
  }
  const M = q(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function A(k, I) {
    return `${k} ${I}${k === 1 ? "" : "s"}`;
  }
  const D = q(() => `${A(M.value.nodes, "step")} · ${A(M.value.edges, "connection")}`), z = q(() => (n.value, t.doc.canUndo)), R = q(() => (n.value, t.doc.canRedo)), J = q(() => (n.value, !l.value && M.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: p,
    selectedEdgeSourceTitle: h,
    selectedEdgeTargetTitle: g,
    selectedNodeUpstream: b,
    selectedCombineConflict: y,
    selectedRunStatus: E,
    failedNode: S,
    failedNodeTitle: _,
    failedReason: N,
    runErrorView: m,
    errorView: $,
    openFailedDetails: T,
    counts: M,
    countLabel: D,
    canUndo: z,
    canRedo: R,
    isEmpty: J
  };
}
const DT = "Set a value or make it an input.", bf = {
  node_config_missing: `This step is missing required configuration. ${DT}`,
  branch_predicate_missing: "Set the condition."
};
function PT(e) {
  if (e.code === "branch_predicate_missing") return bf.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : bf[e.code] || "This step isn’t ready to publish yet.";
}
function LT(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function BT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function VT(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: s, publishIssues: a, rebuild: l, select: u } = e, c = G(!1), d = G(0), p = G(!1);
  async function h() {
    try {
      const E = await Ep(n);
      d.value = E.reduce((S, _) => Math.max(S, _.version), 0);
    } catch {
    }
  }
  async function g() {
    if (!(!d.value || p.value)) {
      p.value = !0, o.value = "";
      try {
        const E = await Yl(n);
        Kr(Xl(E.title), E);
      } catch (E) {
        o.value = We(E, "Couldn’t export this Workflow.");
      } finally {
        p.value = !1;
      }
    }
  }
  const b = q(() => (i.value, t.doc.definitionEditSeq));
  async function y() {
    s.value = !1, c.value = !0, o.value = "", r.value = "";
    try {
      await e.requireSavedEdits();
      const E = await cb(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), E.version && (d.value = Math.max(d.value, E.version)), r.value = E.version ? `Published version ${E.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", E.version && e.published?.(E.version);
    } catch (E) {
      o.value = We(E, "Couldn’t publish this Workflow.");
      const S = /* @__PURE__ */ new Map();
      if (E instanceof db) {
        for (const [m, N] of BT(E.issues)) S.set(m, PT(N[0]));
        const _ = LT(E.issues);
        _ && t.doc.nodes[_] && u("node", _);
      }
      a.value = S, l();
    } finally {
      c.value = !1;
    }
  }
  return {
    publishBusy: c,
    publishedVersion: d,
    exportBusy: p,
    loadPublishedState: h,
    exportDefinition: g,
    definitionEditSeq: b,
    doPublish: y
  };
}
const FT = "kickside-automation-manager", zT = "Triggers", HT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", El = "Publish this Workflow before adding a trigger";
function Wv(e) {
  return Number.isFinite(e) && e > 0;
}
function UT(e, t) {
  return {
    tag: FT,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function qT(e) {
  const {
    workflowId: t,
    shareOpen: n,
    shareHost: i,
    historyOpen: o,
    addTriggerOpen: r,
    runsOpen: s,
    simOpen: a,
    publishedVersion: l,
    error: u,
    clearIntentOverlays: c,
    rememberOverlayInvoker: d,
    restoreOverlayFocusFallback: p,
    openRunDialog: h,
    closeSim: g,
    toggleRunsPanel: b
  } = e;
  let y = null, E = 0, S = !0;
  async function _(J = null) {
    c(), d(J), y?.dispose(), y = null;
    const k = ++E;
    if (n.value = !0, await ze(), !S || k !== E || !i.value) return;
    const I = await Rp(i.value, t, "Workflow", m, (x) => {
      u.value = x;
    });
    if (!S || k !== E || !n.value) {
      I?.dispose();
      return;
    }
    y = I;
  }
  function m() {
    E++, y?.dispose(), y = null, n.value = !1, p();
  }
  jn() && rt(() => {
    S = !1, E++, y?.dispose(), y = null;
  });
  function N(J = null) {
    c(), o.value || d(J), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function $() {
    o.value = !1, p();
  }
  function T(J = null) {
    if (!Wv(l.value)) {
      u.value = `${El}.`;
      return;
    }
    c(), d(J), r.value = !0, o.value = !1, s.value = !1, a.value = !1;
  }
  function M() {
    r.value = !1, p();
  }
  function A(J = null) {
    c(), d(J), h();
  }
  function D() {
    g(), p();
  }
  function z(J = null) {
    c(), s.value || d(J), b();
  }
  function R() {
    s.value = !1, p();
  }
  return {
    openShare: _,
    closeShare: m,
    toggleHistory: N,
    closeHistory: $,
    openAddTrigger: T,
    closeAddTrigger: M,
    openSim: A,
    closeRunDialog: D,
    toggleRuns: z,
    closeRuns: R
  };
}
function WT(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function u(h) {
    const g = h.nodes?.length ? h.nodes : [h.node], b = sn(t.doc, n.value), { parentOf: y, containers: E } = us(t.doc, b), S = [];
    for (const _ of g) {
      if (!_) continue;
      let { x: m, y: N } = _.position;
      const $ = y[String(_.id)];
      if ($) {
        const T = E.find((M) => M.id === $);
        if (T) {
          const M = jM(t.doc, $, T.members, b, String(_.id)), A = t.doc.nodes[String(_.id)];
          ({ x: m, y: N } = GM(m, N, M, A ? Yt(A) : void 0));
        }
      }
      t.recordLayoutEcho(String(_.id), m, N), S.push(_t(String(_.id), m, N));
    }
    r(S);
  }
  async function c(h = t.doc.direction) {
    if (i.value) return;
    await s();
    const g = o.value?.getBoundingClientRect(), b = Pv(t.doc, h, g ? {
      width: g.width,
      height: g.height,
      minZoom: Uv
    } : void 0), y = Object.entries(b).map(([E, S]) => _t(E, S.x, S.y));
    h !== t.doc.direction && y.unshift(Ub(h)), y.length && await r(y, !0);
  }
  function d() {
    c(t.doc.direction === "TB" ? "LR" : "TB");
  }
  async function p() {
    await s();
    try {
      a(l());
    } catch {
    }
  }
  return { onNodeDragStop: u, runAutoLayout: c, toggleDir: d, fit: p };
}
function jT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? tt(n.title, n.ref) : "Missing source step", r = i ? tt(i.title, i.ref) : "Missing destination step", s = t.source_port ? t.source_port === qt.id ? qt.label : (n ? Ht(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${r}`
    };
  });
}
function GT(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: s, onConnect: a } = e, l = G(!1), u = q(() => {
    n.value;
    const y = [];
    for (const E of Object.values(t.doc.nodes)) {
      if (E.kind === "finish" || E.kind === "error") continue;
      const S = tt(E.title, E.ref), _ = Ht(E), m = _.length > 1 || (_[0]?.id ?? "") !== "";
      for (const N of _) {
        const $ = m ? N.id : i.value === "LR" ? "out-right" : "out-bottom";
        y.push({
          key: JSON.stringify([E.id, $]),
          nodeId: E.id,
          handle: $,
          label: `${S} — ${N.label || "Output"}`
        });
      }
      _u(E) && y.push({
        key: JSON.stringify([E.id, qt.id]),
        nodeId: E.id,
        handle: qt.id,
        label: `${S} — ${qt.label}`
      });
    }
    return y;
  }), c = q(() => (n.value, Object.values(t.doc.nodes).filter((y) => y.kind !== "start").map((y) => ({ nodeId: y.id, label: tt(y.title, y.ref) })))), d = q(() => (n.value, jT(t.doc))), p = q(() => i.value === "LR" ? "in-left" : "in-top");
  function h(y = null) {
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
    connectionSources: u,
    connectionTargets: c,
    connectionEdges: d,
    connectionTargetHandle: p,
    openConnections: h,
    closeConnections: g,
    createConnection: b
  };
}
const Dt = 8, YT = 196, XT = 148, KT = 196, ZT = 132, kf = 264, _f = 344;
function $f(e) {
  if (!e || typeof e != "object" || "touches" in e) return !1;
  const t = e;
  return typeof t.clientX == "number" && typeof t.clientY == "number";
}
function ji(e, t, n, i) {
  const o = Number.isFinite(e) ? e : Dt, r = Number.isFinite(t) ? t : Dt, s = typeof window < "u" && typeof window.innerWidth == "number" && window.innerWidth > 0 ? window.innerWidth : o + n + Dt, a = typeof window < "u" && typeof window.innerHeight == "number" && window.innerHeight > 0 ? window.innerHeight : r + i + Dt, l = Math.max(Dt, s - n - Dt), u = Math.max(Dt, a - i - Dt);
  return {
    x: Math.max(Dt, Math.min(o, l)),
    y: Math.max(Dt, Math.min(r, u))
  };
}
function Ef(e) {
  if (!e) return;
  const t = e.querySelector('[role="menuitem"]:not(:disabled)');
  t ? t.focus() : e.focus();
}
function JT(e) {
  const {
    viewingRun: t,
    catalog: n,
    paletteOpen: i,
    screenToFlowCoordinate: o,
    placeItem: r,
    placeNote: s,
    placeFrame: a,
    focusPaletteSearch: l,
    onConnect: u,
    settleConnectHint: c,
    onSelectNode: d
  } = e, p = G(null), h = G(null), g = G(null), b = G(null), y = G(null);
  let E = null, S = null, _ = null, m = !1;
  function N(Q) {
    t.value || (Q.preventDefault(), Q.stopPropagation(), h.value = null, y.value = null, S = null, E = { x: Q.clientX, y: Q.clientY }, p.value = ji(Q.clientX, Q.clientY, KT, ZT), ze(() => Ef(g.value)));
  }
  function $(Q) {
    N(Q);
  }
  function T(Q) {
    if ($f(Q.event)) {
      if (Q.node.type === "wfFrame" || Q.node.type === "wfNote") {
        N(Q.event);
        return;
      }
      if (Q.node.type === "wfNode") {
        if (t.value) return;
        Q.event.preventDefault(), Q.event.stopPropagation(), p.value = null, E = null, y.value = null, S = null, d?.(Q.node.id);
        const le = ji(Q.event.clientX, Q.event.clientY, YT, XT);
        h.value = { x: le.x, y: le.y, nodeId: Q.node.id }, ze(() => Ef(b.value));
      }
    }
  }
  function M() {
    p.value = null, E = null;
  }
  function A() {
    h.value = null;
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
    const ne = le.getRootNode()?.activeElement ?? document.activeElement, ee = Z.findIndex((W) => W === ne || W === Q.target);
    let X = 0;
    Q.key === "ArrowDown" ? X = ee >= 0 ? (ee + 1) % Z.length : 0 : Q.key === "ArrowUp" ? X = ee >= 0 ? (ee - 1 + Z.length) % Z.length : Z.length - 1 : Q.key === "Home" ? X = 0 : Q.key === "End" && (X = Z.length - 1), Z[X]?.focus();
  }
  function z() {
    const Q = E || p.value;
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
    m = !1, _ = Q?.nodeId && Q?.handleType === "source" ? { node: Q.nodeId, handle: Q.handleId ?? void 0 } : null;
  }
  function x(Q) {
    m = !0, u(Q);
  }
  function P(Q) {
    c();
    const le = _;
    if (_ = null, m || !le || t.value || !$f(Q)) return;
    const Z = Q.target;
    if (!Z || !Z.classList.contains("vue-flow__pane")) return;
    p.value = null, E = null, h.value = null, S = { x: Q.clientX, y: Q.clientY };
    const ie = ji(Q.clientX, Q.clientY, kf, _f);
    y.value = { x: ie.x, y: ie.y, source: le.node, sourceHandle: le.handle };
  }
  function L(Q, le) {
    if (t.value) return;
    p.value = null, E = null, h.value = null, S = { x: le.x, y: le.y };
    const Z = ji(le.x, le.y, kf, _f);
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
    le.source && u({ source: le.source, sourceHandle: le.sourceHandle ?? null, target: ee, targetHandle: null });
  }
  return {
    paneMenu: p,
    nodeMenu: h,
    paneMenuEl: g,
    nodeMenuEl: b,
    openPaneMenu: N,
    onPaneContextMenu: $,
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
function xf(e, t, n, i, o = 12, r = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, u = t.top + i + r + o, c = t.bottom - o, d = u <= c ? Math.min(Math.max(e.top, u), c) : Math.max(t.top + o, c);
  return { left: l, top: d };
}
function QT(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function eO(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function tO(e, t, n, i, o, r = 12, s = 14) {
  const a = [e];
  for (const c of o)
    a.push(
      { left: e.left, top: c.top - r },
      { left: e.left, top: c.bottom + i + s + r },
      { left: c.left - n / 2 - r, top: e.top },
      { left: c.right + n / 2 + r, top: e.top }
    );
  let l = xf(a[0], t, n, i, r, s), u = Number.POSITIVE_INFINITY;
  for (const c of a) {
    const d = xf(c, t, n, i, r, s), p = QT(d, n, i, s), h = o.reduce((y, E) => y + eO(p, E), 0), g = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, b = h * 1e6 + g;
    b < u && (l = d, u = b);
  }
  return l;
}
function nO(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function oO(e) {
  const {
    engine: t,
    flowNodes: n,
    canvasEl: i,
    findNode: o,
    getViewport: r,
    revision: s,
    viewportRevision: a,
    intentRevision: l,
    pendingEdge: u,
    autoMapped: c,
    connectXY: d,
    rebuild: p
  } = e, h = G(null), g = Pl(/* @__PURE__ */ new Map()), b = G(0);
  Ne(l, () => {
    for (const A of [...g.keys()]) c.has(A) || g.delete(A);
    u.value || (h.value = null), p();
  }), Ne(() => u.value?.id, () => {
    h.value = null;
  });
  function y(A, D) {
    return !!A && Math.abs(A.width - D.width) < 0.5 && Math.abs(A.height - D.height) < 0.5;
  }
  function E(A) {
    y(h.value, A) || (h.value = A, b.value++);
  }
  function S(A, D) {
    y(g.get(A), D) || (g.set(A, D), b.value++);
  }
  function _(A) {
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
    const R = _(A), J = _(D);
    if (!R || !J) return null;
    const k = i.value?.getBoundingClientRect(), I = r(), x = (R.x + J.x) / 2, P = (R.y + J.y) / 2, L = { left: (k?.left || 0) + I.x + x * I.zoom, top: (k?.top || 0) + I.y + P * I.zoom };
    return k ? {
      ...tO(L, k, z.width, z.height, m(k)),
      maxHeight: Math.max(80, k.height - 24)
    } : { ...L, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const $ = q(() => {
    s.value, a.value, l.value, b.value;
    const A = u.value;
    return A ? N(A.sourceId, A.targetId, h.value || { width: 300, height: 1 }) : null;
  }), T = q(() => {
    s.value, a.value, l.value, b.value;
    const A = [];
    for (const D of c.values()) {
      if (!t.doc.edges[D.id]) continue;
      const z = g.get(D.id), R = N(D.sourceId, D.targetId, z || { width: 300, height: 1 });
      R && A.push({ id: D.id, entry: D, left: R.left, top: R.top, maxHeight: R.maxHeight, placed: !!z });
    }
    return A;
  }), M = q(() => d.value ? nO(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: h,
    autoOverlaySizes: g,
    pendingAnchor: $,
    autoMapAnchored: T,
    connectHintPosition: M,
    measurePending: E,
    measureAuto: S
  };
}
function iO(e) {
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
async function rO(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await vo.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (s && s.success === !1) return { rows: [], error: ut(s.error) || `${e} failed` };
      n.push(...iO(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = a ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function sO(e) {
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
function aO(e) {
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
const lO = [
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
], uO = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: dt.start.label, subtitle: "Declares the run input", icon: dt.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: dt.finish.label, subtitle: "Declares the successful output", icon: dt.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: dt.error.label, subtitle: "Declares the failed output", icon: dt.error.icon }
], cO = 12;
function dO(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? wu(i) : "Other";
}
function fO(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = dO(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const pO = "Notes";
function hO(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    i && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(i) || (o.has(s.category) || (o.set(s.category, []), r.push(s.category)), o.get(s.category).push(s));
  return r.filter((s) => s === pO || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function vO() {
  const e = await rO("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(sO).filter((i) => i.id && i.public === !0);
  return Ow(t), { items: [
    ...uO,
    ...t.map(aO),
    ...lO
  ], errors: e.error ? [e.error] : [] };
}
function gO(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: s, loadPublishedState: a, rebuild: l } = e;
  async function u() {
    try {
      const d = await vO();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      r.value = !1;
    }
    await s(!0), a();
  }
  np(u);
  let c = [];
  je(() => {
    try {
      c.push(
        Qn(`workflow.${t}`, (d) => {
          const p = d && typeof d == "object" ? d : {}, h = p.data && typeof p.data == "object" ? p.data : p;
          if (h.workflow_id && String(h.workflow_id) !== t) return;
          const g = Array.isArray(h.events) ? h.events : [];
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
    for (const d of c)
      try {
        d();
      } catch {
      }
    c = [];
  });
}
const mO = "kickside.wf.pinned_outputs:";
function xl(e) {
  return `${mO}${e}`;
}
function jv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function Sf(e) {
  if (!e) return {};
  const t = jv();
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
function yO(e, t) {
  if (!e) return;
  const n = jv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(xl(e)) : n.setItem(xl(e), JSON.stringify(t));
    } catch {
    }
}
var on = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(on || {});
const Gv = function({ dimensions: e, size: t, color: n }) {
  return qe("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, Yv = function({ radius: e, color: t }) {
  return qe("circle", { cx: e, cy: e, r: e, fill: t });
};
on.Lines + "", on.Dots + "";
const wO = {
  [on.Dots]: "#81818a",
  [on.Lines]: "#eee"
}, bO = ["id", "x", "y", "width", "height", "patternTransform"], kO = {
  key: 2,
  height: "100",
  width: "100"
}, _O = ["fill"], $O = ["x", "y", "fill"], EO = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Xv = /* @__PURE__ */ Ce({
  ...EO,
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
    const { id: t, viewport: n } = Ue(), i = q(() => {
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], u = [a * s || 1, l * s || 1], c = e.size * s, [d, p] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], h = [d * s || 1 + u[0] / 2, p * s || 1 + u[1] / 2];
      return {
        scaledGap: u,
        offset: h,
        size: c
      };
    }), o = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = De(() => e.color || e.patternColor || wO[e.variant || on.Dots]);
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
            s.variant === f(on).Lines ? (w(), ue(f(Gv), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(on).Dots ? (w(), ue(f(Yv), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : Y("", !0),
            s.bgColor ? (w(), C("svg", kO, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, _O)
            ])) : Y("", !0)
          ])
        ], 8, bO)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, $O),
      Ye(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), xO = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, SO = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, CO = {
  type: "button",
  class: "vue-flow__controls-button"
};
function NO(e, t, n, i, o, r) {
  return w(), C("button", CO, [
    Ye(e.$slots, "default")
  ]);
}
const Gi = /* @__PURE__ */ SO(xO, [["render", NO]]), IO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, MO = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), TO = [
  MO
];
function OO(e, t) {
  return w(), C("svg", IO, TO);
}
const AO = { render: OO }, RO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, DO = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), PO = [
  DO
];
function LO(e, t) {
  return w(), C("svg", RO, PO);
}
const BO = { render: LO }, VO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, FO = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), zO = [
  FO
];
function HO(e, t) {
  return w(), C("svg", VO, zO);
}
const UO = { render: HO }, qO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, WO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), jO = [
  WO
];
function GO(e, t) {
  return w(), C("svg", qO, jO);
}
const YO = { render: GO }, XO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, KO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), ZO = [
  KO
];
function JO(e, t) {
  return w(), C("svg", XO, ZO);
}
const QO = { render: JO }, eA = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, tA = /* @__PURE__ */ Ce({
  ...eA,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => dh.BottomLeft }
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
      viewport: u,
      minZoom: c,
      maxZoom: d
    } = Ue(), p = De(() => n.value || i.value || o.value), h = De(() => u.value.zoom <= c.value), g = De(() => u.value.zoom >= d.value);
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
      r(!p.value), t("interactionChange", !p.value);
    }
    return (_, m) => (w(), ue(f(Fh), {
      class: "vue-flow__controls",
      position: _.position
    }, {
      default: ae(() => [
        Ye(_.$slots, "top"),
        _.showZoom ? (w(), C(de, { key: 0 }, [
          Ye(_.$slots, "control-zoom-in", {}, () => [
            V(Gi, {
              class: "vue-flow__controls-zoomin",
              disabled: g.value,
              onClick: b
            }, {
              default: ae(() => [
                Ye(_.$slots, "icon-zoom-in", {}, () => [
                  (w(), ue(kn(f(AO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Ye(_.$slots, "control-zoom-out", {}, () => [
            V(Gi, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: y
            }, {
              default: ae(() => [
                Ye(_.$slots, "icon-zoom-out", {}, () => [
                  (w(), ue(kn(f(BO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : Y("", !0),
        _.showFitView ? Ye(_.$slots, "control-fit-view", { key: 1 }, () => [
          V(Gi, {
            class: "vue-flow__controls-fitview",
            onClick: E
          }, {
            default: ae(() => [
              Ye(_.$slots, "icon-fit-view", {}, () => [
                (w(), ue(kn(f(UO))))
              ])
            ]),
            _: 3
          })
        ]) : Y("", !0),
        _.showInteractive ? Ye(_.$slots, "control-interactive", { key: 2 }, () => [
          _.showInteractive ? (w(), ue(Gi, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: S
          }, {
            default: ae(() => [
              p.value ? Ye(_.$slots, "icon-unlock", { key: 0 }, () => [
                (w(), ue(kn(f(QO))))
              ]) : Y("", !0),
              p.value ? Y("", !0) : Ye(_.$slots, "icon-lock", { key: 1 }, () => [
                (w(), ue(kn(f(YO))))
              ])
            ]),
            _: 3
          })) : Y("", !0)
        ]) : Y("", !0),
        Ye(_.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var nA = { value: () => {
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
function oA(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
ur.prototype = Eu.prototype = {
  constructor: ur,
  on: function(e, t) {
    var n = this._, i = oA(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = iA(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (o = (e = i[r]).type) n[o] = Cf(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Cf(n[o], e.name, null);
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
function iA(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Cf(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = nA, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Sl = "http://www.w3.org/1999/xhtml";
const Nf = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Sl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function cs(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Nf.hasOwnProperty(t) ? { space: Nf[t], local: e } : e;
}
function rA(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Sl && t.documentElement.namespaceURI === Sl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function sA(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Kv(e) {
  var t = cs(e);
  return (t.local ? sA : rA)(t);
}
function aA() {
}
function xu(e) {
  return e == null ? aA : function() {
    return this.querySelector(e);
  };
}
function lA(e) {
  typeof e != "function" && (e = xu(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new bt(i, this._parents);
}
function uA(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function cA() {
  return [];
}
function Zv(e) {
  return e == null ? cA : function() {
    return this.querySelectorAll(e);
  };
}
function dA(e) {
  return function() {
    return uA(e.apply(this, arguments));
  };
}
function fA(e) {
  typeof e == "function" ? e = dA(e) : e = Zv(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && (i.push(e.call(l, l.__data__, u, s)), o.push(l));
  return new bt(i, o);
}
function Jv(e) {
  return function() {
    return this.matches(e);
  };
}
function Qv(e) {
  return function(t) {
    return t.matches(e);
  };
}
var pA = Array.prototype.find;
function hA(e) {
  return function() {
    return pA.call(this.children, e);
  };
}
function vA() {
  return this.firstElementChild;
}
function gA(e) {
  return this.select(e == null ? vA : hA(typeof e == "function" ? e : Qv(e)));
}
var mA = Array.prototype.filter;
function yA() {
  return Array.from(this.children);
}
function wA(e) {
  return function() {
    return mA.call(this.children, e);
  };
}
function bA(e) {
  return this.selectAll(e == null ? yA : wA(typeof e == "function" ? e : Qv(e)));
}
function kA(e) {
  typeof e != "function" && (e = Jv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new bt(i, this._parents);
}
function eg(e) {
  return new Array(e.length);
}
function _A() {
  return new bt(this._enter || this._groups.map(eg), this._parents);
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
function $A(e) {
  return function() {
    return e;
  };
}
function EA(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Vr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function xA(e, t, n, i, o, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, p = new Array(c), h;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (p[a] = h = s.call(l, l.__data__, a, t) + "", u.has(h) ? o[a] = l : u.set(h, l));
  for (a = 0; a < d; ++a)
    h = s.call(e, r[a], a, r) + "", (l = u.get(h)) ? (i[a] = l, l.__data__ = r[a], u.delete(h)) : n[a] = new Vr(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(p[a]) === l && (o[a] = l);
}
function SA(e) {
  return e.__data__;
}
function CA(e, t) {
  if (!arguments.length) return Array.from(this, SA);
  var n = t ? xA : EA, i = this._parents, o = this._groups;
  typeof e != "function" && (e = $A(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = i[u], d = o[u], p = d.length, h = NA(e.call(c, c && c.__data__, u, i)), g = h.length, b = a[u] = new Array(g), y = s[u] = new Array(g), E = l[u] = new Array(p);
    n(c, d, b, y, E, h, t);
    for (var S = 0, _ = 0, m, N; S < g; ++S)
      if (m = b[S]) {
        for (S >= _ && (_ = S + 1); !(N = y[_]) && ++_ < g; ) ;
        m._next = N || null;
      }
  }
  return s = new bt(s, i), s._enter = a, s._exit = l, s;
}
function NA(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function IA() {
  return new bt(this._exit || this._groups.map(eg), this._parents);
}
function MA(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function TA(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var u = n[l], c = i[l], d = u.length, p = a[l] = new Array(d), h, g = 0; g < d; ++g)
      (h = u[g] || c[g]) && (p[g] = h);
  for (; l < o; ++l)
    a[l] = n[l];
  return new bt(a, this._parents);
}
function OA() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function AA(e) {
  e || (e = RA);
  function t(d, p) {
    return d && p ? e(d.__data__, p.__data__) : !d - !p;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var s = n[r], a = s.length, l = o[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new bt(o, this._parents).order();
}
function RA(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function DA() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function PA() {
  return Array.from(this);
}
function LA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function BA() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function VA() {
  return !this.node();
}
function FA(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function zA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function HA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function UA(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function qA(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function WA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function jA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function GA(e, t) {
  var n = cs(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? HA : zA : typeof t == "function" ? n.local ? jA : WA : n.local ? qA : UA)(n, t));
}
function tg(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function YA(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function XA(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function KA(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function ZA(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? YA : typeof t == "function" ? KA : XA)(e, t, n ?? "")) : po(this.node(), e);
}
function po(e, t) {
  return e.style.getPropertyValue(t) || tg(e).getComputedStyle(e, null).getPropertyValue(t);
}
function JA(e) {
  return function() {
    delete this[e];
  };
}
function QA(e, t) {
  return function() {
    this[e] = t;
  };
}
function eR(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function tR(e, t) {
  return arguments.length > 1 ? this.each((t == null ? JA : typeof t == "function" ? eR : QA)(e, t)) : this.node()[e];
}
function ng(e) {
  return e.trim().split(/^|\s+/);
}
function Su(e) {
  return e.classList || new og(e);
}
function og(e) {
  this._node = e, this._names = ng(e.getAttribute("class") || "");
}
og.prototype = {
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
function ig(e, t) {
  for (var n = Su(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function rg(e, t) {
  for (var n = Su(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function nR(e) {
  return function() {
    ig(this, e);
  };
}
function oR(e) {
  return function() {
    rg(this, e);
  };
}
function iR(e, t) {
  return function() {
    (t.apply(this, arguments) ? ig : rg)(this, e);
  };
}
function rR(e, t) {
  var n = ng(e + "");
  if (arguments.length < 2) {
    for (var i = Su(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? iR : t ? nR : oR)(n, t));
}
function sR() {
  this.textContent = "";
}
function aR(e) {
  return function() {
    this.textContent = e;
  };
}
function lR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function uR(e) {
  return arguments.length ? this.each(e == null ? sR : (typeof e == "function" ? lR : aR)(e)) : this.node().textContent;
}
function cR() {
  this.innerHTML = "";
}
function dR(e) {
  return function() {
    this.innerHTML = e;
  };
}
function fR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function pR(e) {
  return arguments.length ? this.each(e == null ? cR : (typeof e == "function" ? fR : dR)(e)) : this.node().innerHTML;
}
function hR() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function vR() {
  return this.each(hR);
}
function gR() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function mR() {
  return this.each(gR);
}
function yR(e) {
  var t = typeof e == "function" ? e : Kv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function wR() {
  return null;
}
function bR(e, t) {
  var n = typeof e == "function" ? e : Kv(e), i = t == null ? wR : typeof t == "function" ? t : xu(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function kR() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function _R() {
  return this.each(kR);
}
function $R() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function ER() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function xR(e) {
  return this.select(e ? ER : $R);
}
function SR(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function CR(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function NR(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function IR(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function MR(e, t, n) {
  return function() {
    var i = this.__on, o, r = CR(t);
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
function TR(e, t, n) {
  var i = NR(e + ""), o, r = i.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, u = a.length, c; l < u; ++l)
        for (o = 0, c = a[l]; o < r; ++o)
          if ((s = i[o]).type === c.type && s.name === c.name)
            return c.value;
    }
    return;
  }
  for (a = t ? MR : IR, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function sg(e, t, n) {
  var i = tg(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function OR(e, t) {
  return function() {
    return sg(this, e, t);
  };
}
function AR(e, t) {
  return function() {
    return sg(this, e, t.apply(this, arguments));
  };
}
function RR(e, t) {
  return this.each((typeof t == "function" ? AR : OR)(e, t));
}
function* DR() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var ag = [null];
function bt(e, t) {
  this._groups = e, this._parents = t;
}
function ki() {
  return new bt([[document.documentElement]], ag);
}
function PR() {
  return this;
}
bt.prototype = ki.prototype = {
  constructor: bt,
  select: lA,
  selectAll: fA,
  selectChild: gA,
  selectChildren: bA,
  filter: kA,
  data: CA,
  enter: _A,
  exit: IA,
  join: MA,
  merge: TA,
  selection: PR,
  order: OA,
  sort: AA,
  call: DA,
  nodes: PA,
  node: LA,
  size: BA,
  empty: VA,
  each: FA,
  attr: GA,
  style: ZA,
  property: tR,
  classed: rR,
  text: uR,
  html: pR,
  raise: vR,
  lower: mR,
  append: yR,
  insert: bR,
  remove: _R,
  clone: xR,
  datum: SR,
  on: TR,
  dispatch: RR,
  [Symbol.iterator]: DR
};
function _n(e) {
  return typeof e == "string" ? new bt([[document.querySelector(e)]], [document.documentElement]) : new bt([[e]], ag);
}
function LR(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function yn(e, t) {
  if (e = LR(e), t === void 0 && (t = e.currentTarget), t) {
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
function BR(e) {
  var t = e.document.documentElement, n = _n(e).on("dragstart.drag", Nl, Cl);
  "onselectstart" in t ? n.on("selectstart.drag", Nl, Cl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function VR(e, t) {
  var n = e.document.documentElement, i = _n(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Nl, Cl), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Cu(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function lg(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function _i() {
}
var ci = 0.7, Fr = 1 / ci, so = "\\s*([+-]?\\d+)\\s*", di = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", jt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", FR = /^#([0-9a-f]{3,8})$/, zR = new RegExp(`^rgb\\(${so},${so},${so}\\)$`), HR = new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`), UR = new RegExp(`^rgba\\(${so},${so},${so},${di}\\)$`), qR = new RegExp(`^rgba\\(${jt},${jt},${jt},${di}\\)$`), WR = new RegExp(`^hsl\\(${di},${jt},${jt}\\)$`), jR = new RegExp(`^hsla\\(${di},${jt},${jt},${di}\\)$`), If = {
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
Cu(_i, fi, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Mf,
  // Deprecated! Use color.formatHex.
  formatHex: Mf,
  formatHex8: GR,
  formatHsl: YR,
  formatRgb: Tf,
  toString: Tf
});
function Mf() {
  return this.rgb().formatHex();
}
function GR() {
  return this.rgb().formatHex8();
}
function YR() {
  return ug(this).formatHsl();
}
function Tf() {
  return this.rgb().formatRgb();
}
function fi(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = FR.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Of(t) : n === 3 ? new yt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Yi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Yi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = zR.exec(e)) ? new yt(t[1], t[2], t[3], 1) : (t = HR.exec(e)) ? new yt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = UR.exec(e)) ? Yi(t[1], t[2], t[3], t[4]) : (t = qR.exec(e)) ? Yi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = WR.exec(e)) ? Df(t[1], t[2] / 100, t[3] / 100, 1) : (t = jR.exec(e)) ? Df(t[1], t[2] / 100, t[3] / 100, t[4]) : If.hasOwnProperty(e) ? Of(If[e]) : e === "transparent" ? new yt(NaN, NaN, NaN, 0) : null;
}
function Of(e) {
  return new yt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Yi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new yt(e, t, n, i);
}
function XR(e) {
  return e instanceof _i || (e = fi(e)), e ? (e = e.rgb(), new yt(e.r, e.g, e.b, e.opacity)) : new yt();
}
function Il(e, t, n, i) {
  return arguments.length === 1 ? XR(e) : new yt(e, t, n, i ?? 1);
}
function yt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Cu(yt, Il, lg(_i, {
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
    return new yt(Fn(this.r), Fn(this.g), Fn(this.b), zr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Af,
  // Deprecated! Use color.formatHex.
  formatHex: Af,
  formatHex8: KR,
  formatRgb: Rf,
  toString: Rf
}));
function Af() {
  return `#${Pn(this.r)}${Pn(this.g)}${Pn(this.b)}`;
}
function KR() {
  return `#${Pn(this.r)}${Pn(this.g)}${Pn(this.b)}${Pn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Rf() {
  const e = zr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Fn(this.r)}, ${Fn(this.g)}, ${Fn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function zr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Fn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Pn(e) {
  return e = Fn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Df(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new It(e, t, n, i);
}
function ug(e) {
  if (e instanceof It) return new It(e.h, e.s, e.l, e.opacity);
  if (e instanceof _i || (e = fi(e)), !e) return new It();
  if (e instanceof It) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new It(s, a, l, e.opacity);
}
function ZR(e, t, n, i) {
  return arguments.length === 1 ? ug(e) : new It(e, t, n, i ?? 1);
}
function It(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Cu(It, ZR, lg(_i, {
  brighter(e) {
    return e = e == null ? Fr : Math.pow(Fr, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ci : Math.pow(ci, e), new It(this.h, this.s, this.l * e, this.opacity);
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
    return new It(Pf(this.h), Xi(this.s), Xi(this.l), zr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = zr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Pf(this.h)}, ${Xi(this.s) * 100}%, ${Xi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Pf(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Xi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Wa(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const cg = (e) => () => e;
function JR(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function QR(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function eD(e) {
  return (e = +e) == 1 ? dg : function(t, n) {
    return n - t ? QR(t, n, e) : cg(isNaN(t) ? n : t);
  };
}
function dg(e, t) {
  var n = t - e;
  return n ? JR(e, n) : cg(isNaN(e) ? t : e);
}
const Lf = (function e(t) {
  var n = eD(t);
  function i(o, r) {
    var s = n((o = Il(o)).r, (r = Il(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), u = dg(o.opacity, r.opacity);
    return function(c) {
      return o.r = s(c), o.g = a(c), o.b = l(c), o.opacity = u(c), o + "";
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
function tD(e) {
  return function() {
    return e;
  };
}
function nD(e) {
  return function(t) {
    return e(t) + "";
  };
}
function oD(e, t) {
  var n = Ml.lastIndex = ja.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = Ml.exec(e)) && (o = ja.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: bn(i, o) })), n = ja.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? nD(l[0].x) : tD(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c) a[(d = l[c]).i] = d.x(u);
    return a.join("");
  });
}
var Bf = 180 / Math.PI, Tl = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function fg(e, t, n, i, o, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * i) && (n -= e * l, i -= t * l), (a = Math.sqrt(n * n + i * i)) && (n /= a, i /= a, l /= a), e * i < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Bf,
    skewX: Math.atan(l) * Bf,
    scaleX: s,
    scaleY: a
  };
}
var Ki;
function iD(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Tl : fg(t.a, t.b, t.c, t.d, t.e, t.f);
}
function rD(e) {
  return e == null || (Ki || (Ki = document.createElementNS("http://www.w3.org/2000/svg", "g")), Ki.setAttribute("transform", e), !(e = Ki.transform.baseVal.consolidate())) ? Tl : (e = e.matrix, fg(e.a, e.b, e.c, e.d, e.e, e.f));
}
function pg(e, t, n, i) {
  function o(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, p, h, g) {
    if (u !== d || c !== p) {
      var b = h.push("translate(", null, t, null, n);
      g.push({ i: b - 4, x: bn(u, d) }, { i: b - 2, x: bn(c, p) });
    } else (d || p) && h.push("translate(" + d + t + p + n);
  }
  function s(u, c, d, p) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), p.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: bn(u, c) })) : c && d.push(o(d) + "rotate(" + c + i);
  }
  function a(u, c, d, p) {
    u !== c ? p.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: bn(u, c) }) : c && d.push(o(d) + "skewX(" + c + i);
  }
  function l(u, c, d, p, h, g) {
    if (u !== d || c !== p) {
      var b = h.push(o(h) + "scale(", null, ",", null, ")");
      g.push({ i: b - 4, x: bn(u, d) }, { i: b - 2, x: bn(c, p) });
    } else (d !== 1 || p !== 1) && h.push(o(h) + "scale(" + d + "," + p + ")");
  }
  return function(u, c) {
    var d = [], p = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, p), s(u.rotate, c.rotate, d, p), a(u.skewX, c.skewX, d, p), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, p), u = c = null, function(h) {
      for (var g = -1, b = p.length, y; ++g < b; ) d[(y = p[g]).i] = y.x(h);
      return d.join("");
    };
  };
}
var sD = pg(iD, "px, ", "px)", "deg)"), aD = pg(rD, ", ", ")", ")"), lD = 1e-12;
function Vf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function uD(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function cD(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const dD = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], p = s[2], h = c - a, g = d - l, b = h * h + g * g, y, E;
    if (b < lD)
      E = Math.log(p / u) / t, y = function(T) {
        return [
          a + T * h,
          l + T * g,
          u * Math.exp(t * T * E)
        ];
      };
    else {
      var S = Math.sqrt(b), _ = (p * p - u * u + i * b) / (2 * u * n * S), m = (p * p - u * u - i * b) / (2 * p * n * S), N = Math.log(Math.sqrt(_ * _ + 1) - _), $ = Math.log(Math.sqrt(m * m + 1) - m);
      E = ($ - N) / t, y = function(T) {
        var M = T * E, A = Vf(N), D = u / (n * S) * (A * cD(t * M + N) - uD(N));
        return [
          a + D * h,
          l + D * g,
          u * A / Vf(t * M + N)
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
var ho = 0, Do = 0, No = 0, hg = 1e3, Hr, Po, Ur = 0, Wn = 0, ds = 0, pi = typeof performance == "object" && performance.now ? performance : Date, vg = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Nu() {
  return Wn || (vg(fD), Wn = pi.now() + ds);
}
function fD() {
  Wn = 0;
}
function qr() {
  this._call = this._time = this._next = null;
}
qr.prototype = gg.prototype = {
  constructor: qr,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Nu() : +n) + (t == null ? 0 : +t), !this._next && Po !== this && (Po ? Po._next = this : Hr = this, Po = this), this._call = e, this._time = n, Ol();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ol());
  }
};
function gg(e, t, n) {
  var i = new qr();
  return i.restart(e, t, n), i;
}
function pD() {
  Nu(), ++ho;
  for (var e = Hr, t; e; )
    (t = Wn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --ho;
}
function Ff() {
  Wn = (Ur = pi.now()) + ds, ho = Do = 0;
  try {
    pD();
  } finally {
    ho = 0, vD(), Wn = 0;
  }
}
function hD() {
  var e = pi.now(), t = e - Ur;
  t > hg && (ds -= t, Ur = e);
}
function vD() {
  for (var e, t = Hr, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Hr = n);
  Po = e, Ol(i);
}
function Ol(e) {
  if (!ho) {
    Do && (Do = clearTimeout(Do));
    var t = e - Wn;
    t > 24 ? (e < 1 / 0 && (Do = setTimeout(Ff, e - pi.now() - ds)), No && (No = clearInterval(No))) : (No || (Ur = pi.now(), No = setInterval(hD, hg)), ho = 1, vg(Ff));
  }
}
function zf(e, t, n) {
  var i = new qr();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var gD = Eu("start", "end", "cancel", "interrupt"), mD = [], mg = 0, Hf = 1, Al = 2, cr = 3, Uf = 4, Rl = 5, dr = 6;
function fs(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  yD(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: gD,
    tween: mD,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: mg
  });
}
function Iu(e, t) {
  var n = At(e, t);
  if (n.state > mg) throw new Error("too late; already scheduled");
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
function yD(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = gg(r, 0, n.time);
  function r(u) {
    n.state = Hf, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, p, h;
    if (n.state !== Hf) return l();
    for (c in i)
      if (h = i[c], h.name === n.name) {
        if (h.state === cr) return zf(s);
        h.state === Uf ? (h.state = dr, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete i[c]) : +c < t && (h.state = dr, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete i[c]);
      }
    if (zf(function() {
      n.state === cr && (n.state = Uf, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = Al, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Al) {
      for (n.state = cr, o = new Array(p = n.tween.length), c = 0, d = -1; c < p; ++c)
        (h = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = h);
      o.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = Rl, 1), d = -1, p = o.length; ++d < p; )
      o[d].call(e, c);
    n.state === Rl && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = dr, n.timer.stop(), delete i[t];
    for (var u in i) return;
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
function wD(e) {
  return this.each(function() {
    fr(this, e);
  });
}
function bD(e, t) {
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
function kD(e, t, n) {
  var i, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var r = Kt(this, e), s = r.tween;
    if (s !== i) {
      o = (i = s).slice();
      for (var a = { name: t, value: n }, l = 0, u = o.length; l < u; ++l)
        if (o[l].name === t) {
          o[l] = a;
          break;
        }
      l === u && o.push(a);
    }
    r.tween = o;
  };
}
function _D(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = At(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? bD : kD)(n, e, t));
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
function yg(e, t) {
  var n;
  return (typeof t == "number" ? bn : t instanceof fi ? Lf : (n = fi(t)) ? (t = n, Lf) : oD)(e, t);
}
function $D(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function ED(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function xD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function SD(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function CD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function ND(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function ID(e, t) {
  var n = cs(e), i = n === "transform" ? aD : yg;
  return this.attrTween(e, typeof t == "function" ? (n.local ? ND : CD)(n, i, Mu(this, "attr." + e, t)) : t == null ? (n.local ? ED : $D)(n) : (n.local ? SD : xD)(n, i, t));
}
function MD(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function TD(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function OD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && TD(e, r)), n;
  }
  return o._value = t, o;
}
function AD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && MD(e, r)), n;
  }
  return o._value = t, o;
}
function RD(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = cs(e);
  return this.tween(n, (i.local ? OD : AD)(i, t));
}
function DD(e, t) {
  return function() {
    Iu(this, e).delay = +t.apply(this, arguments);
  };
}
function PD(e, t) {
  return t = +t, function() {
    Iu(this, e).delay = t;
  };
}
function LD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? DD : PD)(t, e)) : At(this.node(), t).delay;
}
function BD(e, t) {
  return function() {
    Kt(this, e).duration = +t.apply(this, arguments);
  };
}
function VD(e, t) {
  return t = +t, function() {
    Kt(this, e).duration = t;
  };
}
function FD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? BD : VD)(t, e)) : At(this.node(), t).duration;
}
function zD(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Kt(this, e).ease = t;
  };
}
function HD(e) {
  var t = this._id;
  return arguments.length ? this.each(zD(t, e)) : At(this.node(), t).ease;
}
function UD(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Kt(this, e).ease = n;
  };
}
function qD(e) {
  if (typeof e != "function") throw new Error();
  return this.each(UD(this._id, e));
}
function WD(e) {
  typeof e != "function" && (e = Jv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new cn(i, this._parents, this._name, this._id);
}
function jD(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), p, h = 0; h < c; ++h)
      (p = l[h] || u[h]) && (d[h] = p);
  for (; a < i; ++a)
    s[a] = t[a];
  return new cn(s, this._parents, this._name, this._id);
}
function GD(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function YD(e, t, n) {
  var i, o, r = GD(t) ? Iu : Kt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function XD(e, t) {
  var n = this._id;
  return arguments.length < 2 ? At(this.node(), n).on.on(e) : this.each(YD(n, e, t));
}
function KD(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function ZD() {
  return this.on("end.remove", KD(this._id));
}
function JD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = xu(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, u = r[s] = new Array(l), c, d, p = 0; p < l; ++p)
      (c = a[p]) && (d = e.call(c, c.__data__, p, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[p] = d, fs(u[p], t, n, p, u, At(c, n)));
  return new cn(r, this._parents, t, n);
}
function QD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Zv(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var p = e.call(c, c.__data__, d, l), h, g = At(c, n), b = 0, y = p.length; b < y; ++b)
          (h = p[b]) && fs(h, t, n, b, p, g);
        r.push(p), s.push(c);
      }
  return new cn(r, s, t, n);
}
var e3 = ki.prototype.constructor;
function t3() {
  return new e3(this._groups, this._parents);
}
function n3(e, t) {
  var n, i, o;
  return function() {
    var r = po(this, e), s = (this.style.removeProperty(e), po(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function wg(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function o3(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = po(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function i3(e, t, n) {
  var i, o, r;
  return function() {
    var s = po(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), po(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function r3(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Kt(this, e), u = l.on, c = l.value[r] == null ? a || (a = wg(t)) : void 0;
    (u !== n || o !== c) && (i = (n = u).copy()).on(s, o = c), l.on = i;
  };
}
function s3(e, t, n) {
  var i = (e += "") == "transform" ? sD : yg;
  return t == null ? this.styleTween(e, n3(e, i)).on("end.style." + e, wg(e)) : typeof t == "function" ? this.styleTween(e, i3(e, i, Mu(this, "style." + e, t))).each(r3(this._id, e)) : this.styleTween(e, o3(e, i, t), n).on("end.style." + e, null);
}
function a3(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function l3(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && a3(e, s, n)), i;
  }
  return r._value = t, r;
}
function u3(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, l3(e, t, n ?? ""));
}
function c3(e) {
  return function() {
    this.textContent = e;
  };
}
function d3(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function f3(e) {
  return this.tween("text", typeof e == "function" ? d3(Mu(this, "text", e)) : c3(e == null ? "" : e + ""));
}
function p3(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function h3(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && p3(o)), t;
  }
  return i._value = e, i;
}
function v3(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, h3(e));
}
function g3() {
  for (var e = this._name, t = this._id, n = bg(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = At(l, t);
        fs(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new cn(i, this._parents, e, n);
}
function m3() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var u = Kt(this, i), c = u.on;
      c !== e && (t = (e = c).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), u.on = t;
    }), o === 0 && r();
  });
}
var y3 = 0;
function cn(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function bg() {
  return ++y3;
}
var en = ki.prototype;
cn.prototype = {
  constructor: cn,
  select: JD,
  selectAll: QD,
  selectChild: en.selectChild,
  selectChildren: en.selectChildren,
  filter: WD,
  merge: jD,
  selection: t3,
  transition: g3,
  call: en.call,
  nodes: en.nodes,
  node: en.node,
  size: en.size,
  empty: en.empty,
  each: en.each,
  on: XD,
  attr: ID,
  attrTween: RD,
  style: s3,
  styleTween: u3,
  text: f3,
  textTween: v3,
  remove: ZD,
  tween: _D,
  delay: LD,
  duration: FD,
  ease: HD,
  easeVarying: qD,
  end: m3,
  [Symbol.iterator]: en[Symbol.iterator]
};
function w3(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var b3 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: w3
};
function k3(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function _3(e) {
  var t, n;
  e instanceof cn ? (t = e._id, e = e._name) : (t = bg(), (n = b3).time = Nu(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && fs(l, e, t, u, s, n || k3(l, t));
  return new cn(i, this._parents, e, t);
}
ki.prototype.interrupt = wD;
ki.prototype.transition = _3;
const Zi = (e) => () => e;
function $3(e, {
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
function Io(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function E3(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function x3() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function qf() {
  return this.__zoom || Tu;
}
function S3(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function C3() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function N3(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function I3() {
  var e = E3, t = x3, n = N3, i = S3, o = C3, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = dD, u = Eu("start", "zoom", "end"), c, d, p, h = 500, g = 150, b = 0, y = 10;
  function E(k) {
    k.property("__zoom", qf).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", z).on("touchmove.zoom", R).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(k, I, x, P) {
    var L = k.selection ? k.selection() : k;
    L.property("__zoom", qf), k !== L ? N(k, I, x, P) : L.interrupt().each(function() {
      $(this, arguments).event(P).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, E.scaleBy = function(k, I, x, P) {
    E.scaleTo(k, function() {
      var L = this.__zoom.k, U = typeof I == "function" ? I.apply(this, arguments) : I;
      return L * U;
    }, x, P);
  }, E.scaleTo = function(k, I, x, P) {
    E.transform(k, function() {
      var L = t.apply(this, arguments), U = this.__zoom, te = x == null ? m(L) : typeof x == "function" ? x.apply(this, arguments) : x, Q = U.invert(te), le = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(_(S(U, le), te, Q), L, s);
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
      return n(Tu.translate(Q[0], Q[1]).scale(te.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), U, s);
    }, P, L);
  };
  function S(k, I) {
    return I = Math.max(r[0], Math.min(r[1], I)), I === k.k ? k : new rn(I, k.x, k.y);
  }
  function _(k, I, x) {
    var P = I[0] - x[0] * k.k, L = I[1] - x[1] * k.k;
    return P === k.x && L === k.y ? k : new rn(k.k, P, L);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function N(k, I, x, P) {
    k.on("start.zoom", function() {
      $(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      $(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, te = $(L, U).event(P), Q = t.apply(L, U), le = x == null ? m(Q) : typeof x == "function" ? x.apply(L, U) : x, Z = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), ie = L.__zoom, ne = typeof I == "function" ? I.apply(L, U) : I, ee = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
      return function(X) {
        if (X === 1) X = ne;
        else {
          var W = ee(X), ce = Z / W[2];
          X = new rn(ce, le[0] - W[0] * ce, le[1] - W[1] * ce);
        }
        te.zoom(null, X);
      };
    });
  }
  function $(k, I, x) {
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
      u.call(
        k,
        this.that,
        new $3(k, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: u
        }),
        I
      );
    }
  };
  function M(k, ...I) {
    if (!e.apply(this, arguments)) return;
    var x = $(this, I).event(k), P = this.__zoom, L = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, i.apply(this, arguments)))), U = yn(k);
    if (x.wheel)
      (x.mouse[0][0] !== U[0] || x.mouse[0][1] !== U[1]) && (x.mouse[1] = P.invert(x.mouse[0] = U)), clearTimeout(x.wheel);
    else {
      if (P.k === L) return;
      x.mouse = [U, P.invert(U)], fr(this), x.start();
    }
    Io(k), x.wheel = setTimeout(te, g), x.zoom("mouse", n(_(S(P, L), x.mouse[0], x.mouse[1]), x.extent, s));
    function te() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...I) {
    if (p || !e.apply(this, arguments)) return;
    var x = k.currentTarget, P = $(this, I, !0).event(k), L = _n(k.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = yn(k, x), te = k.clientX, Q = k.clientY;
    BR(k.view), Ga(k), P.mouse = [U, this.__zoom.invert(U)], fr(this), P.start();
    function le(ie) {
      if (Io(ie), !P.moved) {
        var ne = ie.clientX - te, ee = ie.clientY - Q;
        P.moved = ne * ne + ee * ee > b;
      }
      P.event(ie).zoom("mouse", n(_(P.that.__zoom, P.mouse[0] = yn(ie, x), P.mouse[1]), P.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), VR(ie.view, P.moved), Io(ie), P.event(ie).end();
    }
  }
  function D(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, P = yn(k.changedTouches ? k.changedTouches[0] : k, this), L = x.invert(P), U = x.k * (k.shiftKey ? 0.5 : 2), te = n(_(S(x, U), P, L), t.apply(this, I), s);
      Io(k), a > 0 ? _n(this).transition().duration(a).call(N, te, P, k) : _n(this).call(E.transform, te, P, k);
    }
  }
  function z(k, ...I) {
    if (e.apply(this, arguments)) {
      var x = k.touches, P = x.length, L = $(this, I, k.changedTouches.length === P).event(k), U, te, Q, le;
      for (Ga(k), te = 0; te < P; ++te)
        Q = x[te], le = yn(Q, this), le = [le, this.__zoom.invert(le), Q.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!c);
      c && (c = clearTimeout(c)), U && (L.taps < 2 && (d = le[0], c = setTimeout(function() {
        c = null;
      }, h)), fr(this), L.start());
    }
  }
  function R(k, ...I) {
    if (this.__zooming) {
      var x = $(this, I).event(k), P = k.changedTouches, L = P.length, U, te, Q, le;
      for (Io(k), U = 0; U < L; ++U)
        te = P[U], Q = yn(te, this), x.touch0 && x.touch0[2] === te.identifier ? x.touch0[0] = Q : x.touch1 && x.touch1[2] === te.identifier && (x.touch1[0] = Q);
      if (te = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ie = x.touch0[1], ne = x.touch1[0], ee = x.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, W = (W = ee[0] - ie[0]) * W + (W = ee[1] - ie[1]) * W;
        te = S(te, Math.sqrt(X / W)), Q = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + ee[0]) / 2, (ie[1] + ee[1]) / 2];
      } else if (x.touch0) Q = x.touch0[0], le = x.touch0[1];
      else return;
      x.zoom("touch", n(_(te, Q, le), x.extent, s));
    }
  }
  function J(k, ...I) {
    if (this.__zooming) {
      var x = $(this, I).event(k), P = k.changedTouches, L = P.length, U, te;
      for (Ga(k), p && clearTimeout(p), p = setTimeout(function() {
        p = null;
      }, h), U = 0; U < L; ++U)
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
    var k = u.on.apply(u, arguments);
    return k === u ? E : k;
  }, E.clickDistance = function(k) {
    return arguments.length ? (b = (k = +k) * k, E) : Math.sqrt(b);
  }, E.tapDistance = function(k) {
    return arguments.length ? (y = +k, E) : y;
  }, E;
}
const kg = Symbol("MiniMapSlots"), M3 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], T3 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, O3 = /* @__PURE__ */ Ce({
  ...T3,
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
    const n = e, i = Tt(kg), o = Dl(), r = De(() => o.style ?? {});
    function s(d) {
      t("click", d);
    }
    function a(d) {
      t("dblclick", d);
    }
    function l(d) {
      t("mouseenter", d);
    }
    function u(d) {
      t("mousemove", d);
    }
    function c(d) {
      t("mouseleave", d);
    }
    return (d, p) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (w(), C(de, { key: 0 }, [
      f(i)[`node-${n.type}`] ? (w(), ue(kn(f(i)[`node-${n.type}`]), Sw(Ho({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (w(), C("rect", Ho({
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
        onMousemove: u,
        onMouseleave: c
      }), null, 16, M3))
    ], 64)) : Y("", !0);
  }
}), A3 = ["width", "height", "viewBox", "aria-labelledby"], R3 = ["id"], D3 = ["d", "fill", "stroke", "stroke-width"], P3 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, L3 = /* @__PURE__ */ Ce({
  ...P3,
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
    const n = rp(), i = Dl(), o = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: u, dimensions: c, emits: d, d3Selection: p, d3Zoom: h, getNodesInitialized: g } = Ue(), b = G();
    an(kg, n);
    const y = De(() => {
      var L;
      return e.width ?? ((L = i.style) == null ? void 0 : L.width) ?? o;
    }), E = De(() => {
      var L;
      return e.height ?? ((L = i.style) == null ? void 0 : L.height) ?? r;
    }), S = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", _ = q(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), m = q(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), N = q(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), $ = q(() => iu(g.value.filter((L) => !L.hidden))), T = q(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: c.value.width / l.value.zoom,
      height: c.value.height / l.value.zoom
    })), M = q(
      () => g.value && g.value.length ? qx($.value, T.value) : T.value
    ), A = q(() => {
      const L = M.value.width / y.value, U = M.value.height / E.value;
      return Math.max(L, U);
    }), D = q(() => {
      const L = A.value * y.value, U = A.value * E.value, te = e.offsetScale * A.value;
      return {
        offset: te,
        x: M.value.x - (L - M.value.width) / 2 - te,
        y: M.value.y - (U - M.value.height) / 2 - te,
        width: L + te * 2,
        height: U + te * 2
      };
    }), z = q(() => !D.value.x || !D.value.y ? "" : `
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
    ap(
      (L) => {
        if (b.value) {
          const U = _n(b.value), te = (Z) => {
            if (Z.sourceEvent.type !== "wheel" || !p.value || !h.value)
              return;
            const ie = Z.sourceEvent.ctrlKey && ii() ? 10 : 1, ne = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, ee = l.value.zoom * 2 ** (ne * ie);
            h.value.scaleTo(p.value, ee);
          }, Q = (Z) => {
            if (Z.sourceEvent.type !== "mousemove" || !p.value || !h.value)
              return;
            const ie = A.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ne = {
              x: l.value.x - Z.sourceEvent.movementX * ie,
              y: l.value.y - Z.sourceEvent.movementY * ie
            }, ee = [
              [0, 0],
              [c.value.width, c.value.height]
            ], X = Tu.translate(ne.x, ne.y).scale(l.value.zoom), W = h.value.constrain()(X, ee, u.value);
            h.value.transform(p.value, W);
          }, le = I3().wheelDelta((Z) => fl(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? Q : () => {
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
      const te = { event: L, node: U, connectedEdges: An([U], a.value) };
      d.miniMapNodeClick(te), t("nodeClick", te);
    }
    function k(L, U) {
      const te = { event: L, node: U, connectedEdges: An([U], a.value) };
      d.miniMapNodeDoubleClick(te), t("nodeDblclick", te);
    }
    function I(L, U) {
      const te = { event: L, node: U, connectedEdges: An([U], a.value) };
      d.miniMapNodeMouseEnter(te), t("nodeMouseenter", te);
    }
    function x(L, U) {
      const te = { event: L, node: U, connectedEdges: An([U], a.value) };
      d.miniMapNodeMouseMove(te), t("nodeMousemove", te);
    }
    function P(L, U) {
      const te = { event: L, node: U, connectedEdges: An([U], a.value) };
      d.miniMapNodeMouseLeave(te), t("nodeMouseleave", te);
    }
    return (L, U) => (w(), ue(f(Fh), {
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
          }, j(L.ariaLabel), 9, R3)) : Y("", !0),
          (w(!0), C(de, null, Oe(f(g), (te) => (w(), ue(O3, {
            id: te.id,
            key: te.id,
            f: "",
            position: te.computedPosition,
            dimensions: te.dimensions,
            selected: te.selected,
            dragging: te.dragging,
            style: Ge(te.style),
            class: _e(N.value(te)),
            color: _.value(te),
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
          }, null, 8, D3)
        ], 8, A3))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), B3 = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, V3 = { class: "wf-palette-scroll" }, F3 = {
  key: 0,
  class: "wf-palette-loading"
}, z3 = ["id"], H3 = { class: "wf-palette-ico wf-palette-ico--note" }, U3 = { class: "wf-palette-ico wf-palette-ico--note" }, q3 = { class: "wf-palette-count" }, W3 = ["id"], j3 = { class: "wf-palette-count" }, G3 = { class: "wf-palette-item-body" }, Y3 = { class: "wf-palette-item-t" }, X3 = {
  key: 0,
  class: "wf-palette-item-s"
}, K3 = /* @__PURE__ */ Ce({
  __name: "Palette",
  props: {
    items: {},
    loading: { type: Boolean },
    errors: {}
  },
  emits: ["place", "place-note", "place-frame"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(/* @__PURE__ */ new Set(["Tools", "Destinations", "Notes"])), s = q(() => o.value.trim().length > 0);
    function a(_) {
      return s.value || !r.value.has(_);
    }
    const l = q(() => hO(n.items, o.value, Aw));
    function u(_) {
      const m = new Set(r.value);
      m.has(_) ? m.delete(_) : m.add(_), r.value = m;
    }
    function c(_) {
      return `palette-group-${_.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = G(/* @__PURE__ */ new Set());
    function p(_, m) {
      return `${_}::${m}`;
    }
    function h(_, m) {
      return s.value || d.value.has(p(_, m));
    }
    function g(_, m) {
      const N = p(_, m), $ = new Set(d.value);
      $.has(N) ? $.delete(N) : $.add(N), d.value = $;
    }
    function b(_) {
      if (_.items.length < cO)
        return _.items.map((N) => ({ kind: "item", key: N.paletteId, item: N }));
      const m = [];
      for (const N of fO(_.items)) {
        const $ = h(_.cat, N.module);
        if (m.push({ kind: "sub", key: `s:${N.module}`, module: N.module, count: N.items.length, open: $ }), $) for (const T of N.items) m.push({ kind: "item", key: `${N.module}:${T.paletteId}`, item: T });
      }
      return m;
    }
    function y(_, m) {
      _.dataTransfer && (_.dataTransfer.setData("application/wf-item", m.paletteId), _.dataTransfer.effectAllowed = "copy");
    }
    function E(_) {
      _.dataTransfer && (_.dataTransfer.setData("application/wf-item", "note:new"), _.dataTransfer.effectAllowed = "copy");
    }
    function S(_) {
      _.dataTransfer && (_.dataTransfer.setData("application/wf-item", "frame:new"), _.dataTransfer.effectAllowed = "copy");
    }
    return (_, m) => (w(), C("div", B3, [
      V(f(bp), { class: "wf-palette-search" }, {
        default: ae(() => [
          V(f(kp), null, {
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
      v("div", V3, [
        e.loading ? (w(), C("div", F3, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          m[3] || (m[3] = v("span", null, "Loading the catalog…", -1))
        ])) : Y("", !0),
        (w(!0), C(de, null, Oe(e.loading ? [] : l.value, (N) => (w(), C("div", {
          key: N.cat,
          class: "wf-palette-group"
        }, [
          N.cat === "Notes" ? (w(), C(de, { key: 0 }, [
            V(f(ye), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(N.cat),
              "aria-controls": c(N.cat),
              onClick: ($) => u(N.cat)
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
              id: c(N.cat)
            }, [
              V(f(ye), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[1] || (m[1] = ($) => i("place-note")),
                onDragstart: E
              }, {
                default: ae(() => [
                  v("span", H3, [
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
                onClick: m[2] || (m[2] = ($) => i("place-frame")),
                onDragstart: S
              }, {
                default: ae(() => [
                  v("span", U3, [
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
            ], 8, z3)) : Y("", !0)
          ], 64)) : (w(), C(de, { key: 1 }, [
            V(f(ye), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(N.cat),
              "aria-controls": c(N.cat),
              onClick: ($) => u(N.cat)
            }, {
              default: ae(() => [
                V(f(se), {
                  icon: a(N.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, j(N.cat), 1),
                v("span", q3, j(N.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(N.cat) ? (w(), C("div", {
              key: 0,
              id: c(N.cat)
            }, [
              (w(!0), C(de, null, Oe(b(N), ($) => (w(), C(de, {
                key: $.key
              }, [
                $.kind === "sub" ? (w(), ue(f(ye), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": $.open,
                  onClick: (T) => g(N.cat, $.module)
                }, {
                  default: ae(() => [
                    V(f(se), {
                      icon: $.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, j($.module), 1),
                    v("span", j3, j($.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (w(), ue(f(ye), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (T) => i("place", $.item),
                  onDragstart: (T) => y(T, $.item)
                }, {
                  default: ae(() => [
                    v("span", {
                      class: _e(["wf-palette-ico", `wf-palette-ico--${$.item.kind}`])
                    }, [
                      V(f(se), {
                        icon: $.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", G3, [
                      v("span", Y3, j($.item.title), 1),
                      $.item.subtitle ? (w(), C("span", X3, j($.item.subtitle), 1)) : Y("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, W3)) : Y("", !0)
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
function Z3(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const J3 = {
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
function Q3(e, t = []) {
  const n = new Map(t.map((r) => [r.engine_node_id, r]));
  function i(r) {
    const s = /* @__PURE__ */ new Set();
    let a = n.get(r);
    for (; a && !s.has(a.engine_node_id); ) {
      s.add(a.engine_node_id);
      const l = a.title.trim();
      if (l && !Ev(l)) return l;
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
    let l = J3[r.type] || "Activity recorded";
    if (r.type === "node.updated") {
      const u = typeof a.status == "string" ? a.status : "", c = tb(u);
      l = u === "waiting" ? "Waiting" : c === "idle" ? "Updated" : c.charAt(0).toUpperCase() + c.slice(1);
    }
    if (r.type === "flow.failed") {
      const u = Hl({ status: "failed", error: typeof a.error == "string" ? a.error : void 0 });
      u && (l += `: ${u}`);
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
const eP = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, tP = { class: "wf-run-section-h" }, nP = {
  key: 0,
  class: "wf-panel-note"
}, oP = {
  key: 3,
  class: "wf-panel-hint"
}, iP = {
  key: 4,
  class: "wf-timeline-list"
}, rP = ["title", "onClick"], sP = { class: "wf-timeline-head" }, aP = { class: "wf-timeline-type" }, lP = { class: "wf-timeline-when" }, uP = { class: "wf-timeline-outcome" }, cP = {
  key: 1,
  class: "wf-timeline-static"
}, dP = { class: "wf-timeline-head" }, fP = { class: "wf-timeline-type" }, pP = { class: "wf-timeline-when" }, hP = { class: "wf-timeline-outcome" }, vP = /* @__PURE__ */ Ce({
  __name: "RunTimeline",
  props: {
    workflowId: {},
    runId: {},
    nodeHeaders: {}
  },
  emits: ["select-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(!1), s = G(""), a = G(!1), l = G(null);
    async function u(c = !0) {
      c ? (o.value = !0, s.value = "", a.value = !1, l.value = null) : r.value = !0;
      try {
        const d = c ? 0 : l.value?.next_offset ?? 0, p = await lb(n.workflowId, n.runId, 100, d);
        !c && l.value && (p.events = [...l.value.events, ...p.events]), l.value = p;
      } catch (d) {
        a.value = gp(d), a.value ? l.value = null : s.value = We(d, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        o.value = !1, r.value = !1;
      }
    }
    return Ne(() => [n.workflowId, n.runId], () => {
      u();
    }), je(() => {
      u();
    }), (c, d) => (w(), C("section", eP, [
      v("div", tP, [
        V(f(se), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        d[2] || (d[2] = v("span", null, "Timeline", -1))
      ]),
      d[5] || (d[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      o.value ? (w(), C("div", nP, [
        V(f(xt), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        d[3] || (d[3] = v("span", null, "Loading timeline…", -1))
      ])) : a.value ? (w(), ue($p, { key: 1 })) : s.value ? (w(), ue(f(Xe), {
        key: 2,
        severity: "error",
        closable: !1
      }, {
        default: ae(() => [
          me(j(s.value) + " ", 1),
          V(f(ye), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: d[0] || (d[0] = (p) => u())
          })
        ]),
        _: 1
      })) : l.value?.events.length ? (w(), C("ol", iP, [
        (w(!0), C(de, null, Oe(f(Q3)(l.value.events, e.nodeHeaders), (p) => (w(), C("li", {
          key: p.key,
          class: _e(["wf-timeline-event", { "is-link": !!p.defNodeId }])
        }, [
          p.defNodeId ? (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-timeline-btn",
            title: `Focus ${p.title} on canvas`,
            onClick: (h) => i("select-node", p.defNodeId)
          }, [
            v("div", sP, [
              v("span", aP, j(p.title), 1),
              V(f(se), {
                icon: "tabler:focus-2",
                class: "wf-timeline-go",
                "aria-hidden": "true"
              })
            ]),
            v("span", lP, j(f(Gt)(p.occurredAt)), 1),
            v("p", uP, j(p.outcome), 1)
          ], 8, rP)) : (w(), C("div", cP, [
            v("div", dP, [
              v("span", fP, j(p.title), 1)
            ]),
            v("span", pP, j(f(Gt)(p.occurredAt)), 1),
            v("p", hP, j(p.outcome), 1)
          ]))
        ], 2))), 128))
      ])) : (w(), C("p", oP, "No activity was recorded for this run.")),
      l.value?.next_offset != null ? (w(), ue(f(ye), {
        key: 5,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: d[1] || (d[1] = (p) => u(!1))
      }, {
        default: ae(() => [
          r.value ? Y("", !0) : (w(), ue(f(se), {
            key: 0,
            icon: "tabler:plus",
            "aria-hidden": "true"
          })),
          d[4] || (d[4] = v("span", null, "Load more activity", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])) : Y("", !0)
    ]));
  }
}), gP = { class: "wf-panel wf-panel--run" }, mP = { class: "wf-panel-hdr wf-panel-hdr--run" }, yP = { class: "wf-panel-how" }, wP = { key: 0 }, bP = { class: "wf-run-actions" }, kP = { class: "wf-run-actions" }, _P = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, $P = { class: "wf-panel-label" }, EP = {
  key: 0,
  class: "wf-run-status"
}, xP = {
  key: 0,
  class: "wf-run-timing"
}, SP = {
  key: 1,
  class: "wf-run-actions"
}, CP = {
  key: 2,
  class: "wf-panel-note"
}, NP = {
  key: 0,
  class: "wf-run-fail"
}, IP = { class: "wf-run-fail-h" }, MP = {
  key: 0,
  class: "wf-run-fail-code"
}, TP = {
  key: 1,
  class: "wf-run-fail-note"
}, OP = {
  key: 1,
  class: "wf-pin-bar"
}, AP = { class: "wf-pin-bar-txt" }, RP = { key: 0 }, DP = {
  key: 5,
  class: "wf-run-trace"
}, PP = { class: "wf-run-section-h" }, LP = { class: "wf-panel-hint" }, BP = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, VP = { key: 0 }, FP = {
  key: 1,
  class: "wf-run-tool-id"
}, zP = {
  key: 6,
  class: "wf-panel-hint"
}, Wf = /* @__PURE__ */ Ce({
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
    function u(k) {
      return k && typeof k == "object" && !Array.isArray(k) ? k : {};
    }
    function c(k) {
      return typeof k == "string" ? k.trim() : "";
    }
    function d(k) {
      return c(u(k).registry_id);
    }
    function p(k) {
      const I = u(k);
      return a.value[d(k)] || c(I.title) || c(I.name) || "Tool";
    }
    function h(k) {
      return c(u(k).name);
    }
    async function g(k, I) {
      const x = [...new Set(k.flatMap((P) => P.toolCalls.map(d).filter(Boolean)))];
      if (x.length)
        try {
          const { data: P } = await vo.get(`/api/v1/agents/tools?ids=${encodeURIComponent(x.join(","))}`);
          if (I !== l) return;
          const L = {}, U = Array.isArray(P?.tools) ? P.tools : [];
          for (const te of U) {
            const Q = c(te?.id), le = c(te?.title);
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
          const x = await Wl(n.workflowId, n.run.run_id, I.id), P = yp(x, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (k !== l) return;
          r.value = P, g(P.agentActions, k);
        } catch {
          s.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ne([() => n.run.run_id, () => n.node?.id, () => n.nodeStatus], b, { immediate: !0 }), je(() => {
      jr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const y = q(() => tt(n.node?.title, n.node?.ref) || "Step"), E = q(() => {
      const k = r.value?.timing.durationMs;
      return k != null ? Ul(k) : "";
    }), S = q(() => {
      const k = r.value?.output;
      return k ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), _ = q(() => {
      const k = r.value;
      return !!k && (k.input != null || S.value != null || k.error != null || k.agentActions.length > 0);
    }), m = q(() => {
      const k = n.run.step_data_retention_days, I = Date.parse(n.run.finished_at ?? "");
      return k != null && Number.isFinite(I) && Date.now() - I > k * 864e5;
    }), N = q(() => {
      const k = r.value;
      return k ? k.dataUnavailable || m.value && !_.value : !1;
    }), $ = q(() => S.value != null), T = q(() => Lo(n.run.flow_ref?.version ?? 0)), M = G("overview"), A = G(!1), D = G("");
    function z(k) {
      const I = vr(k);
      return I === "ok" ? "success" : I === "error" ? "danger" : "info";
    }
    function R() {
      n.answerRoute && up.navigate(n.answerRoute);
    }
    async function J() {
      if (!A.value) {
        A.value = !0, D.value = "";
        try {
          Kr(Z3(n.run.run_id), await ub(n.workflowId, n.run.run_id));
        } catch {
          D.value = "Couldn’t download the run details. Try again.";
        } finally {
          A.value = !1;
        }
      }
    }
    return (k, I) => (w(), C("aside", gP, [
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
      v("div", mP, [
        V(f(se), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        I[6] || (I[6] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", yP, [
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
          e.run.finished_at ? (w(), C("span", wP, " · finished " + j(f(Gt)(e.run.finished_at)), 1)) : Y("", !0),
          I[7] || (I[7] = me(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", bP, [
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
            I[8] || (I[8] = v("span", null, "Re-run with same input", -1))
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
            I[9] || (I[9] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", kP, [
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
            I[10] || (I[10] = v("span", null, "Download run details", -1))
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
      V(f(mb), {
        value: M.value,
        "onUpdate:value": I[3] || (I[3] = (x) => M.value = x),
        class: "wf-run-tabs"
      }, {
        default: ae(() => [
          V(f(gb), { "aria-label": "Run inspector sections" }, {
            default: ae(() => [
              V(f(hc), { value: "overview" }, {
                default: ae(() => [...I[11] || (I[11] = [
                  me("Overview", -1)
                ])]),
                _: 1
              }),
              V(f(hc), { value: "timeline" }, {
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
      M.value === "timeline" ? (w(), ue(vP, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders,
        onSelectNode: I[4] || (I[4] = (x) => i("select-node", x))
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (w(), C(de, { key: 3 }, [
        v("div", $P, j(y.value), 1),
        e.nodeStatus ? (w(), C("p", EP, [
          V(f($t), {
            class: "wf-run-status-tag",
            severity: z(e.nodeStatus),
            value: f(ao)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          E.value ? (w(), C("span", xP, [
            V(f(se), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            me(j(E.value), 1)
          ])) : Y("", !0)
        ])) : Y("", !0),
        e.nodeStatus === "awaiting" && e.answerRoute ? (w(), C("div", SP, [
          V(f(ye), {
            size: "small",
            onClick: R
          }, {
            default: ae(() => [
              V(f(se), {
                icon: "tabler:inbox",
                "aria-hidden": "true"
              }),
              I[13] || (I[13] = v("span", null, "Answer in Inbox", -1))
            ]),
            _: 1
          })
        ])) : Y("", !0),
        o.value ? (w(), C("div", CP, [
          V(f(xt), {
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
        })) : r.value ? (w(), C(de, { key: 4 }, [
          r.value.error ? (w(), C("div", NP, [
            v("div", IP, [
              V(f(se), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value.error.message), 1)
            ]),
            r.value.error.code ? (w(), C("span", MP, j(r.value.error.code), 1)) : Y("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (w(), ue(Eo, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Y("", !0) : (w(), C("p", TP, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Y("", !0),
          $.value ? (w(), C("div", OP, [
            v("div", AP, [
              v("strong", null, j(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.pinnedOutput ? "Saved locally for inspecting this step while editing. Test runs still execute every step." : "Save this output locally to inspect while editing downstream steps."), 1)
            ]),
            v("button", {
              type: "button",
              class: _e(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: I[5] || (I[5] = (x) => i("toggle-pin", e.node.id, S.value))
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
              I[15] || (I[15] = me("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (w(), C("span", RP, ". Step data is kept for " + j(e.run.step_data_retention_days) + " days.", 1)) : Y("", !0)
            ]),
            _: 1
          })) : Y("", !0),
          r.value.input != null ? (w(), ue(Eo, {
            key: 3,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : Y("", !0),
          $.value ? (w(), ue(Eo, {
            key: 4,
            value: S.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : Y("", !0),
          r.value.agentActions.length ? (w(), C("section", DP, [
            v("div", PP, [
              V(f(se), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              I[16] || (I[16] = v("span", null, "Agent trace", -1))
            ]),
            (w(!0), C(de, null, Oe(r.value.agentActions, (x, P) => (w(), C("div", {
              key: P,
              class: "wf-run-trace-item"
            }, [
              v("p", LP, j(x.toolCalls.length ? `Called ${x.toolCalls.length} tool${x.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              x.toolCalls.length ? (w(), C(de, { key: 0 }, [
                v("ul", BP, [
                  (w(!0), C(de, null, Oe(x.toolCalls, (L, U) => (w(), C("li", { key: U }, [
                    v("strong", null, j(p(L)), 1),
                    h(L) && h(L) !== p(L) ? (w(), C("span", VP, " · " + j(h(L)), 1)) : Y("", !0),
                    d(L) ? (w(), C("code", FP, j(d(L)), 1)) : Y("", !0)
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
          !_.value && !N.value ? (w(), C("p", zP, "This step recorded no input or output in this run.")) : Y("", !0)
        ], 64)) : Y("", !0)
      ], 64)) : (w(), C("p", _P, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), HP = {
  key: 0,
  class: "wf-runs-loading"
}, UP = {
  key: 2,
  class: "wf-sim-note"
}, qP = {
  key: 3,
  class: "wf-runs-body"
}, WP = { class: "wf-runs-summary" }, jP = { class: "wf-runs-count" }, GP = {
  key: 0,
  class: "wf-runs-tallies"
}, YP = {
  key: 0,
  class: "wf-runs-tally wf-runs-tally--error"
}, XP = {
  key: 1,
  class: "wf-runs-tally wf-runs-tally--pending"
}, KP = { class: "wf-runs-list" }, ZP = { class: "wf-runs-status-cell" }, JP = { class: "wf-runs-meta" }, QP = ["title"], e4 = { class: "wf-runs-sub" }, t4 = ["title"], n4 = {
  key: 0,
  class: "wf-runs-dot",
  "aria-hidden": "true"
}, o4 = {
  key: 1,
  class: "wf-runs-origin"
}, i4 = ["title"], r4 = {
  class: "wf-runs-duration",
  title: "Duration"
}, s4 = { class: "wf-runs-ver-cell" }, a4 = /* @__PURE__ */ Ce({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = q(() => nb(n.rows).map((l) => ({
      row: l,
      status: Wo(l),
      ver: Lo(l.flow_ref?.version ?? 0),
      cause: Hl(l),
      origin: ob(l),
      duration: l.started_at && l.finished_at ? Ul(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
    }))), r = q(() => {
      const l = o.value.length;
      let u = 0, c = 0;
      for (const d of o.value)
        vr(d.status) === "error" ? u += 1 : d.status.toLowerCase() === "waiting" && (c += 1);
      return { total: l, failed: u, waiting: c };
    });
    function s(l) {
      const u = vr(l);
      return u === "ok" ? "success" : u === "error" ? "danger" : "info";
    }
    function a(l) {
      l || i("close");
    }
    return (l, u) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        e.loading ? (w(), C("div", HP, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          u[0] || (u[0] = v("span", null, "Loading runs…", -1))
        ])) : e.error ? (w(), ue(f(Xe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (w(), C("div", qP, [
          v("div", WP, [
            v("span", jP, j(r.value.total) + " " + j(r.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            r.value.failed || r.value.waiting ? (w(), C("span", GP, [
              r.value.failed ? (w(), C("span", YP, j(r.value.failed) + " failed", 1)) : Y("", !0),
              r.value.waiting ? (w(), C("span", XP, j(r.value.waiting) + " waiting", 1)) : Y("", !0)
            ])) : Y("", !0)
          ]),
          u[1] || (u[1] = v("div", {
            class: "wf-runs-colhead",
            "aria-hidden": "true"
          }, [
            v("span", null, "Status"),
            v("span", null, "Run"),
            v("span", { class: "wf-runs-colhead-right" }, "Duration"),
            v("span", { class: "wf-runs-colhead-right" }, "Version"),
            v("span")
          ], -1)),
          v("div", KP, [
            (w(!0), C(de, null, Oe(o.value, ({ row: c, status: d, ver: p, cause: h, origin: g, duration: b }) => (w(), ue(f(ye), {
              key: c.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (y) => i("select", c)
            }, {
              default: ae(() => [
                v("span", ZP, [
                  V(f($t), {
                    class: "wf-run-status-tag",
                    severity: s(d),
                    value: f(ao)(d)
                  }, null, 8, ["severity", "value"])
                ]),
                v("span", JP, [
                  v("span", {
                    class: "wf-runs-time",
                    title: c.started_at || c.finished_at || ""
                  }, "Started " + j(f(Gt)(c.started_at || c.finished_at)), 9, QP),
                  v("span", e4, [
                    v("span", {
                      class: "wf-runs-id",
                      title: c.run_id
                    }, j(f(gr)(c.run_id)), 9, t4),
                    g ? (w(), C("span", n4, "·")) : Y("", !0),
                    g ? (w(), C("span", o4, j(g), 1)) : Y("", !0)
                  ]),
                  h ? (w(), C("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: h
                  }, j(h), 9, i4)) : Y("", !0)
                ]),
                v("span", r4, j(b), 1),
                v("span", s4, [
                  V(f($t), {
                    class: "wf-run-version-tag",
                    severity: p.kind === "published" ? "secondary" : "warn",
                    value: p.label,
                    title: p.title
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
        ])) : (w(), C("p", UP, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function l4(e, t) {
  return t == null ? !1 : e > t;
}
function Ya(e, t) {
  return t ?? e.length;
}
function u4(e) {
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
function c4(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function d4(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function f4(e) {
  return e.map((t) => ({ id: t.id, name: d4(t.after || t.before, t.id) }));
}
function p4(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function h4(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const v4 = {
  key: 0,
  class: "wf-runs-loading"
}, g4 = {
  key: 0,
  class: "wf-sim-note"
}, m4 = { key: 0 }, y4 = { key: 1 }, w4 = { class: "wf-vers-list" }, b4 = { class: "wf-vers-meta" }, k4 = { class: "wf-vers-when" }, _4 = {
  key: 0,
  class: "wf-vers-current"
}, $4 = { class: "wf-vers-who" }, E4 = {
  key: 0,
  class: "wf-vers-detail"
}, x4 = {
  key: 0,
  class: "wf-runs-loading"
}, S4 = { class: "wf-vers-detail-h" }, C4 = { class: "wf-vers-detail-title" }, N4 = {
  key: 0,
  class: "wf-sim-note"
}, I4 = {
  key: 1,
  class: "wf-vers-io"
}, M4 = { class: "wf-vers-io-row" }, T4 = { class: "wf-vers-io-row" }, O4 = { class: "wf-vers-io-row" }, A4 = { class: "wf-vers-actions" }, R4 = {
  key: 0,
  class: "wf-vers-compare"
}, D4 = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, P4 = { class: "wf-vers-detail-h" }, L4 = { class: "wf-vers-detail-title" }, B4 = {
  key: 0,
  class: "wf-panel-hint"
}, V4 = /* @__PURE__ */ Ce({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {},
    requireSavedEdits: { type: Function }
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(""), s = G([]), a = G(null), l = G(null), u = G(!1), c = G(""), d = G(null), p = G(null), h = G(!1), g = G(""), b = G(!1), y = G(""), E = _p();
    async function S() {
      o.value = !0, r.value = "";
      try {
        s.value = await Ep(n.workflowId), s.value.length && _(s.value[0].version);
      } catch (I) {
        r.value = We(I, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function _(I) {
      a.value = I, l.value = null, c.value = "", p.value = null, g.value = "", u.value = !0;
      try {
        const x = await xp(n.workflowId, I);
        if (a.value !== I) return;
        l.value = x;
      } catch (x) {
        c.value = We(x, "Couldn’t load this version.");
      } finally {
        a.value === I && (u.value = !1);
      }
    }
    je(S), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, S();
    });
    const m = q(() => s.value[0] ?? null), N = q(() => l4(n.definitionEditSeq, m.value?.def_seq)), $ = q(() => l.value ? u4(l.value.interface) : null), T = q(() => {
      const I = s.value.findIndex((x) => x.version === a.value);
      return I >= 0 ? s.value[I + 1]?.version ?? null : null;
    }), M = q(() => d.value || T.value), A = q(() => s.value.filter((I) => I.version !== a.value)), D = q(() => [
      { label: "previous version", value: null },
      ...A.value.map((I) => ({ label: `v${I.version}`, value: I.version }))
    ]);
    async function z() {
      if (!(a.value == null || M.value == null || h.value)) {
        h.value = !0, g.value = "", p.value = null;
        try {
          const I = Math.min(a.value, M.value), x = Math.max(a.value, M.value);
          p.value = await fb(n.workflowId, I, x);
        } catch (I) {
          g.value = We(I, "Couldn’t load this version diff.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function R(I) {
      if (!b.value) {
        b.value = !0, y.value = "";
        try {
          await n.requireSavedEdits();
          const x = await pb(n.workflowId, I);
          i("restore", x.id, x.title);
        } catch (x) {
          y.value = We(x, "Couldn’t restore this version as a new draft.");
        } finally {
          b.value = !1;
        }
      }
    }
    function J() {
      const I = a.value;
      if (I == null || b.value) return;
      const x = {
        group: "version-restore",
        header: "Restore as new draft",
        message: c4(I),
        rejectLabel: "Cancel",
        rejectProps: { severity: "secondary", outlined: !0 },
        acceptLabel: "Create new draft",
        accept: () => {
          R(I);
        }
      };
      E.require(x);
    }
    function k(I) {
      I || i("close");
    }
    return (I, x) => (w(), C(de, null, [
      V(f(Sp), { group: "version-restore" }),
      V(f(Ut), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": k
      }, {
        default: ae(() => [
          o.value ? (w(), C("div", v4, [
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
                N.value ? (w(), C("span", m4, "Draft has unpublished edits since v" + j(m.value?.version) + ".", 1)) : (w(), C("span", y4, "Draft matches v" + j(m.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", w4, [
                (w(!0), C(de, null, Oe(s.value, (P, L) => (w(), ue(f(ye), {
                  key: P.version,
                  class: _e(["wf-vers-row", P.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (U) => _(P.version)
                }, {
                  default: ae(() => [
                    V(f($t), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${P.version}`
                    }, null, 8, ["value"]),
                    v("span", b4, [
                      v("span", k4, [
                        me(j(f(Gt)(P.created_at)), 1),
                        L === 0 ? (w(), C("span", _4, "Current")) : Y("", !0)
                      ]),
                      v("span", $4, j(P.created_by || "Unknown"), 1)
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
              a.value != null ? (w(), C("section", E4, [
                u.value ? (w(), C("div", x4, [
                  V(f(xt), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${a.value}`
                  }, null, 8, ["aria-label"]),
                  v("span", null, "Loading v" + j(a.value) + "…", 1)
                ])) : c.value ? (w(), ue(f(Xe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: ae(() => [
                    me(j(c.value), 1)
                  ]),
                  _: 1
                })) : l.value && $.value ? (w(), C(de, { key: 2 }, [
                  v("div", S4, [
                    v("span", C4, "v" + j(l.value.version) + " inputs and results", 1),
                    x[2] || (x[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  $.value.empty ? (w(), C("p", N4, "This version does not define expected input, a result, or error details.")) : (w(), C("dl", I4, [
                    v("div", M4, [
                      x[3] || (x[3] = v("dt", null, "In", -1)),
                      v("dd", null, j(f(Xa)($.value.input, $.value.inputCount)), 1)
                    ]),
                    v("div", T4, [
                      x[4] || (x[4] = v("dt", null, "Out", -1)),
                      v("dd", null, j(f(Xa)($.value.output, $.value.outputCount)), 1)
                    ]),
                    v("div", O4, [
                      x[5] || (x[5] = v("dt", null, "Error", -1)),
                      v("dd", null, j(f(Xa)($.value.error, $.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", A4, [
                    A.value.length ? (w(), C("label", R4, [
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
                      disabled: !M.value || h.value,
                      loading: h.value,
                      onClick: z
                    }, {
                      default: ae(() => [
                        h.value ? Y("", !0) : (w(), ue(f(se), {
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
                  p.value ? (w(), C("section", D4, [
                    v("div", P4, [
                      v("span", L4, "Changes from v" + j(p.value.from_version) + " to v" + j(p.value.to_version), 1),
                      x[9] || (x[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(h4)(p.value) ? (w(), C(de, { key: 1 }, [
                      p.value.interface.changes.length ? (w(), ue(f(Xe), {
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
                            (w(!0), C(de, null, Oe(p.value.interface.changes, (P, L) => (w(), C("span", { key: L }, j(f(p4)(P)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Y("", !0),
                      (w(!0), C(de, null, Oe([{ label: "Steps added", rows: p.value.graph.nodes.added }, { label: "Steps removed", rows: p.value.graph.nodes.removed }, { label: "Steps changed", rows: p.value.graph.nodes.changed }, { label: "Connections added", rows: p.value.graph.edges.added }, { label: "Connections removed", rows: p.value.graph.edges.removed }, { label: "Connections changed", rows: p.value.graph.edges.changed }], (P) => Vt((w(), C("div", {
                        key: P.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, j(P.label), 1),
                        (w(!0), C(de, null, Oe(f(f4)(P.rows), (L) => (w(), C("span", {
                          key: L.id
                        }, j(L.name), 1))), 128))
                      ])), [
                        [Mo, P.rows.length]
                      ])), 128))
                    ], 64)) : (w(), C("p", B4, "No input, result, step, or connection changes were recorded."))
                  ])) : Y("", !0)
                ], 64)) : Y("", !0)
              ])) : Y("", !0)
            ], 64)) : (w(), C("p", g4, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), F4 = { class: "wf-sim-hint" }, z4 = {
  key: 1,
  class: "wf-runs-loading",
  role: "status"
}, H4 = { class: "wf-sim-field" }, U4 = {
  key: 1,
  class: "wf-published-run-launcher"
}, q4 = /* @__PURE__ */ Ce({
  __name: "PublishedRunPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(null), r = G({}), s = G(!0), a = G(!1), l = G("");
    let u = 0;
    const c = q(() => JSON.stringify({
      kind: "workflow",
      flow_ref: { kind: "flow", id: n.workflowId, version: n.publishedVersion },
      input: r.value
    }));
    async function d() {
      const h = ++u;
      a.value = !1, l.value = "", r.value = {}, s.value = !0;
      try {
        if (!n.workflowId || !Number.isInteger(n.publishedVersion) || n.publishedVersion < 1)
          throw new Error("Publish this Workflow before running a published version");
        const g = await xp(n.workflowId, n.publishedVersion);
        if (h !== u) return;
        if (g.version !== n.publishedVersion)
          throw new Error("Published version does not match the request");
        o.value = g.input_schema, a.value = !0;
      } catch (g) {
        h === u && (l.value = yb(g, "Could not read the published Workflow"));
      }
    }
    function p(h) {
      h || i("close");
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), rt(() => {
      u += 1;
    }), (h, g) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run published Workflow",
      class: "wf-sim-pop wf-published-run-dialog",
      "onUpdate:visible": p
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
        v("p", F4, " Run published version " + j(e.publishedVersion) + " with the selected account. Follow its progress in Past runs. ", 1),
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
          v("div", H4, [
            g[4] || (g[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
            V(jl, {
              mode: "value",
              schema: o.value,
              "model-value": r.value,
              "reset-key": f(u),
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
          s.value ? (w(), C("div", U4, [
            V(tr, {
              tag: "wc-manual-task-launcher",
              attrs: { target: c.value, parent: e.workflowId, title: "Published Workflow run" }
            }, null, 8, ["attrs"])
          ])) : Y("", !0)
        ], 64)) : (w(), C("div", z4, [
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
}), W4 = { class: "wf-trigger-description" }, j4 = { class: "wf-trigger-body" }, G4 = {
  key: 2,
  class: "wf-trigger-loading"
}, Y4 = /* @__PURE__ */ Ce({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = q(() => UT(n.workflowId, n.publishedVersion)), r = G(!1), s = G("");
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
    return (l, u) => (w(), ue(f(Ut), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(zT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        v("p", W4, j(f(HT)), 1),
        v("div", j4, [
          r.value ? (w(), ue(kn(o.value.tag), Ho({ key: 0 }, o.value.attrs, {
            onClose: u[0] || (u[0] = (c) => i("close"))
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
          })) : (w(), C("div", G4, [
            V(f(xt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading triggers"
            }),
            u[1] || (u[1] = v("span", null, "Loading triggers…", -1))
          ]))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
}), X4 = {
  key: 0,
  class: "wf-callpick-selected"
}, K4 = { class: "wf-callpick-selected-top" }, Z4 = { class: "wf-callpick-badges" }, J4 = { class: "wf-callpick-io" }, Q4 = { class: "wf-callpick-ico" }, e8 = { class: "wf-callpick-main" }, t8 = { class: "wf-callpick-title" }, n8 = { class: "wf-callpick-meta" }, o8 = { key: 0 }, i8 = { key: 1 }, r8 = { class: "wf-callpick-schema" }, s8 = ["title"], a8 = /* @__PURE__ */ Ce({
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
        const y = await Vl({ filter: "published" });
        s.value = y.map((E) => jw(E, {}, [], n.workflowId)).filter((E) => E.callable && !!E.published_version);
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
    const u = q(() => s.value.find((y) => y.id === n.selectedId) || null);
    function c(y) {
      return bu(n.upstreamSchema, y.input_schema);
    }
    function d(y) {
      const E = c(y).status;
      return E === "error" ? "tabler:alert-triangle" : E === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function p(y) {
      const E = c(y);
      return E.status === "error" ? E.message || "Needs mapping" : E.status === "ok" ? "Input matches" : "Input unknown";
    }
    function h(y) {
      return [y.id === n.selectedId && "is-selected", y.is_current && "is-current"];
    }
    function g(y) {
      return y.is_current;
    }
    function b(y) {
      return y.id === n.selectedId;
    }
    return (y, E) => (w(), ue(Ww, {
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
      "is-disabled": g,
      "is-emphasized": b,
      "empty-class": "wf-palette-empty",
      onSelect: E[0] || (E[0] = (S) => i("select", S))
    }, {
      "before-list": ae(() => [
        u.value ? (w(), C("div", X4, [
          v("div", K4, [
            V(f(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, j(u.value.title), 1)
          ]),
          v("div", Z4, [
            V(f($t), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${u.value.published_version}`
            }, null, 8, ["value"]),
            u.value.has_draft_changes ? (w(), ue(f($t), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : Y("", !0)
          ]),
          v("div", J4, [
            v("span", null, [
              E[1] || (E[1] = v("strong", null, "In", -1)),
              me(j(u.value.input_summary), 1)
            ]),
            v("span", null, [
              E[2] || (E[2] = v("strong", null, "Child out", -1)),
              me(j(u.value.output_summary), 1)
            ]),
            E[3] || (E[3] = v("span", null, [
              v("strong", null, "Step out"),
              me("Run details")
            ], -1))
          ])
        ])) : Y("", !0)
      ]),
      row: ae(({ item: S }) => [
        v("span", Q4, [
          V(f(se), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", e8, [
          v("span", t8, j(S.title), 1),
          v("span", n8, [
            S.is_current ? (w(), C("span", o8, "Current")) : Y("", !0),
            v("span", null, "v" + j(S.published_version), 1),
            S.has_draft_changes ? (w(), C("span", i8, "Draft")) : Y("", !0)
          ]),
          v("span", r8, [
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
          class: _e(["wf-callpick-compat", `is-${c(S).status}`]),
          title: p(S)
        }, [
          V(f(se), {
            icon: d(S),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, s8)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), l8 = {
  class: "wf-retries",
  "aria-label": "Retries"
}, u8 = { class: "wf-retry-heading" }, c8 = { class: "wf-panel-hint" }, d8 = { class: "wf-retry-field" }, f8 = { class: "wf-panel-hint" }, p8 = ["for"], h8 = { class: "wf-panel-hint" }, v8 = { class: "wf-retry-field" }, g8 = { class: "wf-panel-hint" }, m8 = { class: "wf-retry-field" }, y8 = { class: "wf-panel-hint" }, w8 = { class: "wf-retry-heading" }, b8 = ["for"], k8 = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, _8 = { class: "wf-panel-hint" }, $8 = /* @__PURE__ */ Ce({
  __name: "RetryPolicyPanel",
  props: {
    node: {},
    execution: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = q(() => n.node.retry_policy || n.execution.retry_policy || void 0), r = q(() => n.execution.retry_policy || void 0), s = q(() => o.value?.maximum_attempts === 0), a = q(() => s.value && !p(n.node.schedule_to_close_timeout || n.execution.schedule_to_close_timeout).trim()), l = ["NotFound", "AlreadyExists", "Invalid", "PermissionDenied", "Unavailable", "Internal", "Canceled", "Conflict", "Timeout", "RateLimited"], u = [
      { field: "initial_interval", label: "Initial interval", default: "1s" },
      { field: "maximum_interval", label: "Maximum interval", default: "100 × initial interval" }
    ], c = [
      { field: "start_to_close_timeout", label: "Per-attempt timeout" },
      { field: "schedule_to_close_timeout", label: "Total window" }
    ];
    function d(g, b) {
      const y = { ...o.value, [g]: b };
      b === void 0 && delete y[g], i("update-node", { retry_policy: y });
    }
    function p(g) {
      return typeof g == "number" ? `${g}ms` : String(g ?? "");
    }
    function h(g) {
      return g.target.value.trim();
    }
    return (g, b) => (w(), C("section", l8, [
      v("div", u8, [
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
      v("p", c8, j(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (w(), C(de, { key: 0 }, [
        v("div", d8, [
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
          v("p", f8, "Block default: " + j(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (w(), C(de, null, Oe(u, (y) => v("div", {
          key: y.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${y.field}`
          }, j(y.label), 9, p8),
          V(f(ct), {
            id: `wf-retry-${y.field}`,
            class: "wf-input",
            "model-value": p(o.value[y.field]),
            "aria-label": y.label,
            placeholder: y.default,
            onChange: (E) => d(y.field, h(E) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", h8, "Block default: " + j(p(r.value?.[y.field]) || (r.value ? y.default : "no policy")), 1)
        ])), 64)),
        v("div", v8, [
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
          v("p", g8, "Block default: " + j(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", m8, [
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
          v("p", y8, "Block default: " + j(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : Y("", !0),
      (w(), C(de, null, Oe(c, (y) => v("div", {
        key: y.field,
        class: "wf-retry-field"
      }, [
        v("div", w8, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${y.field}`
          }, j(y.label), 9, b8),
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
          "model-value": p(e.node[y.field] || e.execution[y.field]),
          "aria-label": y.label,
          "aria-required": y.field === "schedule_to_close_timeout" && s.value,
          invalid: y.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: (E) => i("update-node", { [y.field]: h(E) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        y.field === "schedule_to_close_timeout" && a.value ? (w(), C("p", k8, "A zero attempt limit requires a positive total window.")) : Y("", !0),
        v("p", _8, "Block default: " + j(p(e.execution[y.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), E8 = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", x8 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", S8 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", C8 = "How many items run at the same time. Default 8.", N8 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", I8 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", M8 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function T8(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function O8(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function A8(e) {
  return "config" in e;
}
const Ji = "The assistant couldn’t draft these settings.";
async function R8(e) {
  let t;
  try {
    t = (await vo.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: eo(o, Ji) } : wp(i) === 404 ? { error: vc, unavailable: !0 } : o ? { error: eo(o, Ji) } : { error: i instanceof Error && i.message ? i.message : Ji };
  }
  if (!t || typeof t != "object") return { error: vc, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: eo(n, Ji) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const D8 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, P8 = ["for"], L8 = { class: "wf-config-assist__compose" }, B8 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, V8 = { class: "wf-config-assist__preview-head" }, F8 = {
  key: 0,
  class: "wf-config-assist__notes"
}, z8 = { class: "wf-config-assist__changes" }, H8 = {
  key: 0,
  class: "wf-config-assist__before"
}, U8 = { class: "wf-config-assist__after" }, q8 = { class: "wf-config-assist__actions" }, Ka = "This step changed while the draft was being prepared. Review the current settings and draft again.", _g = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = G(""), r = G(!1), s = G(""), a = G(""), l = G(null), u = G(null), c = G(null), d = G(!1);
    let p = 0, h = "";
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
    const b = q(() => g([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), y = q(() => u.value || n.configSchema || {}), E = q(() => g(n.currentConfig)), S = q(() => g([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function _() {
      const I = r.value || l.value !== null;
      p += 1, h = "", o.value = "", r.value = !1, s.value = I ? Ka : "", a.value = "", l.value = null, u.value = null, c.value = null, d.value = !1;
    }
    Ne(b, _, { flush: "sync" }), Ne(E, (I) => {
      if (h && I === h) {
        h = "";
        return;
      }
      const x = r.value || l.value !== null;
      p += 1, r.value = !1, l.value = null, a.value = "", c.value = null, d.value = !1, x && (s.value = Ka);
    }, { flush: "sync" }), rt(() => {
      p += 1;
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
    function $(I) {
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
    const T = q(() => Array.from(/* @__PURE__ */ new Set([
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
      const x = ++p, P = S.value;
      s.value = "", d.value = !1;
      const L = await R8({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: I,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (x === p) {
        if (P !== S.value) {
          r.value = !1, l.value = null, a.value = "", s.value = Ka;
          return;
        }
        if (r.value = !1, !A8(L)) {
          s.value = L.error, l.value = null, a.value = "";
          return;
        }
        L.configSchema && (u.value = L.configSchema), l.value = D(L.config), a.value = L.notes || "";
      }
    }
    function R() {
      l.value = null, a.value = "", s.value = "";
    }
    function J() {
      if (!l.value) return;
      c.value = { ...n.currentConfig };
      const I = { ...l.value };
      h = g(I), i("accept", I), l.value = null, a.value = "", d.value = !0;
    }
    function k() {
      if (!c.value) return;
      const I = { ...c.value };
      h = g(I), i("undo", I), c.value = null, d.value = !1;
    }
    return (I, x) => (w(), C("section", D8, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, P8),
      v("div", L8, [
        V(f(ql), {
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
      l.value ? (w(), C("div", B8, [
        v("div", V8, [
          x[1] || (x[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, j(T.value.filter((P) => P.changed).length) + " changed", 1)
        ]),
        a.value ? (w(), C("p", F8, j(a.value), 1)) : Y("", !0),
        v("dl", z8, [
          (w(!0), C(de, null, Oe(T.value, (P) => (w(), C("div", {
            key: P.key,
            class: _e({ "is-unchanged": !P.changed })
          }, [
            v("dt", null, j(P.label), 1),
            v("dd", null, [
              P.changed ? (w(), C("span", H8, j($(P.before)), 1)) : Y("", !0),
              v("span", U8, j($(P.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", q8, [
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
function W8(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function $g(e, t = !1) {
  const n = [];
  function i(o, r = "", s = 0) {
    if (s > 10) return;
    const a = Qi(o), l = Qi(a.properties);
    for (const [u, c] of Object.entries(l)) {
      const d = Qi(c), p = r ? `${r}.${u}` : u, h = W8(d), g = typeof d.title == "string" && d.title.trim() ? d.title.trim() : u.replace(/_/g, " ");
      h === "array" ? t && n.push({ path: p, label: g, type: h }) : h === "unknown" && Object.keys(Qi(d.properties)).length ? i(d, p, s + 1) : t || n.push({ path: p, label: g, type: h });
    }
  }
  return i(e), n;
}
function jf(e) {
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
function j8(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function G8(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : j8(s);
  return `${o} ${r} ${a}`;
}
function Y8(e, t = "output") {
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
const X8 = ["aria-label"], K8 = {
  key: 0,
  class: "wf-predicate-row"
}, Z8 = { key: 0 }, J8 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, Q8 = { class: "wf-predicate-advanced" }, Gf = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = q(() => $g(n.schema)), r = G({ field: "", operator: "eq", value: "" }), s = G(!0), a = G("");
    let l = !1;
    const u = q(() => o.value.find((m) => m.path === r.value.field)), c = q(() => jf(u.value?.type || "unknown")), d = q(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), p = q(() => u.value?.type === "number" ? "number" : "text"), h = q(() => {
      const m = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(m) ? m : null;
    });
    function g(m) {
      a.value = m || "";
      const N = Y8(m || "", n.root);
      N && o.value.some(($) => $.path === N.field) ? (r.value = N, s.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, s.value = !m);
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
      const m = G8(r.value, u.value?.type || "unknown", n.root);
      b(m);
    }
    function E(m) {
      r.value.value = m == null ? "" : String(m), y();
    }
    function S(m) {
      r.value.field = m || "";
      const N = jf(u.value?.type || "unknown").map(($) => $.value);
      N.includes(r.value.operator) || (r.value.operator = N[0] || "eq"), r.value.value = "", y();
    }
    function _(m) {
      m && (r.value.operator = m, y());
    }
    return (m, N) => (w(), C("section", {
      class: _e(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (w(), C("div", K8, [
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
            options: c.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": _
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (w(), C("label", Z8, [
          N[6] || (N[6] = v("span", null, "Value", -1)),
          p.value === "number" ? (w(), ue(f(jo), {
            key: 0,
            "model-value": h.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "disabled"])) : (w(), ue(f(ct), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": N[0] || (N[0] = ($) => r.value.value = $),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: y
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Y("", !0)
      ])) : (w(), C("p", J8, "Connect a step with declared output fields to build this visually.")),
      V(f(wb), {
        collapsed: s.value,
        "onUpdate:collapsed": N[3] || (N[3] = ($) => s.value = $),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ae(() => [
          v("div", Q8, [
            V(f(ct), {
              modelValue: a.value,
              "onUpdate:modelValue": N[1] || (N[1] = ($) => a.value = $),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: N[2] || (N[2] = ($) => b(a.value.trim()))
            }, null, 8, ["modelValue"]),
            N[7] || (N[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, X8));
  }
}), eL = { class: "wf-panel-hint" }, tL = { class: "wf-panel-hint" }, nL = { class: "wf-panel-hint" }, oL = { class: "wf-panel-hint" }, iL = { class: "wf-panel-hint" }, rL = { class: "wf-panel-hint" }, sL = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, aL = /* @__PURE__ */ Ce({
  __name: "LogicNodePanel",
  props: {
    workflowId: {},
    node: {},
    upstreamSchema: {},
    combineBranchConflict: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = q(() => n.node?.config || {}), r = G("");
    Ne(() => n.node?.id, () => {
      n.node?.kind === "branch" && (r.value = T8(o.value));
    }, { immediate: !0 });
    function s() {
      i("update-node", { config: O8(o.value, r.value) });
    }
    function a(I) {
      r.value = I, s();
    }
    function l(I) {
      a(typeof I.predicate == "string" ? I.predicate : "");
    }
    const u = G(""), c = G(0);
    Ne(() => n.node?.id, () => {
      u.value = String(o.value.continue_condition || "");
      const I = Number(o.value.max_iterations);
      c.value = Number.isFinite(I) && I > 0 ? I : 0;
    }, { immediate: !0 });
    function d() {
      const I = { ...o.value, continue_condition: u.value.trim() };
      c.value > 0 ? I.max_iterations = Math.round(c.value) : delete I.max_iterations, i("update-node", { config: I });
    }
    function p(I) {
      const x = Number(I);
      c.value = Number.isFinite(x) ? x : 0, d();
    }
    function h(I) {
      u.value = I, d();
    }
    const g = G(""), b = G(8), y = G(!1), E = q(() => $g(n.upstreamSchema, !0)), S = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!Uo(n.node?.kind)) return;
      const I = t2(n.node?.kind, o.value);
      g.value = I.sourceKey, b.value = I.batchSize, y.value = I.continueOnError;
    }, { immediate: !0 });
    function _() {
      i("update-node", n2(o.value, {
        sourceKey: g.value,
        batchSize: b.value,
        continueOnError: y.value
      }));
    }
    function m(I) {
      g.value = I || "", _();
    }
    function N(I) {
      y.value = I, _();
    }
    function $(I) {
      const x = Number(I);
      b.value = Math.max(1, Math.round(Number.isFinite(x) ? x : 1)), _();
    }
    const T = G("wait_all"), M = G("object"), A = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], D = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ne(() => n.node?.id, () => {
      si(n.node?.kind) && (T.value = XC(n.node?.kind, o.value), M.value = KC(o.value));
    }, { immediate: !0 });
    const z = q(
      () => T.value === "wait_all" && n.combineBranchConflict ? QC(n.combineBranchConflict) : ""
    );
    function R() {
      i("update-node", ZC(o.value, T.value, M.value));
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
      V(Gf, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      V(_g, {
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
      V(Gf, {
        "model-value": u.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "schema"]),
      v("p", eL, j(f(E8)), 1),
      x[6] || (x[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      V(f(jo), {
        "model-value": c.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value"]),
      v("p", tL, j(f(x8)), 1)
    ], 64)) : f(Uo)(e.node.kind) ? (w(), C(de, { key: 2 }, [
      v("p", nL, j(f(S8)), 1),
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
        onChange: _
      }, null, 8, ["modelValue"])),
      x[8] || (x[8] = v("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      x[9] || (x[9] = v("div", { class: "wf-panel-label" }, "Batch size", -1)),
      V(f(jo), {
        "model-value": b.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": $
      }, null, 8, ["model-value"]),
      v("p", oL, j(f(C8)), 1),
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
      v("p", iL, j(y.value ? f(N8) : f(I8)), 1)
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
      v("p", rL, j(T.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      z.value ? (w(), C("p", sL, [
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
}), lL = { class: "fm-top" }, uL = {
  key: 0,
  class: "fm-note"
}, cL = {
  key: 1,
  class: "fm-err"
}, dL = {
  key: 2,
  class: "fm-armbar"
}, fL = {
  key: 3,
  class: "fm-contract-missing"
}, pL = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, hL = {
  key: 5,
  class: "fm-cols"
}, vL = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, gL = { class: "fm-col-hd" }, mL = { class: "fm-pills" }, yL = ["aria-expanded", "aria-label", "onClick"], wL = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, bL = ["title", "onClick", "onDragstart"], kL = { class: "fm-pill-name" }, _L = { class: "fm-pill-type" }, $L = {
  key: 0,
  class: "fm-empty"
}, EL = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, xL = { class: "fm-col-hd" }, SL = { class: "fm-raw" }, CL = ["value", "placeholder"], NL = {
  key: 1,
  class: "fm-rows"
}, IL = {
  key: 0,
  class: "fm-empty"
}, ML = ["data-test", "onDragover", "onDragleave", "onDrop"], TL = ["aria-label", "onClick"], OL = { class: "fm-row-name" }, AL = {
  key: 0,
  class: "fm-req"
}, RL = { class: "fm-row-type" }, DL = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, PL = {
  key: 0,
  class: "fm-simple-row"
}, LL = ["value", "aria-label", "onChange"], BL = { value: "" }, VL = ["value"], FL = ["aria-label", "onClick"], zL = {
  key: 1,
  class: "fm-row-body"
}, HL = ["value", "aria-label", "onChange"], UL = {
  key: 0,
  value: "skip"
}, qL = ["onClick"], WL = ["value", "placeholder", "aria-label", "onInput"], jL = ["value", "placeholder", "aria-label", "onInput"], GL = ["aria-label", "onClick"], YL = {
  key: 2,
  class: "fm-empty"
}, XL = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = G([]), r = G(!1), s = G(""), a = G(null), l = G({}), u = G(null), c = G(!1), d = G(!1), p = q(() => n.sourceRoot || "output"), h = q(() => pv(n.sourceSchema, p.value)), g = q(() => DI(n.sourceSchema, p.value)), b = q(() => h.value.length ? h.value : g.value ? [g.value] : []), y = q(() => bi(n.targetSchema)), E = q(() => y.value.length > 0), S = q(() => !!a.value), _ = q(() => {
      const B = /* @__PURE__ */ new Map(), F = (O) => O.forEach((H) => {
        B.set(H.expr, H), H.children.length && F(H.children);
      });
      return F(b.value), B;
    }), m = q(() => {
      const B = [], F = (O) => {
        for (const H of O)
          B.push(H), H.expandable && l.value[H.path] && F(H.children);
      };
      return F(b.value), B;
    }), N = q(() => {
      const B = [], F = (O) => O.forEach((H) => {
        B.push(H), F(H.children);
      });
      return F(b.value), B;
    }), $ = q(() => r.value ? s.value.trim() ? [] : y.value.filter((B) => B.required).map((B) => B.title || B.key) : gu(y.value, o.value)), T = q(() => r.value ? "" : BI(y.value, o.value)), M = q(() => go(n.targetSchema)), A = q(() => M.value ? !E.value && !r.value ? "No mapping needed" : E.value ? T.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), D = q(() => !!T.value || !M.value), z = q(() => d.value ? "" : r.value ? s.value.trim() : kl(o.value));
    function R() {
      if (a.value = null, d.value = !1, !E.value) {
        s.value = yu(n.modelValue), r.value = s.value !== "", o.value = [];
        return;
      }
      const B = _l(n.targetSchema, n.modelValue), F = (n.modelValue || "").trim() ? [] : vv(n.sourceSchema, n.targetSchema, p.value), O = new Map(F.map((H) => [H.key, H]));
      o.value = B.rows.map((H) => O.get(H.key) || H), d.value = F.length > 0, s.value = B.raw, r.value = B.raw !== "";
    }
    Ne(() => n.resetKey, R, { immediate: !0 }), Ne(z, (B) => i("update:modelValue", B)), Ne($, (B) => i("update:missing", B), { immediate: !0 });
    function J(B) {
      return o.value.find((F) => F.key === B) || { key: B, mode: "skip", value: "" };
    }
    function k(B) {
      return (B.mode === "expr" || B.mode === "static") && (B.value ?? "") !== "";
    }
    function I(B) {
      const F = J(B.key);
      if (F.mode !== "expr" || !F.value) return "neutral";
      const O = _.value.get(F.value.trim());
      return O ? VI(O.type, B.type) : "neutral";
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
      B.preventDefault(), u.value = F;
    }
    function ee(B) {
      u.value === B && (u.value = null);
    }
    function X(B, F) {
      B.preventDefault();
      const O = B.dataTransfer?.getData("text/plain") || a.value;
      O && (L(F, O), a.value = null), u.value = null;
    }
    function W() {
      d.value = !1, s.value = kl(o.value), r.value = !0, a.value = null;
    }
    function ce() {
      const B = _l(n.targetSchema, s.value);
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
        const F = `${p.value}.`;
        return B.value.startsWith(F) ? `From ${B.value.slice(F.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const xe = q(() => `{ field: ${p.value}.value }`);
    return (B, F) => (w(), C("div", {
      class: _e(["fm", { "fm--armed": S.value }]),
      onKeydown: Ae
    }, [
      v("div", lL, [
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
      e.assistPending ? (w(), C("p", uL, "Drafting a field mapping…")) : e.assistError ? (w(), C("p", cL, [
        V(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        me(" " + j(e.assistError), 1)
      ])) : Y("", !0),
      S.value ? (w(), C("div", dL, [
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
      e.simple && !M.value ? (w(), C("div", fL, [
        V(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        F[4] || (F[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !E.value && !r.value ? (w(), C("p", pL, " This step takes no input fields, so the connection passes through without a mapping. ")) : (w(), C("div", hL, [
        v("section", vL, [
          v("div", gL, j(e.sourceTitle || "From"), 1),
          v("div", mL, [
            (w(!0), C(de, null, Oe(m.value, (O) => (w(), C("div", {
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
              ], 8, yL)) : (w(), C("span", wL)),
              v("button", {
                type: "button",
                class: _e(["fm-pill", { "is-sel": a.value === O.expr }]),
                draggable: "true",
                title: O.description || O.expr,
                onClick: (H) => x(O.expr),
                onDragstart: (H) => ie(H, O.expr)
              }, [
                v("span", kL, j(O.name), 1),
                v("span", _L, j(O.type), 1)
              ], 42, bL)
            ], 4))), 128)),
            m.value.length ? Y("", !0) : (w(), C("p", $L, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", EL, [
          v("div", xL, j(e.targetTitle || "To"), 1),
          r.value && (!e.simple || c.value) ? (w(), C(de, { key: 0 }, [
            v("label", SL, [
              F[5] || (F[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: xe.value,
                "aria-label": "Mapping expression",
                onInput: be
              }, null, 40, CL)
            ]),
            F[6] || (F[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (w(), C("p", YL, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (w(), C("div", NL, [
            y.value.length ? Y("", !0) : (w(), C("p", IL, "This target takes no input — nothing to map.")),
            (w(!0), C(de, null, Oe(y.value, (O) => (w(), C("div", {
              key: O.key,
              class: _e(["fm-row", {
                "fm-row--needed": O.required && $.value.includes(O.title || O.key),
                "is-drop": u.value === O.key,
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
                v("span", OL, j(O.title), 1),
                O.required ? (w(), C("span", AL, "required")) : Y("", !0),
                v("span", RL, j(O.type || "any"), 1),
                I(O) === "mismatch" ? (w(), C("span", DL, "type?")) : Y("", !0),
                S.value ? (w(), ue(f(se), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, TL),
              e.simple && !c.value ? (w(), C("div", PL, [
                v("select", {
                  class: "fm-simple-value",
                  value: J(O.key).mode === "expr" ? J(O.key).value : "",
                  "aria-label": `Choose a source field for ${O.title}`,
                  onChange: (H) => te(O.key, H.target.value)
                }, [
                  v("option", BL, j(we(J(O.key))), 1),
                  (w(!0), C(de, null, Oe(N.value, (H) => (w(), C("option", {
                    key: H.expr,
                    value: H.expr
                  }, j(H.name), 9, VL))), 128))
                ], 40, LL),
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
                ], 8, FL)) : Y("", !0)
              ])) : (w(), C("div", zL, [
                v("select", {
                  class: "fm-mode",
                  value: J(O.key).mode,
                  "aria-label": `How to fill ${O.title}`,
                  onChange: (H) => Q(O.key, H.target.value)
                }, [
                  F[7] || (F[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  F[8] || (F[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  O.required ? Y("", !0) : (w(), C("option", UL, "Leave empty"))
                ], 40, HL),
                J(O.key).mode === "skip" ? (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (H) => U(O.key)
                }, j(S.value ? "Drop it here" : "Left empty"), 9, qL)) : J(O.key).mode === "static" ? (w(), C("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: J(O.key).value,
                  placeholder: O.description || "value",
                  "aria-label": `${O.title} fixed value`,
                  onInput: (H) => le(O.key, H.target.value)
                }, null, 40, WL)) : (w(), C("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: J(O.key).value,
                  placeholder: a.value || `${p.value}.field`,
                  "aria-label": `${O.title} expression`,
                  onInput: (H) => le(O.key, H.target.value)
                }, null, 40, jL)),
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
                ], 8, GL)) : Y("", !0)
              ]))
            ], 42, ML))), 128))
          ]))
        ])
      ])),
      e.simple && (E.value || r.value) ? (w(), C("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: F[1] || (F[1] = (O) => c.value = !c.value)
      }, j(c.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : E.value && !r.value ? (w(), C("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: W
      }, " Write the whole expression myself ")) : E.value && r.value ? (w(), C("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to fields ")) : Y("", !0),
      e.simple && c.value && E.value && !r.value ? (w(), C("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: W
      }, " Edit the complete expression ")) : Y("", !0),
      e.simple && c.value && E.value && r.value ? (w(), C("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to field mapping ")) : Y("", !0)
    ], 34));
  }
}), Wr = "The assistant couldn’t generate a mapping.", Eg = 11e4;
function xg(e) {
  if (wp(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? eo(t, e instanceof Error && e.message ? e.message : Wr) : e instanceof Error && e.message ? e.message : Wr;
}
async function KL(e, t, n, i, o = {}, r) {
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
    const { data: a } = await vo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: Eg, signal: r });
    return a && a.success === !1 ? { error: eo(a, Wr) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: xg(s) };
  }
}
async function ZL(e, t, n, i, o, r, s, a = {}, l) {
  try {
    const u = {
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
    a.upstreamSample !== void 0 && (u.upstream_sample = a.upstreamSample), a.downstreamSample !== void 0 && (u.downstream_sample = a.downstreamSample);
    const { data: c } = await vo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, u, { timeout: Eg, signal: l });
    return c && c.success === !1 ? { error: eo(c, Wr) } : c?.kind === "mapping" && typeof c.transform == "string" ? { kind: "mapping", transform: c.transform, summary: typeof c.summary == "string" ? c.summary : "" } : c?.kind === "condition" && typeof c.predicate == "string" ? { kind: "condition", predicate: c.predicate, summary: typeof c.summary == "string" ? c.summary : "" } : c?.kind === "failure_route" && typeof c.available == "boolean" && c.source_port === "failed" ? { kind: "failure_route", available: c.available, source_port: "failed", summary: typeof c.summary == "string" ? c.summary : "" } : c?.kind === "insert_node" && typeof c.block_id == "string" && typeof c.block_title == "string" ? { kind: "insert_node", block_id: c.block_id, block_title: c.block_title, summary: typeof c.summary == "string" ? c.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (u) {
    return { error: xg(u) };
  }
}
function JL(e) {
  return "transform" in e && typeof e.transform == "string";
}
function QL(e) {
  return "kind" in e;
}
const e5 = { class: "wf-edge-route" }, t5 = ["title"], n5 = ["title"], o5 = { class: "wf-panel-foot" }, i5 = /* @__PURE__ */ Ce({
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
    const u = q(() => `${n.edge?.id || ""}:${s.value}`);
    function c(g) {
      o.value = g, i("update-edge", { transform: g });
    }
    async function d(g) {
      try {
        const b = await Ja(n.workflowId, 5);
        for (const y of b) {
          const E = await Wl(n.workflowId, y.run_id, g), S = ib(E);
          if (S != null) return S;
        }
      } catch {
      }
      return null;
    }
    async function p() {
      if (!n.edge) return;
      l();
      const g = new AbortController(), b = n.edge.id;
      a = g, r.value = { kind: "loading" };
      const y = await d(n.edge.source_id);
      if (g.signal.aborted || a !== g || n.edge.id !== b) return;
      const E = await KL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        y != null ? { upstreamSample: y } : {},
        g.signal
      );
      g.signal.aborted || a !== g || n.edge.id !== b || (a = null, JL(E) ? (o.value = E.transform, i("update-edge", { transform: E.transform }), r.value = null, s.value++) : r.value = { kind: "error", message: E.error });
    }
    function h() {
      l();
    }
    return rt(l), (g, b) => (w(), C(de, null, [
      b[2] || (b[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", e5, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, j(e.sourceTitle || "Previous step"), 9, t5),
        V(f(se), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, j(e.targetTitle || "Next step"), 9, n5)
      ]),
      b[3] || (b[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      b[4] || (b[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      V(XL, {
        "source-schema": e.edgeUpstreamSchema,
        "target-schema": e.edgeDownstreamSchema,
        "source-root": "output",
        "source-title": e.sourceTitle ? `From ${e.sourceTitle}` : "From previous step",
        "target-title": e.targetTitle ? `Into ${e.targetTitle}` : "Into next step",
        "model-value": o.value,
        "reset-key": u.value,
        "show-assist": "",
        simple: "",
        "assist-pending": r.value?.kind === "loading",
        "assist-error": r.value?.kind === "error" ? r.value.message : "",
        "onUpdate:modelValue": c,
        onAssist: p,
        onCancelAssist: h
      }, null, 8, ["source-schema", "target-schema", "source-title", "target-title", "model-value", "reset-key", "assist-pending", "assist-error"]),
      b[5] || (b[5] = v("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      v("div", o5, [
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
}), r5 = { class: "wf-panel-hdr wf-panel-hdr--note" }, s5 = { class: "wf-panel-hdr-kind" }, a5 = { class: "wf-sr-only" }, l5 = { class: "wf-panel-foot" }, u5 = /* @__PURE__ */ Ce({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = q(() => n.note?.kind === "frame"), r = [...pu], s = q({
      get: () => n.note?.color || "amber",
      set: (l) => i("update-note", { color: l })
    }), a = G("");
    return Ne(() => n.note?.id, () => {
      a.value = n.note?.text || "";
    }, { immediate: !0 }), (l, u) => (w(), C(de, null, [
      v("div", r5, [
        v("span", s5, j(o.value ? "Frame" : "Note"), 1)
      ]),
      V(f(mr), {
        modelValue: s.value,
        "onUpdate:modelValue": u[0] || (u[0] = (c) => s.value = c),
        class: "wf-note-colors",
        options: r,
        "option-label": "key",
        "option-value": "key",
        "aria-label": o.value ? "Frame color" : "Note color"
      }, {
        option: ae(({ option: c }) => [
          v("span", {
            class: _e(["wf-note-color-dot", f(hu)(c.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", a5, j(c.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (w(), C(de, { key: 0 }, [
        u[7] || (u[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        V(f(ct), {
          modelValue: a.value,
          "onUpdate:modelValue": u[1] || (u[1] = (c) => a.value = c),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: u[2] || (u[2] = (c) => i("update-note", { text: a.value })),
          onKeydown: u[3] || (u[3] = nt((c) => i("update-note", { text: a.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        u[8] || (u[8] = v("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (w(), C(de, { key: 1 }, [
        V(f(ql), {
          modelValue: a.value,
          "onUpdate:modelValue": u[4] || (u[4] = (c) => a.value = c),
          class: "wf-textarea",
          rows: "6",
          placeholder: "Write a note… markdown supported",
          "aria-label": "Note text",
          onChange: u[5] || (u[5] = (c) => i("update-note", { text: a.value }))
        }, null, 8, ["modelValue"]),
        u[9] || (u[9] = v("p", { class: "wf-panel-hint" }, "Markdown supported — headings, lists, links, and code.", -1))
      ], 64)),
      v("div", l5, [
        V(f(ye), {
          severity: "danger",
          onClick: u[6] || (u[6] = (c) => i("remove-note"))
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
function c5(e) {
  const t = Gw(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    i.has(r) && (a.required = !0), o[r] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function d5(e) {
  const t = c5(e);
  return t ? { config_schema: t } : null;
}
const f5 = { class: "wf-panel" }, p5 = { class: "wf-panel-hdr-kind" }, h5 = { class: "wf-panel-how" }, v5 = ["aria-selected", "tabindex"], g5 = ["aria-selected", "tabindex"], m5 = ["aria-selected", "tabindex"], y5 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Sample output pinned locally",
  "aria-hidden": "true"
}, w5 = ["aria-selected", "tabindex"], b5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, k5 = { class: "wf-boundary-tag" }, _5 = { class: "wf-panel-hint" }, $5 = {
  key: 0,
  class: "wf-panel-hint"
}, E5 = {
  key: 1,
  class: "wf-mod-panel"
}, x5 = { class: "wf-mod-panel-bar" }, S5 = { class: "wf-mod-panel-title" }, C5 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, N5 = { class: "wf-mod-panel-inner" }, I5 = { class: "wf-panel-label" }, M5 = {
  key: 0,
  class: "wf-panel-hint"
}, T5 = {
  key: 0,
  class: "wf-panel-label"
}, O5 = {
  key: 1,
  class: "wf-panel-hint"
}, A5 = { class: "wf-panel-hint" }, R5 = {
  key: 4,
  class: "wf-ins-card"
}, D5 = ["onClick"], P5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, L5 = { class: "wf-ins-card" }, B5 = { class: "wf-ins-card-title" }, V5 = {
  key: 0,
  class: "wf-ins-card-meta"
}, F5 = {
  key: 1,
  class: "wf-panel-hint"
}, z5 = { class: "wf-ins-card" }, H5 = {
  key: 1,
  class: "wf-panel-hint"
}, U5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, q5 = { class: "wf-pin-bar" }, W5 = { class: "wf-pin-bar-txt" }, j5 = {
  key: 0,
  class: "wf-ins-card"
}, G5 = {
  key: 0,
  class: "wf-pin-err"
}, Y5 = { class: "wf-pin-actions" }, X5 = { class: "wf-ins-card" }, K5 = { class: "wf-ins-card-title" }, Z5 = {
  key: 1,
  class: "wf-panel-hint"
}, J5 = {
  key: 1,
  class: "wf-ins-card"
}, Q5 = { class: "wf-ins-card" }, e6 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, t6 = {
  key: 1,
  class: "wf-ins-card"
}, n6 = { class: "wf-ins-card" }, o6 = { class: "wf-ins-kv" }, i6 = {
  key: 0,
  class: "is-ok"
}, r6 = {
  key: 1,
  class: "is-warn"
}, s6 = {
  key: 0,
  class: "wf-panel-foot"
}, a6 = { class: "wf-panel-hint wf-panel-pinned-note" }, l6 = {
  key: 1,
  class: "wf-panel-foot"
}, u6 = "wc-schema-form", Yf = /* @__PURE__ */ Ce({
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
}`), u = G("");
    function c(O, H) {
      const K = o.indexOf(H);
      if (K < 0) return;
      let pe = -1;
      if (O.key === "ArrowRight" ? pe = (K + 1) % o.length : O.key === "ArrowLeft" ? pe = (K - 1 + o.length) % o.length : O.key === "Home" ? pe = 0 : O.key === "End" && (pe = o.length - 1), pe < 0) return;
      O.preventDefault(), r.value = o[pe], s.value?.querySelectorAll('[role="tab"]')?.[pe]?.focus();
    }
    Ne(() => n.node?.id, () => {
      r.value = "settings", a.value = !1, u.value = "";
    });
    const d = q(() => n.node ? qo(n.node.kind, n.node.ref) : null), p = G({});
    Ne(() => [n.node?.id, n.node?.config], () => {
      p.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function h(O) {
      p.value = O, i("update-node", { config: O });
    }
    const g = q(() => n.node?.kind === "block" && !!n.node.ref), b = q(() => n.node?.ref ? Ds[n.node.ref]?.execution : void 0), y = q(() => g.value && ["function", "tool"].includes(b.value?.kind || "")), E = q(() => g.value && Rw(n.node?.ref)), S = q(() => {
      const O = n.node?.ref || "";
      if (!O) return "";
      const H = O.split(":")[0] || "", K = H.split("."), pe = K[K.length - 1] || H;
      return pe ? `${pe.charAt(0).toUpperCase()}${pe.slice(1)} module` : "";
    }), _ = q(() => !n.node || !g.value ? null : d5(oc(n.node.ref))), m = q(() => n.node?.ref === "kickside.inbox:block.review" && _.value?.config_schema.assignee?.readOnly === !0), N = q(() => m.value && typeof p.value.assignee == "string" && p.value.assignee !== ""), $ = q(() => {
      const O = _.value;
      if (!O || !m.value) return O;
      const H = { ...O.config_schema };
      return delete H.assignee, { config_schema: H };
    });
    function T() {
      if (!N.value) return;
      const O = { ...p.value };
      delete O.assignee, h(O);
    }
    const M = q(() => n.node && g.value ? Dw(n.node.ref) : void 0), A = q(() => Yw($.value, "workflow-extension-node")), D = q(() => Xw($.value, "workflow-extension-node")), z = q(() => {
      const O = D.value && typeof D.value == "object" ? D.value.properties : null;
      return O && typeof O == "object" && !Array.isArray(O) ? Object.keys(O) : [];
    }), R = q(() => Object.fromEntries(
      z.value.filter((O) => p.value[O] !== void 0).map((O) => [O, p.value[O]])
    )), J = q(() => !!n.node && hi(n.node.kind)), k = q(() => !!n.node && (J.value || n.node.pinned === !0 || !!n.node.boundary)), I = q(() => n.node && J.value ? Pw[n.node.kind] : ""), x = q(() => {
      const O = p.value[I.value];
      return O && typeof O == "object" && !Array.isArray(O) ? O : { type: "object", properties: {} };
    }), P = q(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function L(O) {
      I.value && h({ ...p.value, [I.value]: O });
    }
    function U(O) {
      !n.node || !O || typeof O != "object" || Array.isArray(O) || h({ ...p.value, ...O });
    }
    function te(O) {
      if (!A.value || !O || typeof O != "object" || Array.isArray(O)) return;
      const H = A.value.key;
      H in O && h({ ...p.value, [H]: O[H] });
    }
    function Q(O) {
      if (!n.node) return;
      const H = { ...p.value };
      for (const K of z.value) delete H[K];
      Object.assign(H, O), h(H);
    }
    const le = q(() => {
      const O = p.value.flow_ref;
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
    const ie = q(() => {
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
    const W = q(() => X(n.nodeUpstreamSchema)), ce = q(() => {
      if (!n.node) return [];
      const O = n.node.output_schema ?? (n.node.ref ? Ds[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return X(O);
    }), be = q(() => {
      if (!n.node) return [];
      const O = n.node.error_schema ?? (n.node.ref ? Ds[n.node.ref]?.error_schema : void 0) ?? pp;
      return X(O);
    }), Ae = q(() => n.latestRunInput ?? n.upstreamPinnedOutput ?? null), we = q(() => n.hasPinnedOutput ? n.pinnedOutput : n.latestRunOutput ?? null), xe = q(() => (n.nodeOutEdges || []).find((O) => O.portId === "failed" || O.tone === "err") || null);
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
      l.value = JSON.stringify(Object.keys(O).length ? O : { ok: !0 }, null, 2), u.value = "", a.value = !0;
    }
    function F() {
      if (n.node)
        try {
          const O = JSON.parse(l.value);
          u.value = "", a.value = !1, i("toggle-pin", n.node.id, O);
        } catch {
          u.value = "Enter valid JSON to pin test output.";
        }
    }
    return (O, H) => (w(), C("aside", f5, [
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
          class: _e(["wf-panel-hdr", f(dp)(d.value.hueVar)])
        }, [
          H[19] || (H[19] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", p5, j(d.value.label), 1)
        ], 2),
        V(f(ct), {
          modelValue: ne.value,
          "onUpdate:modelValue": H[1] || (H[1] = (K) => ne.value = K),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: ee,
          onKeydown: nt(ee, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", h5, j(d.value.blurb), 1),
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
            onKeydown: H[3] || (H[3] = (K) => c(K, "settings"))
          }, "Settings", 42, v5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "input" && "is-active"]),
            "aria-selected": r.value === "input",
            tabindex: r.value === "input" ? 0 : -1,
            onClick: H[4] || (H[4] = (K) => r.value = "input"),
            onKeydown: H[5] || (H[5] = (K) => c(K, "input"))
          }, "Input", 42, g5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "output" && "is-active"]),
            "aria-selected": r.value === "output",
            tabindex: r.value === "output" ? 0 : -1,
            onClick: H[6] || (H[6] = (K) => r.value = "output"),
            onKeydown: H[7] || (H[7] = (K) => c(K, "output"))
          }, [
            H[20] || (H[20] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (w(), C("span", y5)) : Y("", !0)
          ], 42, m5),
          v("button", {
            type: "button",
            role: "tab",
            class: _e(["wf-ins-tab", r.value === "retries" && "is-active"]),
            "aria-selected": r.value === "retries",
            tabindex: r.value === "retries" ? 0 : -1,
            onClick: H[8] || (H[8] = (K) => r.value = "retries"),
            onKeydown: H[9] || (H[9] = (K) => c(K, "retries"))
          }, "Retries", 42, w5)
        ], 512),
        Vt(v("div", b5, [
          J.value ? (w(), C(de, { key: 0 }, [
            v("div", k5, [
              V(f(se), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              H[21] || (H[21] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            V(jl, {
              mode: "schema",
              "model-value": x.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: P.value,
              onChange: L
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", _5, j(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : Y("", !0),
          g.value ? (w(), C(de, { key: 1 }, [
            m.value ? (w(), C(de, { key: 0 }, [
              H[23] || (H[23] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              N.value ? (w(), C("p", $5, "This step has a saved assignee from an earlier version.")) : Y("", !0),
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
            M.value ? (w(), C("div", E5, [
              v("div", x5, [
                v("span", S5, j(d.value.label) + " Configuration", 1),
                S.value ? (w(), C("span", C5, j(S.value), 1)) : Y("", !0)
              ]),
              v("div", N5, [
                V(tr, {
                  tag: M.value,
                  schema: f(oc)(e.node.ref),
                  config: p.value,
                  onChange: U
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : A.value ? (w(), C(de, { key: 2 }, [
              v("div", I5, j(E.value ? "Fixed input overrides" : A.value.title || "Configuration"), 1),
              E.value ? (w(), C("p", M5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              V(tr, {
                tag: A.value.tag,
                schema: A.value.schema,
                config: p.value,
                attrs: { value: p.value },
                onChange: te
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : Y("", !0),
            !M.value && D.value ? (w(), C(de, { key: 3 }, [
              A.value ? Y("", !0) : (w(), C("div", T5, j(E.value ? "Fixed input overrides" : "Configuration"), 1)),
              E.value && !A.value ? (w(), C("p", O5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              V(_g, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": D.value,
                "current-config": R.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: Q,
                onUndo: Q
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              V(tr, {
                tag: u6,
                schema: D.value,
                config: p.value,
                onChange: U
              }, null, 8, ["schema", "config"])
            ], 64)) : Y("", !0)
          ], 64)) : Y("", !0),
          f(fp)(e.node.kind) ? (w(), C(de, { key: 2 }, [
            H[24] || (H[24] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            V(a8, {
              "workflow-id": n.workflowId,
              "selected-id": le.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: Z
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", A5, j(f(M8)), 1)
          ], 64)) : Y("", !0),
          ie.value ? (w(), ue(aL, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: H[10] || (H[10] = (K) => i("update-node", K))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Y("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (w(), C("div", R5, [
            H[25] || (H[25] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (w(!0), C(de, null, Oe(e.nodeOutEdges, (K) => (w(), C("button", {
              key: K.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (pe) => i("select-edge", K.edgeId)
            }, [
              v("span", null, j(K.portLabel), 1),
              v("code", {
                class: _e(K.tone === "err" && "is-err")
              }, "→ " + j(K.targetTitle), 3)
            ], 8, D5))), 128))
          ])) : Y("", !0)
        ], 512), [
          [Mo, r.value === "settings"]
        ]),
        Vt(v("div", P5, [
          v("div", L5, [
            v("div", B5, [
              H[26] || (H[26] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (w(), C("span", V5, j(e.upstreamSourceTitle), 1)) : Y("", !0)
            ]),
            Ae.value != null ? (w(), ue(pc, {
              key: 0,
              text: f(dc)(Ae.value)
            }, null, 8, ["text"])) : (w(), C("p", F5, "Run this workflow or pin an upstream step’s sample output to preview incoming data here."))
          ]),
          v("div", z5, [
            H[27] || (H[27] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            W.value.length ? (w(!0), C(de, { key: 0 }, Oe(W.value, (K) => (w(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128)) : (w(), C("p", H5, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [Mo, r.value === "input"]
        ]),
        Vt(v("div", U5, [
          v("div", q5, [
            v("div", W5, [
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
          a.value ? (w(), C("div", j5, [
            H[30] || (H[30] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            Vt(v("textarea", {
              "onUpdate:modelValue": H[11] || (H[11] = (K) => l.value = K),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [pr, l.value]
            ]),
            u.value ? (w(), C("p", G5, j(u.value), 1)) : Y("", !0),
            v("div", Y5, [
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
          v("div", X5, [
            v("div", K5, [
              v("span", null, j(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            we.value != null ? (w(), ue(pc, {
              key: 0,
              text: f(dc)(we.value)
            }, null, 8, ["text"])) : (w(), C("p", Z5, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          ce.value.length ? (w(), C("div", J5, [
            H[31] || (H[31] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (w(!0), C(de, null, Oe(ce.value, (K) => (w(), C("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128))
          ])) : Y("", !0),
          v("div", Q5, [
            H[32] || (H[32] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (w(!0), C(de, null, Oe(be.value, (K) => (w(), C("div", {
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
        Vt(v("div", e6, [
          e.node && y.value && b.value ? (w(), ue($8, {
            key: e.node.id,
            node: e.node,
            execution: b.value,
            onUpdateNode: H[13] || (H[13] = (K) => i("update-node", K))
          }, null, 8, ["node", "execution"])) : (w(), C("div", t6, [...H[33] || (H[33] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", n6, [
            H[35] || (H[35] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", o6, [
              H[34] || (H[34] = v("span", null, "On Failed", -1)),
              xe.value ? (w(), C("code", i6, "→ " + j(xe.value.targetTitle), 1)) : (w(), C("code", r6, "Unwired"))
            ])
          ])
        ], 512), [
          [Mo, r.value === "retries"]
        ]),
        k.value ? (w(), C("div", s6, [
          v("p", a6, [
            V(f(se), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            H[36] || (H[36] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (w(), C("div", l6, [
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
      ], 64)) : e.edge ? (w(), ue(i5, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: H[15] || (H[15] = (K) => i("update-edge", K)),
        onRemoveEdge: H[16] || (H[16] = (K) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (w(), ue(u5, {
        key: 2,
        note: e.note,
        onUpdateNote: H[17] || (H[17] = (K) => i("update-note", K)),
        onRemoveNote: H[18] || (H[18] = (K) => i("remove-note"))
      }, null, 8, ["note"])) : Y("", !0)
    ]));
  }
}), c6 = {
  key: 0,
  class: "wf-sim-field"
}, d6 = {
  key: 1,
  class: "wf-sim-note"
}, f6 = /* @__PURE__ */ Ce({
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
        e.hasFields ? (w(), C("div", c6, [
          r[4] || (r[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
          V(jl, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (s) => n("update:modelValue", s)),
            onValid: r[1] || (r[1] = (s) => n("valid", s))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (w(), C("p", d6, "This Workflow needs no input.")),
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
function Sg(e) {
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
const Xf = "Mapped automatically", Za = "Mapped automatically — view", p6 = "Click to open the full mapper.";
function h6(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const v6 = "What should flow here?", Kf = "e.g. use the first search result’s link", g6 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", m6 = "Draft", y6 = "Drafting from your description — this can take up to a minute.", w6 = "Here’s the mapping I drafted", b6 = "Apply", Zf = "Open mapper", Jf = "Redraft", Qf = "Dismiss", ep = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", k6 = "The connection stays — it needs a mapping before this Workflow can run.", _6 = { class: "wf-intent-hd" }, $6 = {
  key: 0,
  class: "wf-intent-needs"
}, E6 = {
  key: 1,
  class: "wf-intent-note"
}, x6 = {
  key: 2,
  class: "wf-intent-help"
}, S6 = { class: "wf-intent-foot" }, C6 = { class: "wf-intent-hd" }, N6 = {
  key: 0,
  class: "wf-intent-summary"
}, I6 = {
  key: 1,
  class: "wf-intent-rows"
}, M6 = { class: "wf-intent-src" }, T6 = { class: "wf-intent-tgt" }, O6 = {
  key: 1,
  class: "wf-intent-raw"
}, A6 = {
  key: 2,
  class: "wf-intent-topology"
}, R6 = { class: "wf-intent-step" }, D6 = { class: "wf-intent-raw" }, P6 = {
  key: 3,
  class: "wf-intent-topology"
}, L6 = {
  key: 4,
  class: "wf-intent-topology"
}, B6 = { class: "wf-intent-step" }, V6 = { class: "wf-intent-foot" }, F6 = { class: "wf-intent-hd wf-intent-hd--err" }, z6 = { class: "wf-intent-help" }, H6 = { class: "wf-intent-foot" }, U6 = /* @__PURE__ */ Ce({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Sg((N) => i("measure", N)), r = G("intent"), s = G(""), a = G(null), l = G(""), u = G(null);
    let c = null;
    function d() {
      const N = u.value?.$el;
      N instanceof HTMLInputElement && N.focus();
    }
    je(() => ze(d));
    function p() {
      c?.abort(), c = null, r.value = "intent", s.value = "", a.value = null, l.value = "", ze(d);
    }
    Ne(() => n.edge.id, p), rt(() => c?.abort());
    const h = q(() => n.edge.unresolved.map((N) => N.title).filter(Boolean)), g = q(() => {
      const N = a.value?.kind === "mapping" ? a.value.transform : "", $ = gv(N);
      return $ && $.length ? $ : null;
    }), b = q(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : w6), y = q(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), E = q(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : b6);
    async function S() {
      const N = s.value.trim();
      if (!N || r.value === "drafting") return;
      c?.abort();
      const $ = new AbortController(), T = n.edge.id;
      c = $, r.value = "drafting", l.value = "";
      const M = await ZL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        N,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        $.signal
      );
      $.signal.aborted || c !== $ || n.edge.id !== T || (c = null, QL(M) ? (a.value = M, r.value = "preview") : (l.value = M.error || ep, r.value = "error"));
    }
    function _() {
      const N = a.value;
      N && (N.kind === "insert_node" ? i("suggest-node", N.block_id) : (N.kind !== "failure_route" || N.available) && i("accept", N));
    }
    function m() {
      r.value = "intent", ze(d);
    }
    return (N, $) => (w(), C("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: $[6] || ($[6] = nt(Re((T) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: $[7] || ($[7] = Re(() => {
      }, ["stop"]))
    }, [
      V(f(ye), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(Qf),
        onClick: $[0] || ($[0] = (T) => i("dismiss"))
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
        v("div", _6, [
          V(f(se), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, j(f(v6)), 1)
        ]),
        h.value.length ? (w(), C("p", $6, [
          $[8] || ($[8] = me("Needs ", -1)),
          v("strong", null, j(h.value.join(", ")), 1),
          $[9] || ($[9] = me(".", -1))
        ])) : Y("", !0),
        V(f(ct), {
          ref_key: "inputEl",
          ref: u,
          modelValue: s.value,
          "onUpdate:modelValue": $[1] || ($[1] = (T) => s.value = T),
          class: "wf-intent-input",
          placeholder: f(Kf),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (w(), C("p", E6, [
          V(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          me(" " + j(f(y6)), 1)
        ])) : (w(), C("p", x6, j(f(g6)), 1)),
        v("div", S6, [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: $[2] || ($[2] = (T) => i("dismiss"))
          }, {
            default: ae(() => [
              me(j(f(Qf)), 1)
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
              v("span", null, j(f(m6)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (w(), C(de, { key: 1 }, [
        v("div", C6, [
          V(f(se), {
            icon: y.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(b.value), 1)
        ]),
        a.value?.summary ? (w(), C("p", N6, j(a.value.summary), 1)) : Y("", !0),
        a.value?.kind === "mapping" ? (w(), C("div", I6, [
          g.value && g.value.length ? (w(!0), C(de, { key: 0 }, Oe(g.value, (T) => (w(), C("div", {
            key: T.key,
            class: "wf-intent-row"
          }, [
            v("code", M6, j(T.rhs), 1),
            V(f(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", T6, j(T.key), 1)
          ]))), 128)) : (w(), C("code", O6, j(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (w(), C("div", A6, [
          v("span", R6, [
            V(f(se), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            $[10] || ($[10] = me("Condition", -1))
          ]),
          v("code", D6, j(a.value.predicate), 1),
          $[11] || ($[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (w(), C("div", P6, [
          v("span", {
            class: _e(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            V(f(se), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            $[12] || ($[12] = me("Failed", -1))
          ], 2),
          a.value.available ? Y("", !0) : (w(), ue(f(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: ae(() => [...$[13] || ($[13] = [
              me("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (w(), C("div", L6, [
          v("span", B6, [
            V(f(se), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            me(j(a.value.block_title), 1)
          ]),
          $[14] || ($[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Y("", !0),
        v("div", V6, [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: ae(() => [
              me(j(f(Jf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (w(), ue(f(ye), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: $[3] || ($[3] = (T) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(f(Zf)), 1)
            ]),
            _: 1
          })) : Y("", !0),
          V(f(ye), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: _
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
        v("div", F6, [
          V(f(se), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          $[15] || ($[15] = v("span", null, "Couldn’t draft that", -1))
        ]),
        V(f(Xe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            me(j(l.value || f(ep)), 1)
          ]),
          _: 1
        }),
        V(f(ct), {
          ref_key: "inputEl",
          ref: u,
          modelValue: s.value,
          "onUpdate:modelValue": $[4] || ($[4] = (T) => s.value = T),
          class: "wf-intent-input",
          placeholder: f(Kf),
          "aria-label": "What should flow across this connection",
          onKeydown: nt(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", z6, j(f(k6)), 1),
        v("div", H6, [
          V(f(ye), {
            severity: "secondary",
            outlined: "",
            onClick: $[5] || ($[5] = (T) => i("open-mapper"))
          }, {
            default: ae(() => [
              me(j(f(Zf)), 1)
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
              v("span", null, j(f(Jf)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), q6 = { class: "wf-automap-hd" }, W6 = { class: "wf-automap-title" }, j6 = { class: "wf-automap-count" }, G6 = { class: "wf-automap-pairs" }, Y6 = ["title"], X6 = { class: "wf-automap-src" }, K6 = { class: "wf-automap-tgt" }, Z6 = { class: "wf-automap-hint" }, J6 = { class: "wf-automap-tracelbl" }, Q6 = {
  key: 0,
  class: "wf-automap-why"
}, eB = 2600, tB = 1200, nB = /* @__PURE__ */ Ce({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Sg((h) => i("measure", h)), r = G("reveal"), s = G(!1);
    let a = null;
    const l = q(() => n.entry.result.fields), u = q(() => h6(l.value.length));
    function c(h) {
      a && clearTimeout(a), a = setTimeout(() => {
        r.value = "trace";
      }, h);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function p() {
      r.value === "reveal" && c(tB);
    }
    return je(() => c(eB)), rt(() => {
      a && clearTimeout(a);
    }), (h, g) => (w(), C("div", {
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
        "aria-label": `${f(Xf)}. ${u.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: p,
        onClick: g[0] || (g[0] = (b) => i("open", e.entry.id))
      }, {
        default: ae(() => [
          v("span", q6, [
            V(f(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", W6, j(f(Xf)), 1),
            v("span", j6, j(u.value), 1)
          ]),
          v("span", G6, [
            (w(!0), C(de, null, Oe(l.value, (b) => (w(), C("span", {
              key: b.key,
              class: "wf-automap-pair",
              title: b.why
            }, [
              v("code", X6, j(b.sourceName), 1),
              V(f(se), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", K6, j(b.title), 1)
            ], 8, Y6))), 128))
          ]),
          v("span", Z6, j(f(p6)), 1)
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
          "aria-label": f(Za),
          title: f(Za),
          onClick: g[1] || (g[1] = (b) => i("open", e.entry.id))
        }, {
          default: ae(() => [
            V(f(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", J6, j(f(Za)), 1)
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
        s.value ? (w(), C("div", Q6, [
          (w(!0), C(de, null, Oe(l.value, (b) => (w(), C("p", {
            key: b.key,
            class: "wf-automap-whyline"
          }, j(b.why), 1))), 128))
        ])) : Y("", !0)
      ], 34))
    ], 544));
  }
}), oB = { class: "wf-top" }, iB = { class: "wf-top-identity" }, rB = ["title"], sB = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, aB = ["title"], lB = { class: "wf-top-status-full" }, uB = { class: "wf-top-status-short" }, cB = {
  key: 3,
  class: "wf-top-count"
}, dB = { class: "wf-toolbar-menu-wrap" }, fB = ["disabled"], pB = ["aria-pressed"], hB = { class: "wf-toolbar-menu-wrap" }, vB = ["disabled"], gB = /* @__PURE__ */ Ce({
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
    const n = e, i = q(() => Wv(n.publishedVersion)), o = q(() => i.value ? "Choose when this Workflow runs" : El), r = q(() => i.value ? "Add trigger" : `Add trigger unavailable. ${El}.`), s = q(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
    function l(_) {
      return _.currentTarget instanceof HTMLElement ? _.currentTarget : null;
    }
    function u() {
      const _ = G(!1), m = G(null), N = G(null);
      async function $() {
        _.value = !_.value, _.value && (await ze(), N.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function T(D = !1) {
        _.value && (_.value = !1, D && ze(() => m.value?.focus()));
      }
      async function M(D) {
        _.value = !1, await ze(), m.value?.focus(), D();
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
      return { open: _, button: m, menu: N, toggle: $, close: T, choose: M, onKeydown: A };
    }
    const c = u(), d = u();
    async function p() {
      d.close(), await c.toggle();
    }
    async function h() {
      c.close(), await d.toggle();
    }
    function g(_) {
      if (_ instanceof HTMLElement) return _;
      const m = _?.$el;
      return m instanceof HTMLElement ? m : null;
    }
    function b(_) {
      c.button.value = g(_);
    }
    function y(_) {
      c.menu.value = g(_);
    }
    function E(_) {
      d.button.value = g(_);
    }
    function S(_) {
      d.menu.value = g(_);
    }
    return (_, m) => (w(), C("header", oB, [
      v("div", iB, [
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
        ], 8, rB)) : Y("", !0),
        e.workflowFolder && e.workflowTitle ? (w(), C("span", sB, "/")) : Y("", !0),
        e.workflowTitle ? (w(), C("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, j(e.workflowTitle), 9, aB)) : Y("", !0),
        v("span", {
          class: _e(["wf-top-status", `is-${s.value.tone}`])
        }, [
          m[20] || (m[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", lB, j(s.value.full), 1),
          v("span", uB, j(s.value.short), 1)
        ], 2),
        e.countLabel ? (w(), C("span", cB, j(e.countLabel), 1)) : Y("", !0)
      ]),
      m[32] || (m[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      V(f(bb), { class: "wf-edit-actions" }, {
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
      v("div", dB, [
        V(f(ye), {
          ref: b,
          class: "wf-toolbar-compactable",
          severity: "secondary",
          outlined: !f(c).open.value,
          title: "View controls",
          "aria-label": "View controls",
          "aria-haspopup": "menu",
          "aria-expanded": f(c).open.value,
          onClick: p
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
        f(c).open.value ? (w(), C("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[4] || (m[4] = (N) => f(c).close())
        })) : Y("", !0),
        f(c).open.value ? (w(), C("div", {
          key: 1,
          ref: y,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: m[9] || (m[9] = //@ts-ignore
          (...N) => f(c).onKeydown && f(c).onKeydown(...N))
        }, [
          v("button", {
            role: "menuitem",
            onClick: m[5] || (m[5] = (N) => f(c).choose(() => a("fit")))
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
            onClick: m[6] || (m[6] = (N) => f(c).choose(() => a("auto-layout")))
          }, [
            V(f(se), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            m[23] || (m[23] = me("Auto layout", -1))
          ], 8, fB),
          v("button", {
            role: "menuitem",
            onClick: m[7] || (m[7] = (N) => f(c).choose(() => a("toggle-direction")))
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
            onClick: m[8] || (m[8] = (N) => f(c).choose(() => a("toggle-palette")))
          }, [
            V(f(se), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            me(j(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, pB)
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
      v("div", hB, [
        V(f(ye), {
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
          ], 8, vB)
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
}), mB = { class: "kx-modal-head-icon" }, yB = { class: "kx-modal-body" }, wB = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, bB = { class: "wf-connections-field" }, kB = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, _B = { class: "wf-connections-field" }, $B = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, EB = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, xB = { key: 1 }, SB = /* @__PURE__ */ Ce({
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
    }, r = G(null), s = G(null), a = G(!1), l = q(() => n.sources.find((b) => b.key === r.value)), u = q(() => n.targets.filter((b) => b.nodeId !== l.value?.nodeId)), c = q(() => a.value && !l.value), d = q(() => a.value && !s.value);
    Ne(r, () => {
      u.value.some((b) => b.nodeId === s.value) || (s.value = null);
    });
    function p(b) {
      b || i("close");
    }
    function h(b) {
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
      "onUpdate:visible": p,
      onKeydownCapture: nt(h, ["esc"])
    }, {
      header: ae(() => [
        v("span", mB, [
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
        v("div", yB, [
          v("div", wB, [
            v("div", bB, [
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
                invalid: c.value,
                "aria-required": "true",
                "aria-invalid": c.value,
                "aria-describedby": c.value ? "wf-connection-source-error" : void 0,
                pt: { label: { autofocus: !0 } }
              }, null, 8, ["modelValue", "options", "invalid", "aria-invalid", "aria-describedby"]),
              c.value ? (w(), C("small", kB, "Choose a source step and output.")) : Y("", !0)
            ]),
            v("div", _B, [
              y[5] || (y[5] = v("label", { for: "wf-connection-target" }, [
                me("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              V(f(zt), {
                modelValue: s.value,
                "onUpdate:modelValue": y[1] || (y[1] = (E) => s.value = E),
                "input-id": "wf-connection-target",
                options: u.value,
                "option-label": "label",
                "option-value": "nodeId",
                placeholder: "Choose a destination step",
                disabled: !l.value,
                invalid: d.value,
                "aria-required": "true",
                "aria-invalid": d.value,
                "aria-describedby": d.value ? "wf-connection-target-error" : void 0
              }, null, 8, ["modelValue", "options", "disabled", "invalid", "aria-invalid", "aria-describedby"]),
              d.value ? (w(), C("small", $B, "Choose a destination step.")) : Y("", !0)
            ])
          ]),
          v("section", EB, [
            y[7] || (y[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (w(), C("ul", xB, [
              (w(!0), C(de, null, Oe(e.edges, (E) => (w(), C("li", {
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
}), CB = { class: "wf-drop-search" }, NB = {
  class: "wf-drop-list",
  role: "listbox"
}, IB = ["aria-selected", "onMouseenter", "onClick"], MB = { class: "wf-drop-title" }, TB = { class: "wf-drop-cat" }, OB = {
  key: 0,
  class: "wf-drop-empty"
}, AB = /* @__PURE__ */ Ce({
  __name: "ConnectDropPicker",
  props: {
    items: {},
    x: {},
    y: {}
  },
  emits: ["pick", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(0), s = G(null), a = q(() => {
      const d = o.value.trim().toLowerCase();
      return (d ? n.items.filter((h) => `${h.title} ${h.subtitle} ${h.category}`.toLowerCase().includes(d)) : n.items).slice(0, 12);
    });
    function l(d) {
      const p = a.value.length;
      p && (r.value = (r.value + d + p) % p);
    }
    function u() {
      const d = a.value[r.value];
      d && i("pick", d);
    }
    function c(d) {
      d.key === "ArrowDown" ? (d.preventDefault(), l(1)) : d.key === "ArrowUp" ? (d.preventDefault(), l(-1)) : d.key === "Enter" ? (d.preventDefault(), u()) : d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), i("close")) : r.value = 0;
    }
    return je(() => {
      ze(() => s.value?.focus());
    }), (d, p) => (w(), C(de, null, [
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
        v("div", CB, [
          V(f(se), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Vt(v("input", {
            ref_key: "inputEl",
            ref: s,
            "onUpdate:modelValue": p[2] || (p[2] = (h) => o.value = h),
            placeholder: "Add a step…",
            onKeydown: c
          }, null, 544), [
            [pr, o.value]
          ])
        ]),
        v("ul", NB, [
          (w(!0), C(de, null, Oe(a.value, (h, g) => (w(), C("li", {
            key: h.paletteId
          }, [
            v("button", {
              class: _e(["wf-drop-item", { on: g === r.value }]),
              role: "option",
              "aria-selected": g === r.value,
              onMouseenter: (b) => r.value = g,
              onClick: (b) => i("pick", h)
            }, [
              V(f(se), {
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", MB, j(h.title), 1),
              v("span", TB, j(h.category), 1)
            ], 42, IB)
          ]))), 128)),
          a.value.length ? Y("", !0) : (w(), C("li", OB, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), RB = ["aria-label"], DB = { class: "wf-pp-head" }, PB = { class: "wf-pp-title" }, LB = { class: "wf-pp-sec-label" }, BB = { class: "wf-pp-search" }, VB = { class: "wf-pp-step-list" }, FB = ["onClick"], zB = { class: "wf-pp-action-label" }, HB = {
  key: 0,
  class: "wf-pp-empty"
}, UB = { class: "wf-pp-conn-list" }, qB = ["data-edge-id"], WB = { class: "wf-pp-conn-to" }, jB = { class: "wf-pp-conn-map" }, GB = { class: "wf-pp-conn-actions" }, YB = ["title", "aria-label", "onClick"], XB = ["title", "aria-label", "onClick"], KB = ["title", "aria-label", "onClick"], ZB = ["title", "aria-label", "onClick"], JB = { class: "wf-pp-conn" }, QB = { class: "wf-pp-conn-to" }, eV = { class: "wf-pp-conn-map" }, tV = {
  key: 0,
  class: "wf-pp-search"
}, nV = { class: "wf-pp-step-list" }, oV = ["onClick"], iV = { class: "wf-pp-action-label" }, rV = { class: "wf-pp-sec-label" }, sV = ["onClick"], aV = { class: "wf-pp-action-label" }, lV = {
  key: 2,
  class: "wf-pp-empty"
}, uV = {
  key: 1,
  class: "wf-pp-empty"
}, cV = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = G(!1), r = G(void 0), s = G(""), a = q(() => n.connections[0] || null), l = q(() => n.connections.length > 1), u = q(() => n.tone === "err"), c = q(() => s.value.trim().toLowerCase()), d = q(() => {
      const E = c.value;
      return E ? n.routeTargets.filter((S) => `${S.title} ${S.kind}`.toLowerCase().includes(E)) : n.routeTargets;
    }), p = q(() => {
      const E = c.value;
      return E ? n.quickSteps.filter((S) => `${S.title} ${S.subtitle || ""} ${S.category || ""}`.toLowerCase().includes(E)) : n.quickSteps;
    });
    function h(E) {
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
        onClick: S[0] || (S[0] = (_) => i("close"))
      }),
      v("div", {
        class: _e(["wf-port-pop", [`wf-port-pop--${e.tone}`, `wf-port-pop--caret-${e.caretSide}`]]),
        role: "dialog",
        "aria-label": `${e.portLabel} port connection`,
        style: Ge({ left: `${e.left}px`, top: `${e.top}px` }),
        onClick: S[9] || (S[9] = Re(() => {
        }, ["stop"]))
      }, [
        v("div", DB, [
          v("div", PB, [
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
            onClick: S[1] || (S[1] = (_) => i("close"))
          }, [
            V(f(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (w(), C(de, { key: 0 }, [
          v("div", LB, [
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
          v("div", BB, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": S[2] || (S[2] = (_) => s.value = _),
              type: "search",
              placeholder: "Search steps…",
              "aria-label": "Search steps"
            }, null, 512), [
              [pr, s.value]
            ])
          ]),
          v("div", VB, [
            (w(!0), C(de, null, Oe(p.value, (_) => (w(), C("button", {
              key: _.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (m) => b(_)
            }, [
              V(f(se), {
                icon: _.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", zB, j(_.title), 1)
            ], 8, FB))), 128)),
            p.value.length ? Y("", !0) : (w(), C("p", HB, "No steps match “" + j(s.value) + "”.", 1))
          ])
        ], 64)) : l.value ? (w(), C(de, { key: 1 }, [
          v("div", UB, [
            (w(!0), C(de, null, Oe(e.connections, (_) => (w(), C("div", {
              key: _.edgeId,
              class: "wf-pp-conn wf-pp-conn--multi",
              "data-edge-id": _.edgeId
            }, [
              v("div", WB, "→ " + j(_.targetTitle), 1),
              v("div", jB, j(_.mappingSummary), 1),
              v("div", GB, [
                v("button", {
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Jump to ${_.targetTitle}`,
                  "aria-label": `Jump to ${_.targetTitle}`,
                  onClick: (m) => i("jump-node", _.targetId)
                }, [
                  V(f(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  }),
                  S[10] || (S[10] = v("span", null, "Jump", -1))
                ], 8, YB),
                e.readOnly ? Y("", !0) : (w(), C("button", {
                  key: 0,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Edit mapping to ${_.targetTitle}`,
                  "aria-label": `Edit mapping to ${_.targetTitle}`,
                  onClick: (m) => i("edit-edge", _.edgeId)
                }, [
                  V(f(se), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  S[11] || (S[11] = v("span", null, "Map", -1))
                ], 8, XB)),
                !e.readOnly && e.quickSteps.length ? (w(), C("button", {
                  key: 1,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Insert step before ${_.targetTitle}`,
                  "aria-label": `Insert step before ${_.targetTitle}`,
                  onClick: (m) => h(_.edgeId)
                }, [
                  V(f(se), {
                    icon: "tabler:circle-plus",
                    "aria-hidden": "true"
                  }),
                  S[12] || (S[12] = v("span", null, "Insert", -1))
                ], 8, KB)) : Y("", !0),
                e.readOnly ? Y("", !0) : (w(), C("button", {
                  key: 2,
                  type: "button",
                  class: "wf-pp-mini-btn wf-pp-mini-btn--danger",
                  title: `Disconnect ${_.targetTitle}`,
                  "aria-label": `Disconnect ${_.targetTitle}`,
                  onClick: (m) => i("disconnect-edge", _.edgeId)
                }, [
                  V(f(se), {
                    icon: "tabler:unlink",
                    "aria-hidden": "true"
                  })
                ], 8, ZB))
              ])
            ], 8, qB))), 128))
          ]),
          !e.readOnly && e.quickSteps.length ? (w(), C("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: S[3] || (S[3] = (_) => h(void 0))
          }, [
            V(f(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            S[13] || (S[13] = v("span", null, "+ Connect another step…", -1))
          ])) : Y("", !0)
        ], 64)) : a.value ? (w(), C(de, { key: 2 }, [
          v("div", JB, [
            v("div", QB, "→ " + j(a.value.targetTitle), 1),
            v("div", eV, j(a.value.mappingSummary), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: S[4] || (S[4] = (_) => i("jump-node", a.value.targetId))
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
            onClick: S[5] || (S[5] = (_) => i("edit-edge", a.value.edgeId))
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
            onClick: S[6] || (S[6] = (_) => h(a.value.edgeId))
          }, [
            V(f(se), {
              icon: "tabler:circle-plus",
              "aria-hidden": "true"
            }),
            v("span", null, j(u.value ? "+ Insert recovery step…" : "+ Insert step between…"), 1)
          ])) : Y("", !0),
          e.readOnly ? Y("", !0) : (w(), C("button", {
            key: 2,
            type: "button",
            class: "wf-pp-action wf-pp-action--danger",
            onClick: S[7] || (S[7] = (_) => i("disconnect-edge", a.value.edgeId))
          }, [
            V(f(se), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + j(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (w(), C(de, { key: 3 }, [
          !e.readOnly && (e.routeTargets.length || e.quickSteps.length) ? (w(), C("div", tV, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Vt(v("input", {
              "onUpdate:modelValue": S[8] || (S[8] = (_) => s.value = _),
              type: "search",
              placeholder: "Filter steps or targets…",
              "aria-label": "Filter steps or targets"
            }, null, 512), [
              [pr, s.value]
            ])
          ])) : Y("", !0),
          v("div", nV, [
            d.value.length && !e.readOnly ? (w(), C(de, { key: 0 }, [
              S[15] || (S[15] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
              (w(!0), C(de, null, Oe(d.value, (_) => (w(), C("button", {
                key: _.nodeId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("connect-existing", _.nodeId)
              }, [
                V(f(se), {
                  icon: _.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", iV, "Route to " + j(_.title), 1)
              ], 8, oV))), 128))
            ], 64)) : Y("", !0),
            p.value.length && !e.readOnly ? (w(), C(de, { key: 1 }, [
              v("div", rV, "Or add a new step on " + j(e.portLabel), 1),
              (w(!0), C(de, null, Oe(p.value, (_) => (w(), C("button", {
                key: _.paletteId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("insert-step", _)
              }, [
                V(f(se), {
                  icon: _.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", aV, "+ Add " + j(_.title), 1)
              ], 8, sV))), 128))
            ], 64)) : Y("", !0),
            !e.readOnly && c.value && !d.value.length && !p.value.length ? (w(), C("p", lV, " No targets or steps match “" + j(s.value) + "”. ", 1)) : Y("", !0)
          ]),
          e.readOnly ? (w(), C("p", uV, "This port is not connected in this run.")) : Y("", !0)
        ], 64))
      ], 14, RB)
    ], 64));
  }
}), dV = ["disabled"], fV = ["disabled"], pV = ["disabled"], hV = ["title"], vV = {
  key: 0,
  class: "wf-err-code"
}, gV = { class: "wf-body" }, mV = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, yV = ["x1", "x2"], wV = ["y1", "y2"], bV = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, kV = {
  key: 3,
  class: "wf-empty-canvas"
}, _V = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, $V = { class: "wf-run-fail-strip-txt" }, EV = { key: 0 }, xV = {
  key: 7,
  class: "wf-canvas-loading"
}, SV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = lp(n.model), r = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = De(o, "paneMenuEl"), u = De(o, "nodeMenuEl");
    function c(p) {
      p.target === p.currentTarget && o.closeInspector();
    }
    const d = t;
    return (p, h) => (w(), C("div", {
      ref_key: "rootEl",
      ref: r,
      class: _e(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: h[34] || (h[34] = //@ts-ignore
      (...g) => f(o).onKeyDown && f(o).onKeyDown(...g))
    }, [
      V(f(Sp), { group: "node-delete" }),
      V(gB, {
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
        onBack: h[0] || (h[0] = (g) => d("back")),
        onTogglePalette: f(o).togglePalette,
        onUndo: h[1] || (h[1] = (g) => f(o).runHistory("undo")),
        onRedo: h[2] || (h[2] = (g) => f(o).runHistory("redo")),
        onFit: f(o).fit,
        onAutoLayout: h[3] || (h[3] = (g) => f(o).runAutoLayout()),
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
      f(o).publishedRunOpen ? (w(), ue(q4, {
        key: 0,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).connectionsOpen ? (w(), ue(SB, {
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
      f(o).runsOpen ? (w(), ue(a4, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: h[4] || (h[4] = (g) => {
          f(o).closeRuns(), f(o).viewRun(g);
        }),
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onClose"])) : Y("", !0),
      f(o).simOpen ? (w(), ue(f6, {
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
      f(o).historyOpen ? (w(), ue(V4, {
        key: 4,
        "workflow-id": f(i),
        "definition-edit-seq": f(o).definitionEditSeq,
        "require-saved-edits": f(o).requireSavedEdits,
        onClose: f(o).closeHistory,
        onRestore: h[5] || (h[5] = (g, b) => d("open-workflow", g, b))
      }, null, 8, ["workflow-id", "definition-edit-seq", "require-saved-edits", "onClose"])) : Y("", !0),
      f(o).addTriggerOpen ? (w(), ue(Y4, {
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
      f(o).dropPicker ? (w(), ue(AB, {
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
          onClick: h[6] || (h[6] = //@ts-ignore
          (...g) => f(o).closePaneMenu && f(o).closePaneMenu(...g)),
          onContextmenu: h[7] || (h[7] = Re(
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
          onKeydown: h[11] || (h[11] = //@ts-ignore
          (...g) => f(o).onMenuKeyDown && f(o).onMenuKeyDown(...g))
        }, [
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: h[8] || (h[8] = //@ts-ignore
            (...g) => f(o).menuAddStep && f(o).menuAddStep(...g))
          }, [
            V(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            h[35] || (h[35] = me(" Add step…", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: h[9] || (h[9] = //@ts-ignore
            (...g) => f(o).menuAddNote && f(o).menuAddNote(...g))
          }, [
            V(f(se), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            h[36] || (h[36] = me(" Add note", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: h[10] || (h[10] = //@ts-ignore
            (...g) => f(o).menuAddFrame && f(o).menuAddFrame(...g))
          }, [
            V(f(se), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            h[37] || (h[37] = me(" Add frame", -1))
          ])
        ], 36)
      ], 64)) : Y("", !0),
      f(o).nodeMenu ? (w(), C(de, { key: 9 }, [
        v("div", {
          class: "wf-ctx-backdrop",
          onClick: h[12] || (h[12] = //@ts-ignore
          (...g) => f(o).closeNodeMenu && f(o).closeNodeMenu(...g)),
          onContextmenu: h[13] || (h[13] = Re(
            //@ts-ignore
            (...g) => f(o).closeNodeMenu && f(o).closeNodeMenu(...g),
            ["prevent"]
          ))
        }, null, 32),
        v("div", {
          ref_key: "nodeMenuEl",
          ref: u,
          class: "wf-ctx",
          role: "menu",
          "aria-label": "Step actions",
          tabindex: "-1",
          style: Ge({ left: f(o).nodeMenu.x + "px", top: f(o).nodeMenu.y + "px" }),
          onKeydown: h[17] || (h[17] = //@ts-ignore
          (...g) => f(o).onMenuKeyDown && f(o).onMenuKeyDown(...g))
        }, [
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: h[14] || (h[14] = //@ts-ignore
            (...g) => f(o).nodeMenuCopy && f(o).nodeMenuCopy(...g))
          }, [
            V(f(se), {
              icon: "tabler:copy",
              "aria-hidden": "true"
            }),
            h[38] || (h[38] = v("span", null, "Copy", -1)),
            h[39] || (h[39] = v("kbd", { class: "wf-ctx-kbd" }, "⌘C", -1))
          ], 8, dV),
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: h[15] || (h[15] = //@ts-ignore
            (...g) => f(o).nodeMenuDuplicate && f(o).nodeMenuDuplicate(...g))
          }, [
            V(f(se), {
              icon: "tabler:squares-diagonal",
              "aria-hidden": "true"
            }),
            h[40] || (h[40] = v("span", null, "Duplicate", -1)),
            h[41] || (h[41] = v("kbd", { class: "wf-ctx-kbd" }, "⌘D", -1))
          ], 8, fV),
          h[44] || (h[44] = v("div", {
            class: "wf-ctx-sep",
            role: "separator"
          }, null, -1)),
          v("button", {
            type: "button",
            class: "wf-ctx-item wf-ctx-item--danger",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: h[16] || (h[16] = //@ts-ignore
            (...g) => f(o).nodeMenuDelete && f(o).nodeMenuDelete(...g))
          }, [
            V(f(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            h[42] || (h[42] = v("span", null, "Delete", -1)),
            h[43] || (h[43] = v("kbd", { class: "wf-ctx-kbd" }, "⌫", -1))
          ], 8, pV)
        ], 36)
      ], 64)) : Y("", !0),
      V(f(vb), { position: "top-center" }),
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
          }, "Viewing run " + j(f(gr)(f(o).viewingRun.run_id)) + " · " + j(f(ao)(f(Wo)(f(o).viewingRun))) + " · started " + j(f(Gt)(f(o).viewingRun.started_at)) + " — read-only.", 9, hV),
          V(f(ye), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: ae(() => [...h[45] || (h[45] = [
              me("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Y("", !0),
      f(o).runGone ? (w(), ue($p, {
        key: 11,
        class: "wf-banner"
      }, {
        default: ae(() => [
          v("button", {
            type: "button",
            class: "kx-notice-action",
            onClick: h[18] || (h[18] = (g) => f(o).runGone = !1)
          }, "Close")
        ]),
        _: 1
      })) : Y("", !0),
      f(o).error ? (w(), ue(f(Xe), {
        key: 12,
        class: "wf-banner wf-banner--error",
        pt: { content: { class: "wf-err-content" } },
        severity: "error",
        closable: "",
        onClose: h[19] || (h[19] = (g) => f(o).error = "")
      }, {
        default: ae(() => [
          v("span", null, j(f(o).errorView.message), 1),
          f(o).errorView.code ? (w(), C("span", vV, j(f(o).errorView.code), 1)) : Y("", !0)
        ]),
        _: 1
      })) : Y("", !0),
      v("div", gV, [
        f(o).paletteOpen && !f(o).viewingRun ? (w(), ue(K3, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading || f(o).loading && !f(o).documentReady,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: h[20] || (h[20] = () => f(o).placeNote()),
          onPlaceFrame: h[21] || (h[21] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : Y("", !0),
        v("main", {
          ref_key: "canvasEl",
          ref: s,
          class: _e(["wf-canvas", { "wf--space-pan": f(o).spacePanning }]),
          onDrop: h[24] || (h[24] = //@ts-ignore
          (...g) => f(o).onDrop && f(o).onDrop(...g)),
          onDragover: h[25] || (h[25] = //@ts-ignore
          (...g) => f(o).onDragOver && f(o).onDragOver(...g)),
          onMousemove: h[26] || (h[26] = //@ts-ignore
          (...g) => f(o).onCanvasMouseMove && f(o).onCanvasMouseMove(...g))
        }, [
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (w(), C("svg", mV, [
            f(o).dragGuideScreen.x != null ? (w(), C("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, yV)) : Y("", !0),
            f(o).dragGuideScreen.y != null ? (w(), C("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, wV)) : Y("", !0)
          ])) : Y("", !0),
          V(f(Vh), {
            id: f(o).flowId,
            nodes: f(o).flowNodes,
            "onUpdate:nodes": h[22] || (h[22] = (g) => f(o).flowNodes = g),
            edges: f(o).flowEdges,
            "onUpdate:edges": h[23] || (h[23] = (g) => f(o).flowEdges = g),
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
              V(f(Xv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              V(f(tA), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? Y("", !0) : (w(), ue(f(L3), {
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
          f(o).dragHudText ? (w(), C("div", bV, j(f(o).dragHudText), 1)) : Y("", !0),
          f(o).portPopoverModel ? (w(), ue(cV, {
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
          f(o).isEmpty ? (w(), C("div", kV, [...h[46] || (h[46] = [
            Cw('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Y("", !0),
          f(o).viewingRun && f(o).failedNode ? (w(), C("div", _V, [
            V(f(se), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", $V, [
              v("strong", null, j(f(o).failedNodeTitle), 1),
              h[47] || (h[47] = me(" failed", -1)),
              f(o).failedReason ? (w(), C("span", EV, ": " + j(f(o).failedReason), 1)) : Y("", !0),
              h[48] || (h[48] = me(".", -1))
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
                h[49] || (h[49] = v("span", null, "View details", -1))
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
          (w(!0), C(de, null, Oe(f(o).autoMapAnchored, (g) => (w(), ue(nB, {
            key: g.id,
            entry: g.entry,
            style: Ge({ left: g.left + "px", top: g.top + "px", visibility: g.placed ? "visible" : "hidden", "--wf-overlay-max-height": g.maxHeight + "px" }),
            onMeasure: (b) => f(o).measureAuto(g.id, b),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (w(), ue(U6, {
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
          f(o).loading ? (w(), C("div", xV, [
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
        f(o).narrowEditor ? (w(), ue(f(hb), {
          key: 2,
          class: "wf-inspector-drawer",
          visible: f(o).inspectorVisible,
          position: "right",
          modal: !0,
          dismissable: !1,
          pt: { mask: { onMousedown: c } },
          "close-on-escape": !0,
          "show-close-icon": !1,
          style: { width: "min(356px, calc(100vw - 44px))" },
          "aria-label": "Workflow inspector",
          "onUpdate:visible": h[30] || (h[30] = (g) => {
            g || f(o).leaveInspectorLevel();
          })
        }, {
          default: ae(() => [
            f(o).viewingRun ? (w(), ue(Wf, {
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
              onRerun: h[27] || (h[27] = (g) => f(o).rerunSameInput(f(o).viewingRun)),
              onTogglePin: f(o).togglePinOutput,
              onSelectNode: f(o).focusNode
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : f(o).hasSelection ? (w(), ue(Yf, {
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
              onSelectNode: h[28] || (h[28] = (g) => f(o).select("node", g)),
              onSelectEdge: h[29] || (h[29] = (g) => f(o).select("edge", g))
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
          ]),
          _: 1
        }, 8, ["visible", "pt"])) : (w(), C(de, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (w(), ue(Wf, {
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
            onRerun: h[31] || (h[31] = (g) => f(o).rerunSameInput(f(o).viewingRun)),
            onTogglePin: f(o).togglePinOutput,
            onSelectNode: f(o).focusNode
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "pinned-output", "answer-route", "onClose", "onExitRun", "onTogglePin", "onSelectNode"])) : f(o).panelOpen && f(o).hasSelection ? (w(), ue(Yf, {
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
            onSelectNode: h[32] || (h[32] = (g) => f(o).select("node", g)),
            onSelectEdge: h[33] || (h[33] = (g) => f(o).select("edge", g))
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
        ], 64))
      ])
    ], 34));
  }
}), CV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(""), s = G(!1), a = q(() => (n.workflowTitle || "").trim() || o.value), l = q(() => (n.workflowFolder || "").trim() || r.value), u = new jI(), c = G(0), d = G(!0), p = G(""), h = vt(null), g = vt(null);
    let b = 0;
    function y(oe = null) {
      b += 1;
      const fe = Mn.value?.getRootNode();
      h.value = fe?.activeElement instanceof HTMLElement ? fe.activeElement : null, g.value = oe ?? Mn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function E() {
      const oe = b, fe = h.value, he = g.value ?? Mn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await ze();
      const Te = Mn.value?.getRootNode();
      await Cp({
        root: Te ?? null,
        target: fe,
        fallback: he,
        isCurrent: () => oe === b
      }) && (b += 1, h.value = null, g.value = null);
    }
    const S = vt([]), _ = vt([]), m = G(/* @__PURE__ */ new Map()), N = G(Sf(n.workflowId));
    Ne(() => n.workflowId, (oe) => {
      N.value = Sf(oe);
    });
    const $ = q(() => new Set(Object.keys(N.value)));
    function T(oe, fe) {
      const he = { ...N.value };
      oe in he && fe === void 0 || oe in he && fe !== void 0 && JSON.stringify(he[oe]) === JSON.stringify(fe) ? delete he[oe] : he[oe] = fe, N.value = he, yO(n.workflowId, he), Zt();
    }
    const M = G(null), A = G(null), D = G(null), z = q(() => D.value ? `${D.value.nodeId}:${D.value.portId}` : null);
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
    const P = G(""), L = G({ x: null, y: null }), U = q(() => (c.value, u.doc.direction)), te = G([]), Q = G([]), le = G(!0), Z = q(() => {
      const oe = /* @__PURE__ */ new Map();
      for (const fe of te.value) {
        const he = String(fe.kind);
        fe.ref || he === "start" || he === "finish" || he === "error" || oe.has(he) || oe.set(he, fe.title);
      }
      return [...oe].map(([fe, he]) => ({ kind: fe, title: he }));
    }), ie = G(mp()), ne = G(""), ee = sb(), X = _p();
    Ne(ne, (oe) => {
      oe && (ee.add({ severity: "success", summary: "Workflow updated", detail: oe, life: 5e3 }), ne.value = "");
    });
    const W = G(null), ce = G([]), {
      panelOpen: be,
      paletteOpen: Ae,
      historyOpen: we,
      addTriggerOpen: xe,
      shareOpen: B,
      shareHost: F
    } = AT(), {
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
      updateNote: Gn,
      removeNodeById: Sn,
      removeSelectedNode: dn,
      removeSelectedEdge: fn,
      removeEdge: pn,
      removeSelectedNote: yo,
      deleteSelection: ps
    } = OT({
      doc: () => u.doc,
      revision: c,
      readOnly: () => !!W.value,
      apply: (oe) => Xn(oe),
      openInspector: () => {
        be.value = !0;
      },
      reportError: (oe) => {
        p.value = oe;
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
      const Te = `${oe}:${fe}`;
      if (z.value === Te) {
        R();
        return;
      }
      u.doc.nodes[oe] && ke("node", oe), D.value = { nodeId: oe, portId: fe, rect: he };
    }
    const gs = q(() => !!W.value);
    let Rt = () => {
    };
    an(du, {
      activePortKey: z,
      hoveredNodeId: M,
      hoveredEdgeId: A,
      readOnly: gs,
      onPortClick: vs,
      onNodeHover: J,
      onEdgeHover: k,
      onEdgeInsert: (oe, fe) => Rt(oe, fe),
      onOpenAnswerRoute: (oe) => {
        oe && up.navigate(oe);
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
    } = VT({
      engine: u,
      workflowId: n.workflowId,
      revision: c,
      error: p,
      notice: ne,
      historyOpen: we,
      publishIssues: m,
      rebuild: Zt,
      select: ke,
      requireSavedEdits: Ss,
      published: (oe) => i("published", { kind: "flow", id: n.workflowId, version: oe })
    }), re = { wfNode: ht(qh), wfNote: ht(lv), wfFrame: ht(uv), wfContainer: ht(cv) }, ve = { "mapping-completeness": ht(dv) }, Ze = `wf-${n.workflowId}`, { fitView: Qe, screenToFlowCoordinate: Ou, getViewport: ws, onNodesInitialized: Cg, findNode: Ng, getNodes: Ig, getSelectedNodes: bs, addSelectedNodes: Mg } = Ue(Ze), ks = G(0);
    function Tg() {
      if (ks.value++, !D.value) return;
      const oe = Mn.value, fe = D.value, he = oe?.querySelector(
        `[data-id="${CSS.escape(fe.nodeId)}"] [data-port-id="${CSS.escape(fe.portId)}"]`
      );
      if (!he) return;
      const Te = he.getBoundingClientRect();
      Te.width > 0 && Te.height > 0 && (D.value = {
        ...fe,
        rect: { left: Te.left, top: Te.top, right: Te.right, bottom: Te.bottom, width: Te.width, height: Te.height }
      });
    }
    let Au = !1;
    Cg(() => {
      Au || d.value || (Au = !0, ze(() => Qe(Mi())));
    });
    const Og = RT({
      engine: u,
      revision: c,
      selectedNode: K,
      selectedEdge: pe,
      runState: ie,
      viewingRun: W,
      error: p,
      loading: d,
      panelOpen: be,
      select: ke
    }), {
      selectedEdgeUpstream: Ag,
      selectedEdgeDownstream: Rg,
      selectedEdgeSourceTitle: Dg,
      selectedEdgeTargetTitle: Pg,
      selectedNodeUpstream: Lg,
      selectedCombineConflict: Bg,
      selectedRunStatus: Vg,
      failedNode: Fg,
      failedNodeTitle: zg,
      failedReason: Hg,
      errorView: Ug,
      openFailedDetails: qg,
      countLabel: Wg,
      canUndo: jg,
      canRedo: Gg,
      isEmpty: Yg
    } = Og, Xg = q(() => {
      c.value;
      const oe = K.value;
      if (!oe) return [];
      const fe = Ht(oe);
      return Object.values(u.doc.edges).filter((he) => he.source_id === oe.id).map((he) => {
        const Te = u.doc.nodes[he.target_id], Ke = he.source_port || "", Je = Lt(Ke) ? "Failed" : fe.find((pt) => pt.id === Ke)?.label || (oe.kind === "start" ? "Start" : "Result");
        return {
          edgeId: he.id,
          portId: Ke,
          portLabel: Je,
          targetId: he.target_id,
          targetTitle: Te ? tt(Te.title, Te.ref) : he.target_id,
          tone: Or(he.source_port, Te?.kind)
        };
      });
    }), Kg = q(() => !!K.value && K.value.id in N.value), Zg = q(() => K.value ? N.value[K.value.id] : void 0), Ru = q(() => {
      c.value;
      const oe = K.value;
      if (!oe) return null;
      const fe = Object.values(u.doc.edges).filter((he) => he.target_id === oe.id);
      return fe.length && u.doc.nodes[fe[0].source_id] || null;
    }), Jg = q(() => {
      const oe = Ru.value;
      return oe ? tt(oe.title, oe.ref) : "";
    }), Qg = q(() => {
      const oe = Ru.value;
      return oe && oe.id in N.value ? N.value[oe.id] : void 0;
    }), em = q(() => {
      c.value, ks.value;
      const oe = D.value;
      if (!oe) return null;
      const fe = u.doc.nodes[oe.nodeId];
      if (!fe) return null;
      const he = bo.value?.getBoundingClientRect(), Te = Ht(fe), Ke = Lt(oe.portId) ? "Failed" : Te.find((Fe) => Fe.id === oe.portId)?.label || (fe.kind === "start" ? "Start" : "Result"), Je = cu(oe.portId, fe.kind === "start" ? "start" : void 0), pt = Object.values(u.doc.edges).filter((Fe) => Fe.source_id === oe.nodeId && (Fe.source_port || "") === oe.portId).map((Fe) => {
        const vn = u.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: vn ? tt(vn.title, vn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Lt(oe.portId) ? "code, message → error" : "Pass-through"
        };
      }), hn = new Set(pt.map((Fe) => Fe.targetId)), $o = Object.values(u.doc.nodes).filter((Fe) => Fe.id !== oe.nodeId && Fe.kind !== "start" && !hn.has(Fe.id)).sort((Fe, vn) => {
        const dw = Lt(oe.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, fw = Lt(oe.portId) ? vn.kind === "error" ? 0 : vn.kind === "finish" ? 1 : 2 : vn.kind === "finish" ? 0 : vn.kind === "error" ? 2 : 1;
        return dw - fw;
      }).map((Fe) => ({
        nodeId: Fe.id,
        title: tt(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || qo(Fe.kind, Fe.ref).icon
      })), As = te.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error"), Ai = 260, rw = 260, sw = he ? oe.rect.right - he.left + 20 : oe.rect.right + 20, aw = he ? oe.rect.top - he.top - 42 : oe.rect.top - 42, lw = he ? he.width : window.innerWidth, uw = he ? he.height : window.innerHeight;
      let Rs = sw, tc = "left";
      Rs + Ai > lw - 14 && (Rs = Math.max(12, (he ? oe.rect.left - he.left : oe.rect.left) - Ai - 20), tc = "right");
      const cw = Math.max(12, Math.min(uw - rw - 14, aw));
      return {
        nodeId: oe.nodeId,
        portId: oe.portId,
        portLabel: Ke,
        tone: Je,
        connections: pt,
        routeTargets: $o,
        quickSteps: As,
        left: Rs,
        top: cw,
        caretSide: tc
      };
    });
    function tm(oe) {
      R(), u.doc.nodes[oe] && ke("node", oe);
    }
    function nm(oe) {
      R(), u.doc.edges[oe] && ke("edge", oe);
    }
    function om(oe) {
      pn(oe), Zt();
    }
    function im(oe) {
      const fe = D.value;
      if (!fe) return;
      const he = u.doc.nodes[fe.nodeId], Te = he ? Ht(he) : [], Ke = Te.length > 1 || (Te[0]?.id ?? "") !== "", Je = fe.portId || (Ke ? Te[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
      Ti({
        source: fe.nodeId,
        sourceHandle: Je || null,
        target: oe,
        targetHandle: null
      }), R();
    }
    function rm(oe, fe) {
      const he = D.value;
      if (!he) return;
      const Te = sn(u.doc, U.value), Ke = Te[he.nodeId] || { x: 120, y: 120 };
      if (fe && u.doc.edges[fe]) {
        const Je = u.doc.edges[fe], pt = Te[Je.target_id] || { x: Ke.x, y: Ke.y + 160 }, hn = { x: Math.round((Ke.x + pt.x) / 2), y: Math.round((Ke.y + pt.y) / 2) };
        Ii(oe, hn, { edge: fe });
      } else {
        const Je = { x: Ke.x + (Lt(he.portId) ? 280 : 0), y: Ke.y + 140 }, pt = Ii(oe, Je), hn = u.doc.nodes[he.nodeId], $o = hn ? Ht(hn) : [], As = $o.length > 1 || ($o[0]?.id ?? "") !== "", Ai = he.portId || (As ? $o[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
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
      Kw(u.doc.nodes, te.value);
      const fe = ie.value.active || !!W.value, he = Lv(
        u.doc,
        fe ? ie.value : void 0,
        U.value,
        m.value,
        !!W.value,
        {
          pinnedOutputIds: $.value
        }
      );
      Mm(new Set(he.flowEdges.map((Te) => String(Te.id)))), Tm(he.flowEdges), S.value = he.flowNodes, _.value = he.flowEdges, c.value++, oe && ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Qe(Mi());
        } catch {
        }
      })));
    }
    let wo = null, _s = !1, $s = !1, Yn = null, Ci = "";
    const Ni = G(!1);
    async function sm() {
      try {
        if (!Yn) {
          const fe = await cp("/api/v1/user/me"), he = hr(fe.user), Te = String(he.id || he.email || "");
          if (!Te) throw new Error("Unable to identify the Workflow editor session.");
          Ci = `${Te}:${n.workflowId}`, await ZI(Ci), Yn = new KI(Te, n.workflowId, localStorage);
        }
        const oe = await vp(n.workflowId);
        if (u.reset(oe), !Ni.value) {
          const fe = Yn.read(u.doc);
          Yn.write(fe), Ni.value = !0, JI(Ci, In);
          for (const he of fe) In(he);
        }
        m.value = /* @__PURE__ */ new Map(), p.value = "", Zt($s), $s = !1;
      } catch (oe) {
        p.value = We(oe, "Couldn’t load this Workflow.");
      }
    }
    function Es(oe = !1) {
      return $s ||= oe, wo ? (_s = !0, wo) : (wo = (async () => {
        d.value = !0;
        do
          _s = !1, await sm();
        while (_s);
        d.value = !1, wo = null;
      })(), wo);
    }
    async function am() {
      try {
        const fe = (await Vl()).find((he) => he.id === n.workflowId);
        if (!fe) return;
        fe.title && (o.value = fe.title), (fe.breadcrumb || fe.parent_name) && (r.value = fe.breadcrumb || fe.parent_name || ""), s.value = fe.has_draft_changes === !0;
      } catch {
      }
    }
    je(() => {
      am();
    });
    let xs = "";
    const In = GI({
      checkpoint: (oe) => {
        if (!Yn) throw new Error("Workflow edits are not ready to save.");
        Yn.write(oe);
      },
      engine: u,
      request: async (oe) => {
        const fe = await hp(n.workflowId, oe);
        return p.value = "", fe;
      },
      rebuild: Zt,
      recover: async (oe) => {
        xs = We(oe, "Couldn’t save the change."), await Es(), p.value = xs;
      }
    });
    QI(In, () => Ci);
    async function Ss() {
      if (!await In.flush()) throw new Error(xs);
    }
    async function Du(oe) {
      await In.flush() && oe();
    }
    async function Xn(oe, fe = !1) {
      if (W.value)
        return p.value = "Exit run view to edit this Workflow.", !1;
      if (!oe.length) return !1;
      if (!Ni.value)
        return p.value = "Wait for Workflow edits to finish loading.", !1;
      try {
        return await In(oe, fe);
      } catch (he) {
        return p.value = We(he, "Couldn’t preserve the pending change."), !1;
      }
    }
    async function Pu(oe) {
      if (!W.value && !(oe === "undo" && !u.doc.canUndo) && !(oe === "redo" && !u.doc.canRedo))
        try {
          if (!await In.flush()) return;
          u.applyResponse(await (oe === "undo" ? Zw : Jw)(n.workflowId)), Zt(), await Es();
        } catch (fe) {
          p.value = We(fe, oe === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Lu = async () => !1;
    const { canvasEl: bo, placeItem: Ii, placeNote: Bu, placeFrame: Vu, onDrop: lm, onDragOver: um } = bT({
      engine: u,
      layoutDir: U,
      apply: Xn,
      select: ke,
      catalog: te,
      getViewport: ws,
      screenToFlowCoordinate: Ou
    }), { onNodeDragStop: cm, runAutoLayout: dm, toggleDir: fm, fit: Fu } = WT({
      engine: u,
      layoutDir: U,
      viewingRun: W,
      canvasEl: bo,
      apply: Xn,
      prepareCanvasAction: () => Lu(),
      fitView: Qe,
      canvasFitOptions: Mi
    });
    let ko = null;
    function pm(oe) {
      R(), Jt();
      const fe = oe.nodes?.length ? oe.nodes : oe.node ? [oe.node] : [], he = new Set(fe.map((Te) => String(Te.id)));
      ko = yf(u.doc, U.value, he);
    }
    function hm(oe) {
      const fe = oe.node;
      if (!fe) return;
      R();
      const he = String(fe.id), Te = u.doc.nodes[he], Ke = Te ? tt(Te.title, Te.ref) : he, Je = Math.round(fe.position.x), pt = Math.round(fe.position.y);
      P.value = `Dragging “${Ke}” · x: ${Je}, y: ${pt}`, ko || (ko = yf(u.doc, U.value, /* @__PURE__ */ new Set([he])));
      const hn = Te ? Yt(Te) : { width: 268, height: 96 };
      L.value = CT(he, fe.position, hn, ws(), ko);
    }
    function vm(oe) {
      ko = null, P.value = "", L.value = { x: null, y: null }, cm(oe);
    }
    function Mi(oe = 250) {
      const fe = bo.value?.getBoundingClientRect().width || 0, he = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return qv(oe, fe > 0 && fe <= 640 ? 0.04 : 0.14, he);
    }
    const {
      connectStatus: gm,
      connectMessage: mm,
      connectXY: ym,
      connectLineStyle: wm,
      isValidConnection: bm,
      onConnect: Ti,
      onEdgeUpdate: km,
      onConnectEnd: _m,
      onCanvasMouseMove: $m,
      pendingEdge: zu,
      autoMapped: Em,
      intentRev: xm,
      dismissPending: Hu,
      acceptPending: Sm,
      openPendingMapper: Cm,
      dismissAutoMapped: Nm,
      openAutoMapped: Im,
      clearIntentOverlays: Cs,
      pruneIntent: Mm,
      decorateEdges: Tm
    } = pT({
      engine: u,
      apply: Xn,
      select: ke,
      layoutDir: U,
      viewingRun: W
    }), {
      connectionsOpen: Om,
      connectionSources: Am,
      connectionTargets: Rm,
      connectionEdges: Dm,
      connectionTargetHandle: Pm,
      openConnections: Lm,
      closeConnections: Bm,
      createConnection: Vm
    } = GT({
      engine: u,
      revision: c,
      layoutDir: U,
      clearIntentOverlays: Cs,
      rememberOverlayInvoker: y,
      restoreOverlayFocusFallback: E,
      onConnect: Ti
    }), {
      pendingOverlaySize: Fm,
      pendingAnchor: zm,
      autoMapAnchored: Hm,
      connectHintPosition: Um,
      measurePending: qm,
      measureAuto: Wm
    } = oO({
      engine: u,
      flowNodes: S,
      canvasEl: bo,
      findNode: Ng,
      getViewport: ws,
      revision: c,
      viewportRevision: ks,
      intentRevision: xm,
      pendingEdge: zu,
      autoMapped: Em,
      connectXY: ym,
      rebuild: Zt
    }), {
      latestRun: _o,
      runsOpen: Ns,
      runRows: jm,
      runsLoading: Gm,
      runsError: Ym,
      simOpen: Is,
      simBusy: Xm,
      simInput: Km,
      simInputKey: Zm,
      simError: Jm,
      simInputValid: Qm,
      startInputSchema: ey,
      startHasFields: ty,
      canRunSimulate: ny,
      stopRun: oy,
      runGone: iy,
      seedLatestRun: ry,
      toggleRuns: sy,
      viewRun: ay,
      openRun: ly,
      openSim: uy,
      closeSim: cy,
      rerunSameInput: dy,
      onSimInput: fy,
      onSimValid: py,
      runSimulate: hy
    } = ST({
      engine: u,
      workflowId: n.workflowId,
      rev: c,
      runState: ie,
      viewingRun: W,
      viewingNodeHeaders: ce,
      rebuild: Zt,
      clearSelection: Me,
      error: p,
      panelOpen: be,
      historyOpen: we,
      requireSavedEdits: Ss
    });
    je(() => {
      ry();
    });
    const Kn = G({}), Oi = /* @__PURE__ */ new Map();
    Ne(() => [n.workflowId, _o.value?.run_id], () => {
      Kn.value = {}, Oi.clear();
    }), Ne(() => [K.value?.id, _o.value?.run_id, !!W.value], async ([oe, fe, he]) => {
      if (!oe || !fe || he) return;
      const Te = `${fe}:${oe}`;
      if (Te in Kn.value) return;
      const Ke = (Oi.get(Te) || 0) + 1;
      Oi.set(Te, Ke);
      try {
        const Je = await Wl(n.workflowId, fe, oe);
        if (Oi.get(Te) !== Ke || _o.value?.run_id !== fe) return;
        const pt = yp(Je);
        Kn.value = {
          ...Kn.value,
          [Te]: { input: pt.input ?? void 0, output: pt.output ?? void 0 }
        };
      } catch {
      }
    }, { immediate: !0 });
    const vy = q(() => {
      const oe = K.value, fe = _o.value?.run_id;
      if (!(!oe || !fe))
        return Kn.value[`${fe}:${oe.id}`]?.input;
    }), gy = q(() => {
      const oe = K.value, fe = _o.value;
      if (!oe || !fe) return;
      const he = Kn.value[`${fe.run_id}:${oe.id}`]?.output;
      return he !== void 0 ? he : oe.kind === "finish" ? fe.output : void 0;
    }), my = q(() => K.value ? ie.value.answerRoute?.[K.value.id] : void 0);
    function yy(oe) {
      u.doc.nodes[oe] && (ke("node", oe), ze(() => {
        try {
          Qe({ nodes: [oe], padding: 0.4, duration: 220, maxZoom: 1.2 });
        } catch {
        }
      }));
    }
    const Ms = G(null);
    let Ts = 0;
    function Uu(oe) {
      if (oe)
        return u.doc.nodes[oe] ? { nodeIds: [oe], noteIds: [] } : u.doc.notes[oe] ? { nodeIds: [], noteIds: [oe] } : { nodeIds: [], noteIds: [] };
      const fe = bs.value.filter((Je) => Je.type !== "wfContainer").map((Je) => String(Je.id)), he = fe.length ? fe : [O.value, H.value].filter((Je) => !!Je), Te = he.filter((Je) => Je in u.doc.nodes), Ke = he.filter((Je) => Je in u.doc.notes);
      return { nodeIds: Te, noteIds: Ke };
    }
    function qu(oe) {
      if (W.value) return;
      const { nodeIds: fe, noteIds: he } = Uu(oe), Te = zv(u.doc, U.value, fe, he);
      Te && (Ms.value = Te, Ts = 0);
    }
    async function wy() {
      W.value || !Ms.value || (Ts += 1, await wf(
        Hv(Ms.value, Ts),
        Xn,
        ke,
        (oe) => {
          p.value = We(oe, "Couldn’t paste the selection.");
        }
      ));
    }
    async function Wu(oe) {
      if (W.value) return;
      const { nodeIds: fe, noteIds: he } = Uu(oe), Te = MT(u.doc, U.value, fe, he);
      Te && await wf(
        Te,
        Xn,
        ke,
        (Ke) => {
          p.value = We(Ke, "Couldn’t duplicate the selection.");
        }
      );
    }
    function by() {
      const oe = Ig.value.filter((fe) => fe.selectable !== !1);
      oe.length && Mg(oe);
    }
    const {
      openShare: ky,
      toggleHistory: _y,
      closeHistory: $y,
      openAddTrigger: Ey,
      closeAddTrigger: xy,
      openSim: ju,
      closeRunDialog: Sy,
      toggleRuns: Cy,
      closeRuns: Ny
    } = qT({
      workflowId: n.workflowId,
      shareOpen: B,
      shareHost: F,
      historyOpen: we,
      addTriggerOpen: xe,
      runsOpen: Ns,
      simOpen: Is,
      publishedVersion: Nn,
      error: p,
      clearIntentOverlays: Cs,
      rememberOverlayInvoker: y,
      restoreOverlayFocusFallback: E,
      openRunDialog: uy,
      closeSim: cy,
      toggleRunsPanel: sy
    }), Os = G(!1);
    function Iy(oe = null) {
      !Nn.value || W.value || (Cs(), y(oe), Os.value = !0, we.value = !1, Ns.value = !1, Is.value = !1, xe.value = !1);
    }
    function My() {
      Os.value = !1, E();
    }
    let Gu = () => !1;
    const { rootEl: Mn, spacePanning: Ty, onKeyDown: Oy, focusPaletteSearch: Ay } = xT({
      deleteSelection: ps,
      runHistory: Pu,
      paletteOpen: Ae,
      hasSelection: Ie,
      clearSelection: Me,
      dismissOpenMenu: () => Gu(),
      leaveInspectorLevel: () => Qu(),
      copySelection: () => qu(),
      pasteSelection: () => {
        wy();
      },
      duplicateSelection: () => {
        Wu();
      },
      selectAll: by,
      runWorkflow: () => {
        W.value || ju();
      },
      fit: () => Fu(),
      zoomSelection: () => {
        const oe = bs.value.map((fe) => fe.id);
        oe.length && Qe({ nodes: oe, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: Yu,
      nodeMenu: Tn,
      paneMenuEl: Ry,
      nodeMenuEl: Dy,
      onPaneContextMenu: Py,
      onNodeContextMenu: Ly,
      closePaneMenu: Xu,
      closeNodeMenu: Jt,
      onMenuKeyDown: By,
      menuAddStep: Vy,
      menuAddNote: Fy,
      menuAddFrame: zy,
      dropPicker: Ku,
      openEdgeInsertPicker: Hy,
      onConnectStart: Uy,
      onConnect: qy,
      onConnectEnd: Wy,
      closeDropPicker: Zu,
      dropPickerPick: jy
    } = JT({
      viewingRun: W,
      catalog: te,
      paletteOpen: Ae,
      screenToFlowCoordinate: Ou,
      placeItem: Ii,
      placeNote: Bu,
      placeFrame: Vu,
      focusPaletteSearch: Ay,
      onConnect: Ti,
      settleConnectHint: _m,
      onSelectNode: (oe) => {
        u.doc.nodes[oe] && ke("node", oe);
      }
    });
    Gu = () => Tn.value ? (Jt(), !0) : Yu.value ? (Xu(), !0) : Ku.value ? (Zu(), !0) : !1, Rt = Hy;
    const Gy = q(() => (c.value, Tn.value && u.doc.nodes[Tn.value.nodeId] || null)), Yy = q(() => {
      const oe = Gy.value;
      return !oe || hi(oe.kind) || oe.pinned === !0 || !!oe.boundary;
    });
    function Xy() {
      const oe = Tn.value?.nodeId;
      Jt(), oe && qu(oe);
    }
    function Ky() {
      const oe = Tn.value?.nodeId;
      Jt(), oe && Wu(oe);
    }
    function Zy() {
      const oe = Tn.value?.nodeId;
      Jt(), oe && Sn(oe);
    }
    const Ju = TT({
      rootEl: Mn,
      panelOpen: be,
      paletteOpen: Ae,
      hasSelection: Ie,
      viewingRun: W,
      clearSelection: Me,
      reframe: () => {
        try {
          Qe(Mi(180));
        } catch {
        }
      }
    }), { narrow: Jy, inspectorVisible: Qy, togglePalette: ew, openInspector: tw, closeInspector: nw, leaveInspectorLevel: Qu } = Ju;
    Lu = Ju.prepareCanvasAction;
    function ow(oe) {
      const fe = te.value.find((he) => !he.ref && String(he.kind) === oe);
      Hu(), Ae.value = !0, ne.value = fe ? `Suggested step: ${fe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let ec = "";
    Ne(d, (oe) => {
      const fe = n.runId || "";
      oe || !fe || fe === ec || p.value || (ec = fe, ly(fe));
    }), gO({
      workflowId: n.workflowId,
      engine: u,
      catalog: te,
      catalogErrors: Q,
      catalogLoading: le,
      load: Es,
      loadPublishedState: ms,
      rebuild: Zt
    });
    const iw = lp({
      rootEl: Mn,
      canvasEl: bo,
      shareHost: F,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: ie,
      viewingRun: W,
      runGone: iy,
      onKeyDown: Oy,
      paletteOpen: Ae,
      countLabel: Wg,
      canUndo: jg,
      canRedo: Gg,
      layoutDir: U,
      runsOpen: Ns,
      simBusy: Xm,
      publishedVersion: Nn,
      exportBusy: xi,
      historyOpen: we,
      publishBusy: Cn,
      publishedRunOpen: Os,
      openPublishedRun: Iy,
      closePublishedRun: My,
      togglePalette: ew,
      runHistory: Pu,
      fit: Fu,
      runAutoLayout: dm,
      toggleDir: fm,
      openConnections: Lm,
      toggleRuns: Cy,
      openAddTrigger: Ey,
      openShare: ky,
      openSim: ju,
      exportDefinition: Si,
      toggleHistory: _y,
      doPublish: ge,
      connectionsOpen: Om,
      connectionSources: Am,
      connectionTargets: Rm,
      connectionEdges: Dm,
      connectionTargetHandle: Pm,
      removeEdge: pn,
      closeConnections: Bm,
      createConnection: Vm,
      runRows: jm,
      runsLoading: Gm,
      runsError: Ym,
      viewRun: ay,
      closeRuns: Ny,
      simOpen: Is,
      startInputSchema: ey,
      simInput: Km,
      simInputKey: Zm,
      startHasFields: ty,
      simInputValid: Qm,
      simError: Jm,
      canRunSimulate: ny,
      closeRunDialog: Sy,
      runSimulate: hy,
      onSimInput: fy,
      onSimValid: py,
      definitionEditSeq: ys,
      requireSavedEdits: Ss,
      closeHistory: $y,
      addTriggerOpen: xe,
      closeAddTrigger: xy,
      shareOpen: B,
      dropPicker: Ku,
      catalog: te,
      dropPickerPick: jy,
      closeDropPicker: Zu,
      paneMenu: Yu,
      paneMenuEl: Ry,
      closePaneMenu: Xu,
      onMenuKeyDown: By,
      menuAddStep: Vy,
      menuAddNote: Fy,
      menuAddFrame: zy,
      nodeMenu: Tn,
      nodeMenuEl: Dy,
      nodeMenuLocked: Yy,
      closeNodeMenu: Jt,
      nodeMenuCopy: Xy,
      nodeMenuDuplicate: Ky,
      nodeMenuDelete: Zy,
      stopRun: oy,
      spacePanning: Ty,
      error: p,
      errorView: Ug,
      catalogLoading: le,
      catalogErrors: Q,
      placeItem: Ii,
      placeNote: Bu,
      placeFrame: Vu,
      onDrop: lm,
      onDragOver: um,
      onCanvasMouseMove: $m,
      flowId: Ze,
      flowNodes: S,
      flowEdges: _,
      nodeTypes: re,
      edgeTypes: ve,
      connectLineStyle: wm,
      isValidConnection: bm,
      onNodeClick: hs,
      onEdgeClick: $i,
      onPaneClick: Ei,
      onPaneContextMenu: Py,
      onNodeContextMenu: Ly,
      onConnectStart: Uy,
      onConnect: qy,
      onEdgeUpdate: km,
      onConnectEnd: Wy,
      onNodeDragStart: pm,
      onNodeDrag: hm,
      onNodeDragStop: vm,
      onEdgeMouseEnter: I,
      onEdgeMouseLeave: x,
      onViewportMove: Tg,
      isEmpty: Yg,
      failedNode: Fg,
      failedNodeTitle: zg,
      failedReason: Hg,
      openFailedDetails: qg,
      connectStatus: gm,
      connectHintPosition: Um,
      connectMessage: mm,
      autoMapAnchored: Hm,
      measureAuto: Wm,
      openAutoMapped: Im,
      dismissAutoMapped: Nm,
      pendingEdge: zu,
      pendingAnchor: zm,
      availableSteps: Z,
      pendingOverlaySize: Fm,
      measurePending: qm,
      acceptPending: Sm,
      showSuggestedNode: ow,
      openPendingMapper: Cm,
      dismissPending: Hu,
      loading: d,
      documentReady: Ni,
      panelOpen: be,
      hasSelection: Ie,
      openInspector: tw,
      narrowEditor: Jy,
      inspectorVisible: Qy,
      closeInspector: nw,
      leaveInspectorLevel: Qu,
      selectedNode: K,
      selectedRunStatus: Vg,
      selectedRunAnswerRoute: my,
      viewingNodeHeaders: ce,
      clearSelection: Me,
      rerunSameInput: dy,
      focusNode: yy,
      selectedEdge: pe,
      selectedNote: $e,
      selectedEdgeUpstream: Ag,
      selectedEdgeDownstream: Rg,
      selectedEdgeSourceTitle: Dg,
      selectedEdgeTargetTitle: Pg,
      selectedNodeUpstream: Lg,
      selectedCombineConflict: Bg,
      updateNode: ft,
      removeSelectedNode: dn,
      updateEdge: mo,
      removeSelectedEdge: fn,
      updateNote: Gn,
      removeSelectedNote: yo,
      selectedNodeOutEdges: Xg,
      selectedNodeHasPinnedOutput: Kg,
      selectedNodePinnedOutput: Zg,
      selectedNodeUpstreamTitle: Jg,
      selectedNodeUpstreamPinnedOutput: Qg,
      selectedNodeLatestInput: vy,
      selectedNodeLatestOutput: gy,
      togglePinOutput: T,
      select: ke,
      portPopoverModel: em,
      closePortPopover: R,
      portJumpToNode: tm,
      portEditEdge: nm,
      portDisconnectEdge: om,
      portConnectExisting: im,
      portInsertStep: rm,
      dragHudText: P,
      dragGuideScreen: L
    });
    return (oe, fe) => (w(), ue(SV, {
      "workflow-id": n.workflowId,
      model: f(iw),
      onBack: fe[0] || (fe[0] = (he) => Du(() => i("back"))),
      onOpenWorkflow: fe[1] || (fe[1] = (he, Te) => Du(() => i("open-workflow", he, Te)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), NV = { class: "wfp" }, IV = {
  key: 0,
  class: "wfp-state"
}, MV = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, TV = /* @__PURE__ */ Ce({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: ht(qh), wfNote: ht(lv), wfFrame: ht(uv), wfContainer: ht(cv) }, i = { "mapping-completeness": ht(dv) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: s } = Ue(o);
    s(() => {
      r(qv(0));
    });
    const a = vt([]), l = vt([]), u = G(!0), c = G("");
    async function d() {
      u.value = !0, c.value = "";
      try {
        const p = wv(await vp(t.workflowId)), h = Lv(p);
        a.value = h.flowNodes, l.value = h.flowEdges;
      } catch (p) {
        c.value = p instanceof Error ? p.message : "The workflow could not load.";
      } finally {
        u.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (p, h) => (w(), C("div", NV, [
      u.value ? (w(), C("div", IV, [
        V(f(se), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        h[0] || (h[0] = me(" Loading workflow…", -1))
      ])) : c.value ? (w(), C("div", MV, j(c.value), 1)) : (w(), ue(f(Vh), {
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
          V(f(Xv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), OV = /* @__PURE__ */ Ce({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = tp(), n = pw(), i = G(null), o = G({ id: "", title: "" });
    Ne(
      () => t.value?.route,
      () => {
        i.value = null;
      }
    );
    const r = q(() => i.value ?? t.value?.route ?? ""), s = q(() => r.value.replace(/^\//, "").split("/")), a = q(() => s.value[1] === "return" ? decodeURIComponent(s.value[2] || "") : "");
    function l(E) {
      const S = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(E.trim()), _ = S ? S[1] : "";
      return _ && _ !== "/" ? _ : "";
    }
    const u = q(() => l(r.value)), c = q(() => o.value.id === u.value ? o.value.title : ""), d = q(() => s.value[1] === "runs" ? decodeURIComponent(s.value[2] || "") : "");
    function p(E, S) {
      S !== void 0 && (o.value = { id: l(E), title: S }), i.value = E, n("navigate", { route: E });
    }
    function h() {
      a.value ? n("navigate", { route: a.value }) : p("");
    }
    function g() {
      a.value && n("navigate", { route: a.value });
    }
    const b = G(null), y = q(() => t.value?.mode === "preview");
    return (E, S) => (w(), C("div", {
      ref_key: "rootEl",
      ref: b,
      class: "wf"
    }, [
      y.value && u.value ? (w(), ue(TV, {
        key: 0,
        "workflow-id": u.value
      }, null, 8, ["workflow-id"])) : u.value ? (w(), ue(CV, {
        key: u.value,
        "workflow-id": u.value,
        "workflow-title": c.value,
        "run-id": d.value,
        onBack: h,
        onOpenWorkflow: p,
        onPublished: g
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (w(), ue(Vk, {
        key: 2,
        onOpen: S[0] || (S[0] = (_, m) => p(_, m))
      }))
    ], 512));
  }
}), AV = {
  install(e) {
    e.use(vw), e.use(gw);
  }
}, wF = {
  rootComponent: OV,
  plugins: [hw, AV]
};
export {
  wF as mountConfig
};
