import { u as tp, b as np, a as dw, P as fw } from "./wc-runtime-BGqR6wyP.js";
import pw from "primevue/confirmationservice";
import hw from "primevue/toastservice";
import { watch as Ne, onBeforeUnmount as et, defineComponent as Ce, ref as G, nextTick as ze, openBlock as w, createElementBlock as N, normalizeStyle as Ge, renderSlot as Ye, createCommentVNode as Y, computed as W, onMounted as je, onUpdated as vw, createElementVNode as v, createVNode as B, unref as f, normalizeClass as $e, toDisplayString as j, withCtx as ae, withModifiers as Re, Fragment as fe, renderList as Te, createTextVNode as ye, withKeys as ot, createBlock as ue, withDirectives as Ft, createPropsRestProxy as gw, toRef as De, getCurrentScope as op, inject as Tt, effectScope as ip, provide as ln, getCurrentInstance as Gn, useAttrs as Rl, mergeProps as Ho, Teleport as mw, useSlots as rp, onUnmounted as yw, reactive as Dl, onScopeDispose as Qi, resolveDynamicComponent as _n, onBeforeMount as ww, shallowRef as ht, isMemoSame as bw, toValue as Le, isRef as Pl, toRefs as kw, customRef as _w, resolveComponent as sp, h as qe, markRaw as pt, readonly as $w, watchEffect as ap, normalizeProps as Ew, vShow as Mo, vModelText as fr, proxyRefs as lp, createStaticVNode as xw } from "vue";
import { on as Qn, api as vo, loadByTagName as Wr, host as up } from "@wippy-fe/proxy";
import { v as Sw, l as Cw } from "./cutTitle-6veEhyuz.js";
import ct from "primevue/inputtext";
import we from "primevue/button";
import Xe from "primevue/message";
import nc from "primevue/skeleton";
import qt from "primevue/dialog";
import { Icon as se } from "@iconify/vue";
import { p as Nw, a as pr, s as Iw, g as cp, h as We, i as Uo, b as dp, c as Bt, F as Wt, o as jr, d as fp, k as qo, e as hi, f as pp, K as dt, r as Mw, C as Tw, j as Rs, l as Ow, m as oc, n as Aw, B as Rw } from "./node-policy-DPNYAcJ6.js";
import { n as Hn, s as Ll, a as Dw, u as Pw, c as Lw, d as Bw, l as Bl, b as Vw, e as ic, f as hp, g as Fw, h as rc, i as sc, t as zw, j as Vl, k as Gr, m as Fl, o as Hw, p as ac, _ as Uw, q as qw, r as Ww, v as jw, w as Gw, x as Yw, y as Xw, z as Kw, A as vp } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { r as Yt, a as hr, b as ao, c as zl, f as Hl, i as Zw, s as Jw, d as lc, e as uc, g as gp, p as cc, n as Qw, h as Lo, j as Wo, k as vr, l as mp, m as eb, o as tb, q as yp, t as nb, u as dc } from "./http-error-CRidSdrU.js";
import wp from "primevue/iconfield";
import bp from "primevue/inputicon";
import Ht from "primevue/select";
import gr from "primevue/selectbutton";
import xt from "primevue/progressspinner";
import $t from "primevue/tag";
import ob from "primevue/fileupload";
import Ul from "primevue/textarea";
import { useConfirm as kp } from "primevue/useconfirm";
import { useToast as ib } from "primevue/usetoast";
import { g as fc, s as rb, l as Za, a as sb, _ as Eo, b as ql, e as ab, c as pc } from "./RunPayload.vue_vue_type_script_setup_true_lang-B9Yh39JL.js";
import { p as lb, P as ub, l as _p, g as $p, a as cb, r as db } from "./versions-CXDRgYPz.js";
import Ep from "primevue/confirmdialog";
import fb from "primevue/drawer";
import pb from "primevue/toast";
import hc from "primevue/tab";
import hb from "primevue/tablist";
import vb from "primevue/tabs";
import { _ as er } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as gb } from "./errMsg-CxKGcp1F.js";
import { _ as Wl, h as eo, A as vc } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-Pg6gLB2C.js";
import jo from "primevue/inputnumber";
import mb from "primevue/panel";
import yb from "primevue/buttongroup";
function xo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function wb(e, t) {
  return e;
}
function bb(e, t, n) {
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
      meta: wb(xo(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function kb(e, t) {
  const n = bb(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function _b(e, t, n, i) {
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
    const u = kb(c);
    if (!u) return;
    const d = e.value.find((h) => t(h) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((h) => t(h) !== u.component_id)) : d && s(u.component_id, { job_id: u.deletion_job_id });
  });
  return et(() => {
    a(), typeof l == "function" && l();
  }), { acceptDeletion: s };
}
async function jl(e, t) {
  const n = Hn(t), i = await Nw(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = pr(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return Hn(r);
}
function gc(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function $b(e) {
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
async function Gl(e) {
  const t = await cp(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return $b(t.flow);
}
async function Eb(e) {
  let t;
  try {
    t = (await vo.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const s = Iw(r);
    throw s ? new Error(s) : r;
  }
  const n = pr(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = pr(n.flow), o = String(i.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(i.title || "Imported Workflow") };
}
function Ai(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function xp({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Ai(e?.activeElement ?? null) || (t && Ai(t) && t.focus(), !Ai(e?.activeElement ?? null) && n && Ai(n) && n.focus()), !0) : !1;
}
const xb = "__ungrouped__", Sb = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function Cb(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function Nb(e) {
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
function Ib(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function Mb(e, t) {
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
function Tb(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const i = hr(n.status), o = n.started_at || n.finished_at || null, r = Yt(o, t), s = ao(n.status), a = zl(n), l = Mb(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: i,
    icon: Sb[i],
    label: o ? r : s,
    duration: l,
    status: n.status,
    cause: a,
    title: [s, o ? r : "", l, a].filter(Boolean).join(" · ")
  };
}
function Ob(e, t = Date.now()) {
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
    labels: Hn(e.labels),
    groupId: e.group_id ?? null,
    groupName: (e.group_name ?? "").trim(),
    groupColor: e.group_color ?? "slate",
    preview: e.preview ?? null,
    location: Ib(e),
    subline: Cb(n, i),
    status: Nb(e),
    lastRun: Tb(e, t),
    updated: e.updated_at ? Yt(e.updated_at, t) : "No edits"
  };
}
function Ab(e, t = Date.now()) {
  return e.map((n) => Ob(n, t));
}
function Rb(e, t, n) {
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
    key: `folder:${xb}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: r
  }), i;
}
function Db(e) {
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
const Ja = "", Pb = "No label";
function Lb(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Ll(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function Sp(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Ll(i, n)) ? e : [...e, n];
}
function Cp(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Ll(i, n)) : e;
}
function Bb(e) {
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
  return n.length && i.push({ key: Ja, header: Pb, rows: n }), i;
}
class Vb {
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
}, Np = {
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
}, Yr = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function vt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function Go(e) {
  const t = { id: e.id || vt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Yr) e[n] !== void 0 && (t[n] = e[n]);
  return { type: He.NODE_ADD, body: t };
}
function Ip(e, t) {
  return { type: He.NODE_UPDATE, body: { id: e, ...t } };
}
function mc(e) {
  return { type: He.NODE_REMOVE, body: { id: e } };
}
function Yo(e) {
  const t = { id: e.id || vt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: He.EDGE_ADD, body: t };
}
function mr(e, t) {
  return { type: He.EDGE_UPDATE, body: { id: e, ...t } };
}
function Xo(e) {
  return { type: He.EDGE_REMOVE, body: { id: e } };
}
function Qa(e) {
  const t = { id: e.id || vt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: He.NOTE_ADD, body: t };
}
function Fb(e, t) {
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
function zb(e) {
  return { type: He.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const wc = { type: "object", properties: {} };
function Hb() {
  const e = vt(), t = vt();
  return [
    Go({ id: e, kind: "start", title: "Start", config: { input_schema: wc } }),
    _t(e, 240, 80),
    Go({ id: t, kind: "finish", title: "Finish", config: { output_schema: wc } }),
    _t(t, 240, 340)
  ];
}
const Ub = 2e3;
function bc(e) {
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
    zIndex: { default: Ub }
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
      }, m = bc($);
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
      const I = y.getBoundingClientRect(), _ = bc({
        ...$,
        containingBlockOrigin: { left: I.left, top: I.top },
        panelHeight: I.height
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
    return document.addEventListener("click", h), document.addEventListener("keydown", p, !0), window.addEventListener("resize", g), window.addEventListener("scroll", g, !0), et(() => {
      d(), document.removeEventListener("click", h), document.removeEventListener("keydown", p, !0), window.removeEventListener("resize", g), window.removeEventListener("scroll", g, !0);
    }), (b, y) => e.open ? (w(), N("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ge(r.value)
    }, [
      Ye(b.$slots, "default")
    ], 4)) : Y("", !0);
  }
}), qb = { class: "kx-head-icon" }, Wb = { class: "kx-head-text" }, jb = { class: "wf-head-title-row" }, Gb = { class: "kx-head-actions" }, Yb = { class: "wf-view-lbl" }, Xb = {
  key: 0,
  class: "wf-filter-count"
}, Kb = { class: "wf-pop-head" }, Zb = { class: "wf-pop-chips" }, Jb = ["onClick"], Qb = { class: "wf-pop-sec" }, e1 = { class: "wf-pop-chips wf-pop-chips--scroll" }, t1 = ["onClick"], n1 = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, o1 = {
  key: 0,
  class: "wf-pop-empty"
}, i1 = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", r1 = /* @__PURE__ */ Ce({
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
      const M = T.toLowerCase(), D = n.selectedLabels.some((F) => F.toLowerCase() === M) ? n.selectedLabels.filter((F) => F.toLowerCase() !== M) : [...n.selectedLabels, T];
      i("update:selectedLabels", D);
    }
    function $(T) {
      const M = T.toLowerCase();
      return n.selectedLabels.some((A) => A.toLowerCase() === M);
    }
    function m() {
      i("update:statusFilter", null), i("update:selectedLabels", []), u.value = "";
    }
    function I() {
      a.value?.querySelectorAll('[data-testid="view-mode"] button')?.forEach((A, D) => {
        const F = o[D]?.label;
        F && A.setAttribute("aria-label", F);
      }), a.value?.querySelectorAll('[data-testid="group-by-seg"] button')?.forEach((A, D) => {
        const F = r[D]?.label;
        F && A.setAttribute("aria-label", `Group by ${F}`);
      });
    }
    je(I), vw(I);
    function _(T) {
      return T.currentTarget instanceof HTMLElement ? T.currentTarget : null;
    }
    return (T, M) => (w(), N("header", {
      ref_key: "headerEl",
      ref: a,
      class: "kx-head wf-head-unified"
    }, [
      v("div", qb, [
        B(f(se), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      v("div", Wb, [
        v("div", jb, [
          v("h1", {
            class: "kx-title",
            title: i1
          }, "Workflows"),
          v("span", {
            class: $e(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, j(g.value), 3)
        ])
      ]),
      v("div", Gb, [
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
          option: ae(({ option: A }) => [
            B(f(se), {
              icon: A.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", Yb, j(A.label), 1)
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
          "onUpdate:modelValue": y
        }, null, 8, ["model-value", "options"]),
        B(f(Ht), {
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
        B(f(wp), { class: "kx-search" }, {
          default: ae(() => [
            B(f(bp), null, {
              default: ae(() => [
                B(f(se), {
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
              onInput: M[0] || (M[0] = (A) => i("update:q", A.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        B(f(we), {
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
            B(f(se), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            M[7] || (M[7] = v("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            p.value > 0 ? (w(), N("span", Xb, j(p.value), 1)) : Y("", !0)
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
          onClick: M[1] || (M[1] = (A) => i("create-folder", _(A)))
        }, {
          default: ae(() => [
            B(f(se), {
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
          onClick: M[2] || (M[2] = (A) => i("import", _(A)))
        }, {
          default: ae(() => [
            B(f(se), {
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
          onClick: M[3] || (M[3] = (A) => i("create", _(A)))
        }, {
          default: ae(() => [
            B(f(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            M[10] || (M[10] = v("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      B(to, {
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
            v("div", Kb, [
              M[11] || (M[11] = v("span", null, "Filter workflows", -1)),
              p.value > 0 ? (w(), N("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: m
              }, "Reset")) : Y("", !0)
            ]),
            M[12] || (M[12] = v("div", { class: "wf-pop-sec" }, "Status", -1)),
            v("div", Zb, [
              (w(), N(fe, null, Te(s, (A) => v("button", {
                key: A.label,
                type: "button",
                class: $e(["wf-pop-chip", { "is-selected": e.statusFilter === A.value }]),
                onClick: (D) => i("update:statusFilter", A.value)
              }, j(A.label), 11, Jb)), 64))
            ]),
            d.value.length ? (w(), N(fe, { key: 0 }, [
              v("div", Qb, "Labels (" + j(d.value.length) + ")", 1),
              B(f(ct), {
                modelValue: u.value,
                "onUpdate:modelValue": M[4] || (M[4] = (A) => u.value = A),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              v("div", e1, [
                (w(!0), N(fe, null, Te(h.value, (A) => (w(), N("button", {
                  key: A.label,
                  type: "button",
                  class: $e(["wf-pop-chip", { "is-selected": $(A.label) }]),
                  onClick: (D) => S(A.label)
                }, [
                  v("span", null, j(A.label), 1),
                  A.count > 0 ? (w(), N("span", n1, j(A.count), 1)) : Y("", !0)
                ], 10, t1))), 128)),
                h.value.length ? Y("", !0) : (w(), N("span", o1, "No matching labels"))
              ])
            ], 64)) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), s1 = { key: 0 }, Mp = /* @__PURE__ */ Ce({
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
      n.value ? (w(), N(fe, { key: 0 }, [
        v("span", null, [
          o[3] || (o[3] = ye("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (w(), N("span", s1, ": " + j(e.state.deletion_job.last_error), 1)) : Y("", !0)
        ]),
        B(f(we), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Re((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : (w(), N(fe, { key: 1 }, [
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
function Xr(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const a1 = ["viewBox"], l1 = ["d"], u1 = ["x", "y", "width", "height"], c1 = ["x", "y"], d1 = ["x", "y"], f1 = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, p1 = {
  key: 6,
  points: "20 6 9 17 4 12"
}, h1 = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, v1 = ["x", "y"], g1 = ["cx", "cy"], m1 = {
  key: 1,
  class: "wf-dag-empty"
}, Tp = /* @__PURE__ */ Ce({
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
    }), et(() => {
      o?.disconnect(), o = null;
    });
    const r = W(() => {
      const s = t.preview;
      if (!s || !s.nodes.length) return { nodes: [], edges: [] };
      const a = s.nodes.slice(0, 12), l = [...new Set(a.map((M) => Math.round(M.x / 10) * 10))].sort((M, A) => M - A), c = /* @__PURE__ */ new Map();
      l.forEach((M, A) => c.set(M, A));
      const u = Math.max(1, l.length), d = 14, h = u >= 6 ? 10 : 14, p = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - h * (u - 1)) / u))), g = 24, b = u * p + (u - 1) * h, y = Math.max(d, (t.width - b) / 2), E = t.topPad, $ = Math.max(g, t.height - E - 14 - g), m = Math.max(4, Math.floor((p - 24) / 4.8)), I = /* @__PURE__ */ new Map();
      a.forEach((M, A) => {
        const D = c.get(Math.round(M.x / 10) * 10) ?? 0, F = I.get(D) ?? [];
        F.push(A), I.set(D, F);
      });
      const _ = new Array(a.length);
      for (const [M, A] of I.entries()) {
        A.sort((R, J) => a[R].y - a[J].y);
        const D = A.length, F = y + M * (p + h);
        A.forEach((R, J) => {
          const k = a[R];
          let C;
          if (D === 1)
            C = E + k.y / 100 * $;
          else {
            const P = Math.min(g + 10, $ / Math.max(1, D - 1)), L = P * (D - 1);
            C = E + ($ - L) / 2 + J * P;
          }
          const x = k.l.length > m ? `${k.l.slice(0, m - 1)}…` : k.l;
          _[R] = { id: k.id, k: k.k, label: x, x: F, y: C, w: p, h: g };
        });
      }
      const T = [];
      return s.edges.slice(0, 24).forEach((M, A) => {
        const D = _[M[0]], F = _[M[1]];
        if (!D || !F) return;
        const R = D.x + D.w, J = D.y + D.h / 2, k = F.x, C = F.y + F.h / 2, x = Math.max(10, Math.abs(k - R) * 0.48), P = `M ${R.toFixed(1)} ${J.toFixed(1)} C ${(R + x).toFixed(1)} ${J.toFixed(1)}, ${(k - x).toFixed(1)} ${C.toFixed(1)}, ${k.toFixed(1)} ${C.toFixed(1)}`;
        T.push({ key: `e-${A}`, d: P, branch: M[2] ?? "" });
      }), { nodes: _, edges: T };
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
        (w(!0), N(fe, null, Te(r.value.edges, (l) => (w(), N("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: $e(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, l1))), 128)),
        (w(!0), N(fe, null, Te(r.value.nodes, (l) => (w(), N("g", {
          key: l.id,
          class: $e(["wf-dag-node", `wf-dag-node--${l.k}`])
        }, [
          v("rect", {
            x: l.x,
            y: l.y,
            width: l.w,
            height: l.h,
            rx: "6",
            class: "wf-dag-node-bg"
          }, null, 8, u1),
          v("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, c1),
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
            l.k === "trigger" ? (w(), N("polygon", f1)) : l.k === "agent" ? (w(), N(fe, { key: 1 }, [
              a[0] || (a[0] = v("rect", {
                x: "5",
                y: "7",
                width: "14",
                height: "11",
                rx: "2"
              }, null, -1)),
              a[1] || (a[1] = v("path", { d: "M12 7V4M9 12h.01M15 12h.01" }, null, -1))
            ], 64)) : l.k === "condition" ? (w(), N(fe, { key: 2 }, [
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
            ], 64)) : l.k === "tool" ? (w(), N(fe, { key: 3 }, [
              a[6] || (a[6] = v("polyline", { points: "16 18 22 12 16 6" }, null, -1)),
              a[7] || (a[7] = v("polyline", { points: "8 6 2 12 8 18" }, null, -1))
            ], 64)) : l.k === "review" ? (w(), N(fe, { key: 4 }, [
              a[8] || (a[8] = v("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, null, -1)),
              a[9] || (a[9] = v("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }, null, -1))
            ], 64)) : l.k === "subflow" ? (w(), N(fe, { key: 5 }, [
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
            ], 64)) : l.k === "end" ? (w(), N("polyline", p1)) : (w(), N("polygon", h1))
          ], 8, d1)),
          v("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, j(l.label), 9, v1),
          e.runTone === "ok" || e.runTone === "error" ? (w(), N("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: $e(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, g1)) : Y("", !0)
        ], 2))), 128))
      ], 8, a1)) : (w(), N("div", m1, "No steps yet"))
    ], 512));
  }
}), y1 = {
  class: "wf-table-head",
  role: "row"
}, w1 = {
  key: 0,
  role: "columnheader"
}, b1 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], k1 = ["title"], _1 = { class: "wf-group-count" }, $1 = {
  key: 2,
  class: "wf-group-summary"
}, E1 = ["aria-label", "onClick"], x1 = ["aria-label", "onClick"], S1 = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], C1 = {
  class: "wf-row-main",
  role: "cell"
}, N1 = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, I1 = { class: "wf-row-ico" }, M1 = { class: "wf-row-text" }, T1 = { class: "wf-title-line" }, O1 = { class: "wf-row-name" }, A1 = ["title"], R1 = ["title", "aria-label", "disabled", "onClick"], D1 = ["aria-label", "disabled", "onClick"], P1 = { key: 0 }, L1 = ["title"], B1 = {
  key: 2,
  class: "wf-row-sub"
}, V1 = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, F1 = ["title"], z1 = { class: "wf-folder-pill-name" }, H1 = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, U1 = ["aria-label", "title", "onClick"], q1 = ["title"], W1 = {
  key: 0,
  class: "wf-fs-extra"
}, j1 = {
  key: 1,
  class: "wf-flow-empty"
}, G1 = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, Y1 = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, X1 = ["title"], K1 = {
  key: 1,
  class: "wf-last-run-meta"
}, Z1 = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, J1 = ["aria-label"], Q1 = { class: "wf-pop-head" }, e0 = ["title"], t0 = { class: "wf-pop-sec" }, n0 = { class: "wf-pop-chips" }, o0 = ["aria-label", "disabled", "onClick"], i0 = {
  key: 0,
  class: "wf-pop-empty"
}, r0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, s0 = ["disabled", "onClick"], a0 = ["aria-label"], l0 = { class: "wf-dag-pop-head" }, u0 = { class: "wf-dag-pop-titles" }, c0 = { class: "wf-dag-pop-name" }, d0 = { class: "wf-dag-pop-sub" }, f0 = { class: "wf-dag-pop-canvas" }, p0 = { class: "wf-dag-pop-foot" }, h0 = { class: "wf-dag-pop-meta" }, v0 = ["onClick"], g0 = { class: "wf-menu-grow" }, m0 = ["disabled", "title"], y0 = /* @__PURE__ */ Ce({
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
    const r = e, s = t, a = G(null), l = G(null), c = G(""), u = G(""), d = G(null), h = W({
      get: () => a.value !== null,
      set: (Q) => {
        Q || F();
      }
    }), p = W(() => A(a.value)), g = G(null), b = G(null), y = W({
      get: () => g.value !== null,
      set: (Q) => {
        Q || J();
      }
    }), E = W(() => A(g.value)), S = G(null), $ = G(""), m = G(null), I = W({
      get: () => S.value !== null,
      set: (Q) => {
        Q || U();
      }
    }), _ = W(() => A(S.value)), T = G(null), M = G(null);
    function A(Q) {
      if (!Q) return null;
      const X = r.items.find((q) => q.kind === "row" && q.row.id === Q);
      return X?.kind === "row" ? X.row : null;
    }
    function D(Q, X) {
      if (X.stopPropagation(), U(), J(), a.value === Q) {
        F();
        return;
      }
      a.value = Q, l.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null, c.value = "", s("label-error", ""), ze(() => {
        const q = d.value?.$el;
        q instanceof HTMLInputElement && q.focus();
      });
    }
    function F() {
      a.value = null, l.value = null, c.value = "";
    }
    function R(Q, X) {
      if (X.stopPropagation(), U(), F(), g.value === Q) {
        J();
        return;
      }
      g.value = Q, b.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function J() {
      g.value = null, b.value = null;
    }
    const k = W(() => {
      const Q = p.value;
      if (!Q) return [];
      const X = new Set(Q.labels.map((ce) => ce.toLowerCase())), q = c.value.trim().toLowerCase();
      return r.allLabels.filter((ce) => !X.has(ce.toLowerCase()) && (!q || ce.toLowerCase().includes(q))).slice(0, 14);
    });
    async function C(Q, X) {
      u.value = Q, s("label-error", "");
      try {
        const q = await jl(Q, X);
        s("labels-saved", Q, q);
      } catch (q) {
        s("label-error", We(q, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function x(Q, X) {
      const q = X ?? c.value, ce = Hn(Q.labels), ke = Sp(ce, q);
      X || (c.value = ""), ke !== ce && await C(Q.id, ke);
    }
    async function P(Q, X) {
      await C(Q.id, Cp(Hn(Q.labels), X));
    }
    function L(Q, X) {
      if (X.stopPropagation(), F(), J(), S.value === Q) {
        U();
        return;
      }
      S.value = Q, m.value = X.currentTarget instanceof HTMLElement ? X.currentTarget : null;
    }
    function U() {
      S.value = null, m.value = null;
    }
    async function ee(Q) {
      U(), $.value = Q.id, s("export-error", "");
      try {
        const X = await Gl(Q.id);
        Xr(Yl(Q.title), X);
      } catch (X) {
        s("export-error", We(X, "Couldn’t export this Workflow."));
      } finally {
        $.value = "";
      }
    }
    function te(Q, X) {
      r.draggable && (T.value = Q, X.dataTransfer?.setData("text/plain", Q));
    }
    function le() {
      T.value = null, M.value = null;
    }
    function Z(Q, X) {
      !r.draggable || !T.value || (X.preventDefault(), M.value = Q);
    }
    function ie(Q, X) {
      if (!r.draggable || Q === void 0) return;
      X.preventDefault();
      const q = T.value || X.dataTransfer?.getData("text/plain") || "";
      T.value = null, M.value = null, q && s("move-to-folder", q, Q);
    }
    function ne(Q) {
      return Q.slice(2).join(", ");
    }
    return (Q, X) => (w(), N(fe, null, [
      v("div", {
        class: $e(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        v("div", y1, [
          X[19] || (X[19] = v("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (w(), N("span", w1, "Folder")) : Y("", !0),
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
        (w(!0), N(fe, null, Te(e.items, (q) => (w(), N(fe, {
          key: q.key
        }, [
          q.kind === "header" ? (w(), N("div", {
            key: 0,
            class: $e(["wf-group-head", {
              "wf-group-head--empty": q.empty,
              "is-collapsed": q.collapsed,
              "is-drag-over": M.value === q.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (ce) => s("toggle-group", q.key),
            onKeydown: [
              ot(Re((ce) => s("toggle-group", q.key), ["prevent"]), ["enter"]),
              ot(Re((ce) => s("toggle-group", q.key), ["prevent"]), ["space"])
            ],
            onDragover: (ce) => Z(q.key, ce),
            onDragleave: (ce) => M.value === q.key && (M.value = null),
            onDrop: (ce) => ie(q.folderId, ce)
          }, [
            B(f(se), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            q.color ? (w(), N("span", {
              key: 0,
              class: $e(["wf-folder-dot", `wf-dot--${q.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (w(), ue(f(se), {
              key: 1,
              icon: q.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            v("span", {
              class: "wf-group-title",
              title: q.header
            }, j(q.header), 9, k1),
            v("span", _1, j(q.count), 1),
            q.summary ? (w(), N("span", $1, j(q.summary), 1)) : Y("", !0),
            q.editable && q.folderId ? (w(), N("span", {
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
                B(f(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                X[25] || (X[25] = v("span", null, "Rename", -1))
              ], 8, E1),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${q.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (ce) => s("delete-folder", q.folderId)
              }, [
                B(f(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, x1)
            ])) : Y("", !0)
          ], 42, b1)) : (w(), N("div", {
            key: 1,
            class: $e(["kx-row wf-row", {
              "kx-row-deleting": !!q.row.deleting_at,
              "is-dragging": T.value === q.row.id
            }]),
            role: "row",
            tabindex: q.row.deleting_at ? -1 : 0,
            "aria-disabled": q.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !q.row.deleting_at,
            onDragstart: (ce) => te(q.row.id, ce),
            onDragend: le,
            onClick: (ce) => !q.row.deleting_at && s("open", q.row.id),
            onKeydown: ot(Re((ce) => !q.row.deleting_at && s("open", q.row.id), ["self"]), ["enter"])
          }, [
            v("span", C1, [
              e.draggable ? (w(), N("span", N1, [
                B(f(se), { icon: "tabler:grip-vertical" })
              ])) : Y("", !0),
              v("span", I1, [
                B(f(se), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              v("span", M1, [
                v("span", T1, [
                  Ft((w(), N("span", O1, [
                    ye(j(q.row.title), 1)
                  ])), [
                    [f(Sw)]
                  ]),
                  v("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: X[1] || (X[1] = Re(() => {
                    }, ["stop"]))
                  }, [
                    (w(!0), N(fe, null, Te(q.row.labels, (ce, ke) => (w(), N("span", {
                      key: ce,
                      class: $e(["wf-label-chip", ke >= 2 && "wf-label-chip--overflow"])
                    }, [
                      v("span", {
                        class: "wf-label-chip-text",
                        title: ce
                      }, j(ce), 9, A1)
                    ], 2))), 128)),
                    q.row.labels.length > 2 ? (w(), N("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ne(q.row.labels),
                      "aria-label": `Manage all ${q.row.labels.length} labels for ${q.row.title}`,
                      disabled: !!q.row.deleting_at || u.value === q.row.id,
                      onClick: Re((ce) => D(q.row.id, ce), ["stop"])
                    }, "+" + j(q.row.labels.length - 2), 9, R1)) : (w(), N("button", {
                      key: 1,
                      type: "button",
                      class: $e(["wf-label-add-inline", { "wf-label-add-inline--empty": !q.row.labels.length }]),
                      "aria-label": `Manage labels for ${q.row.title}`,
                      disabled: !!q.row.deleting_at || u.value === q.row.id,
                      onClick: Re((ce) => D(q.row.id, ce), ["stop"])
                    }, [
                      B(f(se), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      q.row.labels.length ? Y("", !0) : (w(), N("span", P1, "Label"))
                    ], 10, D1))
                  ])
                ]),
                q.row.deleting_at ? (w(), ue(Mp, {
                  key: 0,
                  state: q.row,
                  inline: ""
                }, null, 8, ["state"])) : q.row.description ? (w(), N("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: q.row.description
                }, j(q.row.description), 9, L1)) : q.row.subline ? (w(), N("span", B1, j(q.row.subline), 1)) : Y("", !0)
              ])
            ]),
            e.showFolderCol ? (w(), N("span", V1, [
              q.row.groupName ? (w(), N("span", {
                key: 0,
                class: "wf-folder-pill",
                title: q.row.groupName
              }, [
                v("span", {
                  class: $e(["wf-folder-dot", `wf-dot--${q.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", z1, j(q.row.groupName), 1)
              ], 8, F1)) : (w(), N("span", H1, "Uncategorized"))
            ])) : Y("", !0),
            v("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: X[2] || (X[2] = Re(() => {
              }, ["stop"]))
            }, [
              q.row.preview && q.row.preview.nodes.length ? (w(), N("button", {
                key: 0,
                type: "button",
                class: $e(["wf-flow-strip", { "is-active": g.value === q.row.id }]),
                "aria-label": `Preview workflow graph for ${q.row.title}`,
                title: `Preview ${q.row.preview.n} steps`,
                onClick: Re((ce) => R(q.row.id, ce), ["stop"])
              }, [
                (w(!0), N(fe, null, Te(q.row.preview.nodes.slice(0, 5), (ce, ke) => (w(), N(fe, {
                  key: ce.id
                }, [
                  ke > 0 ? (w(), ue(f(se), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : Y("", !0),
                  v("span", {
                    class: $e(["wf-fs-node", `wf-fs--${ce.k}`]),
                    title: ce.l
                  }, [
                    B(f(se), {
                      icon: o(ce.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, q1)
                ], 64))), 128)),
                q.row.preview.n > 5 ? (w(), N("span", W1, "+" + j(q.row.preview.n - 5), 1)) : Y("", !0)
              ], 10, U1)) : (w(), N("span", j1, j(q.row.steps > 0 ? `${q.row.steps} steps` : "Empty draft"), 1))
            ]),
            v("span", G1, [
              B(f($t), {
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
                  ye(" " + j(q.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            v("span", Y1, [
              B(f($t), {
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
              q.row.lastRun.cause ? (w(), N("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: q.row.lastRun.cause
              }, j(q.row.lastRun.cause), 9, X1)) : q.row.lastRun.duration || q.row.runs > 0 ? (w(), N("span", K1, j([q.row.lastRun.duration, q.row.runs > 0 ? `${q.row.runs} run${q.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Y("", !0)
            ]),
            v("span", Z1, j(q.row.updated), 1),
            v("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: X[3] || (X[3] = Re(() => {
              }, ["stop"]))
            }, [
              B(f(we), {
                class: $e(["wf-row-menu-btn", S.value === q.row.id && "is-open"]),
                disabled: !!q.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${q.row.title}`,
                "aria-expanded": S.value === q.row.id,
                onClick: Re((ce) => L(q.row.id, ce), ["stop"])
              }, {
                default: ae(() => [
                  B(f(se), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, S1))
        ], 64))), 128))
      ], 2),
      B(to, {
        open: h.value,
        "onUpdate:open": X[7] || (X[7] = (q) => h.value = q),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: ae(() => [
          p.value ? (w(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${p.value.title}`,
            onClick: X[6] || (X[6] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", Q1, [
              v("span", {
                class: "wf-pop-title",
                title: p.value.title
              }, j(p.value.title), 9, e0),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: F
              }, "×")
            ]),
            v("div", t0, "Assigned (" + j(p.value.labels.length) + ")", 1),
            v("div", n0, [
              (w(!0), N(fe, null, Te(p.value.labels, (q) => (w(), N("span", {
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
                }, "×", 8, o0)
              ]))), 128)),
              p.value.labels.length ? Y("", !0) : (w(), N("span", i0, "No labels assigned"))
            ]),
            X[26] || (X[26] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            B(f(ct), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": X[4] || (X[4] = (q) => c.value = q),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${p.value.title}`,
              onKeydown: [
                X[5] || (X[5] = ot(Re((q) => x(p.value), ["stop", "prevent"]), ["enter"])),
                ot(Re(F, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            k.value.length ? (w(), N("div", r0, [
              (w(!0), N(fe, null, Te(k.value, (q) => (w(), N("button", {
                key: q,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === p.value.id,
                onClick: (ce) => x(p.value, q)
              }, "+ " + j(q), 9, s0))), 128))
            ])) : Y("", !0)
          ], 8, J1)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(to, {
        open: y.value,
        "onUpdate:open": X[10] || (X[10] = (q) => y.value = q),
        anchor: b.value,
        align: "left",
        width: 380
      }, {
        default: ae(() => [
          E.value ? (w(), N("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${E.value.title}`,
            onClick: X[9] || (X[9] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", l0, [
              v("div", u0, [
                v("div", c0, j(E.value.title), 1),
                v("div", d0, j(E.value.preview ? `${E.value.preview.n} steps · ${E.value.preview.e} connections` : E.value.subline), 1)
              ]),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: J
              }, "×")
            ]),
            v("div", f0, [
              B(Tp, {
                preview: E.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": E.value.lastRun.present ? E.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            v("div", p0, [
              v("span", h0, j(E.value.lastRun.title), 1),
              B(f(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: X[8] || (X[8] = (q) => {
                  J(), s("open", E.value.id);
                })
              }, {
                default: ae(() => [
                  X[27] || (X[27] = v("span", null, "Open in Builder", -1)),
                  B(f(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, a0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(to, {
        open: I.value,
        "onUpdate:open": X[18] || (X[18] = (q) => I.value = q),
        anchor: m.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          _.value ? (w(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: X[17] || (X[17] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), N(fe, { key: 0 }, [
              X[30] || (X[30] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), N(fe, null, Te(e.folders, (q) => (w(), N("button", {
                key: q.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (ce) => {
                  s("move-to-folder", _.value.id, q.id), U();
                }
              }, [
                v("span", {
                  class: $e(["wf-folder-dot", `wf-dot--${q.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", g0, j(q.name), 1),
                _.value.groupId === q.id ? (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, v0))), 128)),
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
            _.value.preview && _.value.preview.nodes.length ? (w(), N("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: X[12] || (X[12] = (q) => R(_.value.id, { currentTarget: m.value, stopPropagation() {
              } }))
            }, [
              B(f(se), {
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
              B(f(se), {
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
              B(f(se), {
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
              onClick: X[15] || (X[15] = (q) => ee(_.value))
            }, [
              B(f(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j($.value === _.value.id ? "Exporting…" : "Export"), 1)
            ], 8, m0),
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
              B(f(se), {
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
}), w0 = { class: "wf-cards-root" }, b0 = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], k0 = ["title"], _0 = { class: "wf-group-count" }, $0 = { class: "wf-group-summary" }, E0 = ["aria-label", "onClick"], x0 = ["aria-label", "onClick"], S0 = {
  key: 1,
  class: "wf-cards-grid"
}, C0 = ["draggable", "onDragstart", "onClick"], N0 = { class: "wf-card-canvas" }, I0 = { class: "wf-card-canvas-badges" }, M0 = {
  key: 0,
  class: "wf-canvas-badge"
}, T0 = {
  key: 1,
  class: "wf-canvas-badge"
}, O0 = { class: "wf-canvas-badge" }, A0 = { class: "wf-card-body" }, R0 = { class: "wf-card-title-row" }, D0 = ["title"], P0 = ["title"], L0 = {
  key: 2,
  class: "wf-card-desc"
}, B0 = ["title"], V0 = ["title", "disabled", "onClick"], F0 = ["disabled", "onClick"], z0 = { key: 0 }, H0 = ["title"], U0 = {
  key: 0,
  class: "wf-card-runs-cnt"
}, q0 = ["aria-label"], W0 = { class: "wf-pop-head" }, j0 = { class: "wf-pop-title" }, G0 = { class: "wf-pop-sec" }, Y0 = { class: "wf-pop-chips" }, X0 = ["onClick"], K0 = {
  key: 0,
  class: "wf-pop-empty"
}, Z0 = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, J0 = ["onClick"], Q0 = ["onClick"], ek = { class: "wf-menu-grow" }, tk = ["disabled"], nk = /* @__PURE__ */ Ce({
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
    function I(x) {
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
        const L = await jl(x, P);
        o("labels-saved", x, L);
      } catch (L) {
        o("label-error", We(L, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function M(x, P) {
      const L = P ?? a.value, U = Hn(x.labels), ee = Sp(U, L);
      P || (a.value = ""), ee !== U && await T(x.id, ee);
    }
    async function A(x, P) {
      await T(x.id, Cp(Hn(x.labels), P));
    }
    function D(x, P) {
      if (P.stopPropagation(), r.value = null, d.value === x) {
        d.value = null;
        return;
      }
      d.value = x, h.value = P.currentTarget instanceof HTMLElement ? P.currentTarget : null;
    }
    async function F(x) {
      d.value = null, p.value = x.id, o("export-error", "");
      try {
        const P = await Gl(x.id);
        Xr(Yl(x.title), P);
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
    function C(x, P) {
      if (!i.draggable || x === void 0) return;
      P.preventDefault();
      const L = b.value || P.dataTransfer?.getData("text/plain") || "";
      b.value = null, y.value = null, L && o("move-to-folder", L, x);
    }
    return (x, P) => (w(), N(fe, null, [
      v("div", w0, [
        (w(!0), N(fe, null, Te(e.sections, (L) => (w(), N("section", {
          key: L.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (w(), N("div", {
            key: 0,
            class: $e(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(L.key),
              "is-drag-over": y.value === L.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (U) => o("toggle-group", L.key),
            onKeydown: [
              ot(Re((U) => o("toggle-group", L.key), ["prevent"]), ["enter"]),
              ot(Re((U) => o("toggle-group", L.key), ["prevent"]), ["space"])
            ],
            onDragover: (U) => k(L.key, U),
            onDragleave: (U) => y.value === L.key && (y.value = null),
            onDrop: (U) => C(L.folderId, U)
          }, [
            B(f(se), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            v("span", {
              class: $e(["wf-folder-dot", `wf-dot--${L.color}`]),
              "aria-hidden": "true"
            }, null, 2),
            v("span", {
              class: "wf-group-title",
              title: L.header
            }, j(L.header), 9, k0),
            v("span", _0, j(L.rows.length), 1),
            v("span", $0, j(I(L)), 1),
            L.editable && L.folderId ? (w(), N("span", {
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
                B(f(se), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                P[15] || (P[15] = v("span", null, "Rename", -1))
              ], 8, E0),
              v("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${L.header}`,
                onClick: (U) => o("delete-folder", L.folderId)
              }, [
                B(f(se), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, x0)
            ])) : Y("", !0)
          ], 42, b0)) : Y("", !0),
          e.collapsedKeys.has(L.key) ? Y("", !0) : (w(), N("div", S0, [
            (w(!0), N(fe, null, Te(L.rows, (U) => (w(), N("article", {
              key: U.id,
              class: $e(["wf-card", {
                "kx-row-deleting": !!U.deleting_at,
                "is-dragging": b.value === U.id
              }]),
              draggable: e.draggable && !U.deleting_at,
              onDragstart: (ee) => R(U.id, ee),
              onDragend: J,
              onClick: (ee) => !U.deleting_at && o("open", U.id)
            }, [
              v("div", N0, [
                v("div", I0, [
                  U.groupName && !e.showHeaders ? (w(), N("span", M0, [
                    v("span", {
                      class: $e(["wf-folder-dot", `wf-dot--${U.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    v("span", null, j(U.groupName), 1)
                  ])) : (w(), N("span", T0, j(U.updated), 1)),
                  v("span", O0, j(U.steps) + " step" + j(U.steps === 1 ? "" : "s"), 1)
                ]),
                B(Tp, {
                  preview: U.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": U.lastRun.present ? U.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              v("div", A0, [
                v("div", R0, [
                  v("span", {
                    class: "wf-card-title",
                    title: U.title
                  }, j(U.title), 9, D0),
                  B(f($t), {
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
                      ye(" " + j(U.status.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["severity"])
                ]),
                U.deleting_at ? (w(), ue(Mp, {
                  key: 0,
                  state: U,
                  inline: ""
                }, null, 8, ["state"])) : U.description ? (w(), N("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: U.description
                }, j(U.description), 9, P0)) : U.subline ? (w(), N("p", L0, j(U.subline), 1)) : Y("", !0),
                v("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: P[1] || (P[1] = Re(() => {
                  }, ["stop"]))
                }, [
                  (w(!0), N(fe, null, Te(U.labels, (ee, te) => (w(), N("span", {
                    key: ee,
                    class: $e(["wf-label-chip", te >= 2 && "wf-label-chip--overflow"])
                  }, [
                    v("span", {
                      class: "wf-label-chip-text",
                      title: ee
                    }, j(ee), 9, B0)
                  ], 2))), 128)),
                  U.labels.length > 2 ? (w(), N("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: U.labels.slice(2).join(", "),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((ee) => _(U.id, ee), ["stop"])
                  }, "+" + j(U.labels.length - 2), 9, V0)) : (w(), N("button", {
                    key: 1,
                    type: "button",
                    class: $e(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.labels.length }]),
                    disabled: !!U.deleting_at || l.value === U.id,
                    onClick: Re((ee) => _(U.id, ee), ["stop"])
                  }, [
                    B(f(se), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    U.labels.length ? Y("", !0) : (w(), N("span", z0, "Label"))
                  ], 10, F0))
                ])
              ]),
              v("div", {
                class: "wf-card-foot",
                onClick: P[2] || (P[2] = Re(() => {
                }, ["stop"]))
              }, [
                v("span", {
                  class: $e(["wf-card-run", `wf-card-run--${U.lastRun.present ? U.lastRun.tone : "none"}`]),
                  title: U.lastRun.title
                }, [
                  B(f(se), {
                    icon: U.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  v("span", null, j(U.lastRun.label), 1),
                  U.runs > 0 ? (w(), N("span", U0, "· " + j(U.runs) + " run" + j(U.runs === 1 ? "" : "s"), 1)) : Y("", !0)
                ], 10, H0),
                B(f(we), {
                  class: "wf-row-menu-btn",
                  disabled: !!U.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${U.title}`,
                  onClick: Re((ee) => D(U.id, ee), ["stop"])
                }, {
                  default: ae(() => [
                    B(f(se), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, C0))), 128))
          ]))
        ]))), 128))
      ]),
      B(to, {
        open: u.value,
        "onUpdate:open": P[8] || (P[8] = (L) => u.value = L),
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
            onClick: P[7] || (P[7] = Re(() => {
            }, ["stop"]))
          }, [
            v("div", W0, [
              v("span", j0, j(S.value.title), 1),
              v("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: P[3] || (P[3] = (L) => u.value = !1)
              }, "×")
            ]),
            v("div", G0, "Assigned (" + j(S.value.labels.length) + ")", 1),
            v("div", Y0, [
              (w(!0), N(fe, null, Te(S.value.labels, (L) => (w(), N("span", {
                key: L,
                class: "wf-pop-chip is-selected"
              }, [
                v("span", null, j(L), 1),
                v("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (U) => A(S.value, L)
                }, "×", 8, X0)
              ]))), 128)),
              S.value.labels.length ? Y("", !0) : (w(), N("span", K0, "No labels assigned"))
            ]),
            P[16] || (P[16] = v("div", { class: "wf-pop-sec" }, "Add label", -1)),
            B(f(ct), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: a.value,
              "onUpdate:modelValue": P[4] || (P[4] = (L) => a.value = L),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                P[5] || (P[5] = ot(Re((L) => M(S.value), ["stop", "prevent"]), ["enter"])),
                P[6] || (P[6] = ot(Re((L) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            m.value.length ? (w(), N("div", Z0, [
              (w(!0), N(fe, null, Te(m.value, (L) => (w(), N("button", {
                key: L,
                type: "button",
                class: "wf-pop-chip",
                onClick: (U) => M(S.value, L)
              }, "+ " + j(L), 9, J0))), 128))
            ])) : Y("", !0)
          ], 8, q0)) : Y("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      B(to, {
        open: g.value,
        "onUpdate:open": P[14] || (P[14] = (L) => g.value = L),
        anchor: h.value,
        align: "right",
        width: 216
      }, {
        default: ae(() => [
          $.value ? (w(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: P[13] || (P[13] = Re(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (w(), N(fe, { key: 0 }, [
              P[19] || (P[19] = v("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (w(!0), N(fe, null, Te(e.folders, (L) => (w(), N("button", {
                key: L.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (U) => {
                  o("move-to-folder", $.value.id, L.id), g.value = !1;
                }
              }, [
                v("span", {
                  class: $e(["wf-folder-dot", `wf-dot--${L.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                v("span", ek, j(L.name), 1),
                $.value.groupId === L.id ? (w(), ue(f(se), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, Q0))), 128)),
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
              B(f(se), {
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
              onClick: P[11] || (P[11] = (L) => F($.value))
            }, [
              B(f(se), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              v("span", null, j(p.value === $.value.id ? "Exporting…" : "Export"), 1)
            ], 8, tk),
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
              B(f(se), {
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
}), ok = { class: "kx-modal-head-icon" }, ik = { class: "kx-modal-body" }, rk = { class: "kx-field" }, sk = { class: "kx-field" }, ak = /* @__PURE__ */ Ce({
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
        const { flowId: b } = await Eb(g);
        i("open", b);
      } catch (b) {
        s.value = We(b, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (p, g) => (w(), ue(f(qt), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: ae(() => [
        v("span", ok, [
          B(f(se), {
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
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: g[1] || (g[1] = (b) => i("close"))
        }, {
          default: ae(() => [...g[4] || (g[4] = [
            ye("Cancel", -1)
          ])]),
          _: 1
        }),
        B(f(we), {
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
        v("div", ik, [
          v("div", rk, [
            B(f(ob), {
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
                B(f(se), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          v("div", sk, [
            g[3] || (g[3] = v("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            B(f(Ul), {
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
              ye(j(s.value), 1)
            ]),
            _: 1
          })) : Y("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Ds = "kickside-share";
function lk(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Op(e, t, n, i, o) {
  if (e.innerHTML = "", !customElements.get(Ds))
    try {
      await Wr(Ds, { timeoutMs: 8e3 });
    } catch (h) {
      const p = h instanceof Error && h.message ? h.message : "Could not load sharing dialog.";
      return o?.(p), i(), null;
    }
  const r = document.createElement(Ds);
  r.setAttribute("config", JSON.stringify(lk(t, n))), r.style.display = "block";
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
const uk = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, ck = {
  key: 0,
  class: "wf-af-pill"
}, dk = ["aria-label", "onClick"], fk = { class: "kx-modal-head-icon" }, pk = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, hk = { class: "kx-modal-head-title" }, vk = { class: "kx-modal-body" }, gk = { class: "kx-field" }, mk = { class: "kx-field" }, yk = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, wk = ["aria-label", "aria-checked", "onClick"], bk = { class: "kx-modal-head-icon" }, kk = { class: "kx-modal-body" }, _k = { class: "kx-field" }, $k = { class: "kx-field" }, Ek = {
  key: 0,
  class: "wf-create-place"
}, xk = { class: "kx-modal-head-icon wf-del-icon" }, Sk = { class: "kx-modal-body" }, Ck = { class: "wf-del-note" }, Nk = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, Ik = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, Mk = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, Tk = { class: "kx-empty-sub" }, Ok = {
  key: 3,
  class: "kx-empty"
}, Ak = { class: "kx-empty-ico" }, Rk = {
  key: 4,
  class: "kx-empty"
}, Dk = { class: "kx-empty-ico" }, Pk = { class: "kx-empty-sub" }, kc = "kickside.workflows.collapsedGroups", Lk = /* @__PURE__ */ Ce({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = tp(), o = W(() => {
      const me = i.value || {};
      return (typeof me.parentId == "string" ? me.parentId : "").trim();
    });
    function r() {
      try {
        const me = localStorage.getItem(kc);
        if (!me) return /* @__PURE__ */ new Set();
        const re = JSON.parse(me);
        return Array.isArray(re) ? new Set(re.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function s(me) {
      try {
        localStorage.setItem(kc, JSON.stringify([...me]));
      } catch {
      }
    }
    const a = G([]), l = G([]), c = G(!0), u = G(""), d = G(!1), h = W(() => c.value && a.value.length === 0), p = G(""), g = G(""), b = G(""), y = G([]), E = G(null), S = G("folder"), $ = G("list"), m = G(r()), I = G(""), _ = G(""), T = G(!1), M = G(!1), A = G(!1), D = G(!1), F = G(null), R = G(""), J = G("coral"), k = G(!1), C = ["coral", "blue", "emerald", "amber", "violet", "slate"], x = G(null), P = G(null), L = G(null), U = G(null), ee = G(null);
    let te = 0;
    function le(me = null) {
      te += 1;
      const re = L.value?.getRootNode();
      U.value = re?.activeElement instanceof HTMLElement ? re.activeElement : null, ee.value = me;
    }
    async function Z() {
      const me = te, re = U.value, ge = ee.value;
      await ze();
      const Je = L.value?.getRootNode();
      await xp({
        root: Je ?? null,
        target: re,
        fallback: ge,
        isCurrent: () => me === te
      }) && (te += 1, U.value = null, ee.value = null);
    }
    const ie = new Vb({
      createWorkflow: (me, re) => Fw(me, re),
      applyScaffold: (me) => hp(me, Hb()).then(() => {
      }),
      setLabels: (me, re) => jl(me, re).then(() => {
      }),
      deleteWorkflow: (me) => ic(me)
    }), ne = W(() => Ab(a.value)), Q = W(() => Lb(ne.value)), X = W(() => {
      const me = /* @__PURE__ */ new Map();
      for (const re of ne.value)
        for (const ge of re.labels) {
          const Je = ge.toLowerCase(), Qe = me.get(Je);
          Qe ? Qe.count += 1 : me.set(Je, { label: ge, count: 1 });
        }
      return [...me.values()].sort((re, ge) => ge.count - re.count || re.label.localeCompare(ge.label, void 0, { sensitivity: "base" }));
    }), q = W(() => {
      const me = b.value.trim().toLowerCase();
      return ne.value.filter((re) => {
        if (E.value && re.status.filterKey !== E.value) return !1;
        if (y.value.length > 0) {
          const ge = new Set(re.labels.map((Je) => Je.toLowerCase()));
          for (const Je of y.value)
            if (!ge.has(Je.toLowerCase())) return !1;
        }
        return !(me && !`${re.title} ${re.description} ${re.groupName} ${re.labels.join(" ")} ${re.id}`.toLowerCase().includes(me));
      });
    }), ce = W(() => !!E.value || y.value.length > 0);
    function ke(me) {
      if (!me.length) return "Empty — drop workflows here";
      const re = me.filter((Je) => Je.status.published).length, ge = me.length - re;
      return [re > 0 ? `${re} published` : "", ge > 0 ? `${ge} draft` : ""].filter(Boolean).join(" · ");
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
        const me = !b.value.trim() && !ce.value;
        return Rb(q.value, l.value, me);
      }
      return S.value === "status" ? Db(q.value) : Bb(q.value).map((me) => ({
        key: `label:${me.key}`,
        folderId: void 0,
        header: me.header,
        color: me.key === Ja ? "slate" : "coral",
        empty: me.key === Ja,
        editable: !1,
        rows: me.rows
      }));
    }), be = W(() => !(S.value === "flat" || S.value === "folder" && l.value.length === 0)), de = W(() => {
      if (!be.value)
        return q.value.map((re) => ({ kind: "row", key: re.id, row: re }));
      const me = [];
      for (const re of Ae.value) {
        const ge = m.value.has(re.key);
        if (me.push({
          kind: "header",
          key: re.key,
          header: re.header,
          empty: re.empty,
          count: re.rows.length,
          color: re.color,
          folderId: re.folderId,
          editable: re.editable,
          summary: ke(re.rows),
          collapsed: ge
        }), !ge)
          for (const Je of re.rows)
            me.push({ kind: "row", key: `${re.key}:${Je.id}`, row: Je });
      }
      return me;
    }), V = W(() => a.value.length);
    function z(me) {
      const re = new Set(m.value);
      re.has(me) ? re.delete(me) : re.add(me), m.value = re, s(re);
    }
    function O(me, re) {
      a.value = a.value.map((ge) => ge.id === me ? { ...ge, labels: re } : ge);
    }
    async function H(me, re) {
      p.value = "";
      const ge = re ? l.value.find((Qe) => Qe.id === re) ?? null : null, Je = a.value;
      a.value = a.value.map(
        (Qe) => Qe.id === me ? {
          ...Qe,
          group_id: re,
          group_name: ge?.name ?? void 0,
          group_color: ge?.color ?? void 0
        } : Qe
      );
      try {
        await Dw(me, re);
      } catch (Qe) {
        a.value = Je, p.value = We(Qe, "Couldn’t move this Workflow.");
      }
    }
    function K() {
      le(), F.value = null, R.value = "", J.value = "coral", p.value = "", D.value = !0;
    }
    function he(me) {
      const re = l.value.find((ge) => ge.id === me);
      re && (le(), F.value = re.id, R.value = re.name, J.value = re.color, p.value = "", D.value = !0);
    }
    function Ee() {
      D.value = !1, Z();
    }
    async function Ie() {
      const me = R.value.trim();
      if (!(!me || k.value)) {
        k.value = !0, p.value = "";
        try {
          if (F.value) {
            const re = await Pw(F.value, { name: me, color: J.value });
            l.value = l.value.map((ge) => ge.id === re.id ? { ...ge, ...re } : ge), a.value = a.value.map(
              (ge) => ge.group_id === re.id ? { ...ge, group_name: re.name, group_color: re.color } : ge
            );
          } else {
            const re = await Lw(me, J.value);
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
    async function _e(me) {
      p.value = "";
      try {
        await Bw(me), l.value = l.value.filter((re) => re.id !== me), a.value = a.value.map(
          (re) => re.group_id === me ? { ...re, group_id: null, group_name: void 0, group_color: void 0 } : re
        );
      } catch (re) {
        p.value = We(re, "Couldn’t delete folder.");
      }
    }
    function Me() {
      E.value = null, y.value = [];
    }
    function Pe(me) {
      y.value = y.value.filter((re) => re.toLowerCase() !== me.toLowerCase());
    }
    const Ve = Cw();
    async function lt() {
      const me = Ve();
      c.value = !0, u.value = "";
      try {
        const re = await Bl({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!me()) return;
        a.value = re, d.value = !0;
        const ge = await Vw().catch(() => null);
        me() && ge && (l.value = ge.groups);
      } catch (re) {
        me() && (u.value = We(re, "Couldn’t load your Workflows."));
      } finally {
        me() && (c.value = !1);
      }
    }
    const ft = W(() => !!I.value.trim() && !T.value);
    function mo() {
      le(), I.value = "", _.value = "", p.value = "", M.value = !0;
    }
    function Yn() {
      M.value = !1, Z(), ie.pendingDraftId && ie.abandon().then(lt);
    }
    async function Cn() {
      if (!M.value || T.value) return;
      const me = I.value.trim();
      if (!me) {
        p.value = "Name your Workflow first.";
        return;
      }
      T.value = !0, p.value = "";
      try {
        const re = await ie.create(me, _.value, o.value || void 0);
        M.value = !1, n("open", re, me);
      } catch (re) {
        p.value = We(re, "Couldn’t create the Workflow.");
      } finally {
        T.value = !1;
      }
    }
    const fn = G(null), pn = G(!1), hn = G(!1), yo = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function fs() {
      le(), A.value = !0;
    }
    function ps() {
      A.value = !1, Z();
    }
    function $i(me) {
      const re = Array.from(L.value?.querySelectorAll("button[aria-label]") ?? []).find((ge) => ge.getAttribute("aria-label") === `Actions for ${me.title}`) ?? null;
      le(re), hn.value = !1, fn.value = me;
    }
    function Ei() {
      hn.value = !1, fn.value = null, Z();
    }
    async function hs() {
      hn.value && (hn.value = !1, await ze(), L.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), te += 1, U.value = null, ee.value = null);
    }
    async function vs() {
      const me = fn.value;
      if (!(!me || pn.value)) {
        pn.value = !0, p.value = "";
        try {
          await ic(me.id), ms(me.id), await lt(), hn.value = !0, fn.value = null;
        } catch (re) {
          p.value = We(re, "Couldn’t delete this Workflow.");
        } finally {
          pn.value = !1;
        }
      }
    }
    let Rt = null, Nn = 0, In = !0;
    async function xi(me) {
      const re = Array.from(L.value?.querySelectorAll("button[aria-label]") ?? []).find((Qe) => Qe.getAttribute("aria-label") === `Actions for ${me.title}`) ?? null;
      le(re), Rt?.dispose(), Rt = null;
      const ge = ++Nn;
      if (x.value = me, await ze(), !In || ge !== Nn || !P.value) return;
      const Je = await Op(P.value, me.id, me.title, gs, (Qe) => {
        p.value = Qe;
      });
      if (!In || ge !== Nn || !x.value) {
        Je?.dispose();
        return;
      }
      Rt = Je;
    }
    function gs() {
      Nn++, Rt?.dispose(), Rt = null, x.value = null, Z();
    }
    et(() => {
      In = !1, Nn++, Rt?.dispose(), Rt = null;
    });
    function Si(me) {
      const re = a.value.find((ge) => ge.id === me);
      n("open", me, re?.title);
    }
    np(lt);
    const { acceptDeletion: ms } = _b(a, (me) => me.id, void 0, lt);
    return (me, re) => (w(), N("div", {
      ref_key: "rootEl",
      ref: L,
      class: "wf-list kx"
    }, [
      B(r1, {
        "total-count": d.value ? V.value : null,
        "filtered-count": d.value ? q.value.length : null,
        "label-counts": X.value,
        "label-vocab": Q.value,
        q: b.value,
        "onUpdate:q": re[0] || (re[0] = (ge) => b.value = ge),
        "selected-labels": y.value,
        "onUpdate:selectedLabels": re[1] || (re[1] = (ge) => y.value = ge),
        "status-filter": E.value,
        "onUpdate:statusFilter": re[2] || (re[2] = (ge) => E.value = ge),
        "group-by": S.value,
        "onUpdate:groupBy": re[3] || (re[3] = (ge) => S.value = ge),
        "view-mode": $.value,
        "onUpdate:viewMode": re[4] || (re[4] = (ge) => $.value = ge),
        onCreateFolder: K,
        onImport: fs,
        onCreate: mo
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      ce.value ? (w(), N("div", uk, [
        re[19] || (re[19] = v("span", { class: "wf-af-label" }, "Active filters:", -1)),
        E.value ? (w(), N("span", ck, [
          v("span", null, "Status: " + j(E.value === "published" ? "Published" : E.value === "edits" ? "Draft edits" : "Draft"), 1),
          v("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: re[5] || (re[5] = (ge) => E.value = null)
          }, "×")
        ])) : Y("", !0),
        (w(!0), N(fe, null, Te(y.value, (ge) => (w(), N("span", {
          key: ge,
          class: "wf-af-pill"
        }, [
          v("span", null, "Label: " + j(ge), 1),
          v("button", {
            type: "button",
            "aria-label": `Remove label filter ${ge}`,
            onClick: (Je) => Pe(ge)
          }, "×", 8, dk)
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
        onClose: re[6] || (re[6] = (ge) => p.value = "")
      }, {
        default: ae(() => [
          ye(j(p.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      g.value ? (w(), ue(f(Xe), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: re[7] || (re[7] = (ge) => g.value = "")
      }, {
        default: ae(() => [
          ye(j(g.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(f(qt), {
        visible: D.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: yo,
        "aria-label": F.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": re[9] || (re[9] = (ge) => {
          ge || Ee();
        })
      }, {
        header: ae(() => [
          v("span", fk, [
            B(f(se), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          v("div", pk, [
            v("div", hk, j(F.value ? "Rename folder" : "New workflow folder"), 1),
            re[20] || (re[20] = v("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: ae(() => [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: Ee
          }, {
            default: ae(() => [...re[23] || (re[23] = [
              ye("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            disabled: !R.value.trim() || k.value,
            loading: k.value,
            onClick: Ie
          }, {
            default: ae(() => [
              v("span", null, j(F.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ae(() => [
          v("div", vk, [
            v("div", gk, [
              re[21] || (re[21] = v("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              B(f(ct), {
                modelValue: R.value,
                "onUpdate:modelValue": re[8] || (re[8] = (ge) => R.value = ge),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: ot(Ie, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", mk, [
              re[22] || (re[22] = v("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              v("div", yk, [
                (w(), N(fe, null, Te(C, (ge) => v("button", {
                  key: ge,
                  type: "button",
                  class: $e(["wf-color-opt", [`wf-dot--${ge}`, J.value === ge && "is-selected"]]),
                  "aria-label": ge,
                  "aria-checked": J.value === ge,
                  role: "radio",
                  onClick: (Je) => J.value = ge
                }, null, 10, wk)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      B(f(qt), {
        visible: M.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: yo,
        "aria-label": "New Workflow",
        "onUpdate:visible": re[12] || (re[12] = (ge) => {
          ge || Yn();
        })
      }, {
        header: ae(() => [
          v("span", bk, [
            B(f(se), {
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
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: Yn
          }, {
            default: ae(() => [...re[28] || (re[28] = [
              ye("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            disabled: !ft.value,
            loading: T.value,
            onClick: Cn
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
          v("div", kk, [
            v("div", _k, [
              re[25] || (re[25] = v("label", { class: "kx-field-lbl" }, "Name", -1)),
              B(f(ct), {
                modelValue: I.value,
                "onUpdate:modelValue": re[10] || (re[10] = (ge) => I.value = ge),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: ot(Cn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            v("div", $k, [
              re[26] || (re[26] = v("label", { class: "kx-field-lbl" }, [
                ye("Label "),
                v("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              B(f(ct), {
                modelValue: _.value,
                "onUpdate:modelValue": re[11] || (re[11] = (ge) => _.value = ge),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: ot(Cn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (w(), N("p", Ek, [
              B(f(se), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              re[27] || (re[27] = v("span", null, "Placed in the selected folder.", -1))
            ])) : Y("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      B(ak, {
        open: A.value,
        onClose: ps,
        onOpen: re[13] || (re[13] = (ge) => n("open", ge))
      }, null, 8, ["open"]),
      B(f(qt), {
        visible: !!fn.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: yo,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": re[14] || (re[14] = (ge) => {
          ge || Ei();
        }),
        onAfterHide: hs
      }, {
        header: ae(() => [
          v("span", xk, [
            B(f(se), {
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
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: Ei
          }, {
            default: ae(() => [...re[33] || (re[33] = [
              ye("Cancel", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            severity: "danger",
            disabled: pn.value,
            loading: pn.value,
            onClick: vs
          }, {
            default: ae(() => [
              pn.value ? Y("", !0) : (w(), ue(f(se), {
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
          v("div", Sk, [
            v("p", Ck, [
              re[31] || (re[31] = ye("Delete ", -1)),
              v("strong", null, j(fn.value?.title), 1),
              re[32] || (re[32] = ye("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      v("main", {
        class: $e(["kx-body", { "kx-body--state": !h.value && !q.value.length }])
      }, [
        u.value && a.value.length ? (w(), ue(f(Xe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ae(() => [
            ye(j(u.value) + " ", 1),
            B(f(we), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: lt
            })
          ]),
          _: 1
        })) : Y("", !0),
        h.value ? (w(), N("div", Nk, [
          v("div", Ik, [
            (w(), N(fe, null, Te(3, (ge) => v("div", {
              key: ge,
              class: "wf-list-skeleton-row"
            }, [
              B(f(nc), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              B(f(nc), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !a.value.length ? (w(), N("div", Mk, [
          re[35] || (re[35] = v("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          v("p", Tk, j(u.value), 1),
          B(f(we), {
            label: "Retry",
            onClick: lt
          })
        ])) : !q.value.length && !b.value.trim() && !ce.value ? (w(), N("div", Ok, [
          v("div", Ak, [
            B(f(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          re[36] || (re[36] = v("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          re[37] || (re[37] = v("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : q.value.length ? $.value === "cards" ? (w(), ue(nk, {
          key: 5,
          sections: Ae.value,
          "collapsed-keys": m.value,
          folders: l.value,
          "all-labels": Q.value,
          draggable: S.value === "folder" && l.value.length > 0,
          "show-headers": be.value,
          onOpen: Si,
          onLabelsSaved: O,
          onLabelError: re[15] || (re[15] = (ge) => g.value = ge),
          onExportError: re[16] || (re[16] = (ge) => p.value = ge),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: z,
          onMoveToFolder: H,
          onRenameFolder: he,
          onDeleteFolder: _e
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (w(), ue(y0, {
          key: 6,
          items: de.value,
          folders: l.value,
          "all-labels": Q.value,
          "show-folder-col": S.value !== "folder" && l.value.length > 0,
          draggable: S.value === "folder" && l.value.length > 0,
          onOpen: Si,
          onLabelsSaved: O,
          onLabelError: re[17] || (re[17] = (ge) => g.value = ge),
          onExportError: re[18] || (re[18] = (ge) => p.value = ge),
          onShare: xi,
          onAskDelete: $i,
          onToggleGroup: z,
          onMoveToFolder: H,
          onRenameFolder: he,
          onDeleteFolder: _e
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (w(), N("div", Rk, [
          v("div", Dk, [
            B(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          re[38] || (re[38] = v("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          v("p", Pk, j(ce.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${b.value}".`), 1),
          ce.value ? (w(), ue(f(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Me
          })) : Y("", !0)
        ]))
      ], 2),
      x.value ? (w(), N("div", {
        key: 3,
        ref_key: "shareHost",
        ref: P
      }, null, 512)) : Y("", !0)
    ], 512));
  }
});
function Ko(e) {
  return op() ? (Qi(e), !0) : !1;
}
function nn(e) {
  return typeof e == "function" ? e() : f(e);
}
const Bk = typeof window < "u" && typeof document < "u", Vk = (e) => typeof e < "u", Fk = Object.prototype.toString, zk = (e) => Fk.call(e) === "[object Object]", Hk = () => {
};
function Uk(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const Ap = (e) => e();
function qk(e = Ap) {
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
  return { isActive: $w(t), pause: n, resume: i, eventFilter: o };
}
function _c(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function Wk(e, t, n = {}) {
  const {
    eventFilter: i = Ap,
    ...o
  } = n;
  return Ne(
    e,
    Uk(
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
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = qk(i);
  return { stop: Wk(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function jk(e, t = {}) {
  if (!Pl(e))
    return kw(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = _w(() => ({
      get() {
        return e.value[i];
      },
      set(o) {
        var r;
        if ((r = nn(t.replaceRef)) != null ? r : !0)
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
      _c(g, b).then(() => nn(e)).finally(() => y?.())
    ), Promise.race(S);
  }
  function i(d, h) {
    if (!Pl(d))
      return n((m) => m === d, h);
    const { flush: p = "sync", deep: g = !1, timeout: b, throwOnTimeout: y } = h ?? {};
    let E = null;
    const $ = [new Promise((m) => {
      E = Ne(
        [e, d],
        ([I, _]) => {
          t !== (I === _) && (E?.(), m(I));
        },
        {
          flush: p,
          deep: g,
          immediate: !0
        }
      );
    })];
    return b != null && $.push(
      _c(b, y).then(() => nn(e)).finally(() => (E?.(), nn(e)))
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
      return g.includes(d) || g.includes(nn(d));
    }, h);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, h) {
    let p = -1;
    return n(() => (p += 1, p >= d), h);
  }
  return Array.isArray(nn(e)) ? {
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
function Gk(e) {
  var t;
  const n = nn(e);
  return (t = n?.$el) != null ? t : n;
}
const Rp = Bk ? window : void 0;
function Dp(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = Rp) : [t, n, i, o] = e, !t)
    return Hk;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], s = () => {
    r.forEach((u) => u()), r.length = 0;
  }, a = (u, d, h, p) => (u.addEventListener(d, h, p), () => u.removeEventListener(d, h, p)), l = Ne(
    () => [Gk(t), nn(o)],
    ([u, d]) => {
      if (s(), !u)
        return;
      const h = zk(d) ? { ...d } : d;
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
function Yk(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function $c(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = Rp,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = i, l = Yk(t);
  return Dp(o, r, (u) => {
    u.repeat && nn(a) || l(u) && n(u);
  }, s);
}
function Xk(e) {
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
    shouldEmit: h
  } = i, p = Gn(), g = n || p?.emit || ((o = p?.$emit) == null ? void 0 : o.bind(p)) || ((s = (r = p?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(p?.proxy));
  let b = c;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const y = ($) => a ? typeof a == "function" ? a($) : Xk($) : $, E = () => Vk(e[t]) ? y(e[t]) : d, S = ($) => {
    h ? h($) && g(b, $) : g(b, $);
  };
  if (l) {
    const $ = E(), m = G($);
    let I = !1;
    return Ne(
      () => e[t],
      (_) => {
        I || (I = !0, m.value = y(_), ze(() => I = !1));
      }
    ), Ne(
      m,
      (_) => {
        !I && (_ !== e[t] || u) && S(_);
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
var Kk = { value: () => {
} };
function Kr() {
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
function Zk(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
tr.prototype = Kr.prototype = {
  constructor: tr,
  on: function(e, t) {
    var n = this._, i = Zk(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((o = (e = i[r]).type) && (o = Jk(n[o], e.name)))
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
function Jk(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Ec(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Kk, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var nl = "http://www.w3.org/1999/xhtml";
const xc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: nl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Zr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), xc.hasOwnProperty(t) ? { space: xc[t], local: e } : e;
}
function Qk(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === nl && t.documentElement.namespaceURI === nl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function e_(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Pp(e) {
  var t = Zr(e);
  return (t.local ? e_ : Qk)(t);
}
function t_() {
}
function Xl(e) {
  return e == null ? t_ : function() {
    return this.querySelector(e);
  };
}
function n_(e) {
  typeof e != "function" && (e = Xl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new wt(i, this._parents);
}
function o_(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function i_() {
  return [];
}
function Lp(e) {
  return e == null ? i_ : function() {
    return this.querySelectorAll(e);
  };
}
function r_(e) {
  return function() {
    return o_(e.apply(this, arguments));
  };
}
function s_(e) {
  typeof e == "function" ? e = r_(e) : e = Lp(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new wt(i, o);
}
function Bp(e) {
  return function() {
    return this.matches(e);
  };
}
function Vp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var a_ = Array.prototype.find;
function l_(e) {
  return function() {
    return a_.call(this.children, e);
  };
}
function u_() {
  return this.firstElementChild;
}
function c_(e) {
  return this.select(e == null ? u_ : l_(typeof e == "function" ? e : Vp(e)));
}
var d_ = Array.prototype.filter;
function f_() {
  return Array.from(this.children);
}
function p_(e) {
  return function() {
    return d_.call(this.children, e);
  };
}
function h_(e) {
  return this.selectAll(e == null ? f_ : p_(typeof e == "function" ? e : Vp(e)));
}
function v_(e) {
  typeof e != "function" && (e = Bp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new wt(i, this._parents);
}
function Fp(e) {
  return new Array(e.length);
}
function g_() {
  return new wt(this._enter || this._groups.map(Fp), this._parents);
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
function m_(e) {
  return function() {
    return e;
  };
}
function y_(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new yr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function w_(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (h[a] = p = s.call(l, l.__data__, a, t) + "", c.has(p) ? o[a] = l : c.set(p, l));
  for (a = 0; a < d; ++a)
    p = s.call(e, r[a], a, r) + "", (l = c.get(p)) ? (i[a] = l, l.__data__ = r[a], c.delete(p)) : n[a] = new yr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(h[a]) === l && (o[a] = l);
}
function b_(e) {
  return e.__data__;
}
function k_(e, t) {
  if (!arguments.length)
    return Array.from(this, b_);
  var n = t ? w_ : y_, i = this._parents, o = this._groups;
  typeof e != "function" && (e = m_(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = __(e.call(u, u && u.__data__, c, i)), g = p.length, b = a[c] = new Array(g), y = s[c] = new Array(g), E = l[c] = new Array(h);
    n(u, d, b, y, E, p, t);
    for (var S = 0, $ = 0, m, I; S < g; ++S)
      if (m = b[S]) {
        for (S >= $ && ($ = S + 1); !(I = y[$]) && ++$ < g; )
          ;
        m._next = I || null;
      }
  }
  return s = new wt(s, i), s._enter = a, s._exit = l, s;
}
function __(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function $_() {
  return new wt(this._exit || this._groups.map(Fp), this._parents);
}
function E_(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function x_(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = a[l] = new Array(d), p, g = 0; g < d; ++g)
      (p = c[g] || u[g]) && (h[g] = p);
  for (; l < o; ++l)
    a[l] = n[l];
  return new wt(a, this._parents);
}
function S_() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function C_(e) {
  e || (e = N_);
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
function N_(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function I_() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function M_() {
  return Array.from(this);
}
function T_() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s)
        return s;
    }
  return null;
}
function O_() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function A_() {
  return !this.node();
}
function R_(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function D_(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function P_(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function L_(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function B_(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function V_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function F_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function z_(e, t) {
  var n = Zr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? P_ : D_ : typeof t == "function" ? n.local ? F_ : V_ : n.local ? B_ : L_)(n, t));
}
function zp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function H_(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function U_(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function q_(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function W_(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? H_ : typeof t == "function" ? q_ : U_)(e, t, n ?? "")) : lo(this.node(), e);
}
function lo(e, t) {
  return e.style.getPropertyValue(t) || zp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function j_(e) {
  return function() {
    delete this[e];
  };
}
function G_(e, t) {
  return function() {
    this[e] = t;
  };
}
function Y_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function X_(e, t) {
  return arguments.length > 1 ? this.each((t == null ? j_ : typeof t == "function" ? Y_ : G_)(e, t)) : this.node()[e];
}
function Hp(e) {
  return e.trim().split(/^|\s+/);
}
function Kl(e) {
  return e.classList || new Up(e);
}
function Up(e) {
  this._node = e, this._names = Hp(e.getAttribute("class") || "");
}
Up.prototype = {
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
function qp(e, t) {
  for (var n = Kl(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function Wp(e, t) {
  for (var n = Kl(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function K_(e) {
  return function() {
    qp(this, e);
  };
}
function Z_(e) {
  return function() {
    Wp(this, e);
  };
}
function J_(e, t) {
  return function() {
    (t.apply(this, arguments) ? qp : Wp)(this, e);
  };
}
function Q_(e, t) {
  var n = Hp(e + "");
  if (arguments.length < 2) {
    for (var i = Kl(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? J_ : t ? K_ : Z_)(n, t));
}
function e$() {
  this.textContent = "";
}
function t$(e) {
  return function() {
    this.textContent = e;
  };
}
function n$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function o$(e) {
  return arguments.length ? this.each(e == null ? e$ : (typeof e == "function" ? n$ : t$)(e)) : this.node().textContent;
}
function i$() {
  this.innerHTML = "";
}
function r$(e) {
  return function() {
    this.innerHTML = e;
  };
}
function s$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function a$(e) {
  return arguments.length ? this.each(e == null ? i$ : (typeof e == "function" ? s$ : r$)(e)) : this.node().innerHTML;
}
function l$() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function u$() {
  return this.each(l$);
}
function c$() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function d$() {
  return this.each(c$);
}
function f$(e) {
  var t = typeof e == "function" ? e : Pp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function p$() {
  return null;
}
function h$(e, t) {
  var n = typeof e == "function" ? e : Pp(e), i = t == null ? p$ : typeof t == "function" ? t : Xl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function v$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function g$() {
  return this.each(v$);
}
function m$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function y$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function w$(e) {
  return this.select(e ? y$ : m$);
}
function b$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function k$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function _$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function $$(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function E$(e, t, n) {
  return function() {
    var i = this.__on, o, r = k$(t);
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
function x$(e, t, n) {
  var i = _$(e + ""), o, r = i.length, s;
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
  for (a = t ? E$ : $$, o = 0; o < r; ++o)
    this.each(a(i[o], t, n));
  return this;
}
function jp(e, t, n) {
  var i = zp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function S$(e, t) {
  return function() {
    return jp(this, e, t);
  };
}
function C$(e, t) {
  return function() {
    return jp(this, e, t.apply(this, arguments));
  };
}
function N$(e, t) {
  return this.each((typeof t == "function" ? C$ : S$)(e, t));
}
function* I$() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var Gp = [null];
function wt(e, t) {
  this._groups = e, this._parents = t;
}
function vi() {
  return new wt([[document.documentElement]], Gp);
}
function M$() {
  return this;
}
wt.prototype = vi.prototype = {
  constructor: wt,
  select: n_,
  selectAll: s_,
  selectChild: c_,
  selectChildren: h_,
  filter: v_,
  data: k_,
  enter: g_,
  exit: $_,
  join: E_,
  merge: x_,
  selection: M$,
  order: S_,
  sort: C_,
  call: I_,
  nodes: M_,
  node: T_,
  size: O_,
  empty: A_,
  each: R_,
  attr: z_,
  style: W_,
  property: X_,
  classed: Q_,
  text: o$,
  html: a$,
  raise: u$,
  lower: d$,
  append: f$,
  insert: h$,
  remove: g$,
  clone: w$,
  datum: b$,
  on: x$,
  dispatch: N$,
  [Symbol.iterator]: I$
};
function Ct(e) {
  return typeof e == "string" ? new wt([[document.querySelector(e)]], [document.documentElement]) : new wt([[e]], Gp);
}
function T$(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function Lt(e, t) {
  if (e = T$(e), t === void 0 && (t = e.currentTarget), t) {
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
const O$ = { passive: !1 }, Zo = { capture: !0, passive: !1 };
function Ls(e) {
  e.stopImmediatePropagation();
}
function no(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Yp(e) {
  var t = e.document.documentElement, n = Ct(e).on("dragstart.drag", no, Zo);
  "onselectstart" in t ? n.on("selectstart.drag", no, Zo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Xp(e, t) {
  var n = e.document.documentElement, i = Ct(e).on("dragstart.drag", null);
  t && (i.on("click.drag", no, Zo), setTimeout(function() {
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
function A$(e) {
  return !e.ctrlKey && !e.button;
}
function R$() {
  return this.parentNode;
}
function D$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function P$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function L$() {
  var e = A$, t = R$, n = D$, i = P$, o = {}, r = Kr("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function h(m) {
    m.on("mousedown.drag", p).filter(i).on("touchstart.drag", y).on("touchmove.drag", E, O$).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(m, I) {
    if (!(u || !e.call(this, m, I))) {
      var _ = $(this, t.call(this, m, I), m, I, "mouse");
      _ && (Ct(m.view).on("mousemove.drag", g, Zo).on("mouseup.drag", b, Zo), Yp(m.view), Ls(m), c = !1, a = m.clientX, l = m.clientY, _("start", m));
    }
  }
  function g(m) {
    if (no(m), !c) {
      var I = m.clientX - a, _ = m.clientY - l;
      c = I * I + _ * _ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    Ct(m.view).on("mousemove.drag mouseup.drag", null), Xp(m.view, c), no(m), o.mouse("end", m);
  }
  function y(m, I) {
    if (e.call(this, m, I)) {
      var _ = m.changedTouches, T = t.call(this, m, I), M = _.length, A, D;
      for (A = 0; A < M; ++A)
        (D = $(this, T, m, I, _[A].identifier, _[A])) && (Ls(m), D("start", m, _[A]));
    }
  }
  function E(m) {
    var I = m.changedTouches, _ = I.length, T, M;
    for (T = 0; T < _; ++T)
      (M = o[I[T].identifier]) && (no(m), M("drag", m, I[T]));
  }
  function S(m) {
    var I = m.changedTouches, _ = I.length, T, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), T = 0; T < _; ++T)
      (M = o[I[T].identifier]) && (Ls(m), M("end", m, I[T]));
  }
  function $(m, I, _, T, M, A) {
    var D = r.copy(), F = Lt(A || _, I), R, J, k;
    if ((k = n.call(m, new ol("beforestart", {
      sourceEvent: _,
      target: h,
      identifier: M,
      active: s,
      x: F[0],
      y: F[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), T)) != null)
      return R = k.x - F[0] || 0, J = k.y - F[1] || 0, function C(x, P, L) {
        var U = F, ee;
        switch (x) {
          case "start":
            o[M] = C, ee = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            F = Lt(L || P, I), ee = s;
            break;
        }
        D.call(
          x,
          m,
          new ol(x, {
            sourceEvent: P,
            subject: k,
            target: h,
            identifier: M,
            active: ee,
            x: F[0] + R,
            y: F[1] + J,
            dx: F[0] - U[0],
            dy: F[1] - U[1],
            dispatch: D
          }),
          T
        );
      };
  }
  return h.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Ri(!!m), h) : e;
  }, h.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Ri(m), h) : t;
  }, h.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Ri(m), h) : n;
  }, h.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Ri(!!m), h) : i;
  }, h.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? h : m;
  }, h.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, h) : Math.sqrt(d);
  }, h;
}
function Zl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Kp(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function gi() {
}
var Jo = 0.7, wr = 1 / Jo, oo = "\\s*([+-]?\\d+)\\s*", Qo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", jt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", B$ = /^#([0-9a-f]{3,8})$/, V$ = new RegExp(`^rgb\\(${oo},${oo},${oo}\\)$`), F$ = new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`), z$ = new RegExp(`^rgba\\(${oo},${oo},${oo},${Qo}\\)$`), H$ = new RegExp(`^rgba\\(${jt},${jt},${jt},${Qo}\\)$`), U$ = new RegExp(`^hsl\\(${Qo},${jt},${jt}\\)$`), q$ = new RegExp(`^hsla\\(${Qo},${jt},${jt},${Qo}\\)$`), Sc = {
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
Zl(gi, Un, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Cc,
  // Deprecated! Use color.formatHex.
  formatHex: Cc,
  formatHex8: W$,
  formatHsl: j$,
  formatRgb: Nc,
  toString: Nc
});
function Cc() {
  return this.rgb().formatHex();
}
function W$() {
  return this.rgb().formatHex8();
}
function j$() {
  return Zp(this).formatHsl();
}
function Nc() {
  return this.rgb().formatRgb();
}
function Un(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = B$.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Ic(t) : n === 3 ? new gt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Di(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Di(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = V$.exec(e)) ? new gt(t[1], t[2], t[3], 1) : (t = F$.exec(e)) ? new gt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = z$.exec(e)) ? Di(t[1], t[2], t[3], t[4]) : (t = H$.exec(e)) ? Di(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = U$.exec(e)) ? Oc(t[1], t[2] / 100, t[3] / 100, 1) : (t = q$.exec(e)) ? Oc(t[1], t[2] / 100, t[3] / 100, t[4]) : Sc.hasOwnProperty(e) ? Ic(Sc[e]) : e === "transparent" ? new gt(NaN, NaN, NaN, 0) : null;
}
function Ic(e) {
  return new gt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Di(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new gt(e, t, n, i);
}
function G$(e) {
  return e instanceof gi || (e = Un(e)), e ? (e = e.rgb(), new gt(e.r, e.g, e.b, e.opacity)) : new gt();
}
function il(e, t, n, i) {
  return arguments.length === 1 ? G$(e) : new gt(e, t, n, i ?? 1);
}
function gt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Zl(gt, il, Kp(gi, {
  brighter(e) {
    return e = e == null ? wr : Math.pow(wr, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new gt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new gt(Bn(this.r), Bn(this.g), Bn(this.b), br(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Mc,
  // Deprecated! Use color.formatHex.
  formatHex: Mc,
  formatHex8: Y$,
  formatRgb: Tc,
  toString: Tc
}));
function Mc() {
  return `#${Pn(this.r)}${Pn(this.g)}${Pn(this.b)}`;
}
function Y$() {
  return `#${Pn(this.r)}${Pn(this.g)}${Pn(this.b)}${Pn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Tc() {
  const e = br(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Bn(this.r)}, ${Bn(this.g)}, ${Bn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function br(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Bn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Pn(e) {
  return e = Bn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Oc(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nt(e, t, n, i);
}
function Zp(e) {
  if (e instanceof Nt)
    return new Nt(e.h, e.s, e.l, e.opacity);
  if (e instanceof gi || (e = Un(e)), !e)
    return new Nt();
  if (e instanceof Nt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Nt(s, a, l, e.opacity);
}
function X$(e, t, n, i) {
  return arguments.length === 1 ? Zp(e) : new Nt(e, t, n, i ?? 1);
}
function Nt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Zl(Nt, X$, Kp(gi, {
  brighter(e) {
    return e = e == null ? wr : Math.pow(wr, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new Nt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new gt(
      Bs(e >= 240 ? e - 240 : e + 120, o, i),
      Bs(e, o, i),
      Bs(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new Nt(Ac(this.h), Pi(this.s), Pi(this.l), br(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = br(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ac(this.h)}, ${Pi(this.s) * 100}%, ${Pi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ac(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Pi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Bs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Jl = (e) => () => e;
function K$(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function Z$(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function J$(e) {
  return (e = +e) == 1 ? Jp : function(t, n) {
    return n - t ? Z$(t, n, e) : Jl(isNaN(t) ? n : t);
  };
}
function Jp(e, t) {
  var n = t - e;
  return n ? K$(e, n) : Jl(isNaN(e) ? t : e);
}
const kr = (function e(t) {
  var n = J$(t);
  function i(o, r) {
    var s = n((o = il(o)).r, (r = il(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = Jp(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function Q$(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function eE(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function tE(e, t) {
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
function nE(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return n.setTime(e * (1 - i) + t * i), n;
  };
}
function Vt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function oE(e, t) {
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
function iE(e) {
  return function() {
    return e;
  };
}
function rE(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Qp(e, t) {
  var n = rl.lastIndex = Vs.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = rl.exec(e)) && (o = Vs.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Vt(i, o) })), n = Vs.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? rE(l[0].x) : iE(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
function Bo(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Jl(t) : (n === "number" ? Vt : n === "string" ? (i = Un(t)) ? (t = i, kr) : Qp : t instanceof Un ? kr : t instanceof Date ? nE : eE(t) ? Q$ : Array.isArray(t) ? tE : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? oE : Vt)(e, t);
}
var Rc = 180 / Math.PI, sl = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function eh(e, t, n, i, o, r) {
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
var Li;
function sE(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? sl : eh(t.a, t.b, t.c, t.d, t.e, t.f);
}
function aE(e) {
  return e == null || (Li || (Li = document.createElementNS("http://www.w3.org/2000/svg", "g")), Li.setAttribute("transform", e), !(e = Li.transform.baseVal.consolidate())) ? sl : (e = e.matrix, eh(e.a, e.b, e.c, e.d, e.e, e.f));
}
function th(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push("translate(", null, t, null, n);
      g.push({ i: b - 4, x: Vt(c, d) }, { i: b - 2, x: Vt(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function s(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Vt(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Vt(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push(o(p) + "scale(", null, ",", null, ")");
      g.push({ i: b - 4, x: Vt(c, d) }, { i: b - 2, x: Vt(u, h) });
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
var lE = th(sE, "px, ", "px)", "deg)"), uE = th(aE, ", ", ")", ")"), cE = 1e-12;
function Dc(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function dE(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function fE(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const nr = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], h = s[2], p = u - a, g = d - l, b = p * p + g * g, y, E;
    if (b < cE)
      E = Math.log(h / c) / t, y = function(T) {
        return [
          a + T * p,
          l + T * g,
          c * Math.exp(t * T * E)
        ];
      };
    else {
      var S = Math.sqrt(b), $ = (h * h - c * c + i * b) / (2 * c * n * S), m = (h * h - c * c - i * b) / (2 * h * n * S), I = Math.log(Math.sqrt($ * $ + 1) - $), _ = Math.log(Math.sqrt(m * m + 1) - m);
      E = (_ - I) / t, y = function(T) {
        var M = T * E, A = Dc(I), D = c / (n * S) * (A * fE(t * M + I) - dE(I));
        return [
          a + D * p,
          l + D * g,
          c * A / Dc(t * M + I)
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
var uo = 0, To = 0, So = 0, nh = 1e3, _r, Oo, $r = 0, qn = 0, Jr = 0, ei = typeof performance == "object" && performance.now ? performance : Date, oh = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ql() {
  return qn || (oh(pE), qn = ei.now() + Jr);
}
function pE() {
  qn = 0;
}
function Er() {
  this._call = this._time = this._next = null;
}
Er.prototype = ih.prototype = {
  constructor: Er,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Ql() : +n) + (t == null ? 0 : +t), !this._next && Oo !== this && (Oo ? Oo._next = this : _r = this, Oo = this), this._call = e, this._time = n, al();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, al());
  }
};
function ih(e, t, n) {
  var i = new Er();
  return i.restart(e, t, n), i;
}
function hE() {
  Ql(), ++uo;
  for (var e = _r, t; e; )
    (t = qn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --uo;
}
function Pc() {
  qn = ($r = ei.now()) + Jr, uo = To = 0;
  try {
    hE();
  } finally {
    uo = 0, gE(), qn = 0;
  }
}
function vE() {
  var e = ei.now(), t = e - $r;
  t > nh && (Jr -= t, $r = e);
}
function gE() {
  for (var e, t = _r, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : _r = n);
  Oo = e, al(i);
}
function al(e) {
  if (!uo) {
    To && (To = clearTimeout(To));
    var t = e - qn;
    t > 24 ? (e < 1 / 0 && (To = setTimeout(Pc, e - ei.now() - Jr)), So && (So = clearInterval(So))) : (So || ($r = ei.now(), So = setInterval(vE, nh)), uo = 1, oh(Pc));
  }
}
function Lc(e, t, n) {
  var i = new Er();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var mE = Kr("start", "end", "cancel", "interrupt"), yE = [], rh = 0, Bc = 1, ll = 2, or = 3, Vc = 4, ul = 5, ir = 6;
function Qr(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  wE(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: mE,
    tween: yE,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: rh
  });
}
function eu(e, t) {
  var n = Ot(e, t);
  if (n.state > rh)
    throw new Error("too late; already scheduled");
  return n;
}
function Kt(e, t) {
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
function wE(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = ih(r, 0, n.time);
  function r(c) {
    n.state = Bc, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, h, p;
    if (n.state !== Bc)
      return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === or)
          return Lc(s);
        p.state === Vc ? (p.state = ir, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = ir, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (Lc(function() {
      n.state === or && (n.state = Vc, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ll, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ll) {
      for (n.state = or, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ul, 1), d = -1, h = o.length; ++d < h; )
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
function bE(e) {
  return this.each(function() {
    rr(this, e);
  });
}
function kE(e, t) {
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
function _E(e, t, n) {
  var i, o;
  if (typeof n != "function")
    throw new Error();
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
function $E(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Ot(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? kE : _E)(n, e, t));
}
function tu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Kt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ot(o, i).value[t];
  };
}
function sh(e, t) {
  var n;
  return (typeof t == "number" ? Vt : t instanceof Un ? kr : (n = Un(t)) ? (t = n, kr) : Qp)(e, t);
}
function EE(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function xE(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function SE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function CE(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function NE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function IE(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function ME(e, t) {
  var n = Zr(e), i = n === "transform" ? uE : sh;
  return this.attrTween(e, typeof t == "function" ? (n.local ? IE : NE)(n, i, tu(this, "attr." + e, t)) : t == null ? (n.local ? xE : EE)(n) : (n.local ? CE : SE)(n, i, t));
}
function TE(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function OE(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function AE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && OE(e, r)), n;
  }
  return o._value = t, o;
}
function RE(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && TE(e, r)), n;
  }
  return o._value = t, o;
}
function DE(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = Zr(e);
  return this.tween(n, (i.local ? AE : RE)(i, t));
}
function PE(e, t) {
  return function() {
    eu(this, e).delay = +t.apply(this, arguments);
  };
}
function LE(e, t) {
  return t = +t, function() {
    eu(this, e).delay = t;
  };
}
function BE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? PE : LE)(t, e)) : Ot(this.node(), t).delay;
}
function VE(e, t) {
  return function() {
    Kt(this, e).duration = +t.apply(this, arguments);
  };
}
function FE(e, t) {
  return t = +t, function() {
    Kt(this, e).duration = t;
  };
}
function zE(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? VE : FE)(t, e)) : Ot(this.node(), t).duration;
}
function HE(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Kt(this, e).ease = t;
  };
}
function UE(e) {
  var t = this._id;
  return arguments.length ? this.each(HE(t, e)) : Ot(this.node(), t).ease;
}
function qE(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Kt(this, e).ease = n;
  };
}
function WE(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(qE(this._id, e));
}
function jE(e) {
  typeof e != "function" && (e = Bp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new un(i, this._parents, this._name, this._id);
}
function GE(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; a < i; ++a)
    s[a] = t[a];
  return new un(s, this._parents, this._name, this._id);
}
function YE(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function XE(e, t, n) {
  var i, o, r = YE(t) ? eu : Kt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function KE(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ot(this.node(), n).on.on(e) : this.each(XE(n, e, t));
}
function ZE(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function JE() {
  return this.on("end.remove", ZE(this._id));
}
function QE(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Xl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = a[h]) && (d = e.call(u, u.__data__, h, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, Qr(c[h], t, n, h, c, Ot(u, n)));
  return new un(r, this._parents, t, n);
}
function ex(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Lp(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, g = Ot(u, n), b = 0, y = h.length; b < y; ++b)
          (p = h[b]) && Qr(p, t, n, b, h, g);
        r.push(h), s.push(u);
      }
  return new un(r, s, t, n);
}
var tx = vi.prototype.constructor;
function nx() {
  return new tx(this._groups, this._parents);
}
function ox(e, t) {
  var n, i, o;
  return function() {
    var r = lo(this, e), s = (this.style.removeProperty(e), lo(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function ah(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function ix(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = lo(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function rx(e, t, n) {
  var i, o, r;
  return function() {
    var s = lo(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), lo(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function sx(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Kt(this, e), c = l.on, u = l.value[r] == null ? a || (a = ah(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function ax(e, t, n) {
  var i = (e += "") == "transform" ? lE : sh;
  return t == null ? this.styleTween(e, ox(e, i)).on("end.style." + e, ah(e)) : typeof t == "function" ? this.styleTween(e, rx(e, i, tu(this, "style." + e, t))).each(sx(this._id, e)) : this.styleTween(e, ix(e, i, t), n).on("end.style." + e, null);
}
function lx(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function ux(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && lx(e, s, n)), i;
  }
  return r._value = t, r;
}
function cx(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, ux(e, t, n ?? ""));
}
function dx(e) {
  return function() {
    this.textContent = e;
  };
}
function fx(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function px(e) {
  return this.tween("text", typeof e == "function" ? fx(tu(this, "text", e)) : dx(e == null ? "" : e + ""));
}
function hx(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function vx(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && hx(o)), t;
  }
  return i._value = e, i;
}
function gx(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, vx(e));
}
function mx() {
  for (var e = this._name, t = this._id, n = lh(), i = this._groups, o = i.length, r = 0; r < o; ++r)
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
  return new un(i, this._parents, e, n);
}
function yx() {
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
var wx = 0;
function un(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function lh() {
  return ++wx;
}
var en = vi.prototype;
un.prototype = {
  constructor: un,
  select: QE,
  selectAll: ex,
  selectChild: en.selectChild,
  selectChildren: en.selectChildren,
  filter: jE,
  merge: GE,
  selection: nx,
  transition: mx,
  call: en.call,
  nodes: en.nodes,
  node: en.node,
  size: en.size,
  empty: en.empty,
  each: en.each,
  on: KE,
  attr: ME,
  attrTween: DE,
  style: ax,
  styleTween: cx,
  text: px,
  textTween: gx,
  remove: JE,
  tween: $E,
  delay: BE,
  duration: zE,
  ease: UE,
  easeVarying: WE,
  end: yx,
  [Symbol.iterator]: en[Symbol.iterator]
};
function bx(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var kx = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: bx
};
function _x(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function $x(e) {
  var t, n;
  e instanceof un ? (t = e._id, e = e._name) : (t = lh(), (n = kx).time = Ql(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && Qr(l, e, t, c, s, n || _x(l, t));
  return new un(i, this._parents, e, t);
}
vi.prototype.interrupt = bE;
vi.prototype.transition = $x;
const Bi = (e) => () => e;
function Ex(e, {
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
var co = new on(1, 0, 0);
on.prototype;
function Fs(e) {
  e.stopImmediatePropagation();
}
function Co(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function xx(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Sx() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Fc() {
  return this.__zoom || co;
}
function Cx(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Nx() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Ix(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function Mx() {
  var e = xx, t = Sx, n = Ix, i = Cx, o = Nx, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = nr, c = Kr("start", "zoom", "end"), u, d, h, p = 500, g = 150, b = 0, y = 10;
  function E(k) {
    k.property("__zoom", Fc).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", F).on("touchmove.zoom", R).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(k, C, x, P) {
    var L = k.selection ? k.selection() : k;
    L.property("__zoom", Fc), k !== L ? I(k, C, x, P) : L.interrupt().each(function() {
      _(this, arguments).event(P).start().zoom(null, typeof C == "function" ? C.apply(this, arguments) : C).end();
    });
  }, E.scaleBy = function(k, C, x, P) {
    E.scaleTo(k, function() {
      var L = this.__zoom.k, U = typeof C == "function" ? C.apply(this, arguments) : C;
      return L * U;
    }, x, P);
  }, E.scaleTo = function(k, C, x, P) {
    E.transform(k, function() {
      var L = t.apply(this, arguments), U = this.__zoom, ee = x == null ? m(L) : typeof x == "function" ? x.apply(this, arguments) : x, te = U.invert(ee), le = typeof C == "function" ? C.apply(this, arguments) : C;
      return n($(S(U, le), ee, te), L, s);
    }, x, P);
  }, E.translateBy = function(k, C, x, P) {
    E.transform(k, function() {
      return n(this.__zoom.translate(
        typeof C == "function" ? C.apply(this, arguments) : C,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), s);
    }, null, P);
  }, E.translateTo = function(k, C, x, P, L) {
    E.transform(k, function() {
      var U = t.apply(this, arguments), ee = this.__zoom, te = P == null ? m(U) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(co.translate(te[0], te[1]).scale(ee.k).translate(
        typeof C == "function" ? -C.apply(this, arguments) : -C,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), U, s);
    }, P, L);
  };
  function S(k, C) {
    return C = Math.max(r[0], Math.min(r[1], C)), C === k.k ? k : new on(C, k.x, k.y);
  }
  function $(k, C, x) {
    var P = C[0] - x[0] * k.k, L = C[1] - x[1] * k.k;
    return P === k.x && L === k.y ? k : new on(k.k, P, L);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function I(k, C, x, P) {
    k.on("start.zoom", function() {
      _(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, ee = _(L, U).event(P), te = t.apply(L, U), le = x == null ? m(te) : typeof x == "function" ? x.apply(L, U) : x, Z = Math.max(te[1][0] - te[0][0], te[1][1] - te[0][1]), ie = L.__zoom, ne = typeof C == "function" ? C.apply(L, U) : C, Q = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
      return function(X) {
        if (X === 1)
          X = ne;
        else {
          var q = Q(X), ce = Z / q[2];
          X = new on(ce, le[0] - q[0] * ce, le[1] - q[1] * ce);
        }
        ee.zoom(null, X);
      };
    });
  }
  function _(k, C, x) {
    return !x && k.__zooming || new T(k, C);
  }
  function T(k, C) {
    this.that = k, this.args = C, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, C), this.taps = 0;
  }
  T.prototype = {
    event: function(k) {
      return k && (this.sourceEvent = k), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(k, C) {
      return this.mouse && k !== "mouse" && (this.mouse[1] = C.invert(this.mouse[0])), this.touch0 && k !== "touch" && (this.touch0[1] = C.invert(this.touch0[0])), this.touch1 && k !== "touch" && (this.touch1[1] = C.invert(this.touch1[0])), this.that.__zoom = C, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(k) {
      var C = Ct(this.that).datum();
      c.call(
        k,
        this.that,
        new Ex(k, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        C
      );
    }
  };
  function M(k, ...C) {
    if (!e.apply(this, arguments))
      return;
    var x = _(this, C).event(k), P = this.__zoom, L = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, i.apply(this, arguments)))), U = Lt(k);
    if (x.wheel)
      (x.mouse[0][0] !== U[0] || x.mouse[0][1] !== U[1]) && (x.mouse[1] = P.invert(x.mouse[0] = U)), clearTimeout(x.wheel);
    else {
      if (P.k === L)
        return;
      x.mouse = [U, P.invert(U)], rr(this), x.start();
    }
    Co(k), x.wheel = setTimeout(ee, g), x.zoom("mouse", n($(S(P, L), x.mouse[0], x.mouse[1]), x.extent, s));
    function ee() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...C) {
    if (h || !e.apply(this, arguments))
      return;
    var x = k.currentTarget, P = _(this, C, !0).event(k), L = Ct(k.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = Lt(k, x), ee = k.clientX, te = k.clientY;
    Yp(k.view), Fs(k), P.mouse = [U, this.__zoom.invert(U)], rr(this), P.start();
    function le(ie) {
      if (Co(ie), !P.moved) {
        var ne = ie.clientX - ee, Q = ie.clientY - te;
        P.moved = ne * ne + Q * Q > b;
      }
      P.event(ie).zoom("mouse", n($(P.that.__zoom, P.mouse[0] = Lt(ie, x), P.mouse[1]), P.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), Xp(ie.view, P.moved), Co(ie), P.event(ie).end();
    }
  }
  function D(k, ...C) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, P = Lt(k.changedTouches ? k.changedTouches[0] : k, this), L = x.invert(P), U = x.k * (k.shiftKey ? 0.5 : 2), ee = n($(S(x, U), P, L), t.apply(this, C), s);
      Co(k), a > 0 ? Ct(this).transition().duration(a).call(I, ee, P, k) : Ct(this).call(E.transform, ee, P, k);
    }
  }
  function F(k, ...C) {
    if (e.apply(this, arguments)) {
      var x = k.touches, P = x.length, L = _(this, C, k.changedTouches.length === P).event(k), U, ee, te, le;
      for (Fs(k), ee = 0; ee < P; ++ee)
        te = x[ee], le = Lt(te, this), le = [le, this.__zoom.invert(le), te.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), U && (L.taps < 2 && (d = le[0], u = setTimeout(function() {
        u = null;
      }, p)), rr(this), L.start());
    }
  }
  function R(k, ...C) {
    if (this.__zooming) {
      var x = _(this, C).event(k), P = k.changedTouches, L = P.length, U, ee, te, le;
      for (Co(k), U = 0; U < L; ++U)
        ee = P[U], te = Lt(ee, this), x.touch0 && x.touch0[2] === ee.identifier ? x.touch0[0] = te : x.touch1 && x.touch1[2] === ee.identifier && (x.touch1[0] = te);
      if (ee = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ie = x.touch0[1], ne = x.touch1[0], Q = x.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, q = (q = Q[0] - ie[0]) * q + (q = Q[1] - ie[1]) * q;
        ee = S(ee, Math.sqrt(X / q)), te = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + Q[0]) / 2, (ie[1] + Q[1]) / 2];
      } else if (x.touch0)
        te = x.touch0[0], le = x.touch0[1];
      else
        return;
      x.zoom("touch", n($(ee, te, le), x.extent, s));
    }
  }
  function J(k, ...C) {
    if (this.__zooming) {
      var x = _(this, C).event(k), P = k.changedTouches, L = P.length, U, ee;
      for (Fs(k), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), U = 0; U < L; ++U)
        ee = P[U], x.touch0 && x.touch0[2] === ee.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === ee.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0)
        x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (ee = Lt(ee, this), Math.hypot(d[0] - ee[0], d[1] - ee[1]) < y)) {
        var te = Ct(this).on("dblclick.zoom");
        te && te.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(k) {
    return arguments.length ? (i = typeof k == "function" ? k : Bi(+k), E) : i;
  }, E.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : Bi(!!k), E) : e;
  }, E.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : Bi(!!k), E) : o;
  }, E.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : Bi([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), E) : t;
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
var xe = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(xe || {}), nu = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(nu || {}), An = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(An || {}), xn = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(xn || {}), xr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(xr || {}), Vo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Vo || {}), uh = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(uh || {});
const Tx = ["INPUT", "SELECT", "TEXTAREA"], Ox = typeof document < "u" ? document : null;
function cl(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return Tx.includes(i?.nodeName) || o || !!r;
}
function Ax(e) {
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
function Rx(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = Dx(n.code, e);
    return Array.isArray(e) ? e.some((o) => zc(n[i], o, t, n.type === "keyup")) : zc(n[i], e, t, n.type === "keyup");
  };
}
function Dx(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Fo(e, t) {
  const n = W(() => Le(t?.target) ?? Ox), i = ht(Le(e) === !0);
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
  ), Dp(["blur", "contextmenu"], a), $c(
    (...c) => s(...c),
    (c) => {
      var u, d;
      const h = Le(t?.actInsideInputWithModifier) ?? !0, p = Le(t?.preventDefault) ?? !1;
      if (o = Ax(c), (!o || o && !h) && cl(c))
        return;
      const b = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, y = b?.nodeName === "BUTTON" || b?.nodeName === "A";
      !p && (o || !y) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), $c(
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
    return c === null ? (a(), () => !1) : typeof c == "boolean" ? (a(), i.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? Rx(c, r) : c;
  }
  return i;
}
const ch = "vue-flow__node-desc", dh = "vue-flow__edge-desc", Px = "vue-flow__aria-live", fh = ["Enter", " ", "Escape"], io = {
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
function cn(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function ph(e, t) {
  return {
    x: cn(e.x, t[0][0], t[1][0]),
    y: cn(e.y, t[0][1], t[1][1])
  };
}
function Hc(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function Sn(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Vn(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !Sn(e);
}
function Ao(e) {
  return Vn(e) && "computedPosition" in e;
}
function Vi(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Lx(e) {
  return Vi(e.width) && Vi(e.height) && Vi(e.x) && Vi(e.y);
}
function Bx(e, t, n) {
  const i = {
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
    data: tt(e.data) ? e.data : {},
    events: pt(tt(e.events) ? e.events : {})
  };
  return Object.assign(t ?? i, e, { id: e.id.toString(), parentNode: n });
}
function hh(e, t, n) {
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
    data: tt(e.data) ? e.data : {},
    events: pt(tt(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? r, e, { id: e.id.toString() });
}
function vh(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = i === "source" ? "target" : "source";
  for (const a of n)
    a[s] === o && r.add(a[i]);
  return t.filter((a) => r.has(a.id));
}
function Vx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return vh(r, s, a, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => Sn(r) && r.source === i).map((r) => n.find((s) => Vn(s) && s.id === r.target));
}
function Fx(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return vh(r, s, a, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => Sn(r) && r.target === i).map((r) => n.find((s) => Vn(s) && s.id === r.source));
}
function gh({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function zx(e, t) {
  return t.some(
    (n) => Sn(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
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
  return r ? ts(a, s) : a;
}
function mh(e, t) {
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
function yh({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function Hx(e, t) {
  return yh(mh(Nr(e), Nr(t)));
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
    t = mh(
      t,
      Nr({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return yh(t);
}
function wh(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...ni(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = a, d = l.width ?? a.width ?? null, h = l.height ?? a.height ?? null;
    if (o && !c || u)
      continue;
    const p = Cr(r, Sr(a)), g = d === null || h === null, b = i && p > 0, y = (d ?? 0) * (h ?? 0);
    (g || b || p >= y || a.dragging) && s.push(a);
  }
  return s;
}
function Rn(e, t) {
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
function Ux(e, t, n) {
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
function qx(e, t, n, i, o, r) {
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
function Uc(e, t, n, i, o, r = 0.1) {
  const s = Ux(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = cn(c, i, o), d = e.x + e.width / 2, h = e.y + e.height / 2, p = t / 2 - d * u, g = n / 2 - h * u, b = qx(e, p, g, u, t, n), y = {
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
function Wx(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function bh(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : bh(n, t) : !1;
}
function oi(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function dl(e) {
  const t = e.ctrlKey && ii() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function qc(e, t, n) {
  return e < t ? cn(Math.abs(e - t), 1, t) / t : e > n ? -cn(Math.abs(e - n), 1, t) / t : 0;
}
function kh(e, t, n = 15, i = 40) {
  const o = qc(e.x, i, t.width - i) * n, r = qc(e.y, i, t.height - i) * n;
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
              l && Ao(l) && zs(s, l);
            }
            break;
          case "dimensions":
            if (Ao(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = a.dimensions) == null ? void 0 : i.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && Ao(l) && (!!l.dimensions.width && !!l.dimensions.height ? zs(s, l) : ze(() => {
                zs(s, l);
              }));
            }
            break;
        }
  return t;
}
function yn(e, t) {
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
function bn(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const i = [];
  for (const [o, r] of e) {
    const s = t.has(o);
    !(r.selected === void 0 && !s) && r.selected !== s && (n && (r.selected = s), i.push(yn(r.id, s)));
  }
  return i;
}
const Xc = () => {
};
function Se(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Xc, i = () => !1;
  const o = () => t.size > 0 || i(), r = (h) => {
    n = h;
  }, s = () => {
    n = Xc;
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
function jx(e, t, n, i) {
  var o, r;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === i) && (!l.parentNode || !bh(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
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
function _h(e) {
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
function Gx(e, t, n) {
  const [i, o, r, s] = typeof e != "string" ? _h(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Yx(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = Gx(o, e, i);
      r && (o = r);
    } else
      t(new st(it.NODE_EXTENT_INVALID, e.id)), o = n;
  else if (Array.isArray(o)) {
    const r = i?.computedPosition.x || 0, s = i?.computedPosition.y || 0;
    o = [
      [o[0][0] + r, o[0][1] + s],
      [o[1][0] + r, o[1][1] + s]
    ];
  } else if (o !== "parent" && o?.range && Array.isArray(o.range)) {
    const [r, s, a, l] = _h(o.padding), c = i?.computedPosition.x || 0, u = i?.computedPosition.y || 0;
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
function Xx({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function iu(e, t, n, i, o) {
  const r = Xx(e.dimensions, Yx(e, n, i, o)), s = ph(t, r);
  return {
    position: {
      x: s.x - (o?.computedPosition.x || 0),
      y: s.y - (o?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function fo(e, t, n = xe.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? Qx(e);
  if (i)
    return { x: o + s / 2, y: r + a / 2 };
  switch (t?.position ?? n) {
    case xe.Top:
      return { x: o + s / 2, y: r };
    case xe.Right:
      return { x: o + s, y: r + a / 2 };
    case xe.Bottom:
      return { x: o + s / 2, y: r + a };
    case xe.Left:
      return { x: o, y: r + a / 2 };
  }
}
function Zc(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function Kx({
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
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), h = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * h) > 0;
}
function Zx(e, t, n = !1) {
  const i = typeof e.zIndex == "number";
  let o = i ? e.zIndex : 0;
  const r = t(e.source), s = t(e.target);
  return !r || !s ? 0 : (n && (o = i ? e.zIndex : Math.max(r.computedPosition.z || 0, s.computedPosition.z || 0)), o);
}
var it = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(it || {});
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
function ru(e) {
  return "clientX" in e;
}
function Jx(e) {
  return "sourceEvent" in e;
}
function zt(e, t) {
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
function Qx(e) {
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
const eS = () => !0;
function Us(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function tS(e, t, n) {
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
const nS = 250;
function oS(e, t, n, i) {
  var o, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = tS(e, n, t + nS);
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
function Qc(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: i,
  fromHandleId: o,
  fromType: r,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: c = eS
}, u, d, h, p) {
  const g = r === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: y, y: E } = zt(e), S = s.elementFromPoint(y, E), $ = S?.classList.contains(`${a}-flow__handle`) ? S : b, m = {
    handleDomNode: $,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if ($) {
    const I = $h(void 0, $), _ = $.getAttribute("data-nodeid"), T = $.getAttribute("data-handleid"), M = $.classList.contains("connectable"), A = $.classList.contains("connectableend");
    if (!_ || !I)
      return m;
    const D = {
      source: g ? _ : i,
      sourceHandle: g ? T : o,
      target: g ? i : _,
      targetHandle: g ? o : T
    };
    m.connection = D;
    const R = M && A && (n === xn.Strict ? g && I === "source" || !g && I === "target" : _ !== i || T !== o);
    m.isValid = R && c(D, {
      nodes: d,
      edges: u,
      sourceNode: h(D.source),
      targetNode: h(D.target)
    }), m.toHandle = Eh(_, I, T, p, n, !0);
  }
  return m;
}
function $h(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function iS(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function rS(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function Eh(e, t, n, i, o, r = !1) {
  var s, a, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === xn.Strict ? (s = c.handleBounds) == null ? void 0 : s[t] : [...((a = c.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((h) => h.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...fo(c, d, d.position, !0) } : d;
}
const fl = {
  [xe.Left]: xe.Right,
  [xe.Right]: xe.Left,
  [xe.Top]: xe.Bottom,
  [xe.Bottom]: xe.Top
}, sS = ["production", "prod"];
function mi(e, ...t) {
  xh() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function xh() {
  return !sS.includes("production");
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
      ...es(s)
    };
  }) : null;
}
function pl(e, t, n, i, o, r = !1, s) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), ze(() => {
    s.blur();
  })) : n([e]);
}
function tt(e) {
  return typeof f(e) < "u";
}
function aS(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new st(it.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return Sn(e) ? o = e : o = {
    ...e,
    id: gh(e)
  }, o = hh(o, void 0, i), zx(o, t) ? !1 : o;
}
function lS(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new st(it.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new st(it.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: i ? gh(t) : r,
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
    if (!Vn(s)) {
      n(
        new st(it.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = Bx(s, t(s.id), s.parentNode);
    s.parentNode && (i[s.parentNode] = !0), o[r] = a;
  }
  for (const r of o) {
    const s = t(r.parentNode) || o.find((a) => a.id === r.parentNode);
    r.parentNode && !s && n(new st(it.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || i[r.id]) && (i[r.id] && (r.isParent = !0), s && (s.isParent = !0));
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
    const c = i.get(s) || /* @__PURE__ */ new Map();
    i.set(s, c.set(n, t));
  }
}
function qs(e, t, n) {
  e.clear();
  for (const i of n) {
    const { source: o, target: r, sourceHandle: s = null, targetHandle: a = null } = i, l = { edgeId: i.id, source: o, target: r, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${r}-${a}`, u = `${r}-${a}--${o}-${s}`;
    nd("source", l, u, e, o, s), nd("target", l, c, e, r, a);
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
function Ws(e, t, n, i, o, r, s, a) {
  const l = [];
  for (const c of e) {
    const u = Sn(c) ? c : aS(c, a, o, r);
    if (!u)
      continue;
    const d = n(u.source), h = n(u.target);
    if (!d || !h) {
      o(new st(it.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new st(it.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!h) {
      o(new st(it.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: h
    })) {
      o(new st(it.EDGE_INVALID, u.id));
      continue;
    }
    const p = i(u.id);
    l.push({
      ...hh(u, p, r),
      sourceNode: d,
      targetNode: h
    });
  }
  return l;
}
const id = Symbol("vueFlow"), su = Symbol("nodeId"), Sh = Symbol("nodeRef"), uS = Symbol("edgeId"), cS = Symbol("edgeRef"), ns = Symbol("slots");
function Ch(e) {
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
  } = Ue(), { onStart: I, onDrag: _, onStop: T, onClick: M, el: A, disabled: D, id: F, selectable: R, dragHandle: J } = e, k = ht(!1);
  let C = [], x, P = null, L = { x: void 0, y: void 0 }, U = { x: 0, y: 0 }, ee = null, te = !1, le = !1, Z = 0, ie = !1;
  const ne = Nh(), Q = ({ x: be, y: de }) => {
    L = { x: be, y: de };
    let V = !1;
    if (C = C.map((z) => {
      const O = { x: be - z.distance.x, y: de - z.distance.y }, { computedPosition: H } = iu(
        z,
        n.value ? ts(O, i.value) : O,
        m.error,
        s.value,
        z.parentNode ? p(z.parentNode) : void 0
      );
      return V = V || z.position.x !== H.x || z.position.y !== H.y, z.position = H, z;
    }), le = le || V, !!V && ($(C, !0, !0), k.value = !0, ee)) {
      const [z, O] = Hs({
        id: F,
        dragItems: C,
        findNode: p
      });
      _({ event: ee, node: z, nodes: O });
    }
  }, X = () => {
    if (!P)
      return;
    const [be, de] = kh(U, P, u.value);
    if (be !== 0 || de !== 0) {
      const V = {
        x: (L.x ?? 0) - be / l.value.zoom,
        y: (L.y ?? 0) - de / l.value.zoom
      };
      h({ x: be, y: de }) && Q(V);
    }
    Z = requestAnimationFrame(X);
  }, q = (be, de) => {
    te = !0;
    const V = p(F);
    !y.value && !g.value && V && (V.selected || E()), V && Le(R) && y.value && pl(
      V,
      g.value,
      S,
      E,
      b,
      !1,
      de
    );
    const z = ne(be.sourceEvent);
    if (L = z, C = jx(r.value, d.value, z, F), C.length) {
      const [O, H] = Hs({
        id: F,
        dragItems: C,
        findNode: p
      });
      I({ event: be.sourceEvent, node: O, nodes: H });
    }
  }, ce = (be, de) => {
    var V;
    be.sourceEvent.type === "touchmove" && be.sourceEvent.touches.length > 1 || (le = !1, a.value === 0 && q(be, de), L = ne(be.sourceEvent), P = ((V = t.value) == null ? void 0 : V.getBoundingClientRect()) || null, U = zt(be.sourceEvent, P));
  }, ke = (be, de) => {
    const V = ne(be.sourceEvent);
    if (!ie && te && c.value && (ie = !0, X()), !te) {
      const z = V.xSnapped - (L.x ?? 0), O = V.ySnapped - (L.y ?? 0);
      Math.sqrt(z * z + O * O) > a.value && q(be, de);
    }
    (L.x !== V.xSnapped || L.y !== V.ySnapped) && C.length && te && (ee = be.sourceEvent, U = zt(be.sourceEvent, P), Q(V));
  }, Ae = (be) => {
    let de = !1;
    if (!te && !k.value && !g.value) {
      const V = be.sourceEvent, z = ne(V), O = z.xSnapped - (L.x ?? 0), H = z.ySnapped - (L.y ?? 0), K = Math.sqrt(O * O + H * H);
      K !== 0 && K <= a.value && (M?.(V), de = !0);
    }
    if (C.length && !de) {
      le && ($(C, !1, !1), le = !1);
      const [V, z] = Hs({
        id: F,
        dragItems: C,
        findNode: p
      });
      T({ event: be.sourceEvent, node: V, nodes: z });
    }
    C = [], k.value = !1, ie = !1, te = !1, L = { x: void 0, y: void 0 }, cancelAnimationFrame(Z);
  };
  return Ne([() => Le(D), A], ([be, de], V, z) => {
    if (de) {
      const O = Ct(de);
      be || (x = L$().on("start", (H) => ce(H, de)).on("drag", (H) => ke(H, de)).on("end", (H) => Ae(H)).filter((H) => {
        const K = H.target, he = Le(J);
        return !H.button && (!o.value || !Kc(K, `.${o.value}`, de) && (!he || Kc(K, he, de)));
      }), O.call(x)), z(() => {
        O.on(".drag", null), x && (x.on("start", null), x.on("drag", null), x.on("end", null));
      });
    }
  }), k;
}
function dS() {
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
function fS(e, t) {
  const n = dS();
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
function Nh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = Ue();
  return (o) => {
    var r;
    const s = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Jx(o) ? o.sourceEvent : o, { x: l, y: c } = zt(a, s), u = ni({ x: l, y: c }, e.value), { x: d, y: h } = n.value ? ts(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: h,
      ...u
    };
  };
}
function Fi() {
  return !0;
}
function Ih({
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
    emits: I,
    viewport: _,
    edges: T,
    nodes: M,
    isValidConnection: A,
    nodeLookup: D
  } = Ue();
  let F = null, R = !1, J = null;
  function k(x) {
    var P;
    const L = Le(n) === "target", U = ru(x), ee = Hc(x.target), te = x.currentTarget;
    if (te && (U && x.button === 0 || !U)) {
      let le = function(_e) {
        V = zt(_e, Ae), Q = oS(
          ni(V, _.value, !1, [1, 1]),
          u.value,
          D.value,
          H
        ), z || (O(), z = !0);
        const Me = Qc(
          _e,
          {
            handle: Q,
            connectionMode: c.value,
            fromNodeId: Le(t),
            fromHandleId: Le(e),
            fromType: L ? "target" : "source",
            isValidConnection: ne,
            doc: ee,
            lib: "vue",
            flowId: a,
            nodeLookup: D.value
          },
          T.value,
          M.value,
          y,
          D.value
        );
        J = Me.handleDomNode, F = Me.connection, R = rS(!!Q, Me.isValid);
        const Pe = {
          // from stays the same
          ...Ie,
          isValid: R,
          to: Me.toHandle && R ? ti({ x: Me.toHandle.x, y: Me.toHandle.y }, _.value) : V,
          toHandle: Me.toHandle,
          toPosition: R && Me.toHandle ? Me.toHandle.position : fl[H.position],
          toNode: Me.toHandle ? D.value.get(Me.toHandle.nodeId) : null
        };
        if (R && Q && Ie?.toHandle && Pe.toHandle && Ie.toHandle.type === Pe.toHandle.type && Ie.toHandle.nodeId === Pe.toHandle.nodeId && Ie.toHandle.id === Pe.toHandle.id && Ie.to.x === Pe.to.x && Ie.to.y === Pe.to.y)
          return;
        const Ve = Q ?? Me.toHandle;
        if ($(
          Ve && R ? ti(
            {
              x: Ve.x,
              y: Ve.y
            },
            _.value
          ) : V,
          Ve,
          iS(!!Ve, R)
        ), Ie = Pe, !Q && !R && !J)
          return Us(de);
        F && F.source !== F.target && J && (Us(de), de = J, J.classList.add("connecting", "vue-flow__handle-connecting"), J.classList.toggle("valid", !!R), J.classList.toggle("vue-flow__handle-valid", !!R));
      }, Z = function(_e) {
        "touches" in _e && _e.touches.length > 0 || ((Q || J) && F && R && (r ? r(_e, F) : I.connect(F)), I.connectEnd(_e), o && s?.(_e), Us(de), cancelAnimationFrame(X), m(_e), z = !1, R = !1, F = null, J = null, ee.removeEventListener("mousemove", le), ee.removeEventListener("mouseup", Z), ee.removeEventListener("touchmove", le), ee.removeEventListener("touchend", Z));
      };
      const ie = y(Le(t));
      let ne = Le(i) || A.value || Fi;
      !ne && ie && (ne = (L ? ie.isValidSourcePos : ie.isValidTargetPos) || Fi);
      let Q, X = 0;
      const { x: q, y: ce } = zt(x), ke = $h(Le(o), te), Ae = (P = l.value) == null ? void 0 : P.getBoundingClientRect();
      if (!Ae || !ke)
        return;
      const be = Eh(Le(t), ke, Le(e), D.value, c.value);
      if (!be)
        return;
      let de, V = zt(x, Ae), z = !1;
      const O = () => {
        if (!g.value)
          return;
        const [_e, Me] = kh(V, Ae, b.value);
        E({ x: _e, y: Me }), X = requestAnimationFrame(O);
      }, H = {
        ...be,
        nodeId: Le(t),
        type: ke,
        position: be.position
      }, K = D.value.get(Le(t)), Ee = {
        inProgress: !0,
        isValid: null,
        from: fo(K, H, xe.Left, !0),
        fromHandle: H,
        fromPosition: H.position,
        fromNode: K,
        to: V,
        toHandle: null,
        toPosition: fl[H.position],
        toNode: null
      };
      S(
        {
          nodeId: Le(t),
          id: Le(e),
          type: ke,
          position: te?.getAttribute("data-handlepos") || xe.Top,
          ...V
        },
        {
          x: q - Ae.left,
          y: ce - Ae.top
        }
      ), I.connectStart({ event: x, nodeId: Le(t), handleId: Le(e), handleType: ke });
      let Ie = Ee;
      ee.addEventListener("mousemove", le), ee.addEventListener("mouseup", Z), ee.addEventListener("touchmove", le), ee.addEventListener("touchend", Z);
    }
  }
  function C(x) {
    var P, L;
    if (!d.value)
      return;
    const U = Le(n) === "target";
    if (!h.value) {
      I.clickConnectStart({ event: x, nodeId: Le(t), handleId: Le(e) }), S(
        {
          nodeId: Le(t),
          type: Le(n),
          id: Le(e),
          position: xe.Top,
          ...zt(x)
        },
        void 0,
        !0
      );
      return;
    }
    let ee = Le(i) || A.value || Fi;
    const te = y(Le(t));
    if (!ee && te && (ee = (U ? te.isValidSourcePos : te.isValidTargetPos) || Fi), te && (typeof te.connectable > "u" ? p.value : te.connectable) === !1)
      return;
    const le = Hc(x.target), Z = Qc(
      x,
      {
        handle: {
          nodeId: Le(t),
          id: Le(e),
          type: Le(n),
          position: xe.Top,
          ...zt(x)
        },
        connectionMode: c.value,
        fromNodeId: h.value.nodeId,
        fromHandleId: h.value.id ?? null,
        fromType: h.value.type,
        isValidConnection: ee,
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
    Z.isValid && Z.connection && !ie && I.connect(Z.connection), I.clickConnectEnd(x), m(x, !0);
  }
  return {
    handlePointerDown: k,
    handleClick: C
  };
}
function pS() {
  return Tt(su, "");
}
function Mh(e) {
  const t = e ?? pS() ?? "", n = Tt(Sh, G(null)), { findNode: i, edges: o, emits: r } = Ue(), s = i(t);
  return s || r.error(new st(it.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: W(() => i(s.parentNode)),
    connectedEdges: W(() => Rn([s], o.value))
  };
}
function hS() {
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
function vS(e, t) {
  const n = hS();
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
function Th() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: s, emits: a } = Ue();
  return (l, c = !1) => {
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, h = c ? 4 : 1, p = l.x * u * h, g = l.y * d * h, b = [];
    for (const y of e.value)
      if (y.draggable || s && typeof y.draggable > "u") {
        const E = { x: y.computedPosition.x + p, y: y.computedPosition.y + g }, { position: S } = iu(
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
const zi = 0.1, gS = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function mn() {
  return mi("Viewport not initialized yet."), Promise.resolve(!1);
}
const mS = {
  zoomIn: mn,
  zoomOut: mn,
  zoomTo: mn,
  fitView: mn,
  setCenter: mn,
  fitBounds: mn,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: mn,
  setTransform: mn,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function yS(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? Bo : nr).scaleBy(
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
      const { x: c, y: u } = ph({ x: -i, y: -o }, e.translateExtent), d = co.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? Bo : nr).transform(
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Bo : nr).scaleTo(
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
      for (const h of e.nodes)
        h.dimensions.width && h.dimensions.height && (o?.includeHiddenNodes || !h.hidden) && (!((r = o.nodes) != null && r.length) || (s = o.nodes) != null && s.length && o.nodes.includes(h.id)) && a.push(h);
      if (!a.length)
        return Promise.resolve(!1);
      const l = ou(a), { x: c, y: u, zoom: d } = Uc(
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
      const { x: s, y: a, zoom: l } = Uc(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? zi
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
  } : mS);
}
function js(e, t = 0, n = gS, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function wS(e, t, n) {
  const i = ip(!0);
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
        ), Qi(() => {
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
        ), Qi(() => {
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
        ), Qi(() => {
          b?.stop(), y?.stop();
        });
      });
    }, a = () => {
      i.run(() => {
        Ne(
          () => t.maxZoom,
          () => {
            t.maxZoom && tt(t.maxZoom) && n.setMaxZoom(t.maxZoom);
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
            t.minZoom && tt(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      i.run(() => {
        Ne(
          () => t.translateExtent,
          () => {
            t.translateExtent && tt(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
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
            t.nodeExtent && tt(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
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
            tt(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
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
            tt(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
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
          Pl($) && i.run(() => {
            Ne(
              S,
              (m) => {
                tt(m) && ($.value = m);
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
function bS() {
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
function kS(e, t) {
  const n = Gn();
  ww(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(o, a);
      };
      r.setEmitter(s), Ko(r.removeEmitter), r.setHasEmitListeners(() => i(o)), Ko(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const s = _S(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function _S(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Oh() {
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
      type: An.Bezier,
      style: {}
    },
    connectionMode: xn.Loose,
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
    hooks: bS(),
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
const $S = [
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
function ES(e, t, n) {
  const i = yS(e), o = (V) => {
    const z = V ?? [];
    e.hooks.updateNodeInternals.trigger(z);
  }, r = (V) => Fx(V, e.nodes, e.edges), s = (V) => Vx(V, e.nodes, e.edges), a = (V) => Rn(V, e.edges), l = ({ id: V, type: z, nodeId: O }) => {
    var H;
    const K = V ? `-${z}-${V}` : `-${z}`;
    return Array.from(((H = e.connectionLookup.get(`${O}${K}`)) == null ? void 0 : H.values()) ?? []);
  }, c = (V) => {
    if (V)
      return t.value.get(V);
  }, u = (V) => {
    if (V)
      return n.value.get(V);
  }, d = (V, z, O) => {
    var H, K;
    const he = [];
    for (const Ee of V) {
      const Ie = {
        id: Ee.id,
        type: "position",
        dragging: O,
        from: Ee.from
      };
      if (z && (Ie.position = Ee.position, Ee.parentNode)) {
        const _e = c(Ee.parentNode);
        Ie.position = {
          x: Ie.position.x - (((H = _e?.computedPosition) == null ? void 0 : H.x) ?? 0),
          y: Ie.position.y - (((K = _e?.computedPosition) == null ? void 0 : K.y) ?? 0)
        };
      }
      he.push(Ie);
    }
    he?.length && e.hooks.nodesChange.trigger(he);
  }, h = (V) => {
    if (!e.vueFlowRef)
      return;
    const z = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!z)
      return;
    const O = window.getComputedStyle(z), { m22: H } = new window.DOMMatrixReadOnly(O.transform), K = [];
    for (const he of V) {
      const Ee = he, Ie = c(Ee.id);
      if (Ie) {
        const _e = es(Ee.nodeElement);
        if (!!(_e.width && _e.height && (Ie.dimensions.width !== _e.width || Ie.dimensions.height !== _e.height || Ee.forceUpdate))) {
          const Pe = Ee.nodeElement.getBoundingClientRect();
          Ie.dimensions = _e, Ie.handleBounds.source = ed("source", Ee.nodeElement, Pe, H, Ie.id), Ie.handleBounds.target = ed("target", Ee.nodeElement, Pe, H, Ie.id), K.push({
            id: Ie.id,
            type: "dimensions",
            dimensions: _e
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && i.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), K.length && e.hooks.nodesChange.trigger(K);
  }, p = (V, z) => {
    const O = /* @__PURE__ */ new Set(), H = /* @__PURE__ */ new Set();
    for (const Ee of V)
      Vn(Ee) ? O.add(Ee.id) : Sn(Ee) && H.add(Ee.id);
    const K = bn(t.value, O, !0), he = bn(n.value, H);
    if (e.multiSelectionActive) {
      for (const Ee of O)
        K.push(yn(Ee, z));
      for (const Ee of H)
        he.push(yn(Ee, z));
    }
    K.length && e.hooks.nodesChange.trigger(K), he.length && e.hooks.edgesChange.trigger(he);
  }, g = (V) => {
    if (e.multiSelectionActive) {
      const z = V.map((O) => yn(O.id, !0));
      e.hooks.nodesChange.trigger(z);
      return;
    }
    e.hooks.nodesChange.trigger(bn(t.value, new Set(V.map((z) => z.id)), !0)), e.hooks.edgesChange.trigger(bn(n.value));
  }, b = (V) => {
    if (e.multiSelectionActive) {
      const z = V.map((O) => yn(O.id, !0));
      e.hooks.edgesChange.trigger(z);
      return;
    }
    e.hooks.edgesChange.trigger(bn(n.value, new Set(V.map((z) => z.id)))), e.hooks.nodesChange.trigger(bn(t.value, /* @__PURE__ */ new Set(), !0));
  }, y = (V) => {
    p(V, !0);
  }, E = (V) => {
    const O = (V || e.nodes).map((H) => (H.selected = !1, yn(H.id, !1)));
    e.hooks.nodesChange.trigger(O);
  }, S = (V) => {
    const O = (V || e.edges).map((H) => (H.selected = !1, yn(H.id, !1)));
    e.hooks.edgesChange.trigger(O);
  }, $ = (V) => {
    if (!V || !V.length)
      return p([], !1);
    const z = V.reduce(
      (O, H) => {
        const K = yn(H.id, !1);
        return Vn(H) ? O.nodes.push(K) : O.edges.push(K), O;
      },
      { nodes: [], edges: [] }
    );
    z.nodes.length && e.hooks.nodesChange.trigger(z.nodes), z.edges.length && e.hooks.edgesChange.trigger(z.edges);
  }, m = (V) => {
    var z;
    (z = e.d3Zoom) == null || z.scaleExtent([V, e.maxZoom]), e.minZoom = V;
  }, I = (V) => {
    var z;
    (z = e.d3Zoom) == null || z.scaleExtent([e.minZoom, V]), e.maxZoom = V;
  }, _ = (V) => {
    var z;
    (z = e.d3Zoom) == null || z.translateExtent(V), e.translateExtent = V;
  }, T = (V) => {
    e.nodeExtent = V, o();
  }, M = (V) => {
    var z;
    (z = e.d3Zoom) == null || z.clickDistance(V);
  }, A = (V) => {
    e.nodesDraggable = V, e.nodesConnectable = V, e.elementsSelectable = V;
  }, D = (V) => {
    const z = V instanceof Function ? V(e.nodes) : V;
    !e.initialized && !z.length || (e.nodes = td(z, c, e.hooks.error.trigger));
  }, F = (V) => {
    const z = V instanceof Function ? V(e.edges) : V;
    if (!e.initialized && !z.length)
      return;
    const O = Ws(
      z,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    qs(e.connectionLookup, n.value, O), e.edges = O;
  }, R = (V) => {
    const z = V instanceof Function ? V([...e.nodes, ...e.edges]) : V;
    !e.initialized && !z.length || (D(z.filter(Vn)), F(z.filter(Sn)));
  }, J = (V) => {
    let z = V instanceof Function ? V(e.nodes) : V;
    z = Array.isArray(z) ? z : [z];
    const O = td(z, c, e.hooks.error.trigger), H = [];
    for (const K of O)
      H.push(jc(K));
    H.length && e.hooks.nodesChange.trigger(H);
  }, k = (V) => {
    let z = V instanceof Function ? V(e.edges) : V;
    z = Array.isArray(z) ? z : [z];
    const O = Ws(
      z,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), H = [];
    for (const K of O)
      H.push(jc(K));
    H.length && e.hooks.edgesChange.trigger(H);
  }, C = (V, z = !0, O = !1) => {
    const H = V instanceof Function ? V(e.nodes) : V, K = Array.isArray(H) ? H : [H], he = [], Ee = [];
    function Ie(Me) {
      const Pe = a(Me);
      for (const Ve of Pe)
        (!tt(Ve.deletable) || Ve.deletable) && Ee.push(Yc(Ve.id, Ve.source, Ve.target, Ve.sourceHandle, Ve.targetHandle));
    }
    function _e(Me) {
      const Pe = [];
      for (const Ve of e.nodes)
        Ve.parentNode === Me && Pe.push(Ve);
      if (Pe.length) {
        for (const Ve of Pe)
          he.push(Gc(Ve.id));
        z && Ie(Pe);
        for (const Ve of Pe)
          _e(Ve.id);
      }
    }
    for (const Me of K) {
      const Pe = typeof Me == "string" ? c(Me) : Me;
      Pe && (tt(Pe.deletable) && !Pe.deletable || (he.push(Gc(Pe.id)), z && Ie([Pe]), O && _e(Pe.id)));
    }
    Ee.length && e.hooks.edgesChange.trigger(Ee), he.length && e.hooks.nodesChange.trigger(he);
  }, x = (V) => {
    const z = V instanceof Function ? V(e.edges) : V, O = Array.isArray(z) ? z : [z], H = [];
    for (const K of O) {
      const he = typeof K == "string" ? u(K) : K;
      he && (tt(he.deletable) && !he.deletable || H.push(
        Yc(
          typeof K == "string" ? K : K.id,
          he.source,
          he.target,
          he.sourceHandle,
          he.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(H);
  }, P = (V, z, O = !0) => {
    const H = u(V.id);
    if (!H)
      return !1;
    const K = e.edges.indexOf(H), he = lS(V, z, H, O, e.hooks.error.trigger);
    if (he) {
      const [Ee] = Ws(
        [he],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ie, _e) => _e === K ? Ee : Ie), qs(e.connectionLookup, n.value, [Ee]), Ee;
    }
    return !1;
  }, L = (V, z, O = { replace: !1 }) => {
    const H = u(V);
    if (!H)
      return;
    const K = typeof z == "function" ? z(H) : z;
    H.data = O.replace ? K : { ...H.data, ...K };
  }, U = (V) => Wc(V, e.nodes), ee = (V) => {
    const z = Wc(V, e.edges);
    return qs(e.connectionLookup, n.value, z), z;
  }, te = (V, z, O = { replace: !1 }) => {
    const H = c(V);
    if (!H)
      return;
    const K = typeof z == "function" ? z(H) : z;
    O.replace ? e.nodes.splice(e.nodes.indexOf(H), 1, K) : Object.assign(H, K);
  }, le = (V, z, O = { replace: !1 }) => {
    const H = c(V);
    if (!H)
      return;
    const K = typeof z == "function" ? z(H) : z;
    H.data = O.replace ? K : { ...H.data, ...K };
  }, Z = (V, z, O = !1) => {
    O ? e.connectionClickStartHandle = V : e.connectionStartHandle = V, e.connectionEndHandle = null, e.connectionStatus = null, z && (e.connectionPosition = z);
  }, ie = (V, z = null, O = null) => {
    e.connectionStartHandle && (e.connectionPosition = V, e.connectionEndHandle = z, e.connectionStatus = O);
  }, ne = (V, z) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, z ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Q = (V) => {
    const z = Lx(V), O = z ? null : Ao(V) ? V : c(V.id);
    return !z && !O ? [null, null, z] : [z ? V : Sr(O), O, z];
  }, X = (V, z = !0, O = e.nodes) => {
    const [H, K, he] = Q(V);
    if (!H)
      return [];
    const Ee = [];
    for (const Ie of O || e.nodes) {
      if (!he && (Ie.id === K.id || !Ie.computedPosition))
        continue;
      const _e = Sr(Ie), Me = Cr(_e, H);
      (z && Me > 0 || Me >= _e.width * _e.height || Me >= Number(H.width) * Number(H.height)) && Ee.push(Ie);
    }
    return Ee;
  }, q = (V, z, O = !0) => {
    const [H] = Q(V);
    if (!H)
      return !1;
    const K = Cr(H, z);
    return O && K > 0 || K >= Number(H.width) * Number(H.height);
  }, ce = (V) => {
    const { viewport: z, dimensions: O, d3Zoom: H, d3Selection: K, translateExtent: he } = e;
    if (!H || !K || !V.x && !V.y)
      return !1;
    const Ee = co.translate(z.x + V.x, z.y + V.y).scale(z.zoom), Ie = [
      [0, 0],
      [O.width, O.height]
    ], _e = H.constrain()(Ee, Ie, he), Me = e.viewport.x !== _e.x || e.viewport.y !== _e.y || e.viewport.zoom !== _e.k;
    return H.transform(K, _e), Me;
  }, ke = (V) => {
    const z = V instanceof Function ? V(e) : V, O = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    tt(z.defaultEdgeOptions) && (e.defaultEdgeOptions = z.defaultEdgeOptions);
    const H = z.modelValue || z.nodes || z.edges ? [] : void 0;
    H && (z.modelValue && H.push(...z.modelValue), z.nodes && H.push(...z.nodes), z.edges && H.push(...z.edges), R(H));
    const K = () => {
      tt(z.maxZoom) && I(z.maxZoom), tt(z.minZoom) && m(z.minZoom), tt(z.translateExtent) && _(z.translateExtent);
    };
    for (const he of Object.keys(z)) {
      const Ee = he, Ie = z[Ee];
      ![...$S, ...O].includes(Ee) && tt(Ie) && (e[Ee] = Ie);
    }
    tl(() => e.d3Zoom).not.toBeNull().then(K), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: h,
    setElements: R,
    setNodes: D,
    setEdges: F,
    addNodes: J,
    addEdges: k,
    removeNodes: C,
    removeEdges: x,
    findNode: c,
    findEdge: u,
    updateEdge: P,
    updateEdgeData: L,
    updateNode: te,
    updateNodeData: le,
    applyEdgeChanges: ee,
    applyNodeChanges: U,
    addSelectedElements: y,
    addSelectedNodes: g,
    addSelectedEdges: b,
    setMinZoom: m,
    setMaxZoom: I,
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
    setState: ke,
    getIntersectingNodes: X,
    getIncomers: r,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: q,
    panBy: ce,
    fitView: (V) => i.value.fitView(V),
    zoomIn: (V) => i.value.zoomIn(V),
    zoomOut: (V) => i.value.zoomOut(V),
    zoomTo: (V, z) => i.value.zoomTo(V, z),
    setViewport: (V, z) => i.value.setViewport(V, z),
    setTransform: (V, z) => i.value.setTransform(V, z),
    getViewport: () => i.value.getViewport(),
    getTransform: () => i.value.getTransform(),
    setCenter: (V, z, O) => i.value.setCenter(V, z, O),
    fitBounds: (V, z) => i.value.fitBounds(V, z),
    project: (V) => i.value.project(V),
    screenToFlowCoordinate: (V) => i.value.screenToFlowCoordinate(V),
    flowToScreenCoordinate: (V) => i.value.flowToScreenCoordinate(V),
    toObject: () => {
      const V = [], z = [];
      for (const O of e.nodes) {
        const {
          computedPosition: H,
          handleBounds: K,
          selected: he,
          dimensions: Ee,
          isParent: Ie,
          resizing: _e,
          dragging: Me,
          events: Pe,
          ...Ve
        } = O;
        V.push(Ve);
      }
      for (const O of e.edges) {
        const { selected: H, sourceNode: K, targetNode: he, events: Ee, ...Ie } = O;
        z.push(Ie);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: V,
          edges: z,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (V) => new Promise((z) => {
      const { nodes: O, edges: H, position: K, zoom: he, viewport: Ee } = V;
      O && D(O), H && F(H);
      const [Ie, _e] = Ee?.x && Ee?.y ? [Ee.x, Ee.y] : K ?? [null, null];
      if (Ie && _e) {
        const Me = Ee?.zoom || he || e.viewport.zoom;
        return tl(() => i.value.viewportInitialized).toBe(!0).then(() => {
          i.value.setViewport({
            x: Ie,
            y: _e,
            zoom: Me
          }).then(() => {
            z(!0);
          });
        });
      } else
        z(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: i,
    $reset: () => {
      const V = Oh();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const z = co.translate(V.defaultViewport.x ?? 0, V.defaultViewport.y ?? 0).scale(cn(V.defaultViewport.zoom ?? 1, V.minZoom, V.maxZoom)), O = e.viewportRef.getBoundingClientRect(), H = [
          [0, 0],
          [O.width, O.height]
        ], K = e.d3Zoom.constrain()(z, H, V.translateExtent);
        e.d3Zoom.transform(e.d3Selection, K);
      }
      ke(V);
    },
    $destroy: () => {
    }
  };
}
const xS = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], SS = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Fn = /* @__PURE__ */ Ce({
  ...SS,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => xe.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = gw(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = De(() => n.type ?? "source"), o = De(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: h
    } = Ue(), { id: p, node: g, nodeEl: b, connectedEdges: y } = Mh(), E = G(), S = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), $ = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), m = De(
      () => {
        var F, R, J, k, C, x;
        return ((F = s.value) == null ? void 0 : F.nodeId) === p && ((R = s.value) == null ? void 0 : R.id) === e.id && ((J = s.value) == null ? void 0 : J.type) === i.value || ((k = l.value) == null ? void 0 : k.nodeId) === p && ((C = l.value) == null ? void 0 : C.id) === e.id && ((x = l.value) == null ? void 0 : x.type) === i.value;
      }
    ), I = De(
      () => {
        var F, R, J;
        return ((F = a.value) == null ? void 0 : F.nodeId) === p && ((R = a.value) == null ? void 0 : R.id) === e.id && ((J = a.value) == null ? void 0 : J.type) === i.value;
      }
    ), { handlePointerDown: _, handleClick: T } = Ih({
      nodeId: p,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), M = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !y.value.some((F) => {
      const R = F[`${i.value}Handle`];
      return F[i.value] !== p ? !1 : R ? R === e.id : !0;
    }) : typeof e.connectable == "number" ? y.value.filter((F) => {
      const R = F[`${i.value}Handle`];
      return F[i.value] !== p ? !1 : R ? R === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(g, y.value) : tt(e.connectable) ? e.connectable : u.value);
    je(() => {
      var F;
      if (!g.dimensions.width || !g.dimensions.height)
        return;
      const R = (F = g.handleBounds[i.value]) == null ? void 0 : F.find((U) => U.id === e.id);
      if (!c.value || R)
        return;
      const J = c.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !E.value || !J || !e.id)
        return;
      const k = b.value.getBoundingClientRect(), C = E.value.getBoundingClientRect(), x = window.getComputedStyle(J), { m22: P } = new window.DOMMatrixReadOnly(x.transform), L = {
        id: e.id,
        position: e.position,
        x: (C.left - k.left) / P,
        y: (C.top - k.top) / P,
        type: i.value,
        nodeId: p,
        ...es(E.value)
      };
      g.handleBounds[i.value] = [...g.handleBounds[i.value] ?? [], L];
    });
    function A(F) {
      const R = ru(F);
      M.value && S.value && (R && F.button === 0 || !R) && _(F);
    }
    function D(F) {
      !p || !a.value && !S.value || M.value && T(F);
    }
    return t({
      handleClick: T,
      handlePointerDown: _,
      onClick: D,
      onPointerDown: A
    }), (F, R) => (w(), N("div", {
      ref_key: "handle",
      ref: E,
      "data-id": `${f(r)}-${f(p)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(p),
      "data-handlepos": F.position,
      class: $e(["vue-flow__handle", [
        `vue-flow__handle-${F.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(h),
        i.value,
        {
          connectable: M.value,
          connecting: I.value,
          connectablestart: S.value,
          connectableend: $.value,
          connectionindicator: M.value && (S.value && !m.value || $.value && m.value)
        }
      ]]),
      onMousedown: A,
      onTouchstartPassive: A,
      onClick: D
    }, [
      Ye(F.$slots, "default", { id: F.id })
    ], 42, xS));
  }
}), os = function({
  sourcePosition: e = xe.Bottom,
  targetPosition: t = xe.Top,
  label: n,
  connectable: i = !0,
  isValidTargetPos: o,
  isValidSourcePos: r,
  data: s
}) {
  const a = s.label ?? n;
  return [
    qe(Fn, { type: "target", position: t, connectable: i, isValidConnection: o }),
    typeof a != "string" && a ? qe(a) : qe(fe, [a]),
    qe(Fn, { type: "source", position: e, connectable: i, isValidConnection: r })
  ];
};
os.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
os.inheritAttrs = !1;
os.compatConfig = { MODE: 3 };
const CS = os, is = function({
  targetPosition: e = xe.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    qe(Fn, { type: "target", position: e, connectable: n, isValidConnection: i }),
    typeof r != "string" && r ? qe(r) : qe(fe, [r])
  ];
};
is.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
is.inheritAttrs = !1;
is.compatConfig = { MODE: 3 };
const NS = is, rs = function({
  sourcePosition: e = xe.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    typeof r != "string" && r ? qe(r) : qe(fe, [r]),
    qe(Fn, { type: "source", position: e, connectable: n, isValidConnection: i })
  ];
};
rs.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
rs.inheritAttrs = !1;
rs.compatConfig = { MODE: 3 };
const IS = rs, MS = ["transform"], TS = ["width", "height", "x", "y", "rx", "ry"], OS = ["y"], AS = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, RS = /* @__PURE__ */ Ce({
  ...AS,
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
      }, null, 12, TS)) : Y("", !0),
      v("text", Ho(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Ye(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (w(), ue(_n(r.label), { key: 0 })) : (w(), N(fe, { key: 1 }, [
            ye(j(r.label), 1)
          ], 64))
        ])
      ], 16, OS)
    ], 8, MS));
  }
}), DS = ["id", "d", "marker-end", "marker-start"], PS = ["d", "stroke-width"], LS = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, yi = /* @__PURE__ */ Ce({
  ...LS,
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
    }), (s, a) => (w(), N(fe, null, [
      v("path", Ho(f(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, DS),
      s.interactionWidth ? (w(), N("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, PS)) : Y("", !0),
      s.label && s.labelX && s.labelY ? (w(), ue(RS, {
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
function Ah({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, s = Math.abs(i - t) / 2, a = i < t ? i + s : i - s;
  return [r, a, o, s];
}
function Rh({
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
function rd({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
  let s, a;
  switch (e) {
    case xe.Left:
      s = t - Hi(t - i, r), a = n;
      break;
    case xe.Right:
      s = t + Hi(i - t, r), a = n;
      break;
    case xe.Top:
      s = t, a = n - Hi(n - o, r);
      break;
    case xe.Bottom:
      s = t, a = n + Hi(o - n, r);
      break;
  }
  return [s, a];
}
function ss(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = xe.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = xe.Top,
    curvature: a = 0.25
  } = e, [l, c] = rd({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: a
  }), [u, d] = rd({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [h, p, g, b] = Rh({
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
function sd({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
  let r, s;
  switch (e) {
    case xe.Left:
    case xe.Right:
      r = 0.5 * (t + i), s = n;
      break;
    case xe.Top:
    case xe.Bottom:
      r = t, s = 0.5 * (n + o);
      break;
  }
  return [r, s];
}
function Dh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = xe.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = xe.Top
  } = e, [a, l] = sd({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [c, u] = sd({
    pos: s,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, h, p, g] = Rh({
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
const ad = {
  [xe.Left]: { x: -1, y: 0 },
  [xe.Right]: { x: 1, y: 0 },
  [xe.Top]: { x: 0, y: -1 },
  [xe.Bottom]: { x: 0, y: 1 }
};
function BS({
  source: e,
  sourcePosition: t = xe.Bottom,
  target: n
}) {
  return t === xe.Left || t === xe.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function ld(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function VS({
  source: e,
  sourcePosition: t = xe.Bottom,
  target: n,
  targetPosition: i = xe.Top,
  center: o,
  offset: r
}) {
  const s = ad[t], a = ad[i], l = { x: e.x + s.x * r, y: e.y + s.y * r }, c = { x: n.x + a.x * r, y: n.y + a.y * r }, u = BS({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", h = u[d];
  let p, g, b;
  const y = { x: 0, y: 0 }, E = { x: 0, y: 0 }, [S, $, m, I] = Ah({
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
      const J = d === "x" ? "y" : "x", k = s[d] === a[J], C = l[J] > c[J], x = l[J] < c[J];
      (s[d] === 1 && (!k && C || k && x) || s[d] !== 1 && (!k && x || k && C)) && (p = d === "x" ? T : M);
    }
    const A = { x: l.x + y.x, y: l.y + y.y }, D = { x: c.x + E.x, y: c.y + E.y }, F = Math.max(Math.abs(A.x - p[0].x), Math.abs(D.x - p[0].x)), R = Math.max(Math.abs(A.y - p[0].y), Math.abs(D.y - p[0].y));
    F >= R ? (g = (A.x + D.x) / 2, b = p[0].y) : (g = p[0].x, b = (A.y + D.y) / 2);
  }
  return [[
    e,
    { x: l.x + y.x, y: l.y + y.y },
    ...p,
    { x: c.x + E.x, y: c.y + E.y },
    n
  ], g, b, m, I];
}
function FS(e, t, n, i) {
  const o = Math.min(ld(e, t) / 2, ld(t, n) / 2, i), { x: r, y: s } = t;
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
    sourcePosition: i = xe.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: s = xe.Top,
    borderRadius: a = 5,
    centerX: l,
    centerY: c,
    offset: u = 20
  } = e, [d, h, p, g, b] = VS({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: s,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((E, S, $) => {
    let m;
    return $ > 0 && $ < d.length - 1 ? m = FS(d[$ - 1], S, d[$ + 1], a) : m = `${$ === 0 ? "M" : "L"}${S.x} ${S.y}`, E += m, E;
  }, ""), h, p, g, b];
}
function zS(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, s, a, l] = Ah({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, s, a, l];
}
const HS = Ce({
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
      const [n, i, o] = zS(e);
      return qe(yi, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), US = HS, qS = Ce({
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
        sourcePosition: e.sourcePosition ?? xe.Bottom,
        targetPosition: e.targetPosition ?? xe.Top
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
}), Ph = qS, WS = Ce({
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
    return () => qe(Ph, { ...e, ...t, borderRadius: 0 });
  }
}), jS = WS, GS = Ce({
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
        sourcePosition: e.sourcePosition ?? xe.Bottom,
        targetPosition: e.targetPosition ?? xe.Top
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
}), YS = GS, XS = Ce({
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
      const [n, i, o] = Dh({
        ...e,
        sourcePosition: e.sourcePosition ?? xe.Bottom,
        targetPosition: e.targetPosition ?? xe.Top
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
}), KS = XS, ZS = {
  input: IS,
  default: CS,
  output: NS
}, JS = {
  default: YS,
  straight: US,
  step: jS,
  smoothstep: Ph,
  simplebezier: KS
};
function QS(e, t, n) {
  const i = W(() => (b) => t.value.get(b)), o = W(() => (b) => n.value.get(b)), r = W(() => {
    const b = {
      ...JS,
      ...e.edgeTypes
    }, y = Object.keys(b);
    for (const E of e.edges)
      E.type && !y.includes(E.type) && (b[E.type] = E.type);
    return b;
  }), s = W(() => {
    const b = {
      ...ZS,
      ...e.nodeTypes
    }, y = Object.keys(b);
    for (const E of e.nodes)
      E.type && !y.includes(E.type) && (b[E.type] = E.type);
    return b;
  }), a = W(() => e.onlyRenderVisibleElements ? wh(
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
        Kx({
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
class Dn {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = Gn()) == null ? void 0 : t.appContext.app, i = n?.config.globalProperties.$vueFlowStorage ?? Dn.instance;
    return Dn.instance = i ?? new Dn(), n && (n.config.globalProperties.$vueFlowStorage = Dn.instance), Dn.instance;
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
    const i = Oh(), o = Dl(i), r = {};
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
    }), c = QS(o, a, l), u = ES(o, a, l);
    u.setState({ ...o, ...n });
    const d = {
      ...r,
      ...c,
      ...u,
      ...jk(o),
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
  const t = Dn.getInstance(), n = op(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Tt(id, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), c = t.create(l, o);
    a = c, (n ?? ip(!0)).run(() => {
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
  if (n && (ln(id, a), n.vueFlowId = a.id), i) {
    const l = Gn();
    l?.type.name !== "VueFlow" && a.emits.error(new st(it.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function eC(e) {
  const { emits: t, dimensions: n } = Ue();
  let i;
  je(() => {
    const o = () => {
      var r, s;
      if (!e.value || !(((s = (r = e.value).checkVisibility) == null ? void 0 : s.call(r)) ?? !0))
        return;
      const a = es(e.value);
      (a.width === 0 || a.height === 0) && t.error(new st(it.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (i = new ResizeObserver(() => o()), i.observe(e.value)), et(() => {
      window.removeEventListener("resize", o), i && e.value && i.unobserve(e.value);
    });
  });
}
const tC = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, nC = /* @__PURE__ */ Ce({
  ...tC,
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
}), oC = ["tabIndex"], iC = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, rC = /* @__PURE__ */ Ce({
  ...iC,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: s } = Ue(), a = Th(), l = G(null), c = Ch({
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
    const u = W(() => ou(i.value)), d = W(() => ({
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
    return (g, b) => !f(s) && u.value.width && u.value.height ? (w(), N("div", {
      key: 0,
      class: $e(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: Ge({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      v("div", {
        ref_key: "el",
        ref: l,
        class: $e([{ dragging: f(c) }, "vue-flow__nodesselection-rect"]),
        style: Ge(d.value),
        tabIndex: f(r) ? void 0 : -1,
        onContextmenu: h,
        onKeydown: p
      }, null, 46, oC)
    ], 6)) : Y("", !0);
  }
});
function sC(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const aC = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, lC = /* @__PURE__ */ Ce({
  ...aC,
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
      defaultEdgeOptions: I,
      connectionStartHandle: _,
      panOnDrag: T
    } = Ue(), M = ht(null), A = ht(/* @__PURE__ */ new Set()), D = ht(/* @__PURE__ */ new Set()), F = ht(null), R = De(() => l.value && (e.isSelecting || r.value)), J = De(() => _.value !== null);
    let k = !1, C = !1;
    const x = Fo(b, { actInsideInputWithModifier: !1 }), P = Fo(y);
    Ne(x, (ne) => {
      ne && (h(d.value), p(u.value), c.value = !1);
    }), Ne(P, (ne) => {
      E.value = ne;
    });
    function L(ne, Q) {
      return (X) => {
        X.target === Q && ne?.(X);
      };
    }
    function U(ne) {
      if (k || J.value) {
        k = !1;
        return;
      }
      o.paneClick(ne), s(), c.value = !1;
    }
    function ee(ne) {
      var Q;
      if (Array.isArray(T.value) && ((Q = T.value) != null && Q.includes(2))) {
        ne.preventDefault();
        return;
      }
      o.paneContextMenu(ne);
    }
    function te(ne) {
      o.paneScroll(ne);
    }
    function le(ne) {
      var Q, X, q;
      if (F.value = ((Q = t.value) == null ? void 0 : Q.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ne.button !== 0 || ne.target !== M.value || !F.value)
        return;
      (q = (X = ne.target) == null ? void 0 : X.setPointerCapture) == null || q.call(X, ne.pointerId);
      const { x: ce, y: ke } = sC(ne, F.value);
      C = !0, k = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: ce,
        startY: ke,
        x: ce,
        y: ke
      }, o.selectionStart(ne);
    }
    function Z(ne) {
      var Q;
      if (!F.value || !a.value)
        return;
      k = !0;
      const { x: X, y: q } = zt(ne, F.value), { startX: ce = 0, startY: ke = 0 } = a.value, Ae = {
        startX: ce,
        startY: ke,
        x: X < ce ? X : ce,
        y: q < ke ? q : ke,
        width: Math.abs(X - ce),
        height: Math.abs(q - ke)
      }, be = A.value, de = D.value;
      A.value = new Set(
        wh(n.value, Ae, i.value, g.value === nu.Partial, !0).map(
          (z) => z.id
        )
      ), D.value = /* @__PURE__ */ new Set();
      const V = ((Q = I.value) == null ? void 0 : Q.selectable) ?? !0;
      for (const z of A.value) {
        const O = m.value.get(z);
        if (O)
          for (const { edgeId: H } of O.values()) {
            const K = S.value.get(H);
            K && (K.selectable ?? V) && D.value.add(H);
          }
      }
      if (!od(be, A.value)) {
        const z = bn($.value, A.value, !0);
        o.nodesChange(z);
      }
      if (!od(de, D.value)) {
        const z = bn(S.value, D.value);
        o.edgesChange(z);
      }
      a.value = Ae, r.value = !0, c.value = !1;
    }
    function ie(ne) {
      var Q;
      ne.button !== 0 || !C || ((Q = ne.target) == null || Q.releasePointerCapture(ne.pointerId), !r.value && a.value && ne.target === M.value && U(ne), r.value = !1, a.value = null, c.value = A.value.size > 0, o.selectionEnd(ne), e.selectionKeyPressed && (k = !1), C = !1);
    }
    return (ne, Q) => (w(), N("div", {
      ref_key: "container",
      ref: M,
      class: $e(["vue-flow__pane vue-flow__container", { selection: ne.isSelecting }]),
      onClick: Q[0] || (Q[0] = (X) => R.value ? void 0 : L(U, M.value)(X)),
      onContextmenu: Q[1] || (Q[1] = (X) => L(ee, M.value)(X)),
      onWheelPassive: Q[2] || (Q[2] = (X) => L(te, M.value)(X)),
      onPointerenter: Q[3] || (Q[3] = (X) => R.value ? void 0 : f(o).paneMouseEnter(X)),
      onPointerdown: Q[4] || (Q[4] = (X) => R.value ? le(X) : f(o).paneMouseMove(X)),
      onPointermove: Q[5] || (Q[5] = (X) => R.value ? Z(X) : f(o).paneMouseMove(X)),
      onPointerup: Q[6] || (Q[6] = (X) => R.value ? ie(X) : void 0),
      onPointerleave: Q[7] || (Q[7] = (X) => f(o).paneMouseLeave(X))
    }, [
      Ye(ne.$slots, "default"),
      f(r) && f(a) ? (w(), ue(nC, {
        key: 0,
        "user-selection-rect": f(a)
      }, null, 8, ["user-selection-rect"])) : Y("", !0),
      f(c) && f(d).length ? (w(), ue(rC, { key: 1 })) : Y("", !0)
    ], 34));
  }
}), uC = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, cC = /* @__PURE__ */ Ce({
  ...uC,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = Ue(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (w(), N("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      Ye(s.$slots, "default")
    ], 4));
  }
}), dC = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, fC = /* @__PURE__ */ Ce({
  ...dC,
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
      paneDragging: I,
      d3Zoom: _,
      d3Selection: T,
      d3ZoomHandler: M,
      viewport: A,
      viewportRef: D,
      paneClickDistance: F
    } = Ue();
    eC(D);
    const R = ht(!1), J = ht(!1);
    let k = null, C = !1, x = 0, P = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const L = Fo(a), U = Fo(s), ee = Fo(r), te = De(
      () => (!U.value || U.value && s.value === !0) && (L.value || d.value)
    ), le = De(() => L.value || l.value), Z = De(() => s.value === !0 && te.value !== !0), ie = De(
      () => U.value && s.value !== !0 || m.value || Z.value
    ), ne = De(() => $.value !== null);
    je(() => {
      if (!D.value) {
        mi("Viewport element is missing");
        return;
      }
      const ke = D.value, Ae = ke.getBoundingClientRect(), be = Mx().clickDistance(F.value).scaleExtent([t.value, n.value]).translateExtent(o.value), de = Ct(ke).call(be), V = de.on("wheel.zoom"), z = co.translate(i.value.x ?? 0, i.value.y ?? 0).scale(cn(i.value.zoom ?? 1, t.value, n.value)), O = [
        [0, 0],
        [Ae.width, Ae.height]
      ], H = be.constrain()(z, O, o.value);
      be.transform(de, H), be.wheelDelta(dl), _.value = be, T.value = de, M.value = V, A.value = { x: H.x, y: H.y, zoom: H.k }, be.on("start", (K) => {
        var he;
        if (!K.sourceEvent)
          return null;
        x = K.sourceEvent.button, R.value = !0;
        const Ee = q(K.transform);
        ((he = K.sourceEvent) == null ? void 0 : he.type) === "mousedown" && (I.value = !0), P = Ee, S.viewportChangeStart(Ee), S.moveStart({ event: K, flowTransform: Ee });
      }), be.on("end", (K) => {
        if (!K.sourceEvent)
          return null;
        if (R.value = !1, I.value = !1, Q(te.value, x ?? 0) && !C && S.paneContextMenu(K.sourceEvent), C = !1, X(P, K.transform)) {
          const he = q(K.transform);
          P = he, S.viewportChangeEnd(he), S.moveEnd({ event: K, flowTransform: he });
        }
      }), be.filter((K) => {
        var he;
        const Ee = ee.value || g.value, Ie = p.value && K.ctrlKey, _e = K.button, Me = K.type === "wheel";
        if (_e === 1 && K.type === "mousedown" && (ce(K, "vue-flow__node") || ce(K, "vue-flow__edge")))
          return !0;
        if (!te.value && !Ee && !le.value && !h.value && !p.value || m.value || ne.value && !Me || !h.value && K.type === "dblclick" || ce(K, y.value) && Me || ce(K, E.value) && (!Me || le.value && Me && !ee.value) || !p.value && K.ctrlKey && Me || !Ee && !le.value && !Ie && Me)
          return !1;
        if (!p && K.type === "touchstart" && ((he = K.touches) == null ? void 0 : he.length) > 1)
          return K.preventDefault(), !1;
        if (!te.value && (K.type === "mousedown" || K.type === "touchstart") || Z.value && Array.isArray(d.value) && d.value.includes(0) && _e === 0 || Array.isArray(d.value) && !d.value.includes(_e) && (K.type === "mousedown" || K.type === "touchstart"))
          return !1;
        const Pe = Array.isArray(d.value) && d.value.includes(_e) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !_e || _e <= 1;
        return (!K.ctrlKey || L.value || Me) && Pe;
      }), Ne(
        [m, te],
        () => {
          m.value && !R.value ? be.on("zoom", null) : m.value || be.on("zoom", (K) => {
            A.value = { x: K.transform.x, y: K.transform.y, zoom: K.transform.k };
            const he = q(K.transform);
            C = Q(te.value, x ?? 0), S.viewportChange(he), S.move({ event: K, flowTransform: he });
          });
        },
        { immediate: !0 }
      ), Ne(
        [m, le, c, ee, p, b, y],
        () => {
          le.value && !ee.value && !m.value ? de.on(
            "wheel.zoom",
            (K) => {
              if (ce(K, y.value))
                return !1;
              const he = ee.value || g.value, Ee = p.value && K.ctrlKey;
              if (!(!b.value || le.value || he || Ee))
                return !1;
              K.preventDefault(), K.stopImmediatePropagation();
              const _e = de.property("__zoom").k || 1, Me = ii();
              if (!L.value && K.ctrlKey && p.value && Me) {
                const mo = Lt(K), Yn = dl(K), Cn = _e * 2 ** Yn;
                be.scaleTo(de, Cn, mo, K);
                return;
              }
              const Pe = K.deltaMode === 1 ? 20 : 1;
              let Ve = c.value === Vo.Vertical ? 0 : K.deltaX * Pe, lt = c.value === Vo.Horizontal ? 0 : K.deltaY * Pe;
              !Me && K.shiftKey && c.value !== Vo.Vertical && !Ve && lt && (Ve = lt, lt = 0), be.translateBy(
                de,
                -(Ve / _e) * u.value,
                -(lt / _e) * u.value
              );
              const ft = q(de.property("__zoom"));
              k && clearTimeout(k), J.value ? (S.move({ event: K, flowTransform: ft }), S.viewportChange(ft), k = setTimeout(() => {
                S.moveEnd({ event: K, flowTransform: ft }), S.viewportChangeEnd(ft), J.value = !1;
              }, 150)) : (J.value = !0, S.moveStart({ event: K, flowTransform: ft }), S.viewportChangeStart(ft));
            },
            { passive: !1 }
          ) : typeof V < "u" && de.on(
            "wheel.zoom",
            function(K, he) {
              const Ee = !b.value && K.type === "wheel" && !K.ctrlKey, Ie = ee.value || g.value, _e = p.value && K.ctrlKey;
              if (!Ie && !l.value && !_e && K.type === "wheel" || Ee || ce(K, y.value))
                return null;
              K.preventDefault(), V.call(this, K, he);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function Q(ke, Ae) {
      return Ae === 2 && Array.isArray(ke) && ke.includes(2);
    }
    function X(ke, Ae) {
      return ke.x !== Ae.x && !Number.isNaN(Ae.x) || ke.y !== Ae.y && !Number.isNaN(Ae.y) || ke.zoom !== Ae.k && !Number.isNaN(Ae.k);
    }
    function q(ke) {
      return {
        x: ke.x,
        y: ke.y,
        zoom: ke.k
      };
    }
    function ce(ke, Ae) {
      return ke.target.closest(`.${Ae}`);
    }
    return (ke, Ae) => (w(), N("div", {
      ref_key: "viewportRef",
      ref: D,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      B(lC, {
        "is-selecting": ie.value,
        "selection-key-pressed": f(U),
        class: $e({
          connecting: ne.value,
          dragging: f(I),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: ae(() => [
          B(cC, null, {
            default: ae(() => [
              Ye(ke.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), pC = ["id"], hC = ["id"], vC = ["id"], gC = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, mC = /* @__PURE__ */ Ce({
  ...gC,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = Ue();
    return (o, r) => (w(), N(fe, null, [
      v("div", {
        id: `${f(ch)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + j(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, pC),
      v("div", {
        id: `${f(dh)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, hC),
      f(n) ? Y("", !0) : (w(), N("div", {
        key: 0,
        id: `${f(Px)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, j(f(i)), 9, vC))
    ], 64));
  }
});
function yC() {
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
function wC(e, t, n) {
  return n === xe.Left ? e - t : n === xe.Right ? e + t : e;
}
function bC(e, t, n) {
  return n === xe.Top ? e - t : n === xe.Bottom ? e + t : e;
}
const au = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: i = xe.Top,
  type: o
}) {
  return qe("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: wC(t, e, i),
    cy: bC(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
au.props = ["radius", "centerX", "centerY", "position", "type"];
au.compatConfig = { MODE: 3 };
const ud = au, kC = Ce({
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
    } = Ue(), $ = W(() => u(e.id)), { emit: m, on: I } = fS($.value, r), _ = Tt(ns), T = Gn(), M = G(!1), A = G(!1), D = G(""), F = G(null), R = G("source"), J = G(null), k = De(
      () => typeof $.value.selectable > "u" ? b.value : $.value.selectable
    ), C = De(() => typeof $.value.updatable > "u" ? y.value : $.value.updatable), x = De(() => typeof $.value.focusable > "u" ? E.value : $.value.focusable);
    ln(uS, e.id), ln(cS, J);
    const P = W(() => $.value.class instanceof Function ? $.value.class($.value) : $.value.class), L = W(() => $.value.style instanceof Function ? $.value.style($.value) : $.value.style), U = W(() => {
      const z = $.value.type || "default", O = _?.[`edge-${z}`];
      if (O)
        return O;
      let H = $.value.template ?? l.value[z];
      if (typeof H == "string" && T) {
        const K = Object.keys(T.appContext.components);
        K && K.includes(z) && (H = sp(z, !1));
      }
      return H && typeof H != "string" ? H : (r.error(new st(it.EDGE_TYPE_MISSING, H)), !1);
    }), { handlePointerDown: ee } = Ih({
      nodeId: D,
      handleId: F,
      type: R,
      isValidConnection: h,
      edgeUpdaterType: R,
      onEdgeUpdate: Z,
      onEdgeUpdateEnd: ie
    });
    return () => {
      const z = d($.value.source), O = d($.value.target), H = "pathOptions" in $.value ? $.value.pathOptions : {};
      if (!z && !O)
        return r.error(new st(it.EDGE_SOURCE_TARGET_MISSING, $.value.id, $.value.source, $.value.target)), null;
      if (!z)
        return r.error(new st(it.EDGE_SOURCE_MISSING, $.value.id, $.value.source)), null;
      if (!O)
        return r.error(new st(it.EDGE_TARGET_MISSING, $.value.id, $.value.target)), null;
      if (!$.value || $.value.hidden || z.hidden || O.hidden)
        return null;
      let K;
      i.value === xn.Strict ? K = z.handleBounds.source : K = [...z.handleBounds.source || [], ...z.handleBounds.target || []];
      const he = Zc(K, $.value.sourceHandle);
      let Ee;
      i.value === xn.Strict ? Ee = O.handleBounds.target : Ee = [...O.handleBounds.target || [], ...O.handleBounds.source || []];
      const Ie = Zc(Ee, $.value.targetHandle), _e = he?.position || xe.Bottom, Me = Ie?.position || xe.Top, { x: Pe, y: Ve } = fo(z, he, _e), { x: lt, y: ft } = fo(O, Ie, Me);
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
          "aria-describedby": x.value ? `${dh}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: x.value ? "group" : "img",
          ...$.value.domAttributes,
          onClick: Q,
          onContextmenu: X,
          onDblclick: q,
          onMouseenter: ce,
          onMousemove: ke,
          onMouseleave: Ae,
          onKeyDown: x.value ? V : void 0
        },
        [
          A.value ? null : qe(U.value === !1 ? l.value.default : U.value, {
            id: e.id,
            sourceNode: z,
            targetNode: O,
            source: $.value.source,
            target: $.value.target,
            type: $.value.type,
            updatable: C.value,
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
            style: L.value,
            markerStart: `url('#${oi($.value.markerStart, t)}')`,
            markerEnd: `url('#${oi($.value.markerEnd, t)}')`,
            sourcePosition: _e,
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
            C.value === "source" || C.value === !0 ? [
              qe(
                "g",
                {
                  onMousedown: be,
                  onMouseenter: te,
                  onMouseout: le
                },
                qe(ud, {
                  position: _e,
                  centerX: Pe,
                  centerY: Ve,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            C.value === "target" || C.value === !0 ? [
              qe(
                "g",
                {
                  onMousedown: de,
                  onMouseenter: te,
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
    function te() {
      M.value = !0;
    }
    function le() {
      M.value = !1;
    }
    function Z(z, O) {
      m.update({ event: z, edge: $.value, connection: O });
    }
    function ie(z) {
      m.updateEnd({ event: z, edge: $.value }), A.value = !1;
    }
    function ne(z, O) {
      z.button === 0 && (A.value = !0, D.value = O ? $.value.target : $.value.source, F.value = (O ? $.value.targetHandle : $.value.sourceHandle) ?? null, R.value = O ? "target" : "source", m.updateStart({ event: z, edge: $.value }), ee(z));
    }
    function Q(z) {
      var O;
      const H = { event: z, edge: $.value };
      k.value && (s.value = !1, $.value.selected && p.value ? (c([$.value]), (O = J.value) == null || O.blur()) : n([$.value])), m.click(H);
    }
    function X(z) {
      m.contextMenu({ event: z, edge: $.value });
    }
    function q(z) {
      m.doubleClick({ event: z, edge: $.value });
    }
    function ce(z) {
      m.mouseEnter({ event: z, edge: $.value });
    }
    function ke(z) {
      m.mouseMove({ event: z, edge: $.value });
    }
    function Ae(z) {
      m.mouseLeave({ event: z, edge: $.value });
    }
    function be(z) {
      ne(z, !0);
    }
    function de(z) {
      ne(z, !1);
    }
    function V(z) {
      var O;
      !g.value && fh.includes(z.key) && k.value && (z.key === "Escape" ? ((O = J.value) == null || O.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), _C = kC, $C = Ce({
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
    } = Ue(), h = (e = Tt(ns)) == null ? void 0 : e["connection-line"], p = W(() => {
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
      const I = i.value.id, _ = i.value.type, T = p.value.handleBounds;
      let M = T?.[_] ?? [];
      if (n.value === xn.Loose) {
        const L = T?.[_ === "source" ? "target" : "source"] ?? [];
        M = [...M, ...L];
      }
      if (!M)
        return null;
      const A = (I ? M.find((L) => L.id === I) : M[0]) ?? null, D = A?.position ?? xe.Top, { x: F, y: R } = fo(p.value, A, D);
      let J = null;
      g.value && (n.value === xn.Strict ? J = ((S = g.value.handleBounds[_ === "source" ? "target" : "source"]) == null ? void 0 : S.find(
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
      const k = ((m = o.value) == null ? void 0 : m.position) ?? (D ? fl[D] : null);
      if (!D || !k)
        return null;
      const C = s.value ?? l.value.type ?? An.Bezier;
      let x = "";
      const P = {
        sourceX: F,
        sourceY: R,
        sourcePosition: D,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: k
      };
      return C === An.Bezier ? [x] = ss(P) : C === An.Step ? [x] = hl({
        ...P,
        borderRadius: 0
      }) : C === An.SmoothStep ? [x] = hl(P) : C === An.SimpleBezier ? [x] = Dh(P) : x = `M${F},${R} ${b.value.x},${b.value.y}`, qe(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        qe(
          "g",
          { class: "vue-flow__connection" },
          h ? qe(h, {
            sourceX: F,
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
}), EC = $C, xC = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], SC = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, CC = /* @__PURE__ */ Ce({
  ...SC,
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
    ], 8, xC));
  }
}), NC = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, IC = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, MC = /* @__PURE__ */ Ce({
  ...IC,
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
    return (s, a) => (w(), N("svg", NC, [
      v("defs", null, [
        (w(!0), N(fe, null, Te(r.value, (l) => (w(), ue(CC, {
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
}), TC = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, OC = /* @__PURE__ */ Ce({
  ...TC,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = Ue();
    return (o, r) => (w(), N(fe, null, [
      B(MC),
      (w(!0), N(fe, null, Te(f(n), (s) => (w(), N("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(Zx)(s, f(t), f(i)) })
      }, [
        B(f(_C), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      B(f(EC))
    ], 64));
  }
}), AC = Ce({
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
      nodesConnectable: I,
      nodesFocusable: _,
      hooks: T
    } = Ue(), M = G(null);
    ln(Sh, M), ln(su, e.id);
    const A = Tt(ns), D = Gn(), F = Th(), { node: R, parentNode: J } = Mh(e.id), { emit: k, on: C } = vS(R, s), x = De(() => typeof R.draggable > "u" ? $.value : R.draggable), P = De(() => typeof R.selectable > "u" ? m.value : R.selectable), L = De(() => typeof R.connectable > "u" ? I.value : R.connectable), U = De(() => typeof R.focusable > "u" ? _.value : R.focusable), ee = W(
      () => P.value || x.value || T.value.nodeClick.hasListeners() || T.value.nodeDoubleClick.hasListeners() || T.value.nodeMouseEnter.hasListeners() || T.value.nodeMouseMove.hasListeners() || T.value.nodeMouseLeave.hasListeners()
    ), te = De(() => !!R.dimensions.width && !!R.dimensions.height), le = W(() => {
      const O = R.type || "default", H = A?.[`node-${O}`];
      if (H)
        return H;
      let K = R.template || d.value[O];
      if (typeof K == "string" && D) {
        const he = Object.keys(D.appContext.components);
        he && he.includes(O) && (K = sp(O, !1));
      }
      return K && typeof K != "string" ? K : (s.error(new st(it.NODE_TYPE_MISSING, K)), !1);
    }), Z = Ch({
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
        V(O);
      }
    }), ie = W(() => R.class instanceof Function ? R.class(R) : R.class), ne = W(() => {
      const O = (R.style instanceof Function ? R.style(R) : R.style) || {}, H = R.width instanceof Function ? R.width(R) : R.width, K = R.height instanceof Function ? R.height(R) : R.height;
      return !O.width && H && (O.width = typeof H == "string" ? H : `${H}px`), !O.height && K && (O.height = typeof K == "string" ? K : `${K}px`), O;
    }), Q = De(() => Number(R.zIndex ?? ne.value.zIndex ?? 0));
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
        Q,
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
      ([O, H, K, he, Ee, Ie]) => {
        const _e = {
          x: O,
          y: H,
          z: Ie + (p.value && R.selected ? 1e3 : 0)
        };
        typeof K < "u" && typeof he < "u" ? R.computedPosition = Wx({ x: K, y: he, z: Ee }, _e) : R.computedPosition = _e;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => R.extent, h], ([O, H], [K, he]) => {
      (O !== K || H !== he) && X();
    }), R.extent === "parent" || typeof R.extent == "object" && "range" in R.extent && R.extent.range === "parent" ? tl(() => te).toBe(!0).then(X) : X(), () => R.hidden ? null : qe(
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
          visibility: te.value ? "visible" : "hidden",
          zIndex: R.computedPosition.z ?? Q.value,
          transform: `translate(${R.computedPosition.x}px,${R.computedPosition.y}px)`,
          pointerEvents: ee.value ? "all" : "none",
          ...ne.value
        },
        tabIndex: U.value ? 0 : void 0,
        role: U.value ? "group" : void 0,
        "aria-describedby": g.value ? void 0 : `${ch}-${t}`,
        "aria-label": R.ariaLabel,
        "aria-roledescription": "node",
        ...R.domAttributes,
        onMouseenter: ce,
        onMousemove: ke,
        onMouseleave: Ae,
        onContextmenu: be,
        onClick: V,
        onDblclick: de,
        onKeydown: z
      },
      [
        qe(le.value === !1 ? d.value.default : le.value, {
          id: R.id,
          type: R.type,
          data: R.data,
          events: { ...R.events, ...C },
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
          zIndex: R.computedPosition.z ?? Q.value,
          targetPosition: R.targetPosition,
          sourcePosition: R.sourcePosition,
          label: R.label,
          dragHandle: R.dragHandle,
          onUpdateNodeInternals: q
        })
      ]
    );
    function X() {
      const O = R.computedPosition, { computedPosition: H, position: K } = iu(
        R,
        y.value ? ts(O, E.value) : O,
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
    function ke(O) {
      Z?.value || k.mouseMove({ event: O, node: R });
    }
    function Ae(O) {
      Z?.value || k.mouseLeave({ event: O, node: R });
    }
    function be(O) {
      return k.contextMenu({ event: O, node: R });
    }
    function de(O) {
      return k.doubleClick({ event: O, node: R });
    }
    function V(O) {
      P.value && (!i.value || !x.value || S.value > 0) && pl(
        R,
        r.value,
        l,
        a,
        o,
        !1,
        M.value
      ), k.click({ event: O, node: R });
    }
    function z(O) {
      if (!(cl(O) || g.value))
        if (fh.includes(O.key) && P.value) {
          const H = O.key === "Escape";
          pl(
            R,
            r.value,
            l,
            a,
            o,
            H,
            M.value
          );
        } else x.value && R.selected && io[O.key] && (O.preventDefault(), b.value = `Moved selected node ${O.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~R.position.x}, y: ${~~R.position.y}`, F(
          {
            x: io[O.key].x,
            y: io[O.key].y
          },
          O.shiftKey
        ));
    }
  }
}), RC = AC, DC = {
  height: "0",
  width: "0"
}, PC = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, Gs = /* @__PURE__ */ Ce({
  ...PC,
  setup(e) {
    const { viewportRef: t } = Ue(), n = De(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (w(), N("svg", null, [
      (w(), N("foreignObject", DC, [
        (w(), ue(mw, {
          to: n.value,
          disabled: !n.value
        }, [
          Ye(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function LC(e = { includeHiddenNodes: !1 }) {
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
const BC = { class: "vue-flow__nodes vue-flow__container" }, VC = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, FC = /* @__PURE__ */ Ce({
  ...VC,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = Ue(), o = LC(), r = G();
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
    }), et(() => {
      var s;
      return (s = r.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (w(), N("div", BC, [
      r.value ? (w(!0), N(fe, { key: 0 }, Te(f(t), (l, c, u, d) => {
        const h = [l.id];
        if (d && d.key === l.id && bw(d, h))
          return d;
        const p = (w(), ue(f(RC), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return p.memo = h, p;
      }, a, 0), 128)) : Y("", !0)
    ]));
  }
});
function zC() {
  const { emits: e } = Ue();
  je(() => {
    if (xh()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new st(it.MISSING_STYLES));
    }
  });
}
const HC = /* @__PURE__ */ v("div", { class: "vue-flow__edge-labels" }, null, -1), UC = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Lh = /* @__PURE__ */ Ce({
  ...UC,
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
    const i = e, o = rp(), r = Ps(i, "modelValue", n), s = Ps(i, "nodes", n), a = Ps(i, "edges", n), l = Ue(i), c = wS({ modelValue: r, nodes: s, edges: a }, i, l);
    return kS(n, l.hooks), yC(), zC(), ln(ns, o), yw(c), t(l), (u, d) => (w(), N("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      B(fC, null, {
        default: ae(() => [
          B(OC),
          HC,
          B(FC),
          Ye(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Ye(u.$slots, "default"),
      B(mC)
    ], 512));
  }
}), qC = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Bh = /* @__PURE__ */ Ce({
  ...qC,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Ue(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => (w(), N("div", {
      class: $e(["vue-flow__panel", i.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      Ye(o.$slots, "default")
    ], 6));
  }
}), ri = 268, wi = 96, vl = 64, Ro = 6, gl = 8, Ys = gl * 2, WC = 4, Vh = 28, Ir = 304;
function Fh(e, t = !1) {
  const o = (e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 1) + (t ? 1 : 0), r = Math.max(
    1,
    Math.floor((Ir - Ys + Ro) / (vl + Ro))
  ), s = Math.min(o, WC, r), a = Math.ceil(o / s), l = o <= 2 ? ri : Ys + s * vl + (s - 1) * Ro, c = Math.min(Ir, Math.max(ri, l)), u = Math.floor((c - Ys - (s - 1) * Ro) / s);
  return {
    width: c,
    height: wi + Math.max(0, a - 1) * Vh,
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
function jC(e) {
  return lu(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function GC(e, t) {
  return jC(t);
}
function YC(e) {
  return lu(e).output_mode === "array" ? "array" : "object";
}
function XC(e, t, n) {
  return { kind: "combine", config: { ...lu(e), mode: t, output_mode: n } };
}
function KC(e, t) {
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
function ZC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function zh(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const JC = 8;
function QC(e, t) {
  const n = zh(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : JC, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function e2(e, t) {
  return { kind: "for_each", config: {
    ...zh(e),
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
function t2(e) {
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
function n2(e, t = !1) {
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
const cu = Symbol("wf-canvas-port-interaction"), o2 = ["title", "aria-label"], i2 = ["title"], r2 = { class: "wfn-main" }, s2 = { class: "wfn-well" }, a2 = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, l2 = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, u2 = { class: "wfn-body" }, c2 = { class: "wfn-eyebrow" }, d2 = { class: "wfn-kind" }, f2 = { class: "wfn-eyebrow-badges" }, p2 = {
  key: 0,
  class: "wfn-await-pulse",
  "aria-hidden": "true"
}, h2 = {
  key: 1,
  class: "wfn-pin-chip",
  title: "Sample output pinned locally"
}, v2 = {
  class: "wfn-grip",
  "aria-hidden": "true"
}, g2 = { class: "wfn-title" }, m2 = ["title"], y2 = {
  key: 3,
  class: "wfn-ports wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, w2 = ["data-port-id", "onPointerdown", "onClick"], b2 = ["title"], Hh = /* @__PURE__ */ Ce({
  __name: "WorkflowNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = Tt(cu, null), i = W(() => t.id || t.data.id || ""), o = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = W(() => t.data.boundaryRole), s = W(() => t.data.direction || "TB"), a = W(() => r.value !== "start"), l = W(() => r.value !== "finish" && r.value !== "error"), c = W(() => a.value && s.value === "TB" && r.value !== "error"), u = W(() => a.value && (s.value === "LR" || r.value === "error")), d = W(() => t2(r.value) || t.data.kindLabel), h = W(() => t.data.summary || t.data.sub || ""), p = W(() => new Set(t.data.wiredPorts || [])), g = W(() => {
      if (!l.value) return [];
      const D = s.value === "LR" && !o.value ? xe.Right : xe.Bottom, F = [];
      if (o.value)
        for (const R of t.data.outPorts)
          F.push({
            handleId: R.id,
            portKey: R.id,
            label: R.label || R.id,
            tone: uu(R.id, r.value),
            wired: p.value.has(R.id),
            isFailed: !1,
            position: xe.Bottom
          });
      else {
        const R = s.value === "LR" ? "out-right" : "out-bottom";
        F.push({
          handleId: R,
          portKey: "",
          label: r.value === "start" ? "Start" : "Result",
          tone: (r.value === "start", "ok"),
          wired: p.value.has("") || p.value.has("out") || p.value.has(R),
          isFailed: !1,
          position: D
        });
      }
      return t.data.failedPort && F.push({
        handleId: "failed",
        portKey: "failed",
        label: "Failed",
        tone: "err",
        wired: t.data.failedWired,
        isFailed: !0,
        position: xe.Bottom
      }), F;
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
    }, y = W(() => Fh(t.data.outPorts, t.data.failedPort)), E = W(() => ({
      width: `${y.value.width}px`,
      minHeight: `${l.value ? y.value.height : 74}px`,
      "--wfn-port-columns": String(Math.min(g.value.length || 1, y.value.columns || 1)),
      "--wfn-port-rows": String(y.value.rows),
      "--wfn-port-cell-width": `${y.value.cellWidth}px`,
      "--wfn-port-row-height": `${Vh}px`,
      "--wfn-port-left": `${gl}px`,
      "--wfn-port-right": `${gl}px`,
      "--wfn-port-gap": `${Ro}px`,
      "--wfn-port-min-width": `${vl}px`
    })), S = W(() => {
      const D = t.data.runStatus;
      return D === "completed" ? { tone: "ok", label: t.data.runDurationLabel ? `✓ ${t.data.runDurationLabel}` : "✓ Done" } : D === "awaiting" ? { tone: "wait", label: t.data.awaitingLabel || "Waiting for review" } : D === "running" ? { tone: "wait", label: "Running" } : D === "failed" ? { tone: "fail", label: "✕ Failed" } : null;
    });
    let $ = null;
    function m(D, F) {
      D.button === 0 && ($ = { x: D.clientX, y: D.clientY, portId: F });
    }
    function I(D, F) {
      if (D.stopPropagation(), $ && $.portId === F) {
        const k = Math.hypot(D.clientX - $.x, D.clientY - $.y);
        if ($ = null, k > 6) return;
      } else
        $ = null;
      const R = D.currentTarget;
      if (!R || !n || !i.value) return;
      const J = R.getBoundingClientRect();
      n.onPortClick(i.value, F, {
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
    return (D, F) => (w(), N("div", {
      class: $e(["wfn", [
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
      e.data.issue ? (w(), N("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        B(f(se), { icon: "tabler:alert-triangle" })
      ], 8, i2)) : Y("", !0),
      c.value ? (w(), ue(f(Fn), {
        key: 1,
        id: "in-top",
        type: "target",
        position: f(xe).Top,
        class: "wfn-port wfn-port--in",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      u.value ? (w(), ue(f(Fn), {
        key: 2,
        id: "in-left",
        type: "target",
        position: f(xe).Left,
        class: "wfn-port wfn-port--in wfn-port--in-left",
        "aria-label": "Connect into step",
        title: "Connect into step"
      }, null, 8, ["position"])) : Y("", !0),
      F[4] || (F[4] = v("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      v("div", r2, [
        v("div", s2, [
          B(f(se), {
            icon: e.data.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          e.data.runStatus === "completed" ? (w(), N("span", a2, [
            B(f(se), { icon: "tabler:check" })
          ])) : e.data.runStatus === "failed" ? (w(), N("span", l2, [
            B(f(se), { icon: "tabler:x" })
          ])) : Y("", !0)
        ]),
        v("div", u2, [
          v("div", c2, [
            v("span", d2, j(d.value), 1),
            v("span", f2, [
              S.value ? (w(), N("span", {
                key: 0,
                class: $e(["wfn-inline-run", [`wfn-inline-run--${S.value.tone}`, e.data.runStatus === "awaiting" && "wfn-await"]])
              }, [
                e.data.runStatus === "awaiting" ? (w(), N("span", p2)) : Y("", !0),
                v("span", null, j(S.value.label), 1)
              ], 2)) : Y("", !0),
              e.data.pinnedOutput ? (w(), N("span", h2, [
                B(f(se), {
                  icon: "tabler:pin-filled",
                  "aria-hidden": "true"
                }),
                F[0] || (F[0] = v("span", null, "Pinned", -1))
              ])) : Y("", !0),
              v("span", v2, [
                B(f(se), { icon: "tabler:grip-vertical" })
              ])
            ])
          ]),
          v("div", g2, j(e.data.title), 1),
          h.value ? (w(), N("div", {
            key: 0,
            class: "wfn-sub",
            title: h.value
          }, j(h.value), 9, m2)) : Y("", !0),
          e.data.runStatus === "awaiting" && e.data.answerRoute ? (w(), N("button", {
            key: 1,
            type: "button",
            class: "wfn-await-action",
            onClick: Re(A, ["stop"])
          }, [
            B(f(se), {
              icon: "tabler:inbox",
              "aria-hidden": "true"
            }),
            F[1] || (F[1] = v("span", null, "Answer in Inbox", -1)),
            B(f(se), {
              icon: "tabler:arrow-up-right",
              "aria-hidden": "true"
            })
          ])) : Y("", !0)
        ])
      ]),
      l.value && g.value.length ? (w(), N("div", y2, [
        (w(!0), N(fe, null, Te(g.value, (R) => (w(), N("div", {
          key: R.handleId,
          class: $e(["wfn-port-pill", [
            `wfn-port-pill--${R.tone}`,
            R.isFailed && !R.wired && "is-unwired",
            _(R.portKey) && "is-active"
          ]]),
          "data-port-id": R.portKey,
          onPointerdown: (J) => m(J, R.portKey),
          onClick: (J) => I(J, R.portKey)
        }, [
          B(f(Fn), {
            id: R.handleId,
            type: "source",
            position: R.position,
            class: $e(["wfn-port wfn-port--pill-handle", [`wfn-port--${R.handleId}`, R.isFailed && "wfn-port--failed"]]),
            style: b,
            "aria-label": `Connect from ${R.label}`,
            title: `Connect from ${R.label}`
          }, null, 8, ["id", "position", "class", "aria-label", "title"]),
          F[2] || (F[2] = v("span", {
            class: "wfn-port-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", {
            class: "wfn-port-text",
            title: R.label
          }, j(R.label), 9, b2),
          F[3] || (F[3] = v("span", {
            class: "wfn-port-socket",
            "aria-hidden": "true"
          }, null, -1))
        ], 42, w2))), 128))
      ])) : Y("", !0)
    ], 46, o2));
  }
});
var yl = "http://www.w3.org/1999/xhtml";
const fd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: yl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Uh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), fd.hasOwnProperty(t) ? { space: fd[t], local: e } : e;
}
function k2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === yl && t.documentElement.namespaceURI === yl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function _2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function qh(e) {
  var t = Uh(e);
  return (t.local ? _2 : k2)(t);
}
function $2() {
}
function Wh(e) {
  return e == null ? $2 : function() {
    return this.querySelector(e);
  };
}
function E2(e) {
  typeof e != "function" && (e = Wh(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new St(i, this._parents);
}
function x2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function S2() {
  return [];
}
function C2(e) {
  return e == null ? S2 : function() {
    return this.querySelectorAll(e);
  };
}
function N2(e) {
  return function() {
    return x2(e.apply(this, arguments));
  };
}
function I2(e) {
  typeof e == "function" ? e = N2(e) : e = C2(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new St(i, o);
}
function M2(e) {
  return function() {
    return this.matches(e);
  };
}
function jh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var T2 = Array.prototype.find;
function O2(e) {
  return function() {
    return T2.call(this.children, e);
  };
}
function A2() {
  return this.firstElementChild;
}
function R2(e) {
  return this.select(e == null ? A2 : O2(typeof e == "function" ? e : jh(e)));
}
var D2 = Array.prototype.filter;
function P2() {
  return Array.from(this.children);
}
function L2(e) {
  return function() {
    return D2.call(this.children, e);
  };
}
function B2(e) {
  return this.selectAll(e == null ? P2 : L2(typeof e == "function" ? e : jh(e)));
}
function V2(e) {
  typeof e != "function" && (e = M2(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new St(i, this._parents);
}
function Gh(e) {
  return new Array(e.length);
}
function F2() {
  return new St(this._enter || this._groups.map(Gh), this._parents);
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
function z2(e) {
  return function() {
    return e;
  };
}
function H2(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Mr(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function U2(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (h[a] = p = s.call(l, l.__data__, a, t) + "", c.has(p) ? o[a] = l : c.set(p, l));
  for (a = 0; a < d; ++a)
    p = s.call(e, r[a], a, r) + "", (l = c.get(p)) ? (i[a] = l, l.__data__ = r[a], c.delete(p)) : n[a] = new Mr(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(h[a]) === l && (o[a] = l);
}
function q2(e) {
  return e.__data__;
}
function W2(e, t) {
  if (!arguments.length) return Array.from(this, q2);
  var n = t ? U2 : H2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = z2(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = j2(e.call(u, u && u.__data__, c, i)), g = p.length, b = a[c] = new Array(g), y = s[c] = new Array(g), E = l[c] = new Array(h);
    n(u, d, b, y, E, p, t);
    for (var S = 0, $ = 0, m, I; S < g; ++S)
      if (m = b[S]) {
        for (S >= $ && ($ = S + 1); !(I = y[$]) && ++$ < g; ) ;
        m._next = I || null;
      }
  }
  return s = new St(s, i), s._enter = a, s._exit = l, s;
}
function j2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function G2() {
  return new St(this._exit || this._groups.map(Gh), this._parents);
}
function Y2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function X2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = a[l] = new Array(d), p, g = 0; g < d; ++g)
      (p = c[g] || u[g]) && (h[g] = p);
  for (; l < o; ++l)
    a[l] = n[l];
  return new St(a, this._parents);
}
function K2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function Z2(e) {
  e || (e = J2);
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
function J2(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Q2() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function eN() {
  return Array.from(this);
}
function tN() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function nN() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function oN() {
  return !this.node();
}
function iN(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function rN(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function sN(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function aN(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function lN(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function uN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function cN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function dN(e, t) {
  var n = Uh(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? sN : rN : typeof t == "function" ? n.local ? cN : uN : n.local ? lN : aN)(n, t));
}
function Yh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function fN(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function pN(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function hN(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function vN(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? fN : typeof t == "function" ? hN : pN)(e, t, n ?? "")) : gN(this.node(), e);
}
function gN(e, t) {
  return e.style.getPropertyValue(t) || Yh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function mN(e) {
  return function() {
    delete this[e];
  };
}
function yN(e, t) {
  return function() {
    this[e] = t;
  };
}
function wN(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function bN(e, t) {
  return arguments.length > 1 ? this.each((t == null ? mN : typeof t == "function" ? wN : yN)(e, t)) : this.node()[e];
}
function Xh(e) {
  return e.trim().split(/^|\s+/);
}
function du(e) {
  return e.classList || new Kh(e);
}
function Kh(e) {
  this._node = e, this._names = Xh(e.getAttribute("class") || "");
}
Kh.prototype = {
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
function Zh(e, t) {
  for (var n = du(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function Jh(e, t) {
  for (var n = du(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function kN(e) {
  return function() {
    Zh(this, e);
  };
}
function _N(e) {
  return function() {
    Jh(this, e);
  };
}
function $N(e, t) {
  return function() {
    (t.apply(this, arguments) ? Zh : Jh)(this, e);
  };
}
function EN(e, t) {
  var n = Xh(e + "");
  if (arguments.length < 2) {
    for (var i = du(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? $N : t ? kN : _N)(n, t));
}
function xN() {
  this.textContent = "";
}
function SN(e) {
  return function() {
    this.textContent = e;
  };
}
function CN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function NN(e) {
  return arguments.length ? this.each(e == null ? xN : (typeof e == "function" ? CN : SN)(e)) : this.node().textContent;
}
function IN() {
  this.innerHTML = "";
}
function MN(e) {
  return function() {
    this.innerHTML = e;
  };
}
function TN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function ON(e) {
  return arguments.length ? this.each(e == null ? IN : (typeof e == "function" ? TN : MN)(e)) : this.node().innerHTML;
}
function AN() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function RN() {
  return this.each(AN);
}
function DN() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function PN() {
  return this.each(DN);
}
function LN(e) {
  var t = typeof e == "function" ? e : qh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function BN() {
  return null;
}
function VN(e, t) {
  var n = typeof e == "function" ? e : qh(e), i = t == null ? BN : typeof t == "function" ? t : Wh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function FN() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function zN() {
  return this.each(FN);
}
function HN() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function UN() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function qN(e) {
  return this.select(e ? UN : HN);
}
function WN(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function jN(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function GN(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function YN(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function XN(e, t, n) {
  return function() {
    var i = this.__on, o, r = jN(t);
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
function KN(e, t, n) {
  var i = GN(e + ""), o, r = i.length, s;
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
  for (a = t ? XN : YN, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function Qh(e, t, n) {
  var i = Yh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function ZN(e, t) {
  return function() {
    return Qh(this, e, t);
  };
}
function JN(e, t) {
  return function() {
    return Qh(this, e, t.apply(this, arguments));
  };
}
function QN(e, t) {
  return this.each((typeof t == "function" ? JN : ZN)(e, t));
}
function* eI() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var tI = [null];
function St(e, t) {
  this._groups = e, this._parents = t;
}
function nI() {
  return this;
}
St.prototype = {
  constructor: St,
  select: E2,
  selectAll: I2,
  selectChild: R2,
  selectChildren: B2,
  filter: V2,
  data: W2,
  enter: F2,
  exit: G2,
  join: Y2,
  merge: X2,
  selection: nI,
  order: K2,
  sort: Z2,
  call: Q2,
  nodes: eN,
  node: tN,
  size: nN,
  empty: oN,
  each: iN,
  attr: dN,
  style: vN,
  property: bN,
  classed: EN,
  text: NN,
  html: ON,
  raise: RN,
  lower: PN,
  append: LN,
  insert: VN,
  remove: zN,
  clone: qN,
  datum: WN,
  on: KN,
  dispatch: QN,
  [Symbol.iterator]: eI
};
function ai(e) {
  return typeof e == "string" ? new St([[document.querySelector(e)]], [document.documentElement]) : new St([[e]], tI);
}
function oI(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function pd(e, t) {
  if (e = oI(e), t === void 0 && (t = e.currentTarget), t) {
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
var iI = { value: () => {
} };
function ev() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new sr(n);
}
function sr(e) {
  this._ = e;
}
function rI(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
sr.prototype = ev.prototype = {
  constructor: sr,
  on: function(e, t) {
    var n = this._, i = rI(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = sI(n[o], e.name))) return o;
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
function sI(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function hd(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = iI, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const aI = { passive: !1 }, li = { capture: !0, passive: !1 };
function Ks(e) {
  e.stopImmediatePropagation();
}
function ro(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function lI(e) {
  var t = e.document.documentElement, n = ai(e).on("dragstart.drag", ro, li);
  "onselectstart" in t ? n.on("selectstart.drag", ro, li) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function uI(e, t) {
  var n = e.document.documentElement, i = ai(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ro, li), setTimeout(function() {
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
function cI(e) {
  return !e.ctrlKey && !e.button;
}
function dI() {
  return this.parentNode;
}
function fI(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function pI() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function hI() {
  var e = cI, t = dI, n = fI, i = pI, o = {}, r = ev("start", "drag", "end"), s = 0, a, l, c, u, d = 0;
  function h(m) {
    m.on("mousedown.drag", p).filter(i).on("touchstart.drag", y).on("touchmove.drag", E, aI).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(m, I) {
    if (!(u || !e.call(this, m, I))) {
      var _ = $(this, t.call(this, m, I), m, I, "mouse");
      _ && (ai(m.view).on("mousemove.drag", g, li).on("mouseup.drag", b, li), lI(m.view), Ks(m), c = !1, a = m.clientX, l = m.clientY, _("start", m));
    }
  }
  function g(m) {
    if (ro(m), !c) {
      var I = m.clientX - a, _ = m.clientY - l;
      c = I * I + _ * _ > d;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    ai(m.view).on("mousemove.drag mouseup.drag", null), uI(m.view, c), ro(m), o.mouse("end", m);
  }
  function y(m, I) {
    if (e.call(this, m, I)) {
      var _ = m.changedTouches, T = t.call(this, m, I), M = _.length, A, D;
      for (A = 0; A < M; ++A)
        (D = $(this, T, m, I, _[A].identifier, _[A])) && (Ks(m), D("start", m, _[A]));
    }
  }
  function E(m) {
    var I = m.changedTouches, _ = I.length, T, M;
    for (T = 0; T < _; ++T)
      (M = o[I[T].identifier]) && (ro(m), M("drag", m, I[T]));
  }
  function S(m) {
    var I = m.changedTouches, _ = I.length, T, M;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), T = 0; T < _; ++T)
      (M = o[I[T].identifier]) && (Ks(m), M("end", m, I[T]));
  }
  function $(m, I, _, T, M, A) {
    var D = r.copy(), F = pd(A || _, I), R, J, k;
    if ((k = n.call(m, new wl("beforestart", {
      sourceEvent: _,
      target: h,
      identifier: M,
      active: s,
      x: F[0],
      y: F[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), T)) != null)
      return R = k.x - F[0] || 0, J = k.y - F[1] || 0, function C(x, P, L) {
        var U = F, ee;
        switch (x) {
          case "start":
            o[M] = C, ee = s++;
            break;
          case "end":
            delete o[M], --s;
          case "drag":
            F = pd(L || P, I), ee = s;
            break;
        }
        D.call(
          x,
          m,
          new wl(x, {
            sourceEvent: P,
            subject: k,
            target: h,
            identifier: M,
            active: ee,
            x: F[0] + R,
            y: F[1] + J,
            dx: F[0] - U[0],
            dy: F[1] - U[1],
            dispatch: D
          }),
          T
        );
      };
  }
  return h.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Ui(!!m), h) : e;
  }, h.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Ui(m), h) : t;
  }, h.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Ui(m), h) : n;
  }, h.touchable = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Ui(!!m), h) : i;
  }, h.on = function() {
    var m = r.on.apply(r, arguments);
    return m === r ? h : m;
  }, h.clickDistance = function(m) {
    return arguments.length ? (d = (m = +m) * m, h) : Math.sqrt(d);
  }, h;
}
var Wn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(Wn || {});
function vI({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const s = e - t, a = n - i, l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
  return s && o && (l[0] = l[0] * -1), a && r && (l[1] = l[1] * -1), l;
}
const gI = {
  [Wn.Line]: "right",
  [Wn.Handle]: "bottom-right"
}, mI = {
  [Wn.Line]: "borderColor",
  [Wn.Handle]: "backgroundColor"
}, yI = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, vd = /* @__PURE__ */ Ce({
  ...yI,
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
    }, { findNode: r, emits: s, viewport: a, noDragClassName: l } = Ue(), c = Nh(), u = G();
    let d = o, h = i;
    const p = De(() => n.position ?? gI[n.variant]), g = W(() => p.value.split("-")), b = De(() => n.color ? { [mI[n.variant]]: n.color } : {}), y = De(() => n.variant === Wn.Handle), E = W(() => y.value && n.autoScale ? `${Math.max(1 / a.value.zoom, 1)}` : void 0);
    return ap((S) => {
      if (!u.value || !n.nodeId)
        return;
      const $ = ai(u.value), m = p.value.includes("right") || p.value.includes("left"), I = p.value.includes("bottom") || p.value.includes("top"), _ = p.value.includes("left"), T = p.value.includes("top"), M = hI().on("start", (A) => {
        const D = r(n.nodeId), { xSnapped: F, ySnapped: R } = c(A);
        h = {
          width: D?.dimensions.width ?? 0,
          height: D?.dimensions.height ?? 0,
          x: D?.position.x ?? 0,
          y: D?.position.y ?? 0
        }, d = {
          ...h,
          pointerX: F,
          pointerY: R,
          aspectRatio: h.width / h.height
        }, t("resizeStart", { event: A, params: h });
      }).on("drag", (A) => {
        var D;
        const { xSnapped: F, ySnapped: R } = c(A), J = r(n.nodeId);
        if (J) {
          const k = [], {
            pointerX: C,
            pointerY: x,
            width: P,
            height: L,
            x: U,
            y: ee,
            aspectRatio: te
          } = d, { x: le, y: Z, width: ie, height: ne } = h, Q = Math.floor(m ? F - C : 0), X = Math.floor(I ? R - x : 0);
          let q = cn(P + (_ ? -Q : Q), n.minWidth, n.maxWidth), ce = cn(L + (T ? -X : X), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const z = q / ce;
            let O = te;
            typeof n.keepAspectRatio == "number" && z !== n.keepAspectRatio && (O = n.keepAspectRatio);
            const H = m && I, K = m && !I, he = I && !m;
            q = z <= O && H || he ? ce * O : q, ce = z > O && H || K ? q / O : ce, q >= n.maxWidth ? (q = n.maxWidth, ce = n.maxWidth / O) : q <= n.minWidth && (q = n.minWidth, ce = n.minWidth / O), ce >= n.maxHeight ? (ce = n.maxHeight, q = n.maxHeight * O) : ce <= n.minHeight && (ce = n.minHeight, q = n.minHeight * O);
          }
          const ke = q !== ie, Ae = ce !== ne;
          if (_ || T) {
            const z = _ ? U - (q - P) : U, O = T ? ee - (ce - L) : ee, H = z !== le && ke, K = O !== Z && Ae;
            if (H || K) {
              const he = {
                id: J.id,
                type: "position",
                from: J.position,
                position: {
                  x: H ? z : le,
                  y: K ? O : Z
                }
              };
              k.push(he), h.x = he.position.x, h.y = he.position.y;
            }
          }
          if (n.nodeId && (ke || Ae)) {
            const z = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: q,
                height: ce
              }
            };
            k.push(z), h.width = q, h.height = ce;
          }
          if (k.length === 0)
            return;
          const be = vI({
            width: h.width,
            prevWidth: ie,
            height: h.height,
            prevHeight: ne,
            invertX: _,
            invertY: T
          }), de = { ...h, direction: be };
          if (((D = n.shouldResize) == null ? void 0 : D.call(n, A, de)) === !1)
            return;
          t("resize", { event: A, params: de }), s.nodesChange(k);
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
    }), (S, $) => (w(), N("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: $e(["vue-flow__resize-control", [...g.value, S.variant, f(l)]]),
      style: Ge({
        ...b.value,
        scale: E.value
      })
    }, [
      Ye(S.$slots, "default")
    ], 6));
  }
}), wI = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, tv = /* @__PURE__ */ Ce({
  ...wI,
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
    ), (u, d) => u.isVisible ? (w(), N(fe, { key: 0 }, [
      (w(), N(fe, null, Te(s, (h) => B(vd, {
        key: h,
        class: $e(u.lineClassName),
        style: Ge(u.lineStyle),
        "node-id": l.value,
        position: h,
        variant: f(Wn).Line,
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
      (w(), N(fe, null, Te(r, (h) => B(vd, {
        key: h,
        class: $e(u.handleClassName),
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
}), fu = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function bI(e) {
  return fu.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function pu(e) {
  return `wf-note--${fu.find((n) => n.key === e)?.key || "amber"}`;
}
const nv = 200, ov = 120, iv = "wfPersistNoteSize";
function rv(e, t) {
  const n = W(() => bI(t().color)), i = Tt(iv, null);
  function o(r) {
    const s = r.params;
    i?.(e, s.x, s.y, s.width, s.height);
  }
  return { hue: n, onResizeEnd: o };
}
const kI = ["source"], _I = {
  key: 1,
  class: "wf-note-empty"
}, sv = /* @__PURE__ */ Ce({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = rv(t.id, () => t.data);
    return je(() => {
      Wr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (w(), N(fe, null, [
      B(f(tv), {
        "min-width": f(nv),
        "min-height": f(ov),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: $e(["wf-note", [e.selected && "wf-note--selected", f(pu)(e.data.color)]])
      }, [
        t.data.text ? (w(), N("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, kI)) : (w(), N("div", _I, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), $I = { class: "wf-frame-title" }, av = /* @__PURE__ */ Ce({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = rv(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, s) => (w(), N(fe, null, [
      B(f(tv), {
        "min-width": f(nv),
        "min-height": f(ov),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      v("div", {
        class: $e(["wf-frame", [e.selected && "wf-frame--selected", f(pu)(e.data.color)]])
      }, [
        v("div", $I, j(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), EI = { class: "wf-container-head" }, xI = { class: "wf-container-kind" }, SI = {
  key: 0,
  class: "wf-container-label"
}, lv = /* @__PURE__ */ Ce({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (w(), N("div", {
      class: $e(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      v("div", EI, [
        B(f(se), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        v("span", xI, j(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (w(), N("span", SI, j(e.data.label), 1)) : Y("", !0)
      ])
    ], 2));
  }
});
function CI(e, t, n, i, o, r, s = 1) {
  const a = n - e, l = i - t, c = Math.max(Math.hypot(a, l), 1);
  let u = -l / c, d = a / c;
  d > 0 && (u = -u, d = -d);
  const h = 48 / Math.max(s, 0.1);
  return {
    x: e + a * 0.35 + u * h,
    y: t + l * 0.35 + d * h
  };
}
function Tr(e, t) {
  return Bt(e) || t === "error" ? "err" : uu(e);
}
function NI(e, t, n, i, o) {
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
function II(e, t, n, i, o, r = 20) {
  const a = t + 14, l = i - Math.max(16, r);
  if (l <= a + 20) {
    const [h, p, g] = ss({
      sourceX: e,
      sourceY: t,
      sourcePosition: xe.Bottom,
      targetX: n,
      targetY: i,
      targetPosition: xe.Top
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
function MI(e) {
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
  if (l === "err" && i === xe.Bottom && s === xe.Left && o > t + 24) {
    const b = c != null ? Math.min(o - 36, Math.max(c, t + 28)) : (t + o) / 2;
    return NI(t, n, o, r, b);
  }
  if (u != null && i === xe.Bottom && s === xe.Top && r - n > 150)
    return II(t, n, o, r, u, d);
  const [h, p, g] = ss({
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
const TI = ["d"], OI = ["title"], uv = /* @__PURE__ */ Ce({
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
      const S = t.data?.targetOffset || 0;
      return (t.targetPosition || xe.Top) === xe.Top ? t.targetX + S : t.targetX;
    }), r = W(() => MI({
      sourceX: t.sourceX,
      sourceY: t.sourceY,
      sourcePosition: t.sourcePosition || xe.Bottom,
      targetX: o.value,
      targetY: t.targetY,
      targetPosition: t.targetPosition || xe.Top,
      curvature: t.curvature,
      tone: t.data?.tone,
      busX: t.data?.busX,
      bypassLaneX: t.data?.bypassLaneX,
      bypassLandOffset: t.data?.bypassLandOffset
    })), s = W(() => t.data?.unmappedRequired?.length || 0), a = W(() => t.data?.contractUnavailable === !0), l = W(() => t.data?.runPill || ""), c = W(() => {
      const S = i?.activePortKey.value || null, $ = i?.hoveredNodeId.value || (S ? S.split(":")[0] : null), m = `${t.source}:${t.data?.sourcePort || ""}`, I = !!S && S === m, _ = !!$ && (t.source === $ || t.target === $), T = t.data?.dimmed === !0 || !!S && !I || !S && !!$ && !_, M = t.data?.highlighted === !0 || I || !S && _;
      return { dimmed: T, highlighted: M };
    }), u = W(() => t.data?.tone === "err" && !c.value.dimmed), d = W(() => i?.hoveredEdgeId.value === t.id), h = W(() => !i?.readOnly.value && !l.value), p = W(() => d.value || t.selected === !0), g = W(() => CI(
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
    return (S, $) => (w(), N(fe, null, [
      v("g", {
        class: $e([c.value.dimmed && "wf-edge--dim", c.value.highlighted && "wf-edge--highlight"])
      }, [
        u.value ? (w(), N("path", {
          key: 0,
          d: r.value.path,
          class: "wf-edge-halo",
          fill: "none"
        }, null, 8, TI)) : Y("", !0),
        B(f(yi), {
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
      l.value ? (w(), ue(f(Gs), { key: 0 }, {
        default: ae(() => [
          v("span", {
            class: "wf-edge-run-pill",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` })
          }, j(l.value), 5)
        ]),
        _: 1
      })) : Y("", !0),
      h.value ? (w(), ue(f(Gs), { key: 1 }, {
        default: ae(() => [
          v("button", {
            type: "button",
            class: $e(["wf-edge-insert-btn", { "is-visible": p.value }]),
            title: "Insert step on this connection",
            "aria-label": "Insert step on this connection",
            style: Ge({ transform: `translate(-50%, -50%) translate(${r.value.labelX}px, ${r.value.labelY}px)` }),
            onMouseenter: y,
            onMouseleave: E,
            onClick: b
          }, [
            B(f(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ], 38)
        ]),
        _: 1
      })) : Y("", !0),
      s.value || a.value ? (w(), ue(f(Gs), { key: 2 }, {
        default: ae(() => [
          v("span", {
            class: $e(["wf-edge-completeness-badge", a.value && "is-contract-unavailable"]),
            title: a.value ? "This step’s input fields are unavailable" : `${s.value} required field${s.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${g.value.x}px, ${g.value.y}px)` })
          }, j(a.value ? "!" : s.value), 15, OI)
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
function hu(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : Et(e.properties) ? "object" : "any";
}
function cv(e, t, n, i, o) {
  const r = Et(e.properties);
  if (!r) return [];
  const s = [];
  for (const [a, l] of Object.entries(r)) {
    const c = Et(l) || {}, u = n ? `${n}.${a}` : a, d = hu(c), h = d === "object" && Et(c.properties) && i + 1 < o ? cv(c, t, u, i + 1, o) : [];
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
function dv(e, t = "output", n = 4) {
  const i = go(e);
  return i ? cv(i, t, "", 0, n) : [];
}
function AI(e, t = "output") {
  const n = go(e);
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
function RI(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function fv(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : RI(e.value, e.type);
}
function bl(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = fv(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function DI(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function vu(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || fv(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function PI(e, t) {
  const n = vu(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function pv(e, t, n = "output") {
  const i = go(e), o = i ? Et(i.properties) : null;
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
function LI(e, t) {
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
function BI(e, t, n) {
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
function VI(e, t) {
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
function FI(e) {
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
function hv(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const i = VI(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const s = r.trim();
    if (!s) continue;
    const a = FI(s);
    if (a < 0) return null;
    let l = s.slice(0, a).trim();
    const c = s.slice(a + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function kl(e, t) {
  const n = bi(e), i = DI(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = hv(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const s = new Set(n.map((c) => c.key));
    if (r.some((c) => !s.has(c.key))) return { rows: i, raw: o };
    const a = new Map(r.map((c) => [c.key, c.rhs]));
    return { rows: i.map((c) => a.has(c.key) ? { key: c.key, mode: "expr", value: a.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: r.map((s) => ({ key: s.key, mode: "expr", value: s.rhs })), raw: "" };
}
const gd = 500, zI = new Set(Object.values(Np));
function vv(e) {
  const t = mu(e);
  return t ? BI(t, "input", "output") : "";
}
function gv() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function kt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function at(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const HI = /* @__PURE__ */ new Set([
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
function UI(e) {
  return typeof e == "string" && HI.has(e) ? e : null;
}
function mv(e) {
  const t = kt(e), n = gv();
  for (const s of Array.isArray(t.nodes) ? t.nodes : []) {
    const a = yv(kt(s));
    a && (n.nodes[a.id] = a);
  }
  for (const s of Array.isArray(t.edges) ? t.edges : []) {
    const a = wv(kt(s));
    a && (n.edges[a.id] = a);
  }
  for (const s of Array.isArray(t.notes) ? t.notes : []) {
    const a = bv(kt(s));
    a && (n.notes[a.id] = a);
  }
  const i = kt(t.layout), o = kt(i.positions ?? t.layout);
  for (const [s, a] of Object.entries(o)) {
    const l = kt(a);
    "x" in l && "y" in l && (n.positions[s] = kv(l));
  }
  const r = kt(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: at(r.x), y: at(r.y), zoom: at(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = kt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((s) => typeof s == "string") : [], n.headSeq = at(t.head_seq), n.definitionEditSeq = at(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function yv(e) {
  const t = String(e.id || ""), n = UI(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = kt(e.config));
  for (const o of Yr)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function wv(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = vv(e.transform)), o;
}
function bv(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = at(e.width)), e.height != null && (n.height = at(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function kv(e) {
  const t = { x: at(e.x), y: at(e.y) };
  return e.width != null && (t.width = at(e.width)), e.height != null && (t.height = at(e.height)), t;
}
function ar(e, t) {
  const n = kt(t.body);
  switch (t.type) {
    case Be.NODE_ADDED: {
      const i = yv(n);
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
      const i = wv(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Be.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const s of ["source_id", "target_id", "source_port", "target_port"])
        s in n && (r[s] = n[s]);
      return "transform" in n && (r.transform = vv(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Be.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Be.NOTE_ADDED: {
      const i = bv(n);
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
      const o = e.positions[i], r = kv(n);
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
  for (const n of t) ar(e, { type: Np[n.type], body: n.body });
}
class qI {
  doc = gv();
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
    this.doc = mv(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: i }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      ar(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), zI.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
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
function WI({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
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
    const E = md(b);
    let S;
    if (E) {
      for (let $ = r.length - 1; $ >= 0; $--) {
        const m = md(r[$].commands);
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
      const m = new Promise((I) => {
        $ = I;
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
const jI = new Set(Object.values(He));
function GI(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && jI.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class YI {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(yd(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(GI)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return yd(n).flatMap((o) => {
      const r = o.filter((a) => {
        const l = String(a.body.id || "");
        return a.type === He.NODE_ADD ? !i.nodes[l] : a.type === He.EDGE_ADD ? !i.edges[l] : a.type === He.NOTE_ADD ? !i.notes[l] : !0;
      }), s = JSON.parse(JSON.stringify(i));
      return Or(i, r), ui(s, i) ? [] : [r];
    });
  }
}
const Ar = /* @__PURE__ */ new Map();
async function XI(e) {
  const t = Ar.get(e);
  t && await t.flush();
}
function KI(e, t) {
  Ar.set(e, t);
}
function ZI(e, t) {
  const n = () => {
    e.flush();
  }, i = () => {
    document.visibilityState === "hidden" && n();
  };
  je(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", i);
  }), et(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", i), e.flush().then(() => {
      Ar.get(t()) === e && Ar.delete(t());
    });
  });
}
function _v(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function JI(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function yu(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function nt(e, t) {
  const n = (e || "").trim();
  if (n && !_v(n)) return n;
  const i = n || (t || "").trim();
  return i ? yu(JI(i)) || i : "";
}
function wd(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function wu(e, t) {
  const n = sc(e), i = sc(t);
  if (!wd(n) || !wd(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !zw(o, r))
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
function QI(e, t) {
  return wu(e, t).status === "error" ? "needs-mapping" : "ok";
}
const $v = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Rr(e) {
  return !!e && $v.has(e);
}
function En(e) {
  const t = e || void 0;
  return t && !$v.has(t) ? t : void 0;
}
function Ev(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = En(e.sourceHandle), i = En(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && En(o.source_port) === n && En(o.target_port) === i);
}
function eM(e, t, n) {
  const i = bi(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = mu(e.transform), s = kl(t, r), a = r.trim() ? [] : pv(n, t), l = new Map(a.map((u) => [u.key, u])), c = s.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: s.raw ? [] : vu(i, c)
  };
}
function tM(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Zs, bd;
function bu() {
  if (bd) return Zs;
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
  return Zs = i, Zs;
}
var Js, kd;
function nM() {
  return kd || (kd = 1, Js = "2.2.4"), Js;
}
var Qs, _d;
function oM() {
  return _d || (_d = 1, Qs = {
    Graph: bu(),
    version: nM()
  }), Qs;
}
var ea, $d;
function iM() {
  if ($d) return ea;
  $d = 1;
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
var ta, Ed;
function rM() {
  if (Ed) return ta;
  Ed = 1, ta = e;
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
var na, xd;
function xv() {
  if (xd) return na;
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
  return na = e, na;
}
var oa, Sd;
function Sv() {
  if (Sd) return oa;
  Sd = 1;
  var e = xv();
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
  return oa;
}
var ia, Cd;
function sM() {
  if (Cd) return ia;
  Cd = 1;
  var e = Sv();
  ia = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, s) {
      return r[s] = e(n, s, i, o), r;
    }, {});
  }
  return ia;
}
var ra, Nd;
function Cv() {
  if (Nd) return ra;
  Nd = 1, ra = e;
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
var sa, Id;
function aM() {
  if (Id) return sa;
  Id = 1;
  var e = Cv();
  sa = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return sa;
}
var aa, Md;
function lM() {
  if (Md) return aa;
  Md = 1, aa = t;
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
  return aa;
}
var la, Td;
function Nv() {
  if (Td) return la;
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
  return la = e, e.CycleException = t, la;
}
var ua, Od;
function uM() {
  if (Od) return ua;
  Od = 1;
  var e = Nv();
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
var ca, Ad;
function Iv() {
  if (Ad) return ca;
  Ad = 1, ca = e;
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
var da, Rd;
function cM() {
  if (Rd) return da;
  Rd = 1;
  var e = Iv();
  da = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return da;
}
var fa, Dd;
function dM() {
  if (Dd) return fa;
  Dd = 1;
  var e = Iv();
  fa = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return fa;
}
var pa, Pd;
function fM() {
  if (Pd) return pa;
  Pd = 1;
  var e = bu(), t = xv();
  pa = n;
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
  return pa;
}
var ha, Ld;
function pM() {
  return Ld || (Ld = 1, ha = {
    components: rM(),
    dijkstra: Sv(),
    dijkstraAll: sM(),
    findCycles: aM(),
    floydWarshall: lM(),
    isAcyclic: uM(),
    postorder: cM(),
    preorder: dM(),
    prim: fM(),
    tarjan: Cv(),
    topsort: Nv()
  }), ha;
}
var va, Bd;
function Mt() {
  if (Bd) return va;
  Bd = 1;
  var e = oM();
  return va = {
    Graph: e.Graph,
    json: iM(),
    alg: pM(),
    version: e.version
  }, va;
}
var ga, Vd;
function hM() {
  if (Vd) return ga;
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
  return ga = e, ga;
}
var ma, Fd;
function vM() {
  if (Fd) return ma;
  Fd = 1;
  let e = Mt().Graph, t = hM();
  ma = i;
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
  return ma;
}
var ya, zd;
function rt() {
  if (zd) return ya;
  zd = 1;
  let e = Mt().Graph;
  ya = {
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
    pick: I,
    predecessorWeights: r,
    range: m,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: y,
    uniqueId: $,
    zipObject: T
  };
  function t(M, A, D, F) {
    for (var R = F; M.hasNode(R); )
      R = $(F);
    return D.dummy = A, M.setNode(R, D), R;
  }
  function n(M) {
    let A = new e().setGraph(M.graph());
    return M.nodes().forEach((D) => A.setNode(D, M.node(D))), M.edges().forEach((D) => {
      let F = A.edge(D.v, D.w) || { weight: 0, minlen: 1 }, R = M.edge(D);
      A.setEdge(D.v, D.w, {
        weight: F.weight + R.weight,
        minlen: Math.max(F.minlen, R.minlen)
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
      let F = {};
      return M.outEdges(D).forEach((R) => {
        F[R.w] = (F[R.w] || 0) + M.edge(R).weight;
      }), F;
    });
    return T(M.nodes(), A);
  }
  function r(M) {
    let A = M.nodes().map((D) => {
      let F = {};
      return M.inEdges(D).forEach((R) => {
        F[R.v] = (F[R.v] || 0) + M.edge(R).weight;
      }), F;
    });
    return T(M.nodes(), A);
  }
  function s(M, A) {
    let D = M.x, F = M.y, R = A.x - D, J = A.y - F, k = M.width / 2, C = M.height / 2;
    if (!R && !J)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let x, P;
    return Math.abs(J) * k > Math.abs(R) * C ? (J < 0 && (C = -C), x = C * R / J, P = C) : (R < 0 && (k = -k), x = k, P = k * J / R), { x: D + x, y: F + P };
  }
  function a(M) {
    let A = m(g(M) + 1).map(() => []);
    return M.nodes().forEach((D) => {
      let F = M.node(D), R = F.rank;
      R !== void 0 && (A[R][F.order] = D);
    }), A;
  }
  function l(M) {
    let A = M.nodes().map((F) => {
      let R = M.node(F).rank;
      return R === void 0 ? Number.MAX_VALUE : R;
    }), D = p(Math.min, A);
    M.nodes().forEach((F) => {
      let R = M.node(F);
      Object.hasOwn(R, "rank") && (R.rank -= D);
    });
  }
  function c(M) {
    let A = M.nodes().map((k) => M.node(k).rank), D = p(Math.min, A), F = [];
    M.nodes().forEach((k) => {
      let C = M.node(k).rank - D;
      F[C] || (F[C] = []), F[C].push(k);
    });
    let R = 0, J = M.graph().nodeRankFactor;
    Array.from(F).forEach((k, C) => {
      k === void 0 && C % J !== 0 ? --R : k !== void 0 && R && k.forEach((x) => M.node(x).rank += R);
    });
  }
  function u(M, A, D, F) {
    let R = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (R.rank = D, R.order = F), t(M, "border", R, A);
  }
  function d(M, A = h) {
    const D = [];
    for (let F = 0; F < M.length; F += A) {
      const R = M.slice(F, F + A);
      D.push(R);
    }
    return D;
  }
  const h = 65535;
  function p(M, A) {
    if (A.length > h) {
      const D = d(A);
      return M.apply(null, D.map((F) => M.apply(null, F)));
    } else
      return M.apply(null, A);
  }
  function g(M) {
    const D = M.nodes().map((F) => {
      let R = M.node(F).rank;
      return R === void 0 ? Number.MIN_VALUE : R;
    });
    return p(Math.max, D);
  }
  function b(M, A) {
    let D = { lhs: [], rhs: [] };
    return M.forEach((F) => {
      A(F) ? D.lhs.push(F) : D.rhs.push(F);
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
    let F = (J) => J < A;
    D < 0 && (F = (J) => A < J);
    const R = [];
    for (let J = M; F(J); J += D)
      R.push(J);
    return R;
  }
  function I(M, A) {
    const D = {};
    for (const F of A)
      M[F] !== void 0 && (D[F] = M[F]);
    return D;
  }
  function _(M, A) {
    let D = A;
    return typeof A == "string" && (D = (F) => F[A]), Object.entries(M).reduce((F, [R, J]) => (F[R] = D(J, R), F), {});
  }
  function T(M, A) {
    return M.reduce((D, F, R) => (D[F] = A[R], D), {});
  }
  return ya;
}
var wa, Hd;
function gM() {
  if (Hd) return wa;
  Hd = 1;
  let e = vM(), t = rt().uniqueId;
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
var ba, Ud;
function mM() {
  if (Ud) return ba;
  Ud = 1;
  let e = rt();
  ba = {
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
  return ba;
}
var ka, qd;
function Dr() {
  if (qd) return ka;
  qd = 1;
  const { applyWithChunking: e } = rt();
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
var _a, Wd;
function Mv() {
  if (Wd) return _a;
  Wd = 1;
  var e = Mt().Graph, t = Dr().slack;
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
  return _a;
}
var $a, jd;
function yM() {
  if (jd) return $a;
  jd = 1;
  var e = Mv(), t = Dr().slack, n = Dr().longestPath, i = Mt().alg.preorder, o = Mt().alg.postorder, r = rt().simplify;
  $a = s, s.initLowLimValues = u, s.initCutValues = a, s.calcCutValue = c, s.leaveEdge = h, s.enterEdge = p, s.exchangeEdges = g;
  function s(S) {
    S = r(S), n(S);
    var $ = e(S);
    u($), a($, S);
    for (var m, I; m = h($); )
      I = p($, S, m), g($, S, m, I);
  }
  function a(S, $) {
    var m = o(S, S.nodes());
    m = m.slice(0, m.length - 1), m.forEach((I) => l(S, $, I));
  }
  function l(S, $, m) {
    var I = S.node(m), _ = I.parent;
    S.edge(m, _).cutvalue = c(S, $, m);
  }
  function c(S, $, m) {
    var I = S.node(m), _ = I.parent, T = !0, M = $.edge(m, _), A = 0;
    return M || (T = !1, M = $.edge(_, m)), A = M.weight, $.nodeEdges(m).forEach((D) => {
      var F = D.v === m, R = F ? D.w : D.v;
      if (R !== _) {
        var J = F === T, k = $.edge(D).weight;
        if (A += J ? k : -k, y(S, m, R)) {
          var C = S.edge(m, R).cutvalue;
          A += J ? -C : C;
        }
      }
    }), A;
  }
  function u(S, $) {
    arguments.length < 2 && ($ = S.nodes()[0]), d(S, {}, 1, $);
  }
  function d(S, $, m, I, _) {
    var T = m, M = S.node(I);
    return $[I] = !0, S.neighbors(I).forEach((A) => {
      Object.hasOwn($, A) || (m = d(S, $, m, A, I));
    }), M.low = T, M.lim = m++, _ ? M.parent = _ : delete M.parent, m;
  }
  function h(S) {
    return S.edges().find(($) => S.edge($).cutvalue < 0);
  }
  function p(S, $, m) {
    var I = m.v, _ = m.w;
    $.hasEdge(I, _) || (I = m.w, _ = m.v);
    var T = S.node(I), M = S.node(_), A = T, D = !1;
    T.lim > M.lim && (A = M, D = !0);
    var F = $.edges().filter((R) => D === E(S, S.node(R.v), A) && D !== E(S, S.node(R.w), A));
    return F.reduce((R, J) => t($, J) < t($, R) ? J : R);
  }
  function g(S, $, m, I) {
    var _ = m.v, T = m.w;
    S.removeEdge(_, T), S.setEdge(I.v, I.w, {}), u(S), a(S, $), b(S, $);
  }
  function b(S, $) {
    var m = S.nodes().find((_) => !$.node(_).parent), I = i(S, m);
    I = I.slice(1), I.forEach((_) => {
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
  return $a;
}
var Ea, Gd;
function wM() {
  if (Gd) return Ea;
  Gd = 1;
  var e = Dr(), t = e.longestPath, n = Mv(), i = yM();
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
var xa, Yd;
function bM() {
  if (Yd) return xa;
  Yd = 1, xa = e;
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
  return xa;
}
var Sa, Xd;
function kM() {
  if (Xd) return Sa;
  Xd = 1;
  let e = rt();
  Sa = {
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
      let S = s.node(E), $ = S.borderTop ? S.borderTop : E, m = S.borderBottom ? S.borderBottom : E, I = S.borderTop ? c : 2 * c, _ = $ !== m ? 1 : u - d[h] + 1;
      s.setEdge(g, $, {
        weight: I,
        minlen: _,
        nestingEdge: !0
      }), s.setEdge(m, b, {
        weight: I,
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
  return Sa;
}
var Ca, Kd;
function _M() {
  if (Kd) return Ca;
  Kd = 1;
  let e = rt();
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
var Na, Zd;
function $M() {
  if (Zd) return Na;
  Zd = 1, Na = {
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
var Ia, Jd;
function EM() {
  if (Jd) return Ia;
  Jd = 1;
  let e = rt();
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
var Ma, Qd;
function xM() {
  if (Qd) return Ma;
  Qd = 1;
  let e = rt().zipObject;
  Ma = t;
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
  return Ma;
}
var Ta, ef;
function SM() {
  if (ef) return Ta;
  ef = 1, Ta = e;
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
var Oa, tf;
function CM() {
  if (tf) return Oa;
  tf = 1;
  let e = rt();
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
var Aa, nf;
function NM() {
  if (nf) return Aa;
  nf = 1;
  let e = rt();
  Aa = t;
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
  return Aa;
}
var Ra, of;
function IM() {
  if (of) return Ra;
  of = 1;
  let e = SM(), t = CM(), n = NM();
  Ra = i;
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
  return Ra;
}
var Da, rf;
function MM() {
  if (rf) return Da;
  rf = 1;
  let e = Mt().Graph, t = rt();
  Da = n;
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
  return Da;
}
var Pa, sf;
function TM() {
  if (sf) return Pa;
  sf = 1, Pa = e;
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
var La, af;
function OM() {
  if (af) return La;
  af = 1;
  let e = EM(), t = xM(), n = IM(), i = MM(), o = TM(), r = Mt().Graph, s = rt();
  La = a;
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
      let I = t(d, y);
      I < E && (m = 0, S = Object.assign({}, y), E = I);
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
  return La;
}
var Ba, lf;
function AM() {
  if (lf) return Ba;
  lf = 1;
  let e = Mt().Graph, t = rt();
  Ba = {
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
    function $(m, I) {
      let _ = 0, T = 0, M = m.length, A = I[I.length - 1];
      return I.forEach((D, F) => {
        let R = o(y, D), J = R ? y.node(R).order : M;
        (R || D === A) && (I.slice(T, F + 1).forEach((k) => {
          y.predecessors(k).forEach((C) => {
            let x = y.node(C), P = x.order;
            (P < _ || J < P) && !(x.dummy && y.node(k).dummy) && r(S, C, k);
          });
        }), T = F + 1, _ = J);
      }), I;
    }
    return E.length && E.reduce($), S;
  }
  function i(y, E) {
    let S = {};
    function $(I, _, T, M, A) {
      let D;
      t.range(_, T).forEach((F) => {
        D = I[F], y.node(D).dummy && y.predecessors(D).forEach((R) => {
          let J = y.node(R);
          J.dummy && (J.order < M || J.order > A) && r(S, R, D);
        });
      });
    }
    function m(I, _) {
      let T = -1, M, A = 0;
      return _.forEach((D, F) => {
        if (y.node(D).dummy === "border") {
          let R = y.predecessors(D);
          R.length && (M = y.node(R[0]).order, $(_, A, F, T, M), A = F, T = M);
        }
        $(_, A, _.length, M, I.length);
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
    let m = {}, I = {}, _ = {};
    return E.forEach((T) => {
      T.forEach((M, A) => {
        m[M] = M, I[M] = M, _[M] = A;
      });
    }), E.forEach((T) => {
      let M = -1;
      T.forEach((A) => {
        let D = $(A);
        if (D.length) {
          D = D.sort((R, J) => _[R] - _[J]);
          let F = (D.length - 1) / 2;
          for (let R = Math.floor(F), J = Math.ceil(F); R <= J; ++R) {
            let k = D[R];
            I[A] === A && M < _[k] && !s(S, A, k) && (I[k] = A, I[A] = m[A] = m[k], M = _[k]);
          }
        }
      });
    }), { root: m, align: I };
  }
  function l(y, E, S, $, m) {
    let I = {}, _ = c(y, E, S, m), T = m ? "borderLeft" : "borderRight";
    function M(F, R) {
      let J = _.nodes(), k = J.pop(), C = {};
      for (; k; )
        C[k] ? F(k) : (C[k] = !0, J.push(k), J = J.concat(R(k))), k = J.pop();
    }
    function A(F) {
      I[F] = _.inEdges(F).reduce((R, J) => Math.max(R, I[J.v] + _.edge(J)), 0);
    }
    function D(F) {
      let R = _.outEdges(F).reduce((k, C) => Math.min(k, I[C.w] - _.edge(C)), Number.POSITIVE_INFINITY), J = y.node(F);
      R !== Number.POSITIVE_INFINITY && J.borderType !== T && (I[F] = Math.max(I[F], R));
    }
    return M(A, _.predecessors.bind(_)), M(D, _.successors.bind(_)), Object.keys($).forEach((F) => I[F] = I[S[F]]), I;
  }
  function c(y, E, S, $) {
    let m = new e(), I = y.graph(), _ = g(I.nodesep, I.edgesep, $);
    return E.forEach((T) => {
      let M;
      T.forEach((A) => {
        let D = S[A];
        if (m.setNode(D), M) {
          var F = S[M], R = m.edge(F, D);
          m.setEdge(F, D, Math.max(_(y, A, M), R || 0));
        }
        M = A;
      });
    }), m;
  }
  function u(y, E) {
    return Object.values(E).reduce((S, $) => {
      let m = Number.NEGATIVE_INFINITY, I = Number.POSITIVE_INFINITY;
      Object.entries($).forEach(([T, M]) => {
        let A = b(y, T) / 2;
        m = Math.max(M + A, m), I = Math.min(M - A, I);
      });
      const _ = m - I;
      return _ < S[0] && (S = [_, $]), S;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(y, E) {
    let S = Object.values(E), $ = t.applyWithChunking(Math.min, S), m = t.applyWithChunking(Math.max, S);
    ["u", "d"].forEach((I) => {
      ["l", "r"].forEach((_) => {
        let T = I + _, M = y[T];
        if (M === E) return;
        let A = Object.values(M), D = $ - t.applyWithChunking(Math.min, A);
        _ !== "l" && (D = m - t.applyWithChunking(Math.max, A)), D && (y[T] = t.mapValues(M, (F) => F + D));
      });
    });
  }
  function h(y, E) {
    return t.mapValues(y.ul, (S, $) => {
      if (E)
        return y[E.toLowerCase()][$];
      {
        let m = Object.values(y).map((I) => I[$]).sort((I, _) => I - _);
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
        T === "r" && (m = m.map((F) => Object.values(F).reverse()));
        let M = (_ === "u" ? y.predecessors : y.successors).bind(y), A = a(y, m, S, M), D = l(
          y,
          m,
          A.root,
          A.align,
          T === "r"
        );
        T === "r" && (D = t.mapValues(D, (F) => -F)), $[_ + T] = D;
      });
    });
    let I = u(y, $);
    return d($, I), h($, y.graph().align);
  }
  function g(y, E, S) {
    return ($, m, I) => {
      let _ = $.node(m), T = $.node(I), M = 0, A;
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
  return Ba;
}
var Va, uf;
function RM() {
  if (uf) return Va;
  uf = 1;
  let e = rt(), t = AM().positionX;
  Va = n;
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
  return Va;
}
var Fa, cf;
function DM() {
  if (cf) return Fa;
  cf = 1;
  let e = gM(), t = mM(), n = wM(), i = rt().normalizeRanks, o = bM(), r = rt().removeEmptyRanks, s = kM(), a = _M(), l = $M(), c = OM(), u = RM(), d = rt(), h = Mt().Graph;
  Fa = p;
  function p(Z, ie) {
    let ne = ie && ie.debugTiming ? d.time : d.notime;
    ne("layout", () => {
      let Q = ne("  buildLayoutGraph", () => M(Z));
      ne("  runLayout", () => g(Q, ne, ie)), ne("  updateInputGraph", () => b(Z, Q));
    });
  }
  function g(Z, ie, ne) {
    ie("    makeSpaceForEdgeLabels", () => A(Z)), ie("    removeSelfEdges", () => L(Z)), ie("    acyclic", () => e.run(Z)), ie("    nestingGraph.run", () => s.run(Z)), ie("    rank", () => n(d.asNonCompoundGraph(Z))), ie("    injectEdgeLabelProxies", () => D(Z)), ie("    removeEmptyRanks", () => r(Z)), ie("    nestingGraph.cleanup", () => s.cleanup(Z)), ie("    normalizeRanks", () => i(Z)), ie("    assignRankMinMax", () => F(Z)), ie("    removeEdgeLabelProxies", () => R(Z)), ie("    normalize.run", () => t.run(Z)), ie("    parentDummyChains", () => o(Z)), ie("    addBorderSegments", () => a(Z)), ie("    order", () => c(Z, ne)), ie("    insertSelfEdges", () => U(Z)), ie("    adjustCoordinateSystem", () => l.adjust(Z)), ie("    position", () => u(Z)), ie("    positionSelfEdges", () => ee(Z)), ie("    removeBorderNodes", () => P(Z)), ie("    normalize.undo", () => t.undo(Z)), ie("    fixupEdgeLabelCoords", () => C(Z)), ie("    undoCoordinateSystem", () => l.undo(Z)), ie("    translateGraph", () => J(Z)), ie("    assignNodeIntersects", () => k(Z)), ie("    reversePoints", () => x(Z)), ie("    acyclic.undo", () => e.undo(Z));
  }
  function b(Z, ie) {
    Z.nodes().forEach((ne) => {
      let Q = Z.node(ne), X = ie.node(ne);
      Q && (Q.x = X.x, Q.y = X.y, Q.rank = X.rank, ie.children(ne).length && (Q.width = X.width, Q.height = X.height));
    }), Z.edges().forEach((ne) => {
      let Q = Z.edge(ne), X = ie.edge(ne);
      Q.points = X.points, Object.hasOwn(X, "x") && (Q.x = X.x, Q.y = X.y);
    }), Z.graph().width = ie.graph().width, Z.graph().height = ie.graph().height;
  }
  let y = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], E = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, S = ["acyclicer", "ranker", "rankdir", "align"], $ = ["width", "height", "rank"], m = { width: 0, height: 0 }, I = ["minlen", "weight", "width", "height", "labeloffset"], _ = {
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
      te(ne, y),
      d.pick(ne, S)
    )), Z.nodes().forEach((Q) => {
      let X = le(Z.node(Q));
      const q = te(X, $);
      Object.keys(m).forEach((ce) => {
        q[ce] === void 0 && (q[ce] = m[ce]);
      }), ie.setNode(Q, q), ie.setParent(Q, Z.parent(Q));
    }), Z.edges().forEach((Q) => {
      let X = le(Z.edge(Q));
      ie.setEdge(Q, Object.assign(
        {},
        _,
        te(X, I),
        d.pick(X, T)
      ));
    }), ie;
  }
  function A(Z) {
    let ie = Z.graph();
    ie.ranksep /= 2, Z.edges().forEach((ne) => {
      let Q = Z.edge(ne);
      Q.minlen *= 2, Q.labelpos.toLowerCase() !== "c" && (ie.rankdir === "TB" || ie.rankdir === "BT" ? Q.width += Q.labeloffset : Q.height += Q.labeloffset);
    });
  }
  function D(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie);
      if (ne.width && ne.height) {
        let Q = Z.node(ie.v), q = { rank: (Z.node(ie.w).rank - Q.rank) / 2 + Q.rank, e: ie };
        d.addDummyNode(Z, "edge-proxy", q, "_ep");
      }
    });
  }
  function F(Z) {
    let ie = 0;
    Z.nodes().forEach((ne) => {
      let Q = Z.node(ne);
      Q.borderTop && (Q.minRank = Z.node(Q.borderTop).rank, Q.maxRank = Z.node(Q.borderBottom).rank, ie = Math.max(ie, Q.maxRank));
    }), Z.graph().maxRank = ie;
  }
  function R(Z) {
    Z.nodes().forEach((ie) => {
      let ne = Z.node(ie);
      ne.dummy === "edge-proxy" && (Z.edge(ne.e).labelRank = ne.rank, Z.removeNode(ie));
    });
  }
  function J(Z) {
    let ie = Number.POSITIVE_INFINITY, ne = 0, Q = Number.POSITIVE_INFINITY, X = 0, q = Z.graph(), ce = q.marginx || 0, ke = q.marginy || 0;
    function Ae(be) {
      let de = be.x, V = be.y, z = be.width, O = be.height;
      ie = Math.min(ie, de - z / 2), ne = Math.max(ne, de + z / 2), Q = Math.min(Q, V - O / 2), X = Math.max(X, V + O / 2);
    }
    Z.nodes().forEach((be) => Ae(Z.node(be))), Z.edges().forEach((be) => {
      let de = Z.edge(be);
      Object.hasOwn(de, "x") && Ae(de);
    }), ie -= ce, Q -= ke, Z.nodes().forEach((be) => {
      let de = Z.node(be);
      de.x -= ie, de.y -= Q;
    }), Z.edges().forEach((be) => {
      let de = Z.edge(be);
      de.points.forEach((V) => {
        V.x -= ie, V.y -= Q;
      }), Object.hasOwn(de, "x") && (de.x -= ie), Object.hasOwn(de, "y") && (de.y -= Q);
    }), q.width = ne - ie + ce, q.height = X - Q + ke;
  }
  function k(Z) {
    Z.edges().forEach((ie) => {
      let ne = Z.edge(ie), Q = Z.node(ie.v), X = Z.node(ie.w), q, ce;
      ne.points ? (q = ne.points[0], ce = ne.points[ne.points.length - 1]) : (ne.points = [], q = X, ce = Q), ne.points.unshift(d.intersectRect(Q, q)), ne.points.push(d.intersectRect(X, ce));
    });
  }
  function C(Z) {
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
        let ne = Z.node(ie), Q = Z.node(ne.borderTop), X = Z.node(ne.borderBottom), q = Z.node(ne.borderLeft[ne.borderLeft.length - 1]), ce = Z.node(ne.borderRight[ne.borderRight.length - 1]);
        ne.width = Math.abs(ce.x - q.x), ne.height = Math.abs(X.y - Q.y), ne.x = q.x + ne.width / 2, ne.y = Q.y + ne.height / 2;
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
      var Q = 0;
      ne.forEach((X, q) => {
        var ce = Z.node(X);
        ce.order = q + Q, (ce.selfEdges || []).forEach((ke) => {
          d.addDummyNode(Z, "selfedge", {
            width: ke.label.width,
            height: ke.label.height,
            rank: ce.rank,
            order: q + ++Q,
            e: ke.e,
            label: ke.label
          }, "_se");
        }), delete ce.selfEdges;
      });
    });
  }
  function ee(Z) {
    Z.nodes().forEach((ie) => {
      var ne = Z.node(ie);
      if (ne.dummy === "selfedge") {
        var Q = Z.node(ne.e.v), X = Q.x + Q.width / 2, q = Q.y, ce = ne.x - X, ke = Q.height / 2;
        Z.setEdge(ne.e, ne.label), Z.removeNode(ie), ne.label.points = [
          { x: X + 2 * ce / 3, y: q - ke },
          { x: X + 5 * ce / 6, y: q - ke },
          { x: X + ce, y: q },
          { x: X + 5 * ce / 6, y: q + ke },
          { x: X + 2 * ce / 3, y: q + ke }
        ], ne.label.x = ne.x, ne.label.y = ne.y;
      }
    });
  }
  function te(Z, ie) {
    return d.mapValues(d.pick(Z, ie), Number);
  }
  function le(Z) {
    var ie = {};
    return Z && Object.entries(Z).forEach(([ne, Q]) => {
      typeof ne == "string" && (ne = ne.toLowerCase()), ie[ne] = Q;
    }), ie;
  }
  return Fa;
}
var za, df;
function PM() {
  if (df) return za;
  df = 1;
  let e = rt(), t = Mt().Graph;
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
var Ha, ff;
function LM() {
  return ff || (ff = 1, Ha = "1.1.8"), Ha;
}
var Ua, pf;
function BM() {
  return pf || (pf = 1, Ua = {
    graphlib: Mt(),
    layout: DM(),
    debug: PM(),
    util: {
      time: rt().time,
      notime: rt().notime
    },
    version: LM()
  }), Ua;
}
var VM = BM();
const hf = /* @__PURE__ */ tM(VM), qi = 26, vf = 26, FM = 120;
function Tv(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function as(e) {
  if (!fp(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function Ut(e) {
  return as(e) ? Tv(e).filter((t) => t.id !== Wt.id) : jr(e.kind, e.ref).filter((t) => t.id !== Wt.id);
}
function zM(e) {
  return (as(e) ? void 0 : qo(e.kind, e.ref).continuation) || Ut(e)[0]?.id || void 0;
}
function ku(e) {
  return as(e) ? Tv(e).some((t) => t.id === Wt.id) : jr(e.kind, e.ref).some((t) => t.id === Wt.id);
}
function Xt(e) {
  const t = Ut(e);
  return Fh(t, ku(e));
}
function Ov(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function _l(e, t, n, i) {
  const o = e.positions[t];
  return Ov(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function an(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Ov(e.positions[r])) ? Rv(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, s) => {
    o[r.id] = _l(e, r.id, s, i);
  }), o;
}
function HM(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function UM(e, t, n) {
  let i = 1 / 0, o = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const a of t) {
    const l = n[a];
    if (!l) continue;
    i = Math.min(i, l.x), o = Math.min(o, l.y);
    const c = Xt(e.nodes[a]);
    r = Math.max(r, l.x + c.width), s = Math.max(s, l.y + c.height);
  }
  return Number.isFinite(i) || (i = 0, o = 0, r = ri, s = wi), {
    x: i - qi,
    y: o - qi - vf,
    width: r - i + qi * 2,
    height: s - o + qi * 2 + vf
  };
}
function ls(e, t, n) {
  const i = n || HM(e), o = {}, r = [], s = Object.values(e.nodes).filter((a) => Uo(a.kind) || a.kind === "cycle").map((a) => a.id).sort();
  for (const a of s) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (i[a] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === a || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = a, l.push(d);
        for (const h of i[d] || []) u.push(h.target_id);
      }
    }
    l.length && r.push({ id: a, kind: e.nodes[a].kind, members: l, box: UM(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function qM(e, t, n, i, o, r = FM) {
  let s = 1 / 0, a = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = i[t], d = (p, g, b) => {
    const y = Xt(e.nodes[p]);
    s = Math.min(s, g), a = Math.min(a, b), l = Math.max(l, g + y.width), c = Math.max(c, b + y.height);
  };
  u && d(t, u.x, u.y);
  for (const p of n) {
    if (p === o) continue;
    const g = i[p];
    g && d(p, g.x, g.y);
  }
  Number.isFinite(s) || (s = 0, a = 0, l = ri, c = wi);
  const h = o && e.nodes[o] ? Xt(e.nodes[o]) : null;
  return {
    x: s - r,
    y: a - r,
    width: Math.max(l - s + r * 2, h?.width || 0),
    height: Math.max(c - a + r * 2, h?.height || 0)
  };
}
function WM(e, t, n, i = { width: ri, height: wi }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function Av(e, t, n, i) {
  const { containers: o } = ls(e, n, i);
  let r = null;
  for (const s of o) {
    const a = s.box;
    t.x < a.x || t.x > a.x + a.width || t.y < a.y || t.y > a.y + a.height || (!r || a.width * a.height < r.box.width * r.box.height) && (r = s);
  }
  return r?.id ?? null;
}
function jM(e, t) {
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
function Rv(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = jM(e, i).map((p) => {
    const g = new Set(p), b = new hf.graphlib.Graph();
    b.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), b.setDefaultEdgeLabel(() => ({}));
    for (const _ of p) b.setNode(_, Xt(e.nodes[_]));
    const y = /* @__PURE__ */ new Set();
    for (const _ of Object.values(e.edges)) {
      if (!g.has(_.source_id) || !g.has(_.target_id)) continue;
      const T = `${_.source_id}->${_.target_id}`;
      y.has(T) || (y.add(T), b.setEdge(_.source_id, _.target_id));
    }
    hf.layout(b);
    let E = 1 / 0, S = 1 / 0, $ = -1 / 0, m = -1 / 0;
    const I = {};
    for (const _ of p) {
      const T = b.node(_);
      if (!T) continue;
      const M = T.x - T.width / 2, A = T.y - T.height / 2;
      I[_] = { x: M, y: A }, E = Math.min(E, M), S = Math.min(S, A), $ = Math.max($, M + T.width), m = Math.max(m, A + T.height);
    }
    for (const _ of Object.values(I))
      _.x -= E, _.y -= S;
    return { ids: p, local: I, width: $ - E, height: m - S };
  }), s = Math.max(0.01, n?.minZoom || 1), a = Math.max(Ir, (n?.width || 1200) / s - 80), l = Math.max(wi, (n?.height || 800) / s - 80), c = a <= Ir + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(a, l) * 0.04)));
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
const GM = 248, YM = 128, XM = 420, KM = 280;
function ZM(e) {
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
function JM(e, t) {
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
function Dv(e, t, n = "TB", i, o = !1, r = {}) {
  const s = [], a = Object.values(e.nodes), l = an(e, n), c = {};
  for (const _ of Object.values(e.edges)) (c[_.source_id] ||= []).push(_);
  const u = Object.values(e.notes);
  u.forEach((_, T) => {
    if (_.kind !== "frame") return;
    const M = _l(e, _.id, T, {}), A = M.width || _.width || XM, D = M.height || _.height || KM;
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
  const { containers: d } = ls(e, l, c);
  for (const _ of d) {
    const T = e.nodes[_.id];
    s.push({
      id: `__box_${_.id}`,
      type: "wfContainer",
      position: { x: _.box.x, y: _.box.y },
      class: "wf-container-node",
      data: {
        kind: _.kind,
        label: nt(T.title, T.ref),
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
    const M = _l(e, _.id, T, {}), A = M.width || _.width || GM, D = M.height || _.height || YM;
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
    const M = Xt(_);
    h = Math.max(h, T.x + M.width);
  }
  const p = {};
  a.forEach((_) => {
    const T = qo(_.kind, _.ref), M = l[_.id], A = hi(_.kind) ? _.kind : void 0, D = !!A || _.pinned === !0 || !!_.boundary, F = as(_), R = Ut(_), J = ku(_), k = c[_.id] || [], C = k.map((le) => le.source_port || ""), x = J && k.some((le) => Bt(le.source_port)), P = nt(_.title, _.ref), L = t?.node[_.id] || "idle", U = t?.durationMs?.[_.id], ee = U != null ? Hl(U) : void 0, te = n2(_, F);
    p[_.id] = QM(R, A, J, n), s.push({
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
        runDurationLabel: ee,
        outPorts: R,
        failedPort: J,
        failedWired: x,
        wiredPorts: C,
        pinned: D,
        pinnedOutput: r.pinnedOutputIds?.has(_.id) === !0,
        boundaryRole: A,
        direction: n,
        awaitingLabel: "Waiting for review",
        awaitingIcon: "tabler:hourglass",
        answerRoute: L === "awaiting" ? t?.answerRoute?.[_.id] : void 0,
        sub: F ? te : void 0,
        summary: te,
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
    if (Tr(_.source_port, A.kind) === "false" && A.kind === "finish" && M.y - T.y > 150 && Math.abs(T.x - M.x) < 160) {
      const F = E++;
      S.set(_.id, {
        laneX: h + 26 + F * 24,
        landOffset: 18 + F * 8
      });
    }
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [_, T] of y) {
    const M = e.nodes[_];
    if (n !== "TB" || !M || M.kind !== "finish" || T.length < 2) continue;
    const A = [...T].sort((R, J) => {
      const k = S.has(R.id) ? 1 : 0, C = S.has(J.id) ? 1 : 0;
      return k !== C ? k - C : (l[R.source_id]?.y || 0) - (l[J.source_id]?.y || 0);
    }), D = Math.min(34, Math.floor(140 / Math.max(1, A.length - 1))), F = -Math.round((A.length - 1) * D / 2);
    A.forEach((R, J) => {
      $.set(R.id, F + J * D);
    });
  }
  const m = h + 28 + E * 24, I = [];
  for (const _ of b) {
    const T = e.nodes[_.source_id], M = e.nodes[_.target_id], A = Vl(e, _), D = Gr(M), F = Fl(M, D), R = !_.transform && QI(A, D) === "needs-mapping", J = eM(_, D, A), k = nt(T.title, T.ref), C = nt(M.title, M.ref), x = Bt(_.source_port) ? "Failed" : Ut(T).find((ce) => ce.id === (_.source_port || ""))?.label, P = `Connection from ${k}${x ? `, ${x} output` : ""} to ${C}`, L = Tr(_.source_port, M.kind), U = S.get(_.id), ee = `${_.source_id}:${_.source_port || ""}`, te = r.focusPortKey || null, le = r.focusNodeId || (te ? te.split(":")[0] : null), Z = !!te && te === ee, ie = !!le && (_.source_id === le || _.target_id === le), ne = t?.edge[_.id], X = !!t && ne !== "done" && ne !== "active" || !!te && !Z || !te && !!le && !ie, q = Z || !te && ie;
    I.push(eT(
      _,
      t,
      !o && R,
      o ? [] : J.unmappedRequired,
      n,
      {
        sources: p[_.source_id]?.sources,
        targets: p[_.target_id]?.targets
      },
      !o && F,
      P,
      {
        tone: L,
        targetKind: M.kind,
        busX: L === "err" ? m : void 0,
        bypassLaneX: U?.laneX,
        bypassLandOffset: U?.landOffset,
        targetOffset: $.get(_.id),
        runPill: JM(_, t),
        dimmed: X,
        highlighted: q
      }
    ));
  }
  return { flowNodes: s, flowEdges: I };
}
function QM(e, t, n = !1, i = "TB") {
  const o = t === "start" ? [] : i === "LR" || t === "error" ? ["in-left"] : ["in-top"], r = e.length > 1 || (e[0]?.id ?? "") !== "", s = t !== "finish" && t !== "error", a = s ? r ? e.map((l) => l.id) : [i === "LR" ? "out-right" : "out-bottom"] : [];
  return s && n && a.push(Wt.id), { sources: a, targets: o };
}
function gf(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function eT(e, t, n = !1, i = [], o = "TB", r, s = !1, a, l = {}) {
  const c = t?.edge[e.id] === "active", u = t?.edge[e.id] === "done", d = l.tone || Tr(e.source_port, l.targetKind), h = ["wf-edge", `wf-edge--tone-${d}`];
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
      type: xr.ArrowClosed,
      width: 14,
      height: 12,
      color: ZM(d)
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
    p
  ), g;
}
function Pr(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function tT(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function nT(e, t) {
  return dv(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function mf(e, t) {
  const n = Pr(e.key), i = e.type || "any";
  return t.filter((o) => Pr(o.name) === n && gu(o.type, i));
}
function oT(e, t) {
  const n = Pr(e.key);
  return t.some((o) => Pr(o.name) === n) ? "type" : "none";
}
function iT(e, t) {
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
    why: tT({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function rT(e, t, n = "output") {
  const i = bi(t);
  if (!i.length || !go(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = nT(e, n), r = [], s = [];
  for (const l of i) {
    const c = mf(l, o);
    if (c.length === 1) {
      s.push(iT(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : oT(l, o);
      r.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : mf(l, o)).map((d) => d.expr)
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
function sT(e, t) {
  const n = e.nodes[t];
  return n ? jr(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function aT(e, t, n, i = vt) {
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
    return !n.available || !r || !sT(e, r.id) ? null : {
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
function lT(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = an(e, n), { parentOf: s } = ls(e, r), a = t.sourceHandle === "body" ? i : s[i];
  if (!a || s[o] === a || Av(e, r[o], r) === a) return null;
  const l = r[i];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function Lr(e, t, n) {
  const i = e.nodes[t.source], o = e.nodes[t.target], r = Rr(t.sourceHandle) && i?.kind === "start" ? "out" : En(t.sourceHandle), s = Rr(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : En(t.targetHandle), a = {
    source: t.source,
    target: t.target,
    sourceHandle: r,
    targetHandle: s
  };
  if (!Ev(a, Object.values(e.edges))) return null;
  const l = vt(), c = [Yo({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: s
  })], u = lT(e, t, n);
  u && c.push(_t(t.target, u.x, u.y));
  const d = e.nodes[t.source], h = e.nodes[t.target], p = Vl(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let g = Gr(h);
  const b = Hw(p, h);
  b && h && (c.push(Ip(h.id, { config: { ...h.config || {}, output_schema: b } })), g = b);
  const y = rT(p, g, "output"), E = d ? jr(d.kind, d.ref) : [], S = !!d && E.some((m) => m.id === "failed");
  let $ = b ? "adopt-finish" : Fl(h, g) ? "contract-unavailable" : "plain";
  return !b && $ !== "contract-unavailable" && y.status === "auto" ? (c.push(mr(l, { transform: y.transform })), $ = "auto") : !b && $ !== "contract-unavailable" && y.status === "ambiguous" && ($ = "ambiguous"), { edgeId: l, cmds: c, action: $, result: y, sourceId: t.source, targetId: t.target, sourceSchema: p, targetSchema: g, sourceFailureAvailable: S };
}
function uT(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const s = { ...e }, a = [...i, Xo(t)];
  Or(s, a);
  const l = s.nodes[n];
  if (!l || hi(l.kind)) return null;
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
    sourceHandle: zM(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return u ? [...a, ...c.cmds, ...u.cmds] : null;
}
function cT(e, t, n, i) {
  const o = e.edges[t];
  if (!o) return null;
  const r = e.nodes[n.source], s = e.nodes[n.target], a = Rr(n.sourceHandle) && r?.kind === "start" ? "out" : En(n.sourceHandle), l = Rr(n.targetHandle) && (s?.kind === "finish" || s?.kind === "error") ? "in" : En(n.targetHandle);
  if (n.source === o.source_id && n.target === o.target_id && (a || void 0) === (o.source_port || void 0) && (l || void 0) === (o.target_port || void 0))
    return null;
  const c = { ...e.edges };
  delete c[t];
  const u = { ...e, edges: c }, d = Lr(u, n, i);
  return d ? {
    ...d,
    cmds: [Xo(t), ...d.cmds]
  } : null;
}
function dT(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, s = G(null), a = G(""), l = G(null), c = G(null), u = Dl(/* @__PURE__ */ new Map()), d = G(0);
  function h() {
    d.value++;
  }
  function p() {
    return { stroke: s.value === "error" ? "var(--wf-danger)" : s.value === "warn" ? "var(--wf-amber)" : s.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function g(k) {
    if (!Ev(k, Object.values(t.doc.edges)))
      return s.value = "error", a.value = k.source && k.source === k.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const C = t.doc.nodes[k.target || ""], x = Vl(t.doc, { source_id: k.source || "", source_port: k.sourceHandle || void 0 }), P = Gr(C);
    if (Fl(C, P))
      return s.value = "warn", a.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const L = wu(x, P);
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
    const C = Lr(t.doc, k, o.value);
    C && E(C);
  }
  function $(k) {
    if (y(), r.value || !k?.edge?.id || !k?.connection) return;
    const C = cT(t.doc, String(k.edge.id), k.connection, o.value);
    C && E(C);
  }
  function m() {
    c.value = null, h();
  }
  function I() {
    const k = !!c.value || u.size > 0;
    c.value = null, u.clear(), k && h();
  }
  function _(k) {
    const C = c.value;
    if (!C) return;
    const x = aT(t.doc, C, k);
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
    for (const C of [...u.keys()])
      k.has(C) || u.delete(C);
    c.value && !k.has(c.value.id) && (c.value = null);
  }
  function F(k) {
    for (const C of k) {
      const x = String(C.id), P = c.value?.id === x ? "wf-edge--pending" : u.has(x) ? "wf-edge--auto" : "";
      if (!P) continue;
      const L = typeof C.class == "string" ? C.class : "";
      C.class = L ? `${L} ${P}` : P;
    }
  }
  function R() {
    y();
  }
  function J(k) {
    s.value && (l.value = { x: k.clientX, y: k.clientY });
  }
  return je(() => window.addEventListener("pointerup", y)), et(() => window.removeEventListener("pointerup", y)), {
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
    clearIntentOverlays: I,
    acceptPending: _,
    openPendingMapper: T,
    dismissAutoMapped: M,
    openAutoMapped: A,
    pruneIntent: D,
    decorateEdges: F
  };
}
const _u = 28, Pv = 8;
function fT(e, t = _u, n = Pv) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const Lv = 64;
function pT(e, t, n = Lv) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function hT(e, t, n = _u, i = Lv, o = 40) {
  let r = { x: e.x, y: e.y }, s = 0;
  for (; s < o && t.some((a) => pT(r, a, i)); )
    r = { x: r.x + n, y: r.y + n }, s++;
  return r;
}
function vT(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function gT(e, t, n, i = _u, o = 20, r = 24) {
  const s = (a) => !n.some((l) => vT({ ...a, ...t }, l, o));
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
function mT(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function yT(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: s, screenToFlowCoordinate: a } = e, l = G(null);
  function c() {
    try {
      const m = s(), I = l.value?.getBoundingClientRect(), _ = I ? I.width / 2 : 400, T = I ? I.height / 2 : 260;
      return { x: Math.round((_ - m.x) / m.zoom), y: Math.round((T - m.y) / m.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = G(0);
  function d() {
    return Object.values(an(t.doc, n.value));
  }
  function h(m = an(t.doc, n.value)) {
    return Object.entries(m).flatMap(([I, _]) => {
      const T = t.doc.nodes[I];
      if (!T) return [];
      const M = Xt(T);
      return [{ x: _.x, y: _.y, width: M.width, height: M.height }];
    });
  }
  function p() {
    const m = c(), { dx: I, dy: _ } = fT(u.value);
    return u.value = (u.value + 1) % Pv, hT({ x: m.x + I, y: m.y + _ }, d());
  }
  function g(m, I, _ = {}) {
    const T = I ? (u.value = 0, I) : p(), M = vt(), A = [
      Go({
        id: M,
        kind: m.kind,
        title: m.title,
        ref: m.ref
      }),
      _t(M, T.x, T.y)
    ], F = (_.edge ? uT(t.doc, _.edge, M, A, n.value) : null) ?? (_.bodyParent ? [...A, Yo({ id: vt(), source_id: _.bodyParent, target_id: M, source_port: "body" })] : A);
    return i(F), o("node", M), M;
  }
  function b(m) {
    const I = m ? (u.value = 0, m) : p(), _ = vt();
    i([Qa({ id: _, text: "" }), _t(_, I.x, I.y)]), o("note", _);
  }
  function y(m) {
    const I = m ? (u.value = 0, m) : p(), _ = vt();
    i([
      Qa({ id: _, text: "Frame", kind: "frame", color: "slate" }),
      _t(_, I.x, I.y, 420, 280)
    ]), o("note", _);
  }
  ln(iv, (m, I, _, T, M) => {
    t.recordLayoutEcho(m, I, _), i([_t(m, I, _, T, M)]);
  });
  function S(m) {
    m.preventDefault();
    const I = m.dataTransfer?.getData("application/wf-item");
    if (!I) return;
    let _ = { x: 200, y: 160 };
    try {
      _ = a({ x: m.clientX, y: m.clientY });
    } catch {
    }
    if (I === "note:new") {
      b(_);
      return;
    }
    if (I === "frame:new") {
      y(_);
      return;
    }
    const T = r.value.find((R) => R.paletteId === I);
    if (!T) return;
    const M = an(t.doc, n.value), A = Av(t.doc, _, M), D = Xt({ kind: T.kind, title: T.title }), F = A ? _ : gT(_, D, h(M));
    g(T, F, { edge: mT(m.target) ?? void 0, bodyParent: A || void 0 });
  }
  function $(m) {
    m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: g, placeNote: b, placeFrame: y, onDrop: S, onDragOver: $ };
}
const wT = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Bv(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && wT.has(n.toUpperCase());
}
function bT(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Bv(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && !e.shiftKey && (e.key === "c" || e.key === "C") ? "copy" : t && !e.shiftKey && (e.key === "v" || e.key === "V") ? "paste" : t && !e.shiftKey && (e.key === "d" || e.key === "D") ? "duplicate" : t && !e.shiftKey && (e.key === "a" || e.key === "A") ? "select-all" : t && e.key === "Enter" ? "run" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
const kT = [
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
function _T(e, t) {
  if (!e || typeof e != "object") return !1;
  let n = "nodeType" in e && e.nodeType === 3 ? e.parentElement : e;
  for (; n; ) {
    if (n === t) return !1;
    if (n.isContentEditable || typeof n.matches == "function" && n.matches(kT)) return !0;
    if (n.parentElement)
      n = n.parentElement;
    else {
      const i = typeof n.getRootNode == "function" ? n.getRootNode() : null;
      n = i && "host" in i ? i.host : null;
    }
  }
  return !1;
}
function $T(e) {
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
    if (Bv(M)) {
      T.key === "Escape" && (M.blur?.(), E(T));
      return;
    }
    if ((T.key === " " || T.code === "Space") && !T.ctrlKey && !T.metaKey && !T.altKey && !_T(M, b.value)) {
      y.value = !0, E(T);
      return;
    }
    const A = bT({ key: T.key, ctrlKey: T.ctrlKey, metaKey: T.metaKey, shiftKey: T.shiftKey, target: M });
    A === "delete" ? (E(T), t()) : A === "undo" ? (E(T), n("undo")) : A === "redo" ? (E(T), n("redo")) : A === "palette" ? (E(T), i.value = !0, $()) : A === "copy" ? u && (E(T), u()) : A === "paste" ? d && (E(T), d()) : A === "duplicate" ? h && (E(T), h()) : A === "select-all" ? p && (E(T), p()) : A === "run" ? g && (E(T), g()) : A === "fit" ? l && (E(T), l()) : A === "zoom-selection" ? c && o.value && (E(T), c()) : A === "escape" && (s?.() ? E(T) : o.value ? (E(T), r(), b.value?.focus({ preventScroll: !0 })) : a?.() && E(T));
  }
  function I(T) {
    (T.key === " " || T.code === "Space") && (y.value = !1);
  }
  function _() {
    y.value = !1;
  }
  return je(() => {
    window.addEventListener("keyup", I), window.addEventListener("blur", _);
  }), et(() => {
    window.removeEventListener("keyup", I), window.removeEventListener("blur", _);
  }), { rootEl: b, spacePanning: y, onKeyDown: m, onKeyUp: I, focusPaletteSearch: $ };
}
function ET(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: s, rebuild: a, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, h = G(null);
  let p = !1, g = !1, b = { id: "", viewed: !1 }, y = "", E = null;
  function S(de) {
    if (de !== y && (E?.(), E = null, y = de, !!de))
      try {
        const V = Qn(`dataflow:${de}`, () => {
          m();
        });
        typeof V == "function" && (E = V), g = !0;
      } catch {
      }
  }
  function $() {
    S(""), b = { id: "", viewed: !1 }, r.value = null, s.value = [], o.value = gp(), l(), a();
  }
  async function m() {
    const de = b;
    if (de.id) {
      if (p) {
        g = !0;
        return;
      }
      p = !0;
      try {
        const { run: V, nodes: z, errorRouted: O } = await fc(n, de.id);
        if (b !== de) return;
        h.value = V, de.viewed && (r.value = V, s.value = z), o.value = lc(t.doc, z, V.status, O), a(), S(uc(V.status) && V.dataflow_id || ""), !de.viewed && !uc(V.status) && V.status !== "completed" && (c.value = V.error || `Run ${V.status}.`);
      } catch (V) {
        if (b !== de) return;
        de.viewed && !r.value && $(), c.value = We(V, "Couldn’t load this run.");
      } finally {
        p = !1, g && (g = !1, m());
      }
    }
  }
  const I = [];
  try {
    for (const de of [
      Qn(`kickside.thread.${n}`, (V) => {
        Zw(V, n) && m();
      }),
      Qn("@visibility", (V) => {
        V === !0 && m();
      }),
      Qn("@reconnect", () => {
        m();
      })
    ]) typeof de == "function" && I.push(de);
  } catch {
  }
  const _ = G(!1), T = G([]), M = G(!1), A = G("");
  async function D() {
    M.value = !0, A.value = "";
    try {
      const de = await Za(n, 20);
      T.value = de, de.length && !h.value && (h.value = de[0]);
    } catch (de) {
      A.value = We(de, "Couldn’t load runs.");
    } finally {
      M.value = !1;
    }
  }
  async function F() {
    if (!h.value)
      try {
        const de = await Za(n, 1);
        de.length && !h.value && (h.value = de[0]);
      } catch {
      }
  }
  function R() {
    _.value = !_.value, _.value && (C.value = !1, d.value = !1, D());
  }
  function J(de, V = null) {
    return _.value = !1, $(), b = { id: de, viewed: !0 }, r.value = V, u.value = !0, m();
  }
  function k(de) {
    return J(de.run_id, de);
  }
  const C = G(!1), x = G(!1), P = G({}), L = G(0), U = G(""), ee = G(!0), te = W(() => {
    i.value;
    const de = Jw(t.doc);
    return de && t.doc.nodes[de] || null;
  }), le = W(() => {
    const de = te.value;
    return de ? (de.config || {}).input_schema ?? de.input_schema : void 0;
  });
  function Z(de) {
    if (!de || typeof de != "object") return !1;
    const V = de.properties;
    return !!V && typeof V == "object" && Object.keys(V).length > 0;
  }
  const ie = W(() => Z(le.value)), ne = W(() => !x.value && ee.value);
  function Q(de) {
    b.viewed && $(), _.value = !1, d.value = !1, c.value = "", U.value = "", P.value = de, ee.value = !0, L.value++, C.value = !0;
  }
  function X() {
    if (o.value.active) {
      $();
      return;
    }
    Q({});
  }
  function q() {
    C.value = !1;
  }
  async function ce(de) {
    const V = b;
    let z = {};
    try {
      const O = await fc(n, de.run_id);
      O.input && (z = O.input);
    } catch {
    }
    b === V && Q(z);
  }
  function ke(de) {
    P.value = de || {};
  }
  function Ae(de) {
    ee.value = de;
  }
  async function be() {
    const de = {};
    de.input = P.value || {}, U.value = "", x.value = !0;
    const V = b;
    try {
      await e.requireSavedEdits();
      const z = await rb(n, de);
      if (b !== V) return;
      b = { id: z, viewed: !1 }, o.value = lc(t.doc, [], "running"), C.value = !1, a(), await m();
    } catch (z) {
      b === V && (U.value = We(z, "Couldn’t start the run."));
    } finally {
      x.value = !1;
    }
  }
  return et(() => {
    b = { id: "", viewed: !1 }, S("");
    for (const de of I) de();
  }), {
    latestRun: h,
    runsOpen: _,
    runRows: T,
    runsLoading: M,
    runsError: A,
    simOpen: C,
    simBusy: x,
    simInput: P,
    simInputKey: L,
    simError: U,
    simInputValid: ee,
    startInputSchema: le,
    startHasFields: ie,
    canRunSimulate: ne,
    stopRun: $,
    loadRuns: D,
    seedLatestRun: F,
    toggleRuns: R,
    viewRun: k,
    openRun: J,
    openSim: X,
    closeSim: q,
    rerunSameInput: ce,
    onSimInput: ke,
    onSimValid: Ae,
    runSimulate: be
  };
}
function yf(e, t, n = /* @__PURE__ */ new Set()) {
  const i = an(e, t), o = [];
  for (const [r, s] of Object.entries(i)) {
    if (n.has(r)) continue;
    const a = e.nodes[r];
    if (!a) continue;
    const l = Xt(a);
    o.push({
      id: r,
      cx: s.x + l.width / 2,
      cy: s.y + l.height / 2
    });
  }
  return o;
}
function xT(e, t, n, i, o, r = 10) {
  const s = t.x + n.width / 2, a = t.y + n.height / 2;
  let l = null, c = null;
  for (let u = 0; u < o.length; u++) {
    const d = o[u];
    if (d.id !== e && (l === null && Math.abs(s - d.cx) <= r && (l = d.cx * i.zoom + i.x), c === null && Math.abs(a - d.cy) <= r && (c = d.cy * i.zoom + i.y), l !== null && c !== null))
      break;
  }
  return { x: l, y: c };
}
const ST = 48;
function CT(e) {
  return e ? hi(e.kind) || e.pinned === !0 || !!e.boundary : !0;
}
function zo(e) {
  return e === void 0 ? e : JSON.parse(JSON.stringify(e));
}
function Vv(e, t, n, i) {
  const o = [...new Set(n)].filter((h) => !CT(e.nodes[h])), r = [...new Set(i)].filter((h) => !!e.notes[h]);
  if (!o.length && !r.length) return null;
  const s = new Set(o), a = an(e, t), l = {}, c = o.map((h) => {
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
function Fv(e, t = 1) {
  const n = Math.max(1, t) * ST, i = /* @__PURE__ */ new Map(), o = [], r = [], s = [];
  for (const a of e.nodes) {
    const l = vt();
    i.set(a.id, l), r.push(l);
    const c = {
      id: l,
      kind: a.kind,
      title: a.title,
      ref: a.ref,
      config: a.config ? zo(a.config) : void 0
    };
    for (const d of Yr)
      a[d] !== void 0 && (c[d] = zo(a[d]));
    o.push(Go(c));
    const u = e.positions[a.id] || { x: 120, y: 120 };
    o.push(_t(l, u.x + n, u.y + n));
  }
  for (const a of e.notes) {
    const l = vt();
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
      id: vt(),
      source_id: l,
      target_id: c,
      source_port: a.source_port,
      target_port: a.target_port,
      transform: a.transform
    }));
  }
  return { commands: o, newNodeIds: r, newNoteIds: s };
}
function NT(e, t, n, i) {
  const o = Vv(e, t, n, i);
  return o ? Fv(o, 1) : null;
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
function IT(e) {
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
  return Ne([l, u], ([m, I], _) => {
    m && I && i.value && (i.value = !1), _ && _[1] !== I && g();
  }), Ne(i, (m, I) => {
    m && l.value && u.value && (n.value = !1), m !== I && !p && g();
  }), je(() => {
    const m = t.value;
    if (!m || typeof ResizeObserver > "u") return;
    let I = !1;
    const _ = (T) => {
      T <= 0 || (l.value = T <= 1180, c.value = T <= 640, I || (I = !0, c.value && i.value && (i.value = !1)));
    };
    _(m.getBoundingClientRect().width), d = new ResizeObserver((T) => _(T[0]?.contentRect.width || 0)), d.observe(m);
  }), et(() => {
    d?.disconnect(), d = null;
  }), { compact: l, narrow: c, inspectorVisible: u, togglePalette: b, openInspector: y, closeInspector: E, leaveInspectorLevel: S, prepareCanvasAction: $ };
}
const zv = 0.7;
function Hv(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: zv / i, maxZoom: 1 / i, duration: e };
}
function MT(e) {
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
    o.value && e.apply([Ip(o.value.id, _)]);
  }
  function p(_) {
    r.value && e.apply([mr(r.value.id, _)]);
  }
  function g(_) {
    s.value && e.apply([Fb(s.value.id, _)]);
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
        e.readOnly() || !e.doc().nodes[T.id] || (t.value === T.id && c(), e.apply([mc(T.id)]));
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
    _ && (c(), e.apply([yc(_.id)]));
  }
  function I() {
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
      const F = () => {
        if (e.readOnly()) return;
        const R = e.doc(), J = [];
        for (const k of M)
          R.nodes[k.id] && J.push(mc(k.id));
        for (const k of D)
          R.notes[k] && J.push(yc(k));
        c(), J.length && e.apply(J);
      };
      M.length > 1 && e.confirmBatchNodeRemoval ? e.confirmBatchNodeRemoval(M, F) : M.length >= 1 ? e.confirmNodeRemoval(M[0], F) : F();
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
    deleteSelection: I
  };
}
function TT() {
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
function OT(e) {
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
      return Bt(k.source_port) ? pp : ac(t.doc.nodes[k.source_id]);
  }), h = W(() => {
    n.value;
    const k = o.value;
    return k ? Gr(t.doc.nodes[k.target_id], d.value) : void 0;
  }), p = W(() => {
    n.value;
    const k = o.value, C = k ? t.doc.nodes[k.source_id] : null;
    return C ? nt(C.title, C.ref) : "";
  }), g = W(() => {
    n.value;
    const k = o.value, C = k ? t.doc.nodes[k.target_id] : null;
    return C ? nt(C.title, C.ref) : "";
  }), b = W(() => {
    n.value;
    const k = i.value;
    if (!k) return;
    const C = Object.values(t.doc.edges).filter((x) => x.target_id === k.id);
    if (C.length === 1)
      return ac(t.doc.nodes[C[0].source_id]);
  }), y = W(() => {
    n.value;
    const k = i.value;
    if (!k) return null;
    const C = KC(t.doc, k.id);
    if (!C) return null;
    const x = t.doc.nodes[C];
    return nt(x?.title, x?.ref) || "a Condition";
  }), E = W(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), S = W(() => {
    n.value;
    const k = r.value.node;
    for (const C of Object.keys(t.doc.nodes))
      if (k[C] === "failed") return t.doc.nodes[C] || null;
    return null;
  }), $ = W(() => {
    const k = S.value;
    return k ? nt(k.title, k.ref) || "A step" : "";
  }), m = W(() => cc(s.value?.error)), I = W(() => m.value.generic ? "" : m.value.message), _ = W(() => cc(a.value));
  function T() {
    const k = S.value;
    k && (u("node", k.id), c.value = !0);
  }
  const M = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function A(k, C) {
    return `${k} ${C}${k === 1 ? "" : "s"}`;
  }
  const D = W(() => `${A(M.value.nodes, "step")} · ${A(M.value.edges, "connection")}`), F = W(() => (n.value, t.doc.canUndo)), R = W(() => (n.value, t.doc.canRedo)), J = W(() => (n.value, !l.value && M.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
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
    failedReason: I,
    runErrorView: m,
    errorView: _,
    openFailedDetails: T,
    counts: M,
    countLabel: D,
    canUndo: F,
    canRedo: R,
    isEmpty: J
  };
}
const AT = "Set a value or make it an input.", bf = {
  node_config_missing: `This step is missing required configuration. ${AT}`,
  branch_predicate_missing: "Set the condition."
};
function RT(e) {
  if (e.code === "branch_predicate_missing") return bf.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : bf[e.code] || "This step isn’t ready to publish yet.";
}
function DT(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function PT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function LT(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: s, publishIssues: a, rebuild: l, select: c } = e, u = G(!1), d = G(0), h = G(!1);
  async function p() {
    try {
      const E = await _p(n);
      d.value = E.reduce((S, $) => Math.max(S, $.version), 0);
    } catch {
    }
  }
  async function g() {
    if (!(!d.value || h.value)) {
      h.value = !0, o.value = "";
      try {
        const E = await Gl(n);
        Xr(Yl(E.title), E);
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
      await e.requireSavedEdits();
      const E = await lb(n);
      a.value.size && (a.value = /* @__PURE__ */ new Map(), l()), E.version && (d.value = Math.max(d.value, E.version)), r.value = E.version ? `Published version ${E.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", E.version && e.published?.(E.version);
    } catch (E) {
      o.value = We(E, "Couldn’t publish this Workflow.");
      const S = /* @__PURE__ */ new Map();
      if (E instanceof ub) {
        for (const [m, I] of PT(E.issues)) S.set(m, RT(I[0]));
        const $ = DT(E.issues);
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
const BT = "kickside-automation-manager", VT = "Triggers", FT = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", $l = "Publish this Workflow before adding a trigger";
function Uv(e) {
  return Number.isFinite(e) && e > 0;
}
function zT(e, t) {
  return {
    tag: BT,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function HT(e) {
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
    const C = await Op(i.value, t, "Workflow", m, (x) => {
      c.value = x;
    });
    if (!S || k !== E || !n.value) {
      C?.dispose();
      return;
    }
    y = C;
  }
  function m() {
    E++, y?.dispose(), y = null, n.value = !1, h();
  }
  Gn() && et(() => {
    S = !1, E++, y?.dispose(), y = null;
  });
  function I(J = null) {
    u(), o.value || d(J), o.value = !o.value, o.value && (s.value = !1, a.value = !1);
  }
  function _() {
    o.value = !1, h();
  }
  function T(J = null) {
    if (!Uv(l.value)) {
      c.value = `${$l}.`;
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
  function F(J = null) {
    u(), s.value || d(J), b();
  }
  function R() {
    s.value = !1, h();
  }
  return {
    openShare: $,
    closeShare: m,
    toggleHistory: I,
    closeHistory: _,
    openAddTrigger: T,
    closeAddTrigger: M,
    openSim: A,
    closeRunDialog: D,
    toggleRuns: F,
    closeRuns: R
  };
}
function UT(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: s, fitView: a, canvasFitOptions: l } = e;
  function c(p) {
    const g = p.nodes?.length ? p.nodes : [p.node], b = an(t.doc, n.value), { parentOf: y, containers: E } = ls(t.doc, b), S = [];
    for (const $ of g) {
      if (!$) continue;
      let { x: m, y: I } = $.position;
      const _ = y[String($.id)];
      if (_) {
        const T = E.find((M) => M.id === _);
        if (T) {
          const M = qM(t.doc, _, T.members, b, String($.id)), A = t.doc.nodes[String($.id)];
          ({ x: m, y: I } = WM(m, I, M, A ? Xt(A) : void 0));
        }
      }
      t.recordLayoutEcho(String($.id), m, I), S.push(_t(String($.id), m, I));
    }
    r(S);
  }
  async function u(p = t.doc.direction) {
    if (i.value) return;
    await s();
    const g = o.value?.getBoundingClientRect(), b = Rv(t.doc, p, g ? {
      width: g.width,
      height: g.height,
      minZoom: zv
    } : void 0), y = Object.entries(b).map(([E, S]) => _t(E, S.x, S.y));
    p !== t.doc.direction && y.unshift(zb(p)), y.length && await r(y, !0);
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
function qT(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? nt(n.title, n.ref) : "Missing source step", r = i ? nt(i.title, i.ref) : "Missing destination step", s = t.source_port ? t.source_port === Wt.id ? Wt.label : (n ? Ut(n).find((a) => a.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${s} to ${r}`
    };
  });
}
function WT(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: s, onConnect: a } = e, l = G(!1), c = W(() => {
    n.value;
    const y = [];
    for (const E of Object.values(t.doc.nodes)) {
      if (E.kind === "finish" || E.kind === "error") continue;
      const S = nt(E.title, E.ref), $ = Ut(E), m = $.length > 1 || ($[0]?.id ?? "") !== "";
      for (const I of $) {
        const _ = m ? I.id : i.value === "LR" ? "out-right" : "out-bottom";
        y.push({
          key: JSON.stringify([E.id, _]),
          nodeId: E.id,
          handle: _,
          label: `${S} — ${I.label || "Output"}`
        });
      }
      ku(E) && y.push({
        key: JSON.stringify([E.id, Wt.id]),
        nodeId: E.id,
        handle: Wt.id,
        label: `${S} — ${Wt.label}`
      });
    }
    return y;
  }), u = W(() => (n.value, Object.values(t.doc.nodes).filter((y) => y.kind !== "start").map((y) => ({ nodeId: y.id, label: nt(y.title, y.ref) })))), d = W(() => (n.value, qT(t.doc))), h = W(() => i.value === "LR" ? "in-left" : "in-top");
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
const Pt = 8, jT = 196, GT = 148, YT = 196, XT = 132, kf = 264, _f = 344;
function $f(e) {
  if (!e || typeof e != "object" || "touches" in e) return !1;
  const t = e;
  return typeof t.clientX == "number" && typeof t.clientY == "number";
}
function Wi(e, t, n, i) {
  const o = Number.isFinite(e) ? e : Pt, r = Number.isFinite(t) ? t : Pt, s = typeof window < "u" && typeof window.innerWidth == "number" && window.innerWidth > 0 ? window.innerWidth : o + n + Pt, a = typeof window < "u" && typeof window.innerHeight == "number" && window.innerHeight > 0 ? window.innerHeight : r + i + Pt, l = Math.max(Pt, s - n - Pt), c = Math.max(Pt, a - i - Pt);
  return {
    x: Math.max(Pt, Math.min(o, l)),
    y: Math.max(Pt, Math.min(r, c))
  };
}
function Ef(e) {
  if (!e) return;
  const t = e.querySelector('[role="menuitem"]:not(:disabled)');
  t ? t.focus() : e.focus();
}
function KT(e) {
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
  function I(te) {
    t.value || (te.preventDefault(), te.stopPropagation(), p.value = null, y.value = null, S = null, E = { x: te.clientX, y: te.clientY }, h.value = Wi(te.clientX, te.clientY, YT, XT), ze(() => Ef(g.value)));
  }
  function _(te) {
    I(te);
  }
  function T(te) {
    if ($f(te.event)) {
      if (te.node.type === "wfFrame" || te.node.type === "wfNote") {
        I(te.event);
        return;
      }
      if (te.node.type === "wfNode") {
        if (t.value) return;
        te.event.preventDefault(), te.event.stopPropagation(), h.value = null, E = null, y.value = null, S = null, d?.(te.node.id);
        const le = Wi(te.event.clientX, te.event.clientY, jT, GT);
        p.value = { x: le.x, y: le.y, nodeId: te.node.id }, ze(() => Ef(b.value));
      }
    }
  }
  function M() {
    h.value = null, E = null;
  }
  function A() {
    p.value = null;
  }
  function D(te) {
    if (te.key === "Escape") {
      te.preventDefault(), te.stopPropagation(), A(), M();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(te.key)) return;
    const le = te.currentTarget;
    if (!le) return;
    const Z = Array.from(le.querySelectorAll('[role="menuitem"]:not(:disabled)'));
    if (!Z.length) return;
    te.preventDefault(), te.stopPropagation();
    const ne = le.getRootNode()?.activeElement ?? document.activeElement, Q = Z.findIndex((q) => q === ne || q === te.target);
    let X = 0;
    te.key === "ArrowDown" ? X = Q >= 0 ? (Q + 1) % Z.length : 0 : te.key === "ArrowUp" ? X = Q >= 0 ? (Q - 1 + Z.length) % Z.length : Z.length - 1 : te.key === "Home" ? X = 0 : te.key === "End" && (X = Z.length - 1), Z[X]?.focus();
  }
  function F() {
    const te = E || h.value;
    if (!te) return { x: 0, y: 0 };
    const le = o({ x: te.x, y: te.y });
    return { x: Math.round(le.x), y: Math.round(le.y) };
  }
  function R() {
    M(), i.value = !0, l();
  }
  function J() {
    const te = F();
    M(), s(te);
  }
  function k() {
    const te = F();
    M(), a(te);
  }
  function C(te) {
    m = !1, $ = te?.nodeId && te?.handleType === "source" ? { node: te.nodeId, handle: te.handleId ?? void 0 } : null;
  }
  function x(te) {
    m = !0, c(te);
  }
  function P(te) {
    u();
    const le = $;
    if ($ = null, m || !le || t.value || !$f(te)) return;
    const Z = te.target;
    if (!Z || !Z.classList.contains("vue-flow__pane")) return;
    h.value = null, E = null, p.value = null, S = { x: te.clientX, y: te.clientY };
    const ie = Wi(te.clientX, te.clientY, kf, _f);
    y.value = { x: ie.x, y: ie.y, source: le.node, sourceHandle: le.handle };
  }
  function L(te, le) {
    if (t.value) return;
    h.value = null, E = null, p.value = null, S = { x: le.x, y: le.y };
    const Z = Wi(le.x, le.y, kf, _f);
    y.value = { x: Z.x, y: Z.y, edgeId: te };
  }
  function U() {
    y.value = null, S = null;
  }
  function ee(te) {
    const le = y.value, Z = S || le;
    if (!le || !Z) return;
    U();
    const ie = o({ x: Z.x, y: Z.y }), ne = { x: Math.round(ie.x), y: Math.round(ie.y) };
    if (le.edgeId) {
      r(te, ne, { edge: le.edgeId });
      return;
    }
    const Q = r(te, ne);
    le.source && c({ source: le.source, sourceHandle: le.sourceHandle ?? null, target: Q, targetHandle: null });
  }
  return {
    paneMenu: h,
    nodeMenu: p,
    paneMenuEl: g,
    nodeMenuEl: b,
    openPaneMenu: I,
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
    onConnectStart: C,
    onConnect: x,
    onConnectEnd: P,
    closeDropPicker: U,
    dropPickerPick: ee
  };
}
function xf(e, t, n, i, o = 12, r = 14) {
  const s = t.left + n / 2 + o, a = t.right - n / 2 - o, l = s <= a ? Math.min(Math.max(e.left, s), a) : (t.left + t.right) / 2, c = t.top + i + r + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function ZT(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function JT(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function QT(e, t, n, i, o, r = 12, s = 14) {
  const a = [e];
  for (const u of o)
    a.push(
      { left: e.left, top: u.top - r },
      { left: e.left, top: u.bottom + i + s + r },
      { left: u.left - n / 2 - r, top: e.top },
      { left: u.right + n / 2 + r, top: e.top }
    );
  let l = xf(a[0], t, n, i, r, s), c = Number.POSITIVE_INFINITY;
  for (const u of a) {
    const d = xf(u, t, n, i, r, s), h = ZT(d, n, i, s), p = o.reduce((y, E) => y + JT(h, E), 0), g = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, b = p * 1e6 + g;
    b < c && (l = d, c = b);
  }
  return l;
}
function eO(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function tO(e) {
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
  } = e, p = G(null), g = Dl(/* @__PURE__ */ new Map()), b = G(0);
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
    const F = D.computedPosition || D.position, R = D.dimensions || { width: 180, height: 64 };
    return F ? { x: F.x + (R.width || 180) / 2, y: F.y + (R.height || 64) / 2 } : null;
  }
  function m(A) {
    const D = r();
    return n.value.flatMap((F) => {
      const R = o(F.id);
      if (!R) return [];
      const J = R.computedPosition || R.position, k = R.dimensions || { width: 180, height: 64 };
      if (!J) return [];
      const C = A.left + D.x + J.x * D.zoom, x = A.top + D.y + J.y * D.zoom;
      return [{
        left: C,
        top: x,
        right: C + (k.width || 180) * D.zoom,
        bottom: x + (k.height || 64) * D.zoom
      }];
    });
  }
  function I(A, D, F) {
    const R = $(A), J = $(D);
    if (!R || !J) return null;
    const k = i.value?.getBoundingClientRect(), C = r(), x = (R.x + J.x) / 2, P = (R.y + J.y) / 2, L = { left: (k?.left || 0) + C.x + x * C.zoom, top: (k?.top || 0) + C.y + P * C.zoom };
    return k ? {
      ...QT(L, k, F.width, F.height, m(k)),
      maxHeight: Math.max(80, k.height - 24)
    } : { ...L, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const _ = W(() => {
    s.value, a.value, l.value, b.value;
    const A = c.value;
    return A ? I(A.sourceId, A.targetId, p.value || { width: 300, height: 1 }) : null;
  }), T = W(() => {
    s.value, a.value, l.value, b.value;
    const A = [];
    for (const D of u.values()) {
      if (!t.doc.edges[D.id]) continue;
      const F = g.get(D.id), R = I(D.sourceId, D.targetId, F || { width: 300, height: 1 });
      R && A.push({ id: D.id, entry: D, left: R.left, top: R.top, maxHeight: R.maxHeight, placed: !!F });
    }
    return A;
  }), M = W(() => d.value ? eO(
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
function nO(e) {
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
async function oO(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", s = (await vo.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (s && s.success === !1) return { rows: [], error: ut(s.error) || `${e} failed` };
      n.push(...nO(s?.[t]));
      const a = s?.next_offset;
      if (a != null && (typeof a != "number" || !Number.isSafeInteger(a) || a <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = a ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function iO(e) {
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
function rO(e) {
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
const sO = [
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
], aO = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: dt.start.label, subtitle: "Declares the run input", icon: dt.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: dt.finish.label, subtitle: "Declares the successful output", icon: dt.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: dt.error.label, subtitle: "Declares the failed output", icon: dt.error.icon }
], lO = 12;
function uO(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? yu(i) : "Other";
}
function cO(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = uO(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const dO = "Notes";
function fO(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const s of n) o.set(s, []);
  for (const s of e)
    i && !`${s.title} ${s.subtitle} ${s.ref || ""} ${s.kind} ${s.category}`.toLowerCase().includes(i) || (o.has(s.category) || (o.set(s.category, []), r.push(s.category)), o.get(s.category).push(s));
  return r.filter((s) => s === dO || (o.get(s)?.length ?? 0) > 0).map((s) => ({ cat: s, items: o.get(s) || [] }));
}
async function pO() {
  const e = await oO("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(iO).filter((i) => i.id && i.public === !0);
  return Mw(t), { items: [
    ...aO,
    ...t.map(rO),
    ...sO
  ], errors: e.error ? [e.error] : [] };
}
function hO(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: s, loadPublishedState: a, rebuild: l } = e;
  async function c() {
    try {
      const d = await pO();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      r.value = !1;
    }
    await s(!0), a();
  }
  np(c);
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
  }), et(() => {
    for (const d of u)
      try {
        d();
      } catch {
      }
    u = [];
  });
}
const vO = "kickside.wf.pinned_outputs:";
function El(e) {
  return `${vO}${e}`;
}
function qv() {
  try {
    return typeof localStorage < "u" ? localStorage : null;
  } catch {
    return null;
  }
}
function Sf(e) {
  if (!e) return {};
  const t = qv();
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
function gO(e, t) {
  if (!e) return;
  const n = qv();
  if (n)
    try {
      Object.keys(t).length === 0 ? n.removeItem(El(e)) : n.setItem(El(e), JSON.stringify(t));
    } catch {
    }
}
var rn = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(rn || {});
const Wv = function({ dimensions: e, size: t, color: n }) {
  return qe("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, jv = function({ radius: e, color: t }) {
  return qe("circle", { cx: e, cy: e, r: e, fill: t });
};
rn.Lines + "", rn.Dots + "";
const mO = {
  [rn.Dots]: "#81818a",
  [rn.Lines]: "#eee"
}, yO = ["id", "x", "y", "width", "height", "patternTransform"], wO = {
  key: 2,
  height: "100",
  width: "100"
}, bO = ["fill"], kO = ["x", "y", "fill"], _O = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Gv = /* @__PURE__ */ Ce({
  ..._O,
  props: {
    id: {},
    variant: { default: () => rn.Dots },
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
    }), o = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = De(() => e.color || e.patternColor || mO[e.variant || rn.Dots]);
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
            s.variant === f(rn).Lines ? (w(), ue(f(Wv), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === f(rn).Dots ? (w(), ue(f(jv), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : Y("", !0),
            s.bgColor ? (w(), N("svg", wO, [
              v("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, bO)
            ])) : Y("", !0)
          ])
        ], 8, yO)
      ]),
      v("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, kO),
      Ye(s.$slots, "default", { id: o.value })
    ], 4));
  }
}), $O = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, EO = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, xO = {
  type: "button",
  class: "vue-flow__controls-button"
};
function SO(e, t, n, i, o, r) {
  return w(), N("button", xO, [
    Ye(e.$slots, "default")
  ]);
}
const ji = /* @__PURE__ */ EO($O, [["render", SO]]), CO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, NO = /* @__PURE__ */ v("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), IO = [
  NO
];
function MO(e, t) {
  return w(), N("svg", CO, IO);
}
const TO = { render: MO }, OO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, AO = /* @__PURE__ */ v("path", { d: "M0 0h32v4.2H0z" }, null, -1), RO = [
  AO
];
function DO(e, t) {
  return w(), N("svg", OO, RO);
}
const PO = { render: DO }, LO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, BO = /* @__PURE__ */ v("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), VO = [
  BO
];
function FO(e, t) {
  return w(), N("svg", LO, VO);
}
const zO = { render: FO }, HO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, UO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), qO = [
  UO
];
function WO(e, t) {
  return w(), N("svg", HO, qO);
}
const jO = { render: WO }, GO = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, YO = /* @__PURE__ */ v("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), XO = [
  YO
];
function KO(e, t) {
  return w(), N("svg", GO, XO);
}
const ZO = { render: KO }, JO = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, QO = /* @__PURE__ */ Ce({
  ...JO,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => uh.BottomLeft }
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
    return ($, m) => (w(), ue(f(Bh), {
      class: "vue-flow__controls",
      position: $.position
    }, {
      default: ae(() => [
        Ye($.$slots, "top"),
        $.showZoom ? (w(), N(fe, { key: 0 }, [
          Ye($.$slots, "control-zoom-in", {}, () => [
            B(ji, {
              class: "vue-flow__controls-zoomin",
              disabled: g.value,
              onClick: b
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-in", {}, () => [
                  (w(), ue(_n(f(TO))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Ye($.$slots, "control-zoom-out", {}, () => [
            B(ji, {
              class: "vue-flow__controls-zoomout",
              disabled: p.value,
              onClick: y
            }, {
              default: ae(() => [
                Ye($.$slots, "icon-zoom-out", {}, () => [
                  (w(), ue(_n(f(PO))))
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
            default: ae(() => [
              Ye($.$slots, "icon-fit-view", {}, () => [
                (w(), ue(_n(f(zO))))
              ])
            ]),
            _: 3
          })
        ]) : Y("", !0),
        $.showInteractive ? Ye($.$slots, "control-interactive", { key: 2 }, () => [
          $.showInteractive ? (w(), ue(ji, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: S
          }, {
            default: ae(() => [
              h.value ? Ye($.$slots, "icon-unlock", { key: 0 }, () => [
                (w(), ue(_n(f(ZO))))
              ]) : Y("", !0),
              h.value ? Y("", !0) : Ye($.$slots, "icon-lock", { key: 1 }, () => [
                (w(), ue(_n(f(jO))))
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
var eA = { value: () => {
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
function tA(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
lr.prototype = $u.prototype = {
  constructor: lr,
  on: function(e, t) {
    var n = this._, i = tA(e + "", n), o, r = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((o = (e = i[r]).type) && (o = nA(n[o], e.name))) return o;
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
function nA(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Cf(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = eA, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var xl = "http://www.w3.org/1999/xhtml";
const Nf = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: xl,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function us(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Nf.hasOwnProperty(t) ? { space: Nf[t], local: e } : e;
}
function oA(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === xl && t.documentElement.namespaceURI === xl ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function iA(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Yv(e) {
  var t = us(e);
  return (t.local ? iA : oA)(t);
}
function rA() {
}
function Eu(e) {
  return e == null ? rA : function() {
    return this.querySelector(e);
  };
}
function sA(e) {
  typeof e != "function" && (e = Eu(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new bt(i, this._parents);
}
function aA(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function lA() {
  return [];
}
function Xv(e) {
  return e == null ? lA : function() {
    return this.querySelectorAll(e);
  };
}
function uA(e) {
  return function() {
    return aA(e.apply(this, arguments));
  };
}
function cA(e) {
  typeof e == "function" ? e = uA(e) : e = Xv(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (i.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new bt(i, o);
}
function Kv(e) {
  return function() {
    return this.matches(e);
  };
}
function Zv(e) {
  return function(t) {
    return t.matches(e);
  };
}
var dA = Array.prototype.find;
function fA(e) {
  return function() {
    return dA.call(this.children, e);
  };
}
function pA() {
  return this.firstElementChild;
}
function hA(e) {
  return this.select(e == null ? pA : fA(typeof e == "function" ? e : Zv(e)));
}
var vA = Array.prototype.filter;
function gA() {
  return Array.from(this.children);
}
function mA(e) {
  return function() {
    return vA.call(this.children, e);
  };
}
function yA(e) {
  return this.selectAll(e == null ? gA : mA(typeof e == "function" ? e : Zv(e)));
}
function wA(e) {
  typeof e != "function" && (e = Kv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new bt(i, this._parents);
}
function Jv(e) {
  return new Array(e.length);
}
function bA() {
  return new bt(this._enter || this._groups.map(Jv), this._parents);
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
function kA(e) {
  return function() {
    return e;
  };
}
function _A(e, t, n, i, o, r) {
  for (var s = 0, a, l = t.length, c = r.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = r[s], i[s] = a) : n[s] = new Br(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function $A(e, t, n, i, o, r, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (h[a] = p = s.call(l, l.__data__, a, t) + "", c.has(p) ? o[a] = l : c.set(p, l));
  for (a = 0; a < d; ++a)
    p = s.call(e, r[a], a, r) + "", (l = c.get(p)) ? (i[a] = l, l.__data__ = r[a], c.delete(p)) : n[a] = new Br(e, r[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(h[a]) === l && (o[a] = l);
}
function EA(e) {
  return e.__data__;
}
function xA(e, t) {
  if (!arguments.length) return Array.from(this, EA);
  var n = t ? $A : _A, i = this._parents, o = this._groups;
  typeof e != "function" && (e = kA(e));
  for (var r = o.length, s = new Array(r), a = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = SA(e.call(u, u && u.__data__, c, i)), g = p.length, b = a[c] = new Array(g), y = s[c] = new Array(g), E = l[c] = new Array(h);
    n(u, d, b, y, E, p, t);
    for (var S = 0, $ = 0, m, I; S < g; ++S)
      if (m = b[S]) {
        for (S >= $ && ($ = S + 1); !(I = y[$]) && ++$ < g; ) ;
        m._next = I || null;
      }
  }
  return s = new bt(s, i), s._enter = a, s._exit = l, s;
}
function SA(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function CA() {
  return new bt(this._exit || this._groups.map(Jv), this._parents);
}
function NA(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function IA(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, s = Math.min(o, r), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = a[l] = new Array(d), p, g = 0; g < d; ++g)
      (p = c[g] || u[g]) && (h[g] = p);
  for (; l < o; ++l)
    a[l] = n[l];
  return new bt(a, this._parents);
}
function MA() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], s; --o >= 0; )
      (s = i[o]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function TA(e) {
  e || (e = OA);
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
function OA(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function AA() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function RA() {
  return Array.from(this);
}
function DA() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var s = i[o];
      if (s) return s;
    }
  return null;
}
function PA() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function LA() {
  return !this.node();
}
function BA(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, s = o.length, a; r < s; ++r)
      (a = o[r]) && e.call(a, a.__data__, r, o);
  return this;
}
function VA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function FA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function zA(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function HA(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function UA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function qA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function WA(e, t) {
  var n = us(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? FA : VA : typeof t == "function" ? n.local ? qA : UA : n.local ? HA : zA)(n, t));
}
function Qv(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function jA(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function GA(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function YA(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function XA(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? jA : typeof t == "function" ? YA : GA)(e, t, n ?? "")) : po(this.node(), e);
}
function po(e, t) {
  return e.style.getPropertyValue(t) || Qv(e).getComputedStyle(e, null).getPropertyValue(t);
}
function KA(e) {
  return function() {
    delete this[e];
  };
}
function ZA(e, t) {
  return function() {
    this[e] = t;
  };
}
function JA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function QA(e, t) {
  return arguments.length > 1 ? this.each((t == null ? KA : typeof t == "function" ? JA : ZA)(e, t)) : this.node()[e];
}
function eg(e) {
  return e.trim().split(/^|\s+/);
}
function xu(e) {
  return e.classList || new tg(e);
}
function tg(e) {
  this._node = e, this._names = eg(e.getAttribute("class") || "");
}
tg.prototype = {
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
function ng(e, t) {
  for (var n = xu(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function og(e, t) {
  for (var n = xu(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function eR(e) {
  return function() {
    ng(this, e);
  };
}
function tR(e) {
  return function() {
    og(this, e);
  };
}
function nR(e, t) {
  return function() {
    (t.apply(this, arguments) ? ng : og)(this, e);
  };
}
function oR(e, t) {
  var n = eg(e + "");
  if (arguments.length < 2) {
    for (var i = xu(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? nR : t ? eR : tR)(n, t));
}
function iR() {
  this.textContent = "";
}
function rR(e) {
  return function() {
    this.textContent = e;
  };
}
function sR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function aR(e) {
  return arguments.length ? this.each(e == null ? iR : (typeof e == "function" ? sR : rR)(e)) : this.node().textContent;
}
function lR() {
  this.innerHTML = "";
}
function uR(e) {
  return function() {
    this.innerHTML = e;
  };
}
function cR(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function dR(e) {
  return arguments.length ? this.each(e == null ? lR : (typeof e == "function" ? cR : uR)(e)) : this.node().innerHTML;
}
function fR() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function pR() {
  return this.each(fR);
}
function hR() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function vR() {
  return this.each(hR);
}
function gR(e) {
  var t = typeof e == "function" ? e : Yv(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function mR() {
  return null;
}
function yR(e, t) {
  var n = typeof e == "function" ? e : Yv(e), i = t == null ? mR : typeof t == "function" ? t : Eu(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function wR() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function bR() {
  return this.each(wR);
}
function kR() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function _R() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function $R(e) {
  return this.select(e ? _R : kR);
}
function ER(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function xR(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function SR(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function CR(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function NR(e, t, n) {
  return function() {
    var i = this.__on, o, r = xR(t);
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
function IR(e, t, n) {
  var i = SR(e + ""), o, r = i.length, s;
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
  for (a = t ? NR : CR, o = 0; o < r; ++o) this.each(a(i[o], t, n));
  return this;
}
function ig(e, t, n) {
  var i = Qv(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function MR(e, t) {
  return function() {
    return ig(this, e, t);
  };
}
function TR(e, t) {
  return function() {
    return ig(this, e, t.apply(this, arguments));
  };
}
function OR(e, t) {
  return this.each((typeof t == "function" ? TR : MR)(e, t));
}
function* AR() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, s; o < r; ++o)
      (s = i[o]) && (yield s);
}
var rg = [null];
function bt(e, t) {
  this._groups = e, this._parents = t;
}
function ki() {
  return new bt([[document.documentElement]], rg);
}
function RR() {
  return this;
}
bt.prototype = ki.prototype = {
  constructor: bt,
  select: sA,
  selectAll: cA,
  selectChild: hA,
  selectChildren: yA,
  filter: wA,
  data: xA,
  enter: bA,
  exit: CA,
  join: NA,
  merge: IA,
  selection: RR,
  order: MA,
  sort: TA,
  call: AA,
  nodes: RA,
  node: DA,
  size: PA,
  empty: LA,
  each: BA,
  attr: WA,
  style: XA,
  property: QA,
  classed: oR,
  text: aR,
  html: dR,
  raise: pR,
  lower: vR,
  append: gR,
  insert: yR,
  remove: bR,
  clone: $R,
  datum: ER,
  on: IR,
  dispatch: OR,
  [Symbol.iterator]: AR
};
function $n(e) {
  return typeof e == "string" ? new bt([[document.querySelector(e)]], [document.documentElement]) : new bt([[e]], rg);
}
function DR(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function wn(e, t) {
  if (e = DR(e), t === void 0 && (t = e.currentTarget), t) {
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
function PR(e) {
  var t = e.document.documentElement, n = $n(e).on("dragstart.drag", Cl, Sl);
  "onselectstart" in t ? n.on("selectstart.drag", Cl, Sl) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function LR(e, t) {
  var n = e.document.documentElement, i = $n(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Cl, Sl), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Su(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function sg(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function _i() {
}
var ci = 0.7, Vr = 1 / ci, so = "\\s*([+-]?\\d+)\\s*", di = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Gt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", BR = /^#([0-9a-f]{3,8})$/, VR = new RegExp(`^rgb\\(${so},${so},${so}\\)$`), FR = new RegExp(`^rgb\\(${Gt},${Gt},${Gt}\\)$`), zR = new RegExp(`^rgba\\(${so},${so},${so},${di}\\)$`), HR = new RegExp(`^rgba\\(${Gt},${Gt},${Gt},${di}\\)$`), UR = new RegExp(`^hsl\\(${di},${Gt},${Gt}\\)$`), qR = new RegExp(`^hsla\\(${di},${Gt},${Gt},${di}\\)$`), If = {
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
  hex: Mf,
  // Deprecated! Use color.formatHex.
  formatHex: Mf,
  formatHex8: WR,
  formatHsl: jR,
  formatRgb: Tf,
  toString: Tf
});
function Mf() {
  return this.rgb().formatHex();
}
function WR() {
  return this.rgb().formatHex8();
}
function jR() {
  return ag(this).formatHsl();
}
function Tf() {
  return this.rgb().formatRgb();
}
function fi(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = BR.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Of(t) : n === 3 ? new mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Gi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Gi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = VR.exec(e)) ? new mt(t[1], t[2], t[3], 1) : (t = FR.exec(e)) ? new mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = zR.exec(e)) ? Gi(t[1], t[2], t[3], t[4]) : (t = HR.exec(e)) ? Gi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = UR.exec(e)) ? Df(t[1], t[2] / 100, t[3] / 100, 1) : (t = qR.exec(e)) ? Df(t[1], t[2] / 100, t[3] / 100, t[4]) : If.hasOwnProperty(e) ? Of(If[e]) : e === "transparent" ? new mt(NaN, NaN, NaN, 0) : null;
}
function Of(e) {
  return new mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Gi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new mt(e, t, n, i);
}
function GR(e) {
  return e instanceof _i || (e = fi(e)), e ? (e = e.rgb(), new mt(e.r, e.g, e.b, e.opacity)) : new mt();
}
function Nl(e, t, n, i) {
  return arguments.length === 1 ? GR(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Su(mt, Nl, sg(_i, {
  brighter(e) {
    return e = e == null ? Vr : Math.pow(Vr, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ci : Math.pow(ci, e), new mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new mt(zn(this.r), zn(this.g), zn(this.b), Fr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Af,
  // Deprecated! Use color.formatHex.
  formatHex: Af,
  formatHex8: YR,
  formatRgb: Rf,
  toString: Rf
}));
function Af() {
  return `#${Ln(this.r)}${Ln(this.g)}${Ln(this.b)}`;
}
function YR() {
  return `#${Ln(this.r)}${Ln(this.g)}${Ln(this.b)}${Ln((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Rf() {
  const e = Fr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${zn(this.r)}, ${zn(this.g)}, ${zn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Fr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function zn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Ln(e) {
  return e = zn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Df(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new It(e, t, n, i);
}
function ag(e) {
  if (e instanceof It) return new It(e.h, e.s, e.l, e.opacity);
  if (e instanceof _i || (e = fi(e)), !e) return new It();
  if (e instanceof It) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), s = NaN, a = r - o, l = (r + o) / 2;
  return a ? (t === r ? s = (n - i) / a + (n < i) * 6 : n === r ? s = (i - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + o : 2 - r - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new It(s, a, l, e.opacity);
}
function XR(e, t, n, i) {
  return arguments.length === 1 ? ag(e) : new It(e, t, n, i ?? 1);
}
function It(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Su(It, XR, sg(_i, {
  brighter(e) {
    return e = e == null ? Vr : Math.pow(Vr, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ci : Math.pow(ci, e), new It(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new mt(
      qa(e >= 240 ? e - 240 : e + 120, o, i),
      qa(e, o, i),
      qa(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new It(Pf(this.h), Yi(this.s), Yi(this.l), Fr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Fr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Pf(this.h)}, ${Yi(this.s) * 100}%, ${Yi(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Pf(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Yi(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function qa(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const lg = (e) => () => e;
function KR(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function ZR(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function JR(e) {
  return (e = +e) == 1 ? ug : function(t, n) {
    return n - t ? ZR(t, n, e) : lg(isNaN(t) ? n : t);
  };
}
function ug(e, t) {
  var n = t - e;
  return n ? KR(e, n) : lg(isNaN(e) ? t : e);
}
const Lf = (function e(t) {
  var n = JR(t);
  function i(o, r) {
    var s = n((o = Nl(o)).r, (r = Nl(r)).r), a = n(o.g, r.g), l = n(o.b, r.b), c = ug(o.opacity, r.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function kn(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var Il = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Wa = new RegExp(Il.source, "g");
function QR(e) {
  return function() {
    return e;
  };
}
function eD(e) {
  return function(t) {
    return e(t) + "";
  };
}
function tD(e, t) {
  var n = Il.lastIndex = Wa.lastIndex = 0, i, o, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (i = Il.exec(e)) && (o = Wa.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (i = i[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: kn(i, o) })), n = Wa.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? eD(l[0].x) : QR(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) a[(d = l[u]).i] = d.x(c);
    return a.join("");
  });
}
var Bf = 180 / Math.PI, Ml = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function cg(e, t, n, i, o, r) {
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
var Xi;
function nD(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ml : cg(t.a, t.b, t.c, t.d, t.e, t.f);
}
function oD(e) {
  return e == null || (Xi || (Xi = document.createElementNS("http://www.w3.org/2000/svg", "g")), Xi.setAttribute("transform", e), !(e = Xi.transform.baseVal.consolidate())) ? Ml : (e = e.matrix, cg(e.a, e.b, e.c, e.d, e.e, e.f));
}
function dg(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push("translate(", null, t, null, n);
      g.push({ i: b - 4, x: kn(c, d) }, { i: b - 2, x: kn(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function s(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: kn(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function a(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: kn(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, g) {
    if (c !== d || u !== h) {
      var b = p.push(o(p) + "scale(", null, ",", null, ")");
      g.push({ i: b - 4, x: kn(c, d) }, { i: b - 2, x: kn(u, h) });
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
var iD = dg(nD, "px, ", "px)", "deg)"), rD = dg(oD, ", ", ")", ")"), sD = 1e-12;
function Vf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function aD(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function lD(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const uD = (function e(t, n, i) {
  function o(r, s) {
    var a = r[0], l = r[1], c = r[2], u = s[0], d = s[1], h = s[2], p = u - a, g = d - l, b = p * p + g * g, y, E;
    if (b < sD)
      E = Math.log(h / c) / t, y = function(T) {
        return [
          a + T * p,
          l + T * g,
          c * Math.exp(t * T * E)
        ];
      };
    else {
      var S = Math.sqrt(b), $ = (h * h - c * c + i * b) / (2 * c * n * S), m = (h * h - c * c - i * b) / (2 * h * n * S), I = Math.log(Math.sqrt($ * $ + 1) - $), _ = Math.log(Math.sqrt(m * m + 1) - m);
      E = (_ - I) / t, y = function(T) {
        var M = T * E, A = Vf(I), D = c / (n * S) * (A * lD(t * M + I) - aD(I));
        return [
          a + D * p,
          l + D * g,
          c * A / Vf(t * M + I)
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
var ho = 0, Do = 0, No = 0, fg = 1e3, zr, Po, Hr = 0, jn = 0, cs = 0, pi = typeof performance == "object" && performance.now ? performance : Date, pg = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Cu() {
  return jn || (pg(cD), jn = pi.now() + cs);
}
function cD() {
  jn = 0;
}
function Ur() {
  this._call = this._time = this._next = null;
}
Ur.prototype = hg.prototype = {
  constructor: Ur,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Cu() : +n) + (t == null ? 0 : +t), !this._next && Po !== this && (Po ? Po._next = this : zr = this, Po = this), this._call = e, this._time = n, Tl();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Tl());
  }
};
function hg(e, t, n) {
  var i = new Ur();
  return i.restart(e, t, n), i;
}
function dD() {
  Cu(), ++ho;
  for (var e = zr, t; e; )
    (t = jn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --ho;
}
function Ff() {
  jn = (Hr = pi.now()) + cs, ho = Do = 0;
  try {
    dD();
  } finally {
    ho = 0, pD(), jn = 0;
  }
}
function fD() {
  var e = pi.now(), t = e - Hr;
  t > fg && (cs -= t, Hr = e);
}
function pD() {
  for (var e, t = zr, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : zr = n);
  Po = e, Tl(i);
}
function Tl(e) {
  if (!ho) {
    Do && (Do = clearTimeout(Do));
    var t = e - jn;
    t > 24 ? (e < 1 / 0 && (Do = setTimeout(Ff, e - pi.now() - cs)), No && (No = clearInterval(No))) : (No || (Hr = pi.now(), No = setInterval(fD, fg)), ho = 1, pg(Ff));
  }
}
function zf(e, t, n) {
  var i = new Ur();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var hD = $u("start", "end", "cancel", "interrupt"), vD = [], vg = 0, Hf = 1, Ol = 2, ur = 3, Uf = 4, Al = 5, cr = 6;
function ds(e, t, n, i, o, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  gD(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: hD,
    tween: vD,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: vg
  });
}
function Nu(e, t) {
  var n = At(e, t);
  if (n.state > vg) throw new Error("too late; already scheduled");
  return n;
}
function Zt(e, t) {
  var n = At(e, t);
  if (n.state > ur) throw new Error("too late; already running");
  return n;
}
function At(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function gD(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = hg(r, 0, n.time);
  function r(c) {
    n.state = Hf, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, d, h, p;
    if (n.state !== Hf) return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === ur) return zf(s);
        p.state === Uf ? (p.state = cr, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = cr, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (zf(function() {
      n.state === ur && (n.state = Uf, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = Ol, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ol) {
      for (n.state = ur, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Al, 1), d = -1, h = o.length; ++d < h; )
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
function mD(e) {
  return this.each(function() {
    dr(this, e);
  });
}
function yD(e, t) {
  var n, i;
  return function() {
    var o = Zt(this, e), r = o.tween;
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
function wD(e, t, n) {
  var i, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var r = Zt(this, e), s = r.tween;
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
function bD(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = At(this.node(), n).tween, o = 0, r = i.length, s; o < r; ++o)
      if ((s = i[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? yD : wD)(n, e, t));
}
function Iu(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Zt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return At(o, i).value[t];
  };
}
function gg(e, t) {
  var n;
  return (typeof t == "number" ? kn : t instanceof fi ? Lf : (n = fi(t)) ? (t = n, Lf) : tD)(e, t);
}
function kD(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function _D(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function $D(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function ED(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function xD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function SD(e, t, n) {
  var i, o, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a)));
  };
}
function CD(e, t) {
  var n = us(e), i = n === "transform" ? rD : gg;
  return this.attrTween(e, typeof t == "function" ? (n.local ? SD : xD)(n, i, Iu(this, "attr." + e, t)) : t == null ? (n.local ? _D : kD)(n) : (n.local ? ED : $D)(n, i, t));
}
function ND(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function ID(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function MD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && ID(e, r)), n;
  }
  return o._value = t, o;
}
function TD(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && ND(e, r)), n;
  }
  return o._value = t, o;
}
function OD(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = us(e);
  return this.tween(n, (i.local ? MD : TD)(i, t));
}
function AD(e, t) {
  return function() {
    Nu(this, e).delay = +t.apply(this, arguments);
  };
}
function RD(e, t) {
  return t = +t, function() {
    Nu(this, e).delay = t;
  };
}
function DD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? AD : RD)(t, e)) : At(this.node(), t).delay;
}
function PD(e, t) {
  return function() {
    Zt(this, e).duration = +t.apply(this, arguments);
  };
}
function LD(e, t) {
  return t = +t, function() {
    Zt(this, e).duration = t;
  };
}
function BD(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? PD : LD)(t, e)) : At(this.node(), t).duration;
}
function VD(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Zt(this, e).ease = t;
  };
}
function FD(e) {
  var t = this._id;
  return arguments.length ? this.each(VD(t, e)) : At(this.node(), t).ease;
}
function zD(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Zt(this, e).ease = n;
  };
}
function HD(e) {
  if (typeof e != "function") throw new Error();
  return this.each(zD(this._id, e));
}
function UD(e) {
  typeof e != "function" && (e = Kv(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], s = r.length, a = i[o] = [], l, c = 0; c < s; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && a.push(l);
  return new dn(i, this._parents, this._name, this._id);
}
function qD(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), s = new Array(i), a = 0; a < r; ++a)
    for (var l = t[a], c = n[a], u = l.length, d = s[a] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; a < i; ++a)
    s[a] = t[a];
  return new dn(s, this._parents, this._name, this._id);
}
function WD(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function jD(e, t, n) {
  var i, o, r = WD(t) ? Nu : Zt;
  return function() {
    var s = r(this, e), a = s.on;
    a !== i && (o = (i = a).copy()).on(t, n), s.on = o;
  };
}
function GD(e, t) {
  var n = this._id;
  return arguments.length < 2 ? At(this.node(), n).on.on(e) : this.each(jD(n, e, t));
}
function YD(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function XD() {
  return this.on("end.remove", YD(this._id));
}
function KD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Eu(e));
  for (var i = this._groups, o = i.length, r = new Array(o), s = 0; s < o; ++s)
    for (var a = i[s], l = a.length, c = r[s] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = a[h]) && (d = e.call(u, u.__data__, h, a)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, ds(c[h], t, n, h, c, At(u, n)));
  return new dn(r, this._parents, t, n);
}
function ZD(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Xv(e));
  for (var i = this._groups, o = i.length, r = [], s = [], a = 0; a < o; ++a)
    for (var l = i[a], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, g = At(u, n), b = 0, y = h.length; b < y; ++b)
          (p = h[b]) && ds(p, t, n, b, h, g);
        r.push(h), s.push(u);
      }
  return new dn(r, s, t, n);
}
var JD = ki.prototype.constructor;
function QD() {
  return new JD(this._groups, this._parents);
}
function e3(e, t) {
  var n, i, o;
  return function() {
    var r = po(this, e), s = (this.style.removeProperty(e), po(this, e));
    return r === s ? null : r === n && s === i ? o : o = t(n = r, i = s);
  };
}
function mg(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function t3(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var s = po(this, e);
    return s === o ? null : s === i ? r : r = t(i = s, n);
  };
}
function n3(e, t, n) {
  var i, o, r;
  return function() {
    var s = po(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), po(this, e))), s === l ? null : s === i && l === o ? r : (o = l, r = t(i = s, a));
  };
}
function o3(e, t) {
  var n, i, o, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = Zt(this, e), c = l.on, u = l.value[r] == null ? a || (a = mg(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(s, o = u), l.on = i;
  };
}
function i3(e, t, n) {
  var i = (e += "") == "transform" ? iD : gg;
  return t == null ? this.styleTween(e, e3(e, i)).on("end.style." + e, mg(e)) : typeof t == "function" ? this.styleTween(e, n3(e, i, Iu(this, "style." + e, t))).each(o3(this._id, e)) : this.styleTween(e, t3(e, i, t), n).on("end.style." + e, null);
}
function r3(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function s3(e, t, n) {
  var i, o;
  function r() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && r3(e, s, n)), i;
  }
  return r._value = t, r;
}
function a3(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, s3(e, t, n ?? ""));
}
function l3(e) {
  return function() {
    this.textContent = e;
  };
}
function u3(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function c3(e) {
  return this.tween("text", typeof e == "function" ? u3(Iu(this, "text", e)) : l3(e == null ? "" : e + ""));
}
function d3(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function f3(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && d3(o)), t;
  }
  return i._value = e, i;
}
function p3(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, f3(e));
}
function h3() {
  for (var e = this._name, t = this._id, n = yg(), i = this._groups, o = i.length, r = 0; r < o; ++r)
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
  return new dn(i, this._parents, e, n);
}
function v3() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Zt(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var g3 = 0;
function dn(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function yg() {
  return ++g3;
}
var tn = ki.prototype;
dn.prototype = {
  constructor: dn,
  select: KD,
  selectAll: ZD,
  selectChild: tn.selectChild,
  selectChildren: tn.selectChildren,
  filter: UD,
  merge: qD,
  selection: QD,
  transition: h3,
  call: tn.call,
  nodes: tn.nodes,
  node: tn.node,
  size: tn.size,
  empty: tn.empty,
  each: tn.each,
  on: GD,
  attr: CD,
  attrTween: OD,
  style: i3,
  styleTween: a3,
  text: c3,
  textTween: p3,
  remove: XD,
  tween: bD,
  delay: DD,
  duration: BD,
  ease: FD,
  easeVarying: HD,
  end: v3,
  [Symbol.iterator]: tn[Symbol.iterator]
};
function m3(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var y3 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: m3
};
function w3(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function b3(e) {
  var t, n;
  e instanceof dn ? (t = e._id, e = e._name) : (t = yg(), (n = y3).time = Cu(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var s = i[r], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && ds(l, e, t, c, s, n || w3(l, t));
  return new dn(i, this._parents, e, t);
}
ki.prototype.interrupt = mD;
ki.prototype.transition = b3;
const Ki = (e) => () => e;
function k3(e, {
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
function sn(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
sn.prototype = {
  constructor: sn,
  scale: function(e) {
    return e === 1 ? this : new sn(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new sn(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Mu = new sn(1, 0, 0);
sn.prototype;
function ja(e) {
  e.stopImmediatePropagation();
}
function Io(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function _3(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function $3() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function qf() {
  return this.__zoom || Mu;
}
function E3(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function x3() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function S3(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function C3() {
  var e = _3, t = $3, n = S3, i = E3, o = x3, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = uD, c = $u("start", "zoom", "end"), u, d, h, p = 500, g = 150, b = 0, y = 10;
  function E(k) {
    k.property("__zoom", qf).on("wheel.zoom", M, { passive: !1 }).on("mousedown.zoom", A).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", F).on("touchmove.zoom", R).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(k, C, x, P) {
    var L = k.selection ? k.selection() : k;
    L.property("__zoom", qf), k !== L ? I(k, C, x, P) : L.interrupt().each(function() {
      _(this, arguments).event(P).start().zoom(null, typeof C == "function" ? C.apply(this, arguments) : C).end();
    });
  }, E.scaleBy = function(k, C, x, P) {
    E.scaleTo(k, function() {
      var L = this.__zoom.k, U = typeof C == "function" ? C.apply(this, arguments) : C;
      return L * U;
    }, x, P);
  }, E.scaleTo = function(k, C, x, P) {
    E.transform(k, function() {
      var L = t.apply(this, arguments), U = this.__zoom, ee = x == null ? m(L) : typeof x == "function" ? x.apply(this, arguments) : x, te = U.invert(ee), le = typeof C == "function" ? C.apply(this, arguments) : C;
      return n($(S(U, le), ee, te), L, s);
    }, x, P);
  }, E.translateBy = function(k, C, x, P) {
    E.transform(k, function() {
      return n(this.__zoom.translate(
        typeof C == "function" ? C.apply(this, arguments) : C,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), s);
    }, null, P);
  }, E.translateTo = function(k, C, x, P, L) {
    E.transform(k, function() {
      var U = t.apply(this, arguments), ee = this.__zoom, te = P == null ? m(U) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(Mu.translate(te[0], te[1]).scale(ee.k).translate(
        typeof C == "function" ? -C.apply(this, arguments) : -C,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), U, s);
    }, P, L);
  };
  function S(k, C) {
    return C = Math.max(r[0], Math.min(r[1], C)), C === k.k ? k : new sn(C, k.x, k.y);
  }
  function $(k, C, x) {
    var P = C[0] - x[0] * k.k, L = C[1] - x[1] * k.k;
    return P === k.x && L === k.y ? k : new sn(k.k, P, L);
  }
  function m(k) {
    return [(+k[0][0] + +k[1][0]) / 2, (+k[0][1] + +k[1][1]) / 2];
  }
  function I(k, C, x, P) {
    k.on("start.zoom", function() {
      _(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      _(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var L = this, U = arguments, ee = _(L, U).event(P), te = t.apply(L, U), le = x == null ? m(te) : typeof x == "function" ? x.apply(L, U) : x, Z = Math.max(te[1][0] - te[0][0], te[1][1] - te[0][1]), ie = L.__zoom, ne = typeof C == "function" ? C.apply(L, U) : C, Q = l(ie.invert(le).concat(Z / ie.k), ne.invert(le).concat(Z / ne.k));
      return function(X) {
        if (X === 1) X = ne;
        else {
          var q = Q(X), ce = Z / q[2];
          X = new sn(ce, le[0] - q[0] * ce, le[1] - q[1] * ce);
        }
        ee.zoom(null, X);
      };
    });
  }
  function _(k, C, x) {
    return !x && k.__zooming || new T(k, C);
  }
  function T(k, C) {
    this.that = k, this.args = C, this.active = 0, this.sourceEvent = null, this.extent = t.apply(k, C), this.taps = 0;
  }
  T.prototype = {
    event: function(k) {
      return k && (this.sourceEvent = k), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(k, C) {
      return this.mouse && k !== "mouse" && (this.mouse[1] = C.invert(this.mouse[0])), this.touch0 && k !== "touch" && (this.touch0[1] = C.invert(this.touch0[0])), this.touch1 && k !== "touch" && (this.touch1[1] = C.invert(this.touch1[0])), this.that.__zoom = C, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(k) {
      var C = $n(this.that).datum();
      c.call(
        k,
        this.that,
        new k3(k, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: c
        }),
        C
      );
    }
  };
  function M(k, ...C) {
    if (!e.apply(this, arguments)) return;
    var x = _(this, C).event(k), P = this.__zoom, L = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, i.apply(this, arguments)))), U = wn(k);
    if (x.wheel)
      (x.mouse[0][0] !== U[0] || x.mouse[0][1] !== U[1]) && (x.mouse[1] = P.invert(x.mouse[0] = U)), clearTimeout(x.wheel);
    else {
      if (P.k === L) return;
      x.mouse = [U, P.invert(U)], dr(this), x.start();
    }
    Io(k), x.wheel = setTimeout(ee, g), x.zoom("mouse", n($(S(P, L), x.mouse[0], x.mouse[1]), x.extent, s));
    function ee() {
      x.wheel = null, x.end();
    }
  }
  function A(k, ...C) {
    if (h || !e.apply(this, arguments)) return;
    var x = k.currentTarget, P = _(this, C, !0).event(k), L = $n(k.view).on("mousemove.zoom", le, !0).on("mouseup.zoom", Z, !0), U = wn(k, x), ee = k.clientX, te = k.clientY;
    PR(k.view), ja(k), P.mouse = [U, this.__zoom.invert(U)], dr(this), P.start();
    function le(ie) {
      if (Io(ie), !P.moved) {
        var ne = ie.clientX - ee, Q = ie.clientY - te;
        P.moved = ne * ne + Q * Q > b;
      }
      P.event(ie).zoom("mouse", n($(P.that.__zoom, P.mouse[0] = wn(ie, x), P.mouse[1]), P.extent, s));
    }
    function Z(ie) {
      L.on("mousemove.zoom mouseup.zoom", null), LR(ie.view, P.moved), Io(ie), P.event(ie).end();
    }
  }
  function D(k, ...C) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, P = wn(k.changedTouches ? k.changedTouches[0] : k, this), L = x.invert(P), U = x.k * (k.shiftKey ? 0.5 : 2), ee = n($(S(x, U), P, L), t.apply(this, C), s);
      Io(k), a > 0 ? $n(this).transition().duration(a).call(I, ee, P, k) : $n(this).call(E.transform, ee, P, k);
    }
  }
  function F(k, ...C) {
    if (e.apply(this, arguments)) {
      var x = k.touches, P = x.length, L = _(this, C, k.changedTouches.length === P).event(k), U, ee, te, le;
      for (ja(k), ee = 0; ee < P; ++ee)
        te = x[ee], le = wn(te, this), le = [le, this.__zoom.invert(le), te.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== le[2] && (L.touch1 = le, L.taps = 0) : (L.touch0 = le, U = !0, L.taps = 1 + !!u);
      u && (u = clearTimeout(u)), U && (L.taps < 2 && (d = le[0], u = setTimeout(function() {
        u = null;
      }, p)), dr(this), L.start());
    }
  }
  function R(k, ...C) {
    if (this.__zooming) {
      var x = _(this, C).event(k), P = k.changedTouches, L = P.length, U, ee, te, le;
      for (Io(k), U = 0; U < L; ++U)
        ee = P[U], te = wn(ee, this), x.touch0 && x.touch0[2] === ee.identifier ? x.touch0[0] = te : x.touch1 && x.touch1[2] === ee.identifier && (x.touch1[0] = te);
      if (ee = x.that.__zoom, x.touch1) {
        var Z = x.touch0[0], ie = x.touch0[1], ne = x.touch1[0], Q = x.touch1[1], X = (X = ne[0] - Z[0]) * X + (X = ne[1] - Z[1]) * X, q = (q = Q[0] - ie[0]) * q + (q = Q[1] - ie[1]) * q;
        ee = S(ee, Math.sqrt(X / q)), te = [(Z[0] + ne[0]) / 2, (Z[1] + ne[1]) / 2], le = [(ie[0] + Q[0]) / 2, (ie[1] + Q[1]) / 2];
      } else if (x.touch0) te = x.touch0[0], le = x.touch0[1];
      else return;
      x.zoom("touch", n($(ee, te, le), x.extent, s));
    }
  }
  function J(k, ...C) {
    if (this.__zooming) {
      var x = _(this, C).event(k), P = k.changedTouches, L = P.length, U, ee;
      for (ja(k), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), U = 0; U < L; ++U)
        ee = P[U], x.touch0 && x.touch0[2] === ee.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === ee.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0) x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (ee = wn(ee, this), Math.hypot(d[0] - ee[0], d[1] - ee[1]) < y)) {
        var te = $n(this).on("dblclick.zoom");
        te && te.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(k) {
    return arguments.length ? (i = typeof k == "function" ? k : Ki(+k), E) : i;
  }, E.filter = function(k) {
    return arguments.length ? (e = typeof k == "function" ? k : Ki(!!k), E) : e;
  }, E.touchable = function(k) {
    return arguments.length ? (o = typeof k == "function" ? k : Ki(!!k), E) : o;
  }, E.extent = function(k) {
    return arguments.length ? (t = typeof k == "function" ? k : Ki([[+k[0][0], +k[0][1]], [+k[1][0], +k[1][1]]]), E) : t;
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
const wg = Symbol("MiniMapSlots"), N3 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], I3 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, M3 = /* @__PURE__ */ Ce({
  ...I3,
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
    const n = e, i = Tt(wg), o = Rl(), r = De(() => o.style ?? {});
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
    return (d, h) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (w(), N(fe, { key: 0 }, [
      f(i)[`node-${n.type}`] ? (w(), ue(_n(f(i)[`node-${n.type}`]), Ew(Ho({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (w(), N("rect", Ho({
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
      }), null, 16, N3))
    ], 64)) : Y("", !0);
  }
}), T3 = ["width", "height", "viewBox", "aria-labelledby"], O3 = ["id"], A3 = ["d", "fill", "stroke", "stroke-width"], R3 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, D3 = /* @__PURE__ */ Ce({
  ...R3,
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
    const n = rp(), i = Rl(), o = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: h, d3Zoom: p, getNodesInitialized: g } = Ue(), b = G();
    ln(wg, n);
    const y = De(() => {
      var L;
      return e.width ?? ((L = i.style) == null ? void 0 : L.width) ?? o;
    }), E = De(() => {
      var L;
      return e.height ?? ((L = i.style) == null ? void 0 : L.height) ?? r;
    }), S = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", $ = W(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), m = W(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), I = W(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), _ = W(() => ou(g.value.filter((L) => !L.hidden))), T = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), M = W(
      () => g.value && g.value.length ? Hx(_.value, T.value) : T.value
    ), A = W(() => {
      const L = M.value.width / y.value, U = M.value.height / E.value;
      return Math.max(L, U);
    }), D = W(() => {
      const L = A.value * y.value, U = A.value * E.value, ee = e.offsetScale * A.value;
      return {
        offset: ee,
        x: M.value.x - (L - M.value.width) / 2 - ee,
        y: M.value.y - (U - M.value.height) / 2 - ee,
        width: L + ee * 2,
        height: U + ee * 2
      };
    }), F = W(() => !D.value.x || !D.value.y ? "" : `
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
          const U = $n(b.value), ee = (Z) => {
            if (Z.sourceEvent.type !== "wheel" || !h.value || !p.value)
              return;
            const ie = Z.sourceEvent.ctrlKey && ii() ? 10 : 1, ne = -Z.sourceEvent.deltaY * (Z.sourceEvent.deltaMode === 1 ? 0.05 : Z.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Q = l.value.zoom * 2 ** (ne * ie);
            p.value.scaleTo(h.value, Q);
          }, te = (Z) => {
            if (Z.sourceEvent.type !== "mousemove" || !h.value || !p.value)
              return;
            const ie = A.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ne = {
              x: l.value.x - Z.sourceEvent.movementX * ie,
              y: l.value.y - Z.sourceEvent.movementY * ie
            }, Q = [
              [0, 0],
              [u.value.width, u.value.height]
            ], X = Mu.translate(ne.x, ne.y).scale(l.value.zoom), q = p.value.constrain()(X, Q, c.value);
            p.value.transform(h.value, q);
          }, le = C3().wheelDelta((Z) => dl(Z) * (e.zoomStep / 10)).on("zoom", e.pannable ? te : () => {
          }).on("zoom.wheel", e.zoomable ? ee : () => {
          });
          U.call(le), L(() => {
            U.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function R(L) {
      const [U, ee] = wn(L);
      t("click", { event: L, position: { x: U, y: ee } });
    }
    function J(L, U) {
      const ee = { event: L, node: U, connectedEdges: Rn([U], a.value) };
      d.miniMapNodeClick(ee), t("nodeClick", ee);
    }
    function k(L, U) {
      const ee = { event: L, node: U, connectedEdges: Rn([U], a.value) };
      d.miniMapNodeDoubleClick(ee), t("nodeDblclick", ee);
    }
    function C(L, U) {
      const ee = { event: L, node: U, connectedEdges: Rn([U], a.value) };
      d.miniMapNodeMouseEnter(ee), t("nodeMouseenter", ee);
    }
    function x(L, U) {
      const ee = { event: L, node: U, connectedEdges: Rn([U], a.value) };
      d.miniMapNodeMouseMove(ee), t("nodeMousemove", ee);
    }
    function P(L, U) {
      const ee = { event: L, node: U, connectedEdges: Rn([U], a.value) };
      d.miniMapNodeMouseLeave(ee), t("nodeMouseleave", ee);
    }
    return (L, U) => (w(), ue(f(Bh), {
      position: L.position,
      class: $e(["vue-flow__minimap", { pannable: L.pannable, zoomable: L.zoomable }])
    }, {
      default: ae(() => [
        (w(), N("svg", {
          ref_key: "el",
          ref: b,
          width: y.value,
          height: E.value,
          viewBox: [D.value.x, D.value.y, D.value.width, D.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(s)}`,
          onClick: R
        }, [
          L.ariaLabel ? (w(), N("title", {
            key: 0,
            id: `vue-flow__minimap-${f(s)}`
          }, j(L.ariaLabel), 9, O3)) : Y("", !0),
          (w(!0), N(fe, null, Te(f(g), (ee) => (w(), ue(M3, {
            id: ee.id,
            key: ee.id,
            f: "",
            position: ee.computedPosition,
            dimensions: ee.dimensions,
            selected: ee.selected,
            dragging: ee.dragging,
            style: Ge(ee.style),
            class: $e(I.value(ee)),
            color: $.value(ee),
            "border-radius": L.nodeBorderRadius,
            "stroke-color": m.value(ee),
            "stroke-width": L.nodeStrokeWidth,
            "shape-rendering": f(S),
            type: ee.type,
            hidden: ee.hidden,
            onClick: (te) => J(te, ee),
            onDblclick: (te) => k(te, ee),
            onMouseenter: (te) => C(te, ee),
            onMousemove: (te) => x(te, ee),
            onMouseleave: (te) => P(te, ee)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          v("path", {
            class: "vue-flow__minimap-mask",
            d: F.value,
            fill: L.maskColor,
            stroke: L.maskStrokeColor,
            "stroke-width": L.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, A3)
        ], 8, T3))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), P3 = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, L3 = { class: "wf-palette-scroll" }, B3 = {
  key: 0,
  class: "wf-palette-loading"
}, V3 = ["id"], F3 = { class: "wf-palette-ico wf-palette-ico--note" }, z3 = { class: "wf-palette-ico wf-palette-ico--note" }, H3 = { class: "wf-palette-count" }, U3 = ["id"], q3 = { class: "wf-palette-count" }, W3 = { class: "wf-palette-item-body" }, j3 = { class: "wf-palette-item-t" }, G3 = {
  key: 0,
  class: "wf-palette-item-s"
}, Y3 = /* @__PURE__ */ Ce({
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
    const l = W(() => fO(n.items, o.value, Tw));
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
      const I = h($, m), _ = new Set(d.value);
      _.has(I) ? _.delete(I) : _.add(I), d.value = _;
    }
    function b($) {
      if ($.items.length < lO)
        return $.items.map((I) => ({ kind: "item", key: I.paletteId, item: I }));
      const m = [];
      for (const I of cO($.items)) {
        const _ = p($.cat, I.module);
        if (m.push({ kind: "sub", key: `s:${I.module}`, module: I.module, count: I.items.length, open: _ }), _) for (const T of I.items) m.push({ kind: "item", key: `${I.module}:${T.paletteId}`, item: T });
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
    return ($, m) => (w(), N("div", P3, [
      B(f(wp), { class: "wf-palette-search" }, {
        default: ae(() => [
          B(f(bp), null, {
            default: ae(() => [
              B(f(se), {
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
      v("div", L3, [
        e.loading ? (w(), N("div", B3, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          m[3] || (m[3] = v("span", null, "Loading the catalog…", -1))
        ])) : Y("", !0),
        (w(!0), N(fe, null, Te(e.loading ? [] : l.value, (I) => (w(), N("div", {
          key: I.cat,
          class: "wf-palette-group"
        }, [
          I.cat === "Notes" ? (w(), N(fe, { key: 0 }, [
            B(f(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(I.cat),
              "aria-controls": u(I.cat),
              onClick: (_) => c(I.cat)
            }, {
              default: ae(() => [
                B(f(se), {
                  icon: a(I.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                m[4] || (m[4] = v("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(I.cat) ? (w(), N("div", {
              key: 0,
              id: u(I.cat)
            }, [
              B(f(we), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[1] || (m[1] = (_) => i("place-note")),
                onDragstart: E
              }, {
                default: ae(() => [
                  v("span", F3, [
                    B(f(se), {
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
              a(I.cat) ? (w(), ue(f(we), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: m[2] || (m[2] = (_) => i("place-frame")),
                onDragstart: S
              }, {
                default: ae(() => [
                  v("span", z3, [
                    B(f(se), {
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
            ], 8, V3)) : Y("", !0)
          ], 64)) : (w(), N(fe, { key: 1 }, [
            B(f(we), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": a(I.cat),
              "aria-controls": u(I.cat),
              onClick: (_) => c(I.cat)
            }, {
              default: ae(() => [
                B(f(se), {
                  icon: a(I.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, j(I.cat), 1),
                v("span", H3, j(I.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            a(I.cat) ? (w(), N("div", {
              key: 0,
              id: u(I.cat)
            }, [
              (w(!0), N(fe, null, Te(b(I), (_) => (w(), N(fe, {
                key: _.key
              }, [
                _.kind === "sub" ? (w(), ue(f(we), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": _.open,
                  onClick: (T) => g(I.cat, _.module)
                }, {
                  default: ae(() => [
                    B(f(se), {
                      icon: _.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    v("span", null, j(_.module), 1),
                    v("span", q3, j(_.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (w(), ue(f(we), {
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
                      class: $e(["wf-palette-ico", `wf-palette-ico--${_.item.kind}`])
                    }, [
                      B(f(se), {
                        icon: _.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    v("span", W3, [
                      v("span", j3, j(_.item.title), 1),
                      _.item.subtitle ? (w(), N("span", G3, j(_.item.subtitle), 1)) : Y("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, U3)) : Y("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (w(), ue(f(Xe), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: ae(() => [
            ye(" Some catalogs couldn’t load. " + j(e.errors[0]), 1)
          ]),
          _: 1
        })) : Y("", !0)
      ])
    ]));
  }
});
function X3(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const K3 = {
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
function Z3(e, t = []) {
  const n = new Map(t.map((r) => [r.engine_node_id, r]));
  function i(r) {
    const s = /* @__PURE__ */ new Set();
    let a = n.get(r);
    for (; a && !s.has(a.engine_node_id); ) {
      s.add(a.engine_node_id);
      const l = a.title.trim();
      if (l && !_v(l)) return l;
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
    let l = K3[r.type] || "Activity recorded";
    if (r.type === "node.updated") {
      const c = typeof a.status == "string" ? a.status : "", u = Qw(c);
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
const J3 = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, Q3 = { class: "wf-run-section-h" }, eP = {
  key: 0,
  class: "wf-panel-note"
}, tP = {
  key: 2,
  class: "wf-panel-hint"
}, nP = {
  key: 3,
  class: "wf-timeline-list"
}, oP = ["title", "onClick"], iP = { class: "wf-timeline-head" }, rP = { class: "wf-timeline-type" }, sP = { class: "wf-timeline-when" }, aP = { class: "wf-timeline-outcome" }, lP = {
  key: 1,
  class: "wf-timeline-static"
}, uP = { class: "wf-timeline-head" }, cP = { class: "wf-timeline-type" }, dP = { class: "wf-timeline-when" }, fP = { class: "wf-timeline-outcome" }, pP = /* @__PURE__ */ Ce({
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
        const u = c ? 0 : a.value?.next_offset ?? 0, d = await sb(n.workflowId, n.runId, 100, u);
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
    }), (c, u) => (w(), N("section", J3, [
      v("div", Q3, [
        B(f(se), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        u[2] || (u[2] = v("span", null, "Timeline", -1))
      ]),
      u[5] || (u[5] = v("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      o.value ? (w(), N("div", eP, [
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
          ye(j(s.value) + " ", 1),
          B(f(we), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: u[0] || (u[0] = (d) => l())
          })
        ]),
        _: 1
      })) : a.value?.events.length ? (w(), N("ol", nP, [
        (w(!0), N(fe, null, Te(f(Z3)(a.value.events, e.nodeHeaders), (d) => (w(), N("li", {
          key: d.key,
          class: $e(["wf-timeline-event", { "is-link": !!d.defNodeId }])
        }, [
          d.defNodeId ? (w(), N("button", {
            key: 0,
            type: "button",
            class: "wf-timeline-btn",
            title: `Focus ${d.title} on canvas`,
            onClick: (h) => i("select-node", d.defNodeId)
          }, [
            v("div", iP, [
              v("span", rP, j(d.title), 1),
              B(f(se), {
                icon: "tabler:focus-2",
                class: "wf-timeline-go",
                "aria-hidden": "true"
              })
            ]),
            v("span", sP, j(f(Yt)(d.occurredAt)), 1),
            v("p", aP, j(d.outcome), 1)
          ], 8, oP)) : (w(), N("div", lP, [
            v("div", uP, [
              v("span", cP, j(d.title), 1)
            ]),
            v("span", dP, j(f(Yt)(d.occurredAt)), 1),
            v("p", fP, j(d.outcome), 1)
          ]))
        ], 2))), 128))
      ])) : (w(), N("p", tP, "No activity was recorded for this run.")),
      a.value?.next_offset != null ? (w(), ue(f(we), {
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
}), hP = { class: "wf-panel wf-panel--run" }, vP = { class: "wf-panel-hdr wf-panel-hdr--run" }, gP = { class: "wf-panel-how" }, mP = { key: 0 }, yP = { class: "wf-run-actions" }, wP = { class: "wf-run-actions" }, bP = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, kP = { class: "wf-panel-label" }, _P = {
  key: 0,
  class: "wf-run-status"
}, $P = {
  key: 0,
  class: "wf-run-timing"
}, EP = {
  key: 1,
  class: "wf-run-actions"
}, xP = {
  key: 2,
  class: "wf-panel-note"
}, SP = {
  key: 0,
  class: "wf-run-fail"
}, CP = { class: "wf-run-fail-h" }, NP = {
  key: 0,
  class: "wf-run-fail-code"
}, IP = {
  key: 1,
  class: "wf-run-fail-note"
}, MP = {
  key: 1,
  class: "wf-pin-bar"
}, TP = { class: "wf-pin-bar-txt" }, OP = { key: 0 }, AP = {
  key: 5,
  class: "wf-run-trace"
}, RP = { class: "wf-run-section-h" }, DP = { class: "wf-panel-hint" }, PP = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, LP = { key: 0 }, BP = {
  key: 1,
  class: "wf-run-tool-id"
}, VP = {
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
      const C = c(k);
      return a.value[d(k)] || u(C.title) || u(C.name) || "Tool";
    }
    function p(k) {
      return u(c(k).name);
    }
    async function g(k, C) {
      const x = [...new Set(k.flatMap((P) => P.toolCalls.map(d).filter(Boolean)))];
      if (x.length)
        try {
          const { data: P } = await vo.get(`/api/v1/agents/tools?ids=${encodeURIComponent(x.join(","))}`);
          if (C !== l) return;
          const L = {}, U = Array.isArray(P?.tools) ? P.tools : [];
          for (const ee of U) {
            const te = u(ee?.id), le = u(ee?.title);
            te && le && (L[te] = le);
          }
          a.value = L;
        } catch {
        }
    }
    async function b() {
      const k = ++l;
      r.value = null, a.value = {}, s.value = "";
      const C = n.node;
      if (o.value = !!C, !!C)
        try {
          const x = await ql(n.workflowId, n.run.run_id, C.id), P = mp(x, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (k !== l) return;
          r.value = P, g(P.agentActions, k);
        } catch {
          k === l && (s.value = "Couldn’t load this step’s data.");
        } finally {
          k === l && (o.value = !1);
        }
    }
    Ne([() => n.run.run_id, () => n.node?.id, () => n.nodeStatus], b, { immediate: !0 }), et(() => {
      l++;
    }), je(() => {
      Wr("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const y = W(() => nt(n.node?.title, n.node?.ref) || "Step"), E = W(() => {
      const k = r.value?.timing.durationMs;
      return k != null ? Hl(k) : "";
    }), S = W(() => {
      const k = r.value?.output;
      return k ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), $ = W(() => {
      const k = r.value;
      return !!k && (k.input != null || S.value != null || k.error != null || k.agentActions.length > 0);
    }), m = W(() => {
      const k = n.run.step_data_retention_days, C = Date.parse(n.run.finished_at ?? "");
      return k != null && Number.isFinite(C) && Date.now() - C > k * 864e5;
    }), I = W(() => {
      const k = r.value;
      return k ? k.dataUnavailable || m.value && !$.value : !1;
    }), _ = W(() => S.value != null), T = W(() => Lo(n.run.flow_ref?.version ?? 0)), M = G("overview"), A = G(!1), D = G("");
    function F(k) {
      const C = hr(k);
      return C === "ok" ? "success" : C === "error" ? "danger" : "info";
    }
    function R() {
      n.answerRoute && up.navigate(n.answerRoute);
    }
    async function J() {
      if (!A.value) {
        A.value = !0, D.value = "";
        try {
          Xr(X3(n.run.run_id), await ab(n.workflowId, n.run.run_id));
        } catch {
          D.value = "Couldn’t download the run details. Try again.";
        } finally {
          A.value = !1;
        }
      }
    }
    return (k, C) => (w(), N("aside", hP, [
      B(f(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: C[0] || (C[0] = (x) => i("close"))
      }, {
        default: ae(() => [
          B(f(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      v("div", vP, [
        B(f(se), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        C[6] || (C[6] = v("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      v("p", gP, [
        B(f($t), {
          class: "wf-run-status-tag",
          severity: F(f(Wo)(e.run)),
          value: f(ao)(f(Wo)(e.run))
        }, null, 8, ["severity", "value"]),
        B(f($t), {
          class: "wf-run-version-tag",
          severity: T.value.kind === "published" ? "secondary" : "warn",
          value: T.value.label,
          title: T.value.title
        }, null, 8, ["severity", "value", "title"]),
        v("span", null, [
          ye(" Run " + j(f(vr)(e.run.run_id)) + " · started " + j(f(Yt)(e.run.started_at)), 1),
          e.run.finished_at ? (w(), N("span", mP, " · finished " + j(f(Yt)(e.run.finished_at)), 1)) : Y("", !0),
          C[7] || (C[7] = ye(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      v("div", yP, [
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: C[1] || (C[1] = (x) => i("rerun"))
        }, {
          default: ae(() => [
            B(f(se), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            C[8] || (C[8] = v("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: C[2] || (C[2] = (x) => i("exit-run"))
        }, {
          default: ae(() => [
            B(f(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            C[9] || (C[9] = v("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      v("div", wP, [
        B(f(we), {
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
            C[10] || (C[10] = v("span", null, "Download run details", -1))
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
          ye(j(D.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      B(f(vb), {
        value: M.value,
        "onUpdate:value": C[3] || (C[3] = (x) => M.value = x),
        class: "wf-run-tabs"
      }, {
        default: ae(() => [
          B(f(hb), { "aria-label": "Run inspector sections" }, {
            default: ae(() => [
              B(f(hc), { value: "overview" }, {
                default: ae(() => [...C[11] || (C[11] = [
                  ye("Overview", -1)
                ])]),
                _: 1
              }),
              B(f(hc), { value: "timeline" }, {
                default: ae(() => [...C[12] || (C[12] = [
                  ye("Timeline", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["value"]),
      M.value === "timeline" ? (w(), ue(pP, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders,
        onSelectNode: C[4] || (C[4] = (x) => i("select-node", x))
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (w(), N(fe, { key: 3 }, [
        v("div", kP, j(y.value), 1),
        e.nodeStatus ? (w(), N("p", _P, [
          B(f($t), {
            class: "wf-run-status-tag",
            severity: F(e.nodeStatus),
            value: f(ao)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          E.value ? (w(), N("span", $P, [
            B(f(se), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            ye(j(E.value), 1)
          ])) : Y("", !0)
        ])) : Y("", !0),
        e.nodeStatus === "awaiting" && e.answerRoute ? (w(), N("div", EP, [
          B(f(we), {
            size: "small",
            onClick: R
          }, {
            default: ae(() => [
              B(f(se), {
                icon: "tabler:inbox",
                "aria-hidden": "true"
              }),
              C[13] || (C[13] = v("span", null, "Answer in Inbox", -1))
            ]),
            _: 1
          })
        ])) : Y("", !0),
        o.value ? (w(), N("div", xP, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          C[14] || (C[14] = v("span", null, "Loading this step’s data…", -1))
        ])) : s.value ? (w(), ue(f(Xe), {
          key: 3,
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            ye(j(s.value), 1)
          ]),
          _: 1
        })) : r.value ? (w(), N(fe, { key: 4 }, [
          r.value.error ? (w(), N("div", SP, [
            v("div", CP, [
              B(f(se), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value.error.message), 1)
            ]),
            r.value.error.code ? (w(), N("span", NP, j(r.value.error.code), 1)) : Y("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (w(), ue(Eo, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Y("", !0) : (w(), N("p", IP, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Y("", !0),
          _.value ? (w(), N("div", MP, [
            v("div", TP, [
              v("strong", null, j(e.pinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.pinnedOutput ? "Saved locally for inspecting this step while editing. Test runs still execute every step." : "Save this output locally to inspect while editing downstream steps."), 1)
            ]),
            v("button", {
              type: "button",
              class: $e(["wf-pin-btn", e.pinnedOutput && "is-pinned"]),
              onClick: C[5] || (C[5] = (x) => i("toggle-pin", e.node.id, S.value))
            }, [
              B(f(se), {
                icon: e.pinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.pinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ])) : Y("", !0),
          I.value ? (w(), ue(f(Xe), {
            key: 2,
            severity: "info",
            closable: !1
          }, {
            default: ae(() => [
              C[15] || (C[15] = ye("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (w(), N("span", OP, ". Step data is kept for " + j(e.run.step_data_retention_days) + " days.", 1)) : Y("", !0)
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
          r.value.agentActions.length ? (w(), N("section", AP, [
            v("div", RP, [
              B(f(se), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              C[16] || (C[16] = v("span", null, "Agent trace", -1))
            ]),
            (w(!0), N(fe, null, Te(r.value.agentActions, (x, P) => (w(), N("div", {
              key: P,
              class: "wf-run-trace-item"
            }, [
              v("p", DP, j(x.toolCalls.length ? `Called ${x.toolCalls.length} tool${x.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              x.toolCalls.length ? (w(), N(fe, { key: 0 }, [
                v("ul", PP, [
                  (w(!0), N(fe, null, Te(x.toolCalls, (L, U) => (w(), N("li", { key: U }, [
                    v("strong", null, j(h(L)), 1),
                    p(L) && p(L) !== h(L) ? (w(), N("span", LP, " · " + j(p(L)), 1)) : Y("", !0),
                    d(L) ? (w(), N("code", BP, j(d(L)), 1)) : Y("", !0)
                  ]))), 128))
                ]),
                B(Eo, {
                  value: x.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : Y("", !0),
              B(Eo, {
                value: x.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : Y("", !0),
          !$.value && !I.value ? (w(), N("p", VP, "This step recorded no input or output in this run.")) : Y("", !0)
        ], 64)) : Y("", !0)
      ], 64)) : (w(), N("p", bP, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), FP = {
  key: 0,
  class: "wf-runs-loading"
}, zP = {
  key: 2,
  class: "wf-sim-note"
}, HP = {
  key: 3,
  class: "wf-runs-body"
}, UP = { class: "wf-runs-summary" }, qP = { class: "wf-runs-count" }, WP = {
  key: 0,
  class: "wf-runs-tallies"
}, jP = {
  key: 0,
  class: "wf-runs-tally wf-runs-tally--error"
}, GP = {
  key: 1,
  class: "wf-runs-tally wf-runs-tally--pending"
}, YP = { class: "wf-runs-list" }, XP = { class: "wf-runs-status-cell" }, KP = { class: "wf-runs-meta" }, ZP = ["title"], JP = { class: "wf-runs-sub" }, QP = ["title"], e4 = {
  key: 0,
  class: "wf-runs-dot",
  "aria-hidden": "true"
}, t4 = {
  key: 1,
  class: "wf-runs-origin"
}, n4 = ["title"], o4 = {
  class: "wf-runs-duration",
  title: "Duration"
}, i4 = { class: "wf-runs-ver-cell" }, r4 = /* @__PURE__ */ Ce({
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
      cause: zl(l),
      origin: tb(l),
      duration: l.started_at && l.finished_at ? Hl(Date.parse(l.finished_at) - Date.parse(l.started_at)) : "—"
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
    return (l, c) => (w(), ue(f(qt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        e.loading ? (w(), N("div", FP, [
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
            ye(j(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (w(), N("div", HP, [
          v("div", UP, [
            v("span", qP, j(r.value.total) + " " + j(r.value.total === 1 ? "run" : "runs") + " · newest first", 1),
            r.value.failed || r.value.waiting ? (w(), N("span", WP, [
              r.value.failed ? (w(), N("span", jP, j(r.value.failed) + " failed", 1)) : Y("", !0),
              r.value.waiting ? (w(), N("span", GP, j(r.value.waiting) + " waiting", 1)) : Y("", !0)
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
          v("div", YP, [
            (w(!0), N(fe, null, Te(o.value, ({ row: u, status: d, ver: h, cause: p, origin: g, duration: b }) => (w(), ue(f(we), {
              key: u.run_id,
              text: "",
              class: "wf-runs-row",
              onClick: (y) => i("select", u)
            }, {
              default: ae(() => [
                v("span", XP, [
                  B(f($t), {
                    class: "wf-run-status-tag",
                    severity: s(d),
                    value: f(ao)(d)
                  }, null, 8, ["severity", "value"])
                ]),
                v("span", KP, [
                  v("span", {
                    class: "wf-runs-time",
                    title: u.started_at || u.finished_at || ""
                  }, "Started " + j(f(Yt)(u.started_at || u.finished_at)), 9, ZP),
                  v("span", JP, [
                    v("span", {
                      class: "wf-runs-id",
                      title: u.run_id
                    }, j(f(vr)(u.run_id)), 9, QP),
                    g ? (w(), N("span", e4, "·")) : Y("", !0),
                    g ? (w(), N("span", t4, j(g), 1)) : Y("", !0)
                  ]),
                  p ? (w(), N("span", {
                    key: 0,
                    class: "wf-runs-cause",
                    title: p
                  }, j(p), 9, n4)) : Y("", !0)
                ]),
                v("span", o4, j(b), 1),
                v("span", i4, [
                  B(f($t), {
                    class: "wf-run-version-tag",
                    severity: h.kind === "published" ? "secondary" : "warn",
                    value: h.label,
                    title: h.title
                  }, null, 8, ["severity", "value", "title"])
                ]),
                B(f(se), {
                  icon: "tabler:chevron-right",
                  class: "wf-runs-go",
                  "aria-hidden": "true"
                })
              ]),
              _: 2
            }, 1032, ["onClick"]))), 128))
          ])
        ])) : (w(), N("p", zP, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function s4(e, t) {
  return t == null ? !1 : e > t;
}
function Ga(e, t) {
  return t ?? e.length;
}
function a4(e) {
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
function l4(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function u4(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function c4(e) {
  return e.map((t) => ({ id: t.id, name: u4(t.after || t.before, t.id) }));
}
function d4(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function f4(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const p4 = {
  key: 0,
  class: "wf-runs-loading"
}, h4 = {
  key: 0,
  class: "wf-sim-note"
}, v4 = { key: 0 }, g4 = { key: 1 }, m4 = { class: "wf-vers-list" }, y4 = { class: "wf-vers-meta" }, w4 = { class: "wf-vers-when" }, b4 = {
  key: 0,
  class: "wf-vers-current"
}, k4 = { class: "wf-vers-who" }, _4 = {
  key: 0,
  class: "wf-vers-detail"
}, $4 = {
  key: 0,
  class: "wf-runs-loading"
}, E4 = { class: "wf-vers-detail-h" }, x4 = { class: "wf-vers-detail-title" }, S4 = {
  key: 0,
  class: "wf-sim-note"
}, C4 = {
  key: 1,
  class: "wf-vers-io"
}, N4 = { class: "wf-vers-io-row" }, I4 = { class: "wf-vers-io-row" }, M4 = { class: "wf-vers-io-row" }, T4 = { class: "wf-vers-actions" }, O4 = {
  key: 0,
  class: "wf-vers-compare"
}, A4 = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, R4 = { class: "wf-vers-detail-h" }, D4 = { class: "wf-vers-detail-title" }, P4 = {
  key: 0,
  class: "wf-panel-hint"
}, L4 = /* @__PURE__ */ Ce({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {},
    requireSavedEdits: { type: Function }
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(!1), r = G(""), s = G([]), a = G(null), l = G(null), c = G(!1), u = G(""), d = G(null), h = G(null), p = G(!1), g = G(""), b = G(!1), y = G(""), E = kp();
    async function S() {
      o.value = !0, r.value = "";
      try {
        s.value = await _p(n.workflowId), s.value.length && $(s.value[0].version);
      } catch (C) {
        r.value = We(C, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function $(C) {
      a.value = C, l.value = null, u.value = "", h.value = null, g.value = "", c.value = !0;
      try {
        const x = await $p(n.workflowId, C);
        if (a.value !== C) return;
        l.value = x;
      } catch (x) {
        u.value = We(x, "Couldn’t load this version.");
      } finally {
        a.value === C && (c.value = !1);
      }
    }
    je(S), Ne(() => n.workflowId, () => {
      a.value = null, l.value = null, S();
    });
    const m = W(() => s.value[0] ?? null), I = W(() => s4(n.definitionEditSeq, m.value?.def_seq)), _ = W(() => l.value ? a4(l.value.interface) : null), T = W(() => {
      const C = s.value.findIndex((x) => x.version === a.value);
      return C >= 0 ? s.value[C + 1]?.version ?? null : null;
    }), M = W(() => d.value || T.value), A = W(() => s.value.filter((C) => C.version !== a.value)), D = W(() => [
      { label: "previous version", value: null },
      ...A.value.map((C) => ({ label: `v${C.version}`, value: C.version }))
    ]);
    async function F() {
      if (!(a.value == null || M.value == null || p.value)) {
        p.value = !0, g.value = "", h.value = null;
        try {
          const C = Math.min(a.value, M.value), x = Math.max(a.value, M.value);
          h.value = await cb(n.workflowId, C, x);
        } catch (C) {
          g.value = We(C, "Couldn’t load this version diff.");
        } finally {
          p.value = !1;
        }
      }
    }
    async function R() {
      if (!(a.value == null || b.value)) {
        b.value = !0, y.value = "";
        try {
          await n.requireSavedEdits();
          const C = await db(n.workflowId, a.value);
          i("restore", C.id, C.title);
        } catch (C) {
          y.value = We(C, "Couldn’t restore this version as a new draft.");
        } finally {
          b.value = !1;
        }
      }
    }
    function J() {
      if (a.value == null || b.value) return;
      const C = {
        group: "version-restore",
        header: "Restore as new draft",
        message: l4(a.value),
        rejectLabel: "Cancel",
        rejectProps: { severity: "secondary", outlined: !0 },
        acceptLabel: "Create new draft",
        accept: () => {
          R();
        }
      };
      E.require(C);
    }
    function k(C) {
      C || i("close");
    }
    return (C, x) => (w(), N(fe, null, [
      B(f(Ep), { group: "version-restore" }),
      B(f(qt), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": k
      }, {
        default: ae(() => [
          o.value ? (w(), N("div", p4, [
            B(f(xt), {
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
              ye(j(r.value), 1)
            ]),
            _: 1
          })) : (w(), N(fe, { key: 2 }, [
            s.value.length ? (w(), N(fe, { key: 1 }, [
              v("p", {
                class: $e(["wf-vers-draft", I.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                B(f(se), {
                  icon: I.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                I.value ? (w(), N("span", v4, "Draft has unpublished edits since v" + j(m.value?.version) + ".", 1)) : (w(), N("span", g4, "Draft matches v" + j(m.value?.version) + " — nothing to publish.", 1))
              ], 2),
              v("div", m4, [
                (w(!0), N(fe, null, Te(s.value, (P, L) => (w(), ue(f(we), {
                  key: P.version,
                  class: $e(["wf-vers-row", P.version === a.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (U) => $(P.version)
                }, {
                  default: ae(() => [
                    B(f($t), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${P.version}`
                    }, null, 8, ["value"]),
                    v("span", y4, [
                      v("span", w4, [
                        ye(j(f(Yt)(P.created_at)), 1),
                        L === 0 ? (w(), N("span", b4, "Current")) : Y("", !0)
                      ]),
                      v("span", k4, j(P.created_by || "Unknown"), 1)
                    ]),
                    B(f(se), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              a.value != null ? (w(), N("section", _4, [
                c.value ? (w(), N("div", $4, [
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
                    ye(j(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && _.value ? (w(), N(fe, { key: 2 }, [
                  v("div", E4, [
                    v("span", x4, "v" + j(l.value.version) + " inputs and results", 1),
                    x[2] || (x[2] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  _.value.empty ? (w(), N("p", S4, "This version does not define expected input, a result, or error details.")) : (w(), N("dl", C4, [
                    v("div", N4, [
                      x[3] || (x[3] = v("dt", null, "In", -1)),
                      v("dd", null, j(f(Ya)(_.value.input, _.value.inputCount)), 1)
                    ]),
                    v("div", I4, [
                      x[4] || (x[4] = v("dt", null, "Out", -1)),
                      v("dd", null, j(f(Ya)(_.value.output, _.value.outputCount)), 1)
                    ]),
                    v("div", M4, [
                      x[5] || (x[5] = v("dt", null, "Error", -1)),
                      v("dd", null, j(f(Ya)(_.value.error, _.value.errorCount)), 1)
                    ])
                  ])),
                  v("div", T4, [
                    A.value.length ? (w(), N("label", O4, [
                      x[6] || (x[6] = ye("Compare with ", -1)),
                      B(f(Ht), {
                        modelValue: d.value,
                        "onUpdate:modelValue": x[0] || (x[0] = (P) => d.value = P),
                        options: D.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : Y("", !0),
                    B(f(we), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !M.value || p.value,
                      loading: p.value,
                      onClick: F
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
                    B(f(we), {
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
                      ye(j(y.value), 1)
                    ]),
                    _: 1
                  })) : Y("", !0),
                  h.value ? (w(), N("section", A4, [
                    v("div", R4, [
                      v("span", D4, "Changes from v" + j(h.value.from_version) + " to v" + j(h.value.to_version), 1),
                      x[9] || (x[9] = v("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(f4)(h.value) ? (w(), N(fe, { key: 1 }, [
                      h.value.interface.changes.length ? (w(), ue(f(Xe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: ae(() => [
                          B(f(se), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          v("div", null, [
                            x[10] || (x[10] = v("strong", null, "Expected input or result changed", -1)),
                            (w(!0), N(fe, null, Te(h.value.interface.changes, (P, L) => (w(), N("span", { key: L }, j(f(d4)(P)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Y("", !0),
                      (w(!0), N(fe, null, Te([{ label: "Steps added", rows: h.value.graph.nodes.added }, { label: "Steps removed", rows: h.value.graph.nodes.removed }, { label: "Steps changed", rows: h.value.graph.nodes.changed }, { label: "Connections added", rows: h.value.graph.edges.added }, { label: "Connections removed", rows: h.value.graph.edges.removed }, { label: "Connections changed", rows: h.value.graph.edges.changed }], (P) => Ft((w(), N("div", {
                        key: P.label,
                        class: "wf-vers-diff-group"
                      }, [
                        v("strong", null, j(P.label), 1),
                        (w(!0), N(fe, null, Te(f(c4)(P.rows), (L) => (w(), N("span", {
                          key: L.id
                        }, j(L.name), 1))), 128))
                      ])), [
                        [Mo, P.rows.length]
                      ])), 128))
                    ], 64)) : (w(), N("p", P4, "No input, result, step, or connection changes were recorded."))
                  ])) : Y("", !0)
                ], 64)) : Y("", !0)
              ])) : Y("", !0)
            ], 64)) : (w(), N("p", h4, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), B4 = { class: "wf-sim-hint" }, V4 = {
  key: 1,
  class: "wf-runs-loading",
  role: "status"
}, F4 = { class: "wf-sim-field" }, z4 = {
  key: 1,
  class: "wf-published-run-launcher"
}, H4 = /* @__PURE__ */ Ce({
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
        const g = await $p(n.workflowId, n.publishedVersion);
        if (p !== c) return;
        if (g.version !== n.publishedVersion)
          throw new Error("Published version does not match the request");
        o.value = g.input_schema, a.value = !0;
      } catch (g) {
        p === c && (l.value = gb(g, "Could not read the published Workflow"));
      }
    }
    function h(p) {
      p || i("close");
    }
    return Ne(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), et(() => {
      c += 1;
    }), (p, g) => (w(), ue(f(qt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run published Workflow",
      class: "wf-sim-pop wf-published-run-dialog",
      "onUpdate:visible": h
    }, {
      footer: ae(() => [
        B(f(we), {
          label: "Close",
          severity: "secondary",
          text: "",
          onClick: g[2] || (g[2] = (b) => i("close"))
        })
      ]),
      default: ae(() => [
        v("p", B4, " Run published version " + j(e.publishedVersion) + " with the selected account. Follow its progress in Past runs. ", 1),
        l.value ? (w(), ue(f(Xe), {
          key: 0,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [
            ye(j(l.value), 1)
          ]),
          _: 1
        })) : a.value ? (w(), N(fe, { key: 2 }, [
          v("div", F4, [
            g[4] || (g[4] = v("span", { class: "wf-sim-label" }, "Input", -1)),
            B(Wl, {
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
              ye(" Fix the input before queuing a run. ", -1)
            ])]),
            _: 1
          })),
          s.value ? (w(), N("div", z4, [
            B(er, {
              tag: "wc-manual-task-launcher",
              attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
            }, null, 8, ["attrs"])
          ])) : Y("", !0)
        ], 64)) : (w(), N("div", V4, [
          B(f(xt), {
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
}), U4 = { class: "wf-trigger-description" }, q4 = { class: "wf-trigger-body" }, W4 = {
  key: 2,
  class: "wf-trigger-loading"
}, j4 = /* @__PURE__ */ Ce({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => zT(n.workflowId, n.publishedVersion)), r = G(!1), s = G("");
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
    return (l, c) => (w(), ue(f(qt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(VT),
      class: "wf-trigger-modal",
      "onUpdate:visible": a
    }, {
      default: ae(() => [
        v("p", U4, j(f(FT)), 1),
        v("div", q4, [
          r.value ? (w(), ue(_n(o.value.tag), Ho({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => i("close"))
          }), null, 16)) : s.value ? (w(), ue(f(Xe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ae(() => [
              ye(j(s.value), 1)
            ]),
            _: 1
          })) : (w(), N("div", W4, [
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
}), G4 = {
  key: 0,
  class: "wf-callpick-selected"
}, Y4 = { class: "wf-callpick-selected-top" }, X4 = { class: "wf-callpick-badges" }, K4 = { class: "wf-callpick-io" }, Z4 = { class: "wf-callpick-ico" }, J4 = { class: "wf-callpick-main" }, Q4 = { class: "wf-callpick-title" }, e8 = { class: "wf-callpick-meta" }, t8 = { key: 0 }, n8 = { key: 1 }, o8 = { class: "wf-callpick-schema" }, i8 = ["title"], r8 = /* @__PURE__ */ Ce({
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
        const y = await Bl({ filter: "published" });
        s.value = y.map((E) => qw(E, {}, [], n.workflowId)).filter((E) => E.callable && !!E.published_version);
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
      return wu(n.upstreamSchema, y.input_schema);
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
    return (y, E) => (w(), ue(Uw, {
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
        c.value ? (w(), N("div", G4, [
          v("div", Y4, [
            B(f(se), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            v("span", null, j(c.value.title), 1)
          ]),
          v("div", X4, [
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
          v("div", K4, [
            v("span", null, [
              E[1] || (E[1] = v("strong", null, "In", -1)),
              ye(j(c.value.input_summary), 1)
            ]),
            v("span", null, [
              E[2] || (E[2] = v("strong", null, "Child out", -1)),
              ye(j(c.value.output_summary), 1)
            ]),
            E[3] || (E[3] = v("span", null, [
              v("strong", null, "Step out"),
              ye("Run details")
            ], -1))
          ])
        ])) : Y("", !0)
      ]),
      row: ae(({ item: S }) => [
        v("span", Z4, [
          B(f(se), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        v("span", J4, [
          v("span", Q4, j(S.title), 1),
          v("span", e8, [
            S.is_current ? (w(), N("span", t8, "Current")) : Y("", !0),
            v("span", null, "v" + j(S.published_version), 1),
            S.has_draft_changes ? (w(), N("span", n8, "Draft")) : Y("", !0)
          ]),
          v("span", o8, [
            v("span", null, [
              E[4] || (E[4] = v("strong", null, "In", -1)),
              ye(j(S.input_summary), 1)
            ]),
            v("span", null, [
              E[5] || (E[5] = v("strong", null, "Out", -1)),
              ye(j(S.output_summary), 1)
            ])
          ])
        ]),
        v("span", {
          class: $e(["wf-callpick-compat", `is-${u(S).status}`]),
          title: h(S)
        }, [
          B(f(se), {
            icon: d(S),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, i8)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), s8 = {
  class: "wf-retries",
  "aria-label": "Retries"
}, a8 = { class: "wf-retry-heading" }, l8 = { class: "wf-panel-hint" }, u8 = { class: "wf-retry-field" }, c8 = { class: "wf-panel-hint" }, d8 = ["for"], f8 = { class: "wf-panel-hint" }, p8 = { class: "wf-retry-field" }, h8 = { class: "wf-panel-hint" }, v8 = { class: "wf-retry-field" }, g8 = { class: "wf-panel-hint" }, m8 = { class: "wf-retry-heading" }, y8 = ["for"], w8 = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, b8 = { class: "wf-panel-hint" }, k8 = /* @__PURE__ */ Ce({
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
    return (g, b) => (w(), N("section", s8, [
      v("div", a8, [
        b[5] || (b[5] = v("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (w(), ue(f(we), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: b[1] || (b[1] = (y) => i("update-node", { retry_policy: !1 }))
        })) : (w(), ue(f(we), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: b[0] || (b[0] = (y) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      v("p", l8, j(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (w(), N(fe, { key: 0 }, [
        v("div", u8, [
          b[6] || (b[6] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          B(f(jo), {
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
          v("p", c8, "Block default: " + j(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (w(), N(fe, null, Te(c, (y) => v("div", {
          key: y.field,
          class: "wf-retry-field"
        }, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${y.field}`
          }, j(y.label), 9, d8),
          B(f(ct), {
            id: `wf-retry-${y.field}`,
            class: "wf-input",
            "model-value": h(o.value[y.field]),
            "aria-label": y.label,
            placeholder: y.default,
            onChange: (E) => d(y.field, p(E) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          v("p", f8, "Block default: " + j(h(r.value?.[y.field]) || (r.value ? y.default : "no policy")), 1)
        ])), 64)),
        v("div", p8, [
          b[7] || (b[7] = v("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          B(f(jo), {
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
          v("p", h8, "Block default: " + j(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        v("div", v8, [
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
            "onUpdate:modelValue": b[4] || (b[4] = (y) => d("non_retryable_error_types", y ?? []))
          }, null, 8, ["model-value"]),
          v("p", g8, "Block default: " + j(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : Y("", !0),
      (w(), N(fe, null, Te(u, (y) => v("div", {
        key: y.field,
        class: "wf-retry-field"
      }, [
        v("div", m8, [
          v("label", {
            class: "wf-retry-label",
            for: `wf-retry-${y.field}`
          }, j(y.label), 9, y8),
          e.node[y.field] !== void 0 && e.node[y.field] !== !1 ? (w(), ue(f(we), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${y.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (E) => i("update-node", { [y.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : Y("", !0)
        ]),
        B(f(ct), {
          id: `wf-retry-${y.field}`,
          class: "wf-input",
          "model-value": h(e.node[y.field] || e.execution[y.field]),
          "aria-label": y.label,
          "aria-required": y.field === "schedule_to_close_timeout" && s.value,
          invalid: y.field === "schedule_to_close_timeout" && a.value,
          placeholder: "No timeout",
          onChange: (E) => i("update-node", { [y.field]: p(E) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        y.field === "schedule_to_close_timeout" && a.value ? (w(), N("p", w8, "A zero attempt limit requires a positive total window.")) : Y("", !0),
        v("p", b8, "Block default: " + j(h(e.execution[y.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
}), _8 = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", $8 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", E8 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", x8 = "How many items run at the same time. Default 8.", S8 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", C8 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", N8 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function I8(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function M8(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function T8(e) {
  return "config" in e;
}
const Zi = "The assistant couldn’t draft these settings.";
async function O8(e) {
  let t;
  try {
    t = (await vo.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: eo(o, Zi) } : yp(i) === 404 ? { error: vc, unavailable: !0 } : o ? { error: eo(o, Zi) } : { error: i instanceof Error && i.message ? i.message : Zi };
  }
  if (!t || typeof t != "object") return { error: vc, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: eo(n, Zi) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const A8 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, R8 = ["for"], D8 = { class: "wf-config-assist__compose" }, P8 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, L8 = { class: "wf-config-assist__preview-head" }, B8 = {
  key: 0,
  class: "wf-config-assist__notes"
}, V8 = { class: "wf-config-assist__changes" }, F8 = {
  key: 0,
  class: "wf-config-assist__before"
}, z8 = { class: "wf-config-assist__after" }, H8 = { class: "wf-config-assist__actions" }, Xa = "This step changed while the draft was being prepared. Review the current settings and draft again.", bg = /* @__PURE__ */ Ce({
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
    function g(C) {
      const x = /* @__PURE__ */ new WeakSet();
      function P(L, U) {
        if (U > 20) return "[max-depth]";
        if (!L || typeof L != "object") return L;
        if (x.has(L)) return "[cycle]";
        if (x.add(L), Array.isArray(L)) {
          const te = L.map((le) => P(le, U + 1));
          return x.delete(L), te;
        }
        const ee = {};
        for (const te of Object.keys(L).sort())
          ee[te] = P(L[te], U + 1);
        return x.delete(L), ee;
      }
      try {
        return JSON.stringify(P(C, 0));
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
      const C = r.value || l.value !== null;
      h += 1, p = "", o.value = "", r.value = !1, s.value = C ? Xa : "", a.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ne(b, $, { flush: "sync" }), Ne(E, (C) => {
      if (p && C === p) {
        p = "";
        return;
      }
      const x = r.value || l.value !== null;
      h += 1, r.value = !1, l.value = null, a.value = "", u.value = null, d.value = !1, x && (s.value = Xa);
    }, { flush: "sync" }), et(() => {
      h += 1;
    });
    function m(C, x) {
      return g(C) === g(x);
    }
    function I(C) {
      const x = y.value.properties;
      if (x && typeof x == "object" && !Array.isArray(x)) {
        const P = x[C];
        if (P && typeof P == "object" && !Array.isArray(P)) {
          const L = P.title;
          if (typeof L == "string" && L.trim()) return L.trim();
        }
      }
      return C.replace(/_/g, " ").replace(/^./, (P) => P.toUpperCase());
    }
    function _(C) {
      if (C === void 0) return "Not set";
      if (typeof C == "string") return C || "Empty";
      if (Array.isArray(C)) return `${C.length} item${C.length === 1 ? "" : "s"}`;
      if (C && typeof C == "object") {
        const x = C, P = x.properties && typeof x.properties == "object" && !Array.isArray(x.properties) ? Object.keys(x.properties) : [];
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
        return JSON.stringify(C);
      } catch {
        return String(C);
      }
    }
    const T = W(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((C) => ({
      key: C,
      label: I(C),
      before: n.currentConfig[C],
      after: l.value?.[C],
      changed: !m(n.currentConfig[C], l.value?.[C])
    })));
    function M(C, x = 0) {
      if (!C || typeof C != "object" || Array.isArray(C) || x > 12) return x > 12;
      const P = C;
      if (P.picker != null || P.class != null) return !0;
      const L = P.properties;
      return L && typeof L == "object" && !Array.isArray(L) && Object.values(L).some((U) => M(U, x + 1)) || M(P.items, x + 1) ? !0 : M(P.additionalProperties, x + 1);
    }
    function A(C, x, P) {
      const L = P && typeof P == "object" && !Array.isArray(P) ? P : {};
      if (!(L.type === "object" || !!L.properties && typeof L.properties == "object" && !Array.isArray(L.properties)) || !C || typeof C != "object" || Array.isArray(C) || !x || typeof x != "object" || Array.isArray(x)) return x;
      const ee = L.properties && typeof L.properties == "object" && !Array.isArray(L.properties) ? L.properties : {}, te = { ...C };
      for (const [le, Z] of Object.entries(x)) {
        const ie = ee[le] ?? (L.additionalProperties && typeof L.additionalProperties == "object" ? L.additionalProperties : void 0);
        te[le] = A(te[le], Z, ie);
      }
      return te;
    }
    function D(C) {
      const x = y.value.properties, P = x && typeof x == "object" && !Array.isArray(x) ? x : {};
      if (!Object.keys(P).length) return { ...n.currentConfig, ...C };
      const L = {};
      for (const [U, ee] of Object.entries(C)) {
        const te = P[U], le = te && typeof te == "object" && !Array.isArray(te) ? te : {};
        M(le) || (L[U] = ee);
      }
      return A(n.currentConfig, L, y.value);
    }
    async function F() {
      const C = o.value.trim();
      if (!C || r.value) return;
      r.value = !0;
      const x = ++h, P = S.value;
      s.value = "", d.value = !1;
      const L = await O8({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: C,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (x === h) {
        if (P !== S.value) {
          r.value = !1, l.value = null, a.value = "", s.value = Xa;
          return;
        }
        if (r.value = !1, !T8(L)) {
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
      const C = { ...l.value };
      p = g(C), i("accept", C), l.value = null, a.value = "", d.value = !0;
    }
    function k() {
      if (!u.value) return;
      const C = { ...u.value };
      p = g(C), i("undo", C), u.value = null, d.value = !1;
    }
    return (C, x) => (w(), N("section", A8, [
      v("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, R8),
      v("div", D8, [
        B(f(Ul), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": x[0] || (x[0] = (P) => o.value = P),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            ot(Re(F, ["meta", "prevent"]), ["enter"]),
            ot(Re(F, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        B(f(we), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || r.value,
          loading: r.value,
          onClick: F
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
          ye(j(s.value), 1)
        ]),
        _: 1
      })) : Y("", !0),
      l.value ? (w(), N("div", P8, [
        v("div", L8, [
          x[1] || (x[1] = v("strong", null, "Review drafted settings", -1)),
          v("span", null, j(T.value.filter((P) => P.changed).length) + " changed", 1)
        ]),
        a.value ? (w(), N("p", B8, j(a.value), 1)) : Y("", !0),
        v("dl", V8, [
          (w(!0), N(fe, null, Te(T.value, (P) => (w(), N("div", {
            key: P.key,
            class: $e({ "is-unchanged": !P.changed })
          }, [
            v("dt", null, j(P.label), 1),
            v("dd", null, [
              P.changed ? (w(), N("span", F8, j(_(P.before)), 1)) : Y("", !0),
              v("span", z8, j(_(P.after)), 1)
            ])
          ], 2))), 128))
        ]),
        v("div", H8, [
          B(f(we), {
            class: "wf-config-assist__accept",
            onClick: J
          }, {
            default: ae(() => [...x[2] || (x[2] = [
              ye("Accept", -1)
            ])]),
            _: 1
          }),
          B(f(we), {
            severity: "secondary",
            text: "",
            onClick: R
          }, {
            default: ae(() => [...x[3] || (x[3] = [
              ye("Cancel", -1)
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
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: k
          }, {
            default: ae(() => [...x[4] || (x[4] = [
              ye("Undo", -1)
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
function U8(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function kg(e, t = !1) {
  const n = [];
  function i(o, r = "", s = 0) {
    if (s > 10) return;
    const a = Ji(o), l = Ji(a.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = Ji(u), h = r ? `${r}.${c}` : c, p = U8(d), g = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      p === "array" ? t && n.push({ path: h, label: g, type: p }) : p === "unknown" && Object.keys(Ji(d.properties)).length ? i(d, h, s + 1) : t || n.push({ path: h, label: g, type: p });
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
function q8(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function W8(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const s = e.value.trim();
  if (!s) return "";
  const a = t === "number" && Number.isFinite(Number(s)) ? String(Number(s)) : q8(s);
  return `${o} ${r} ${a}`;
}
function j8(e, t = "output") {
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
const G8 = ["aria-label"], Y8 = {
  key: 0,
  class: "wf-predicate-row"
}, X8 = { key: 0 }, K8 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, Z8 = { class: "wf-predicate-advanced" }, Gf = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = W(() => kg(n.schema)), r = G({ field: "", operator: "eq", value: "" }), s = G(!0), a = G("");
    let l = !1;
    const c = W(() => o.value.find((m) => m.path === r.value.field)), u = W(() => jf(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), h = W(() => c.value?.type === "number" ? "number" : "text"), p = W(() => {
      const m = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(m) ? m : null;
    });
    function g(m) {
      a.value = m || "";
      const I = j8(m || "", n.root);
      I && o.value.some((_) => _.path === I.field) ? (r.value = I, s.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, s.value = !m);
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
      const m = W8(r.value, c.value?.type || "unknown", n.root);
      b(m);
    }
    function E(m) {
      r.value.value = m == null ? "" : String(m), y();
    }
    function S(m) {
      r.value.field = m || "";
      const I = jf(c.value?.type || "unknown").map((_) => _.value);
      I.includes(r.value.operator) || (r.value.operator = I[0] || "eq"), r.value.value = "", y();
    }
    function $(m) {
      m && (r.value.operator = m, y());
    }
    return (m, I) => (w(), N("section", {
      class: $e(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (w(), N("div", Y8, [
        v("label", null, [
          I[4] || (I[4] = v("span", null, "Field", -1)),
          B(f(Ht), {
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
          I[5] || (I[5] = v("span", null, "Check", -1)),
          B(f(Ht), {
            "model-value": r.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": $
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (w(), N("label", X8, [
          I[6] || (I[6] = v("span", null, "Value", -1)),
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
            "onUpdate:modelValue": I[0] || (I[0] = (_) => r.value.value = _),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: y
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Y("", !0)
      ])) : (w(), N("p", K8, "Connect a step with declared output fields to build this visually.")),
      B(f(mb), {
        collapsed: s.value,
        "onUpdate:collapsed": I[3] || (I[3] = (_) => s.value = _),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ae(() => [
          v("div", Z8, [
            B(f(ct), {
              modelValue: a.value,
              "onUpdate:modelValue": I[1] || (I[1] = (_) => a.value = _),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: I[2] || (I[2] = (_) => b(a.value.trim()))
            }, null, 8, ["modelValue"]),
            I[7] || (I[7] = v("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, G8));
  }
}), J8 = { class: "wf-panel-hint" }, Q8 = { class: "wf-panel-hint" }, eL = { class: "wf-panel-hint" }, tL = { class: "wf-panel-hint" }, nL = { class: "wf-panel-hint" }, oL = { class: "wf-panel-hint" }, iL = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, rL = /* @__PURE__ */ Ce({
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
      n.node?.kind === "branch" && (r.value = I8(o.value));
    }, { immediate: !0 });
    function s() {
      i("update-node", { config: M8(o.value, r.value) });
    }
    function a(C) {
      r.value = C, s();
    }
    function l(C) {
      a(typeof C.predicate == "string" ? C.predicate : "");
    }
    const c = G(""), u = G(0);
    Ne(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const C = Number(o.value.max_iterations);
      u.value = Number.isFinite(C) && C > 0 ? C : 0;
    }, { immediate: !0 });
    function d() {
      const C = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? C.max_iterations = Math.round(u.value) : delete C.max_iterations, i("update-node", { config: C });
    }
    function h(C) {
      const x = Number(C);
      u.value = Number.isFinite(x) ? x : 0, d();
    }
    function p(C) {
      c.value = C, d();
    }
    const g = G(""), b = G(8), y = G(!1), E = W(() => kg(n.upstreamSchema, !0)), S = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ne(() => n.node?.id, () => {
      if (!Uo(n.node?.kind)) return;
      const C = QC(n.node?.kind, o.value);
      g.value = C.sourceKey, b.value = C.batchSize, y.value = C.continueOnError;
    }, { immediate: !0 });
    function $() {
      i("update-node", e2(o.value, {
        sourceKey: g.value,
        batchSize: b.value,
        continueOnError: y.value
      }));
    }
    function m(C) {
      g.value = C || "", $();
    }
    function I(C) {
      y.value = C, $();
    }
    function _(C) {
      const x = Number(C);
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
      si(n.node?.kind) && (T.value = GC(n.node?.kind, o.value), M.value = YC(o.value));
    }, { immediate: !0 });
    const F = W(
      () => T.value === "wait_all" && n.combineBranchConflict ? ZC(n.combineBranchConflict) : ""
    );
    function R() {
      i("update-node", XC(o.value, T.value, M.value));
    }
    function J(C) {
      C && (T.value = C, R());
    }
    function k(C) {
      C && (M.value = C, R());
    }
    return (C, x) => e.node.kind === "branch" ? (w(), N(fe, { key: 0 }, [
      x[1] || (x[1] = v("p", { class: "wf-panel-hint" }, [
        ye("Set the condition, then connect "),
        v("strong", null, "True"),
        ye(" and "),
        v("strong", null, "False"),
        ye(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      x[2] || (x[2] = v("div", { class: "wf-panel-label" }, "Condition", -1)),
      B(Gf, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": a
      }, null, 8, ["model-value", "schema"]),
      B(bg, {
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
    ], 64)) : e.node.kind === "cycle" ? (w(), N(fe, { key: 1 }, [
      x[4] || (x[4] = v("p", { class: "wf-panel-hint" }, [
        ye("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        v("strong", null, "each pass"),
        ye(" port; the "),
        v("strong", null, "when done"),
        ye(" port continues after the loop.")
      ], -1)),
      x[5] || (x[5] = v("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      B(Gf, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value", "schema"]),
      v("p", J8, j(f(_8)), 1),
      x[6] || (x[6] = v("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      B(f(jo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value"]),
      v("p", Q8, j(f($8)), 1)
    ], 64)) : f(Uo)(e.node.kind) ? (w(), N(fe, { key: 2 }, [
      v("p", eL, j(f(E8)), 1),
      x[7] || (x[7] = v("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      E.value.length ? (w(), ue(f(Ht), {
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
      B(f(jo), {
        "model-value": b.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      v("p", tL, j(f(x8)), 1),
      x[10] || (x[10] = v("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      B(f(Ht), {
        "model-value": y.value,
        options: S,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": I
      }, null, 8, ["model-value"]),
      v("p", nL, j(y.value ? f(S8) : f(C8)), 1)
    ], 64)) : f(si)(e.node.kind) ? (w(), N(fe, { key: 3 }, [
      x[11] || (x[11] = v("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      x[12] || (x[12] = v("div", { class: "wf-panel-label" }, "When to continue", -1)),
      B(f(Ht), {
        "model-value": T.value,
        options: A,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": J
      }, null, 8, ["model-value"]),
      v("p", oL, j(T.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      F.value ? (w(), N("p", iL, [
        B(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ye(" " + j(F.value), 1)
      ])) : Y("", !0),
      x[13] || (x[13] = v("div", { class: "wf-panel-label" }, "Combine as", -1)),
      B(f(Ht), {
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
}), sL = { class: "fm-top" }, aL = {
  key: 0,
  class: "fm-note"
}, lL = {
  key: 1,
  class: "fm-err"
}, uL = {
  key: 2,
  class: "fm-armbar"
}, cL = {
  key: 3,
  class: "fm-contract-missing"
}, dL = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, fL = {
  key: 5,
  class: "fm-cols"
}, pL = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, hL = { class: "fm-col-hd" }, vL = { class: "fm-pills" }, gL = ["aria-expanded", "aria-label", "onClick"], mL = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, yL = ["title", "onClick", "onDragstart"], wL = { class: "fm-pill-name" }, bL = { class: "fm-pill-type" }, kL = {
  key: 0,
  class: "fm-empty"
}, _L = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, $L = { class: "fm-col-hd" }, EL = { class: "fm-raw" }, xL = ["value", "placeholder"], SL = {
  key: 1,
  class: "fm-rows"
}, CL = {
  key: 0,
  class: "fm-empty"
}, NL = ["data-test", "onDragover", "onDragleave", "onDrop"], IL = ["aria-label", "onClick"], ML = { class: "fm-row-name" }, TL = {
  key: 0,
  class: "fm-req"
}, OL = { class: "fm-row-type" }, AL = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, RL = {
  key: 0,
  class: "fm-simple-row"
}, DL = ["value", "aria-label", "onChange"], PL = { value: "" }, LL = ["value"], BL = ["aria-label", "onClick"], VL = {
  key: 1,
  class: "fm-row-body"
}, FL = ["value", "aria-label", "onChange"], zL = {
  key: 0,
  value: "skip"
}, HL = ["onClick"], UL = ["value", "placeholder", "aria-label", "onInput"], qL = ["value", "placeholder", "aria-label", "onInput"], WL = ["aria-label", "onClick"], jL = {
  key: 2,
  class: "fm-empty"
}, GL = /* @__PURE__ */ Ce({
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
    const n = e, i = t, o = G([]), r = G(!1), s = G(""), a = G(null), l = G({}), c = G(null), u = G(!1), d = G(!1), h = W(() => n.sourceRoot || "output"), p = W(() => dv(n.sourceSchema, h.value)), g = W(() => AI(n.sourceSchema, h.value)), b = W(() => p.value.length ? p.value : g.value ? [g.value] : []), y = W(() => bi(n.targetSchema)), E = W(() => y.value.length > 0), S = W(() => !!a.value), $ = W(() => {
      const V = /* @__PURE__ */ new Map(), z = (O) => O.forEach((H) => {
        V.set(H.expr, H), H.children.length && z(H.children);
      });
      return z(b.value), V;
    }), m = W(() => {
      const V = [], z = (O) => {
        for (const H of O)
          V.push(H), H.expandable && l.value[H.path] && z(H.children);
      };
      return z(b.value), V;
    }), I = W(() => {
      const V = [], z = (O) => O.forEach((H) => {
        V.push(H), z(H.children);
      });
      return z(b.value), V;
    }), _ = W(() => r.value ? s.value.trim() ? [] : y.value.filter((V) => V.required).map((V) => V.title || V.key) : vu(y.value, o.value)), T = W(() => r.value ? "" : PI(y.value, o.value)), M = W(() => go(n.targetSchema)), A = W(() => M.value ? !E.value && !r.value ? "No mapping needed" : E.value ? T.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), D = W(() => !!T.value || !M.value), F = W(() => d.value ? "" : r.value ? s.value.trim() : bl(o.value));
    function R() {
      if (a.value = null, d.value = !1, !E.value) {
        s.value = mu(n.modelValue), r.value = s.value !== "", o.value = [];
        return;
      }
      const V = kl(n.targetSchema, n.modelValue), z = (n.modelValue || "").trim() ? [] : pv(n.sourceSchema, n.targetSchema, h.value), O = new Map(z.map((H) => [H.key, H]));
      o.value = V.rows.map((H) => O.get(H.key) || H), d.value = z.length > 0, s.value = V.raw, r.value = V.raw !== "";
    }
    Ne(() => n.resetKey, R, { immediate: !0 }), Ne(F, (V) => i("update:modelValue", V)), Ne(_, (V) => i("update:missing", V), { immediate: !0 });
    function J(V) {
      return o.value.find((z) => z.key === V) || { key: V, mode: "skip", value: "" };
    }
    function k(V) {
      return (V.mode === "expr" || V.mode === "static") && (V.value ?? "") !== "";
    }
    function C(V) {
      const z = J(V.key);
      if (z.mode !== "expr" || !z.value) return "neutral";
      const O = $.value.get(z.value.trim());
      return O ? LI(O.type, V.type) : "neutral";
    }
    function x(V) {
      a.value = a.value === V ? null : V;
    }
    function P(V) {
      l.value = { ...l.value, [V]: !l.value[V] };
    }
    function L(V, z) {
      d.value = !1, o.value = o.value.map((O) => O.key === V ? { ...O, mode: "expr", value: z } : O);
    }
    function U(V) {
      a.value && (L(V, a.value), a.value = null);
    }
    function ee(V, z) {
      z ? L(V, z) : Z(V), a.value = null;
    }
    function te(V, z) {
      d.value = !1, o.value = o.value.map((O) => O.key === V ? { ...O, mode: z } : O);
    }
    function le(V, z) {
      d.value = !1, o.value = o.value.map((O) => O.key === V ? { ...O, value: z } : O);
    }
    function Z(V) {
      d.value = !1;
      const z = y.value.find((O) => O.key === V);
      o.value = o.value.map((O) => O.key === V ? { key: V, mode: z?.required ? "static" : "skip", value: "", type: O.type } : O), a.value = null;
    }
    function ie(V, z) {
      V.dataTransfer && (V.dataTransfer.setData("text/plain", z), V.dataTransfer.effectAllowed = "copy"), a.value = z;
    }
    function ne(V, z) {
      V.preventDefault(), c.value = z;
    }
    function Q(V) {
      c.value === V && (c.value = null);
    }
    function X(V, z) {
      V.preventDefault();
      const O = V.dataTransfer?.getData("text/plain") || a.value;
      O && (L(z, O), a.value = null), c.value = null;
    }
    function q() {
      d.value = !1, s.value = bl(o.value), r.value = !0, a.value = null;
    }
    function ce() {
      const V = kl(n.targetSchema, s.value);
      o.value = V.rows, V.raw === "" && (r.value = !1);
    }
    function ke(V) {
      s.value = V.target.value;
    }
    function Ae(V) {
      V.key === "Escape" && a.value && (a.value = null, V.stopPropagation());
    }
    function be(V) {
      if (V.mode === "static" && V.value) return `Fixed value: ${V.value}`;
      if (V.mode === "expr" && V.value) {
        const z = `${h.value}.`;
        return V.value.startsWith(z) ? `From ${V.value.slice(z.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const de = W(() => `{ field: ${h.value}.value }`);
    return (V, z) => (w(), N("div", {
      class: $e(["fm", { "fm--armed": S.value }]),
      onKeydown: Ae
    }, [
      v("div", sL, [
        v("span", {
          class: $e(["fm-status", D.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          B(f(se), {
            icon: D.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(A.value), 1)
        ], 2),
        e.showAssist && M.value ? (w(), N("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: z[0] || (z[0] = (O) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          B(f(se), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : Y("", !0)
      ]),
      e.assistPending ? (w(), N("p", aL, "Drafting a field mapping…")) : e.assistError ? (w(), N("p", lL, [
        B(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ye(" " + j(e.assistError), 1)
      ])) : Y("", !0),
      S.value ? (w(), N("div", uL, [
        B(f(se), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        v("span", null, [
          z[2] || (z[2] = ye("Mapping ", -1)),
          v("code", null, j(a.value), 1),
          z[3] || (z[3] = ye(" — pick a target field, or press Esc.", -1))
        ])
      ])) : Y("", !0),
      e.simple && !M.value ? (w(), N("div", cL, [
        B(f(se), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        z[4] || (z[4] = v("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !E.value && !r.value ? (w(), N("p", dL, " This step takes no input fields, so the connection passes through without a mapping. ")) : (w(), N("div", fL, [
        v("section", pL, [
          v("div", hL, j(e.sourceTitle || "From"), 1),
          v("div", vL, [
            (w(!0), N(fe, null, Te(m.value, (O) => (w(), N("div", {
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
                onClick: (H) => P(O.path)
              }, [
                B(f(se), {
                  icon: l.value[O.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, gL)) : (w(), N("span", mL)),
              v("button", {
                type: "button",
                class: $e(["fm-pill", { "is-sel": a.value === O.expr }]),
                draggable: "true",
                title: O.description || O.expr,
                onClick: (H) => x(O.expr),
                onDragstart: (H) => ie(H, O.expr)
              }, [
                v("span", wL, j(O.name), 1),
                v("span", bL, j(O.type), 1)
              ], 42, yL)
            ], 4))), 128)),
            m.value.length ? Y("", !0) : (w(), N("p", kL, " No fields are available from the previous step yet. "))
          ])
        ]),
        v("section", _L, [
          v("div", $L, j(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? (w(), N(fe, { key: 0 }, [
            v("label", EL, [
              z[5] || (z[5] = v("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              v("textarea", {
                class: "fm-raw-input",
                value: s.value,
                rows: "4",
                spellcheck: "false",
                placeholder: de.value,
                "aria-label": "Mapping expression",
                onInput: ke
              }, null, 40, xL)
            ]),
            z[6] || (z[6] = v("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (w(), N("p", jL, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (w(), N("div", SL, [
            y.value.length ? Y("", !0) : (w(), N("p", CL, "This target takes no input — nothing to map.")),
            (w(!0), N(fe, null, Te(y.value, (O) => (w(), N("div", {
              key: O.key,
              class: $e(["fm-row", {
                "fm-row--needed": O.required && _.value.includes(O.title || O.key),
                "is-drop": c.value === O.key,
                "is-mapped": k(J(O.key))
              }]),
              "data-test": `fm-row-${O.key}`,
              onDragover: (H) => ne(H, O.key),
              onDragleave: (H) => Q(O.key),
              onDrop: (H) => X(H, O.key)
            }, [
              v("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": S.value ? `Map ${a.value} into ${O.title}` : O.title,
                onClick: (H) => U(O.key)
              }, [
                v("span", ML, j(O.title), 1),
                O.required ? (w(), N("span", TL, "required")) : Y("", !0),
                v("span", OL, j(O.type || "any"), 1),
                C(O) === "mismatch" ? (w(), N("span", AL, "type?")) : Y("", !0),
                S.value ? (w(), ue(f(se), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Y("", !0)
              ], 8, IL),
              e.simple && !u.value ? (w(), N("div", RL, [
                v("select", {
                  class: "fm-simple-value",
                  value: J(O.key).mode === "expr" ? J(O.key).value : "",
                  "aria-label": `Choose a source field for ${O.title}`,
                  onChange: (H) => ee(O.key, H.target.value)
                }, [
                  v("option", PL, j(be(J(O.key))), 1),
                  (w(!0), N(fe, null, Te(I.value, (H) => (w(), N("option", {
                    key: H.expr,
                    value: H.expr
                  }, j(H.name), 9, LL))), 128))
                ], 40, DL),
                k(J(O.key)) ? (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (H) => Z(O.key)
                }, [
                  B(f(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, BL)) : Y("", !0)
              ])) : (w(), N("div", VL, [
                v("select", {
                  class: "fm-mode",
                  value: J(O.key).mode,
                  "aria-label": `How to fill ${O.title}`,
                  onChange: (H) => te(O.key, H.target.value)
                }, [
                  z[7] || (z[7] = v("option", { value: "expr" }, "Field / expression", -1)),
                  z[8] || (z[8] = v("option", { value: "static" }, "Fixed value", -1)),
                  O.required ? Y("", !0) : (w(), N("option", zL, "Leave empty"))
                ], 40, FL),
                J(O.key).mode === "skip" ? (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (H) => U(O.key)
                }, j(S.value ? "Drop it here" : "Left empty"), 9, HL)) : J(O.key).mode === "static" ? (w(), N("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: J(O.key).value,
                  placeholder: O.description || "value",
                  "aria-label": `${O.title} fixed value`,
                  onInput: (H) => le(O.key, H.target.value)
                }, null, 40, UL)) : (w(), N("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: J(O.key).value,
                  placeholder: a.value || `${h.value}.field`,
                  "aria-label": `${O.title} expression`,
                  onInput: (H) => le(O.key, H.target.value)
                }, null, 40, qL)),
                k(J(O.key)) ? (w(), N("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${O.title}`,
                  title: "Clear",
                  onClick: (H) => Z(O.key)
                }, [
                  B(f(se), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, WL)) : Y("", !0)
              ]))
            ], 42, NL))), 128))
          ]))
        ])
      ])),
      e.simple && (E.value || r.value) ? (w(), N("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: z[1] || (z[1] = (O) => u.value = !u.value)
      }, j(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : E.value && !r.value ? (w(), N("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: q
      }, " Write the whole expression myself ")) : E.value && r.value ? (w(), N("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to fields ")) : Y("", !0),
      e.simple && u.value && E.value && !r.value ? (w(), N("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: q
      }, " Edit the complete expression ")) : Y("", !0),
      e.simple && u.value && E.value && r.value ? (w(), N("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: ce
      }, " Back to field mapping ")) : Y("", !0)
    ], 34));
  }
}), qr = "The assistant couldn’t generate a mapping.", _g = 11e4;
function $g(e) {
  if (yp(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? eo(t, e instanceof Error && e.message ? e.message : qr) : e instanceof Error && e.message ? e.message : qr;
}
async function YL(e, t, n, i, o = {}, r) {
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
    const { data: a } = await vo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, s, { timeout: _g, signal: r });
    return a && a.success === !1 ? { error: eo(a, qr) } : a && typeof a.transform == "string" ? { transform: a.transform } : { error: "The assistant returned no mapping." };
  } catch (s) {
    return { error: $g(s) };
  }
}
async function XL(e, t, n, i, o, r, s, a = {}, l) {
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
    const { data: u } = await vo.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: _g, signal: l });
    return u && u.success === !1 ? { error: eo(u, qr) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: $g(c) };
  }
}
function KL(e) {
  return "transform" in e && typeof e.transform == "string";
}
function ZL(e) {
  return "kind" in e;
}
const JL = { class: "wf-edge-route" }, QL = ["title"], e5 = ["title"], t5 = { class: "wf-panel-foot" }, n5 = /* @__PURE__ */ Ce({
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
        const b = await Za(n.workflowId, 5);
        for (const y of b) {
          const E = await ql(n.workflowId, y.run_id, g), S = nb(E);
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
      const E = await YL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        y != null ? { upstreamSample: y } : {},
        g.signal
      );
      g.signal.aborted || a !== g || n.edge.id !== b || (a = null, KL(E) ? (o.value = E.transform, i("update-edge", { transform: E.transform }), r.value = null, s.value++) : r.value = { kind: "error", message: E.error });
    }
    function p() {
      l();
    }
    return et(l), (g, b) => (w(), N(fe, null, [
      b[2] || (b[2] = v("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        v("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      v("h3", JL, [
        v("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, j(e.sourceTitle || "Previous step"), 9, QL),
        B(f(se), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        v("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, j(e.targetTitle || "Next step"), 9, e5)
      ]),
      b[3] || (b[3] = v("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      b[4] || (b[4] = v("div", { class: "wf-panel-label" }, "Data", -1)),
      B(GL, {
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
      v("div", t5, [
        B(f(we), {
          severity: "danger",
          onClick: b[0] || (b[0] = (y) => i("remove-edge"))
        }, {
          default: ae(() => [
            B(f(se), {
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
}), o5 = { class: "wf-panel-hdr wf-panel-hdr--note" }, i5 = { class: "wf-panel-hdr-kind" }, r5 = { class: "wf-sr-only" }, s5 = { class: "wf-panel-foot" }, a5 = /* @__PURE__ */ Ce({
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
    }, { immediate: !0 }), (l, c) => (w(), N(fe, null, [
      v("div", o5, [
        v("span", i5, j(o.value ? "Frame" : "Note"), 1)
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
            class: $e(["wf-note-color-dot", f(pu)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          v("span", r5, j(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (w(), N(fe, { key: 0 }, [
        c[7] || (c[7] = v("div", { class: "wf-panel-label" }, "Title", -1)),
        B(f(ct), {
          modelValue: a.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => a.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => i("update-note", { text: a.value })),
          onKeydown: c[3] || (c[3] = ot((u) => i("update-note", { text: a.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = v("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (w(), N(fe, { key: 1 }, [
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
      v("div", s5, [
        B(f(we), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: ae(() => [
            B(f(se), {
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
function l5(e) {
  const t = Ww(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, s] of Object.entries(n)) {
    const a = s && typeof s == "object" ? { ...s } : {};
    i.has(r) && (a.required = !0), o[r] = a;
  }
  return Object.keys(o).length ? o : void 0;
}
function u5(e) {
  const t = l5(e);
  return t ? { config_schema: t } : null;
}
const c5 = { class: "wf-panel" }, d5 = { class: "wf-panel-hdr-kind" }, f5 = { class: "wf-panel-how" }, p5 = ["aria-selected", "tabindex"], h5 = ["aria-selected", "tabindex"], v5 = ["aria-selected", "tabindex"], g5 = {
  key: 0,
  class: "wf-ins-tab-dot",
  title: "Sample output pinned locally",
  "aria-hidden": "true"
}, m5 = ["aria-selected", "tabindex"], y5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Settings"
}, w5 = { class: "wf-boundary-tag" }, b5 = { class: "wf-panel-hint" }, k5 = {
  key: 0,
  class: "wf-panel-hint"
}, _5 = {
  key: 1,
  class: "wf-mod-panel"
}, $5 = { class: "wf-mod-panel-bar" }, E5 = { class: "wf-mod-panel-title" }, x5 = {
  key: 0,
  class: "wf-mod-panel-pill"
}, S5 = { class: "wf-mod-panel-inner" }, C5 = { class: "wf-panel-label" }, N5 = {
  key: 0,
  class: "wf-panel-hint"
}, I5 = {
  key: 0,
  class: "wf-panel-label"
}, M5 = {
  key: 1,
  class: "wf-panel-hint"
}, T5 = { class: "wf-panel-hint" }, O5 = {
  key: 4,
  class: "wf-ins-card"
}, A5 = ["onClick"], R5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Input"
}, D5 = { class: "wf-ins-card" }, P5 = { class: "wf-ins-card-title" }, L5 = {
  key: 0,
  class: "wf-ins-card-meta"
}, B5 = {
  key: 1,
  class: "wf-panel-hint"
}, V5 = { class: "wf-ins-card" }, F5 = {
  key: 1,
  class: "wf-panel-hint"
}, z5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Output"
}, H5 = { class: "wf-pin-bar" }, U5 = { class: "wf-pin-bar-txt" }, q5 = {
  key: 0,
  class: "wf-ins-card"
}, W5 = {
  key: 0,
  class: "wf-pin-err"
}, j5 = { class: "wf-pin-actions" }, G5 = { class: "wf-ins-card" }, Y5 = { class: "wf-ins-card-title" }, X5 = {
  key: 1,
  class: "wf-panel-hint"
}, K5 = {
  key: 1,
  class: "wf-ins-card"
}, Z5 = { class: "wf-ins-card" }, J5 = {
  class: "wf-ins-pane",
  role: "tabpanel",
  "aria-label": "Retries"
}, Q5 = {
  key: 1,
  class: "wf-ins-card"
}, e6 = { class: "wf-ins-card" }, t6 = { class: "wf-ins-kv" }, n6 = {
  key: 0,
  class: "is-ok"
}, o6 = {
  key: 1,
  class: "is-warn"
}, i6 = {
  key: 0,
  class: "wf-panel-foot"
}, r6 = { class: "wf-panel-hint wf-panel-pinned-note" }, s6 = {
  key: 1,
  class: "wf-panel-foot"
}, a6 = "wc-schema-form", Yf = /* @__PURE__ */ Ce({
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
      let he = -1;
      if (O.key === "ArrowRight" ? he = (K + 1) % o.length : O.key === "ArrowLeft" ? he = (K - 1 + o.length) % o.length : O.key === "Home" ? he = 0 : O.key === "End" && (he = o.length - 1), he < 0) return;
      O.preventDefault(), r.value = o[he], s.value?.querySelectorAll('[role="tab"]')?.[he]?.focus();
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
    const g = W(() => n.node?.kind === "block" && !!n.node.ref), b = W(() => n.node?.ref ? Rs[n.node.ref]?.execution : void 0), y = W(() => g.value && ["function", "tool"].includes(b.value?.kind || "")), E = W(() => g.value && Ow(n.node?.ref)), S = W(() => {
      const O = n.node?.ref || "";
      if (!O) return "";
      const H = O.split(":")[0] || "", K = H.split("."), he = K[K.length - 1] || H;
      return he ? `${he.charAt(0).toUpperCase()}${he.slice(1)} module` : "";
    }), $ = W(() => !n.node || !g.value ? null : u5(oc(n.node.ref))), m = W(() => n.node?.ref === "kickside.inbox:block.review" && $.value?.config_schema.assignee?.readOnly === !0), I = W(() => m.value && typeof h.value.assignee == "string" && h.value.assignee !== ""), _ = W(() => {
      const O = $.value;
      if (!O || !m.value) return O;
      const H = { ...O.config_schema };
      return delete H.assignee, { config_schema: H };
    });
    function T() {
      if (!I.value) return;
      const O = { ...h.value };
      delete O.assignee, p(O);
    }
    const M = W(() => n.node && g.value ? Aw(n.node.ref) : void 0), A = W(() => jw(_.value, "workflow-extension-node")), D = W(() => Gw(_.value, "workflow-extension-node")), F = W(() => {
      const O = D.value && typeof D.value == "object" ? D.value.properties : null;
      return O && typeof O == "object" && !Array.isArray(O) ? Object.keys(O) : [];
    }), R = W(() => Object.fromEntries(
      F.value.filter((O) => h.value[O] !== void 0).map((O) => [O, h.value[O]])
    )), J = W(() => !!n.node && hi(n.node.kind)), k = W(() => !!n.node && (J.value || n.node.pinned === !0 || !!n.node.boundary)), C = W(() => n.node && J.value ? Rw[n.node.kind] : ""), x = W(() => {
      const O = h.value[C.value];
      return O && typeof O == "object" && !Array.isArray(O) ? O : { type: "object", properties: {} };
    }), P = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function L(O) {
      C.value && p({ ...h.value, [C.value]: O });
    }
    function U(O) {
      !n.node || !O || typeof O != "object" || Array.isArray(O) || p({ ...h.value, ...O });
    }
    function ee(O) {
      if (!A.value || !O || typeof O != "object" || Array.isArray(O)) return;
      const H = A.value.key;
      H in O && p({ ...h.value, [H]: O[H] });
    }
    function te(O) {
      if (!n.node) return;
      const H = { ...h.value };
      for (const K of F.value) delete H[K];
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
      ne.value = nt(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function Q() {
      const O = ne.value.trim();
      n.node && O && O !== n.node.title && i("update-node", { title: O });
    }
    function X(O) {
      if (!O || typeof O != "object" || Array.isArray(O)) return [];
      const H = O.properties;
      return !H || typeof H != "object" || Array.isArray(H) ? [] : Object.entries(H).map(([K, he]) => {
        const Ee = he && typeof he == "object" && !Array.isArray(he) ? String(he.type || "any") : "any";
        return { key: K, type: Ee };
      });
    }
    const q = W(() => X(n.nodeUpstreamSchema)), ce = W(() => {
      if (!n.node) return [];
      const O = n.node.output_schema ?? (n.node.ref ? Rs[n.node.ref]?.output_schema : void 0) ?? n.node.child_interface?.output_schema;
      return X(O);
    }), ke = W(() => {
      if (!n.node) return [];
      const O = n.node.error_schema ?? (n.node.ref ? Rs[n.node.ref]?.error_schema : void 0) ?? pp;
      return X(O);
    }), Ae = W(() => n.latestRunInput ?? n.upstreamPinnedOutput ?? null), be = W(() => n.hasPinnedOutput ? n.pinnedOutput : n.latestRunOutput ?? null), de = W(() => (n.nodeOutEdges || []).find((O) => O.portId === "failed" || O.tone === "err") || null);
    function V() {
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
    function z() {
      if (n.node)
        try {
          const O = JSON.parse(l.value);
          c.value = "", a.value = !1, i("toggle-pin", n.node.id, O);
        } catch {
          c.value = "Enter valid JSON to pin test output.";
        }
    }
    return (O, H) => (w(), N("aside", c5, [
      B(f(we), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: H[0] || (H[0] = (K) => i("close"))
      }, {
        default: ae(() => [
          B(f(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && d.value ? (w(), N(fe, { key: 0 }, [
        v("div", {
          class: $e(["wf-panel-hdr", f(dp)(d.value.hueVar)])
        }, [
          H[19] || (H[19] = v("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          v("span", d5, j(d.value.label), 1)
        ], 2),
        B(f(ct), {
          modelValue: ne.value,
          "onUpdate:modelValue": H[1] || (H[1] = (K) => ne.value = K),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: Q,
          onKeydown: ot(Q, ["enter"])
        }, null, 8, ["modelValue"]),
        v("p", f5, j(d.value.blurb), 1),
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
            class: $e(["wf-ins-tab", r.value === "settings" && "is-active"]),
            "aria-selected": r.value === "settings",
            tabindex: r.value === "settings" ? 0 : -1,
            onClick: H[2] || (H[2] = (K) => r.value = "settings"),
            onKeydown: H[3] || (H[3] = (K) => u(K, "settings"))
          }, "Settings", 42, p5),
          v("button", {
            type: "button",
            role: "tab",
            class: $e(["wf-ins-tab", r.value === "input" && "is-active"]),
            "aria-selected": r.value === "input",
            tabindex: r.value === "input" ? 0 : -1,
            onClick: H[4] || (H[4] = (K) => r.value = "input"),
            onKeydown: H[5] || (H[5] = (K) => u(K, "input"))
          }, "Input", 42, h5),
          v("button", {
            type: "button",
            role: "tab",
            class: $e(["wf-ins-tab", r.value === "output" && "is-active"]),
            "aria-selected": r.value === "output",
            tabindex: r.value === "output" ? 0 : -1,
            onClick: H[6] || (H[6] = (K) => r.value = "output"),
            onKeydown: H[7] || (H[7] = (K) => u(K, "output"))
          }, [
            H[20] || (H[20] = v("span", null, "Output", -1)),
            e.hasPinnedOutput ? (w(), N("span", g5)) : Y("", !0)
          ], 42, v5),
          v("button", {
            type: "button",
            role: "tab",
            class: $e(["wf-ins-tab", r.value === "retries" && "is-active"]),
            "aria-selected": r.value === "retries",
            tabindex: r.value === "retries" ? 0 : -1,
            onClick: H[8] || (H[8] = (K) => r.value = "retries"),
            onKeydown: H[9] || (H[9] = (K) => u(K, "retries"))
          }, "Retries", 42, m5)
        ], 512),
        Ft(v("div", y5, [
          J.value ? (w(), N(fe, { key: 0 }, [
            v("div", w5, [
              B(f(se), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              H[21] || (H[21] = v("span", null, "Workflow boundary · can’t be removed", -1))
            ]),
            B(Wl, {
              mode: "schema",
              "model-value": x.value,
              "reset-key": e.node.id,
              surface: `workflow.boundary.${e.node.kind}`,
              label: P.value,
              onChange: L
            }, null, 8, ["model-value", "reset-key", "surface", "label"]),
            v("p", b5, j(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
          ], 64)) : Y("", !0),
          g.value ? (w(), N(fe, { key: 1 }, [
            m.value ? (w(), N(fe, { key: 0 }, [
              H[23] || (H[23] = v("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
              I.value ? (w(), N("p", k5, "This step has a saved assignee from an earlier version.")) : Y("", !0),
              I.value ? (w(), ue(f(we), {
                key: 1,
                severity: "secondary",
                text: "",
                onClick: T
              }, {
                default: ae(() => [...H[22] || (H[22] = [
                  ye("Use Flow runner", -1)
                ])]),
                _: 1
              })) : Y("", !0)
            ], 64)) : Y("", !0),
            M.value ? (w(), N("div", _5, [
              v("div", $5, [
                v("span", E5, j(d.value.label) + " Configuration", 1),
                S.value ? (w(), N("span", x5, j(S.value), 1)) : Y("", !0)
              ]),
              v("div", S5, [
                B(er, {
                  tag: M.value,
                  schema: f(oc)(e.node.ref),
                  config: h.value,
                  onChange: U
                }, null, 8, ["tag", "schema", "config"])
              ])
            ])) : A.value ? (w(), N(fe, { key: 2 }, [
              v("div", C5, j(E.value ? "Fixed input overrides" : A.value.title || "Configuration"), 1),
              E.value ? (w(), N("p", N5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(er, {
                tag: A.value.tag,
                schema: A.value.schema,
                config: h.value,
                attrs: { value: h.value },
                onChange: ee
              }, null, 8, ["tag", "schema", "config", "attrs"])
            ], 64)) : Y("", !0),
            !M.value && D.value ? (w(), N(fe, { key: 3 }, [
              A.value ? Y("", !0) : (w(), N("div", I5, j(E.value ? "Fixed input overrides" : "Configuration"), 1)),
              E.value && !A.value ? (w(), N("p", M5, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Y("", !0),
              B(bg, {
                "workflow-id": e.workflowId,
                "reset-key": e.node.id,
                "config-schema": D.value,
                "current-config": R.value,
                "upstream-schema": e.nodeUpstreamSchema,
                onAccept: te,
                onUndo: te
              }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
              B(er, {
                tag: a6,
                schema: D.value,
                config: h.value,
                onChange: U
              }, null, 8, ["schema", "config"])
            ], 64)) : Y("", !0)
          ], 64)) : Y("", !0),
          f(fp)(e.node.kind) ? (w(), N(fe, { key: 2 }, [
            H[24] || (H[24] = v("div", { class: "wf-panel-label" }, "Workflow", -1)),
            B(r8, {
              "workflow-id": n.workflowId,
              "selected-id": le.value,
              "upstream-schema": n.nodeUpstreamSchema,
              onSelect: Z
            }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
            v("p", T5, j(f(N8)), 1)
          ], 64)) : Y("", !0),
          ie.value ? (w(), ue(rL, {
            key: 3,
            "workflow-id": e.workflowId,
            node: e.node,
            "upstream-schema": e.nodeUpstreamSchema,
            "combine-branch-conflict": e.combineBranchConflict,
            onUpdateNode: H[10] || (H[10] = (K) => i("update-node", K))
          }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Y("", !0),
          e.nodeOutEdges && e.nodeOutEdges.length ? (w(), N("div", O5, [
            H[25] || (H[25] = v("div", { class: "wf-ins-card-title" }, "Connected Ports", -1)),
            (w(!0), N(fe, null, Te(e.nodeOutEdges, (K) => (w(), N("button", {
              key: K.edgeId,
              type: "button",
              class: "wf-ins-kv wf-ins-kv--btn",
              onClick: (he) => i("select-edge", K.edgeId)
            }, [
              v("span", null, j(K.portLabel), 1),
              v("code", {
                class: $e(K.tone === "err" && "is-err")
              }, "→ " + j(K.targetTitle), 3)
            ], 8, A5))), 128))
          ])) : Y("", !0)
        ], 512), [
          [Mo, r.value === "settings"]
        ]),
        Ft(v("div", R5, [
          v("div", D5, [
            v("div", P5, [
              H[26] || (H[26] = v("span", null, "Upstream Input Payload", -1)),
              e.upstreamSourceTitle ? (w(), N("span", L5, j(e.upstreamSourceTitle), 1)) : Y("", !0)
            ]),
            Ae.value != null ? (w(), ue(pc, {
              key: 0,
              text: f(dc)(Ae.value)
            }, null, 8, ["text"])) : (w(), N("p", B5, "Run this workflow or pin an upstream step’s sample output to preview incoming data here."))
          ]),
          v("div", V5, [
            H[27] || (H[27] = v("div", { class: "wf-ins-card-title" }, "Expected Upstream Fields", -1)),
            q.value.length ? (w(!0), N(fe, { key: 0 }, Te(q.value, (K) => (w(), N("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128)) : (w(), N("p", F5, "No typed upstream fields declared yet."))
          ])
        ], 512), [
          [Mo, r.value === "input"]
        ]),
        Ft(v("div", z5, [
          v("div", H5, [
            v("div", U5, [
              v("strong", null, j(e.hasPinnedOutput ? "Test output pinned" : "Pin test output"), 1),
              v("small", null, j(e.hasPinnedOutput ? "Saved locally for inspecting this step and downstream Input tabs while editing. Test runs still execute every step." : "Save a local sample output to inspect here and in downstream Input tabs while editing."), 1)
            ]),
            v("button", {
              type: "button",
              class: $e(["wf-pin-btn", e.hasPinnedOutput && "is-pinned"]),
              onClick: V
            }, [
              B(f(se), {
                icon: e.hasPinnedOutput ? "tabler:pin-filled" : "tabler:pin",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", null, j(e.hasPinnedOutput ? "Pinned" : "Pin data"), 1)
            ], 2)
          ]),
          a.value ? (w(), N("div", q5, [
            H[30] || (H[30] = v("div", { class: "wf-ins-card-title" }, "Pin JSON Snapshot", -1)),
            Ft(v("textarea", {
              "onUpdate:modelValue": H[11] || (H[11] = (K) => l.value = K),
              class: "wf-pin-textarea wf-mono",
              rows: "6",
              "aria-label": "Pinned test output JSON"
            }, null, 512), [
              [fr, l.value]
            ]),
            c.value ? (w(), N("p", W5, j(c.value), 1)) : Y("", !0),
            v("div", j5, [
              B(f(we), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: H[12] || (H[12] = (K) => a.value = !1)
              }, {
                default: ae(() => [...H[28] || (H[28] = [
                  ye("Cancel", -1)
                ])]),
                _: 1
              }),
              B(f(we), {
                size: "small",
                onClick: z
              }, {
                default: ae(() => [...H[29] || (H[29] = [
                  ye("Save pin", -1)
                ])]),
                _: 1
              })
            ])
          ])) : Y("", !0),
          v("div", G5, [
            v("div", Y5, [
              v("span", null, j(e.hasPinnedOutput ? "Pinned Output Snapshot" : "Last Run Output"), 1)
            ]),
            be.value != null ? (w(), ue(pc, {
              key: 0,
              text: f(dc)(be.value)
            }, null, 8, ["text"])) : (w(), N("p", X5, "No output recorded yet. Run the workflow or click Pin data to seed a test snapshot."))
          ]),
          ce.value.length ? (w(), N("div", K5, [
            H[31] || (H[31] = v("div", { class: "wf-ins-card-title" }, "Output Schema", -1)),
            (w(!0), N(fe, null, Te(ce.value, (K) => (w(), N("div", {
              key: K.key,
              class: "wf-ins-kv"
            }, [
              v("span", null, j(K.key), 1),
              v("code", null, j(K.type), 1)
            ]))), 128))
          ])) : Y("", !0),
          v("div", Z5, [
            H[32] || (H[32] = v("div", { class: "wf-ins-card-title" }, "Error Payload Schema", -1)),
            (w(!0), N(fe, null, Te(ke.value, (K) => (w(), N("div", {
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
        Ft(v("div", J5, [
          e.node && y.value && b.value ? (w(), ue(k8, {
            key: e.node.id,
            node: e.node,
            execution: b.value,
            onUpdateNode: H[13] || (H[13] = (K) => i("update-node", K))
          }, null, 8, ["node", "execution"])) : (w(), N("div", Q5, [...H[33] || (H[33] = [
            v("div", { class: "wf-ins-card-title" }, "Retry Policy", -1),
            v("p", { class: "wf-panel-hint" }, "This step executes without configurable retry overrides.", -1)
          ])])),
          v("div", e6, [
            H[35] || (H[35] = v("div", { class: "wf-ins-card-title" }, "Failure Routing", -1)),
            v("div", t6, [
              H[34] || (H[34] = v("span", null, "On Failed", -1)),
              de.value ? (w(), N("code", n6, "→ " + j(de.value.targetTitle), 1)) : (w(), N("code", o6, "Unwired"))
            ])
          ])
        ], 512), [
          [Mo, r.value === "retries"]
        ]),
        k.value ? (w(), N("div", i6, [
          v("p", r6, [
            B(f(se), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            H[36] || (H[36] = v("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (w(), N("div", s6, [
          B(f(we), {
            severity: "danger",
            outlined: "",
            onClick: H[14] || (H[14] = (K) => i("remove-node"))
          }, {
            default: ae(() => [
              B(f(se), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              H[37] || (H[37] = v("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (w(), ue(n5, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: H[15] || (H[15] = (K) => i("update-edge", K)),
        onRemoveEdge: H[16] || (H[16] = (K) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (w(), ue(a5, {
        key: 2,
        note: e.note,
        onUpdateNote: H[17] || (H[17] = (K) => i("update-note", K)),
        onRemoveNote: H[18] || (H[18] = (K) => i("remove-note"))
      }, null, 8, ["note"])) : Y("", !0)
    ]));
  }
}), l6 = {
  key: 0,
  class: "wf-sim-field"
}, u6 = {
  key: 1,
  class: "wf-sim-note"
}, c6 = /* @__PURE__ */ Ce({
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
    return (o, r) => (w(), ue(f(qt), {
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
          outlined: "",
          onClick: r[2] || (r[2] = (s) => n("close"))
        }),
        B(f(we), {
          disabled: !e.canRun,
          onClick: r[3] || (r[3] = (s) => n("run"))
        }, {
          default: ae(() => [
            B(f(se), {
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
        e.hasFields ? (w(), N("div", l6, [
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
        ])) : (w(), N("p", u6, "This Workflow needs no input.")),
        e.valid ? Y("", !0) : (w(), ue(f(Xe), {
          key: 2,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ae(() => [...r[5] || (r[5] = [
            ye("Fix the JSON above before running.", -1)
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
            ye(j(e.errorMessage), 1)
          ]),
          _: 1
        })) : Y("", !0)
      ]),
      _: 1
    }));
  }
});
function Eg(e) {
  const t = G(null);
  let n = null;
  function i() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return je(async () => {
    await ze(), i(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(i), n.observe(t.value));
  }), et(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const Xf = "Mapped automatically", Ka = "Mapped automatically — view", d6 = "Click to open the full mapper.";
function f6(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const p6 = "What should flow here?", Kf = "e.g. use the first search result’s link", h6 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", v6 = "Draft", g6 = "Drafting from your description — this can take up to a minute.", m6 = "Here’s the mapping I drafted", y6 = "Apply", Zf = "Open mapper", Jf = "Redraft", Qf = "Dismiss", ep = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", w6 = "The connection stays — it needs a mapping before this Workflow can run.", b6 = { class: "wf-intent-hd" }, k6 = {
  key: 0,
  class: "wf-intent-needs"
}, _6 = {
  key: 1,
  class: "wf-intent-note"
}, $6 = {
  key: 2,
  class: "wf-intent-help"
}, E6 = { class: "wf-intent-foot" }, x6 = { class: "wf-intent-hd" }, S6 = {
  key: 0,
  class: "wf-intent-summary"
}, C6 = {
  key: 1,
  class: "wf-intent-rows"
}, N6 = { class: "wf-intent-src" }, I6 = { class: "wf-intent-tgt" }, M6 = {
  key: 1,
  class: "wf-intent-raw"
}, T6 = {
  key: 2,
  class: "wf-intent-topology"
}, O6 = { class: "wf-intent-step" }, A6 = { class: "wf-intent-raw" }, R6 = {
  key: 3,
  class: "wf-intent-topology"
}, D6 = {
  key: 4,
  class: "wf-intent-topology"
}, P6 = { class: "wf-intent-step" }, L6 = { class: "wf-intent-foot" }, B6 = { class: "wf-intent-hd wf-intent-hd--err" }, V6 = { class: "wf-intent-help" }, F6 = { class: "wf-intent-foot" }, z6 = /* @__PURE__ */ Ce({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Eg((I) => i("measure", I)), r = G("intent"), s = G(""), a = G(null), l = G(""), c = G(null);
    let u = null;
    function d() {
      const I = c.value?.$el;
      I instanceof HTMLInputElement && I.focus();
    }
    je(() => ze(d));
    function h() {
      u?.abort(), u = null, r.value = "intent", s.value = "", a.value = null, l.value = "", ze(d);
    }
    Ne(() => n.edge.id, h), et(() => u?.abort());
    const p = W(() => n.edge.unresolved.map((I) => I.title).filter(Boolean)), g = W(() => {
      const I = a.value?.kind === "mapping" ? a.value.transform : "", _ = hv(I);
      return _ && _.length ? _ : null;
    }), b = W(() => a.value?.kind === "condition" ? "Add a Condition?" : a.value?.kind === "failure_route" ? "Use the Failed route?" : a.value?.kind === "insert_node" ? "Suggested step" : m6), y = W(() => a.value?.kind === "condition" ? "tabler:arrows-split-2" : a.value?.kind === "failure_route" ? "tabler:route-x-2" : a.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), E = W(() => a.value?.kind === "condition" ? "Add Condition" : a.value?.kind === "failure_route" ? "Use Failed route" : a.value?.kind === "insert_node" ? "Show in palette" : y6);
    async function S() {
      const I = s.value.trim();
      if (!I || r.value === "drafting") return;
      u?.abort();
      const _ = new AbortController(), T = n.edge.id;
      u = _, r.value = "drafting", l.value = "";
      const M = await XL(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        I,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        _.signal
      );
      _.signal.aborted || u !== _ || n.edge.id !== T || (u = null, ZL(M) ? (a.value = M, r.value = "preview") : (l.value = M.error || ep, r.value = "error"));
    }
    function $() {
      const I = a.value;
      I && (I.kind === "insert_node" ? i("suggest-node", I.block_id) : (I.kind !== "failure_route" || I.available) && i("accept", I));
    }
    function m() {
      r.value = "intent", ze(d);
    }
    return (I, _) => (w(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: _[6] || (_[6] = ot(Re((T) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: _[7] || (_[7] = Re(() => {
      }, ["stop"]))
    }, [
      B(f(we), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(Qf),
        onClick: _[0] || (_[0] = (T) => i("dismiss"))
      }, {
        default: ae(() => [
          B(f(se), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? (w(), N(fe, { key: 0 }, [
        v("div", b6, [
          B(f(se), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          v("span", null, j(f(p6)), 1)
        ]),
        p.value.length ? (w(), N("p", k6, [
          _[8] || (_[8] = ye("Needs ", -1)),
          v("strong", null, j(p.value.join(", ")), 1),
          _[9] || (_[9] = ye(".", -1))
        ])) : Y("", !0),
        B(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[1] || (_[1] = (T) => s.value = T),
          class: "wf-intent-input",
          placeholder: f(Kf),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: ot(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (w(), N("p", _6, [
          B(f(xt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          ye(" " + j(f(g6)), 1)
        ])) : (w(), N("p", $6, j(f(h6)), 1)),
        v("div", E6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: _[2] || (_[2] = (T) => i("dismiss"))
          }, {
            default: ae(() => [
              ye(j(f(Qf)), 1)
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
              r.value !== "drafting" ? (w(), ue(f(se), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : Y("", !0),
              v("span", null, j(f(v6)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (w(), N(fe, { key: 1 }, [
        v("div", x6, [
          B(f(se), {
            icon: y.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          v("span", null, j(b.value), 1)
        ]),
        a.value?.summary ? (w(), N("p", S6, j(a.value.summary), 1)) : Y("", !0),
        a.value?.kind === "mapping" ? (w(), N("div", C6, [
          g.value && g.value.length ? (w(!0), N(fe, { key: 0 }, Te(g.value, (T) => (w(), N("div", {
            key: T.key,
            class: "wf-intent-row"
          }, [
            v("code", N6, j(T.rhs), 1),
            B(f(se), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            v("code", I6, j(T.key), 1)
          ]))), 128)) : (w(), N("code", M6, j(a.value.transform), 1))
        ])) : a.value?.kind === "condition" ? (w(), N("div", T6, [
          v("span", O6, [
            B(f(se), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            _[10] || (_[10] = ye("Condition", -1))
          ]),
          v("code", A6, j(a.value.predicate), 1),
          _[11] || (_[11] = v("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : a.value?.kind === "failure_route" ? (w(), N("div", R6, [
          v("span", {
            class: $e(["wf-intent-step", !a.value.available && "is-unavailable"])
          }, [
            B(f(se), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            _[12] || (_[12] = ye("Failed", -1))
          ], 2),
          a.value.available ? Y("", !0) : (w(), ue(f(Xe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: ae(() => [..._[13] || (_[13] = [
              ye("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : a.value?.kind === "insert_node" ? (w(), N("div", D6, [
          v("span", P6, [
            B(f(se), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            ye(j(a.value.block_title), 1)
          ]),
          _[14] || (_[14] = v("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Y("", !0),
        v("div", L6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: ae(() => [
              ye(j(f(Jf)), 1)
            ]),
            _: 1
          }),
          a.value?.kind === "mapping" ? (w(), ue(f(we), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: _[3] || (_[3] = (T) => i("open-mapper"))
          }, {
            default: ae(() => [
              ye(j(f(Zf)), 1)
            ]),
            _: 1
          })) : Y("", !0),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: a.value?.kind === "failure_route" && !a.value.available,
            onClick: $
          }, {
            default: ae(() => [
              B(f(se), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              v("span", null, j(E.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (w(), N(fe, { key: 2 }, [
        v("div", B6, [
          B(f(se), {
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
            ye(j(l.value || f(ep)), 1)
          ]),
          _: 1
        }),
        B(f(ct), {
          ref_key: "inputEl",
          ref: c,
          modelValue: s.value,
          "onUpdate:modelValue": _[4] || (_[4] = (T) => s.value = T),
          class: "wf-intent-input",
          placeholder: f(Kf),
          "aria-label": "What should flow across this connection",
          onKeydown: ot(Re(S, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        v("p", V6, j(f(w6)), 1),
        v("div", F6, [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            onClick: _[5] || (_[5] = (T) => i("open-mapper"))
          }, {
            default: ae(() => [
              ye(j(f(Zf)), 1)
            ]),
            _: 1
          }),
          B(f(we), {
            class: "wf-intent-submit",
            disabled: !s.value.trim(),
            onClick: S
          }, {
            default: ae(() => [
              B(f(se), {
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
}), H6 = { class: "wf-automap-hd" }, U6 = { class: "wf-automap-title" }, q6 = { class: "wf-automap-count" }, W6 = { class: "wf-automap-pairs" }, j6 = ["title"], G6 = { class: "wf-automap-src" }, Y6 = { class: "wf-automap-tgt" }, X6 = { class: "wf-automap-hint" }, K6 = { class: "wf-automap-tracelbl" }, Z6 = {
  key: 0,
  class: "wf-automap-why"
}, J6 = 2600, Q6 = 1200, eB = /* @__PURE__ */ Ce({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Eg((p) => i("measure", p)), r = G("reveal"), s = G(!1);
    let a = null;
    const l = W(() => n.entry.result.fields), c = W(() => f6(l.value.length));
    function u(p) {
      a && clearTimeout(a), a = setTimeout(() => {
        r.value = "trace";
      }, p);
    }
    function d() {
      a && (clearTimeout(a), a = null);
    }
    function h() {
      r.value === "reveal" && u(Q6);
    }
    return je(() => u(J6)), et(() => {
      a && clearTimeout(a);
    }), (p, g) => (w(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: g[7] || (g[7] = Re(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? (w(), ue(f(we), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(Xf)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: h,
        onClick: g[0] || (g[0] = (b) => i("open", e.entry.id))
      }, {
        default: ae(() => [
          v("span", H6, [
            B(f(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", U6, j(f(Xf)), 1),
            v("span", q6, j(c.value), 1)
          ]),
          v("span", W6, [
            (w(!0), N(fe, null, Te(l.value, (b) => (w(), N("span", {
              key: b.key,
              class: "wf-automap-pair",
              title: b.why
            }, [
              v("code", G6, j(b.sourceName), 1),
              B(f(se), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              v("code", Y6, j(b.title), 1)
            ], 8, j6))), 128))
          ]),
          v("span", X6, j(f(d6)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (w(), N("div", {
        key: 1,
        class: $e(["wf-automap-trace", { "is-open": s.value }]),
        onMouseenter: g[3] || (g[3] = (b) => s.value = !0),
        onMouseleave: g[4] || (g[4] = (b) => s.value = !1),
        onFocusin: g[5] || (g[5] = (b) => s.value = !0),
        onFocusout: g[6] || (g[6] = (b) => s.value = !1)
      }, [
        B(f(we), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Ka),
          title: f(Ka),
          onClick: g[1] || (g[1] = (b) => i("open", e.entry.id))
        }, {
          default: ae(() => [
            B(f(se), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            v("span", K6, j(f(Ka)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        B(f(we), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: g[2] || (g[2] = (b) => i("dismiss", e.entry.id))
        }, {
          default: ae(() => [
            B(f(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        s.value ? (w(), N("div", Z6, [
          (w(!0), N(fe, null, Te(l.value, (b) => (w(), N("p", {
            key: b.key,
            class: "wf-automap-whyline"
          }, j(b.why), 1))), 128))
        ])) : Y("", !0)
      ], 34))
    ], 544));
  }
}), tB = { class: "wf-top" }, nB = { class: "wf-top-identity" }, oB = ["title"], iB = {
  key: 1,
  class: "wf-top-slash",
  "aria-hidden": "true"
}, rB = ["title"], sB = { class: "wf-top-status-full" }, aB = { class: "wf-top-status-short" }, lB = {
  key: 3,
  class: "wf-top-count"
}, uB = { class: "wf-toolbar-menu-wrap" }, cB = ["disabled"], dB = ["aria-pressed"], fB = { class: "wf-toolbar-menu-wrap" }, pB = ["disabled"], hB = /* @__PURE__ */ Ce({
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
    const n = e, i = W(() => Uv(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : $l), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${$l}.`), s = W(() => n.publishedVersion > 0 && !n.hasDraftChanges ? {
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
      async function _() {
        $.value = !$.value, $.value && (await ze(), I.value?.querySelector("button:not(:disabled)")?.focus());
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
        const F = Array.from(I.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!F.length) return;
        D.preventDefault();
        const R = F.indexOf(document.activeElement), J = D.key === "Home" ? 0 : D.key === "End" ? F.length - 1 : D.key === "ArrowDown" ? (R + 1 + F.length) % F.length : (R - 1 + F.length) % F.length;
        F[J].focus();
      }
      return { open: $, button: m, menu: I, toggle: _, close: T, choose: M, onKeydown: A };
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
    return ($, m) => (w(), N("header", tB, [
      v("div", nB, [
        B(f(we), {
          severity: "secondary",
          text: "",
          rounded: "",
          title: "Back to Workflows",
          "aria-label": "Back to Workflows",
          onClick: m[0] || (m[0] = (I) => a("back"))
        }, {
          default: ae(() => [
            B(f(se), {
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
          B(f(se), {
            icon: "tabler:folder",
            "aria-hidden": "true"
          }),
          v("span", null, j(e.workflowFolder), 1)
        ], 8, oB)) : Y("", !0),
        e.workflowFolder && e.workflowTitle ? (w(), N("span", iB, "/")) : Y("", !0),
        e.workflowTitle ? (w(), N("span", {
          key: 2,
          class: "wf-top-title",
          title: e.workflowTitle
        }, j(e.workflowTitle), 9, rB)) : Y("", !0),
        v("span", {
          class: $e(["wf-top-status", `is-${s.value.tone}`])
        }, [
          m[20] || (m[20] = v("span", {
            class: "wf-top-status-dot",
            "aria-hidden": "true"
          }, null, -1)),
          v("span", sB, j(s.value.full), 1),
          v("span", aB, j(s.value.short), 1)
        ], 2),
        e.countLabel ? (w(), N("span", lB, j(e.countLabel), 1)) : Y("", !0)
      ]),
      m[32] || (m[32] = v("div", { class: "wf-top-spacer" }, null, -1)),
      B(f(yb), { class: "wf-edit-actions" }, {
        default: ae(() => [
          B(f(we), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: m[1] || (m[1] = (I) => a("undo"))
          }, {
            default: ae(() => [
              B(f(se), {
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
            default: ae(() => [
              B(f(se), {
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
            default: ae(() => [
              B(f(se), {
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
      v("div", uB, [
        B(f(we), {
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
            B(f(se), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            m[21] || (m[21] = v("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(u).open.value ? (w(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[4] || (m[4] = (I) => f(u).close())
        })) : Y("", !0),
        f(u).open.value ? (w(), N("div", {
          key: 1,
          ref: y,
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
            B(f(se), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            m[22] || (m[22] = ye("Fit view", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: m[6] || (m[6] = (I) => f(u).choose(() => a("auto-layout")))
          }, [
            B(f(se), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            m[23] || (m[23] = ye("Auto layout", -1))
          ], 8, cB),
          v("button", {
            role: "menuitem",
            onClick: m[7] || (m[7] = (I) => f(u).choose(() => a("toggle-direction")))
          }, [
            B(f(se), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ye("Lay out " + j(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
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
            B(f(se), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ye(j(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, dB)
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
        default: ae(() => [
          B(f(se), {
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
        default: ae(() => [
          B(f(se), {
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
        default: ae(() => [
          B(f(se), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          m[27] || (m[27] = v("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      m[35] || (m[35] = v("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? Y("", !0) : (w(), ue(f(we), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: m[13] || (m[13] = (I) => a("run", l(I)))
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
      B(f(we), {
        class: "wf-run-published-btn",
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: m[14] || (m[14] = (I) => a("run-published", l(I)))
      }, {
        default: ae(() => [...m[28] || (m[28] = [
          ye("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      v("div", fB, [
        B(f(we), {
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
            B(f(se), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(d).open.value ? (w(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: m[15] || (m[15] = (I) => f(d).close())
        })) : Y("", !0),
        f(d).open.value ? (w(), N("div", {
          key: 1,
          ref: S,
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
            B(f(se), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            m[29] || (m[29] = ye("Share", -1))
          ]),
          v("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: m[17] || (m[17] = (I) => f(d).choose(() => a("export")))
          }, [
            B(f(se), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            m[30] || (m[30] = ye("Export", -1))
          ], 8, pB)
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
}), vB = { class: "kx-modal-head-icon" }, gB = { class: "kx-modal-body" }, mB = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, yB = { class: "wf-connections-field" }, wB = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, bB = { class: "wf-connections-field" }, kB = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, _B = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, $B = { key: 1 }, EB = /* @__PURE__ */ Ce({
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
    return (b, y) => (w(), ue(f(qt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": h,
      onKeydownCapture: ot(p, ["esc"])
    }, {
      header: ae(() => [
        v("span", vB, [
          B(f(se), {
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
        B(f(we), {
          severity: "secondary",
          outlined: "",
          onClick: y[2] || (y[2] = (E) => i("close"))
        }, {
          default: ae(() => [...y[8] || (y[8] = [
            ye("Close", -1)
          ])]),
          _: 1
        }),
        B(f(we), {
          disabled: e.disabled,
          onClick: g
        }, {
          default: ae(() => [...y[9] || (y[9] = [
            ye("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ae(() => [
        v("div", gB, [
          v("div", mB, [
            v("div", yB, [
              y[4] || (y[4] = v("label", { for: "wf-connection-source" }, [
                ye("From "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(f(Ht), {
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
              u.value ? (w(), N("small", wB, "Choose a source step and output.")) : Y("", !0)
            ]),
            v("div", bB, [
              y[5] || (y[5] = v("label", { for: "wf-connection-target" }, [
                ye("To "),
                v("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              B(f(Ht), {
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
              d.value ? (w(), N("small", kB, "Choose a destination step.")) : Y("", !0)
            ])
          ]),
          v("section", _B, [
            y[7] || (y[7] = v("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (w(), N("ul", $B, [
              (w(!0), N(fe, null, Te(e.edges, (E) => (w(), N("li", {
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
                  onClick: (S) => i("remove", E.id)
                }, {
                  default: ae(() => [
                    B(f(se), {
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
                ye("There are no connections yet.", -1)
              ])]),
              _: 1
            }))
          ])
        ])
      ]),
      _: 1
    }));
  }
}), xB = { class: "wf-drop-search" }, SB = {
  class: "wf-drop-list",
  role: "listbox"
}, CB = ["aria-selected", "onMouseenter", "onClick"], NB = { class: "wf-drop-title" }, IB = { class: "wf-drop-cat" }, MB = {
  key: 0,
  class: "wf-drop-empty"
}, TB = /* @__PURE__ */ Ce({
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
    }), (d, h) => (w(), N(fe, null, [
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
        v("div", xB, [
          B(f(se), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Ft(v("input", {
            ref_key: "inputEl",
            ref: s,
            "onUpdate:modelValue": h[2] || (h[2] = (p) => o.value = p),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [fr, o.value]
          ])
        ]),
        v("ul", SB, [
          (w(!0), N(fe, null, Te(a.value, (p, g) => (w(), N("li", {
            key: p.paletteId
          }, [
            v("button", {
              class: $e(["wf-drop-item", { on: g === r.value }]),
              role: "option",
              "aria-selected": g === r.value,
              onMouseenter: (b) => r.value = g,
              onClick: (b) => i("pick", p)
            }, [
              B(f(se), {
                icon: p.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", NB, j(p.title), 1),
              v("span", IB, j(p.category), 1)
            ], 42, CB)
          ]))), 128)),
          a.value.length ? Y("", !0) : (w(), N("li", MB, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), OB = ["aria-label"], AB = { class: "wf-pp-head" }, RB = { class: "wf-pp-title" }, DB = { class: "wf-pp-sec-label" }, PB = { class: "wf-pp-search" }, LB = { class: "wf-pp-step-list" }, BB = ["onClick"], VB = { class: "wf-pp-action-label" }, FB = {
  key: 0,
  class: "wf-pp-empty"
}, zB = { class: "wf-pp-conn-list" }, HB = ["data-edge-id"], UB = { class: "wf-pp-conn-to" }, qB = { class: "wf-pp-conn-map" }, WB = { class: "wf-pp-conn-actions" }, jB = ["title", "aria-label", "onClick"], GB = ["title", "aria-label", "onClick"], YB = ["title", "aria-label", "onClick"], XB = ["title", "aria-label", "onClick"], KB = { class: "wf-pp-conn" }, ZB = { class: "wf-pp-conn-to" }, JB = { class: "wf-pp-conn-map" }, QB = {
  key: 0,
  class: "wf-pp-search"
}, eV = { class: "wf-pp-step-list" }, tV = ["onClick"], nV = { class: "wf-pp-action-label" }, oV = { class: "wf-pp-sec-label" }, iV = ["onClick"], rV = { class: "wf-pp-action-label" }, sV = {
  key: 2,
  class: "wf-pp-empty"
}, aV = {
  key: 1,
  class: "wf-pp-empty"
}, lV = /* @__PURE__ */ Ce({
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
    return je(() => window.addEventListener("keydown", y)), et(() => window.removeEventListener("keydown", y)), (E, S) => (w(), N(fe, null, [
      v("div", {
        class: "wf-port-pop-backdrop",
        onClick: S[0] || (S[0] = ($) => i("close"))
      }),
      v("div", {
        class: $e(["wf-port-pop", [`wf-port-pop--${e.tone}`, `wf-port-pop--caret-${e.caretSide}`]]),
        role: "dialog",
        "aria-label": `${e.portLabel} port connection`,
        style: Ge({ left: `${e.left}px`, top: `${e.top}px` }),
        onClick: S[9] || (S[9] = Re(() => {
        }, ["stop"]))
      }, [
        v("div", AB, [
          v("div", RB, [
            v("span", {
              class: $e(["wf-pp-badge", `wf-pp-badge--${e.tone}`])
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
            B(f(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        o.value ? (w(), N(fe, { key: 0 }, [
          v("div", DB, [
            v("button", {
              type: "button",
              class: "wf-pp-back",
              onClick: g
            }, [
              B(f(se), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              v("span", null, j(r.value ? "Choose step to insert" : `Add step on ${e.portLabel}`), 1)
            ])
          ]),
          v("div", PB, [
            B(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Ft(v("input", {
              "onUpdate:modelValue": S[2] || (S[2] = ($) => s.value = $),
              type: "search",
              placeholder: "Search steps…",
              "aria-label": "Search steps"
            }, null, 512), [
              [fr, s.value]
            ])
          ]),
          v("div", LB, [
            (w(!0), N(fe, null, Te(h.value, ($) => (w(), N("button", {
              key: $.paletteId,
              type: "button",
              class: "wf-pp-action",
              onClick: (m) => b($)
            }, [
              B(f(se), {
                icon: $.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("span", VB, j($.title), 1)
            ], 8, BB))), 128)),
            h.value.length ? Y("", !0) : (w(), N("p", FB, "No steps match “" + j(s.value) + "”.", 1))
          ])
        ], 64)) : l.value ? (w(), N(fe, { key: 1 }, [
          v("div", zB, [
            (w(!0), N(fe, null, Te(e.connections, ($) => (w(), N("div", {
              key: $.edgeId,
              class: "wf-pp-conn wf-pp-conn--multi",
              "data-edge-id": $.edgeId
            }, [
              v("div", UB, "→ " + j($.targetTitle), 1),
              v("div", qB, j($.mappingSummary), 1),
              v("div", WB, [
                v("button", {
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Jump to ${$.targetTitle}`,
                  "aria-label": `Jump to ${$.targetTitle}`,
                  onClick: (m) => i("jump-node", $.targetId)
                }, [
                  B(f(se), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  }),
                  S[10] || (S[10] = v("span", null, "Jump", -1))
                ], 8, jB),
                e.readOnly ? Y("", !0) : (w(), N("button", {
                  key: 0,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Edit mapping to ${$.targetTitle}`,
                  "aria-label": `Edit mapping to ${$.targetTitle}`,
                  onClick: (m) => i("edit-edge", $.edgeId)
                }, [
                  B(f(se), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  S[11] || (S[11] = v("span", null, "Map", -1))
                ], 8, GB)),
                !e.readOnly && e.quickSteps.length ? (w(), N("button", {
                  key: 1,
                  type: "button",
                  class: "wf-pp-mini-btn",
                  title: `Insert step before ${$.targetTitle}`,
                  "aria-label": `Insert step before ${$.targetTitle}`,
                  onClick: (m) => p($.edgeId)
                }, [
                  B(f(se), {
                    icon: "tabler:circle-plus",
                    "aria-hidden": "true"
                  }),
                  S[12] || (S[12] = v("span", null, "Insert", -1))
                ], 8, YB)) : Y("", !0),
                e.readOnly ? Y("", !0) : (w(), N("button", {
                  key: 2,
                  type: "button",
                  class: "wf-pp-mini-btn wf-pp-mini-btn--danger",
                  title: `Disconnect ${$.targetTitle}`,
                  "aria-label": `Disconnect ${$.targetTitle}`,
                  onClick: (m) => i("disconnect-edge", $.edgeId)
                }, [
                  B(f(se), {
                    icon: "tabler:unlink",
                    "aria-hidden": "true"
                  })
                ], 8, XB))
              ])
            ], 8, HB))), 128))
          ]),
          !e.readOnly && e.quickSteps.length ? (w(), N("button", {
            key: 0,
            type: "button",
            class: "wf-pp-action",
            onClick: S[3] || (S[3] = ($) => p(void 0))
          }, [
            B(f(se), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            S[13] || (S[13] = v("span", null, "+ Connect another step…", -1))
          ])) : Y("", !0)
        ], 64)) : a.value ? (w(), N(fe, { key: 2 }, [
          v("div", KB, [
            v("div", ZB, "→ " + j(a.value.targetTitle), 1),
            v("div", JB, j(a.value.mappingSummary), 1)
          ]),
          v("button", {
            type: "button",
            class: "wf-pp-action",
            onClick: S[4] || (S[4] = ($) => i("jump-node", a.value.targetId))
          }, [
            B(f(se), {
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
            B(f(se), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            S[14] || (S[14] = v("span", null, "Edit payload mapping", -1))
          ])),
          !e.readOnly && e.quickSteps.length ? (w(), N("button", {
            key: 1,
            type: "button",
            class: "wf-pp-action",
            onClick: S[6] || (S[6] = ($) => p(a.value.edgeId))
          }, [
            B(f(se), {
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
            B(f(se), {
              icon: "tabler:unlink",
              "aria-hidden": "true"
            }),
            v("span", null, "Disconnect " + j(e.portLabel) + " edge", 1)
          ]))
        ], 64)) : (w(), N(fe, { key: 3 }, [
          !e.readOnly && (e.routeTargets.length || e.quickSteps.length) ? (w(), N("div", QB, [
            B(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            Ft(v("input", {
              "onUpdate:modelValue": S[8] || (S[8] = ($) => s.value = $),
              type: "search",
              placeholder: "Filter steps or targets…",
              "aria-label": "Filter steps or targets"
            }, null, 512), [
              [fr, s.value]
            ])
          ])) : Y("", !0),
          v("div", eV, [
            d.value.length && !e.readOnly ? (w(), N(fe, { key: 0 }, [
              S[15] || (S[15] = v("div", { class: "wf-pp-sec-label" }, "Route to existing step", -1)),
              (w(!0), N(fe, null, Te(d.value, ($) => (w(), N("button", {
                key: $.nodeId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("connect-existing", $.nodeId)
              }, [
                B(f(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", nV, "Route to " + j($.title), 1)
              ], 8, tV))), 128))
            ], 64)) : Y("", !0),
            h.value.length && !e.readOnly ? (w(), N(fe, { key: 1 }, [
              v("div", oV, "Or add a new step on " + j(e.portLabel), 1),
              (w(!0), N(fe, null, Te(h.value, ($) => (w(), N("button", {
                key: $.paletteId,
                type: "button",
                class: "wf-pp-action",
                onClick: (m) => i("insert-step", $)
              }, [
                B(f(se), {
                  icon: $.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", rV, "+ Add " + j($.title), 1)
              ], 8, iV))), 128))
            ], 64)) : Y("", !0),
            !e.readOnly && u.value && !d.value.length && !h.value.length ? (w(), N("p", sV, " No targets or steps match “" + j(s.value) + "”. ", 1)) : Y("", !0)
          ]),
          e.readOnly ? (w(), N("p", aV, "This port is not connected in this run.")) : Y("", !0)
        ], 64))
      ], 14, OB)
    ], 64));
  }
}), uV = ["disabled"], cV = ["disabled"], dV = ["disabled"], fV = ["title"], pV = {
  key: 0,
  class: "wf-err-code"
}, hV = { class: "wf-body" }, vV = {
  key: 0,
  class: "wf-snap-guides",
  "aria-hidden": "true"
}, gV = ["x1", "x2"], mV = ["y1", "y2"], yV = {
  key: 1,
  class: "wf-drag-hud",
  role: "status",
  "aria-live": "polite"
}, wV = {
  key: 3,
  class: "wf-empty-canvas"
}, bV = {
  key: 4,
  class: "wf-run-fail-strip",
  role: "status"
}, kV = { class: "wf-run-fail-strip-txt" }, _V = { key: 0 }, $V = {
  key: 7,
  class: "wf-canvas-loading"
}, EV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = lp(n.model), r = De(o, "rootEl"), s = De(o, "canvasEl"), a = De(o, "shareHost"), l = De(o, "paneMenuEl"), c = De(o, "nodeMenuEl");
    function u(h) {
      h.target === h.currentTarget && o.closeInspector();
    }
    const d = t;
    return (h, p) => (w(), N("div", {
      ref_key: "rootEl",
      ref: r,
      class: $e(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: p[33] || (p[33] = //@ts-ignore
      (...g) => f(o).onKeyDown && f(o).onKeyDown(...g))
    }, [
      B(f(Ep), { group: "node-delete" }),
      B(hB, {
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
      f(o).publishedRunOpen ? (w(), ue(H4, {
        key: 0,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Y("", !0),
      f(o).connectionsOpen ? (w(), ue(EB, {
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
      f(o).runsOpen ? (w(), ue(r4, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: p[4] || (p[4] = (g) => {
          f(o).closeRuns(), f(o).viewRun(g);
        }),
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onClose"])) : Y("", !0),
      f(o).simOpen ? (w(), ue(c6, {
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
      f(o).historyOpen ? (w(), ue(L4, {
        key: 4,
        "workflow-id": f(i),
        "definition-edit-seq": f(o).definitionEditSeq,
        "require-saved-edits": f(o).requireSavedEdits,
        onClose: f(o).closeHistory,
        onRestore: p[5] || (p[5] = (g, b) => d("open-workflow", g, b))
      }, null, 8, ["workflow-id", "definition-edit-seq", "require-saved-edits", "onClose"])) : Y("", !0),
      f(o).addTriggerOpen ? (w(), ue(j4, {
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
      f(o).dropPicker ? (w(), ue(TB, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : Y("", !0),
      f(o).paneMenu ? (w(), N(fe, { key: 8 }, [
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
            B(f(se), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            p[34] || (p[34] = ye(" Add step…", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: p[9] || (p[9] = //@ts-ignore
            (...g) => f(o).menuAddNote && f(o).menuAddNote(...g))
          }, [
            B(f(se), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            p[35] || (p[35] = ye(" Add note", -1))
          ]),
          v("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: p[10] || (p[10] = //@ts-ignore
            (...g) => f(o).menuAddFrame && f(o).menuAddFrame(...g))
          }, [
            B(f(se), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            p[36] || (p[36] = ye(" Add frame", -1))
          ])
        ], 36)
      ], 64)) : Y("", !0),
      f(o).nodeMenu ? (w(), N(fe, { key: 9 }, [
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
            B(f(se), {
              icon: "tabler:copy",
              "aria-hidden": "true"
            }),
            p[37] || (p[37] = v("span", null, "Copy", -1)),
            p[38] || (p[38] = v("kbd", { class: "wf-ctx-kbd" }, "⌘C", -1))
          ], 8, uV),
          v("button", {
            type: "button",
            class: "wf-ctx-item",
            role: "menuitem",
            disabled: f(o).nodeMenuLocked,
            onClick: p[15] || (p[15] = //@ts-ignore
            (...g) => f(o).nodeMenuDuplicate && f(o).nodeMenuDuplicate(...g))
          }, [
            B(f(se), {
              icon: "tabler:squares-diagonal",
              "aria-hidden": "true"
            }),
            p[39] || (p[39] = v("span", null, "Duplicate", -1)),
            p[40] || (p[40] = v("kbd", { class: "wf-ctx-kbd" }, "⌘D", -1))
          ], 8, cV),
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
            B(f(se), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            p[41] || (p[41] = v("span", null, "Delete", -1)),
            p[42] || (p[42] = v("kbd", { class: "wf-ctx-kbd" }, "⌫", -1))
          ], 8, dV)
        ], 36)
      ], 64)) : Y("", !0),
      B(f(pb), { position: "top-center" }),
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
            severity: f(Lo)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Lo)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Lo)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          v("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(vr)(f(o).viewingRun.run_id)} · ${f(ao)(f(Wo)(f(o).viewingRun))} · started ${f(Yt)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + j(f(vr)(f(o).viewingRun.run_id)) + " · " + j(f(ao)(f(Wo)(f(o).viewingRun))) + " · started " + j(f(Yt)(f(o).viewingRun.started_at)) + " — read-only.", 9, fV),
          B(f(we), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: ae(() => [...p[44] || (p[44] = [
              ye("Back to editing", -1)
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
        onClose: p[18] || (p[18] = (g) => f(o).error = "")
      }, {
        default: ae(() => [
          v("span", null, j(f(o).errorView.message), 1),
          f(o).errorView.code ? (w(), N("span", pV, j(f(o).errorView.code), 1)) : Y("", !0)
        ]),
        _: 1
      })) : Y("", !0),
      v("div", hV, [
        f(o).paletteOpen && !f(o).viewingRun ? (w(), ue(Y3, {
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
          class: $e(["wf-canvas", { "wf--space-pan": f(o).spacePanning }]),
          onDrop: p[23] || (p[23] = //@ts-ignore
          (...g) => f(o).onDrop && f(o).onDrop(...g)),
          onDragover: p[24] || (p[24] = //@ts-ignore
          (...g) => f(o).onDragOver && f(o).onDragOver(...g)),
          onMousemove: p[25] || (p[25] = //@ts-ignore
          (...g) => f(o).onCanvasMouseMove && f(o).onCanvasMouseMove(...g))
        }, [
          f(o).dragGuideScreen && (f(o).dragGuideScreen.x != null || f(o).dragGuideScreen.y != null) ? (w(), N("svg", vV, [
            f(o).dragGuideScreen.x != null ? (w(), N("line", {
              key: 0,
              class: "wf-snap-guide",
              x1: f(o).dragGuideScreen.x,
              y1: "0",
              x2: f(o).dragGuideScreen.x,
              y2: "100%"
            }, null, 8, gV)) : Y("", !0),
            f(o).dragGuideScreen.y != null ? (w(), N("line", {
              key: 1,
              class: "wf-snap-guide",
              x1: "0",
              y1: f(o).dragGuideScreen.y,
              x2: "100%",
              y2: f(o).dragGuideScreen.y
            }, null, 8, mV)) : Y("", !0)
          ])) : Y("", !0),
          B(f(Lh), {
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
              B(f(Gv), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.25
              }),
              B(f(QO), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              f(o).inspectorVisible ? Y("", !0) : (w(), ue(f(D3), {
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
          f(o).dragHudText ? (w(), N("div", yV, j(f(o).dragHudText), 1)) : Y("", !0),
          f(o).portPopoverModel ? (w(), ue(lV, {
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
          f(o).isEmpty ? (w(), N("div", wV, [...p[45] || (p[45] = [
            xw('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Y("", !0),
          f(o).viewingRun && f(o).failedNode ? (w(), N("div", bV, [
            B(f(se), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            v("span", kV, [
              v("strong", null, j(f(o).failedNodeTitle), 1),
              p[46] || (p[46] = ye(" failed", -1)),
              f(o).failedReason ? (w(), N("span", _V, ": " + j(f(o).failedReason), 1)) : Y("", !0),
              p[47] || (p[47] = ye(".", -1))
            ]),
            B(f(we), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: ae(() => [
                B(f(se), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                p[48] || (p[48] = v("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : Y("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (w(), N("div", {
            key: 5,
            class: $e(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: Ge({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            B(f(se), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            v("span", null, j(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : Y("", !0),
          (w(!0), N(fe, null, Te(f(o).autoMapAnchored, (g) => (w(), ue(eB, {
            key: g.id,
            entry: g.entry,
            style: Ge({ left: g.left + "px", top: g.top + "px", visibility: g.placed ? "visible" : "hidden", "--wf-overlay-max-height": g.maxHeight + "px" }),
            onMeasure: (b) => f(o).measureAuto(g.id, b),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (w(), ue(z6, {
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
          f(o).loading ? (w(), N("div", $V, [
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
            B(f(se), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : Y("", !0),
        f(o).narrowEditor ? (w(), ue(f(fb), {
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
              onRerun: p[26] || (p[26] = (g) => f(o).rerunSameInput(f(o).viewingRun)),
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
              onSelectNode: p[27] || (p[27] = (g) => f(o).select("node", g)),
              onSelectEdge: p[28] || (p[28] = (g) => f(o).select("edge", g))
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
          ]),
          _: 1
        }, 8, ["visible", "pt"])) : (w(), N(fe, { key: 3 }, [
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
            onRerun: p[30] || (p[30] = (g) => f(o).rerunSameInput(f(o).viewingRun)),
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
            onSelectNode: p[31] || (p[31] = (g) => f(o).select("node", g)),
            onSelectEdge: p[32] || (p[32] = (g) => f(o).select("edge", g))
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "node-out-edges", "has-pinned-output", "pinned-output", "upstream-source-title", "upstream-pinned-output", "latest-run-input", "latest-run-output", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose", "onTogglePin"])) : Y("", !0)
        ], 64))
      ])
    ], 34));
  }
}), xV = /* @__PURE__ */ Ce({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {},
    workflowFolder: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = G(""), r = G(""), s = G(!1), a = W(() => (n.workflowTitle || "").trim() || o.value), l = W(() => (n.workflowFolder || "").trim() || r.value), c = new qI(), u = G(0), d = G(!0), h = G(""), p = ht(null), g = ht(null);
    let b = 0;
    function y(oe = null) {
      b += 1;
      const pe = Tn.value?.getRootNode();
      p.value = pe?.activeElement instanceof HTMLElement ? pe.activeElement : null, g.value = oe ?? Tn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function E() {
      const oe = b, pe = p.value, ve = g.value ?? Tn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await ze();
      const Oe = Tn.value?.getRootNode();
      await xp({
        root: Oe ?? null,
        target: pe,
        fallback: ve,
        isCurrent: () => oe === b
      }) && (b += 1, p.value = null, g.value = null);
    }
    const S = ht([]), $ = ht([]), m = G(/* @__PURE__ */ new Map()), I = G(Sf(n.workflowId));
    Ne(() => n.workflowId, (oe) => {
      I.value = Sf(oe);
    });
    const _ = W(() => new Set(Object.keys(I.value)));
    function T(oe, pe) {
      const ve = { ...I.value };
      oe in ve && pe === void 0 || oe in ve && pe !== void 0 && JSON.stringify(ve[oe]) === JSON.stringify(pe) ? delete ve[oe] : ve[oe] = pe, I.value = ve, gO(n.workflowId, ve), Jt();
    }
    const M = G(null), A = G(null), D = G(null), F = W(() => D.value ? `${D.value.nodeId}:${D.value.portId}` : null);
    function R() {
      D.value && (D.value = null);
    }
    function J(oe) {
      M.value !== oe && (M.value = oe);
    }
    function k(oe) {
      A.value !== oe && (A.value = oe);
    }
    function C(oe) {
      k(String(oe.edge.id));
    }
    function x(oe) {
      A.value === String(oe.edge.id) && k(null);
    }
    const P = G(""), L = G({ x: null, y: null }), U = W(() => (u.value, c.doc.direction)), ee = G([]), te = G([]), le = G(!0), Z = W(() => {
      const oe = /* @__PURE__ */ new Map();
      for (const pe of ee.value) {
        const ve = String(pe.kind);
        pe.ref || ve === "start" || ve === "finish" || ve === "error" || oe.has(ve) || oe.set(ve, pe.title);
      }
      return [...oe].map(([pe, ve]) => ({ kind: pe, title: ve }));
    }), ie = G(gp()), ne = G(""), Q = ib(), X = kp();
    Ne(ne, (oe) => {
      oe && (Q.add({ severity: "success", summary: "Workflow updated", detail: oe, life: 5e3 }), ne.value = "");
    });
    const q = G(null), ce = G([]), {
      panelOpen: ke,
      paletteOpen: Ae,
      historyOpen: be,
      addTriggerOpen: de,
      shareOpen: V,
      shareHost: z
    } = TT(), {
      selectedNodeId: O,
      selectedNoteId: H,
      selectedNode: K,
      selectedEdge: he,
      selectedNote: Ee,
      hasSelection: Ie,
      select: _e,
      clearSelection: Me,
      onNodeClick: Pe,
      onEdgeClick: Ve,
      onPaneClick: lt,
      updateNode: ft,
      updateEdge: mo,
      updateNote: Yn,
      removeNodeById: Cn,
      removeSelectedNode: fn,
      removeSelectedEdge: pn,
      removeEdge: hn,
      removeSelectedNote: yo,
      deleteSelection: fs
    } = MT({
      doc: () => c.doc,
      revision: u,
      readOnly: () => !!q.value,
      apply: (oe) => Kn(oe),
      openInspector: () => {
        ke.value = !0;
      },
      reportError: (oe) => {
        h.value = oe;
      },
      getMultiSelectedIds: () => ws.value.filter((oe) => oe.type !== "wfContainer").map((oe) => String(oe.id)),
      confirmNodeRemoval: (oe, pe) => {
        X.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${nt(oe.title, oe.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptProps: { severity: "danger" },
          rejectProps: { severity: "secondary", outlined: !0 },
          acceptLabel: "Delete step",
          accept: pe
        });
      },
      confirmBatchNodeRemoval: (oe, pe) => {
        X.require({
          group: "node-delete",
          header: `Delete ${oe.length} steps?`,
          message: `Delete ${oe.length} selected steps and their connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptProps: { severity: "danger" },
          rejectProps: { severity: "secondary", outlined: !0 },
          acceptLabel: `Delete ${oe.length} steps`,
          accept: pe
        });
      }
    });
    function ps(oe) {
      R(), Qt(), Pe(oe);
    }
    function $i(oe) {
      R(), Qt(), Ve(oe);
    }
    function Ei() {
      R(), Qt(), lt();
    }
    function hs(oe, pe, ve) {
      const Oe = `${oe}:${pe}`;
      if (F.value === Oe) {
        R();
        return;
      }
      c.doc.nodes[oe] && _e("node", oe), D.value = { nodeId: oe, portId: pe, rect: ve };
    }
    const vs = W(() => !!q.value);
    let Rt = () => {
    };
    ln(cu, {
      activePortKey: F,
      hoveredNodeId: M,
      hoveredEdgeId: A,
      readOnly: vs,
      onPortClick: hs,
      onNodeHover: J,
      onEdgeHover: k,
      onEdgeInsert: (oe, pe) => Rt(oe, pe),
      onOpenAnswerRoute: (oe) => {
        oe && up.navigate(oe);
      }
    });
    const {
      publishBusy: Nn,
      publishedVersion: In,
      exportBusy: xi,
      loadPublishedState: gs,
      exportDefinition: Si,
      definitionEditSeq: ms,
      doPublish: me
    } = LT({
      engine: c,
      workflowId: n.workflowId,
      revision: u,
      error: h,
      notice: ne,
      historyOpen: be,
      publishIssues: m,
      rebuild: Jt,
      select: _e,
      requireSavedEdits: xs,
      published: (oe) => i("published", { kind: "flow", id: n.workflowId, version: oe })
    }), re = { wfNode: pt(Hh), wfNote: pt(sv), wfFrame: pt(av), wfContainer: pt(lv) }, ge = { "mapping-completeness": pt(uv) }, Je = `wf-${n.workflowId}`, { fitView: Qe, screenToFlowCoordinate: Tu, getViewport: ys, onNodesInitialized: xg, findNode: Sg, getNodes: Cg, getSelectedNodes: ws, addSelectedNodes: Ng } = Ue(Je), bs = G(0);
    function Ig() {
      if (bs.value++, !D.value) return;
      const oe = Tn.value, pe = D.value, ve = oe?.querySelector(
        `[data-id="${CSS.escape(pe.nodeId)}"] [data-port-id="${CSS.escape(pe.portId)}"]`
      );
      if (!ve) return;
      const Oe = ve.getBoundingClientRect();
      Oe.width > 0 && Oe.height > 0 && (D.value = {
        ...pe,
        rect: { left: Oe.left, top: Oe.top, right: Oe.right, bottom: Oe.bottom, width: Oe.width, height: Oe.height }
      });
    }
    let Ou = !1;
    xg(() => {
      Ou || d.value || (Ou = !0, ze(() => Qe(Mi())));
    });
    const Mg = OT({
      engine: c,
      revision: u,
      selectedNode: K,
      selectedEdge: he,
      runState: ie,
      viewingRun: q,
      error: h,
      loading: d,
      panelOpen: ke,
      select: _e
    }), {
      selectedEdgeUpstream: Tg,
      selectedEdgeDownstream: Og,
      selectedEdgeSourceTitle: Ag,
      selectedEdgeTargetTitle: Rg,
      selectedNodeUpstream: Dg,
      selectedCombineConflict: Pg,
      selectedRunStatus: Lg,
      failedNode: Bg,
      failedNodeTitle: Vg,
      failedReason: Fg,
      errorView: zg,
      openFailedDetails: Hg,
      countLabel: Ug,
      canUndo: qg,
      canRedo: Wg,
      isEmpty: jg
    } = Mg, Gg = W(() => {
      u.value;
      const oe = K.value;
      if (!oe) return [];
      const pe = Ut(oe);
      return Object.values(c.doc.edges).filter((ve) => ve.source_id === oe.id).map((ve) => {
        const Oe = c.doc.nodes[ve.target_id], Ke = ve.source_port || "", Ze = Bt(Ke) ? "Failed" : pe.find((yt) => yt.id === Ke)?.label || (oe.kind === "start" ? "Start" : "Result");
        return {
          edgeId: ve.id,
          portId: Ke,
          portLabel: Ze,
          targetId: ve.target_id,
          targetTitle: Oe ? nt(Oe.title, Oe.ref) : ve.target_id,
          tone: Tr(ve.source_port, Oe?.kind)
        };
      });
    }), Yg = W(() => !!K.value && K.value.id in I.value), Xg = W(() => K.value ? I.value[K.value.id] : void 0), Au = W(() => {
      u.value;
      const oe = K.value;
      if (!oe) return null;
      const pe = Object.values(c.doc.edges).filter((ve) => ve.target_id === oe.id);
      return pe.length && c.doc.nodes[pe[0].source_id] || null;
    }), Kg = W(() => {
      const oe = Au.value;
      return oe ? nt(oe.title, oe.ref) : "";
    }), Zg = W(() => {
      const oe = Au.value;
      return oe && oe.id in I.value ? I.value[oe.id] : void 0;
    }), Jg = W(() => {
      u.value, bs.value;
      const oe = D.value;
      if (!oe) return null;
      const pe = c.doc.nodes[oe.nodeId];
      if (!pe) return null;
      const ve = bo.value?.getBoundingClientRect(), Oe = Ut(pe), Ke = Bt(oe.portId) ? "Failed" : Oe.find((Fe) => Fe.id === oe.portId)?.label || (pe.kind === "start" ? "Start" : "Result"), Ze = uu(oe.portId, pe.kind === "start" ? "start" : void 0), yt = Object.values(c.doc.edges).filter((Fe) => Fe.source_id === oe.nodeId && (Fe.source_port || "") === oe.portId).map((Fe) => {
        const gn = c.doc.nodes[Fe.target_id];
        return {
          edgeId: Fe.id,
          targetId: Fe.target_id,
          targetTitle: gn ? nt(gn.title, gn.ref) : Fe.target_id,
          mappingSummary: Fe.transform ? Fe.transform : Bt(oe.portId) ? "code, message → error" : "Pass-through"
        };
      }), Dt = new Set(yt.map((Fe) => Fe.targetId)), vn = Object.values(c.doc.nodes).filter((Fe) => Fe.id !== oe.nodeId && Fe.kind !== "start" && !Dt.has(Fe.id)).sort((Fe, gn) => {
        const uw = Bt(oe.portId) ? Fe.kind === "error" ? 0 : Fe.kind === "finish" ? 1 : 2 : Fe.kind === "finish" ? 0 : Fe.kind === "error" ? 2 : 1, cw = Bt(oe.portId) ? gn.kind === "error" ? 0 : gn.kind === "finish" ? 1 : 2 : gn.kind === "finish" ? 0 : gn.kind === "error" ? 2 : 1;
        return uw - cw;
      }).map((Fe) => ({
        nodeId: Fe.id,
        title: nt(Fe.title, Fe.ref),
        kind: Fe.kind,
        icon: Fe.icon || qo(Fe.kind, Fe.ref).icon
      })), Os = ee.value.filter((Fe) => Fe.kind !== "start" && Fe.kind !== "finish" && Fe.kind !== "error"), Oi = 260, ow = 260, iw = ve ? oe.rect.right - ve.left + 20 : oe.rect.right + 20, rw = ve ? oe.rect.top - ve.top - 42 : oe.rect.top - 42, sw = ve ? ve.width : window.innerWidth, aw = ve ? ve.height : window.innerHeight;
      let As = iw, tc = "left";
      As + Oi > sw - 14 && (As = Math.max(12, (ve ? oe.rect.left - ve.left : oe.rect.left) - Oi - 20), tc = "right");
      const lw = Math.max(12, Math.min(aw - ow - 14, rw));
      return {
        nodeId: oe.nodeId,
        portId: oe.portId,
        portLabel: Ke,
        tone: Ze,
        connections: yt,
        routeTargets: vn,
        quickSteps: Os,
        left: As,
        top: lw,
        caretSide: tc
      };
    });
    function Qg(oe) {
      R(), c.doc.nodes[oe] && _e("node", oe);
    }
    function em(oe) {
      R(), c.doc.edges[oe] && _e("edge", oe);
    }
    function tm(oe) {
      hn(oe), Jt();
    }
    function nm(oe) {
      const pe = D.value;
      if (!pe) return;
      const ve = c.doc.nodes[pe.nodeId], Oe = ve ? Ut(ve) : [], Ke = Oe.length > 1 || (Oe[0]?.id ?? "") !== "", Ze = pe.portId || (Ke ? Oe[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
      Ti({
        source: pe.nodeId,
        sourceHandle: Ze || null,
        target: oe,
        targetHandle: null
      }), R();
    }
    function om(oe, pe) {
      const ve = D.value;
      if (!ve) return;
      const Oe = an(c.doc, U.value), Ke = Oe[ve.nodeId] || { x: 120, y: 120 };
      if (pe && c.doc.edges[pe]) {
        const Ze = c.doc.edges[pe], yt = Oe[Ze.target_id] || { x: Ke.x, y: Ke.y + 160 }, Dt = { x: Math.round((Ke.x + yt.x) / 2), y: Math.round((Ke.y + yt.y) / 2) };
        Ii(oe, Dt, { edge: pe });
      } else {
        const Ze = { x: Ke.x + (Bt(ve.portId) ? 280 : 0), y: Ke.y + 140 }, yt = Ii(oe, Ze), Dt = c.doc.nodes[ve.nodeId], vn = Dt ? Ut(Dt) : [], Os = vn.length > 1 || (vn[0]?.id ?? "") !== "", Oi = ve.portId || (Os ? vn[0]?.id : U.value === "LR" ? "out-right" : "out-bottom");
        Ti({
          source: ve.nodeId,
          sourceHandle: Oi || null,
          target: yt,
          targetHandle: null
        });
      }
      R();
    }
    function Jt(oe = !1) {
      Yw(c.doc.nodes, ee.value);
      const pe = ie.value.active || !!q.value, ve = Dv(
        c.doc,
        pe ? ie.value : void 0,
        U.value,
        m.value,
        !!q.value,
        {
          pinnedOutputIds: _.value
        }
      );
      Nm(new Set(ve.flowEdges.map((Oe) => String(Oe.id)))), Im(ve.flowEdges), S.value = ve.flowNodes, $.value = ve.flowEdges, u.value++, oe && ze(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Qe(Mi());
        } catch {
        }
      })));
    }
    let wo = null, ks = !1, _s = !1, Xn = null, Ci = "";
    const Ni = G(!1);
    async function im() {
      try {
        if (!Xn) {
          const pe = await cp("/api/v1/user/me"), ve = pr(pe.user), Oe = String(ve.id || ve.email || "");
          if (!Oe) throw new Error("Unable to identify the Workflow editor session.");
          Ci = `${Oe}:${n.workflowId}`, await XI(Ci), Xn = new YI(Oe, n.workflowId, localStorage);
        }
        const oe = await vp(n.workflowId);
        if (c.reset(oe), !Ni.value) {
          const pe = Xn.read(c.doc);
          Xn.write(pe), Ni.value = !0, KI(Ci, Mn);
          for (const ve of pe) Mn(ve);
        }
        m.value = /* @__PURE__ */ new Map(), h.value = "", Jt(_s), _s = !1;
      } catch (oe) {
        h.value = We(oe, "Couldn’t load this Workflow.");
      }
    }
    function $s(oe = !1) {
      return _s ||= oe, wo ? (ks = !0, wo) : (wo = (async () => {
        d.value = !0;
        do
          ks = !1, await im();
        while (ks);
        d.value = !1, wo = null;
      })(), wo);
    }
    async function rm() {
      try {
        const pe = (await Bl()).find((ve) => ve.id === n.workflowId);
        if (!pe) return;
        pe.title && (o.value = pe.title), (pe.breadcrumb || pe.parent_name) && (r.value = pe.breadcrumb || pe.parent_name || ""), s.value = pe.has_draft_changes === !0;
      } catch {
      }
    }
    je(() => {
      rm();
    });
    let Es = "";
    const Mn = WI({
      checkpoint: (oe) => {
        if (!Xn) throw new Error("Workflow edits are not ready to save.");
        Xn.write(oe);
      },
      engine: c,
      request: async (oe) => {
        const pe = await hp(n.workflowId, oe);
        return h.value = "", pe;
      },
      rebuild: Jt,
      recover: async (oe) => {
        Es = We(oe, "Couldn’t save the change."), await $s(), h.value = Es;
      }
    });
    ZI(Mn, () => Ci);
    async function xs() {
      if (!await Mn.flush()) throw new Error(Es);
    }
    async function Ru(oe) {
      await Mn.flush() && oe();
    }
    async function Kn(oe, pe = !1) {
      if (q.value)
        return h.value = "Exit run view to edit this Workflow.", !1;
      if (!oe.length) return !1;
      if (!Ni.value)
        return h.value = "Wait for Workflow edits to finish loading.", !1;
      try {
        return await Mn(oe, pe);
      } catch (ve) {
        return h.value = We(ve, "Couldn’t preserve the pending change."), !1;
      }
    }
    async function Du(oe) {
      if (!q.value && !(oe === "undo" && !c.doc.canUndo) && !(oe === "redo" && !c.doc.canRedo))
        try {
          if (!await Mn.flush()) return;
          c.applyResponse(await (oe === "undo" ? Xw : Kw)(n.workflowId)), Jt(), await $s();
        } catch (pe) {
          h.value = We(pe, oe === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Pu = async () => !1;
    const { canvasEl: bo, placeItem: Ii, placeNote: Lu, placeFrame: Bu, onDrop: sm, onDragOver: am } = yT({
      engine: c,
      layoutDir: U,
      apply: Kn,
      select: _e,
      catalog: ee,
      getViewport: ys,
      screenToFlowCoordinate: Tu
    }), { onNodeDragStop: lm, runAutoLayout: um, toggleDir: cm, fit: Vu } = UT({
      engine: c,
      layoutDir: U,
      viewingRun: q,
      canvasEl: bo,
      apply: Kn,
      prepareCanvasAction: () => Pu(),
      fitView: Qe,
      canvasFitOptions: Mi
    });
    let ko = null;
    function dm(oe) {
      R(), Qt();
      const pe = oe.nodes?.length ? oe.nodes : oe.node ? [oe.node] : [], ve = new Set(pe.map((Oe) => String(Oe.id)));
      ko = yf(c.doc, U.value, ve);
    }
    function fm(oe) {
      const pe = oe.node;
      if (!pe) return;
      R();
      const ve = String(pe.id), Oe = c.doc.nodes[ve], Ke = Oe ? nt(Oe.title, Oe.ref) : ve, Ze = Math.round(pe.position.x), yt = Math.round(pe.position.y);
      P.value = `Dragging “${Ke}” · x: ${Ze}, y: ${yt}`, ko || (ko = yf(c.doc, U.value, /* @__PURE__ */ new Set([ve])));
      const Dt = Oe ? Xt(Oe) : { width: 268, height: 96 };
      L.value = xT(ve, pe.position, Dt, ys(), ko);
    }
    function pm(oe) {
      ko = null, P.value = "", L.value = { x: null, y: null }, lm(oe);
    }
    function Mi(oe = 250) {
      const pe = bo.value?.getBoundingClientRect().width || 0, ve = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return Hv(oe, pe > 0 && pe <= 640 ? 0.04 : 0.14, ve);
    }
    const {
      connectStatus: hm,
      connectMessage: vm,
      connectXY: gm,
      connectLineStyle: mm,
      isValidConnection: ym,
      onConnect: Ti,
      onEdgeUpdate: wm,
      onConnectEnd: bm,
      onCanvasMouseMove: km,
      pendingEdge: Fu,
      autoMapped: _m,
      intentRev: $m,
      dismissPending: zu,
      acceptPending: Em,
      openPendingMapper: xm,
      dismissAutoMapped: Sm,
      openAutoMapped: Cm,
      clearIntentOverlays: Ss,
      pruneIntent: Nm,
      decorateEdges: Im
    } = dT({
      engine: c,
      apply: Kn,
      select: _e,
      layoutDir: U,
      viewingRun: q
    }), {
      connectionsOpen: Mm,
      connectionSources: Tm,
      connectionTargets: Om,
      connectionEdges: Am,
      connectionTargetHandle: Rm,
      openConnections: Dm,
      closeConnections: Pm,
      createConnection: Lm
    } = WT({
      engine: c,
      revision: u,
      layoutDir: U,
      clearIntentOverlays: Ss,
      rememberOverlayInvoker: y,
      restoreOverlayFocusFallback: E,
      onConnect: Ti
    }), {
      pendingOverlaySize: Bm,
      pendingAnchor: Vm,
      autoMapAnchored: Fm,
      connectHintPosition: zm,
      measurePending: Hm,
      measureAuto: Um
    } = tO({
      engine: c,
      flowNodes: S,
      canvasEl: bo,
      findNode: Sg,
      getViewport: ys,
      revision: u,
      viewportRevision: bs,
      intentRevision: $m,
      pendingEdge: Fu,
      autoMapped: _m,
      connectXY: gm,
      rebuild: Jt
    }), {
      latestRun: _o,
      runsOpen: Cs,
      runRows: qm,
      runsLoading: Wm,
      runsError: jm,
      simOpen: Ns,
      simBusy: Gm,
      simInput: Ym,
      simInputKey: Xm,
      simError: Km,
      simInputValid: Zm,
      startInputSchema: Jm,
      startHasFields: Qm,
      canRunSimulate: ey,
      stopRun: ty,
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
    } = ET({
      engine: c,
      workflowId: n.workflowId,
      rev: u,
      runState: ie,
      viewingRun: q,
      viewingNodeHeaders: ce,
      rebuild: Jt,
      clearSelection: Me,
      error: h,
      panelOpen: ke,
      historyOpen: be,
      requireSavedEdits: xs
    });
    je(() => {
      ny();
    });
    const $o = G({});
    let fy = 0, Hu = 0;
    Ne([() => n.workflowId, () => _o.value?.run_id], () => {
      $o.value = {};
    }), Ne([() => K.value?.id, _o, () => !!q.value], async ([oe, pe, ve]) => {
      const Oe = pe?.run_id;
      if (!oe || !Oe || ve) return;
      const Ke = n.workflowId, Ze = ++fy, yt = `${Oe}:${oe}`;
      try {
        const Dt = await ql(Ke, Oe, oe);
        if (Ze < Hu || Ke !== n.workflowId || Oe !== _o.value?.run_id) return;
        Hu = Ze;
        const vn = mp(Dt);
        $o.value = {
          ...$o.value,
          [yt]: { input: vn.input ?? void 0, output: vn.output ?? void 0 }
        };
      } catch {
      }
    }, { immediate: !0 });
    const py = W(() => {
      const oe = K.value, pe = _o.value?.run_id;
      if (!(!oe || !pe))
        return $o.value[`${pe}:${oe.id}`]?.input;
    }), hy = W(() => {
      const oe = K.value, pe = _o.value;
      if (!oe || !pe) return;
      const ve = $o.value[`${pe.run_id}:${oe.id}`]?.output;
      return ve !== void 0 ? ve : oe.kind === "finish" ? pe.output : void 0;
    }), vy = W(() => K.value ? ie.value.answerRoute?.[K.value.id] : void 0);
    function gy(oe) {
      c.doc.nodes[oe] && (_e("node", oe), ze(() => {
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
      const pe = ws.value.filter((Ze) => Ze.type !== "wfContainer").map((Ze) => String(Ze.id)), ve = pe.length ? pe : [O.value, H.value].filter((Ze) => !!Ze), Oe = ve.filter((Ze) => Ze in c.doc.nodes), Ke = ve.filter((Ze) => Ze in c.doc.notes);
      return { nodeIds: Oe, noteIds: Ke };
    }
    function qu(oe) {
      if (q.value) return;
      const { nodeIds: pe, noteIds: ve } = Uu(oe), Oe = Vv(c.doc, U.value, pe, ve);
      Oe && (Is.value = Oe, Ms = 0);
    }
    async function my() {
      q.value || !Is.value || (Ms += 1, await wf(
        Fv(Is.value, Ms),
        Kn,
        _e,
        (oe) => {
          h.value = We(oe, "Couldn’t paste the selection.");
        }
      ));
    }
    async function Wu(oe) {
      if (q.value) return;
      const { nodeIds: pe, noteIds: ve } = Uu(oe), Oe = NT(c.doc, U.value, pe, ve);
      Oe && await wf(
        Oe,
        Kn,
        _e,
        (Ke) => {
          h.value = We(Ke, "Couldn’t duplicate the selection.");
        }
      );
    }
    function yy() {
      const oe = Cg.value.filter((pe) => pe.selectable !== !1);
      oe.length && Ng(oe);
    }
    const {
      openShare: wy,
      toggleHistory: by,
      closeHistory: ky,
      openAddTrigger: _y,
      closeAddTrigger: $y,
      openSim: ju,
      closeRunDialog: Ey,
      toggleRuns: xy,
      closeRuns: Sy
    } = HT({
      workflowId: n.workflowId,
      shareOpen: V,
      shareHost: z,
      historyOpen: be,
      addTriggerOpen: de,
      runsOpen: Cs,
      simOpen: Ns,
      publishedVersion: In,
      error: h,
      clearIntentOverlays: Ss,
      rememberOverlayInvoker: y,
      restoreOverlayFocusFallback: E,
      openRunDialog: sy,
      closeSim: ay,
      toggleRunsPanel: oy
    }), Ts = G(!1);
    function Cy(oe = null) {
      !In.value || q.value || (Ss(), y(oe), Ts.value = !0, be.value = !1, Cs.value = !1, Ns.value = !1, de.value = !1);
    }
    function Ny() {
      Ts.value = !1, E();
    }
    let Gu = () => !1;
    const { rootEl: Tn, spacePanning: Iy, onKeyDown: My, focusPaletteSearch: Ty } = $T({
      deleteSelection: fs,
      runHistory: Du,
      paletteOpen: Ae,
      hasSelection: Ie,
      clearSelection: Me,
      dismissOpenMenu: () => Gu(),
      leaveInspectorLevel: () => Qu(),
      copySelection: () => qu(),
      pasteSelection: () => {
        my();
      },
      duplicateSelection: () => {
        Wu();
      },
      selectAll: yy,
      runWorkflow: () => {
        q.value || ju();
      },
      fit: () => Vu(),
      zoomSelection: () => {
        const oe = ws.value.map((pe) => pe.id);
        oe.length && Qe({ nodes: oe, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: Yu,
      nodeMenu: On,
      paneMenuEl: Oy,
      nodeMenuEl: Ay,
      onPaneContextMenu: Ry,
      onNodeContextMenu: Dy,
      closePaneMenu: Xu,
      closeNodeMenu: Qt,
      onMenuKeyDown: Py,
      menuAddStep: Ly,
      menuAddNote: By,
      menuAddFrame: Vy,
      dropPicker: Ku,
      openEdgeInsertPicker: Fy,
      onConnectStart: zy,
      onConnect: Hy,
      onConnectEnd: Uy,
      closeDropPicker: Zu,
      dropPickerPick: qy
    } = KT({
      viewingRun: q,
      catalog: ee,
      paletteOpen: Ae,
      screenToFlowCoordinate: Tu,
      placeItem: Ii,
      placeNote: Lu,
      placeFrame: Bu,
      focusPaletteSearch: Ty,
      onConnect: Ti,
      settleConnectHint: bm,
      onSelectNode: (oe) => {
        c.doc.nodes[oe] && _e("node", oe);
      }
    });
    Gu = () => On.value ? (Qt(), !0) : Yu.value ? (Xu(), !0) : Ku.value ? (Zu(), !0) : !1, Rt = Fy;
    const Wy = W(() => (u.value, On.value && c.doc.nodes[On.value.nodeId] || null)), jy = W(() => {
      const oe = Wy.value;
      return !oe || hi(oe.kind) || oe.pinned === !0 || !!oe.boundary;
    });
    function Gy() {
      const oe = On.value?.nodeId;
      Qt(), oe && qu(oe);
    }
    function Yy() {
      const oe = On.value?.nodeId;
      Qt(), oe && Wu(oe);
    }
    function Xy() {
      const oe = On.value?.nodeId;
      Qt(), oe && Cn(oe);
    }
    const Ju = IT({
      rootEl: Tn,
      panelOpen: ke,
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
    }), { narrow: Ky, inspectorVisible: Zy, togglePalette: Jy, openInspector: Qy, closeInspector: ew, leaveInspectorLevel: Qu } = Ju;
    Pu = Ju.prepareCanvasAction;
    function tw(oe) {
      const pe = ee.value.find((ve) => !ve.ref && String(ve.kind) === oe);
      zu(), Ae.value = !0, ne.value = pe ? `Suggested step: ${pe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let ec = "";
    Ne(d, (oe) => {
      const pe = n.runId || "";
      oe || !pe || pe === ec || h.value || (ec = pe, ry(pe));
    }), hO({
      workflowId: n.workflowId,
      engine: c,
      catalog: ee,
      catalogErrors: te,
      catalogLoading: le,
      load: $s,
      loadPublishedState: gs,
      rebuild: Jt
    });
    const nw = lp({
      rootEl: Tn,
      canvasEl: bo,
      shareHost: z,
      workflowTitle: a,
      workflowFolder: l,
      hasDraftChanges: s,
      runState: ie,
      viewingRun: q,
      onKeyDown: My,
      paletteOpen: Ae,
      countLabel: Ug,
      canUndo: qg,
      canRedo: Wg,
      layoutDir: U,
      runsOpen: Cs,
      simBusy: Gm,
      publishedVersion: In,
      exportBusy: xi,
      historyOpen: be,
      publishBusy: Nn,
      publishedRunOpen: Ts,
      openPublishedRun: Cy,
      closePublishedRun: Ny,
      togglePalette: Jy,
      runHistory: Du,
      fit: Vu,
      runAutoLayout: um,
      toggleDir: cm,
      openConnections: Dm,
      toggleRuns: xy,
      openAddTrigger: _y,
      openShare: wy,
      openSim: ju,
      exportDefinition: Si,
      toggleHistory: by,
      doPublish: me,
      connectionsOpen: Mm,
      connectionSources: Tm,
      connectionTargets: Om,
      connectionEdges: Am,
      connectionTargetHandle: Rm,
      removeEdge: hn,
      closeConnections: Pm,
      createConnection: Lm,
      runRows: qm,
      runsLoading: Wm,
      runsError: jm,
      viewRun: iy,
      closeRuns: Sy,
      simOpen: Ns,
      startInputSchema: Jm,
      simInput: Ym,
      simInputKey: Xm,
      startHasFields: Qm,
      simInputValid: Zm,
      simError: Km,
      canRunSimulate: ey,
      closeRunDialog: Ey,
      runSimulate: dy,
      onSimInput: uy,
      onSimValid: cy,
      definitionEditSeq: ms,
      requireSavedEdits: xs,
      closeHistory: ky,
      addTriggerOpen: de,
      closeAddTrigger: $y,
      shareOpen: V,
      dropPicker: Ku,
      catalog: ee,
      dropPickerPick: qy,
      closeDropPicker: Zu,
      paneMenu: Yu,
      paneMenuEl: Oy,
      closePaneMenu: Xu,
      onMenuKeyDown: Py,
      menuAddStep: Ly,
      menuAddNote: By,
      menuAddFrame: Vy,
      nodeMenu: On,
      nodeMenuEl: Ay,
      nodeMenuLocked: jy,
      closeNodeMenu: Qt,
      nodeMenuCopy: Gy,
      nodeMenuDuplicate: Yy,
      nodeMenuDelete: Xy,
      stopRun: ty,
      spacePanning: Iy,
      error: h,
      errorView: zg,
      catalogLoading: le,
      catalogErrors: te,
      placeItem: Ii,
      placeNote: Lu,
      placeFrame: Bu,
      onDrop: sm,
      onDragOver: am,
      onCanvasMouseMove: km,
      flowId: Je,
      flowNodes: S,
      flowEdges: $,
      nodeTypes: re,
      edgeTypes: ge,
      connectLineStyle: mm,
      isValidConnection: ym,
      onNodeClick: ps,
      onEdgeClick: $i,
      onPaneClick: Ei,
      onPaneContextMenu: Ry,
      onNodeContextMenu: Dy,
      onConnectStart: zy,
      onConnect: Hy,
      onEdgeUpdate: wm,
      onConnectEnd: Uy,
      onNodeDragStart: dm,
      onNodeDrag: fm,
      onNodeDragStop: pm,
      onEdgeMouseEnter: C,
      onEdgeMouseLeave: x,
      onViewportMove: Ig,
      isEmpty: jg,
      failedNode: Bg,
      failedNodeTitle: Vg,
      failedReason: Fg,
      openFailedDetails: Hg,
      connectStatus: hm,
      connectHintPosition: zm,
      connectMessage: vm,
      autoMapAnchored: Fm,
      measureAuto: Um,
      openAutoMapped: Cm,
      dismissAutoMapped: Sm,
      pendingEdge: Fu,
      pendingAnchor: Vm,
      availableSteps: Z,
      pendingOverlaySize: Bm,
      measurePending: Hm,
      acceptPending: Em,
      showSuggestedNode: tw,
      openPendingMapper: xm,
      dismissPending: zu,
      loading: d,
      documentReady: Ni,
      panelOpen: ke,
      hasSelection: Ie,
      openInspector: Qy,
      narrowEditor: Ky,
      inspectorVisible: Zy,
      closeInspector: ew,
      leaveInspectorLevel: Qu,
      selectedNode: K,
      selectedRunStatus: Lg,
      selectedRunAnswerRoute: vy,
      viewingNodeHeaders: ce,
      clearSelection: Me,
      rerunSameInput: ly,
      focusNode: gy,
      selectedEdge: he,
      selectedNote: Ee,
      selectedEdgeUpstream: Tg,
      selectedEdgeDownstream: Og,
      selectedEdgeSourceTitle: Ag,
      selectedEdgeTargetTitle: Rg,
      selectedNodeUpstream: Dg,
      selectedCombineConflict: Pg,
      updateNode: ft,
      removeSelectedNode: fn,
      updateEdge: mo,
      removeSelectedEdge: pn,
      updateNote: Yn,
      removeSelectedNote: yo,
      selectedNodeOutEdges: Gg,
      selectedNodeHasPinnedOutput: Yg,
      selectedNodePinnedOutput: Xg,
      selectedNodeUpstreamTitle: Kg,
      selectedNodeUpstreamPinnedOutput: Zg,
      selectedNodeLatestInput: py,
      selectedNodeLatestOutput: hy,
      togglePinOutput: T,
      select: _e,
      portPopoverModel: Jg,
      closePortPopover: R,
      portJumpToNode: Qg,
      portEditEdge: em,
      portDisconnectEdge: tm,
      portConnectExisting: nm,
      portInsertStep: om,
      dragHudText: P,
      dragGuideScreen: L
    });
    return (oe, pe) => (w(), ue(EV, {
      "workflow-id": n.workflowId,
      model: f(nw),
      onBack: pe[0] || (pe[0] = (ve) => Ru(() => i("back"))),
      onOpenWorkflow: pe[1] || (pe[1] = (ve, Oe) => Ru(() => i("open-workflow", ve, Oe)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), SV = { class: "wfp" }, CV = {
  key: 0,
  class: "wfp-state"
}, NV = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, IV = /* @__PURE__ */ Ce({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: pt(Hh), wfNote: pt(sv), wfFrame: pt(av), wfContainer: pt(lv) }, i = { "mapping-completeness": pt(uv) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: s } = Ue(o);
    s(() => {
      r(Hv(0));
    });
    const a = ht([]), l = ht([]), c = G(!0), u = G("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const h = mv(await vp(t.workflowId)), p = Dv(h);
        a.value = p.flowNodes, l.value = p.flowEdges;
      } catch (h) {
        u.value = h instanceof Error ? h.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ne(() => t.workflowId, d, { immediate: !0 }), (h, p) => (w(), N("div", SV, [
      c.value ? (w(), N("div", CV, [
        B(f(se), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        p[0] || (p[0] = ye(" Loading workflow…", -1))
      ])) : u.value ? (w(), N("div", NV, j(u.value), 1)) : (w(), ue(f(Lh), {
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
          B(f(Gv), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), MV = /* @__PURE__ */ Ce({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = tp(), n = dw(), i = G(null), o = G("");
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
    return (b, y) => (w(), N("div", {
      ref_key: "rootEl",
      ref: p,
      class: "wf"
    }, [
      g.value && l.value ? (w(), ue(IV, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (w(), ue(xV, {
        key: l.value,
        "workflow-id": l.value,
        "workflow-title": o.value,
        "run-id": c.value,
        onBack: d,
        onOpenWorkflow: u,
        onPublished: h
      }, null, 8, ["workflow-id", "workflow-title", "run-id"])) : (w(), ue(Lk, {
        key: 2,
        onOpen: y[0] || (y[0] = (E, S) => u(E, S))
      }))
    ], 512));
  }
}), TV = {
  install(e) {
    e.use(pw), e.use(hw);
  }
}, mF = {
  rootComponent: MV,
  plugins: [fw, TV]
};
export {
  mF as mountConfig
};
