import { u as Bd, b as zd, a as Um, P as qm } from "./wc-runtime-BGqR6wyP.js";
import Wm from "primevue/confirmationservice";
import Gm from "primevue/toastservice";
import { watch as Ce, onBeforeUnmount as it, defineComponent as be, ref as K, nextTick as Fe, openBlock as _, createElementBlock as N, normalizeStyle as Ge, renderSlot as qe, createCommentVNode as Z, computed as j, createElementVNode as g, createVNode as L, unref as f, normalizeClass as xe, toDisplayString as X, withCtx as ie, withModifiers as Te, Fragment as ue, renderList as Ie, createTextVNode as he, onMounted as Ye, withKeys as Xe, createBlock as le, withDirectives as Ys, createPropsRestProxy as Ym, toRef as Re, getCurrentScope as Fd, inject as Kt, effectScope as Hd, provide as sn, getCurrentInstance as Zn, useAttrs as js, mergeProps as ko, Teleport as jm, useSlots as Ud, onUnmounted as Xm, reactive as Xs, onScopeDispose as _r, resolveDynamicComponent as rn, onBeforeMount as Km, shallowRef as ut, isMemoSame as Zm, toValue as Pe, isRef as Ks, toRefs as Jm, customRef as Qm, resolveComponent as qd, h as ze, markRaw as lt, readonly as eg, watchEffect as Wd, normalizeProps as tg, vShow as ng, vModelText as og, proxyRefs as Gd, createStaticVNode as rg } from "vue";
import { on as Dr, api as Jn, loadByTagName as mi } from "@wippy-fe/proxy";
import ot from "primevue/inputtext";
import ve from "primevue/button";
import We from "primevue/message";
import tu from "primevue/skeleton";
import Wt from "primevue/dialog";
import { Icon as ae } from "@iconify/vue";
import { n as kn, p as ig, a as Pr, s as ag, g as Yd, b as Zs, h as Ue, c as sg, u as lg, d as ug, e as cg, l as jd, f as dg, i as nu, j as Xd, k as fg, m as Kd, o as ou, t as hg, F as Ot, q as gi, r as Lr, v as Zd, w as Vr, x as Js, y as ds, z as Qs, A as yi, B as el, C as ru, D as pg, E as vg, G as iu, K as rt, H as mg, I as gg, _ as yg, J as wg, L as bg, M as kg, N as _g, O as au, P as $g, Q as Eg, R as xg, S as Cg, T as Sg, U as Ng, V as Ig, W as Jd } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-BuzQSP4D.js";
import { r as Gt, a as tl, b as Hn, c as nl, i as Mg, s as Tg, g as ji, d as Ag, e as Xi, f as Og, l as Qd, h as ef, p as su, n as Rg, j as Dg, k as tf, m as go, o as Un, q as Br, _ as oo, t as nf, u as Pg, v as Lg, w as Vg, x as of, y as Bg } from "./http-error-B7v--MxB.js";
import rf from "primevue/iconfield";
import af from "primevue/inputicon";
import Tt from "primevue/select";
import zr from "primevue/selectbutton";
import $t from "primevue/progressspinner";
import mt from "primevue/tag";
import zg from "primevue/fileupload";
import ol from "primevue/textarea";
import { useConfirm as sf } from "primevue/useconfirm";
import { useToast as Fg } from "primevue/usetoast";
import { p as Hg, P as Ug, l as lf, g as uf, a as qg, r as Wg } from "./versions-BXl9SSZZ.js";
import cf from "primevue/confirmdialog";
import Gg from "primevue/drawer";
import Yg from "primevue/toast";
import lu from "primevue/tab";
import jg from "primevue/tablist";
import Xg from "primevue/tabs";
import { _ as $r } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as Kg } from "./errMsg-CxKGcp1F.js";
import { _ as rl, h as Rn, A as uu } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-CSrMoApu.js";
import _o from "primevue/inputnumber";
import Zg from "primevue/panel";
import Jg from "primevue/buttongroup";
function ro(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Qg(e, t) {
  return e;
}
function ey(e, t, n) {
  const r = ro(e) ? e : {}, o = [
    r,
    ro(r.data) ? r.data : null,
    ro(r.payload) ? r.payload : null,
    ro(r.detail) ? r.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const a = String(i.component_id || ""), s = String(r.topic || i.topic || "");
    if (!a && (!s.startsWith("component.") || s === "component.")) continue;
    const l = a || t || s.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: l, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: Qg(ro(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function ty(e, t) {
  const n = ey(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function ny(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function a(c, u) {
    const d = e.value.find((k) => t(k) === c), h = i.get(c), p = u?.job_id || h?.state.deletion_job_id || d?.deletion_job_id, v = h ? h.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((h || d?.deleting_at) && p === v || p && h?.superseded.has(p)) return;
    const y = {
      deleting_at: h?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: p
    }, m = new Set(h?.superseded);
    for (const k of [h?.state.deletion_job_id, d?.deletion_job_id])
      k && k !== p && m.add(k);
    i.set(c, { state: y, superseded: m }), d && (Object.assign(d, y), d.deletion_job = void 0);
  }
  const s = Ce(() => e.value, (c, u = []) => {
    const d = c.filter((h) => !o.has(t(h)));
    for (const h of u)
      o.has(t(h)) || d.some((p) => t(p) === t(h)) || h.deleting_at && r?.(t(h));
    if (d.length !== c.length) {
      e.value = d;
      return;
    }
    for (const h of c) {
      h.deleting_at && h.deletion_job === void 0 && !u.includes(h) && (h.deletion_job = null);
      const p = i.get(t(h));
      if (p) {
        const y = h.deletion_job_id;
        h.deleting_at && y && y !== p.state.deletion_job_id && !p.superseded.has(y) && (p.state.deletion_job_id && p.superseded.add(p.state.deletion_job_id), p.state.deletion_job_id = y), y !== p.state.deletion_job_id && (h.deletion_job = void 0), Object.assign(h, p.state);
      }
      const v = u.find((y) => t(y) === t(h));
      h.deletion_job === void 0 && v?.deletion_job_id === h.deletion_job_id && (h.deletion_job = v?.deletion_job);
    }
  }, { immediate: !0 }), l = Dr("@message", (c) => {
    const u = ty(c);
    if (!u) return;
    const d = e.value.find((h) => t(h) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && r?.(u.component_id), o.add(u.component_id), i.delete(u.component_id), e.value = e.value.filter((h) => t(h) !== u.component_id)) : d && a(u.component_id, { job_id: u.deletion_job_id });
  });
  return it(() => {
    s(), typeof l == "function" && l();
  }), { acceptDeletion: a };
}
function oy() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
async function il(e, t) {
  const n = kn(t), r = await ig(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = Pr(r.state), i = Array.isArray(o.labels) ? o.labels : Array.isArray(r.labels) ? r.labels : n;
  return kn(i);
}
function cu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function ry(e) {
  const t = cu(e), n = cu(t.document);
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
async function al(e) {
  const t = await Yd(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return ry(t.flow);
}
async function iy(e) {
  let t;
  try {
    t = (await Jn.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (i) {
    const a = ag(i);
    throw a ? new Error(a) : i;
  }
  const n = Pr(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const r = Pr(n.flow), o = String(r.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(r.title || "Imported Workflow") };
}
function or(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function df({
  root: e,
  target: t,
  fallback: n,
  isCurrent: r,
  delayMs: o = 500
}) {
  return await new Promise((i) => window.setTimeout(i, o)), r() ? (or(e?.activeElement ?? null) || (t && or(t) && t.focus(), !or(e?.activeElement ?? null) && n && or(n) && n.focus()), !0) : !1;
}
const ay = "__ungrouped__", sy = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function ly(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function uy(e) {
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
function cy(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function dy(e, t) {
  if (!e || !t) return "";
  const n = Date.parse(e), r = Date.parse(t);
  if (!Number.isFinite(n) || !Number.isFinite(r) || r < n) return "";
  const o = r - n;
  if (o < 1e3) return `${o}ms`;
  const i = o / 1e3;
  if (i < 60) return `${i.toFixed(1)}s`;
  const a = Math.floor(i / 60), s = Math.round(i % 60);
  return s > 0 ? `${a}m ${s}s` : `${a}m`;
}
function fy(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", duration: "", status: "", cause: "", title: "No runs yet" };
  const r = tl(n.status), o = n.started_at || n.finished_at || null, i = Gt(o, t), a = Hn(n.status), s = nl(n), l = dy(n.started_at, n.finished_at);
  return {
    present: !0,
    tone: r,
    icon: sy[r],
    label: o ? i : a,
    duration: l,
    status: n.status,
    cause: s,
    title: [a, o ? i : "", l, s].filter(Boolean).join(" · ")
  };
}
function hy(e, t = Date.now()) {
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
    labels: kn(e.labels),
    groupId: e.group_id ?? null,
    groupName: (e.group_name ?? "").trim(),
    groupColor: e.group_color ?? "slate",
    preview: e.preview ?? null,
    location: cy(e),
    subline: ly(n, r),
    status: uy(e),
    lastRun: fy(e, t),
    updated: e.updated_at ? Gt(e.updated_at, t) : "No edits"
  };
}
function py(e, t = Date.now()) {
  return e.map((n) => hy(n, t));
}
function vy(e, t, n) {
  const r = [], o = /* @__PURE__ */ new Map(), i = [], a = new Set(t.map((s) => s.id));
  for (const s of e)
    if (s.groupId && a.has(s.groupId)) {
      const l = o.get(s.groupId) ?? [];
      l.push(s), o.set(s.groupId, l);
    } else
      i.push(s);
  for (const s of t) {
    const l = o.get(s.id) ?? [];
    (l.length > 0 || n) && r.push({
      key: `folder:${s.id}`,
      folderId: s.id,
      header: s.name,
      color: s.color,
      empty: !1,
      editable: !0,
      rows: l
    });
  }
  return (i.length > 0 || r.length === 0) && r.push({
    key: `folder:${ay}`,
    folderId: null,
    header: "Uncategorized",
    color: "slate",
    empty: !0,
    editable: !1,
    rows: i
  }), r;
}
function my(e) {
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
const fs = "", gy = "No label";
function yy(e) {
  const t = [];
  for (const n of e)
    for (const r of n.labels)
      t.some((o) => Zs(o, r)) || t.push(r);
  return t.sort((n, r) => n.localeCompare(r, void 0, { sensitivity: "base" }));
}
function ff(e, t) {
  const n = t.trim();
  return !n || e.some((r) => Zs(r, n)) ? e : [...e, n];
}
function hf(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => !Zs(r, n)) : e;
}
function wy(e) {
  const t = /* @__PURE__ */ new Map(), n = [];
  for (const o of e) {
    if (o.labels.length === 0) {
      n.push(o);
      continue;
    }
    for (const i of o.labels) {
      const a = i.toLowerCase(), s = t.get(a);
      s ? s.rows.push(o) : t.set(a, { key: i, header: i, rows: [o] });
    }
  }
  const r = Array.from(t.values()).sort(
    (o, i) => o.header.localeCompare(i.header, void 0, { sensitivity: "base" })
  );
  return n.length && r.push({ key: fs, header: gy, rows: n }), r;
}
class by {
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
const Ve = {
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
}, pf = {
  [Ve.NODE_ADD]: Le.NODE_ADDED,
  [Ve.NODE_UPDATE]: Le.NODE_UPDATED,
  [Ve.NODE_REMOVE]: Le.NODE_REMOVED,
  [Ve.EDGE_ADD]: Le.EDGE_ADDED,
  [Ve.EDGE_UPDATE]: Le.EDGE_UPDATED,
  [Ve.EDGE_REMOVE]: Le.EDGE_REMOVED,
  [Ve.NOTE_ADD]: Le.NOTE_ADDED,
  [Ve.NOTE_UPDATE]: Le.NOTE_UPDATED,
  [Ve.NOTE_REMOVE]: Le.NOTE_REMOVED,
  [Ve.LAYOUT_SET_POSITION]: Le.LAYOUT_POSITION_SET,
  [Ve.LAYOUT_CLEAR_POSITION]: Le.LAYOUT_POSITION_CLEARED,
  [Ve.LAYOUT_SET_VIEWPORT]: Le.LAYOUT_VIEWPORT_SET,
  [Ve.LAYOUT_SET_DIRECTION]: Le.LAYOUT_DIRECTION_SET,
  [Ve.PARAM_SET]: Le.PARAM_SET,
  [Ve.LABELS_SET]: Le.LABELS_SET
}, sl = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function _t() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function Fr(e) {
  const t = { id: e.id || _t(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of sl) e[n] !== void 0 && (t[n] = e[n]);
  return { type: Ve.NODE_ADD, body: t };
}
function vf(e, t) {
  return { type: Ve.NODE_UPDATE, body: { id: e, ...t } };
}
function ky(e) {
  return { type: Ve.NODE_REMOVE, body: { id: e } };
}
function Hr(e) {
  const t = { id: e.id || _t(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: Ve.EDGE_ADD, body: t };
}
function Ur(e, t) {
  return { type: Ve.EDGE_UPDATE, body: { id: e, ...t } };
}
function qr(e) {
  return { type: Ve.EDGE_REMOVE, body: { id: e } };
}
function du(e) {
  const t = { id: e.id || _t(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: Ve.NOTE_ADD, body: t };
}
function _y(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: Ve.NOTE_UPDATE, body: n };
}
function $y(e) {
  return { type: Ve.NOTE_REMOVE, body: { id: e } };
}
function At(e, t, n, r, o) {
  const i = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(r) && r && (i.width = Math.round(r)), Number.isFinite(o) && o && (i.height = Math.round(o)), { type: Ve.LAYOUT_SET_POSITION, body: i };
}
function Ey(e) {
  return { type: Ve.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const fu = { type: "object", properties: {} };
function xy() {
  const e = _t(), t = _t();
  return [
    Fr({ id: e, kind: "start", title: "Start", config: { input_schema: fu } }),
    At(e, 240, 80),
    Fr({ id: t, kind: "finish", title: "Finish", config: { output_schema: fu } }),
    At(t, 240, 340)
  ];
}
const Cy = 2e3;
function hu(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, r = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), i = Math.max(0, r - t * 2), a = Math.min(Math.max(0, e.requestedWidth), i), s = e.align === "right" ? e.anchor.right - a : e.anchor.left, l = Math.max(t, Math.min(s, r - t - a)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", h = d === "above" ? u : c, p = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), h)), v = Math.min(Math.max(0, e.panelHeight ?? p), p), y = d === "above" ? e.anchor.top - n - v : e.anchor.bottom + n, m = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - m.left),
    width: Math.round(a),
    maxHeight: p,
    side: d,
    top: Math.round(y - m.top)
  };
}
const Dn = /* @__PURE__ */ be({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Cy }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(null), i = K({ position: "fixed", visibility: "hidden" });
    function a() {
      const y = n.anchor, m = o.value;
      if (!y || !m) return;
      const k = y.getBoundingClientRect(), E = n.width === "anchor" ? Math.max(n.minWidth, k.width) : Math.max(n.minWidth, n.width), w = {
        anchor: k,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, b = hu(w);
      Object.assign(m.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${b.width}px`,
        maxHeight: `${b.maxHeight}px`,
        visibility: "hidden"
      });
      const C = m.getBoundingClientRect(), S = hu({
        ...w,
        containingBlockOrigin: { left: C.left, top: C.top },
        panelHeight: C.height
      }), V = {
        position: "fixed",
        left: `${S.left}px`,
        top: `${S.top}px`,
        width: `${S.width}px`,
        maxHeight: `${S.maxHeight}px`,
        "--anchored-panel-available-height": `${S.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      i.value = V;
    }
    let s = null, l = !1;
    function c() {
      l || !n.open || (l = !0, requestAnimationFrame(() => {
        l = !1, n.open && a();
      }));
    }
    function u() {
      typeof ResizeObserver > "u" || (s = new ResizeObserver(c), o.value && s.observe(o.value), n.anchor && s.observe(n.anchor));
    }
    function d() {
      s?.disconnect(), s = null, l = !1;
    }
    Ce(() => n.open, async (y) => {
      d(), y && (i.value = { position: "fixed", visibility: "hidden" }, await Fe(), a(), u());
    }, { immediate: !0 });
    function h(y) {
      if (!n.open) return;
      const m = y.composedPath();
      o.value && m.includes(o.value) || n.anchor && m.includes(n.anchor) || r("update:open", !1);
    }
    function p(y) {
      !n.open || y.key !== "Escape" || (y.preventDefault(), y.stopImmediatePropagation(), r("update:open", !1));
    }
    function v() {
      n.open && a();
    }
    return document.addEventListener("click", h), document.addEventListener("keydown", p, !0), window.addEventListener("resize", v), window.addEventListener("scroll", v, !0), it(() => {
      d(), document.removeEventListener("click", h), document.removeEventListener("keydown", p, !0), window.removeEventListener("resize", v), window.removeEventListener("scroll", v, !0);
    }), (y, m) => e.open ? (_(), N("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ge(i.value)
    }, [
      qe(y.$slots, "default")
    ], 4)) : Z("", !0);
  }
}), Sy = { class: "kx-head wf-head-unified" }, Ny = { class: "kx-head-icon" }, Iy = { class: "kx-head-text" }, My = { class: "wf-head-title-row" }, Ty = { class: "kx-head-actions" }, Ay = { class: "wf-view-lbl" }, Oy = {
  key: 0,
  class: "wf-filter-count"
}, Ry = { class: "wf-pop-head" }, Dy = { class: "wf-pop-chips" }, Py = ["onClick"], Ly = { class: "wf-pop-sec" }, Vy = { class: "wf-pop-chips wf-pop-chips--scroll" }, By = ["onClick"], zy = {
  key: 0,
  class: "wf-pop-chip-cnt"
}, Fy = {
  key: 0,
  class: "wf-pop-empty"
}, Hy = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", Uy = /* @__PURE__ */ be({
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
    ], a = [
      { value: null, label: "All" },
      { value: "published", label: "Published" },
      { value: "edits", label: "Draft edits" },
      { value: "draft", label: "Draft" }
    ], s = K(!1), l = K(null), c = K(""), u = j(() => n.labelCounts.length ? n.labelCounts : n.labelVocab.map((C) => ({ label: C, count: 0 }))), d = j(() => {
      const C = c.value.trim().toLowerCase();
      return C ? u.value.filter((S) => S.label.toLowerCase().includes(C)) : u.value;
    }), h = j(() => (n.statusFilter ? 1 : 0) + n.selectedLabels.length), p = j(() => n.totalCount === null ? "0" : n.filteredCount !== null && n.filteredCount !== n.totalCount ? `${n.filteredCount} / ${n.totalCount}` : String(n.totalCount));
    function v(C) {
      C && r("update:viewMode", C);
    }
    function y(C) {
      C && r("update:groupBy", C);
    }
    function m(C) {
      l.value = C.currentTarget instanceof HTMLElement ? C.currentTarget : null, s.value = !s.value;
    }
    function k(C) {
      const S = C.toLowerCase(), T = n.selectedLabels.some((D) => D.toLowerCase() === S) ? n.selectedLabels.filter((D) => D.toLowerCase() !== S) : [...n.selectedLabels, C];
      r("update:selectedLabels", T);
    }
    function E(C) {
      const S = C.toLowerCase();
      return n.selectedLabels.some((V) => V.toLowerCase() === S);
    }
    function w() {
      r("update:statusFilter", null), r("update:selectedLabels", []), c.value = "";
    }
    function b(C) {
      return C.currentTarget instanceof HTMLElement ? C.currentTarget : null;
    }
    return (C, S) => (_(), N("header", Sy, [
      g("div", Ny, [
        L(f(ae), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      g("div", Iy, [
        g("div", My, [
          g("h1", {
            class: "kx-title",
            title: Hy
          }, "Workflows"),
          g("span", {
            class: xe(["kx-count-muted wf-count-badge", { "kx-count--pending": e.totalCount === null }])
          }, X(p.value), 3)
        ])
      ]),
      g("div", Ty, [
        L(f(zr), {
          "data-testid": "view-mode",
          class: "kx-seg wf-view-seg",
          "model-value": e.viewMode,
          options: [...o],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "View mode",
          "allow-empty": !1,
          "onUpdate:modelValue": v
        }, {
          option: ie(({ option: V }) => [
            L(f(ae), {
              icon: V.icon,
              class: "wf-seg-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            g("span", Ay, X(V.label), 1)
          ]),
          _: 1
        }, 8, ["model-value", "options"]),
        L(f(zr), {
          "data-testid": "group-by-seg",
          class: "kx-seg wf-group-seg",
          "model-value": e.groupBy,
          options: [...i],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "allow-empty": !1,
          "onUpdate:modelValue": y
        }, null, 8, ["model-value", "options"]),
        L(f(Tt), {
          "data-testid": "group-by-select",
          class: "wf-group-select wf-label-select",
          "model-value": e.groupBy,
          options: [...i],
          "option-label": "compactLabel",
          "option-value": "value",
          "aria-label": "Group workflows by",
          "onUpdate:modelValue": y
        }, null, 8, ["model-value", "options"]),
        L(f(rf), { class: "kx-search" }, {
          default: ie(() => [
            L(f(af), null, {
              default: ie(() => [
                L(f(ae), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            L(f(ot), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search workflows…",
              "aria-label": "Search Workflows",
              onInput: S[0] || (S[0] = (V) => r("update:q", V.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        L(f(ve), {
          "data-testid": "filter-workflows",
          class: "wf-filter-btn",
          severity: h.value > 0 ? void 0 : "secondary",
          outlined: h.value === 0,
          "aria-expanded": s.value,
          "aria-haspopup": "dialog",
          "aria-label": "Filter workflows",
          onClick: Te(m, ["stop"])
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            S[7] || (S[7] = g("span", { class: "wf-btn-lbl-md" }, "Filter", -1)),
            h.value > 0 ? (_(), N("span", Oy, X(h.value), 1)) : Z("", !0)
          ]),
          _: 1
        }, 8, ["severity", "outlined", "aria-expanded"]),
        L(f(ve), {
          "data-testid": "create-folder",
          class: "wf-folder-btn",
          severity: "secondary",
          outlined: "",
          title: "Create a new workflow folder",
          "aria-label": "New folder",
          onClick: S[1] || (S[1] = (V) => r("create-folder", b(V)))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            }),
            S[8] || (S[8] = g("span", { class: "wf-btn-lbl-lg" }, "New folder", -1))
          ]),
          _: 1
        }),
        L(f(ve), {
          "data-testid": "import-workflow",
          class: "wf-import-btn",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          "aria-label": "Import workflow",
          onClick: S[2] || (S[2] = (V) => r("import", b(V)))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            S[9] || (S[9] = g("span", { class: "wf-btn-lbl-xl" }, "Import", -1))
          ]),
          _: 1
        }),
        L(f(ve), {
          "data-testid": "create-workflow",
          onClick: S[3] || (S[3] = (V) => r("create", b(V)))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            S[10] || (S[10] = g("span", { class: "wf-btn-lbl-sm" }, "New Workflow", -1))
          ]),
          _: 1
        })
      ]),
      L(Dn, {
        open: s.value,
        "onUpdate:open": S[6] || (S[6] = (V) => s.value = V),
        anchor: l.value,
        align: "right",
        width: 320
      }, {
        default: ie(() => [
          g("div", {
            class: "wf-popover",
            role: "dialog",
            "aria-label": "Filter workflows",
            onClick: S[5] || (S[5] = Te(() => {
            }, ["stop"]))
          }, [
            g("div", Ry, [
              S[11] || (S[11] = g("span", null, "Filter workflows", -1)),
              h.value > 0 ? (_(), N("button", {
                key: 0,
                type: "button",
                class: "wf-pop-link",
                onClick: w
              }, "Reset")) : Z("", !0)
            ]),
            S[12] || (S[12] = g("div", { class: "wf-pop-sec" }, "Status", -1)),
            g("div", Dy, [
              (_(), N(ue, null, Ie(a, (V) => g("button", {
                key: V.label,
                type: "button",
                class: xe(["wf-pop-chip", { "is-selected": e.statusFilter === V.value }]),
                onClick: (T) => r("update:statusFilter", V.value)
              }, X(V.label), 11, Py)), 64))
            ]),
            u.value.length ? (_(), N(ue, { key: 0 }, [
              g("div", Ly, "Labels (" + X(u.value.length) + ")", 1),
              L(f(ot), {
                modelValue: c.value,
                "onUpdate:modelValue": S[4] || (S[4] = (V) => c.value = V),
                class: "wf-pop-input",
                type: "text",
                placeholder: "Search labels…",
                "aria-label": "Search labels"
              }, null, 8, ["modelValue"]),
              g("div", Vy, [
                (_(!0), N(ue, null, Ie(d.value, (V) => (_(), N("button", {
                  key: V.label,
                  type: "button",
                  class: xe(["wf-pop-chip", { "is-selected": E(V.label) }]),
                  onClick: (T) => k(V.label)
                }, [
                  g("span", null, X(V.label), 1),
                  V.count > 0 ? (_(), N("span", zy, X(V.count), 1)) : Z("", !0)
                ], 10, By))), 128)),
                d.value.length ? Z("", !0) : (_(), N("span", Fy, "No matching labels"))
              ])
            ], 64)) : Z("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ]));
  }
}), qy = { key: 0 }, mf = /* @__PURE__ */ be({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = j(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (r, o) => e.state.deleting_at ? (_(), N("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = Te(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = Te(() => {
      }, ["stop"]))
    }, [
      n.value ? (_(), N(ue, { key: 0 }, [
        g("span", null, [
          o[3] || (o[3] = he("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (_(), N("span", qy, ": " + X(e.state.deletion_job.last_error), 1)) : Z("", !0)
        ]),
        L(f(ve), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Te((i) => r.$emit("retry"), ["stop"]))
        })
      ], 64)) : (_(), N(ue, { key: 1 }, [
        L(f($t), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = g("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : Z("", !0);
  }
}), io = "data-kx-cut-title";
function Wy(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Ki(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Wy(e))
    e.hasAttribute(io) || e.setAttribute(io, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(io)) {
    const r = e.getAttribute(io) ?? "";
    r ? e.setAttribute("title", r) : e.removeAttribute("title"), e.removeAttribute(io);
  }
}
const Gy = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Ki(e, n.text)), n.observer.observe(e)), Ki(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Ki(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function ll(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function wi(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), r = URL.createObjectURL(n), o = document.createElement("a");
  o.href = r, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(r);
}
const Yy = ["viewBox"], jy = ["d"], Xy = ["x", "y", "width", "height"], Ky = ["x", "y"], Zy = ["x", "y"], Jy = {
  key: 0,
  points: "7 5 18 12 7 19 7 5",
  fill: "currentColor",
  stroke: "none"
}, Qy = {
  key: 6,
  points: "20 6 9 17 4 12"
}, ew = {
  key: 7,
  points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
}, tw = ["x", "y"], nw = ["cx", "cy"], ow = {
  key: 1,
  class: "wf-dag-empty"
}, gf = /* @__PURE__ */ be({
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
    const t = e, n = K(null), r = K(!t.lazy);
    let o = null;
    Ye(() => {
      if (!(!t.lazy || r.value)) {
        if (typeof IntersectionObserver > "u" || !n.value) {
          r.value = !0;
          return;
        }
        o = new IntersectionObserver(
          (a) => {
            a.some((s) => s.isIntersecting) && (r.value = !0, o?.disconnect(), o = null);
          },
          { rootMargin: "200px 0px" }
        ), o.observe(n.value);
      }
    }), it(() => {
      o?.disconnect(), o = null;
    });
    const i = j(() => {
      const a = t.preview;
      if (!a || !a.nodes.length) return { nodes: [], edges: [] };
      const s = a.nodes.slice(0, 12), l = [...new Set(s.map((T) => Math.round(T.x / 10) * 10))].sort((T, D) => T - D), c = /* @__PURE__ */ new Map();
      l.forEach((T, D) => c.set(T, D));
      const u = Math.max(1, l.length), d = 14, h = u >= 6 ? 10 : 14, p = Math.min(82, Math.max(46, Math.floor((t.width - d * 2 - h * (u - 1)) / u))), v = 24, y = u * p + (u - 1) * h, m = Math.max(d, (t.width - y) / 2), k = t.topPad, w = Math.max(v, t.height - k - 14 - v), b = Math.max(4, Math.floor((p - 24) / 4.8)), C = /* @__PURE__ */ new Map();
      s.forEach((T, D) => {
        const R = c.get(Math.round(T.x / 10) * 10) ?? 0, B = C.get(R) ?? [];
        B.push(D), C.set(R, B);
      });
      const S = new Array(s.length);
      for (const [T, D] of C.entries()) {
        D.sort((M, q) => s[M].y - s[q].y);
        const R = D.length, B = m + T * (p + h);
        D.forEach((M, q) => {
          const $ = s[M];
          let I;
          if (R === 1)
            I = k + $.y / 100 * w;
          else {
            const A = Math.min(v + 10, w / Math.max(1, R - 1)), O = A * (R - 1);
            I = k + (w - O) / 2 + q * A;
          }
          const x = $.l.length > b ? `${$.l.slice(0, b - 1)}…` : $.l;
          S[M] = { id: $.id, k: $.k, label: x, x: B, y: I, w: p, h: v };
        });
      }
      const V = [];
      return a.edges.slice(0, 24).forEach((T, D) => {
        const R = S[T[0]], B = S[T[1]];
        if (!R || !B) return;
        const M = R.x + R.w, q = R.y + R.h / 2, $ = B.x, I = B.y + B.h / 2, x = Math.max(10, Math.abs($ - M) * 0.48), A = `M ${M.toFixed(1)} ${q.toFixed(1)} C ${(M + x).toFixed(1)} ${q.toFixed(1)}, ${($ - x).toFixed(1)} ${I.toFixed(1)}, ${$.toFixed(1)} ${I.toFixed(1)}`;
        V.push({ key: `e-${D}`, d: A, branch: T[2] ?? "" });
      }), { nodes: S, edges: V };
    });
    return (a, s) => (_(), N("div", {
      ref_key: "hostEl",
      ref: n,
      class: "wf-dag-wrap"
    }, [
      r.value && i.value.nodes.length ? (_(), N("svg", {
        key: 0,
        class: "wf-dag-svg",
        viewBox: `0 0 ${e.width} ${e.height}`,
        preserveAspectRatio: "xMidYMid meet",
        "aria-hidden": "true"
      }, [
        (_(!0), N(ue, null, Ie(i.value.edges, (l) => (_(), N("path", {
          key: l.key,
          d: l.d,
          fill: "none",
          class: xe(["wf-dag-edge", [
            l.branch === "error" && "wf-dag-edge--err",
            l.branch !== "error" && e.runTone === "ok" && "wf-dag-edge--ok"
          ]])
        }, null, 10, jy))), 128)),
        (_(!0), N(ue, null, Ie(i.value.nodes, (l) => (_(), N("g", {
          key: l.id,
          class: xe(["wf-dag-node", `wf-dag-node--${l.k}`])
        }, [
          g("rect", {
            x: l.x,
            y: l.y,
            width: l.w,
            height: l.h,
            rx: "6",
            class: "wf-dag-node-bg"
          }, null, 8, Xy),
          g("rect", {
            x: l.x + 3,
            y: l.y + 4,
            width: "16",
            height: "16",
            rx: "4",
            class: "wf-dag-node-ico-bg"
          }, null, 8, Ky),
          (_(), N("svg", {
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
            l.k === "trigger" ? (_(), N("polygon", Jy)) : l.k === "agent" ? (_(), N(ue, { key: 1 }, [
              s[0] || (s[0] = g("rect", {
                x: "5",
                y: "7",
                width: "14",
                height: "11",
                rx: "2"
              }, null, -1)),
              s[1] || (s[1] = g("path", { d: "M12 7V4M9 12h.01M15 12h.01" }, null, -1))
            ], 64)) : l.k === "condition" ? (_(), N(ue, { key: 2 }, [
              s[2] || (s[2] = g("circle", {
                cx: "6",
                cy: "6",
                r: "2.2"
              }, null, -1)),
              s[3] || (s[3] = g("circle", {
                cx: "18",
                cy: "6",
                r: "2.2"
              }, null, -1)),
              s[4] || (s[4] = g("circle", {
                cx: "12",
                cy: "18",
                r: "2.2"
              }, null, -1)),
              s[5] || (s[5] = g("path", { d: "M6 8.2v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-2M12 13.2V16" }, null, -1))
            ], 64)) : l.k === "tool" ? (_(), N(ue, { key: 3 }, [
              s[6] || (s[6] = g("polyline", { points: "16 18 22 12 16 6" }, null, -1)),
              s[7] || (s[7] = g("polyline", { points: "8 6 2 12 8 18" }, null, -1))
            ], 64)) : l.k === "review" ? (_(), N(ue, { key: 4 }, [
              s[8] || (s[8] = g("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, null, -1)),
              s[9] || (s[9] = g("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }, null, -1))
            ], 64)) : l.k === "subflow" ? (_(), N(ue, { key: 5 }, [
              s[10] || (s[10] = g("rect", {
                x: "3",
                y: "3",
                width: "7",
                height: "7",
                rx: "1"
              }, null, -1)),
              s[11] || (s[11] = g("rect", {
                x: "14",
                y: "14",
                width: "7",
                height: "7",
                rx: "1"
              }, null, -1)),
              s[12] || (s[12] = g("path", { d: "M10 6.5h4a2 2 0 0 1 2 2V14" }, null, -1))
            ], 64)) : l.k === "end" ? (_(), N("polyline", Qy)) : (_(), N("polygon", ew))
          ], 8, Zy)),
          g("text", {
            x: l.x + 22,
            y: l.y + 15.2,
            class: "wf-dag-node-lbl"
          }, X(l.label), 9, tw),
          e.runTone === "ok" || e.runTone === "error" ? (_(), N("circle", {
            key: 0,
            cx: l.x + l.w - 4,
            cy: l.y + 4,
            r: "2.4",
            class: xe(["wf-dag-run-dot", e.runTone === "error" ? "wf-dag-run-dot--err" : "wf-dag-run-dot--ok"])
          }, null, 10, nw)) : Z("", !0)
        ], 2))), 128))
      ], 8, Yy)) : (_(), N("div", ow, "No steps yet"))
    ], 512));
  }
}), rw = {
  class: "wf-table-head",
  role: "row"
}, iw = {
  key: 0,
  role: "columnheader"
}, aw = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], sw = ["title"], lw = { class: "wf-group-count" }, uw = {
  key: 2,
  class: "wf-group-summary"
}, cw = ["aria-label", "onClick"], dw = ["aria-label", "onClick"], fw = ["tabindex", "aria-disabled", "draggable", "onDragstart", "onClick", "onKeydown"], hw = {
  class: "wf-row-main",
  role: "cell"
}, pw = {
  key: 0,
  class: "wf-drag-grip",
  "aria-hidden": "true",
  title: "Drag to another folder"
}, vw = { class: "wf-row-ico" }, mw = { class: "wf-row-text" }, gw = { class: "wf-title-line" }, yw = { class: "wf-row-name" }, ww = ["title"], bw = ["title", "aria-label", "disabled", "onClick"], kw = ["aria-label", "disabled", "onClick"], _w = { key: 0 }, $w = ["title"], Ew = {
  key: 2,
  class: "wf-row-sub"
}, xw = {
  key: 0,
  class: "wf-folder-cell",
  role: "cell",
  "data-label": "Folder"
}, Cw = ["title"], Sw = { class: "wf-folder-pill-name" }, Nw = {
  key: 1,
  class: "wf-folder-pill wf-folder-pill--uncat"
}, Iw = ["aria-label", "title", "onClick"], Mw = ["title"], Tw = {
  key: 0,
  class: "wf-fs-extra"
}, Aw = {
  key: 1,
  class: "wf-flow-empty"
}, Ow = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, Rw = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, Dw = ["title"], Pw = {
  key: 1,
  class: "wf-last-run-meta"
}, Lw = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, Vw = ["aria-label"], Bw = { class: "wf-pop-head" }, zw = ["title"], Fw = { class: "wf-pop-sec" }, Hw = { class: "wf-pop-chips" }, Uw = ["aria-label", "disabled", "onClick"], qw = {
  key: 0,
  class: "wf-pop-empty"
}, Ww = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, Gw = ["disabled", "onClick"], Yw = ["aria-label"], jw = { class: "wf-dag-pop-head" }, Xw = { class: "wf-dag-pop-titles" }, Kw = { class: "wf-dag-pop-name" }, Zw = { class: "wf-dag-pop-sub" }, Jw = { class: "wf-dag-pop-canvas" }, Qw = { class: "wf-dag-pop-foot" }, eb = { class: "wf-dag-pop-meta" }, tb = ["onClick"], nb = { class: "wf-menu-grow" }, ob = ["disabled", "title"], rb = /* @__PURE__ */ be({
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
    const i = e, a = t, s = K(null), l = K(null), c = K(""), u = K(""), d = K(null), h = j({
      get: () => s.value !== null,
      set: (Y) => {
        Y || B();
      }
    }), p = j(() => D(s.value)), v = K(null), y = K(null), m = j({
      get: () => v.value !== null,
      set: (Y) => {
        Y || q();
      }
    }), k = j(() => D(v.value)), E = K(null), w = K(""), b = K(null), C = j({
      get: () => E.value !== null,
      set: (Y) => {
        Y || P();
      }
    }), S = j(() => D(E.value)), V = K(null), T = K(null);
    function D(Y) {
      if (!Y) return null;
      const W = i.items.find((U) => U.kind === "row" && U.row.id === Y);
      return W?.kind === "row" ? W.row : null;
    }
    function R(Y, W) {
      if (W.stopPropagation(), P(), q(), s.value === Y) {
        B();
        return;
      }
      s.value = Y, l.value = W.currentTarget instanceof HTMLElement ? W.currentTarget : null, c.value = "", a("label-error", ""), Fe(() => {
        const U = d.value?.$el;
        U instanceof HTMLInputElement && U.focus();
      });
    }
    function B() {
      s.value = null, l.value = null, c.value = "";
    }
    function M(Y, W) {
      if (W.stopPropagation(), P(), B(), v.value === Y) {
        q();
        return;
      }
      v.value = Y, y.value = W.currentTarget instanceof HTMLElement ? W.currentTarget : null;
    }
    function q() {
      v.value = null, y.value = null;
    }
    const $ = j(() => {
      const Y = p.value;
      if (!Y) return [];
      const W = new Set(Y.labels.map((se) => se.toLowerCase())), U = c.value.trim().toLowerCase();
      return i.allLabels.filter((se) => !W.has(se.toLowerCase()) && (!U || se.toLowerCase().includes(U))).slice(0, 14);
    });
    async function I(Y, W) {
      u.value = Y, a("label-error", "");
      try {
        const U = await il(Y, W);
        a("labels-saved", Y, U);
      } catch (U) {
        a("label-error", Ue(U, "Couldn’t update labels."));
      } finally {
        u.value = "";
      }
    }
    async function x(Y, W) {
      const U = W ?? c.value, se = kn(Y.labels), ge = ff(se, U);
      W || (c.value = ""), ge !== se && await I(Y.id, ge);
    }
    async function A(Y, W) {
      await I(Y.id, hf(kn(Y.labels), W));
    }
    function O(Y, W) {
      if (W.stopPropagation(), B(), q(), E.value === Y) {
        P();
        return;
      }
      E.value = Y, b.value = W.currentTarget instanceof HTMLElement ? W.currentTarget : null;
    }
    function P() {
      E.value = null, b.value = null;
    }
    async function G(Y) {
      P(), w.value = Y.id, a("export-error", "");
      try {
        const W = await al(Y.id);
        wi(ll(Y.title), W);
      } catch (W) {
        a("export-error", Ue(W, "Couldn’t export this Workflow."));
      } finally {
        w.value = "";
      }
    }
    function re(Y, W) {
      i.draggable && (V.value = Y, W.dataTransfer?.setData("text/plain", Y));
    }
    function ce() {
      V.value = null, T.value = null;
    }
    function J(Y, W) {
      !i.draggable || !V.value || (W.preventDefault(), T.value = Y);
    }
    function ne(Y, W) {
      if (!i.draggable || Y === void 0) return;
      W.preventDefault();
      const U = V.value || W.dataTransfer?.getData("text/plain") || "";
      V.value = null, T.value = null, U && a("move-to-folder", U, Y);
    }
    function ee(Y) {
      return Y.slice(2).join(", ");
    }
    return (Y, W) => (_(), N(ue, null, [
      g("div", {
        class: xe(["kx-list wf-table", { "wf-table--with-folder": e.showFolderCol }]),
        role: "table",
        "aria-label": "Workflows"
      }, [
        g("div", rw, [
          W[19] || (W[19] = g("span", { role: "columnheader" }, "Workflow & Labels", -1)),
          e.showFolderCol ? (_(), N("span", iw, "Folder")) : Z("", !0),
          W[20] || (W[20] = g("span", {
            class: "wf-col-flow",
            role: "columnheader"
          }, "Flow Preview", -1)),
          W[21] || (W[21] = g("span", { role: "columnheader" }, "Status", -1)),
          W[22] || (W[22] = g("span", { role: "columnheader" }, "Last run", -1)),
          W[23] || (W[23] = g("span", {
            role: "columnheader",
            class: "wf-th-right"
          }, "Updated", -1)),
          W[24] || (W[24] = g("span", {
            role: "columnheader",
            class: "wf-sr-only"
          }, "Actions", -1))
        ]),
        (_(!0), N(ue, null, Ie(e.items, (U) => (_(), N(ue, {
          key: U.key
        }, [
          U.kind === "header" ? (_(), N("div", {
            key: 0,
            class: xe(["wf-group-head", {
              "wf-group-head--empty": U.empty,
              "is-collapsed": U.collapsed,
              "is-drag-over": T.value === U.key
            }]),
            role: "row",
            tabindex: "0",
            onClick: (se) => a("toggle-group", U.key),
            onKeydown: [
              Xe(Te((se) => a("toggle-group", U.key), ["prevent"]), ["enter"]),
              Xe(Te((se) => a("toggle-group", U.key), ["prevent"]), ["space"])
            ],
            onDragover: (se) => J(U.key, se),
            onDragleave: (se) => T.value === U.key && (T.value = null),
            onDrop: (se) => ne(U.folderId, se)
          }, [
            L(f(ae), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            U.color ? (_(), N("span", {
              key: 0,
              class: xe(["wf-folder-dot", `wf-dot--${U.color}`]),
              "aria-hidden": "true"
            }, null, 2)) : (_(), le(f(ae), {
              key: 1,
              icon: U.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"])),
            g("span", {
              class: "wf-group-title",
              title: U.header
            }, X(U.header), 9, sw),
            g("span", lw, X(U.count), 1),
            U.summary ? (_(), N("span", uw, X(U.summary), 1)) : Z("", !0),
            U.editable && U.folderId ? (_(), N("span", {
              key: 3,
              class: "wf-group-actions",
              onClick: W[0] || (W[0] = Te(() => {
              }, ["stop"]))
            }, [
              g("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${U.header}`,
                title: "Rename folder",
                onClick: (se) => a("rename-folder", U.folderId)
              }, [
                L(f(ae), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                W[25] || (W[25] = g("span", null, "Rename", -1))
              ], 8, cw),
              g("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${U.header}`,
                title: "Delete folder (keeps workflows)",
                onClick: (se) => a("delete-folder", U.folderId)
              }, [
                L(f(ae), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, dw)
            ])) : Z("", !0)
          ], 42, aw)) : (_(), N("div", {
            key: 1,
            class: xe(["kx-row wf-row", {
              "kx-row-deleting": !!U.row.deleting_at,
              "is-dragging": V.value === U.row.id
            }]),
            role: "row",
            tabindex: U.row.deleting_at ? -1 : 0,
            "aria-disabled": U.row.deleting_at ? "true" : void 0,
            draggable: e.draggable && !U.row.deleting_at,
            onDragstart: (se) => re(U.row.id, se),
            onDragend: ce,
            onClick: (se) => !U.row.deleting_at && a("open", U.row.id),
            onKeydown: Xe(Te((se) => !U.row.deleting_at && a("open", U.row.id), ["self"]), ["enter"])
          }, [
            g("span", hw, [
              e.draggable ? (_(), N("span", pw, [
                L(f(ae), { icon: "tabler:grip-vertical" })
              ])) : Z("", !0),
              g("span", vw, [
                L(f(ae), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              g("span", mw, [
                g("span", gw, [
                  Ys((_(), N("span", yw, [
                    he(X(U.row.title), 1)
                  ])), [
                    [f(Gy)]
                  ]),
                  g("span", {
                    class: "wf-labels-cell",
                    role: "group",
                    "aria-label": "Labels",
                    onClick: W[1] || (W[1] = Te(() => {
                    }, ["stop"]))
                  }, [
                    (_(!0), N(ue, null, Ie(U.row.labels, (se, ge) => (_(), N("span", {
                      key: se,
                      class: xe(["wf-label-chip", ge >= 2 && "wf-label-chip--overflow"])
                    }, [
                      g("span", {
                        class: "wf-label-chip-text",
                        title: se
                      }, X(se), 9, ww)
                    ], 2))), 128)),
                    U.row.labels.length > 2 ? (_(), N("button", {
                      key: 0,
                      type: "button",
                      class: "wf-label-more",
                      title: ee(U.row.labels),
                      "aria-label": `Manage all ${U.row.labels.length} labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Te((se) => R(U.row.id, se), ["stop"])
                    }, "+" + X(U.row.labels.length - 2), 9, bw)) : (_(), N("button", {
                      key: 1,
                      type: "button",
                      class: xe(["wf-label-add-inline", { "wf-label-add-inline--empty": !U.row.labels.length }]),
                      "aria-label": `Manage labels for ${U.row.title}`,
                      disabled: !!U.row.deleting_at || u.value === U.row.id,
                      onClick: Te((se) => R(U.row.id, se), ["stop"])
                    }, [
                      L(f(ae), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      U.row.labels.length ? Z("", !0) : (_(), N("span", _w, "Label"))
                    ], 10, kw))
                  ])
                ]),
                U.row.deleting_at ? (_(), le(mf, {
                  key: 0,
                  state: U.row,
                  inline: ""
                }, null, 8, ["state"])) : U.row.description ? (_(), N("span", {
                  key: 1,
                  class: "wf-row-sub",
                  title: U.row.description
                }, X(U.row.description), 9, $w)) : U.row.subline ? (_(), N("span", Ew, X(U.row.subline), 1)) : Z("", !0)
              ])
            ]),
            e.showFolderCol ? (_(), N("span", xw, [
              U.row.groupName ? (_(), N("span", {
                key: 0,
                class: "wf-folder-pill",
                title: U.row.groupName
              }, [
                g("span", {
                  class: xe(["wf-folder-dot", `wf-dot--${U.row.groupColor}`]),
                  "aria-hidden": "true"
                }, null, 2),
                g("span", Sw, X(U.row.groupName), 1)
              ], 8, Cw)) : (_(), N("span", Nw, "Uncategorized"))
            ])) : Z("", !0),
            g("span", {
              class: "wf-flow-cell",
              role: "cell",
              "data-label": "Flow",
              onClick: W[2] || (W[2] = Te(() => {
              }, ["stop"]))
            }, [
              U.row.preview && U.row.preview.nodes.length ? (_(), N("button", {
                key: 0,
                type: "button",
                class: xe(["wf-flow-strip", { "is-active": v.value === U.row.id }]),
                "aria-label": `Preview workflow graph for ${U.row.title}`,
                title: `Preview ${U.row.preview.n} steps`,
                onClick: Te((se) => M(U.row.id, se), ["stop"])
              }, [
                (_(!0), N(ue, null, Ie(U.row.preview.nodes.slice(0, 5), (se, ge) => (_(), N(ue, {
                  key: se.id
                }, [
                  ge > 0 ? (_(), le(f(ae), {
                    key: 0,
                    icon: "tabler:arrow-narrow-right",
                    class: "wf-fs-arrow",
                    "aria-hidden": "true"
                  })) : Z("", !0),
                  g("span", {
                    class: xe(["wf-fs-node", `wf-fs--${se.k}`]),
                    title: se.l
                  }, [
                    L(f(ae), {
                      icon: o(se.k),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 10, Mw)
                ], 64))), 128)),
                U.row.preview.n > 5 ? (_(), N("span", Tw, "+" + X(U.row.preview.n - 5), 1)) : Z("", !0)
              ], 10, Iw)) : (_(), N("span", Aw, X(U.row.steps > 0 ? `${U.row.steps} steps` : "Empty draft"), 1))
            ]),
            g("span", Ow, [
              L(f(mt), {
                class: "wf-status-tag",
                severity: n(U.row.status.tone),
                title: U.row.status.hasDraft && U.row.status.published ? "Published, with unpublished draft edits" : U.row.status.published ? "Published" : "Not published yet"
              }, {
                default: ie(() => [
                  U.row.status.hasDraft && U.row.status.published ? (_(), le(f(ae), {
                    key: 0,
                    icon: "tabler:pencil",
                    class: "wf-pill-ico",
                    "aria-hidden": "true"
                  })) : Z("", !0),
                  he(" " + X(U.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            g("span", Rw, [
              L(f(mt), {
                class: "wf-last-run-tag",
                severity: r(U.row),
                title: U.row.lastRun.title
              }, {
                default: ie(() => [
                  U.row.lastRun.present && U.row.lastRun.tone === "pending" ? (_(), le(f($t), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (_(), le(f(ae), {
                    key: 1,
                    icon: U.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  g("span", null, X(U.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              U.row.lastRun.cause ? (_(), N("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: U.row.lastRun.cause
              }, X(U.row.lastRun.cause), 9, Dw)) : U.row.lastRun.duration || U.row.runs > 0 ? (_(), N("span", Pw, X([U.row.lastRun.duration, U.row.runs > 0 ? `${U.row.runs} run${U.row.runs === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")), 1)) : Z("", !0)
            ]),
            g("span", Lw, X(U.row.updated), 1),
            g("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: W[3] || (W[3] = Te(() => {
              }, ["stop"]))
            }, [
              L(f(ve), {
                class: xe(["wf-row-menu-btn", E.value === U.row.id && "is-open"]),
                disabled: !!U.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${U.row.title}`,
                "aria-expanded": E.value === U.row.id,
                onClick: Te((se) => O(U.row.id, se), ["stop"])
              }, {
                default: ie(() => [
                  L(f(ae), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 42, fw))
        ], 64))), 128))
      ], 2),
      L(Dn, {
        open: h.value,
        "onUpdate:open": W[7] || (W[7] = (U) => h.value = U),
        anchor: l.value,
        align: "left",
        width: 310
      }, {
        default: ie(() => [
          p.value ? (_(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${p.value.title}`,
            onClick: W[6] || (W[6] = Te(() => {
            }, ["stop"]))
          }, [
            g("div", Bw, [
              g("span", {
                class: "wf-pop-title",
                title: p.value.title
              }, X(p.value.title), 9, zw),
              g("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: B
              }, "×")
            ]),
            g("div", Fw, "Assigned (" + X(p.value.labels.length) + ")", 1),
            g("div", Hw, [
              (_(!0), N(ue, null, Ie(p.value.labels, (U) => (_(), N("span", {
                key: U,
                class: "wf-pop-chip is-selected"
              }, [
                g("span", null, X(U), 1),
                g("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  "aria-label": `Remove label ${U} from ${p.value.title}`,
                  disabled: u.value === p.value.id,
                  onClick: (se) => A(p.value, U)
                }, "×", 8, Uw)
              ]))), 128)),
              p.value.labels.length ? Z("", !0) : (_(), N("span", qw, "No labels assigned"))
            ]),
            W[26] || (W[26] = g("div", { class: "wf-pop-sec" }, "Add label", -1)),
            L(f(ot), {
              ref_key: "labelInputRef",
              ref: d,
              modelValue: c.value,
              "onUpdate:modelValue": W[4] || (W[4] = (U) => c.value = U),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              "aria-label": `Add a label to ${p.value.title}`,
              onKeydown: [
                W[5] || (W[5] = Xe(Te((U) => x(p.value), ["stop", "prevent"]), ["enter"])),
                Xe(Te(B, ["stop"]), ["escape"])
              ]
            }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
            $.value.length ? (_(), N("div", Ww, [
              (_(!0), N(ue, null, Ie($.value, (U) => (_(), N("button", {
                key: U,
                type: "button",
                class: "wf-pop-chip",
                disabled: u.value === p.value.id,
                onClick: (se) => x(p.value, U)
              }, "+ " + X(U), 9, Gw))), 128))
            ])) : Z("", !0)
          ], 8, Vw)) : Z("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      L(Dn, {
        open: m.value,
        "onUpdate:open": W[10] || (W[10] = (U) => m.value = U),
        anchor: y.value,
        align: "left",
        width: 380
      }, {
        default: ie(() => [
          k.value ? (_(), N("div", {
            key: 0,
            class: "wf-dag-popover",
            role: "dialog",
            "aria-label": `Graph preview for ${k.value.title}`,
            onClick: W[9] || (W[9] = Te(() => {
            }, ["stop"]))
          }, [
            g("div", jw, [
              g("div", Xw, [
                g("div", Kw, X(k.value.title), 1),
                g("div", Zw, X(k.value.preview ? `${k.value.preview.n} steps · ${k.value.preview.e} connections` : k.value.subline), 1)
              ]),
              g("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close preview",
                onClick: q
              }, "×")
            ]),
            g("div", Jw, [
              L(gf, {
                preview: k.value.preview,
                width: 380,
                height: 164,
                "top-pad": 18,
                "run-tone": k.value.lastRun.present ? k.value.lastRun.tone : ""
              }, null, 8, ["preview", "run-tone"])
            ]),
            g("div", Qw, [
              g("span", eb, X(k.value.lastRun.title), 1),
              L(f(ve), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: W[8] || (W[8] = (U) => {
                  q(), a("open", k.value.id);
                })
              }, {
                default: ie(() => [
                  W[27] || (W[27] = g("span", null, "Open in Builder", -1)),
                  L(f(ae), {
                    icon: "tabler:arrow-right",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ])
          ], 8, Yw)) : Z("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      L(Dn, {
        open: C.value,
        "onUpdate:open": W[18] || (W[18] = (U) => C.value = U),
        anchor: b.value,
        align: "right",
        width: 216
      }, {
        default: ie(() => [
          S.value ? (_(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: W[17] || (W[17] = Te(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (_(), N(ue, { key: 0 }, [
              W[30] || (W[30] = g("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (_(!0), N(ue, null, Ie(e.folders, (U) => (_(), N("button", {
                key: U.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (se) => {
                  a("move-to-folder", S.value.id, U.id), P();
                }
              }, [
                g("span", {
                  class: xe(["wf-folder-dot", `wf-dot--${U.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                g("span", nb, X(U.name), 1),
                S.value.groupId === U.id ? (_(), le(f(ae), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Z("", !0)
              ], 8, tb))), 128)),
              g("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: W[11] || (W[11] = (U) => {
                  a("move-to-folder", S.value.id, null), P();
                })
              }, [
                W[28] || (W[28] = g("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                W[29] || (W[29] = g("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                S.value.groupId ? Z("", !0) : (_(), le(f(ae), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              W[31] || (W[31] = g("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Z("", !0),
            S.value.preview && S.value.preview.nodes.length ? (_(), N("button", {
              key: 1,
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: W[12] || (W[12] = (U) => M(S.value.id, { currentTarget: b.value, stopPropagation() {
              } }))
            }, [
              L(f(ae), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              W[32] || (W[32] = g("span", null, "Preview graph", -1))
            ])) : Z("", !0),
            g("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: W[13] || (W[13] = (U) => R(S.value.id, { currentTarget: b.value, stopPropagation() {
              } }))
            }, [
              L(f(ae), {
                icon: "tabler:tag",
                "aria-hidden": "true"
              }),
              g("span", null, "Manage labels (" + X(S.value.labels.length) + ")", 1)
            ]),
            g("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: W[14] || (W[14] = (U) => {
                a("share", S.value, b.value), P();
              })
            }, [
              L(f(ae), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              W[33] || (W[33] = g("span", null, "Share", -1))
            ]),
            W[35] || (W[35] = g("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            g("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !S.value.status.published || w.value === S.value.id,
              title: S.value.status.published ? "Download this Workflow as JSON" : "Publish this Workflow before exporting",
              onClick: W[15] || (W[15] = (U) => G(S.value))
            }, [
              L(f(ae), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              g("span", null, X(w.value === S.value.id ? "Exporting…" : "Export"), 1)
            ], 8, ob),
            W[36] || (W[36] = g("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            g("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              "aria-label": "Delete",
              onClick: W[16] || (W[16] = (U) => {
                a("ask-delete", S.value, b.value), P();
              })
            }, [
              L(f(ae), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              W[34] || (W[34] = g("span", null, "Delete", -1))
            ])
          ])) : Z("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), ib = { class: "wf-cards-root" }, ab = ["onClick", "onKeydown", "onDragover", "onDragleave", "onDrop"], sb = ["title"], lb = { class: "wf-group-count" }, ub = { class: "wf-group-summary" }, cb = ["aria-label", "onClick"], db = ["aria-label", "onClick"], fb = {
  key: 1,
  class: "wf-cards-grid"
}, hb = ["draggable", "onDragstart", "onClick"], pb = { class: "wf-card-canvas" }, vb = { class: "wf-card-canvas-badges" }, mb = {
  key: 0,
  class: "wf-canvas-badge"
}, gb = {
  key: 1,
  class: "wf-canvas-badge"
}, yb = { class: "wf-canvas-badge" }, wb = { class: "wf-card-body" }, bb = { class: "wf-card-title-row" }, kb = ["title"], _b = ["title"], $b = {
  key: 2,
  class: "wf-card-desc"
}, Eb = ["title"], xb = ["title", "disabled", "onClick"], Cb = ["disabled", "onClick"], Sb = { key: 0 }, Nb = ["title"], Ib = {
  key: 0,
  class: "wf-card-runs-cnt"
}, Mb = ["aria-label"], Tb = { class: "wf-pop-head" }, Ab = { class: "wf-pop-title" }, Ob = { class: "wf-pop-sec" }, Rb = { class: "wf-pop-chips" }, Db = ["onClick"], Pb = {
  key: 0,
  class: "wf-pop-empty"
}, Lb = {
  key: 0,
  class: "wf-pop-chips wf-pop-chips--scroll"
}, Vb = ["onClick"], Bb = ["onClick"], zb = { class: "wf-menu-grow" }, Fb = ["disabled"], Hb = /* @__PURE__ */ be({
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
    const r = e, o = t, i = K(null), a = K(null), s = K(""), l = K(""), c = K(null), u = j({
      get: () => i.value !== null,
      set: (x) => {
        x || (i.value = null, a.value = null);
      }
    }), d = K(null), h = K(null), p = K(""), v = j({
      get: () => d.value !== null,
      set: (x) => {
        x || (d.value = null, h.value = null);
      }
    }), y = K(null), m = K(null);
    function k(x) {
      if (!x) return null;
      for (const A of r.sections) {
        const O = A.rows.find((P) => P.id === x);
        if (O) return O;
      }
      return null;
    }
    const E = j(() => k(i.value)), w = j(() => k(d.value)), b = j(() => {
      const x = E.value;
      if (!x) return [];
      const A = new Set(x.labels.map((P) => P.toLowerCase())), O = s.value.trim().toLowerCase();
      return r.allLabels.filter((P) => !A.has(P.toLowerCase()) && (!O || P.toLowerCase().includes(O))).slice(0, 14);
    });
    function C(x) {
      if (!x.rows.length) return "Empty — drop workflows here";
      const A = x.rows.filter((P) => P.status.published).length, O = x.rows.length - A;
      return [A > 0 ? `${A} published` : "", O > 0 ? `${O} draft` : ""].filter(Boolean).join(" · ");
    }
    function S(x, A) {
      if (A.stopPropagation(), d.value = null, i.value === x) {
        i.value = null;
        return;
      }
      i.value = x, a.value = A.currentTarget instanceof HTMLElement ? A.currentTarget : null, s.value = "", Fe(() => {
        const O = c.value?.$el;
        O instanceof HTMLInputElement && O.focus();
      });
    }
    async function V(x, A) {
      l.value = x, o("label-error", "");
      try {
        const O = await il(x, A);
        o("labels-saved", x, O);
      } catch (O) {
        o("label-error", Ue(O, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function T(x, A) {
      const O = A ?? s.value, P = kn(x.labels), G = ff(P, O);
      A || (s.value = ""), G !== P && await V(x.id, G);
    }
    async function D(x, A) {
      await V(x.id, hf(kn(x.labels), A));
    }
    function R(x, A) {
      if (A.stopPropagation(), i.value = null, d.value === x) {
        d.value = null;
        return;
      }
      d.value = x, h.value = A.currentTarget instanceof HTMLElement ? A.currentTarget : null;
    }
    async function B(x) {
      d.value = null, p.value = x.id, o("export-error", "");
      try {
        const A = await al(x.id);
        wi(ll(x.title), A);
      } catch (A) {
        o("export-error", Ue(A, "Couldn’t export this Workflow."));
      } finally {
        p.value = "";
      }
    }
    function M(x, A) {
      r.draggable && (y.value = x, A.dataTransfer?.setData("text/plain", x));
    }
    function q() {
      y.value = null, m.value = null;
    }
    function $(x, A) {
      !r.draggable || !y.value || (A.preventDefault(), m.value = x);
    }
    function I(x, A) {
      if (!r.draggable || x === void 0) return;
      A.preventDefault();
      const O = y.value || A.dataTransfer?.getData("text/plain") || "";
      y.value = null, m.value = null, O && o("move-to-folder", O, x);
    }
    return (x, A) => (_(), N(ue, null, [
      g("div", ib, [
        (_(!0), N(ue, null, Ie(e.sections, (O) => (_(), N("section", {
          key: O.key,
          class: "wf-cards-section"
        }, [
          e.showHeaders ? (_(), N("div", {
            key: 0,
            class: xe(["wf-cards-group-head", {
              "is-collapsed": e.collapsedKeys.has(O.key),
              "is-drag-over": m.value === O.key
            }]),
            role: "button",
            tabindex: "0",
            onClick: (P) => o("toggle-group", O.key),
            onKeydown: [
              Xe(Te((P) => o("toggle-group", O.key), ["prevent"]), ["enter"]),
              Xe(Te((P) => o("toggle-group", O.key), ["prevent"]), ["space"])
            ],
            onDragover: (P) => $(O.key, P),
            onDragleave: (P) => m.value === O.key && (m.value = null),
            onDrop: (P) => I(O.folderId, P)
          }, [
            L(f(ae), {
              icon: "tabler:chevron-down",
              class: "wf-group-chev",
              "aria-hidden": "true"
            }),
            g("span", {
              class: xe(["wf-folder-dot", `wf-dot--${O.color}`]),
              "aria-hidden": "true"
            }, null, 2),
            g("span", {
              class: "wf-group-title",
              title: O.header
            }, X(O.header), 9, sb),
            g("span", lb, X(O.rows.length), 1),
            g("span", ub, X(C(O)), 1),
            O.editable && O.folderId ? (_(), N("span", {
              key: 0,
              class: "wf-group-actions",
              onClick: A[0] || (A[0] = Te(() => {
              }, ["stop"]))
            }, [
              g("button", {
                type: "button",
                class: "wf-group-act-btn",
                "aria-label": `Rename ${O.header}`,
                onClick: (P) => o("rename-folder", O.folderId)
              }, [
                L(f(ae), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                A[15] || (A[15] = g("span", null, "Rename", -1))
              ], 8, cb),
              g("button", {
                type: "button",
                class: "wf-group-act-btn wf-group-act-btn--danger",
                "aria-label": `Delete ${O.header}`,
                onClick: (P) => o("delete-folder", O.folderId)
              }, [
                L(f(ae), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ], 8, db)
            ])) : Z("", !0)
          ], 42, ab)) : Z("", !0),
          e.collapsedKeys.has(O.key) ? Z("", !0) : (_(), N("div", fb, [
            (_(!0), N(ue, null, Ie(O.rows, (P) => (_(), N("article", {
              key: P.id,
              class: xe(["wf-card", {
                "kx-row-deleting": !!P.deleting_at,
                "is-dragging": y.value === P.id
              }]),
              draggable: e.draggable && !P.deleting_at,
              onDragstart: (G) => M(P.id, G),
              onDragend: q,
              onClick: (G) => !P.deleting_at && o("open", P.id)
            }, [
              g("div", pb, [
                g("div", vb, [
                  P.groupName && !e.showHeaders ? (_(), N("span", mb, [
                    g("span", {
                      class: xe(["wf-folder-dot", `wf-dot--${P.groupColor}`]),
                      "aria-hidden": "true"
                    }, null, 2),
                    g("span", null, X(P.groupName), 1)
                  ])) : (_(), N("span", gb, X(P.updated), 1)),
                  g("span", yb, X(P.steps) + " step" + X(P.steps === 1 ? "" : "s"), 1)
                ]),
                L(gf, {
                  preview: P.preview,
                  width: 420,
                  height: 132,
                  "top-pad": 32,
                  lazy: "",
                  "run-tone": P.lastRun.present ? P.lastRun.tone : ""
                }, null, 8, ["preview", "run-tone"])
              ]),
              g("div", wb, [
                g("div", bb, [
                  g("span", {
                    class: "wf-card-title",
                    title: P.title
                  }, X(P.title), 9, kb),
                  L(f(mt), {
                    class: "wf-status-tag",
                    severity: n(P.status.tone)
                  }, {
                    default: ie(() => [
                      P.status.hasDraft && P.status.published ? (_(), le(f(ae), {
                        key: 0,
                        icon: "tabler:pencil",
                        class: "wf-pill-ico",
                        "aria-hidden": "true"
                      })) : Z("", !0),
                      he(" " + X(P.status.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["severity"])
                ]),
                P.deleting_at ? (_(), le(mf, {
                  key: 0,
                  state: P,
                  inline: ""
                }, null, 8, ["state"])) : P.description ? (_(), N("p", {
                  key: 1,
                  class: "wf-card-desc",
                  title: P.description
                }, X(P.description), 9, _b)) : P.subline ? (_(), N("p", $b, X(P.subline), 1)) : Z("", !0),
                g("div", {
                  class: "wf-labels-cell wf-card-tags",
                  onClick: A[1] || (A[1] = Te(() => {
                  }, ["stop"]))
                }, [
                  (_(!0), N(ue, null, Ie(P.labels, (G, re) => (_(), N("span", {
                    key: G,
                    class: xe(["wf-label-chip", re >= 2 && "wf-label-chip--overflow"])
                  }, [
                    g("span", {
                      class: "wf-label-chip-text",
                      title: G
                    }, X(G), 9, Eb)
                  ], 2))), 128)),
                  P.labels.length > 2 ? (_(), N("button", {
                    key: 0,
                    type: "button",
                    class: "wf-label-more",
                    title: P.labels.slice(2).join(", "),
                    disabled: !!P.deleting_at || l.value === P.id,
                    onClick: Te((G) => S(P.id, G), ["stop"])
                  }, "+" + X(P.labels.length - 2), 9, xb)) : (_(), N("button", {
                    key: 1,
                    type: "button",
                    class: xe(["wf-label-add-inline", { "wf-label-add-inline--empty": !P.labels.length }]),
                    disabled: !!P.deleting_at || l.value === P.id,
                    onClick: Te((G) => S(P.id, G), ["stop"])
                  }, [
                    L(f(ae), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    }),
                    P.labels.length ? Z("", !0) : (_(), N("span", Sb, "Label"))
                  ], 10, Cb))
                ])
              ]),
              g("div", {
                class: "wf-card-foot",
                onClick: A[2] || (A[2] = Te(() => {
                }, ["stop"]))
              }, [
                g("span", {
                  class: xe(["wf-card-run", `wf-card-run--${P.lastRun.present ? P.lastRun.tone : "none"}`]),
                  title: P.lastRun.title
                }, [
                  L(f(ae), {
                    icon: P.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  g("span", null, X(P.lastRun.label), 1),
                  P.runs > 0 ? (_(), N("span", Ib, "· " + X(P.runs) + " run" + X(P.runs === 1 ? "" : "s"), 1)) : Z("", !0)
                ], 10, Nb),
                L(f(ve), {
                  class: "wf-row-menu-btn",
                  disabled: !!P.deleting_at,
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Actions for ${P.title}`,
                  onClick: Te((G) => R(P.id, G), ["stop"])
                }, {
                  default: ie(() => [
                    L(f(ae), {
                      icon: "tabler:dots-vertical",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])
            ], 42, hb))), 128))
          ]))
        ]))), 128))
      ]),
      L(Dn, {
        open: u.value,
        "onUpdate:open": A[8] || (A[8] = (O) => u.value = O),
        anchor: a.value,
        align: "left",
        width: 310
      }, {
        default: ie(() => [
          E.value ? (_(), N("div", {
            key: 0,
            class: "wf-popover",
            role: "dialog",
            "aria-label": `Labels for ${E.value.title}`,
            onClick: A[7] || (A[7] = Te(() => {
            }, ["stop"]))
          }, [
            g("div", Tb, [
              g("span", Ab, X(E.value.title), 1),
              g("button", {
                type: "button",
                class: "wf-pop-close",
                "aria-label": "Close labels",
                onClick: A[3] || (A[3] = (O) => u.value = !1)
              }, "×")
            ]),
            g("div", Ob, "Assigned (" + X(E.value.labels.length) + ")", 1),
            g("div", Rb, [
              (_(!0), N(ue, null, Ie(E.value.labels, (O) => (_(), N("span", {
                key: O,
                class: "wf-pop-chip is-selected"
              }, [
                g("span", null, X(O), 1),
                g("button", {
                  type: "button",
                  class: "wf-pop-chip-rm",
                  onClick: (P) => D(E.value, O)
                }, "×", 8, Db)
              ]))), 128)),
              E.value.labels.length ? Z("", !0) : (_(), N("span", Pb, "No labels assigned"))
            ]),
            A[16] || (A[16] = g("div", { class: "wf-pop-sec" }, "Add label", -1)),
            L(f(ot), {
              ref_key: "labelInputRef",
              ref: c,
              modelValue: s.value,
              "onUpdate:modelValue": A[4] || (A[4] = (O) => s.value = O),
              class: "wf-pop-input",
              type: "text",
              placeholder: "Type label and press Enter…",
              onKeydown: [
                A[5] || (A[5] = Xe(Te((O) => T(E.value), ["stop", "prevent"]), ["enter"])),
                A[6] || (A[6] = Xe(Te((O) => u.value = !1, ["stop"]), ["escape"]))
              ]
            }, null, 8, ["modelValue"]),
            b.value.length ? (_(), N("div", Lb, [
              (_(!0), N(ue, null, Ie(b.value, (O) => (_(), N("button", {
                key: O,
                type: "button",
                class: "wf-pop-chip",
                onClick: (P) => T(E.value, O)
              }, "+ " + X(O), 9, Vb))), 128))
            ])) : Z("", !0)
          ], 8, Mb)) : Z("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      L(Dn, {
        open: v.value,
        "onUpdate:open": A[14] || (A[14] = (O) => v.value = O),
        anchor: h.value,
        align: "right",
        width: 216
      }, {
        default: ie(() => [
          w.value ? (_(), N("div", {
            key: 0,
            class: "wf-row-menu",
            role: "menu",
            "aria-label": "Workflow actions",
            onClick: A[13] || (A[13] = Te(() => {
            }, ["stop"]))
          }, [
            e.folders.length ? (_(), N(ue, { key: 0 }, [
              A[19] || (A[19] = g("div", { class: "wf-row-menu-sec" }, "Move to folder", -1)),
              (_(!0), N(ue, null, Ie(e.folders, (O) => (_(), N("button", {
                key: O.id,
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: (P) => {
                  o("move-to-folder", w.value.id, O.id), v.value = !1;
                }
              }, [
                g("span", {
                  class: xe(["wf-folder-dot", `wf-dot--${O.color}`]),
                  "aria-hidden": "true"
                }, null, 2),
                g("span", zb, X(O.name), 1),
                w.value.groupId === O.id ? (_(), le(f(ae), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                })) : Z("", !0)
              ], 8, Bb))), 128)),
              g("button", {
                type: "button",
                class: "wf-row-menu-item",
                role: "menuitem",
                onClick: A[9] || (A[9] = (O) => {
                  o("move-to-folder", w.value.id, null), v.value = !1;
                })
              }, [
                A[17] || (A[17] = g("span", {
                  class: "wf-folder-dot wf-dot--slate",
                  "aria-hidden": "true"
                }, null, -1)),
                A[18] || (A[18] = g("span", { class: "wf-menu-grow" }, "Uncategorized", -1)),
                w.value.groupId ? Z("", !0) : (_(), le(f(ae), {
                  key: 0,
                  icon: "tabler:check",
                  class: "wf-menu-check",
                  "aria-hidden": "true"
                }))
              ]),
              A[20] || (A[20] = g("div", {
                class: "wf-row-menu-sep",
                role: "separator"
              }, null, -1))
            ], 64)) : Z("", !0),
            g("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              onClick: A[10] || (A[10] = (O) => {
                o("share", w.value, h.value), v.value = !1;
              })
            }, [
              L(f(ae), {
                icon: "tabler:share",
                "aria-hidden": "true"
              }),
              A[21] || (A[21] = g("span", null, "Share", -1))
            ]),
            A[23] || (A[23] = g("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            g("button", {
              type: "button",
              class: "wf-row-menu-item",
              role: "menuitem",
              disabled: !w.value.status.published || p.value === w.value.id,
              onClick: A[11] || (A[11] = (O) => B(w.value))
            }, [
              L(f(ae), {
                icon: "tabler:download",
                "aria-hidden": "true"
              }),
              g("span", null, X(p.value === w.value.id ? "Exporting…" : "Export"), 1)
            ], 8, Fb),
            A[24] || (A[24] = g("div", {
              class: "wf-row-menu-sep",
              role: "separator"
            }, null, -1)),
            g("button", {
              type: "button",
              class: "wf-row-menu-item wf-row-menu-item--danger",
              role: "menuitem",
              onClick: A[12] || (A[12] = (O) => {
                o("ask-delete", w.value, h.value), v.value = !1;
              })
            }, [
              L(f(ae), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              A[22] || (A[22] = g("span", null, "Delete", -1))
            ])
          ])) : Z("", !0)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Ub = { class: "kx-modal-head-icon" }, qb = { class: "kx-modal-body" }, Wb = { class: "kx-field" }, Gb = { class: "kx-field" }, Yb = /* @__PURE__ */ be({
  __name: "ImportModal",
  props: {
    open: { type: Boolean }
  },
  emits: ["close", "open"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(""), i = K(!1), a = K(""), s = K(null), l = { severity: "secondary", outlined: !0 }, c = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    Ce(() => n.open, (p) => {
      p && (o.value = "", a.value = "", s.value?.clear());
    });
    function u(p) {
      p || r("close");
    }
    async function d(p) {
      const v = Array.isArray(p.files) ? p.files[0] : void 0;
      if (v) {
        a.value = "";
        try {
          o.value = await v.text();
        } catch {
          a.value = "Couldn’t read that file.";
        } finally {
          s.value?.clear();
        }
      }
    }
    async function h() {
      if (i.value) return;
      const p = o.value.trim();
      if (!p) {
        a.value = "Paste a Workflow export, or choose a file.";
        return;
      }
      let v;
      try {
        v = JSON.parse(p);
      } catch {
        a.value = "That isn’t valid JSON — paste a Workflow export.";
        return;
      }
      i.value = !0, a.value = "";
      try {
        const { flowId: y } = await iy(v);
        r("open", y);
      } catch (y) {
        a.value = Ue(y, "Couldn’t import this Workflow.");
      } finally {
        i.value = !1;
      }
    }
    return (p, v) => (_(), le(f(Wt), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: ie(() => [
        g("span", Ub, [
          L(f(ae), {
            icon: "tabler:file-import",
            "aria-hidden": "true"
          })
        ]),
        v[2] || (v[2] = g("div", {
          class: "kx-modal-head-text",
          style: { flex: "1" }
        }, [
          g("div", { class: "kx-modal-head-title" }, "Import a Workflow"),
          g("div", { class: "kx-modal-head-sub" }, "Paste an exported Workflow or choose a file. We’ll create a draft copy.")
        ], -1))
      ]),
      footer: ie(() => [
        L(f(ve), {
          severity: "secondary",
          text: "",
          onClick: v[1] || (v[1] = (y) => r("close"))
        }, {
          default: ie(() => [...v[4] || (v[4] = [
            he("Cancel", -1)
          ])]),
          _: 1
        }),
        L(f(ve), {
          disabled: i.value,
          loading: i.value,
          onClick: h
        }, {
          default: ie(() => [
            i.value ? Z("", !0) : (_(), le(f(ae), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            v[5] || (v[5] = g("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: ie(() => [
        g("div", qb, [
          g("div", Wb, [
            L(f(zg), {
              ref_key: "importUploadRef",
              ref: s,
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
              chooseicon: ie(() => [
                L(f(ae), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          g("div", Gb, [
            v[3] || (v[3] = g("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            L(f(ol), {
              modelValue: o.value,
              "onUpdate:modelValue": v[0] || (v[0] = (y) => o.value = y),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          a.value ? (_(), le(f(We), {
            key: 0,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              he(X(a.value), 1)
            ]),
            _: 1
          })) : Z("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Zi = "kickside-share";
function jb(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function yf(e, t, n, r) {
  if (e.innerHTML = "", !customElements.get(Zi))
    try {
      await mi(Zi, { timeoutMs: 8e3 });
    } catch {
    }
  const o = document.createElement(Zi);
  o.setAttribute("config", JSON.stringify(jb(t, n))), o.style.display = "block";
  let i = null, a = !1, s = !1;
  const l = () => {
    s || (s = !0, i?.disconnect(), r());
  }, c = () => {
    !!o.shadowRoot?.querySelector('[role="dialog"]') ? a = !0 : a && l();
  };
  return o.addEventListener("close", l), e.appendChild(o), queueMicrotask(() => {
    o.shadowRoot && (i = new MutationObserver(c), i.observe(o.shadowRoot, { childList: !0, subtree: !0 }), c());
  }), o;
}
const Xb = {
  key: 0,
  class: "wf-active-filters",
  role: "region",
  "aria-label": "Active filters"
}, Kb = {
  key: 0,
  class: "wf-af-pill"
}, Zb = ["aria-label", "onClick"], Jb = { class: "kx-modal-head-icon" }, Qb = {
  class: "kx-modal-head-text",
  style: { flex: "1" }
}, e1 = { class: "kx-modal-head-title" }, t1 = { class: "kx-modal-body" }, n1 = { class: "kx-field" }, o1 = { class: "kx-field" }, r1 = {
  class: "wf-color-picker",
  role: "radiogroup",
  "aria-label": "Folder color"
}, i1 = ["aria-label", "aria-checked", "onClick"], a1 = { class: "kx-modal-head-icon" }, s1 = { class: "kx-modal-body" }, l1 = { class: "kx-field" }, u1 = { class: "kx-field" }, c1 = {
  key: 0,
  class: "wf-create-place"
}, d1 = { class: "kx-modal-head-icon wf-del-icon" }, f1 = { class: "kx-modal-body" }, h1 = { class: "wf-del-note" }, p1 = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, v1 = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, m1 = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, g1 = { class: "kx-empty-sub" }, y1 = {
  key: 3,
  class: "kx-empty"
}, w1 = { class: "kx-empty-ico" }, b1 = {
  key: 4,
  class: "kx-empty"
}, k1 = { class: "kx-empty-ico" }, _1 = { class: "kx-empty-sub" }, pu = "kickside.workflows.collapsedGroups", $1 = /* @__PURE__ */ be({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, r = Bd(), o = j(() => {
      const fe = r.value || {};
      return (typeof fe.parentId == "string" ? fe.parentId : "").trim();
    });
    function i() {
      try {
        const fe = localStorage.getItem(pu);
        if (!fe) return /* @__PURE__ */ new Set();
        const te = JSON.parse(fe);
        return Array.isArray(te) ? new Set(te.map(String)) : /* @__PURE__ */ new Set();
      } catch {
        return /* @__PURE__ */ new Set();
      }
    }
    function a(fe) {
      try {
        localStorage.setItem(pu, JSON.stringify([...fe]));
      } catch {
      }
    }
    const s = K([]), l = K([]), c = K(!0), u = K(""), d = K(!1), h = j(() => c.value && s.value.length === 0), p = K(""), v = K(""), y = K(""), m = K([]), k = K(null), E = K("folder"), w = K("list"), b = K(i()), C = K(""), S = K(""), V = K(!1), T = K(!1), D = K(!1), R = K(!1), B = K(null), M = K(""), q = K("coral"), $ = K(!1), I = ["coral", "blue", "emerald", "amber", "violet", "slate"], x = K(null), A = K(null), O = K(null), P = K(null), G = K(null);
    let re = 0;
    function ce(fe = null) {
      re += 1;
      const te = O.value?.getRootNode();
      P.value = te?.activeElement instanceof HTMLElement ? te.activeElement : null, G.value = fe;
    }
    async function J() {
      const fe = re, te = P.value, de = G.value;
      await Fe();
      const Je = O.value?.getRootNode();
      await df({
        root: Je ?? null,
        target: te,
        fallback: de,
        isCurrent: () => fe === re
      }) && (re += 1, P.value = null, G.value = null);
    }
    const ne = new by({
      createWorkflow: (fe, te) => fg(fe, te),
      applyScaffold: (fe) => Xd(fe, xy()).then(() => {
      }),
      setLabels: (fe, te) => il(fe, te).then(() => {
      }),
      deleteWorkflow: (fe) => nu(fe)
    }), ee = j(() => py(s.value)), Y = j(() => yy(ee.value)), W = j(() => {
      const fe = /* @__PURE__ */ new Map();
      for (const te of ee.value)
        for (const de of te.labels) {
          const Je = de.toLowerCase(), ft = fe.get(Je);
          ft ? ft.count += 1 : fe.set(Je, { label: de, count: 1 });
        }
      return [...fe.values()].sort((te, de) => de.count - te.count || te.label.localeCompare(de.label, void 0, { sensitivity: "base" }));
    }), U = j(() => {
      const fe = y.value.trim().toLowerCase();
      return ee.value.filter((te) => {
        if (k.value && te.status.filterKey !== k.value) return !1;
        if (m.value.length > 0) {
          const de = new Set(te.labels.map((Je) => Je.toLowerCase()));
          for (const Je of m.value)
            if (!de.has(Je.toLowerCase())) return !1;
        }
        return !(fe && !`${te.title} ${te.description} ${te.groupName} ${te.labels.join(" ")} ${te.id}`.toLowerCase().includes(fe));
      });
    }), se = j(() => !!k.value || m.value.length > 0);
    function ge(fe) {
      if (!fe.length) return "Empty — drop workflows here";
      const te = fe.filter((Je) => Je.status.published).length, de = fe.length - te;
      return [te > 0 ? `${te} published` : "", de > 0 ? `${de} draft` : ""].filter(Boolean).join(" · ");
    }
    const Me = j(() => {
      if (E.value === "flat")
        return [{
          key: "__flat__",
          folderId: void 0,
          header: "",
          color: "slate",
          empty: !1,
          editable: !1,
          rows: U.value
        }];
      if (E.value === "folder") {
        const fe = !y.value.trim() && !se.value;
        return vy(U.value, l.value, fe);
      }
      return E.value === "status" ? my(U.value) : wy(U.value).map((fe) => ({
        key: `label:${fe.key}`,
        folderId: void 0,
        header: fe.header,
        color: fe.key === fs ? "slate" : "coral",
        empty: fe.key === fs,
        editable: !1,
        rows: fe.rows
      }));
    }), ye = j(() => !(E.value === "flat" || E.value === "folder" && l.value.length === 0)), ke = j(() => {
      if (!ye.value)
        return U.value.map((te) => ({ kind: "row", key: te.id, row: te }));
      const fe = [];
      for (const te of Me.value) {
        const de = b.value.has(te.key);
        if (fe.push({
          kind: "header",
          key: te.key,
          header: te.header,
          empty: te.empty,
          count: te.rows.length,
          color: te.color,
          folderId: te.folderId,
          editable: te.editable,
          summary: ge(te.rows),
          collapsed: de
        }), !de)
          for (const Je of te.rows)
            fe.push({ kind: "row", key: `${te.key}:${Je.id}`, row: Je });
      }
      return fe;
    }), H = j(() => s.value.length);
    function z(fe) {
      const te = new Set(b.value);
      te.has(fe) ? te.delete(fe) : te.add(fe), b.value = te, a(te);
    }
    function F(fe, te) {
      s.value = s.value.map((de) => de.id === fe ? { ...de, labels: te } : de);
    }
    async function Q(fe, te) {
      p.value = "";
      const de = te ? l.value.find((ft) => ft.id === te) ?? null : null, Je = s.value;
      s.value = s.value.map(
        (ft) => ft.id === fe ? {
          ...ft,
          group_id: te,
          group_name: de?.name ?? void 0,
          group_color: de?.color ?? void 0
        } : ft
      );
      try {
        await sg(fe, te);
      } catch (ft) {
        s.value = Je, p.value = Ue(ft, "Couldn’t move this Workflow.");
      }
    }
    function oe() {
      ce(), B.value = null, M.value = "", q.value = "coral", p.value = "", R.value = !0;
    }
    function pe(fe) {
      const te = l.value.find((de) => de.id === fe);
      te && (ce(), B.value = te.id, M.value = te.name, q.value = te.color, p.value = "", R.value = !0);
    }
    function me() {
      R.value = !1, J();
    }
    async function Ee() {
      const fe = M.value.trim();
      if (!(!fe || $.value)) {
        $.value = !0, p.value = "";
        try {
          if (B.value) {
            const te = await lg(B.value, { name: fe, color: q.value });
            l.value = l.value.map((de) => de.id === te.id ? { ...de, ...te } : de), s.value = s.value.map(
              (de) => de.group_id === te.id ? { ...de, group_name: te.name, group_color: te.color } : de
            );
          } else {
            const te = await ug(fe, q.value);
            l.value = [...l.value, te], E.value = "folder";
          }
          R.value = !1;
        } catch (te) {
          p.value = Ue(te, "Couldn’t save folder.");
        } finally {
          $.value = !1;
        }
      }
    }
    async function $e(fe) {
      p.value = "";
      try {
        await cg(fe), l.value = l.value.filter((te) => te.id !== fe), s.value = s.value.map(
          (te) => te.group_id === fe ? { ...te, group_id: null, group_name: void 0, group_color: void 0 } : te
        );
      } catch (te) {
        p.value = Ue(te, "Couldn’t delete folder.");
      }
    }
    function Se() {
      k.value = null, m.value = [];
    }
    function Ae(fe) {
      m.value = m.value.filter((te) => te.toLowerCase() !== fe.toLowerCase());
    }
    const De = oy();
    async function et() {
      const fe = De();
      c.value = !0, u.value = "";
      try {
        const te = await jd({ includeInterfaces: !1, includePreviews: !0, limit: 100 });
        if (!fe()) return;
        s.value = te, d.value = !0;
        const de = await dg().catch(() => null);
        fe() && de && (l.value = de.groups);
      } catch (te) {
        fe() && (u.value = Ue(te, "Couldn’t load your Workflows."));
      } finally {
        fe() && (c.value = !1);
      }
    }
    const at = j(() => !!C.value.trim() && !V.value);
    function eo() {
      ce(), C.value = "", S.value = "", p.value = "", T.value = !0;
    }
    function Sn() {
      T.value = !1, J(), ne.pendingDraftId && ne.abandon().then(et);
    }
    async function cn() {
      if (!T.value || V.value) return;
      const fe = C.value.trim();
      if (!fe) {
        p.value = "Name your Workflow first.";
        return;
      }
      V.value = !0, p.value = "";
      try {
        const te = await ne.create(fe, S.value, o.value || void 0);
        T.value = !1, n("open", te, fe);
      } catch (te) {
        p.value = Ue(te, "Couldn’t create the Workflow.");
      } finally {
        V.value = !1;
      }
    }
    const Vt = K(null), Zt = K(!1), Jt = K(!1), to = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function Di() {
      ce(), D.value = !0;
    }
    function Pi() {
      D.value = !1, J();
    }
    function jo(fe) {
      const te = Array.from(O.value?.querySelectorAll("button[aria-label]") ?? []).find((de) => de.getAttribute("aria-label") === `Actions for ${fe.title}`) ?? null;
      ce(te), Jt.value = !1, Vt.value = fe;
    }
    function Xo() {
      Jt.value = !1, Vt.value = null, J();
    }
    async function Li() {
      Jt.value && (Jt.value = !1, await Fe(), O.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), re += 1, P.value = null, G.value = null);
    }
    async function Vi() {
      const fe = Vt.value;
      if (!(!fe || Zt.value)) {
        Zt.value = !0, p.value = "";
        try {
          await nu(fe.id), zi(fe.id), await et(), Jt.value = !0, Vt.value = null;
        } catch (te) {
          p.value = Ue(te, "Couldn’t delete this Workflow.");
        } finally {
          Zt.value = !1;
        }
      }
    }
    async function Ko(fe) {
      const te = Array.from(O.value?.querySelectorAll("button[aria-label]") ?? []).find((de) => de.getAttribute("aria-label") === `Actions for ${fe.title}`) ?? null;
      ce(te), x.value = fe, await Fe(), A.value && await yf(A.value, fe.id, fe.title, Bi);
    }
    function Bi() {
      x.value = null, J();
    }
    function Zo(fe) {
      const te = s.value.find((de) => de.id === fe);
      n("open", fe, te?.title);
    }
    zd(et);
    const { acceptDeletion: zi } = ny(s, (fe) => fe.id, void 0, et);
    return (fe, te) => (_(), N("div", {
      ref_key: "rootEl",
      ref: O,
      class: "wf-list kx"
    }, [
      L(Uy, {
        "total-count": d.value ? H.value : null,
        "filtered-count": d.value ? U.value.length : null,
        "label-counts": W.value,
        "label-vocab": Y.value,
        q: y.value,
        "onUpdate:q": te[0] || (te[0] = (de) => y.value = de),
        "selected-labels": m.value,
        "onUpdate:selectedLabels": te[1] || (te[1] = (de) => m.value = de),
        "status-filter": k.value,
        "onUpdate:statusFilter": te[2] || (te[2] = (de) => k.value = de),
        "group-by": E.value,
        "onUpdate:groupBy": te[3] || (te[3] = (de) => E.value = de),
        "view-mode": w.value,
        "onUpdate:viewMode": te[4] || (te[4] = (de) => w.value = de),
        onCreateFolder: oe,
        onImport: Di,
        onCreate: eo
      }, null, 8, ["total-count", "filtered-count", "label-counts", "label-vocab", "q", "selected-labels", "status-filter", "group-by", "view-mode"]),
      se.value ? (_(), N("div", Xb, [
        te[19] || (te[19] = g("span", { class: "wf-af-label" }, "Active filters:", -1)),
        k.value ? (_(), N("span", Kb, [
          g("span", null, "Status: " + X(k.value === "published" ? "Published" : k.value === "edits" ? "Draft edits" : "Draft"), 1),
          g("button", {
            type: "button",
            "aria-label": "Clear status filter",
            onClick: te[5] || (te[5] = (de) => k.value = null)
          }, "×")
        ])) : Z("", !0),
        (_(!0), N(ue, null, Ie(m.value, (de) => (_(), N("span", {
          key: de,
          class: "wf-af-pill"
        }, [
          g("span", null, "Label: " + X(de), 1),
          g("button", {
            type: "button",
            "aria-label": `Remove label filter ${de}`,
            onClick: (Je) => Ae(de)
          }, "×", 8, Zb)
        ]))), 128)),
        g("button", {
          type: "button",
          class: "wf-af-clear",
          onClick: Se
        }, "Clear all")
      ])) : Z("", !0),
      p.value ? (_(), le(f(We), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: te[6] || (te[6] = (de) => p.value = "")
      }, {
        default: ie(() => [
          he(X(p.value), 1)
        ]),
        _: 1
      })) : Z("", !0),
      v.value ? (_(), le(f(We), {
        key: 2,
        class: "wf-banner",
        severity: "error",
        onClose: te[7] || (te[7] = (de) => v.value = "")
      }, {
        default: ie(() => [
          he(X(v.value), 1)
        ]),
        _: 1
      })) : Z("", !0),
      L(f(Wt), {
        visible: R.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: to,
        "aria-label": B.value ? "Rename Folder" : "New Folder",
        "onUpdate:visible": te[9] || (te[9] = (de) => {
          de || me();
        })
      }, {
        header: ie(() => [
          g("span", Jb, [
            L(f(ae), {
              icon: "tabler:folder-plus",
              "aria-hidden": "true"
            })
          ]),
          g("div", Qb, [
            g("div", e1, X(B.value ? "Rename folder" : "New workflow folder"), 1),
            te[20] || (te[20] = g("div", { class: "kx-modal-head-sub" }, "Group related workflows together. Deleting a folder keeps its workflows.", -1))
          ])
        ]),
        footer: ie(() => [
          L(f(ve), {
            severity: "secondary",
            text: "",
            onClick: me
          }, {
            default: ie(() => [...te[23] || (te[23] = [
              he("Cancel", -1)
            ])]),
            _: 1
          }),
          L(f(ve), {
            disabled: !M.value.trim() || $.value,
            loading: $.value,
            onClick: Ee
          }, {
            default: ie(() => [
              g("span", null, X(B.value ? "Save changes" : "Create folder"), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ie(() => [
          g("div", t1, [
            g("div", n1, [
              te[21] || (te[21] = g("label", { class: "kx-field-lbl" }, "Folder name", -1)),
              L(f(ot), {
                modelValue: M.value,
                "onUpdate:modelValue": te[8] || (te[8] = (de) => M.value = de),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. Revenue & Deal Desk",
                "aria-label": "Folder name",
                autofocus: "",
                onKeydown: Xe(Ee, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            g("div", o1, [
              te[22] || (te[22] = g("label", { class: "kx-field-lbl" }, "Color marker", -1)),
              g("div", r1, [
                (_(), N(ue, null, Ie(I, (de) => g("button", {
                  key: de,
                  type: "button",
                  class: xe(["wf-color-opt", [`wf-dot--${de}`, q.value === de && "is-selected"]]),
                  "aria-label": de,
                  "aria-checked": q.value === de,
                  role: "radio",
                  onClick: (Je) => q.value = de
                }, null, 10, i1)), 64))
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"]),
      L(f(Wt), {
        visible: T.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: to,
        "aria-label": "New Workflow",
        "onUpdate:visible": te[12] || (te[12] = (de) => {
          de || Sn();
        })
      }, {
        header: ie(() => [
          g("span", a1, [
            L(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          te[24] || (te[24] = g("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            g("div", { class: "kx-modal-head-title" }, "New Workflow"),
            g("div", { class: "kx-modal-head-sub" }, "Start with inputs and a result. Add an Error exit only when you need one.")
          ], -1))
        ]),
        footer: ie(() => [
          L(f(ve), {
            severity: "secondary",
            text: "",
            onClick: Sn
          }, {
            default: ie(() => [...te[28] || (te[28] = [
              he("Cancel", -1)
            ])]),
            _: 1
          }),
          L(f(ve), {
            disabled: !at.value,
            loading: V.value,
            onClick: cn
          }, {
            default: ie(() => [
              V.value ? Z("", !0) : (_(), le(f(ae), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              te[29] || (te[29] = g("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ie(() => [
          g("div", s1, [
            g("div", l1, [
              te[25] || (te[25] = g("label", { class: "kx-field-lbl" }, "Name", -1)),
              L(f(ot), {
                modelValue: C.value,
                "onUpdate:modelValue": te[10] || (te[10] = (de) => C.value = de),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: Xe(cn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            g("div", u1, [
              te[26] || (te[26] = g("label", { class: "kx-field-lbl" }, [
                he("Label "),
                g("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              L(f(ot), {
                modelValue: S.value,
                "onUpdate:modelValue": te[11] || (te[11] = (de) => S.value = de),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: Xe(cn, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (_(), N("p", c1, [
              L(f(ae), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              te[27] || (te[27] = g("span", null, "Placed in the selected folder.", -1))
            ])) : Z("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      L(Yb, {
        open: D.value,
        onClose: Pi,
        onOpen: te[13] || (te[13] = (de) => n("open", de))
      }, null, 8, ["open"]),
      L(f(Wt), {
        visible: !!Vt.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: to,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": te[14] || (te[14] = (de) => {
          de || Xo();
        }),
        onAfterHide: Li
      }, {
        header: ie(() => [
          g("span", d1, [
            L(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          te[30] || (te[30] = g("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            g("div", { class: "kx-modal-head-title" }, "Delete Workflow"),
            g("div", { class: "kx-modal-head-sub" }, "This removes the Workflow and its history. It can’t be undone.")
          ], -1))
        ]),
        footer: ie(() => [
          L(f(ve), {
            severity: "secondary",
            text: "",
            onClick: Xo
          }, {
            default: ie(() => [...te[33] || (te[33] = [
              he("Cancel", -1)
            ])]),
            _: 1
          }),
          L(f(ve), {
            severity: "danger",
            disabled: Zt.value,
            loading: Zt.value,
            onClick: Vi
          }, {
            default: ie(() => [
              Zt.value ? Z("", !0) : (_(), le(f(ae), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              te[34] || (te[34] = g("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ie(() => [
          g("div", f1, [
            g("p", h1, [
              te[31] || (te[31] = he("Delete ", -1)),
              g("strong", null, X(Vt.value?.title), 1),
              te[32] || (te[32] = he("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      g("main", {
        class: xe(["kx-body", { "kx-body--state": !h.value && !U.value.length }])
      }, [
        u.value && s.value.length ? (_(), le(f(We), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ie(() => [
            he(X(u.value) + " ", 1),
            L(f(ve), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: et
            })
          ]),
          _: 1
        })) : Z("", !0),
        h.value ? (_(), N("div", p1, [
          g("div", v1, [
            (_(), N(ue, null, Ie(3, (de) => g("div", {
              key: de,
              class: "wf-list-skeleton-row"
            }, [
              L(f(tu), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              L(f(tu), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : u.value && !s.value.length ? (_(), N("div", m1, [
          te[35] || (te[35] = g("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          g("p", g1, X(u.value), 1),
          L(f(ve), {
            label: "Retry",
            onClick: et
          })
        ])) : !U.value.length && !y.value.trim() && !se.value ? (_(), N("div", y1, [
          g("div", w1, [
            L(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          te[36] || (te[36] = g("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          te[37] || (te[37] = g("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : U.value.length ? w.value === "cards" ? (_(), le(Hb, {
          key: 5,
          sections: Me.value,
          "collapsed-keys": b.value,
          folders: l.value,
          "all-labels": Y.value,
          draggable: E.value === "folder" && l.value.length > 0,
          "show-headers": ye.value,
          onOpen: Zo,
          onLabelsSaved: F,
          onLabelError: te[15] || (te[15] = (de) => v.value = de),
          onExportError: te[16] || (te[16] = (de) => p.value = de),
          onShare: Ko,
          onAskDelete: jo,
          onToggleGroup: z,
          onMoveToFolder: Q,
          onRenameFolder: pe,
          onDeleteFolder: $e
        }, null, 8, ["sections", "collapsed-keys", "folders", "all-labels", "draggable", "show-headers"])) : (_(), le(rb, {
          key: 6,
          items: ke.value,
          folders: l.value,
          "all-labels": Y.value,
          "show-folder-col": E.value !== "folder" && l.value.length > 0,
          draggable: E.value === "folder" && l.value.length > 0,
          onOpen: Zo,
          onLabelsSaved: F,
          onLabelError: te[17] || (te[17] = (de) => v.value = de),
          onExportError: te[18] || (te[18] = (de) => p.value = de),
          onShare: Ko,
          onAskDelete: jo,
          onToggleGroup: z,
          onMoveToFolder: Q,
          onRenameFolder: pe,
          onDeleteFolder: $e
        }, null, 8, ["items", "folders", "all-labels", "show-folder-col", "draggable"])) : (_(), N("div", b1, [
          g("div", k1, [
            L(f(ae), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          te[38] || (te[38] = g("p", { class: "kx-empty-title" }, "No matching Workflows", -1)),
          g("p", _1, X(se.value ? "Try clearing one of your active status or label filters." : `Nothing matches "${y.value}".`), 1),
          se.value ? (_(), le(f(ve), {
            key: 0,
            severity: "secondary",
            outlined: "",
            label: "Clear filters",
            onClick: Se
          })) : Z("", !0)
        ]))
      ], 2),
      x.value ? (_(), N("div", {
        key: 3,
        ref_key: "shareHost",
        ref: A
      }, null, 512)) : Z("", !0)
    ], 512));
  }
});
function $o(e) {
  return Fd() ? (_r(e), !0) : !1;
}
function Ft(e) {
  return typeof e == "function" ? e() : f(e);
}
const E1 = typeof window < "u" && typeof document < "u", x1 = (e) => typeof e < "u", C1 = Object.prototype.toString, S1 = (e) => C1.call(e) === "[object Object]", N1 = () => {
};
function I1(e, t) {
  function n(...r) {
    return new Promise((o, i) => {
      Promise.resolve(e(() => t.apply(this, r), { fn: t, thisArg: this, args: r })).then(o).catch(i);
    });
  }
  return n;
}
const wf = (e) => e();
function M1(e = wf) {
  const t = K(!0);
  function n() {
    t.value = !1;
  }
  function r() {
    t.value = !0;
  }
  const o = (...i) => {
    t.value && e(...i);
  };
  return { isActive: eg(t), pause: n, resume: r, eventFilter: o };
}
function vu(e, t = !1, n = "Timeout") {
  return new Promise((r, o) => {
    setTimeout(t ? () => o(n) : r, e);
  });
}
function T1(e, t, n = {}) {
  const {
    eventFilter: r = wf,
    ...o
  } = n;
  return Ce(
    e,
    I1(
      r,
      t
    ),
    o
  );
}
function Tn(e, t, n = {}) {
  const {
    eventFilter: r,
    ...o
  } = n, { eventFilter: i, pause: a, resume: s, isActive: l } = M1(r);
  return { stop: T1(
    e,
    t,
    {
      ...o,
      eventFilter: i
    }
  ), pause: a, resume: s, isActive: l };
}
function A1(e, t = {}) {
  if (!Ks(e))
    return Jm(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const r in e.value)
    n[r] = Qm(() => ({
      get() {
        return e.value[r];
      },
      set(o) {
        var i;
        if ((i = Ft(t.replaceRef)) != null ? i : !0)
          if (Array.isArray(e.value)) {
            const s = [...e.value];
            s[r] = o, e.value = s;
          } else {
            const s = { ...e.value, [r]: o };
            Object.setPrototypeOf(s, Object.getPrototypeOf(e.value)), e.value = s;
          }
        else
          e.value[r] = o;
      }
    }));
  return n;
}
function hs(e, t = !1) {
  function n(d, { flush: h = "sync", deep: p = !1, timeout: v, throwOnTimeout: y } = {}) {
    let m = null;
    const E = [new Promise((w) => {
      m = Ce(
        e,
        (b) => {
          d(b) !== t && (m?.(), w(b));
        },
        {
          flush: h,
          deep: p,
          immediate: !0
        }
      );
    })];
    return v != null && E.push(
      vu(v, y).then(() => Ft(e)).finally(() => m?.())
    ), Promise.race(E);
  }
  function r(d, h) {
    if (!Ks(d))
      return n((b) => b === d, h);
    const { flush: p = "sync", deep: v = !1, timeout: y, throwOnTimeout: m } = h ?? {};
    let k = null;
    const w = [new Promise((b) => {
      k = Ce(
        [e, d],
        ([C, S]) => {
          t !== (C === S) && (k?.(), b(C));
        },
        {
          flush: p,
          deep: v,
          immediate: !0
        }
      );
    })];
    return y != null && w.push(
      vu(y, m).then(() => Ft(e)).finally(() => (k?.(), Ft(e)))
    ), Promise.race(w);
  }
  function o(d) {
    return n((h) => !!h, d);
  }
  function i(d) {
    return r(null, d);
  }
  function a(d) {
    return r(void 0, d);
  }
  function s(d) {
    return n(Number.isNaN, d);
  }
  function l(d, h) {
    return n((p) => {
      const v = Array.from(p);
      return v.includes(d) || v.includes(Ft(d));
    }, h);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, h) {
    let p = -1;
    return n(() => (p += 1, p >= d), h);
  }
  return Array.isArray(Ft(e)) ? {
    toMatch: n,
    toContains: l,
    changed: c,
    changedTimes: u,
    get not() {
      return hs(e, !t);
    }
  } : {
    toMatch: n,
    toBe: r,
    toBeTruthy: o,
    toBeNull: i,
    toBeNaN: s,
    toBeUndefined: a,
    changed: c,
    changedTimes: u,
    get not() {
      return hs(e, !t);
    }
  };
}
function ps(e) {
  return hs(e);
}
function O1(e) {
  var t;
  const n = Ft(e);
  return (t = n?.$el) != null ? t : n;
}
const bf = E1 ? window : void 0;
function kf(...e) {
  let t, n, r, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, r, o] = e, t = bf) : [t, n, r, o] = e, !t)
    return N1;
  Array.isArray(n) || (n = [n]), Array.isArray(r) || (r = [r]);
  const i = [], a = () => {
    i.forEach((u) => u()), i.length = 0;
  }, s = (u, d, h, p) => (u.addEventListener(d, h, p), () => u.removeEventListener(d, h, p)), l = Ce(
    () => [O1(t), Ft(o)],
    ([u, d]) => {
      if (a(), !u)
        return;
      const h = S1(d) ? { ...d } : d;
      i.push(
        ...n.flatMap((p) => r.map((v) => s(u, p, v, h)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), a();
  };
  return $o(c), c;
}
function R1(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function mu(...e) {
  let t, n, r = {};
  e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = bf,
    eventName: i = "keydown",
    passive: a = !1,
    dedupe: s = !1
  } = r, l = R1(t);
  return kf(o, i, (u) => {
    u.repeat && Ft(s) || l(u) && n(u);
  }, a);
}
function D1(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ji(e, t, n, r = {}) {
  var o, i, a;
  const {
    clone: s = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: h
  } = r, p = Zn(), v = n || p?.emit || ((o = p?.$emit) == null ? void 0 : o.bind(p)) || ((a = (i = p?.proxy) == null ? void 0 : i.$emit) == null ? void 0 : a.bind(p?.proxy));
  let y = c;
  t || (t = "modelValue"), y = y || `update:${t.toString()}`;
  const m = (w) => s ? typeof s == "function" ? s(w) : D1(w) : w, k = () => x1(e[t]) ? m(e[t]) : d, E = (w) => {
    h ? h(w) && v(y, w) : v(y, w);
  };
  if (l) {
    const w = k(), b = K(w);
    let C = !1;
    return Ce(
      () => e[t],
      (S) => {
        C || (C = !0, b.value = m(S), Fe(() => C = !1));
      }
    ), Ce(
      b,
      (S) => {
        !C && (S !== e[t] || u) && E(S);
      },
      { deep: u }
    ), b;
  } else
    return j({
      get() {
        return k();
      },
      set(w) {
        E(w);
      }
    });
}
var P1 = { value: () => {
} };
function bi() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r))
      throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new Er(n);
}
function Er(e) {
  this._ = e;
}
function L1(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
Er.prototype = bi.prototype = {
  constructor: Er,
  on: function(e, t) {
    var n = this._, r = L1(e + "", n), o, i = -1, a = r.length;
    if (arguments.length < 2) {
      for (; ++i < a; )
        if ((o = (e = r[i]).type) && (o = V1(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++i < a; )
      if (o = (e = r[i]).type)
        n[o] = gu(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = gu(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new Er(e);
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
function V1(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function gu(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = P1, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var vs = "http://www.w3.org/1999/xhtml";
const yu = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: vs,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ki(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), yu.hasOwnProperty(t) ? { space: yu[t], local: e } : e;
}
function B1(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === vs && t.documentElement.namespaceURI === vs ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function z1(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function _f(e) {
  var t = ki(e);
  return (t.local ? z1 : B1)(t);
}
function F1() {
}
function ul(e) {
  return e == null ? F1 : function() {
    return this.querySelector(e);
  };
}
function H1(e) {
  typeof e != "function" && (e = ul(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new ht(r, this._parents);
}
function U1(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function q1() {
  return [];
}
function $f(e) {
  return e == null ? q1 : function() {
    return this.querySelectorAll(e);
  };
}
function W1(e) {
  return function() {
    return U1(e.apply(this, arguments));
  };
}
function G1(e) {
  typeof e == "function" ? e = W1(e) : e = $f(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var a = t[i], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (r.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new ht(r, o);
}
function Ef(e) {
  return function() {
    return this.matches(e);
  };
}
function xf(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Y1 = Array.prototype.find;
function j1(e) {
  return function() {
    return Y1.call(this.children, e);
  };
}
function X1() {
  return this.firstElementChild;
}
function K1(e) {
  return this.select(e == null ? X1 : j1(typeof e == "function" ? e : xf(e)));
}
var Z1 = Array.prototype.filter;
function J1() {
  return Array.from(this.children);
}
function Q1(e) {
  return function() {
    return Z1.call(this.children, e);
  };
}
function e0(e) {
  return this.selectAll(e == null ? J1 : Q1(typeof e == "function" ? e : xf(e)));
}
function t0(e) {
  typeof e != "function" && (e = Ef(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = [], l, c = 0; c < a; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && s.push(l);
  return new ht(r, this._parents);
}
function Cf(e) {
  return new Array(e.length);
}
function n0() {
  return new ht(this._enter || this._groups.map(Cf), this._parents);
}
function Wr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Wr.prototype = {
  constructor: Wr,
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
function o0(e) {
  return function() {
    return e;
  };
}
function r0(e, t, n, r, o, i) {
  for (var a = 0, s, l = t.length, c = i.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = i[a], r[a] = s) : n[a] = new Wr(e, i[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function i0(e, t, n, r, o, i, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, i[s], s, i) + "", (l = c.get(p)) ? (r[s] = l, l.__data__ = i[s], c.delete(p)) : n[s] = new Wr(e, i[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function a0(e) {
  return e.__data__;
}
function s0(e, t) {
  if (!arguments.length)
    return Array.from(this, a0);
  var n = t ? i0 : r0, r = this._parents, o = this._groups;
  typeof e != "function" && (e = o0(e));
  for (var i = o.length, a = new Array(i), s = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], h = d.length, p = l0(e.call(u, u && u.__data__, c, r)), v = p.length, y = s[c] = new Array(v), m = a[c] = new Array(v), k = l[c] = new Array(h);
    n(u, d, y, m, k, p, t);
    for (var E = 0, w = 0, b, C; E < v; ++E)
      if (b = y[E]) {
        for (E >= w && (w = E + 1); !(C = m[w]) && ++w < v; )
          ;
        b._next = C || null;
      }
  }
  return a = new ht(a, r), a._enter = s, a._exit = l, a;
}
function l0(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function u0() {
  return new ht(this._exit || this._groups.map(Cf), this._parents);
}
function c0(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function d0(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, a = Math.min(o, i), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = r[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new ht(s, this._parents);
}
function f0() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], a; --o >= 0; )
      (a = r[o]) && (i && a.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(a, i), i = a);
  return this;
}
function h0(e) {
  e || (e = p0);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var a = n[i], s = a.length, l = o[i] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new ht(o, this._parents).order();
}
function p0(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function v0() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function m0() {
  return Array.from(this);
}
function g0() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var a = r[o];
      if (a)
        return a;
    }
  return null;
}
function y0() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function w0() {
  return !this.node();
}
function b0(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, a = o.length, s; i < a; ++i)
      (s = o[i]) && e.call(s, s.__data__, i, o);
  return this;
}
function k0(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function _0(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function $0(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function E0(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function x0(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function C0(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function S0(e, t) {
  var n = ki(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? _0 : k0 : typeof t == "function" ? n.local ? C0 : x0 : n.local ? E0 : $0)(n, t));
}
function Sf(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function N0(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function I0(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function M0(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function T0(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? N0 : typeof t == "function" ? M0 : I0)(e, t, n ?? "")) : qn(this.node(), e);
}
function qn(e, t) {
  return e.style.getPropertyValue(t) || Sf(e).getComputedStyle(e, null).getPropertyValue(t);
}
function A0(e) {
  return function() {
    delete this[e];
  };
}
function O0(e, t) {
  return function() {
    this[e] = t;
  };
}
function R0(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function D0(e, t) {
  return arguments.length > 1 ? this.each((t == null ? A0 : typeof t == "function" ? R0 : O0)(e, t)) : this.node()[e];
}
function Nf(e) {
  return e.trim().split(/^|\s+/);
}
function cl(e) {
  return e.classList || new If(e);
}
function If(e) {
  this._node = e, this._names = Nf(e.getAttribute("class") || "");
}
If.prototype = {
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
function Mf(e, t) {
  for (var n = cl(e), r = -1, o = t.length; ++r < o; )
    n.add(t[r]);
}
function Tf(e, t) {
  for (var n = cl(e), r = -1, o = t.length; ++r < o; )
    n.remove(t[r]);
}
function P0(e) {
  return function() {
    Mf(this, e);
  };
}
function L0(e) {
  return function() {
    Tf(this, e);
  };
}
function V0(e, t) {
  return function() {
    (t.apply(this, arguments) ? Mf : Tf)(this, e);
  };
}
function B0(e, t) {
  var n = Nf(e + "");
  if (arguments.length < 2) {
    for (var r = cl(this.node()), o = -1, i = n.length; ++o < i; )
      if (!r.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? V0 : t ? P0 : L0)(n, t));
}
function z0() {
  this.textContent = "";
}
function F0(e) {
  return function() {
    this.textContent = e;
  };
}
function H0(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function U0(e) {
  return arguments.length ? this.each(e == null ? z0 : (typeof e == "function" ? H0 : F0)(e)) : this.node().textContent;
}
function q0() {
  this.innerHTML = "";
}
function W0(e) {
  return function() {
    this.innerHTML = e;
  };
}
function G0(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Y0(e) {
  return arguments.length ? this.each(e == null ? q0 : (typeof e == "function" ? G0 : W0)(e)) : this.node().innerHTML;
}
function j0() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function X0() {
  return this.each(j0);
}
function K0() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Z0() {
  return this.each(K0);
}
function J0(e) {
  var t = typeof e == "function" ? e : _f(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Q0() {
  return null;
}
function ek(e, t) {
  var n = typeof e == "function" ? e : _f(e), r = t == null ? Q0 : typeof t == "function" ? t : ul(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function tk() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function nk() {
  return this.each(tk);
}
function ok() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function rk() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function ik(e) {
  return this.select(e ? rk : ok);
}
function ak(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function sk(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function lk(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function uk(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function ck(e, t, n) {
  return function() {
    var r = this.__on, o, i = sk(t);
    if (r) {
      for (var a = 0, s = r.length; a < s; ++a)
        if ((o = r[a]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = i, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, i, n), o = { type: e.type, name: e.name, value: t, listener: i, options: n }, r ? r.push(o) : this.__on = [o];
  };
}
function dk(e, t, n) {
  var r = lk(e + ""), o, i = r.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, c = s.length, u; l < c; ++l)
        for (o = 0, u = s[l]; o < i; ++o)
          if ((a = r[o]).type === u.type && a.name === u.name)
            return u.value;
    }
    return;
  }
  for (s = t ? ck : uk, o = 0; o < i; ++o)
    this.each(s(r[o], t, n));
  return this;
}
function Af(e, t, n) {
  var r = Sf(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function fk(e, t) {
  return function() {
    return Af(this, e, t);
  };
}
function hk(e, t) {
  return function() {
    return Af(this, e, t.apply(this, arguments));
  };
}
function pk(e, t) {
  return this.each((typeof t == "function" ? hk : fk)(e, t));
}
function* vk() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, a; o < i; ++o)
      (a = r[o]) && (yield a);
}
var Of = [null];
function ht(e, t) {
  this._groups = e, this._parents = t;
}
function zo() {
  return new ht([[document.documentElement]], Of);
}
function mk() {
  return this;
}
ht.prototype = zo.prototype = {
  constructor: ht,
  select: H1,
  selectAll: G1,
  selectChild: K1,
  selectChildren: e0,
  filter: t0,
  data: s0,
  enter: n0,
  exit: u0,
  join: c0,
  merge: d0,
  selection: mk,
  order: f0,
  sort: h0,
  call: v0,
  nodes: m0,
  node: g0,
  size: y0,
  empty: w0,
  each: b0,
  attr: S0,
  style: T0,
  property: D0,
  classed: B0,
  text: U0,
  html: Y0,
  raise: X0,
  lower: Z0,
  append: J0,
  insert: ek,
  remove: nk,
  clone: ik,
  datum: ak,
  on: dk,
  dispatch: pk,
  [Symbol.iterator]: vk
};
function wt(e) {
  return typeof e == "string" ? new ht([[document.querySelector(e)]], [document.documentElement]) : new ht([[e]], Of);
}
function gk(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function St(e, t) {
  if (e = gk(e), t === void 0 && (t = e.currentTarget), t) {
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
const yk = { passive: !1 }, Eo = { capture: !0, passive: !1 };
function Qi(e) {
  e.stopImmediatePropagation();
}
function Pn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Rf(e) {
  var t = e.document.documentElement, n = wt(e).on("dragstart.drag", Pn, Eo);
  "onselectstart" in t ? n.on("selectstart.drag", Pn, Eo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Df(e, t) {
  var n = e.document.documentElement, r = wt(e).on("dragstart.drag", null);
  t && (r.on("click.drag", Pn, Eo), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const rr = (e) => () => e;
function ms(e, {
  sourceEvent: t,
  subject: n,
  target: r,
  identifier: o,
  active: i,
  x: a,
  y: s,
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
    x: { value: a, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
ms.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function wk(e) {
  return !e.ctrlKey && !e.button;
}
function bk() {
  return this.parentNode;
}
function kk(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function _k() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function $k() {
  var e = wk, t = bk, n = kk, r = _k, o = {}, i = bi("start", "drag", "end"), a = 0, s, l, c, u, d = 0;
  function h(b) {
    b.on("mousedown.drag", p).filter(r).on("touchstart.drag", m).on("touchmove.drag", k, yk).on("touchend.drag touchcancel.drag", E).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(b, C) {
    if (!(u || !e.call(this, b, C))) {
      var S = w(this, t.call(this, b, C), b, C, "mouse");
      S && (wt(b.view).on("mousemove.drag", v, Eo).on("mouseup.drag", y, Eo), Rf(b.view), Qi(b), c = !1, s = b.clientX, l = b.clientY, S("start", b));
    }
  }
  function v(b) {
    if (Pn(b), !c) {
      var C = b.clientX - s, S = b.clientY - l;
      c = C * C + S * S > d;
    }
    o.mouse("drag", b);
  }
  function y(b) {
    wt(b.view).on("mousemove.drag mouseup.drag", null), Df(b.view, c), Pn(b), o.mouse("end", b);
  }
  function m(b, C) {
    if (e.call(this, b, C)) {
      var S = b.changedTouches, V = t.call(this, b, C), T = S.length, D, R;
      for (D = 0; D < T; ++D)
        (R = w(this, V, b, C, S[D].identifier, S[D])) && (Qi(b), R("start", b, S[D]));
    }
  }
  function k(b) {
    var C = b.changedTouches, S = C.length, V, T;
    for (V = 0; V < S; ++V)
      (T = o[C[V].identifier]) && (Pn(b), T("drag", b, C[V]));
  }
  function E(b) {
    var C = b.changedTouches, S = C.length, V, T;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), V = 0; V < S; ++V)
      (T = o[C[V].identifier]) && (Qi(b), T("end", b, C[V]));
  }
  function w(b, C, S, V, T, D) {
    var R = i.copy(), B = St(D || S, C), M, q, $;
    if (($ = n.call(b, new ms("beforestart", {
      sourceEvent: S,
      target: h,
      identifier: T,
      active: a,
      x: B[0],
      y: B[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), V)) != null)
      return M = $.x - B[0] || 0, q = $.y - B[1] || 0, function I(x, A, O) {
        var P = B, G;
        switch (x) {
          case "start":
            o[T] = I, G = a++;
            break;
          case "end":
            delete o[T], --a;
          case "drag":
            B = St(O || A, C), G = a;
            break;
        }
        R.call(
          x,
          b,
          new ms(x, {
            sourceEvent: A,
            subject: $,
            target: h,
            identifier: T,
            active: G,
            x: B[0] + M,
            y: B[1] + q,
            dx: B[0] - P[0],
            dy: B[1] - P[1],
            dispatch: R
          }),
          V
        );
      };
  }
  return h.filter = function(b) {
    return arguments.length ? (e = typeof b == "function" ? b : rr(!!b), h) : e;
  }, h.container = function(b) {
    return arguments.length ? (t = typeof b == "function" ? b : rr(b), h) : t;
  }, h.subject = function(b) {
    return arguments.length ? (n = typeof b == "function" ? b : rr(b), h) : n;
  }, h.touchable = function(b) {
    return arguments.length ? (r = typeof b == "function" ? b : rr(!!b), h) : r;
  }, h.on = function() {
    var b = i.on.apply(i, arguments);
    return b === i ? h : b;
  }, h.clickDistance = function(b) {
    return arguments.length ? (d = (b = +b) * b, h) : Math.sqrt(d);
  }, h;
}
function dl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Pf(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t)
    n[r] = t[r];
  return n;
}
function Fo() {
}
var xo = 0.7, Gr = 1 / xo, Ln = "\\s*([+-]?\\d+)\\s*", Co = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Rt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Ek = /^#([0-9a-f]{3,8})$/, xk = new RegExp(`^rgb\\(${Ln},${Ln},${Ln}\\)$`), Ck = new RegExp(`^rgb\\(${Rt},${Rt},${Rt}\\)$`), Sk = new RegExp(`^rgba\\(${Ln},${Ln},${Ln},${Co}\\)$`), Nk = new RegExp(`^rgba\\(${Rt},${Rt},${Rt},${Co}\\)$`), Ik = new RegExp(`^hsl\\(${Co},${Rt},${Rt}\\)$`), Mk = new RegExp(`^hsla\\(${Co},${Rt},${Rt},${Co}\\)$`), wu = {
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
dl(Fo, _n, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: bu,
  // Deprecated! Use color.formatHex.
  formatHex: bu,
  formatHex8: Tk,
  formatHsl: Ak,
  formatRgb: ku,
  toString: ku
});
function bu() {
  return this.rgb().formatHex();
}
function Tk() {
  return this.rgb().formatHex8();
}
function Ak() {
  return Lf(this).formatHsl();
}
function ku() {
  return this.rgb().formatRgb();
}
function _n(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Ek.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? _u(t) : n === 3 ? new ct(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? ir(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? ir(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = xk.exec(e)) ? new ct(t[1], t[2], t[3], 1) : (t = Ck.exec(e)) ? new ct(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Sk.exec(e)) ? ir(t[1], t[2], t[3], t[4]) : (t = Nk.exec(e)) ? ir(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Ik.exec(e)) ? xu(t[1], t[2] / 100, t[3] / 100, 1) : (t = Mk.exec(e)) ? xu(t[1], t[2] / 100, t[3] / 100, t[4]) : wu.hasOwnProperty(e) ? _u(wu[e]) : e === "transparent" ? new ct(NaN, NaN, NaN, 0) : null;
}
function _u(e) {
  return new ct(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function ir(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new ct(e, t, n, r);
}
function Ok(e) {
  return e instanceof Fo || (e = _n(e)), e ? (e = e.rgb(), new ct(e.r, e.g, e.b, e.opacity)) : new ct();
}
function gs(e, t, n, r) {
  return arguments.length === 1 ? Ok(e) : new ct(e, t, n, r ?? 1);
}
function ct(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
dl(ct, gs, Pf(Fo, {
  brighter(e) {
    return e = e == null ? Gr : Math.pow(Gr, e), new ct(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? xo : Math.pow(xo, e), new ct(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new ct(yn(this.r), yn(this.g), yn(this.b), Yr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: $u,
  // Deprecated! Use color.formatHex.
  formatHex: $u,
  formatHex8: Rk,
  formatRgb: Eu,
  toString: Eu
}));
function $u() {
  return `#${mn(this.r)}${mn(this.g)}${mn(this.b)}`;
}
function Rk() {
  return `#${mn(this.r)}${mn(this.g)}${mn(this.b)}${mn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Eu() {
  const e = Yr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${yn(this.r)}, ${yn(this.g)}, ${yn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Yr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function yn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function mn(e) {
  return e = yn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function xu(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new bt(e, t, n, r);
}
function Lf(e) {
  if (e instanceof bt)
    return new bt(e.h, e.s, e.l, e.opacity);
  if (e instanceof Fo || (e = _n(e)), !e)
    return new bt();
  if (e instanceof bt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), a = NaN, s = i - o, l = (i + o) / 2;
  return s ? (t === i ? a = (n - r) / s + (n < r) * 6 : n === i ? a = (r - t) / s + 2 : a = (t - n) / s + 4, s /= l < 0.5 ? i + o : 2 - i - o, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new bt(a, s, l, e.opacity);
}
function Dk(e, t, n, r) {
  return arguments.length === 1 ? Lf(e) : new bt(e, t, n, r ?? 1);
}
function bt(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
dl(bt, Dk, Pf(Fo, {
  brighter(e) {
    return e = e == null ? Gr : Math.pow(Gr, e), new bt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? xo : Math.pow(xo, e), new bt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new ct(
      ea(e >= 240 ? e - 240 : e + 120, o, r),
      ea(e, o, r),
      ea(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new bt(Cu(this.h), ar(this.s), ar(this.l), Yr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Yr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Cu(this.h)}, ${ar(this.s) * 100}%, ${ar(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Cu(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ar(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function ea(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const fl = (e) => () => e;
function Pk(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function Lk(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function Vk(e) {
  return (e = +e) == 1 ? Vf : function(t, n) {
    return n - t ? Lk(t, n, e) : fl(isNaN(t) ? n : t);
  };
}
function Vf(e, t) {
  var n = t - e;
  return n ? Pk(e, n) : fl(isNaN(e) ? t : e);
}
const jr = (function e(t) {
  var n = Vk(t);
  function r(o, i) {
    var a = n((o = gs(o)).r, (i = gs(i)).r), s = n(o.g, i.g), l = n(o.b, i.b), c = Vf(o.opacity, i.opacity);
    return function(u) {
      return o.r = a(u), o.g = s(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function Bk(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), o;
  return function(i) {
    for (o = 0; o < n; ++o)
      r[o] = e[o] * (1 - i) + t[o] * i;
    return r;
  };
}
function zk(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Fk(e, t) {
  var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, o = new Array(r), i = new Array(n), a;
  for (a = 0; a < r; ++a)
    o[a] = yo(e[a], t[a]);
  for (; a < n; ++a)
    i[a] = t[a];
  return function(s) {
    for (a = 0; a < r; ++a)
      i[a] = o[a](s);
    return i;
  };
}
function Hk(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(r) {
    return n.setTime(e * (1 - r) + t * r), n;
  };
}
function Nt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function Uk(e, t) {
  var n = {}, r = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = yo(e[o], t[o]) : r[o] = t[o];
  return function(i) {
    for (o in n)
      r[o] = n[o](i);
    return r;
  };
}
var ys = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ta = new RegExp(ys.source, "g");
function qk(e) {
  return function() {
    return e;
  };
}
function Wk(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Bf(e, t) {
  var n = ys.lastIndex = ta.lastIndex = 0, r, o, i, a = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (r = ys.exec(e)) && (o = ta.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), s[a] ? s[a] += i : s[++a] = i), (r = r[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l.push({ i: a, x: Nt(r, o) })), n = ta.lastIndex;
  return n < t.length && (i = t.slice(n), s[a] ? s[a] += i : s[++a] = i), s.length < 2 ? l[0] ? Wk(l[0].x) : qk(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      s[(d = l[u]).i] = d.x(c);
    return s.join("");
  });
}
function yo(e, t) {
  var n = typeof t, r;
  return t == null || n === "boolean" ? fl(t) : (n === "number" ? Nt : n === "string" ? (r = _n(t)) ? (t = r, jr) : Bf : t instanceof _n ? jr : t instanceof Date ? Hk : zk(t) ? Bk : Array.isArray(t) ? Fk : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Uk : Nt)(e, t);
}
var Su = 180 / Math.PI, ws = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function zf(e, t, n, r, o, i) {
  var a, s, l;
  return (a = Math.sqrt(e * e + t * t)) && (e /= a, t /= a), (l = e * n + t * r) && (n -= e * l, r -= t * l), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, l /= s), e * r < t * n && (e = -e, t = -t, l = -l, a = -a), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * Su,
    skewX: Math.atan(l) * Su,
    scaleX: a,
    scaleY: s
  };
}
var sr;
function Gk(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ws : zf(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Yk(e) {
  return e == null || (sr || (sr = document.createElementNS("http://www.w3.org/2000/svg", "g")), sr.setAttribute("transform", e), !(e = sr.transform.baseVal.consolidate())) ? ws : (e = e.matrix, zf(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Ff(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push("translate(", null, t, null, n);
      v.push({ i: y - 4, x: Nt(c, d) }, { i: y - 2, x: Nt(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function a(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, r) - 2, x: Nt(c, u) })) : u && d.push(o(d) + "rotate(" + u + r);
  }
  function s(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, r) - 2, x: Nt(c, u) }) : u && d.push(o(d) + "skewX(" + u + r);
  }
  function l(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push(o(p) + "scale(", null, ",", null, ")");
      v.push({ i: y - 4, x: Nt(c, d) }, { i: y - 2, x: Nt(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, d, h), a(c.rotate, u.rotate, d, h), s(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var v = -1, y = h.length, m; ++v < y; )
        d[(m = h[v]).i] = m.x(p);
      return d.join("");
    };
  };
}
var jk = Ff(Gk, "px, ", "px)", "deg)"), Xk = Ff(Yk, ", ", ")", ")"), Kk = 1e-12;
function Nu(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Zk(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Jk(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const xr = (function e(t, n, r) {
  function o(i, a) {
    var s = i[0], l = i[1], c = i[2], u = a[0], d = a[1], h = a[2], p = u - s, v = d - l, y = p * p + v * v, m, k;
    if (y < Kk)
      k = Math.log(h / c) / t, m = function(V) {
        return [
          s + V * p,
          l + V * v,
          c * Math.exp(t * V * k)
        ];
      };
    else {
      var E = Math.sqrt(y), w = (h * h - c * c + r * y) / (2 * c * n * E), b = (h * h - c * c - r * y) / (2 * h * n * E), C = Math.log(Math.sqrt(w * w + 1) - w), S = Math.log(Math.sqrt(b * b + 1) - b);
      k = (S - C) / t, m = function(V) {
        var T = V * k, D = Nu(C), R = c / (n * E) * (D * Jk(t * T + C) - Zk(C));
        return [
          s + R * p,
          l + R * v,
          c * D / Nu(t * T + C)
        ];
      };
    }
    return m.duration = k * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(i) {
    var a = Math.max(1e-3, +i), s = a * a, l = s * s;
    return e(a, s, l);
  }, o;
})(Math.SQRT2, 2, 4);
var Wn = 0, co = 0, ao = 0, Hf = 1e3, Xr, fo, Kr = 0, $n = 0, _i = 0, So = typeof performance == "object" && performance.now ? performance : Date, Uf = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function hl() {
  return $n || (Uf(Qk), $n = So.now() + _i);
}
function Qk() {
  $n = 0;
}
function Zr() {
  this._call = this._time = this._next = null;
}
Zr.prototype = qf.prototype = {
  constructor: Zr,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? hl() : +n) + (t == null ? 0 : +t), !this._next && fo !== this && (fo ? fo._next = this : Xr = this, fo = this), this._call = e, this._time = n, bs();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, bs());
  }
};
function qf(e, t, n) {
  var r = new Zr();
  return r.restart(e, t, n), r;
}
function e_() {
  hl(), ++Wn;
  for (var e = Xr, t; e; )
    (t = $n - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Wn;
}
function Iu() {
  $n = (Kr = So.now()) + _i, Wn = co = 0;
  try {
    e_();
  } finally {
    Wn = 0, n_(), $n = 0;
  }
}
function t_() {
  var e = So.now(), t = e - Kr;
  t > Hf && (_i -= t, Kr = e);
}
function n_() {
  for (var e, t = Xr, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Xr = n);
  fo = e, bs(r);
}
function bs(e) {
  if (!Wn) {
    co && (co = clearTimeout(co));
    var t = e - $n;
    t > 24 ? (e < 1 / 0 && (co = setTimeout(Iu, e - So.now() - _i)), ao && (ao = clearInterval(ao))) : (ao || (Kr = So.now(), ao = setInterval(t_, Hf)), Wn = 1, Uf(Iu));
  }
}
function Mu(e, t, n) {
  var r = new Zr();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var o_ = bi("start", "end", "cancel", "interrupt"), r_ = [], Wf = 0, Tu = 1, ks = 2, Cr = 3, Au = 4, _s = 5, Sr = 6;
function $i(e, t, n, r, o, i) {
  var a = e.__transition;
  if (!a)
    e.__transition = {};
  else if (n in a)
    return;
  i_(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: o_,
    tween: r_,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Wf
  });
}
function pl(e, t) {
  var n = xt(e, t);
  if (n.state > Wf)
    throw new Error("too late; already scheduled");
  return n;
}
function Pt(e, t) {
  var n = xt(e, t);
  if (n.state > Cr)
    throw new Error("too late; already running");
  return n;
}
function xt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function i_(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = qf(i, 0, n.time);
  function i(c) {
    n.state = Tu, n.timer.restart(a, n.delay, n.time), n.delay <= c && a(c - n.delay);
  }
  function a(c) {
    var u, d, h, p;
    if (n.state !== Tu)
      return l();
    for (u in r)
      if (p = r[u], p.name === n.name) {
        if (p.state === Cr)
          return Mu(a);
        p.state === Au ? (p.state = Sr, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete r[u]) : +u < t && (p.state = Sr, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete r[u]);
      }
    if (Mu(function() {
      n.state === Cr && (n.state = Au, n.timer.restart(s, n.delay, n.time), s(c));
    }), n.state = ks, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ks) {
      for (n.state = Cr, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function s(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = _s, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === _s && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = Sr, n.timer.stop(), delete r[t];
    for (var c in r)
      return;
    delete e.__transition;
  }
}
function Nr(e, t) {
  var n = e.__transition, r, o, i = !0, a;
  if (n) {
    t = t == null ? null : t + "";
    for (a in n) {
      if ((r = n[a]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > ks && r.state < _s, r.state = Sr, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[a];
    }
    i && delete e.__transition;
  }
}
function a_(e) {
  return this.each(function() {
    Nr(this, e);
  });
}
function s_(e, t) {
  var n, r;
  return function() {
    var o = Pt(this, e), i = o.tween;
    if (i !== n) {
      r = n = i;
      for (var a = 0, s = r.length; a < s; ++a)
        if (r[a].name === t) {
          r = r.slice(), r.splice(a, 1);
          break;
        }
    }
    o.tween = r;
  };
}
function l_(e, t, n) {
  var r, o;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var i = Pt(this, e), a = i.tween;
    if (a !== r) {
      o = (r = a).slice();
      for (var s = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = s;
          break;
        }
      l === c && o.push(s);
    }
    i.tween = o;
  };
}
function u_(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = xt(this.node(), n).tween, o = 0, i = r.length, a; o < i; ++o)
      if ((a = r[o]).name === e)
        return a.value;
    return null;
  }
  return this.each((t == null ? s_ : l_)(n, e, t));
}
function vl(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = Pt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return xt(o, r).value[t];
  };
}
function Gf(e, t) {
  var n;
  return (typeof t == "number" ? Nt : t instanceof _n ? jr : (n = _n(t)) ? (t = n, jr) : Bf)(e, t);
}
function c_(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function d_(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function f_(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var a = this.getAttribute(e);
    return a === o ? null : a === r ? i : i = t(r = a, n);
  };
}
function h_(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var a = this.getAttributeNS(e.space, e.local);
    return a === o ? null : a === r ? i : i = t(r = a, n);
  };
}
function p_(e, t, n) {
  var r, o, i;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttribute(e) : (a = this.getAttribute(e), l = s + "", a === l ? null : a === r && l === o ? i : (o = l, i = t(r = a, s)));
  };
}
function v_(e, t, n) {
  var r, o, i;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttributeNS(e.space, e.local) : (a = this.getAttributeNS(e.space, e.local), l = s + "", a === l ? null : a === r && l === o ? i : (o = l, i = t(r = a, s)));
  };
}
function m_(e, t) {
  var n = ki(e), r = n === "transform" ? Xk : Gf;
  return this.attrTween(e, typeof t == "function" ? (n.local ? v_ : p_)(n, r, vl(this, "attr." + e, t)) : t == null ? (n.local ? d_ : c_)(n) : (n.local ? h_ : f_)(n, r, t));
}
function g_(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function y_(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function w_(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && y_(e, i)), n;
  }
  return o._value = t, o;
}
function b_(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && g_(e, i)), n;
  }
  return o._value = t, o;
}
function k_(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var r = ki(e);
  return this.tween(n, (r.local ? w_ : b_)(r, t));
}
function __(e, t) {
  return function() {
    pl(this, e).delay = +t.apply(this, arguments);
  };
}
function $_(e, t) {
  return t = +t, function() {
    pl(this, e).delay = t;
  };
}
function E_(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? __ : $_)(t, e)) : xt(this.node(), t).delay;
}
function x_(e, t) {
  return function() {
    Pt(this, e).duration = +t.apply(this, arguments);
  };
}
function C_(e, t) {
  return t = +t, function() {
    Pt(this, e).duration = t;
  };
}
function S_(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? x_ : C_)(t, e)) : xt(this.node(), t).duration;
}
function N_(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Pt(this, e).ease = t;
  };
}
function I_(e) {
  var t = this._id;
  return arguments.length ? this.each(N_(t, e)) : xt(this.node(), t).ease;
}
function M_(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Pt(this, e).ease = n;
  };
}
function T_(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(M_(this._id, e));
}
function A_(e) {
  typeof e != "function" && (e = Ef(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = [], l, c = 0; c < a; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && s.push(l);
  return new Yt(r, this._parents, this._name, this._id);
}
function O_(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), a = new Array(r), s = 0; s < i; ++s)
    for (var l = t[s], c = n[s], u = l.length, d = a[s] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; s < r; ++s)
    a[s] = t[s];
  return new Yt(a, this._parents, this._name, this._id);
}
function R_(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function D_(e, t, n) {
  var r, o, i = R_(t) ? pl : Pt;
  return function() {
    var a = i(this, e), s = a.on;
    s !== r && (o = (r = s).copy()).on(t, n), a.on = o;
  };
}
function P_(e, t) {
  var n = this._id;
  return arguments.length < 2 ? xt(this.node(), n).on.on(e) : this.each(D_(n, e, t));
}
function L_(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function V_() {
  return this.on("end.remove", L_(this._id));
}
function B_(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = ul(e));
  for (var r = this._groups, o = r.length, i = new Array(o), a = 0; a < o; ++a)
    for (var s = r[a], l = s.length, c = i[a] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = s[h]) && (d = e.call(u, u.__data__, h, s)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, $i(c[h], t, n, h, c, xt(u, n)));
  return new Yt(i, this._parents, t, n);
}
function z_(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = $f(e));
  for (var r = this._groups, o = r.length, i = [], a = [], s = 0; s < o; ++s)
    for (var l = r[s], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, v = xt(u, n), y = 0, m = h.length; y < m; ++y)
          (p = h[y]) && $i(p, t, n, y, h, v);
        i.push(h), a.push(u);
      }
  return new Yt(i, a, t, n);
}
var F_ = zo.prototype.constructor;
function H_() {
  return new F_(this._groups, this._parents);
}
function U_(e, t) {
  var n, r, o;
  return function() {
    var i = qn(this, e), a = (this.style.removeProperty(e), qn(this, e));
    return i === a ? null : i === n && a === r ? o : o = t(n = i, r = a);
  };
}
function Yf(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function q_(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var a = qn(this, e);
    return a === o ? null : a === r ? i : i = t(r = a, n);
  };
}
function W_(e, t, n) {
  var r, o, i;
  return function() {
    var a = qn(this, e), s = n(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(e), qn(this, e))), a === l ? null : a === r && l === o ? i : (o = l, i = t(r = a, s));
  };
}
function G_(e, t) {
  var n, r, o, i = "style." + t, a = "end." + i, s;
  return function() {
    var l = Pt(this, e), c = l.on, u = l.value[i] == null ? s || (s = Yf(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(a, o = u), l.on = r;
  };
}
function Y_(e, t, n) {
  var r = (e += "") == "transform" ? jk : Gf;
  return t == null ? this.styleTween(e, U_(e, r)).on("end.style." + e, Yf(e)) : typeof t == "function" ? this.styleTween(e, W_(e, r, vl(this, "style." + e, t))).each(G_(this._id, e)) : this.styleTween(e, q_(e, r, t), n).on("end.style." + e, null);
}
function j_(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function X_(e, t, n) {
  var r, o;
  function i() {
    var a = t.apply(this, arguments);
    return a !== o && (r = (o = a) && j_(e, a, n)), r;
  }
  return i._value = t, i;
}
function K_(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2)
    return (r = this.tween(r)) && r._value;
  if (t == null)
    return this.tween(r, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(r, X_(e, t, n ?? ""));
}
function Z_(e) {
  return function() {
    this.textContent = e;
  };
}
function J_(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Q_(e) {
  return this.tween("text", typeof e == "function" ? J_(vl(this, "text", e)) : Z_(e == null ? "" : e + ""));
}
function e$(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function t$(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && e$(o)), t;
  }
  return r._value = e, r;
}
function n$(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, t$(e));
}
function o$() {
  for (var e = this._name, t = this._id, n = jf(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var a = r[i], s = a.length, l, c = 0; c < s; ++c)
      if (l = a[c]) {
        var u = xt(l, t);
        $i(l, e, n, c, a, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Yt(r, this._parents, e, n);
}
function r$() {
  var e, t, n = this, r = n._id, o = n.size();
  return new Promise(function(i, a) {
    var s = { value: a }, l = { value: function() {
      --o === 0 && i();
    } };
    n.each(function() {
      var c = Pt(this, r), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(l)), c.on = t;
    }), o === 0 && i();
  });
}
var i$ = 0;
function Yt(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function jf() {
  return ++i$;
}
var Bt = zo.prototype;
Yt.prototype = {
  constructor: Yt,
  select: B_,
  selectAll: z_,
  selectChild: Bt.selectChild,
  selectChildren: Bt.selectChildren,
  filter: A_,
  merge: O_,
  selection: H_,
  transition: o$,
  call: Bt.call,
  nodes: Bt.nodes,
  node: Bt.node,
  size: Bt.size,
  empty: Bt.empty,
  each: Bt.each,
  on: P_,
  attr: m_,
  attrTween: k_,
  style: Y_,
  styleTween: K_,
  text: Q_,
  textTween: n$,
  remove: V_,
  tween: u_,
  delay: E_,
  duration: S_,
  ease: I_,
  easeVarying: T_,
  end: r$,
  [Symbol.iterator]: Bt[Symbol.iterator]
};
function a$(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var s$ = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: a$
};
function l$(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function u$(e) {
  var t, n;
  e instanceof Yt ? (t = e._id, e = e._name) : (t = jf(), (n = s$).time = hl(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var a = r[i], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && $i(l, e, t, c, a, n || l$(l, t));
  return new Yt(r, this._parents, e, t);
}
zo.prototype.interrupt = a_;
zo.prototype.transition = u$;
const lr = (e) => () => e;
function c$(e, {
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
function Ht(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Ht.prototype = {
  constructor: Ht,
  scale: function(e) {
    return e === 1 ? this : new Ht(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Ht(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Gn = new Ht(1, 0, 0);
Ht.prototype;
function na(e) {
  e.stopImmediatePropagation();
}
function so(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function d$(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function f$() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Ou() {
  return this.__zoom || Gn;
}
function h$(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function p$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function v$(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], a = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    a > i ? (i + a) / 2 : Math.min(0, i) || Math.max(0, a)
  );
}
function m$() {
  var e = d$, t = f$, n = v$, r = h$, o = p$, i = [0, 1 / 0], a = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], s = 250, l = xr, c = bi("start", "zoom", "end"), u, d, h, p = 500, v = 150, y = 0, m = 10;
  function k($) {
    $.property("__zoom", Ou).on("wheel.zoom", T, { passive: !1 }).on("mousedown.zoom", D).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", B).on("touchmove.zoom", M).on("touchend.zoom touchcancel.zoom", q).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  k.transform = function($, I, x, A) {
    var O = $.selection ? $.selection() : $;
    O.property("__zoom", Ou), $ !== O ? C($, I, x, A) : O.interrupt().each(function() {
      S(this, arguments).event(A).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, k.scaleBy = function($, I, x, A) {
    k.scaleTo($, function() {
      var O = this.__zoom.k, P = typeof I == "function" ? I.apply(this, arguments) : I;
      return O * P;
    }, x, A);
  }, k.scaleTo = function($, I, x, A) {
    k.transform($, function() {
      var O = t.apply(this, arguments), P = this.__zoom, G = x == null ? b(O) : typeof x == "function" ? x.apply(this, arguments) : x, re = P.invert(G), ce = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(w(E(P, ce), G, re), O, a);
    }, x, A);
  }, k.translateBy = function($, I, x, A) {
    k.transform($, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), a);
    }, null, A);
  }, k.translateTo = function($, I, x, A, O) {
    k.transform($, function() {
      var P = t.apply(this, arguments), G = this.__zoom, re = A == null ? b(P) : typeof A == "function" ? A.apply(this, arguments) : A;
      return n(Gn.translate(re[0], re[1]).scale(G.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), P, a);
    }, A, O);
  };
  function E($, I) {
    return I = Math.max(i[0], Math.min(i[1], I)), I === $.k ? $ : new Ht(I, $.x, $.y);
  }
  function w($, I, x) {
    var A = I[0] - x[0] * $.k, O = I[1] - x[1] * $.k;
    return A === $.x && O === $.y ? $ : new Ht($.k, A, O);
  }
  function b($) {
    return [(+$[0][0] + +$[1][0]) / 2, (+$[0][1] + +$[1][1]) / 2];
  }
  function C($, I, x, A) {
    $.on("start.zoom", function() {
      S(this, arguments).event(A).start();
    }).on("interrupt.zoom end.zoom", function() {
      S(this, arguments).event(A).end();
    }).tween("zoom", function() {
      var O = this, P = arguments, G = S(O, P).event(A), re = t.apply(O, P), ce = x == null ? b(re) : typeof x == "function" ? x.apply(O, P) : x, J = Math.max(re[1][0] - re[0][0], re[1][1] - re[0][1]), ne = O.__zoom, ee = typeof I == "function" ? I.apply(O, P) : I, Y = l(ne.invert(ce).concat(J / ne.k), ee.invert(ce).concat(J / ee.k));
      return function(W) {
        if (W === 1)
          W = ee;
        else {
          var U = Y(W), se = J / U[2];
          W = new Ht(se, ce[0] - U[0] * se, ce[1] - U[1] * se);
        }
        G.zoom(null, W);
      };
    });
  }
  function S($, I, x) {
    return !x && $.__zooming || new V($, I);
  }
  function V($, I) {
    this.that = $, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply($, I), this.taps = 0;
  }
  V.prototype = {
    event: function($) {
      return $ && (this.sourceEvent = $), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function($, I) {
      return this.mouse && $ !== "mouse" && (this.mouse[1] = I.invert(this.mouse[0])), this.touch0 && $ !== "touch" && (this.touch0[1] = I.invert(this.touch0[0])), this.touch1 && $ !== "touch" && (this.touch1[1] = I.invert(this.touch1[0])), this.that.__zoom = I, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function($) {
      var I = wt(this.that).datum();
      c.call(
        $,
        this.that,
        new c$($, {
          sourceEvent: this.sourceEvent,
          target: k,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function T($, ...I) {
    if (!e.apply(this, arguments))
      return;
    var x = S(this, I).event($), A = this.__zoom, O = Math.max(i[0], Math.min(i[1], A.k * Math.pow(2, r.apply(this, arguments)))), P = St($);
    if (x.wheel)
      (x.mouse[0][0] !== P[0] || x.mouse[0][1] !== P[1]) && (x.mouse[1] = A.invert(x.mouse[0] = P)), clearTimeout(x.wheel);
    else {
      if (A.k === O)
        return;
      x.mouse = [P, A.invert(P)], Nr(this), x.start();
    }
    so($), x.wheel = setTimeout(G, v), x.zoom("mouse", n(w(E(A, O), x.mouse[0], x.mouse[1]), x.extent, a));
    function G() {
      x.wheel = null, x.end();
    }
  }
  function D($, ...I) {
    if (h || !e.apply(this, arguments))
      return;
    var x = $.currentTarget, A = S(this, I, !0).event($), O = wt($.view).on("mousemove.zoom", ce, !0).on("mouseup.zoom", J, !0), P = St($, x), G = $.clientX, re = $.clientY;
    Rf($.view), na($), A.mouse = [P, this.__zoom.invert(P)], Nr(this), A.start();
    function ce(ne) {
      if (so(ne), !A.moved) {
        var ee = ne.clientX - G, Y = ne.clientY - re;
        A.moved = ee * ee + Y * Y > y;
      }
      A.event(ne).zoom("mouse", n(w(A.that.__zoom, A.mouse[0] = St(ne, x), A.mouse[1]), A.extent, a));
    }
    function J(ne) {
      O.on("mousemove.zoom mouseup.zoom", null), Df(ne.view, A.moved), so(ne), A.event(ne).end();
    }
  }
  function R($, ...I) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, A = St($.changedTouches ? $.changedTouches[0] : $, this), O = x.invert(A), P = x.k * ($.shiftKey ? 0.5 : 2), G = n(w(E(x, P), A, O), t.apply(this, I), a);
      so($), s > 0 ? wt(this).transition().duration(s).call(C, G, A, $) : wt(this).call(k.transform, G, A, $);
    }
  }
  function B($, ...I) {
    if (e.apply(this, arguments)) {
      var x = $.touches, A = x.length, O = S(this, I, $.changedTouches.length === A).event($), P, G, re, ce;
      for (na($), G = 0; G < A; ++G)
        re = x[G], ce = St(re, this), ce = [ce, this.__zoom.invert(ce), re.identifier], O.touch0 ? !O.touch1 && O.touch0[2] !== ce[2] && (O.touch1 = ce, O.taps = 0) : (O.touch0 = ce, P = !0, O.taps = 1 + !!u);
      u && (u = clearTimeout(u)), P && (O.taps < 2 && (d = ce[0], u = setTimeout(function() {
        u = null;
      }, p)), Nr(this), O.start());
    }
  }
  function M($, ...I) {
    if (this.__zooming) {
      var x = S(this, I).event($), A = $.changedTouches, O = A.length, P, G, re, ce;
      for (so($), P = 0; P < O; ++P)
        G = A[P], re = St(G, this), x.touch0 && x.touch0[2] === G.identifier ? x.touch0[0] = re : x.touch1 && x.touch1[2] === G.identifier && (x.touch1[0] = re);
      if (G = x.that.__zoom, x.touch1) {
        var J = x.touch0[0], ne = x.touch0[1], ee = x.touch1[0], Y = x.touch1[1], W = (W = ee[0] - J[0]) * W + (W = ee[1] - J[1]) * W, U = (U = Y[0] - ne[0]) * U + (U = Y[1] - ne[1]) * U;
        G = E(G, Math.sqrt(W / U)), re = [(J[0] + ee[0]) / 2, (J[1] + ee[1]) / 2], ce = [(ne[0] + Y[0]) / 2, (ne[1] + Y[1]) / 2];
      } else if (x.touch0)
        re = x.touch0[0], ce = x.touch0[1];
      else
        return;
      x.zoom("touch", n(w(G, re, ce), x.extent, a));
    }
  }
  function q($, ...I) {
    if (this.__zooming) {
      var x = S(this, I).event($), A = $.changedTouches, O = A.length, P, G;
      for (na($), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), P = 0; P < O; ++P)
        G = A[P], x.touch0 && x.touch0[2] === G.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === G.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0)
        x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (G = St(G, this), Math.hypot(d[0] - G[0], d[1] - G[1]) < m)) {
        var re = wt(this).on("dblclick.zoom");
        re && re.apply(this, arguments);
      }
    }
  }
  return k.wheelDelta = function($) {
    return arguments.length ? (r = typeof $ == "function" ? $ : lr(+$), k) : r;
  }, k.filter = function($) {
    return arguments.length ? (e = typeof $ == "function" ? $ : lr(!!$), k) : e;
  }, k.touchable = function($) {
    return arguments.length ? (o = typeof $ == "function" ? $ : lr(!!$), k) : o;
  }, k.extent = function($) {
    return arguments.length ? (t = typeof $ == "function" ? $ : lr([[+$[0][0], +$[0][1]], [+$[1][0], +$[1][1]]]), k) : t;
  }, k.scaleExtent = function($) {
    return arguments.length ? (i[0] = +$[0], i[1] = +$[1], k) : [i[0], i[1]];
  }, k.translateExtent = function($) {
    return arguments.length ? (a[0][0] = +$[0][0], a[1][0] = +$[1][0], a[0][1] = +$[0][1], a[1][1] = +$[1][1], k) : [[a[0][0], a[0][1]], [a[1][0], a[1][1]]];
  }, k.constrain = function($) {
    return arguments.length ? (n = $, k) : n;
  }, k.duration = function($) {
    return arguments.length ? (s = +$, k) : s;
  }, k.interpolate = function($) {
    return arguments.length ? (l = $, k) : l;
  }, k.on = function() {
    var $ = c.on.apply(c, arguments);
    return $ === c ? k : $;
  }, k.clickDistance = function($) {
    return arguments.length ? (y = ($ = +$) * $, k) : Math.sqrt(y);
  }, k.tapDistance = function($) {
    return arguments.length ? (m = +$, k) : m;
  }, k;
}
var _e = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(_e || {}), ml = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(ml || {}), hn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(hn || {}), ln = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(ln || {}), Jr = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Jr || {}), wo = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(wo || {}), Xf = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Xf || {});
const g$ = ["INPUT", "SELECT", "TEXTAREA"], y$ = typeof document < "u" ? document : null;
function $s(e) {
  var t, n;
  const r = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof r?.hasAttribute == "function" ? r.hasAttribute("contenteditable") : !1, i = typeof r?.closest == "function" ? r.closest(".nokey") : null;
  return g$.includes(r?.nodeName) || o || !!i;
}
function w$(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function Ru(e, t, n, r) {
  const o = t.replace("+", `
`).replace(`

`, `
+`).split(`
`).map((a) => a.trim().toLowerCase());
  if (o.length === 1)
    return e.toLowerCase() === t.toLowerCase();
  r || n.add(e.toLowerCase());
  const i = o.every(
    (a, s) => n.has(a) && Array.from(n.values())[s] === o[s]
  );
  return r && n.delete(e.toLowerCase()), i;
}
function b$(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const r = k$(n.code, e);
    return Array.isArray(e) ? e.some((o) => Ru(n[r], o, t, n.type === "keyup")) : Ru(n[r], e, t, n.type === "keyup");
  };
}
function k$(e, t) {
  return t.includes(e) ? "code" : "key";
}
function bo(e, t) {
  const n = j(() => Pe(t?.target) ?? y$), r = ut(Pe(e) === !0);
  let o = !1;
  const i = /* @__PURE__ */ new Set();
  let a = l(Pe(e));
  Ce(
    () => Pe(e),
    (c, u) => {
      typeof u == "boolean" && typeof c != "boolean" && s(), a = l(c);
    },
    {
      immediate: !0
    }
  ), kf(["blur", "contextmenu"], s), mu(
    (...c) => a(...c),
    (c) => {
      var u, d;
      const h = Pe(t?.actInsideInputWithModifier) ?? !0, p = Pe(t?.preventDefault) ?? !1;
      if (o = w$(c), (!o || o && !h) && $s(c))
        return;
      const y = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, m = y?.nodeName === "BUTTON" || y?.nodeName === "A";
      !p && (o || !m) && c.preventDefault(), r.value = !0;
    },
    { eventName: "keydown", target: n }
  ), mu(
    (...c) => a(...c),
    (c) => {
      const u = Pe(t?.actInsideInputWithModifier) ?? !0;
      if (r.value) {
        if ((!o || o && !u) && $s(c))
          return;
        o = !1, r.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function s() {
    o = !1, i.clear(), r.value = Pe(e) === !0;
  }
  function l(c) {
    return c === null ? (s(), () => !1) : typeof c == "boolean" ? (s(), r.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? b$(c, i) : c;
  }
  return r;
}
const Kf = "vue-flow__node-desc", Zf = "vue-flow__edge-desc", _$ = "vue-flow__aria-live", Jf = ["Enter", " ", "Escape"], Vn = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function Qr(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function ei(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), r = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * r);
}
function Ei(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function jt(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function Qf(e, t) {
  return {
    x: jt(e.x, t[0][0], t[1][0]),
    y: jt(e.y, t[0][1], t[1][1])
  };
}
function Du(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function un(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function wn(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !un(e);
}
function ho(e) {
  return wn(e) && "computedPosition" in e;
}
function ur(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function $$(e) {
  return ur(e.width) && ur(e.height) && ur(e.x) && ur(e.y);
}
function E$(e, t, n) {
  const r = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: lt({
      width: 0,
      height: 0
    }),
    computedPosition: lt({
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
    data: je(e.data) ? e.data : {},
    events: lt(je(e.events) ? e.events : {})
  };
  return Object.assign(t ?? r, e, { id: e.id.toString(), parentNode: n });
}
function eh(e, t, n) {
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
    data: je(e.data) ? e.data : {},
    events: lt(je(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? i, e, { id: e.id.toString() });
}
function th(e, t, n, r) {
  const o = typeof e == "string" ? e : e.id, i = /* @__PURE__ */ new Set(), a = r === "source" ? "target" : "source";
  for (const s of n)
    s[a] === o && i.add(s[r]);
  return t.filter((s) => i.has(s.id));
}
function x$(...e) {
  if (e.length === 3) {
    const [i, a, s] = e;
    return th(i, a, s, "target");
  }
  const [t, n] = e, r = typeof t == "string" ? t : t.id;
  return n.filter((i) => un(i) && i.source === r).map((i) => n.find((a) => wn(a) && a.id === i.target));
}
function C$(...e) {
  if (e.length === 3) {
    const [i, a, s] = e;
    return th(i, a, s, "source");
  }
  const [t, n] = e, r = typeof t == "string" ? t : t.id;
  return n.filter((i) => un(i) && i.target === r).map((i) => n.find((a) => wn(a) && a.id === i.source));
}
function nh({ source: e, sourceHandle: t, target: n, targetHandle: r }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${r ?? ""}`;
}
function S$(e, t) {
  return t.some(
    (n) => un(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function No({ x: e, y: t }, { x: n, y: r, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + r
  };
}
function Io({ x: e, y: t }, { x: n, y: r, zoom: o }, i = !1, a = [1, 1]) {
  const s = {
    x: (e - n) / o,
    y: (t - r) / o
  };
  return i ? xi(s, a) : s;
}
function oh(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function ti({ x: e, y: t, width: n, height: r }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + r
  };
}
function rh({ x: e, y: t, x2: n, y2: r }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: r - t
  };
}
function N$(e, t) {
  return rh(oh(ti(e), ti(t)));
}
function gl(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    t = oh(
      t,
      ti({
        ...r.computedPosition,
        ...r.dimensions
      })
    );
  }
  return rh(t);
}
function ih(e, t, n = { x: 0, y: 0, zoom: 1 }, r = !1, o = !1) {
  const i = {
    ...Io(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, a = [];
  for (const s of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = s, d = l.width ?? s.width ?? null, h = l.height ?? s.height ?? null;
    if (o && !c || u)
      continue;
    const p = ei(i, Qr(s)), v = d === null || h === null, y = r && p > 0, m = (d ?? 0) * (h ?? 0);
    (v || y || p >= m || s.dragging) && a.push(s);
  }
  return a;
}
function pn(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const r of e)
      n.add(r.id);
  return t.filter((r) => n.has(r.source) || n.has(r.target));
}
function An(e, t) {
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
  return Ho(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function I$(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const r = An(e, n), o = An(e, t);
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
    const r = An(e.top ?? e.y ?? 0, n), o = An(e.bottom ?? e.y ?? 0, n), i = An(e.left ?? e.x ?? 0, t), a = An(e.right ?? e.x ?? 0, t);
    return { top: r, right: a, bottom: o, left: i, x: i + a, y: r + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function M$(e, t, n, r, o, i) {
  const { x: a, y: s } = No(e, { x: t, y: n, zoom: r }), { x: l, y: c } = No(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: r
    }
  ), u = o - l, d = i - c;
  return {
    left: Math.floor(a),
    top: Math.floor(s),
    right: Math.floor(u),
    bottom: Math.floor(d)
  };
}
function Pu(e, t, n, r, o, i = 0.1) {
  const a = I$(i, t, n), s = (t - a.x) / e.width, l = (n - a.y) / e.height, c = Math.min(s, l), u = jt(c, r, o), d = e.x + e.width / 2, h = e.y + e.height / 2, p = t / 2 - d * u, v = n / 2 - h * u, y = M$(e, p, v, u, t, n), m = {
    left: Math.min(y.left - a.left, 0),
    top: Math.min(y.top - a.top, 0),
    right: Math.min(y.right - a.right, 0),
    bottom: Math.min(y.bottom - a.bottom, 0)
  };
  return {
    x: p - m.left + m.right,
    y: v - m.top + m.bottom,
    zoom: u
  };
}
function T$(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function ah(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : ah(n, t) : !1;
}
function Mo(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((r) => `${r}=${e[r]}`).join("&")}`;
}
function Es(e) {
  const t = e.ctrlKey && To() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function Lu(e, t, n) {
  return e < t ? jt(Math.abs(e - t), 1, t) / t : e > n ? -jt(Math.abs(e - n), 1, t) / t : 0;
}
function sh(e, t, n = 15, r = 40) {
  const o = Lu(e.x, r, t.width - r) * n, i = Lu(e.y, r, t.height - r) * n;
  return [o, i];
}
function oa(e, t) {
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
          const a = Number(o.width.replace("px", ""));
          o.width = `${a + i}px`;
        } else
          o.width += i;
        e.position.x = 0;
      }
      if (e.position.y < 0) {
        const i = Math.abs(e.position.y);
        if (t.position.y = t.position.y - i, typeof o.height == "string") {
          const a = Number(o.height.replace("px", ""));
          o.height = `${a + i}px`;
        } else
          o.height += i;
        e.position.y = 0;
      }
      t.dimensions.width = Number(o.width.toString().replace("px", "")), t.dimensions.height = Number(o.height.toString().replace("px", "")), typeof t.style == "function" ? t.style = (i) => {
        const a = t.style;
        return {
          ...a(i),
          ...o
        };
      } : t.style = {
        ...t.style,
        ...o
      };
    }
  }
}
function Vu(e, t) {
  var n, r;
  const o = e.filter((a) => a.type === "add" || a.type === "remove");
  for (const a of o)
    if (a.type === "add")
      t.findIndex((l) => l.id === a.item.id) === -1 && t.push(a.item);
    else if (a.type === "remove") {
      const s = t.findIndex((l) => l.id === a.id);
      s !== -1 && t.splice(s, 1);
    }
  const i = t.map((a) => a.id);
  for (const a of t)
    for (const s of e)
      if (s.id === a.id)
        switch (s.type) {
          case "select":
            a.selected = s.selected;
            break;
          case "position":
            if (ho(a) && (typeof s.position < "u" && (a.position = s.position), typeof s.dragging < "u" && (a.dragging = s.dragging), a.expandParent && a.parentNode)) {
              const l = t[i.indexOf(a.parentNode)];
              l && ho(l) && oa(a, l);
            }
            break;
          case "dimensions":
            if (ho(a) && (typeof s.dimensions < "u" && (a.dimensions = s.dimensions), typeof s.updateStyle < "u" && s.updateStyle && (a.style = {
              ...a.style || {},
              width: `${(n = s.dimensions) == null ? void 0 : n.width}px`,
              height: `${(r = s.dimensions) == null ? void 0 : r.height}px`
            }), typeof s.resizing < "u" && (a.resizing = s.resizing), a.expandParent && a.parentNode)) {
              const l = t[i.indexOf(a.parentNode)];
              l && ho(l) && (!!l.dimensions.width && !!l.dimensions.height ? oa(a, l) : Fe(() => {
                oa(a, l);
              }));
            }
            break;
        }
  return t;
}
function en(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Bu(e) {
  return {
    item: e,
    type: "add"
  };
}
function zu(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Fu(e, t, n, r, o) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: r || null,
    targetHandle: o || null,
    type: "remove"
  };
}
function nn(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const r = [];
  for (const [o, i] of e) {
    const a = t.has(o);
    !(i.selected === void 0 && !a) && i.selected !== a && (n && (i.selected = a), r.push(en(i.id, a)));
  }
  return r;
}
const Hu = () => {
};
function we(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Hu, r = () => !1;
  const o = () => t.size > 0 || r(), i = (h) => {
    n = h;
  }, a = () => {
    n = Hu;
  }, s = (h) => {
    r = h;
  }, l = () => {
    r = () => !1;
  }, c = (h) => {
    t.delete(h);
  };
  return {
    on: (h) => {
      t.add(h);
      const p = () => c(h);
      return $o(p), { off: p };
    },
    off: c,
    trigger: (h) => {
      const p = [n];
      return o() ? p.push(...t) : e && p.push(e), Promise.allSettled(p.map((v) => v(h)));
    },
    hasListeners: o,
    listeners: t,
    setEmitter: i,
    removeEmitter: a,
    setHasEmitListeners: s,
    removeHasEmitListeners: l
  };
}
function Uu(e, t, n) {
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
function A$(e, t, n, r) {
  var o, i;
  const a = /* @__PURE__ */ new Map();
  for (const [s, l] of e)
    (l.selected || l.id === r) && (!l.parentNode || !ah(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(s) && a.set(s, {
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
  return Array.from(a.values());
}
function ra({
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
function O$(e, t, n) {
  const [r, o, i, a] = typeof e != "string" ? lh(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + a, n.computedPosition.y + r],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - i
    ]
  ] : !1;
}
function R$(e, t, n, r) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && r && e.dimensions.width && e.dimensions.height) {
      const i = O$(o, e, r);
      i && (o = i);
    } else
      t(new Qe(Ke.NODE_EXTENT_INVALID, e.id)), o = n;
  else if (Array.isArray(o)) {
    const i = r?.computedPosition.x || 0, a = r?.computedPosition.y || 0;
    o = [
      [o[0][0] + i, o[0][1] + a],
      [o[1][0] + i, o[1][1] + a]
    ];
  } else if (o !== "parent" && o?.range && Array.isArray(o.range)) {
    const [i, a, s, l] = lh(o.padding), c = r?.computedPosition.x || 0, u = r?.computedPosition.y || 0;
    o = [
      [o.range[0][0] + c + l, o.range[0][1] + u + i],
      [o.range[1][0] + c - a, o.range[1][1] + u - s]
    ];
  }
  return o === "parent" ? [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
  ] : o;
}
function D$({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function yl(e, t, n, r, o) {
  const i = D$(e.dimensions, R$(e, n, r, o)), a = Qf(t, i);
  return {
    position: {
      x: a.x - (o?.computedPosition.x || 0),
      y: a.y - (o?.computedPosition.y || 0)
    },
    computedPosition: a
  };
}
function Yn(e, t, n = _e.Left, r = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, i = (t?.y ?? 0) + e.computedPosition.y, { width: a, height: s } = t ?? B$(e);
  if (r)
    return { x: o + a / 2, y: i + s / 2 };
  switch (t?.position ?? n) {
    case _e.Top:
      return { x: o + a / 2, y: i };
    case _e.Right:
      return { x: o + a, y: i + s / 2 };
    case _e.Bottom:
      return { x: o + a / 2, y: i + s };
    case _e.Left:
      return { x: o, y: i + s / 2 };
  }
}
function qu(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function P$({
  sourcePos: e,
  targetPos: t,
  sourceWidth: n,
  sourceHeight: r,
  targetWidth: o,
  targetHeight: i,
  width: a,
  height: s,
  viewport: l
}) {
  const c = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + o),
    y2: Math.max(e.y + r, t.y + i)
  };
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const u = ti({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: a / l.zoom,
    height: s / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), h = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * h) > 0;
}
function L$(e, t, n = !1) {
  const r = typeof e.zIndex == "number";
  let o = r ? e.zIndex : 0;
  const i = t(e.source), a = t(e.target);
  return !i || !a ? 0 : (n && (o = r ? e.zIndex : Math.max(i.computedPosition.z || 0, a.computedPosition.z || 0)), o);
}
var Ke = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(Ke || {});
const Wu = {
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
class Qe extends Error {
  constructor(t, ...n) {
    var r;
    super((r = Wu[t]) == null ? void 0 : r.call(Wu, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function wl(e) {
  return "clientX" in e;
}
function V$(e) {
  return "sourceEvent" in e;
}
function Mt(e, t) {
  const n = wl(e);
  let r, o;
  return n ? (r = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (r = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (r = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (r = 0, o = 0), {
    x: r - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const To = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function B$(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function xi(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const z$ = () => !0;
function ia(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function F$(e, t, n) {
  const r = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const i of t.values())
    ei(o, Qr(i)) > 0 && r.push(i);
  return r;
}
const H$ = 250;
function U$(e, t, n, r) {
  var o, i;
  let a = [], s = Number.POSITIVE_INFINITY;
  const l = F$(e, n, t + H$);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((i = c.handleBounds) == null ? void 0 : i.target) ?? []];
    for (const d of u) {
      if (r.nodeId === d.nodeId && r.type === d.type && r.id === d.id)
        continue;
      const { x: h, y: p } = Yn(c, d, d.position, !0), v = Math.sqrt((h - e.x) ** 2 + (p - e.y) ** 2);
      v > t || (v < s ? (a = [{ ...d, x: h, y: p }], s = v) : v === s && a.push({ ...d, x: h, y: p }));
    }
  }
  if (!a.length)
    return null;
  if (a.length > 1) {
    const c = r.type === "source" ? "target" : "source";
    return a.find((u) => u.type === c) ?? a[0];
  }
  return a[0];
}
function Gu(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: r,
  fromHandleId: o,
  fromType: i,
  doc: a,
  lib: s,
  flowId: l,
  isValidConnection: c = z$
}, u, d, h, p) {
  const v = i === "target", y = t ? a.querySelector(`.${s}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: m, y: k } = Mt(e), E = a.elementFromPoint(m, k), w = E?.classList.contains(`${s}-flow__handle`) ? E : y, b = {
    handleDomNode: w,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (w) {
    const C = uh(void 0, w), S = w.getAttribute("data-nodeid"), V = w.getAttribute("data-handleid"), T = w.classList.contains("connectable"), D = w.classList.contains("connectableend");
    if (!S || !C)
      return b;
    const R = {
      source: v ? S : r,
      sourceHandle: v ? V : o,
      target: v ? r : S,
      targetHandle: v ? o : V
    };
    b.connection = R;
    const M = T && D && (n === ln.Strict ? v && C === "source" || !v && C === "target" : S !== r || V !== o);
    b.isValid = M && c(R, {
      nodes: d,
      edges: u,
      sourceNode: h(R.source),
      targetNode: h(R.target)
    }), b.toHandle = ch(S, C, V, p, n, !0);
  }
  return b;
}
function uh(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function q$(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function W$(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function ch(e, t, n, r, o, i = !1) {
  var a, s, l;
  const c = r.get(e);
  if (!c)
    return null;
  const u = o === ln.Strict ? (a = c.handleBounds) == null ? void 0 : a[t] : [...((s = c.handleBounds) == null ? void 0 : s.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((h) => h.id === n) : u?.[0]) ?? null;
  return d && i ? { ...d, ...Yn(c, d, d.position, !0) } : d;
}
const xs = {
  [_e.Left]: _e.Right,
  [_e.Right]: _e.Left,
  [_e.Top]: _e.Bottom,
  [_e.Bottom]: _e.Top
}, G$ = ["production", "prod"];
function Ho(e, ...t) {
  dh() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function dh() {
  return !G$.includes("production");
}
function Yu(e, t, n, r, o) {
  const i = t.querySelectorAll(`.vue-flow__handle.${e}`);
  return i?.length ? Array.from(i).map((a) => {
    const s = a.getBoundingClientRect();
    return {
      id: a.getAttribute("data-handleid"),
      type: e,
      nodeId: o,
      position: a.getAttribute("data-handlepos"),
      x: (s.left - n.left) / r,
      y: (s.top - n.top) / r,
      ...Ei(a)
    };
  }) : null;
}
function Cs(e, t, n, r, o, i = !1, a) {
  o.value = !1, e.selected ? (i || e.selected && t) && (r([e]), Fe(() => {
    a.blur();
  })) : n([e]);
}
function je(e) {
  return typeof f(e) < "u";
}
function Y$(e, t, n, r) {
  if (!e || !e.source || !e.target)
    return n(new Qe(Ke.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return un(e) ? o = e : o = {
    ...e,
    id: nh(e)
  }, o = eh(o, void 0, r), S$(o, t) ? !1 : o;
}
function j$(e, t, n, r, o) {
  if (!t.source || !t.target)
    return o(new Qe(Ke.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new Qe(Ke.EDGE_NOT_FOUND, e.id)), !1;
  const { id: i, ...a } = e;
  return {
    ...a,
    id: r ? nh(t) : i,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function ju(e, t, n) {
  const r = {}, o = [];
  for (let i = 0; i < e.length; ++i) {
    const a = e[i];
    if (!wn(a)) {
      n(
        new Qe(Ke.NODE_INVALID, a?.id) || `[ID UNKNOWN|INDEX ${i}]`
      );
      continue;
    }
    const s = E$(a, t(a.id), a.parentNode);
    a.parentNode && (r[a.parentNode] = !0), o[i] = s;
  }
  for (const i of o) {
    const a = t(i.parentNode) || o.find((s) => s.id === i.parentNode);
    i.parentNode && !a && n(new Qe(Ke.NODE_MISSING_PARENT, i.id, i.parentNode)), (i.parentNode || r[i.id]) && (r[i.id] && (i.isParent = !0), a && (a.isParent = !0));
  }
  return o;
}
function Xu(e, t, n, r, o, i) {
  let a = o;
  const s = r.get(a) || /* @__PURE__ */ new Map();
  r.set(a, s.set(n, t)), a = `${o}-${e}`;
  const l = r.get(a) || /* @__PURE__ */ new Map();
  if (r.set(a, l.set(n, t)), i) {
    a = `${o}-${e}-${i}`;
    const c = r.get(a) || /* @__PURE__ */ new Map();
    r.set(a, c.set(n, t));
  }
}
function aa(e, t, n) {
  e.clear();
  for (const r of n) {
    const { source: o, target: i, sourceHandle: a = null, targetHandle: s = null } = r, l = { edgeId: r.id, source: o, target: i, sourceHandle: a, targetHandle: s }, c = `${o}-${a}--${i}-${s}`, u = `${i}-${s}--${o}-${a}`;
    Xu("source", l, u, e, o, a), Xu("target", l, c, e, i, s);
  }
}
function Ku(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function sa(e, t, n, r, o, i, a, s) {
  const l = [];
  for (const c of e) {
    const u = un(c) ? c : Y$(c, s, o, i);
    if (!u)
      continue;
    const d = n(u.source), h = n(u.target);
    if (!d || !h) {
      o(new Qe(Ke.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new Qe(Ke.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!h) {
      o(new Qe(Ke.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: s,
      nodes: a,
      sourceNode: d,
      targetNode: h
    })) {
      o(new Qe(Ke.EDGE_INVALID, u.id));
      continue;
    }
    const p = r(u.id);
    l.push({
      ...eh(u, p, i),
      sourceNode: d,
      targetNode: h
    });
  }
  return l;
}
const Zu = Symbol("vueFlow"), bl = Symbol("nodeId"), fh = Symbol("nodeRef"), X$ = Symbol("edgeId"), K$ = Symbol("edgeRef"), Ci = Symbol("slots");
function hh(e) {
  const {
    vueFlowRef: t,
    snapToGrid: n,
    snapGrid: r,
    noDragClassName: o,
    nodeLookup: i,
    nodeExtent: a,
    nodeDragThreshold: s,
    viewport: l,
    autoPanOnNodeDrag: c,
    autoPanSpeed: u,
    nodesDraggable: d,
    panBy: h,
    findNode: p,
    multiSelectionActive: v,
    nodesSelectionActive: y,
    selectNodesOnDrag: m,
    removeSelectedElements: k,
    addSelectedNodes: E,
    updateNodePositions: w,
    emits: b
  } = Be(), { onStart: C, onDrag: S, onStop: V, onClick: T, el: D, disabled: R, id: B, selectable: M, dragHandle: q } = e, $ = ut(!1);
  let I = [], x, A = null, O = { x: void 0, y: void 0 }, P = { x: 0, y: 0 }, G = null, re = !1, ce = !1, J = 0, ne = !1;
  const ee = ph(), Y = ({ x: ye, y: ke }) => {
    O = { x: ye, y: ke };
    let H = !1;
    if (I = I.map((z) => {
      const F = { x: ye - z.distance.x, y: ke - z.distance.y }, { computedPosition: Q } = yl(
        z,
        n.value ? xi(F, r.value) : F,
        b.error,
        a.value,
        z.parentNode ? p(z.parentNode) : void 0
      );
      return H = H || z.position.x !== Q.x || z.position.y !== Q.y, z.position = Q, z;
    }), ce = ce || H, !!H && (w(I, !0, !0), $.value = !0, G)) {
      const [z, F] = ra({
        id: B,
        dragItems: I,
        findNode: p
      });
      S({ event: G, node: z, nodes: F });
    }
  }, W = () => {
    if (!A)
      return;
    const [ye, ke] = sh(P, A, u.value);
    if (ye !== 0 || ke !== 0) {
      const H = {
        x: (O.x ?? 0) - ye / l.value.zoom,
        y: (O.y ?? 0) - ke / l.value.zoom
      };
      h({ x: ye, y: ke }) && Y(H);
    }
    J = requestAnimationFrame(W);
  }, U = (ye, ke) => {
    re = !0;
    const H = p(B);
    !m.value && !v.value && H && (H.selected || k()), H && Pe(M) && m.value && Cs(
      H,
      v.value,
      E,
      k,
      y,
      !1,
      ke
    );
    const z = ee(ye.sourceEvent);
    if (O = z, I = A$(i.value, d.value, z, B), I.length) {
      const [F, Q] = ra({
        id: B,
        dragItems: I,
        findNode: p
      });
      C({ event: ye.sourceEvent, node: F, nodes: Q });
    }
  }, se = (ye, ke) => {
    var H;
    ye.sourceEvent.type === "touchmove" && ye.sourceEvent.touches.length > 1 || (ce = !1, s.value === 0 && U(ye, ke), O = ee(ye.sourceEvent), A = ((H = t.value) == null ? void 0 : H.getBoundingClientRect()) || null, P = Mt(ye.sourceEvent, A));
  }, ge = (ye, ke) => {
    const H = ee(ye.sourceEvent);
    if (!ne && re && c.value && (ne = !0, W()), !re) {
      const z = H.xSnapped - (O.x ?? 0), F = H.ySnapped - (O.y ?? 0);
      Math.sqrt(z * z + F * F) > s.value && U(ye, ke);
    }
    (O.x !== H.xSnapped || O.y !== H.ySnapped) && I.length && re && (G = ye.sourceEvent, P = Mt(ye.sourceEvent, A), Y(H));
  }, Me = (ye) => {
    let ke = !1;
    if (!re && !$.value && !v.value) {
      const H = ye.sourceEvent, z = ee(H), F = z.xSnapped - (O.x ?? 0), Q = z.ySnapped - (O.y ?? 0), oe = Math.sqrt(F * F + Q * Q);
      oe !== 0 && oe <= s.value && (T?.(H), ke = !0);
    }
    if (I.length && !ke) {
      ce && (w(I, !1, !1), ce = !1);
      const [H, z] = ra({
        id: B,
        dragItems: I,
        findNode: p
      });
      V({ event: ye.sourceEvent, node: H, nodes: z });
    }
    I = [], $.value = !1, ne = !1, re = !1, O = { x: void 0, y: void 0 }, cancelAnimationFrame(J);
  };
  return Ce([() => Pe(R), D], ([ye, ke], H, z) => {
    if (ke) {
      const F = wt(ke);
      ye || (x = $k().on("start", (Q) => se(Q, ke)).on("drag", (Q) => ge(Q, ke)).on("end", (Q) => Me(Q)).filter((Q) => {
        const oe = Q.target, pe = Pe(q);
        return !Q.button && (!o.value || !Uu(oe, `.${o.value}`, ke) && (!pe || Uu(oe, pe, ke)));
      }), F.call(x)), z(() => {
        F.on(".drag", null), x && (x.on("start", null), x.on("drag", null), x.on("end", null));
      });
    }
  }), $;
}
function Z$() {
  return {
    doubleClick: we(),
    click: we(),
    mouseEnter: we(),
    mouseMove: we(),
    mouseLeave: we(),
    contextMenu: we(),
    updateStart: we(),
    update: we(),
    updateEnd: we()
  };
}
function J$(e, t) {
  const n = Z$();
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
function ph() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: r } = Be();
  return (o) => {
    var i;
    const a = ((i = r.value) == null ? void 0 : i.getBoundingClientRect()) ?? { left: 0, top: 0 }, s = V$(o) ? o.sourceEvent : o, { x: l, y: c } = Mt(s, a), u = Io({ x: l, y: c }, e.value), { x: d, y: h } = n.value ? xi(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: h,
      ...u
    };
  };
}
function cr() {
  return !0;
}
function vh({
  handleId: e,
  nodeId: t,
  type: n,
  isValidConnection: r,
  edgeUpdaterType: o,
  onEdgeUpdate: i,
  onEdgeUpdateEnd: a
}) {
  const {
    id: s,
    vueFlowRef: l,
    connectionMode: c,
    connectionRadius: u,
    connectOnClick: d,
    connectionClickStartHandle: h,
    nodesConnectable: p,
    autoPanOnConnect: v,
    autoPanSpeed: y,
    findNode: m,
    panBy: k,
    startConnection: E,
    updateConnection: w,
    endConnection: b,
    emits: C,
    viewport: S,
    edges: V,
    nodes: T,
    isValidConnection: D,
    nodeLookup: R
  } = Be();
  let B = null, M = !1, q = null;
  function $(x) {
    var A;
    const O = Pe(n) === "target", P = wl(x), G = Du(x.target), re = x.currentTarget;
    if (re && (P && x.button === 0 || !P)) {
      let ce = function($e) {
        H = Mt($e, Me), Y = U$(
          Io(H, S.value, !1, [1, 1]),
          u.value,
          R.value,
          Q
        ), z || (F(), z = !0);
        const Se = Gu(
          $e,
          {
            handle: Y,
            connectionMode: c.value,
            fromNodeId: Pe(t),
            fromHandleId: Pe(e),
            fromType: O ? "target" : "source",
            isValidConnection: ee,
            doc: G,
            lib: "vue",
            flowId: s,
            nodeLookup: R.value
          },
          V.value,
          T.value,
          m,
          R.value
        );
        q = Se.handleDomNode, B = Se.connection, M = W$(!!Y, Se.isValid);
        const Ae = {
          // from stays the same
          ...Ee,
          isValid: M,
          to: Se.toHandle && M ? No({ x: Se.toHandle.x, y: Se.toHandle.y }, S.value) : H,
          toHandle: Se.toHandle,
          toPosition: M && Se.toHandle ? Se.toHandle.position : xs[Q.position],
          toNode: Se.toHandle ? R.value.get(Se.toHandle.nodeId) : null
        };
        if (M && Y && Ee?.toHandle && Ae.toHandle && Ee.toHandle.type === Ae.toHandle.type && Ee.toHandle.nodeId === Ae.toHandle.nodeId && Ee.toHandle.id === Ae.toHandle.id && Ee.to.x === Ae.to.x && Ee.to.y === Ae.to.y)
          return;
        const De = Y ?? Se.toHandle;
        if (w(
          De && M ? No(
            {
              x: De.x,
              y: De.y
            },
            S.value
          ) : H,
          De,
          q$(!!De, M)
        ), Ee = Ae, !Y && !M && !q)
          return ia(ke);
        B && B.source !== B.target && q && (ia(ke), ke = q, q.classList.add("connecting", "vue-flow__handle-connecting"), q.classList.toggle("valid", !!M), q.classList.toggle("vue-flow__handle-valid", !!M));
      }, J = function($e) {
        "touches" in $e && $e.touches.length > 0 || ((Y || q) && B && M && (i ? i($e, B) : C.connect(B)), C.connectEnd($e), o && a?.($e), ia(ke), cancelAnimationFrame(W), b($e), z = !1, M = !1, B = null, q = null, G.removeEventListener("mousemove", ce), G.removeEventListener("mouseup", J), G.removeEventListener("touchmove", ce), G.removeEventListener("touchend", J));
      };
      const ne = m(Pe(t));
      let ee = Pe(r) || D.value || cr;
      !ee && ne && (ee = (O ? ne.isValidSourcePos : ne.isValidTargetPos) || cr);
      let Y, W = 0;
      const { x: U, y: se } = Mt(x), ge = uh(Pe(o), re), Me = (A = l.value) == null ? void 0 : A.getBoundingClientRect();
      if (!Me || !ge)
        return;
      const ye = ch(Pe(t), ge, Pe(e), R.value, c.value);
      if (!ye)
        return;
      let ke, H = Mt(x, Me), z = !1;
      const F = () => {
        if (!v.value)
          return;
        const [$e, Se] = sh(H, Me, y.value);
        k({ x: $e, y: Se }), W = requestAnimationFrame(F);
      }, Q = {
        ...ye,
        nodeId: Pe(t),
        type: ge,
        position: ye.position
      }, oe = R.value.get(Pe(t)), me = {
        inProgress: !0,
        isValid: null,
        from: Yn(oe, Q, _e.Left, !0),
        fromHandle: Q,
        fromPosition: Q.position,
        fromNode: oe,
        to: H,
        toHandle: null,
        toPosition: xs[Q.position],
        toNode: null
      };
      E(
        {
          nodeId: Pe(t),
          id: Pe(e),
          type: ge,
          position: re?.getAttribute("data-handlepos") || _e.Top,
          ...H
        },
        {
          x: U - Me.left,
          y: se - Me.top
        }
      ), C.connectStart({ event: x, nodeId: Pe(t), handleId: Pe(e), handleType: ge });
      let Ee = me;
      G.addEventListener("mousemove", ce), G.addEventListener("mouseup", J), G.addEventListener("touchmove", ce), G.addEventListener("touchend", J);
    }
  }
  function I(x) {
    var A, O;
    if (!d.value)
      return;
    const P = Pe(n) === "target";
    if (!h.value) {
      C.clickConnectStart({ event: x, nodeId: Pe(t), handleId: Pe(e) }), E(
        {
          nodeId: Pe(t),
          type: Pe(n),
          id: Pe(e),
          position: _e.Top,
          ...Mt(x)
        },
        void 0,
        !0
      );
      return;
    }
    let G = Pe(r) || D.value || cr;
    const re = m(Pe(t));
    if (!G && re && (G = (P ? re.isValidSourcePos : re.isValidTargetPos) || cr), re && (typeof re.connectable > "u" ? p.value : re.connectable) === !1)
      return;
    const ce = Du(x.target), J = Gu(
      x,
      {
        handle: {
          nodeId: Pe(t),
          id: Pe(e),
          type: Pe(n),
          position: _e.Top,
          ...Mt(x)
        },
        connectionMode: c.value,
        fromNodeId: h.value.nodeId,
        fromHandleId: h.value.id ?? null,
        fromType: h.value.type,
        isValidConnection: G,
        doc: ce,
        lib: "vue",
        flowId: s,
        nodeLookup: R.value
      },
      V.value,
      T.value,
      m,
      R.value
    ), ne = ((A = J.connection) == null ? void 0 : A.source) === ((O = J.connection) == null ? void 0 : O.target);
    J.isValid && J.connection && !ne && C.connect(J.connection), C.clickConnectEnd(x), b(x, !0);
  }
  return {
    handlePointerDown: $,
    handleClick: I
  };
}
function Q$() {
  return Kt(bl, "");
}
function mh(e) {
  const t = e ?? Q$() ?? "", n = Kt(fh, K(null)), { findNode: r, edges: o, emits: i } = Be(), a = r(t);
  return a || i.error(new Qe(Ke.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: a,
    parentNode: j(() => r(a.parentNode)),
    connectedEdges: j(() => pn([a], o.value))
  };
}
function eE() {
  return {
    doubleClick: we(),
    click: we(),
    mouseEnter: we(),
    mouseMove: we(),
    mouseLeave: we(),
    contextMenu: we(),
    dragStart: we(),
    drag: we(),
    dragStop: we()
  };
}
function tE(e, t) {
  const n = eE();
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
function gh() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: r, snapGrid: o, snapToGrid: i, nodesDraggable: a, emits: s } = Be();
  return (l, c = !1) => {
    const u = i.value ? o.value[0] : 5, d = i.value ? o.value[1] : 5, h = c ? 4 : 1, p = l.x * u * h, v = l.y * d * h, y = [];
    for (const m of e.value)
      if (m.draggable || a && typeof m.draggable > "u") {
        const k = { x: m.computedPosition.x + p, y: m.computedPosition.y + v }, { position: E } = yl(
          m,
          k,
          s.error,
          t.value,
          m.parentNode ? r(m.parentNode) : void 0
        );
        y.push({
          id: m.id,
          position: E,
          from: m.position,
          distance: { x: l.x, y: l.y },
          dimensions: m.dimensions
        });
      }
    n(y, !0, !1);
  };
}
const dr = 0.1, nE = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function Qt() {
  return Ho("Viewport not initialized yet."), Promise.resolve(!1);
}
const oE = {
  zoomIn: Qt,
  zoomOut: Qt,
  zoomTo: Qt,
  fitView: Qt,
  setCenter: Qt,
  fitBounds: Qt,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: Qt,
  setTransform: Qt,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function rE(e) {
  function t(r, o) {
    return new Promise((i) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? yo : xr).scaleBy(
        la(e.d3Selection, o?.duration, o?.ease, () => {
          i(!0);
        }),
        r
      ) : i(!1);
    });
  }
  function n(r, o, i, a) {
    return new Promise((s) => {
      var l;
      const { x: c, y: u } = Qf({ x: -r, y: -o }, e.translateExtent), d = Gn.translate(-c, -u).scale(i);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(a?.interpolate === "linear" ? yo : xr).transform(
        la(e.d3Selection, a?.duration, a?.ease, () => {
          s(!0);
        }),
        d
      ) : s(!1);
    });
  }
  return j(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (o) => t(1.2, o),
    zoomOut: (o) => t(1 / 1.2, o),
    zoomTo: (o, i) => new Promise((a) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(i?.interpolate === "linear" ? yo : xr).scaleTo(
        la(e.d3Selection, i?.duration, i?.ease, () => {
          a(!0);
        }),
        o
      ) : a(!1);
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
      padding: dr,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var i, a;
      const s = [];
      for (const h of e.nodes)
        h.dimensions.width && h.dimensions.height && (o?.includeHiddenNodes || !h.hidden) && (!((i = o.nodes) != null && i.length) || (a = o.nodes) != null && a.length && o.nodes.includes(h.id)) && s.push(h);
      if (!s.length)
        return Promise.resolve(!1);
      const l = gl(s), { x: c, y: u, zoom: d } = Pu(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? dr
      );
      return n(c, u, d, o);
    },
    setCenter: (o, i, a) => {
      const s = typeof a?.zoom < "u" ? a.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * s, c = e.dimensions.height / 2 - i * s;
      return n(l, c, s, a);
    },
    fitBounds: (o, i = { padding: dr }) => {
      const { x: a, y: s, zoom: l } = Pu(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        i.padding ?? dr
      );
      return n(a, s, l, i);
    },
    project: (o) => Io(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: a } = e.vueFlowRef.getBoundingClientRect(), s = {
          x: o.x - i,
          y: o.y - a
        };
        return Io(s, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: i, y: a } = e.vueFlowRef.getBoundingClientRect(), s = {
          x: o.x + i,
          y: o.y + a
        };
        return No(s, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : oE);
}
function la(e, t = 0, n = nE, r = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || r(), o ? e.transition().duration(t).ease(n).on("end", r) : e;
}
function iE(e, t, n) {
  const r = Hd(!0);
  return r.run(() => {
    const o = () => {
      r.run(() => {
        let y, m, k = !!(n.nodes.value.length || n.edges.value.length);
        y = Tn([e.modelValue, () => {
          var E, w;
          return (w = (E = e.modelValue) == null ? void 0 : E.value) == null ? void 0 : w.length;
        }], ([E]) => {
          E && Array.isArray(E) && (m?.pause(), n.setElements(E), !m && !k && E.length ? k = !0 : m?.resume());
        }), m = Tn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([E, w]) => {
            var b;
            (b = e.modelValue) != null && b.value && Array.isArray(e.modelValue.value) && (y?.pause(), e.modelValue.value = [...E, ...w], Fe(() => {
              y?.resume();
            }));
          },
          { immediate: k }
        ), _r(() => {
          y?.stop(), m?.stop();
        });
      });
    }, i = () => {
      r.run(() => {
        let y, m, k = !!n.nodes.value.length;
        y = Tn([e.nodes, () => {
          var E, w;
          return (w = (E = e.nodes) == null ? void 0 : E.value) == null ? void 0 : w.length;
        }], ([E]) => {
          E && Array.isArray(E) && (m?.pause(), n.setNodes(E), !m && !k && E.length ? k = !0 : m?.resume());
        }), m = Tn(
          [n.nodes, () => n.nodes.value.length],
          ([E]) => {
            var w;
            (w = e.nodes) != null && w.value && Array.isArray(e.nodes.value) && (y?.pause(), e.nodes.value = [...E], Fe(() => {
              y?.resume();
            }));
          },
          { immediate: k }
        ), _r(() => {
          y?.stop(), m?.stop();
        });
      });
    }, a = () => {
      r.run(() => {
        let y, m, k = !!n.edges.value.length;
        y = Tn([e.edges, () => {
          var E, w;
          return (w = (E = e.edges) == null ? void 0 : E.value) == null ? void 0 : w.length;
        }], ([E]) => {
          E && Array.isArray(E) && (m?.pause(), n.setEdges(E), !m && !k && E.length ? k = !0 : m?.resume());
        }), m = Tn(
          [n.edges, () => n.edges.value.length],
          ([E]) => {
            var w;
            (w = e.edges) != null && w.value && Array.isArray(e.edges.value) && (y?.pause(), e.edges.value = [...E], Fe(() => {
              y?.resume();
            }));
          },
          { immediate: k }
        ), _r(() => {
          y?.stop(), m?.stop();
        });
      });
    }, s = () => {
      r.run(() => {
        Ce(
          () => t.maxZoom,
          () => {
            t.maxZoom && je(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, l = () => {
      r.run(() => {
        Ce(
          () => t.minZoom,
          () => {
            t.minZoom && je(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      r.run(() => {
        Ce(
          () => t.translateExtent,
          () => {
            t.translateExtent && je(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, u = () => {
      r.run(() => {
        Ce(
          () => t.nodeExtent,
          () => {
            t.nodeExtent && je(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, d = () => {
      r.run(() => {
        Ce(
          () => t.applyDefault,
          () => {
            je(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, h = () => {
      r.run(() => {
        const y = async (m) => {
          let k = m;
          typeof t.autoConnect == "function" && (k = await t.autoConnect(m)), k !== !1 && n.addEdges([k]);
        };
        Ce(
          () => t.autoConnect,
          () => {
            je(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ce(
          n.autoConnect,
          (m, k, E) => {
            m ? n.onConnect(y) : n.hooks.value.connect.off(y), E(() => {
              n.hooks.value.connect.off(y);
            });
          },
          { immediate: !0 }
        );
      });
    }, p = () => {
      const y = [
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
        const k = m;
        if (!y.includes(k)) {
          const E = Re(() => t[k]), w = n[k];
          Ks(w) && r.run(() => {
            Ce(
              E,
              (b) => {
                je(b) && (w.value = b);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      o(), i(), a(), l(), s(), c(), u(), d(), h(), p();
    })();
  }), () => r.stop();
}
function aE() {
  return {
    edgesChange: we(),
    nodesChange: we(),
    nodeDoubleClick: we(),
    nodeClick: we(),
    nodeMouseEnter: we(),
    nodeMouseMove: we(),
    nodeMouseLeave: we(),
    nodeContextMenu: we(),
    nodeDragStart: we(),
    nodeDrag: we(),
    nodeDragStop: we(),
    nodesInitialized: we(),
    miniMapNodeClick: we(),
    miniMapNodeDoubleClick: we(),
    miniMapNodeMouseEnter: we(),
    miniMapNodeMouseMove: we(),
    miniMapNodeMouseLeave: we(),
    connect: we(),
    connectStart: we(),
    connectEnd: we(),
    clickConnectStart: we(),
    clickConnectEnd: we(),
    paneReady: we(),
    init: we(),
    move: we(),
    moveStart: we(),
    moveEnd: we(),
    selectionDragStart: we(),
    selectionDrag: we(),
    selectionDragStop: we(),
    selectionContextMenu: we(),
    selectionStart: we(),
    selectionEnd: we(),
    viewportChangeStart: we(),
    viewportChange: we(),
    viewportChangeEnd: we(),
    paneScroll: we(),
    paneClick: we(),
    paneContextMenu: we(),
    paneMouseEnter: we(),
    paneMouseMove: we(),
    paneMouseLeave: we(),
    edgeContextMenu: we(),
    edgeMouseEnter: we(),
    edgeMouseMove: we(),
    edgeMouseLeave: we(),
    edgeDoubleClick: we(),
    edgeClick: we(),
    edgeUpdateStart: we(),
    edgeUpdate: we(),
    edgeUpdateEnd: we(),
    updateNodeInternals: we(),
    error: we((e) => Ho(e.message))
  };
}
function sE(e, t) {
  const n = Zn();
  Km(() => {
    for (const [o, i] of Object.entries(t.value)) {
      const a = (s) => {
        e(o, s);
      };
      i.setEmitter(a), $o(i.removeEmitter), i.setHasEmitListeners(() => r(o)), $o(i.removeHasEmitListeners);
    }
  });
  function r(o) {
    var i;
    const a = lE(o);
    return !!((i = n?.vnode.props) == null ? void 0 : i[a]);
  }
}
function lE(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, i) => i.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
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
    selectionMode: ml.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: wo.Free,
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
      type: hn.Bezier,
      style: {}
    },
    connectionMode: ln.Loose,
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
    multiSelectionKeyCode: To() ? "Meta" : "Control",
    zoomActivationKeyCode: To() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: aE(),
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
const uE = [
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
function cE(e, t, n) {
  const r = rE(e), o = (H) => {
    const z = H ?? [];
    e.hooks.updateNodeInternals.trigger(z);
  }, i = (H) => C$(H, e.nodes, e.edges), a = (H) => x$(H, e.nodes, e.edges), s = (H) => pn(H, e.edges), l = ({ id: H, type: z, nodeId: F }) => {
    var Q;
    const oe = H ? `-${z}-${H}` : `-${z}`;
    return Array.from(((Q = e.connectionLookup.get(`${F}${oe}`)) == null ? void 0 : Q.values()) ?? []);
  }, c = (H) => {
    if (H)
      return t.value.get(H);
  }, u = (H) => {
    if (H)
      return n.value.get(H);
  }, d = (H, z, F) => {
    var Q, oe;
    const pe = [];
    for (const me of H) {
      const Ee = {
        id: me.id,
        type: "position",
        dragging: F,
        from: me.from
      };
      if (z && (Ee.position = me.position, me.parentNode)) {
        const $e = c(me.parentNode);
        Ee.position = {
          x: Ee.position.x - (((Q = $e?.computedPosition) == null ? void 0 : Q.x) ?? 0),
          y: Ee.position.y - (((oe = $e?.computedPosition) == null ? void 0 : oe.y) ?? 0)
        };
      }
      pe.push(Ee);
    }
    pe?.length && e.hooks.nodesChange.trigger(pe);
  }, h = (H) => {
    if (!e.vueFlowRef)
      return;
    const z = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!z)
      return;
    const F = window.getComputedStyle(z), { m22: Q } = new window.DOMMatrixReadOnly(F.transform), oe = [];
    for (const pe of H) {
      const me = pe, Ee = c(me.id);
      if (Ee) {
        const $e = Ei(me.nodeElement);
        if (!!($e.width && $e.height && (Ee.dimensions.width !== $e.width || Ee.dimensions.height !== $e.height || me.forceUpdate))) {
          const Ae = me.nodeElement.getBoundingClientRect();
          Ee.dimensions = $e, Ee.handleBounds.source = Yu("source", me.nodeElement, Ae, Q, Ee.id), Ee.handleBounds.target = Yu("target", me.nodeElement, Ae, Q, Ee.id), oe.push({
            id: Ee.id,
            type: "dimensions",
            dimensions: $e
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && r.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), oe.length && e.hooks.nodesChange.trigger(oe);
  }, p = (H, z) => {
    const F = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set();
    for (const me of H)
      wn(me) ? F.add(me.id) : un(me) && Q.add(me.id);
    const oe = nn(t.value, F, !0), pe = nn(n.value, Q);
    if (e.multiSelectionActive) {
      for (const me of F)
        oe.push(en(me, z));
      for (const me of Q)
        pe.push(en(me, z));
    }
    oe.length && e.hooks.nodesChange.trigger(oe), pe.length && e.hooks.edgesChange.trigger(pe);
  }, v = (H) => {
    if (e.multiSelectionActive) {
      const z = H.map((F) => en(F.id, !0));
      e.hooks.nodesChange.trigger(z);
      return;
    }
    e.hooks.nodesChange.trigger(nn(t.value, new Set(H.map((z) => z.id)), !0)), e.hooks.edgesChange.trigger(nn(n.value));
  }, y = (H) => {
    if (e.multiSelectionActive) {
      const z = H.map((F) => en(F.id, !0));
      e.hooks.edgesChange.trigger(z);
      return;
    }
    e.hooks.edgesChange.trigger(nn(n.value, new Set(H.map((z) => z.id)))), e.hooks.nodesChange.trigger(nn(t.value, /* @__PURE__ */ new Set(), !0));
  }, m = (H) => {
    p(H, !0);
  }, k = (H) => {
    const F = (H || e.nodes).map((Q) => (Q.selected = !1, en(Q.id, !1)));
    e.hooks.nodesChange.trigger(F);
  }, E = (H) => {
    const F = (H || e.edges).map((Q) => (Q.selected = !1, en(Q.id, !1)));
    e.hooks.edgesChange.trigger(F);
  }, w = (H) => {
    if (!H || !H.length)
      return p([], !1);
    const z = H.reduce(
      (F, Q) => {
        const oe = en(Q.id, !1);
        return wn(Q) ? F.nodes.push(oe) : F.edges.push(oe), F;
      },
      { nodes: [], edges: [] }
    );
    z.nodes.length && e.hooks.nodesChange.trigger(z.nodes), z.edges.length && e.hooks.edgesChange.trigger(z.edges);
  }, b = (H) => {
    var z;
    (z = e.d3Zoom) == null || z.scaleExtent([H, e.maxZoom]), e.minZoom = H;
  }, C = (H) => {
    var z;
    (z = e.d3Zoom) == null || z.scaleExtent([e.minZoom, H]), e.maxZoom = H;
  }, S = (H) => {
    var z;
    (z = e.d3Zoom) == null || z.translateExtent(H), e.translateExtent = H;
  }, V = (H) => {
    e.nodeExtent = H, o();
  }, T = (H) => {
    var z;
    (z = e.d3Zoom) == null || z.clickDistance(H);
  }, D = (H) => {
    e.nodesDraggable = H, e.nodesConnectable = H, e.elementsSelectable = H;
  }, R = (H) => {
    const z = H instanceof Function ? H(e.nodes) : H;
    !e.initialized && !z.length || (e.nodes = ju(z, c, e.hooks.error.trigger));
  }, B = (H) => {
    const z = H instanceof Function ? H(e.edges) : H;
    if (!e.initialized && !z.length)
      return;
    const F = sa(
      z,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    aa(e.connectionLookup, n.value, F), e.edges = F;
  }, M = (H) => {
    const z = H instanceof Function ? H([...e.nodes, ...e.edges]) : H;
    !e.initialized && !z.length || (R(z.filter(wn)), B(z.filter(un)));
  }, q = (H) => {
    let z = H instanceof Function ? H(e.nodes) : H;
    z = Array.isArray(z) ? z : [z];
    const F = ju(z, c, e.hooks.error.trigger), Q = [];
    for (const oe of F)
      Q.push(Bu(oe));
    Q.length && e.hooks.nodesChange.trigger(Q);
  }, $ = (H) => {
    let z = H instanceof Function ? H(e.edges) : H;
    z = Array.isArray(z) ? z : [z];
    const F = sa(
      z,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), Q = [];
    for (const oe of F)
      Q.push(Bu(oe));
    Q.length && e.hooks.edgesChange.trigger(Q);
  }, I = (H, z = !0, F = !1) => {
    const Q = H instanceof Function ? H(e.nodes) : H, oe = Array.isArray(Q) ? Q : [Q], pe = [], me = [];
    function Ee(Se) {
      const Ae = s(Se);
      for (const De of Ae)
        (!je(De.deletable) || De.deletable) && me.push(Fu(De.id, De.source, De.target, De.sourceHandle, De.targetHandle));
    }
    function $e(Se) {
      const Ae = [];
      for (const De of e.nodes)
        De.parentNode === Se && Ae.push(De);
      if (Ae.length) {
        for (const De of Ae)
          pe.push(zu(De.id));
        z && Ee(Ae);
        for (const De of Ae)
          $e(De.id);
      }
    }
    for (const Se of oe) {
      const Ae = typeof Se == "string" ? c(Se) : Se;
      Ae && (je(Ae.deletable) && !Ae.deletable || (pe.push(zu(Ae.id)), z && Ee([Ae]), F && $e(Ae.id)));
    }
    me.length && e.hooks.edgesChange.trigger(me), pe.length && e.hooks.nodesChange.trigger(pe);
  }, x = (H) => {
    const z = H instanceof Function ? H(e.edges) : H, F = Array.isArray(z) ? z : [z], Q = [];
    for (const oe of F) {
      const pe = typeof oe == "string" ? u(oe) : oe;
      pe && (je(pe.deletable) && !pe.deletable || Q.push(
        Fu(
          typeof oe == "string" ? oe : oe.id,
          pe.source,
          pe.target,
          pe.sourceHandle,
          pe.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(Q);
  }, A = (H, z, F = !0) => {
    const Q = u(H.id);
    if (!Q)
      return !1;
    const oe = e.edges.indexOf(Q), pe = j$(H, z, Q, F, e.hooks.error.trigger);
    if (pe) {
      const [me] = sa(
        [pe],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((Ee, $e) => $e === oe ? me : Ee), aa(e.connectionLookup, n.value, [me]), me;
    }
    return !1;
  }, O = (H, z, F = { replace: !1 }) => {
    const Q = u(H);
    if (!Q)
      return;
    const oe = typeof z == "function" ? z(Q) : z;
    Q.data = F.replace ? oe : { ...Q.data, ...oe };
  }, P = (H) => Vu(H, e.nodes), G = (H) => {
    const z = Vu(H, e.edges);
    return aa(e.connectionLookup, n.value, z), z;
  }, re = (H, z, F = { replace: !1 }) => {
    const Q = c(H);
    if (!Q)
      return;
    const oe = typeof z == "function" ? z(Q) : z;
    F.replace ? e.nodes.splice(e.nodes.indexOf(Q), 1, oe) : Object.assign(Q, oe);
  }, ce = (H, z, F = { replace: !1 }) => {
    const Q = c(H);
    if (!Q)
      return;
    const oe = typeof z == "function" ? z(Q) : z;
    Q.data = F.replace ? oe : { ...Q.data, ...oe };
  }, J = (H, z, F = !1) => {
    F ? e.connectionClickStartHandle = H : e.connectionStartHandle = H, e.connectionEndHandle = null, e.connectionStatus = null, z && (e.connectionPosition = z);
  }, ne = (H, z = null, F = null) => {
    e.connectionStartHandle && (e.connectionPosition = H, e.connectionEndHandle = z, e.connectionStatus = F);
  }, ee = (H, z) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, z ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Y = (H) => {
    const z = $$(H), F = z ? null : ho(H) ? H : c(H.id);
    return !z && !F ? [null, null, z] : [z ? H : Qr(F), F, z];
  }, W = (H, z = !0, F = e.nodes) => {
    const [Q, oe, pe] = Y(H);
    if (!Q)
      return [];
    const me = [];
    for (const Ee of F || e.nodes) {
      if (!pe && (Ee.id === oe.id || !Ee.computedPosition))
        continue;
      const $e = Qr(Ee), Se = ei($e, Q);
      (z && Se > 0 || Se >= $e.width * $e.height || Se >= Number(Q.width) * Number(Q.height)) && me.push(Ee);
    }
    return me;
  }, U = (H, z, F = !0) => {
    const [Q] = Y(H);
    if (!Q)
      return !1;
    const oe = ei(Q, z);
    return F && oe > 0 || oe >= Number(Q.width) * Number(Q.height);
  }, se = (H) => {
    const { viewport: z, dimensions: F, d3Zoom: Q, d3Selection: oe, translateExtent: pe } = e;
    if (!Q || !oe || !H.x && !H.y)
      return !1;
    const me = Gn.translate(z.x + H.x, z.y + H.y).scale(z.zoom), Ee = [
      [0, 0],
      [F.width, F.height]
    ], $e = Q.constrain()(me, Ee, pe), Se = e.viewport.x !== $e.x || e.viewport.y !== $e.y || e.viewport.zoom !== $e.k;
    return Q.transform(oe, $e), Se;
  }, ge = (H) => {
    const z = H instanceof Function ? H(e) : H, F = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    je(z.defaultEdgeOptions) && (e.defaultEdgeOptions = z.defaultEdgeOptions);
    const Q = z.modelValue || z.nodes || z.edges ? [] : void 0;
    Q && (z.modelValue && Q.push(...z.modelValue), z.nodes && Q.push(...z.nodes), z.edges && Q.push(...z.edges), M(Q));
    const oe = () => {
      je(z.maxZoom) && C(z.maxZoom), je(z.minZoom) && b(z.minZoom), je(z.translateExtent) && S(z.translateExtent);
    };
    for (const pe of Object.keys(z)) {
      const me = pe, Ee = z[me];
      ![...uE, ...F].includes(me) && je(Ee) && (e[me] = Ee);
    }
    ps(() => e.d3Zoom).not.toBeNull().then(oe), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: h,
    setElements: M,
    setNodes: R,
    setEdges: B,
    addNodes: q,
    addEdges: $,
    removeNodes: I,
    removeEdges: x,
    findNode: c,
    findEdge: u,
    updateEdge: A,
    updateEdgeData: O,
    updateNode: re,
    updateNodeData: ce,
    applyEdgeChanges: G,
    applyNodeChanges: P,
    addSelectedElements: m,
    addSelectedNodes: v,
    addSelectedEdges: y,
    setMinZoom: b,
    setMaxZoom: C,
    setTranslateExtent: S,
    setNodeExtent: V,
    setPaneClickDistance: T,
    removeSelectedElements: w,
    removeSelectedNodes: k,
    removeSelectedEdges: E,
    startConnection: J,
    updateConnection: ne,
    endConnection: ee,
    setInteractive: D,
    setState: ge,
    getIntersectingNodes: W,
    getIncomers: i,
    getOutgoers: a,
    getConnectedEdges: s,
    getHandleConnections: l,
    isNodeIntersecting: U,
    panBy: se,
    fitView: (H) => r.value.fitView(H),
    zoomIn: (H) => r.value.zoomIn(H),
    zoomOut: (H) => r.value.zoomOut(H),
    zoomTo: (H, z) => r.value.zoomTo(H, z),
    setViewport: (H, z) => r.value.setViewport(H, z),
    setTransform: (H, z) => r.value.setTransform(H, z),
    getViewport: () => r.value.getViewport(),
    getTransform: () => r.value.getTransform(),
    setCenter: (H, z, F) => r.value.setCenter(H, z, F),
    fitBounds: (H, z) => r.value.fitBounds(H, z),
    project: (H) => r.value.project(H),
    screenToFlowCoordinate: (H) => r.value.screenToFlowCoordinate(H),
    flowToScreenCoordinate: (H) => r.value.flowToScreenCoordinate(H),
    toObject: () => {
      const H = [], z = [];
      for (const F of e.nodes) {
        const {
          computedPosition: Q,
          handleBounds: oe,
          selected: pe,
          dimensions: me,
          isParent: Ee,
          resizing: $e,
          dragging: Se,
          events: Ae,
          ...De
        } = F;
        H.push(De);
      }
      for (const F of e.edges) {
        const { selected: Q, sourceNode: oe, targetNode: pe, events: me, ...Ee } = F;
        z.push(Ee);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: H,
          edges: z,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (H) => new Promise((z) => {
      const { nodes: F, edges: Q, position: oe, zoom: pe, viewport: me } = H;
      F && R(F), Q && B(Q);
      const [Ee, $e] = me?.x && me?.y ? [me.x, me.y] : oe ?? [null, null];
      if (Ee && $e) {
        const Se = me?.zoom || pe || e.viewport.zoom;
        return ps(() => r.value.viewportInitialized).toBe(!0).then(() => {
          r.value.setViewport({
            x: Ee,
            y: $e,
            zoom: Se
          }).then(() => {
            z(!0);
          });
        });
      } else
        z(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: r,
    $reset: () => {
      const H = yh();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const z = Gn.translate(H.defaultViewport.x ?? 0, H.defaultViewport.y ?? 0).scale(jt(H.defaultViewport.zoom ?? 1, H.minZoom, H.maxZoom)), F = e.viewportRef.getBoundingClientRect(), Q = [
          [0, 0],
          [F.width, F.height]
        ], oe = e.d3Zoom.constrain()(z, Q, H.translateExtent);
        e.d3Zoom.transform(e.d3Selection, oe);
      }
      ge(H);
    },
    $destroy: () => {
    }
  };
}
const dE = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], fE = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, It = /* @__PURE__ */ be({
  ...fE,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => _e.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = Ym(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), r = Re(() => n.type ?? "source"), o = Re(() => n.isValidConnection ?? null), {
      id: i,
      connectionStartHandle: a,
      connectionClickStartHandle: s,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: h
    } = Be(), { id: p, node: v, nodeEl: y, connectedEdges: m } = mh(), k = K(), E = Re(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), w = Re(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), b = Re(
      () => {
        var B, M, q, $, I, x;
        return ((B = a.value) == null ? void 0 : B.nodeId) === p && ((M = a.value) == null ? void 0 : M.id) === e.id && ((q = a.value) == null ? void 0 : q.type) === r.value || (($ = l.value) == null ? void 0 : $.nodeId) === p && ((I = l.value) == null ? void 0 : I.id) === e.id && ((x = l.value) == null ? void 0 : x.type) === r.value;
      }
    ), C = Re(
      () => {
        var B, M, q;
        return ((B = s.value) == null ? void 0 : B.nodeId) === p && ((M = s.value) == null ? void 0 : M.id) === e.id && ((q = s.value) == null ? void 0 : q.type) === r.value;
      }
    ), { handlePointerDown: S, handleClick: V } = vh({
      nodeId: p,
      handleId: e.id,
      isValidConnection: o,
      type: r
    }), T = j(() => typeof e.connectable == "string" && e.connectable === "single" ? !m.value.some((B) => {
      const M = B[`${r.value}Handle`];
      return B[r.value] !== p ? !1 : M ? M === e.id : !0;
    }) : typeof e.connectable == "number" ? m.value.filter((B) => {
      const M = B[`${r.value}Handle`];
      return B[r.value] !== p ? !1 : M ? M === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(v, m.value) : je(e.connectable) ? e.connectable : u.value);
    Ye(() => {
      var B;
      if (!v.dimensions.width || !v.dimensions.height)
        return;
      const M = (B = v.handleBounds[r.value]) == null ? void 0 : B.find((P) => P.id === e.id);
      if (!c.value || M)
        return;
      const q = c.value.querySelector(".vue-flow__transformationpane");
      if (!y.value || !k.value || !q || !e.id)
        return;
      const $ = y.value.getBoundingClientRect(), I = k.value.getBoundingClientRect(), x = window.getComputedStyle(q), { m22: A } = new window.DOMMatrixReadOnly(x.transform), O = {
        id: e.id,
        position: e.position,
        x: (I.left - $.left) / A,
        y: (I.top - $.top) / A,
        type: r.value,
        nodeId: p,
        ...Ei(k.value)
      };
      v.handleBounds[r.value] = [...v.handleBounds[r.value] ?? [], O];
    });
    function D(B) {
      const M = wl(B);
      T.value && E.value && (M && B.button === 0 || !M) && S(B);
    }
    function R(B) {
      !p || !s.value && !E.value || T.value && V(B);
    }
    return t({
      handleClick: V,
      handlePointerDown: S,
      onClick: R,
      onPointerDown: D
    }), (B, M) => (_(), N("div", {
      ref_key: "handle",
      ref: k,
      "data-id": `${f(i)}-${f(p)}-${e.id}-${r.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(p),
      "data-handlepos": B.position,
      class: xe(["vue-flow__handle", [
        `vue-flow__handle-${B.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(h),
        r.value,
        {
          connectable: T.value,
          connecting: C.value,
          connectablestart: E.value,
          connectableend: w.value,
          connectionindicator: T.value && (E.value && !b.value || w.value && b.value)
        }
      ]]),
      onMousedown: D,
      onTouchstartPassive: D,
      onClick: R
    }, [
      qe(B.$slots, "default", { id: B.id })
    ], 42, dE));
  }
}), Si = function({
  sourcePosition: e = _e.Bottom,
  targetPosition: t = _e.Top,
  label: n,
  connectable: r = !0,
  isValidTargetPos: o,
  isValidSourcePos: i,
  data: a
}) {
  const s = a.label ?? n;
  return [
    ze(It, { type: "target", position: t, connectable: r, isValidConnection: o }),
    typeof s != "string" && s ? ze(s) : ze(ue, [s]),
    ze(It, { type: "source", position: e, connectable: r, isValidConnection: i })
  ];
};
Si.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
Si.inheritAttrs = !1;
Si.compatConfig = { MODE: 3 };
const hE = Si, Ni = function({
  targetPosition: e = _e.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: r,
  data: o
}) {
  const i = o.label ?? t;
  return [
    ze(It, { type: "target", position: e, connectable: n, isValidConnection: r }),
    typeof i != "string" && i ? ze(i) : ze(ue, [i])
  ];
};
Ni.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
Ni.inheritAttrs = !1;
Ni.compatConfig = { MODE: 3 };
const pE = Ni, Ii = function({
  sourcePosition: e = _e.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: r,
  data: o
}) {
  const i = o.label ?? t;
  return [
    typeof i != "string" && i ? ze(i) : ze(ue, [i]),
    ze(It, { type: "source", position: e, connectable: n, isValidConnection: r })
  ];
};
Ii.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
Ii.inheritAttrs = !1;
Ii.compatConfig = { MODE: 3 };
const vE = Ii, mE = ["transform"], gE = ["width", "height", "x", "y", "rx", "ry"], yE = ["y"], wE = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, bE = /* @__PURE__ */ be({
  ...wE,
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
    const t = K({ x: 0, y: 0, width: 0, height: 0 }), n = K(null), r = j(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    Ye(o), Ce([() => e.x, () => e.y, n, () => e.label], o);
    function o() {
      if (!n.value)
        return;
      const i = n.value.getBBox();
      (i.width !== t.value.width || i.height !== t.value.height) && (t.value = i);
    }
    return (i, a) => (_(), N("g", {
      transform: r.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      i.labelShowBg ? (_(), N("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * i.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * i.labelBgPadding[1]}px`,
        x: -i.labelBgPadding[0],
        y: -i.labelBgPadding[1],
        style: Ge(i.labelBgStyle),
        rx: i.labelBgBorderRadius,
        ry: i.labelBgBorderRadius
      }, null, 12, gE)) : Z("", !0),
      g("text", ko(i.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: i.labelStyle
      }), [
        qe(i.$slots, "default", {}, () => [
          typeof i.label != "string" ? (_(), le(rn(i.label), { key: 0 })) : (_(), N(ue, { key: 1 }, [
            he(X(i.label), 1)
          ], 64))
        ])
      ], 16, yE)
    ], 8, mE));
  }
}), kE = ["id", "d", "marker-end", "marker-start"], _E = ["d", "stroke-width"], $E = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Uo = /* @__PURE__ */ be({
  ...$E,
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
    const n = K(null), r = K(null), o = K(null), i = js();
    return t({
      pathEl: n,
      interactionEl: r,
      labelEl: o
    }), (a, s) => (_(), N(ue, null, [
      g("path", ko(f(i), {
        id: a.id,
        ref_key: "pathEl",
        ref: n,
        d: a.path,
        class: "vue-flow__edge-path",
        "marker-end": a.markerEnd,
        "marker-start": a.markerStart
      }), null, 16, kE),
      a.interactionWidth ? (_(), N("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: r,
        fill: "none",
        d: a.path,
        "stroke-width": a.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, _E)) : Z("", !0),
      a.label && a.labelX && a.labelY ? (_(), le(bE, {
        key: 1,
        ref_key: "labelEl",
        ref: o,
        x: a.labelX,
        y: a.labelY,
        label: a.label,
        "label-show-bg": a.labelShowBg,
        "label-bg-style": a.labelBgStyle,
        "label-bg-padding": a.labelBgPadding,
        "label-bg-border-radius": a.labelBgBorderRadius,
        "label-style": a.labelStyle
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : Z("", !0)
    ], 64));
  }
});
function wh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: r
}) {
  const o = Math.abs(n - e) / 2, i = n < e ? n + o : n - o, a = Math.abs(r - t) / 2, s = r < t ? r + a : r - a;
  return [i, s, o, a];
}
function bh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: r,
  sourceControlX: o,
  sourceControlY: i,
  targetControlX: a,
  targetControlY: s
}) {
  const l = e * 0.125 + o * 0.375 + a * 0.375 + n * 0.125, c = t * 0.125 + i * 0.375 + s * 0.375 + r * 0.125, u = Math.abs(l - e), d = Math.abs(c - t);
  return [l, c, u, d];
}
function fr(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Ju({ pos: e, x1: t, y1: n, x2: r, y2: o, c: i }) {
  let a, s;
  switch (e) {
    case _e.Left:
      a = t - fr(t - r, i), s = n;
      break;
    case _e.Right:
      a = t + fr(r - t, i), s = n;
      break;
    case _e.Top:
      a = t, s = n - fr(n - o, i);
      break;
    case _e.Bottom:
      a = t, s = n + fr(o - n, i);
      break;
  }
  return [a, s];
}
function kl(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = _e.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: a = _e.Top,
    curvature: s = 0.25
  } = e, [l, c] = Ju({
    pos: r,
    x1: t,
    y1: n,
    x2: o,
    y2: i,
    c: s
  }), [u, d] = Ju({
    pos: a,
    x1: o,
    y1: i,
    x2: t,
    y2: n,
    c: s
  }), [h, p, v, y] = bh({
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
    h,
    p,
    v,
    y
  ];
}
function Qu({ pos: e, x1: t, y1: n, x2: r, y2: o }) {
  let i, a;
  switch (e) {
    case _e.Left:
    case _e.Right:
      i = 0.5 * (t + r), a = n;
      break;
    case _e.Top:
    case _e.Bottom:
      i = t, a = 0.5 * (n + o);
      break;
  }
  return [i, a];
}
function kh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = _e.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: a = _e.Top
  } = e, [s, l] = Qu({
    pos: r,
    x1: t,
    y1: n,
    x2: o,
    y2: i
  }), [c, u] = Qu({
    pos: a,
    x1: o,
    y1: i,
    x2: t,
    y2: n
  }), [d, h, p, v] = bh({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: i,
    sourceControlX: s,
    sourceControlY: l,
    targetControlX: c,
    targetControlY: u
  });
  return [
    `M${t},${n} C${s},${l} ${c},${u} ${o},${i}`,
    d,
    h,
    p,
    v
  ];
}
const ec = {
  [_e.Left]: { x: -1, y: 0 },
  [_e.Right]: { x: 1, y: 0 },
  [_e.Top]: { x: 0, y: -1 },
  [_e.Bottom]: { x: 0, y: 1 }
};
function EE({
  source: e,
  sourcePosition: t = _e.Bottom,
  target: n
}) {
  return t === _e.Left || t === _e.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function tc(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function xE({
  source: e,
  sourcePosition: t = _e.Bottom,
  target: n,
  targetPosition: r = _e.Top,
  center: o,
  offset: i
}) {
  const a = ec[t], s = ec[r], l = { x: e.x + a.x * i, y: e.y + a.y * i }, c = { x: n.x + s.x * i, y: n.y + s.y * i }, u = EE({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", h = u[d];
  let p, v, y;
  const m = { x: 0, y: 0 }, k = { x: 0, y: 0 }, [E, w, b, C] = wh({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (a[d] * s[d] === -1) {
    v = o.x ?? E, y = o.y ?? w;
    const V = [
      { x: v, y: l.y },
      { x: v, y: c.y }
    ], T = [
      { x: l.x, y },
      { x: c.x, y }
    ];
    a[d] === h ? p = d === "x" ? V : T : p = d === "x" ? T : V;
  } else {
    const V = [{ x: l.x, y: c.y }], T = [{ x: c.x, y: l.y }];
    if (d === "x" ? p = a.x === h ? T : V : p = a.y === h ? V : T, t === r) {
      const q = Math.abs(e[d] - n[d]);
      if (q <= i) {
        const $ = Math.min(i - 1, i - q);
        a[d] === h ? m[d] = (l[d] > e[d] ? -1 : 1) * $ : k[d] = (c[d] > n[d] ? -1 : 1) * $;
      }
    }
    if (t !== r) {
      const q = d === "x" ? "y" : "x", $ = a[d] === s[q], I = l[q] > c[q], x = l[q] < c[q];
      (a[d] === 1 && (!$ && I || $ && x) || a[d] !== 1 && (!$ && x || $ && I)) && (p = d === "x" ? V : T);
    }
    const D = { x: l.x + m.x, y: l.y + m.y }, R = { x: c.x + k.x, y: c.y + k.y }, B = Math.max(Math.abs(D.x - p[0].x), Math.abs(R.x - p[0].x)), M = Math.max(Math.abs(D.y - p[0].y), Math.abs(R.y - p[0].y));
    B >= M ? (v = (D.x + R.x) / 2, y = p[0].y) : (v = p[0].x, y = (D.y + R.y) / 2);
  }
  return [[
    e,
    { x: l.x + m.x, y: l.y + m.y },
    ...p,
    { x: c.x + k.x, y: c.y + k.y },
    n
  ], v, y, b, C];
}
function CE(e, t, n, r) {
  const o = Math.min(tc(e, t) / 2, tc(t, n) / 2, r), { x: i, y: a } = t;
  if (e.x === i && i === n.x || e.y === a && a === n.y)
    return `L${i} ${a}`;
  if (e.y === a) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${i + o * c},${a}Q ${i},${a} ${i},${a + o * u}`;
  }
  const s = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${i},${a + o * l}Q ${i},${a} ${i + o * s},${a}`;
}
function Ss(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: r = _e.Bottom,
    targetX: o,
    targetY: i,
    targetPosition: a = _e.Top,
    borderRadius: s = 5,
    centerX: l,
    centerY: c,
    offset: u = 20
  } = e, [d, h, p, v, y] = xE({
    source: { x: t, y: n },
    sourcePosition: r,
    target: { x: o, y: i },
    targetPosition: a,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((k, E, w) => {
    let b;
    return w > 0 && w < d.length - 1 ? b = CE(d[w - 1], E, d[w + 1], s) : b = `${w === 0 ? "M" : "L"}${E.x} ${E.y}`, k += b, k;
  }, ""), h, p, v, y];
}
function SE(e) {
  const { sourceX: t, sourceY: n, targetX: r, targetY: o } = e, [i, a, s, l] = wh({
    sourceX: t,
    sourceY: n,
    targetX: r,
    targetY: o
  });
  return [`M ${t},${n}L ${r},${o}`, i, a, s, l];
}
const NE = be({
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
      const [n, r, o] = SE(e);
      return ze(Uo, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), IE = NE, ME = be({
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
      const [n, r, o] = Ss({
        ...e,
        sourcePosition: e.sourcePosition ?? _e.Bottom,
        targetPosition: e.targetPosition ?? _e.Top
      });
      return ze(Uo, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), _h = ME, TE = be({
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
    return () => ze(_h, { ...e, ...t, borderRadius: 0 });
  }
}), AE = TE, OE = be({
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
      const [n, r, o] = kl({
        ...e,
        sourcePosition: e.sourcePosition ?? _e.Bottom,
        targetPosition: e.targetPosition ?? _e.Top
      });
      return ze(Uo, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), RE = OE, DE = be({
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
      const [n, r, o] = kh({
        ...e,
        sourcePosition: e.sourcePosition ?? _e.Bottom,
        targetPosition: e.targetPosition ?? _e.Top
      });
      return ze(Uo, {
        path: n,
        labelX: r,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), PE = DE, LE = {
  input: vE,
  default: hE,
  output: pE
}, VE = {
  default: RE,
  straight: IE,
  step: AE,
  smoothstep: _h,
  simplebezier: PE
};
function BE(e, t, n) {
  const r = j(() => (y) => t.value.get(y)), o = j(() => (y) => n.value.get(y)), i = j(() => {
    const y = {
      ...VE,
      ...e.edgeTypes
    }, m = Object.keys(y);
    for (const k of e.edges)
      k.type && !m.includes(k.type) && (y[k.type] = k.type);
    return y;
  }), a = j(() => {
    const y = {
      ...LE,
      ...e.nodeTypes
    }, m = Object.keys(y);
    for (const k of e.nodes)
      k.type && !m.includes(k.type) && (y[k.type] = k.type);
    return y;
  }), s = j(() => e.onlyRenderVisibleElements ? ih(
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
      const y = [];
      for (const m of e.edges) {
        const k = t.value.get(m.source), E = t.value.get(m.target);
        P$({
          sourcePos: k.computedPosition || { x: 0, y: 0 },
          targetPos: E.computedPosition || { x: 0, y: 0 },
          sourceWidth: k.dimensions.width,
          sourceHeight: k.dimensions.height,
          targetWidth: E.dimensions.width,
          targetHeight: E.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && y.push(m);
      }
      return y;
    }
    return e.edges;
  }), c = j(() => [...s.value, ...l.value]), u = j(() => {
    const y = [];
    for (const m of e.nodes)
      m.selected && y.push(m);
    return y;
  }), d = j(() => {
    const y = [];
    for (const m of e.edges)
      m.selected && y.push(m);
    return y;
  }), h = j(() => [
    ...u.value,
    ...d.value
  ]), p = j(() => {
    const y = [];
    for (const m of e.nodes)
      m.dimensions.width && m.dimensions.height && m.handleBounds !== void 0 && y.push(m);
    return y;
  }), v = j(
    () => s.value.length > 0 && p.value.length === s.value.length
  );
  return {
    getNode: r,
    getEdge: o,
    getElements: c,
    getEdgeTypes: i,
    getNodeTypes: a,
    getEdges: l,
    getNodes: s,
    getSelectedElements: h,
    getSelectedNodes: u,
    getSelectedEdges: d,
    getNodesInitialized: p,
    areNodesInitialized: v
  };
}
class vn {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = Zn()) == null ? void 0 : t.appContext.app, r = n?.config.globalProperties.$vueFlowStorage ?? vn.instance;
    return vn.instance = r ?? new vn(), n && (n.config.globalProperties.$vueFlowStorage = vn.instance), vn.instance;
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
    const r = yh(), o = Xs(r), i = {};
    for (const [h, p] of Object.entries(o.hooks)) {
      const v = `on${h.charAt(0).toUpperCase() + h.slice(1)}`;
      i[v] = p.on;
    }
    const a = {};
    for (const [h, p] of Object.entries(o.hooks))
      a[h] = p.trigger;
    const s = j(() => {
      const h = /* @__PURE__ */ new Map();
      for (const p of o.nodes)
        h.set(p.id, p);
      return h;
    }), l = j(() => {
      const h = /* @__PURE__ */ new Map();
      for (const p of o.edges)
        h.set(p.id, p);
      return h;
    }), c = BE(o, s, l), u = cE(o, s, l);
    u.setState({ ...o, ...n });
    const d = {
      ...i,
      ...c,
      ...u,
      ...A1(o),
      nodeLookup: s,
      edgeLookup: l,
      emits: a,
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
function Be(e) {
  const t = vn.getInstance(), n = Fd(), r = typeof e == "object", o = r ? e : { id: e }, i = o.id, a = i ?? n?.vueFlowId;
  let s;
  if (n) {
    const l = Kt(Zu, null);
    typeof l < "u" && l !== null && (!a || l.id === a) && (s = l);
  }
  if (s || a && (s = t.get(a)), !s || a && s.id !== a) {
    const l = i ?? t.getId(), c = t.create(l, o);
    s = c, (n ?? Hd(!0)).run(() => {
      Ce(
        c.applyDefault,
        (d, h, p) => {
          const v = (m) => {
            c.applyNodeChanges(m);
          }, y = (m) => {
            c.applyEdgeChanges(m);
          };
          d ? (c.onNodesChange(v), c.onEdgesChange(y)) : (c.hooks.value.nodesChange.off(v), c.hooks.value.edgesChange.off(y)), p(() => {
            c.hooks.value.nodesChange.off(v), c.hooks.value.edgesChange.off(y);
          });
        },
        { immediate: !0 }
      ), $o(() => {
        if (s) {
          const d = t.get(s.id);
          d ? d.$destroy() : Ho(`No store instance found for id ${s.id} in storage.`);
        }
      });
    });
  } else
    r && s.setState(o);
  if (n && (sn(Zu, s), n.vueFlowId = s.id), r) {
    const l = Zn();
    l?.type.name !== "VueFlow" && s.emits.error(new Qe(Ke.USEVUEFLOW_OPTIONS));
  }
  return s;
}
function zE(e) {
  const { emits: t, dimensions: n } = Be();
  let r;
  Ye(() => {
    const o = () => {
      var i, a;
      if (!e.value || !(((a = (i = e.value).checkVisibility) == null ? void 0 : a.call(i)) ?? !0))
        return;
      const s = Ei(e.value);
      (s.width === 0 || s.height === 0) && t.error(new Qe(Ke.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: s.width || 500, height: s.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (r = new ResizeObserver(() => o()), r.observe(e.value)), it(() => {
      window.removeEventListener("resize", o), r && e.value && r.unobserve(e.value);
    });
  });
}
const FE = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, HE = /* @__PURE__ */ be({
  ...FE,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (_(), N("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Ge({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), UE = ["tabIndex"], qE = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, WE = /* @__PURE__ */ be({
  ...qE,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: r, noPanClassName: o, disableKeyboardA11y: i, userSelectionActive: a } = Be(), s = gh(), l = K(null), c = hh({
      el: l,
      onStart(v) {
        t.selectionDragStart(v), t.nodeDragStart(v);
      },
      onDrag(v) {
        t.selectionDrag(v), t.nodeDrag(v);
      },
      onStop(v) {
        t.selectionDragStop(v), t.nodeDragStop(v);
      }
    });
    Ye(() => {
      var v;
      i.value || (v = l.value) == null || v.focus({ preventScroll: !0 });
    });
    const u = j(() => gl(r.value)), d = j(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function h(v) {
      t.selectionContextMenu({ event: v, nodes: r.value });
    }
    function p(v) {
      i.value || Vn[v.key] && (v.preventDefault(), s(
        {
          x: Vn[v.key].x,
          y: Vn[v.key].y
        },
        v.shiftKey
      ));
    }
    return (v, y) => !f(a) && u.value.width && u.value.height ? (_(), N("div", {
      key: 0,
      class: xe(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: Ge({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      g("div", {
        ref_key: "el",
        ref: l,
        class: xe([{ dragging: f(c) }, "vue-flow__nodesselection-rect"]),
        style: Ge(d.value),
        tabIndex: f(i) ? void 0 : -1,
        onContextmenu: h,
        onKeydown: p
      }, null, 46, UE)
    ], 6)) : Z("", !0);
  }
});
function GE(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const YE = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, jE = /* @__PURE__ */ be({
  ...YE,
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
      removeSelectedElements: a,
      userSelectionRect: s,
      elementsSelectable: l,
      nodesSelectionActive: c,
      getSelectedEdges: u,
      getSelectedNodes: d,
      removeNodes: h,
      removeEdges: p,
      selectionMode: v,
      deleteKeyCode: y,
      multiSelectionKeyCode: m,
      multiSelectionActive: k,
      edgeLookup: E,
      nodeLookup: w,
      connectionLookup: b,
      defaultEdgeOptions: C,
      connectionStartHandle: S,
      panOnDrag: V
    } = Be(), T = ut(null), D = ut(/* @__PURE__ */ new Set()), R = ut(/* @__PURE__ */ new Set()), B = ut(null), M = Re(() => l.value && (e.isSelecting || i.value)), q = Re(() => S.value !== null);
    let $ = !1, I = !1;
    const x = bo(y, { actInsideInputWithModifier: !1 }), A = bo(m);
    Ce(x, (ee) => {
      ee && (h(d.value), p(u.value), c.value = !1);
    }), Ce(A, (ee) => {
      k.value = ee;
    });
    function O(ee, Y) {
      return (W) => {
        W.target === Y && ee?.(W);
      };
    }
    function P(ee) {
      if ($ || q.value) {
        $ = !1;
        return;
      }
      o.paneClick(ee), a(), c.value = !1;
    }
    function G(ee) {
      var Y;
      if (Array.isArray(V.value) && ((Y = V.value) != null && Y.includes(2))) {
        ee.preventDefault();
        return;
      }
      o.paneContextMenu(ee);
    }
    function re(ee) {
      o.paneScroll(ee);
    }
    function ce(ee) {
      var Y, W, U;
      if (B.value = ((Y = t.value) == null ? void 0 : Y.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || ee.button !== 0 || ee.target !== T.value || !B.value)
        return;
      (U = (W = ee.target) == null ? void 0 : W.setPointerCapture) == null || U.call(W, ee.pointerId);
      const { x: se, y: ge } = GE(ee, B.value);
      I = !0, $ = !1, a(), s.value = {
        width: 0,
        height: 0,
        startX: se,
        startY: ge,
        x: se,
        y: ge
      }, o.selectionStart(ee);
    }
    function J(ee) {
      var Y;
      if (!B.value || !s.value)
        return;
      $ = !0;
      const { x: W, y: U } = Mt(ee, B.value), { startX: se = 0, startY: ge = 0 } = s.value, Me = {
        startX: se,
        startY: ge,
        x: W < se ? W : se,
        y: U < ge ? U : ge,
        width: Math.abs(W - se),
        height: Math.abs(U - ge)
      }, ye = D.value, ke = R.value;
      D.value = new Set(
        ih(n.value, Me, r.value, v.value === ml.Partial, !0).map(
          (z) => z.id
        )
      ), R.value = /* @__PURE__ */ new Set();
      const H = ((Y = C.value) == null ? void 0 : Y.selectable) ?? !0;
      for (const z of D.value) {
        const F = b.value.get(z);
        if (F)
          for (const { edgeId: Q } of F.values()) {
            const oe = E.value.get(Q);
            oe && (oe.selectable ?? H) && R.value.add(Q);
          }
      }
      if (!Ku(ye, D.value)) {
        const z = nn(w.value, D.value, !0);
        o.nodesChange(z);
      }
      if (!Ku(ke, R.value)) {
        const z = nn(E.value, R.value);
        o.edgesChange(z);
      }
      s.value = Me, i.value = !0, c.value = !1;
    }
    function ne(ee) {
      var Y;
      ee.button !== 0 || !I || ((Y = ee.target) == null || Y.releasePointerCapture(ee.pointerId), !i.value && s.value && ee.target === T.value && P(ee), i.value = !1, s.value = null, c.value = D.value.size > 0, o.selectionEnd(ee), e.selectionKeyPressed && ($ = !1), I = !1);
    }
    return (ee, Y) => (_(), N("div", {
      ref_key: "container",
      ref: T,
      class: xe(["vue-flow__pane vue-flow__container", { selection: ee.isSelecting }]),
      onClick: Y[0] || (Y[0] = (W) => M.value ? void 0 : O(P, T.value)(W)),
      onContextmenu: Y[1] || (Y[1] = (W) => O(G, T.value)(W)),
      onWheelPassive: Y[2] || (Y[2] = (W) => O(re, T.value)(W)),
      onPointerenter: Y[3] || (Y[3] = (W) => M.value ? void 0 : f(o).paneMouseEnter(W)),
      onPointerdown: Y[4] || (Y[4] = (W) => M.value ? ce(W) : f(o).paneMouseMove(W)),
      onPointermove: Y[5] || (Y[5] = (W) => M.value ? J(W) : f(o).paneMouseMove(W)),
      onPointerup: Y[6] || (Y[6] = (W) => M.value ? ne(W) : void 0),
      onPointerleave: Y[7] || (Y[7] = (W) => f(o).paneMouseLeave(W))
    }, [
      qe(ee.$slots, "default"),
      f(i) && f(s) ? (_(), le(HE, {
        key: 0,
        "user-selection-rect": f(s)
      }, null, 8, ["user-selection-rect"])) : Z("", !0),
      f(c) && f(d).length ? (_(), le(WE, { key: 1 })) : Z("", !0)
    ], 34));
  }
}), XE = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, KE = /* @__PURE__ */ be({
  ...XE,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: r } = Be(), o = j(() => n.value ? !r.value : !1), i = j(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (a, s) => (_(), N("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ge({ transform: i.value, opacity: o.value ? 0 : void 0 })
    }, [
      qe(a.$slots, "default")
    ], 4));
  }
}), ZE = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, JE = /* @__PURE__ */ be({
  ...ZE,
  setup(e) {
    const {
      minZoom: t,
      maxZoom: n,
      defaultViewport: r,
      translateExtent: o,
      zoomActivationKeyCode: i,
      selectionKeyCode: a,
      panActivationKeyCode: s,
      panOnScroll: l,
      panOnScrollMode: c,
      panOnScrollSpeed: u,
      panOnDrag: d,
      zoomOnDoubleClick: h,
      zoomOnPinch: p,
      zoomOnScroll: v,
      preventScrolling: y,
      noWheelClassName: m,
      noPanClassName: k,
      emits: E,
      connectionStartHandle: w,
      userSelectionActive: b,
      paneDragging: C,
      d3Zoom: S,
      d3Selection: V,
      d3ZoomHandler: T,
      viewport: D,
      viewportRef: R,
      paneClickDistance: B
    } = Be();
    zE(R);
    const M = ut(!1), q = ut(!1);
    let $ = null, I = !1, x = 0, A = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const O = bo(s), P = bo(a), G = bo(i), re = Re(
      () => (!P.value || P.value && a.value === !0) && (O.value || d.value)
    ), ce = Re(() => O.value || l.value), J = Re(() => a.value === !0 && re.value !== !0), ne = Re(
      () => P.value && a.value !== !0 || b.value || J.value
    ), ee = Re(() => w.value !== null);
    Ye(() => {
      if (!R.value) {
        Ho("Viewport element is missing");
        return;
      }
      const ge = R.value, Me = ge.getBoundingClientRect(), ye = m$().clickDistance(B.value).scaleExtent([t.value, n.value]).translateExtent(o.value), ke = wt(ge).call(ye), H = ke.on("wheel.zoom"), z = Gn.translate(r.value.x ?? 0, r.value.y ?? 0).scale(jt(r.value.zoom ?? 1, t.value, n.value)), F = [
        [0, 0],
        [Me.width, Me.height]
      ], Q = ye.constrain()(z, F, o.value);
      ye.transform(ke, Q), ye.wheelDelta(Es), S.value = ye, V.value = ke, T.value = H, D.value = { x: Q.x, y: Q.y, zoom: Q.k }, ye.on("start", (oe) => {
        var pe;
        if (!oe.sourceEvent)
          return null;
        x = oe.sourceEvent.button, M.value = !0;
        const me = U(oe.transform);
        ((pe = oe.sourceEvent) == null ? void 0 : pe.type) === "mousedown" && (C.value = !0), A = me, E.viewportChangeStart(me), E.moveStart({ event: oe, flowTransform: me });
      }), ye.on("end", (oe) => {
        if (!oe.sourceEvent)
          return null;
        if (M.value = !1, C.value = !1, Y(re.value, x ?? 0) && !I && E.paneContextMenu(oe.sourceEvent), I = !1, W(A, oe.transform)) {
          const pe = U(oe.transform);
          A = pe, E.viewportChangeEnd(pe), E.moveEnd({ event: oe, flowTransform: pe });
        }
      }), ye.filter((oe) => {
        var pe;
        const me = G.value || v.value, Ee = p.value && oe.ctrlKey, $e = oe.button, Se = oe.type === "wheel";
        if ($e === 1 && oe.type === "mousedown" && (se(oe, "vue-flow__node") || se(oe, "vue-flow__edge")))
          return !0;
        if (!re.value && !me && !ce.value && !h.value && !p.value || b.value || ee.value && !Se || !h.value && oe.type === "dblclick" || se(oe, m.value) && Se || se(oe, k.value) && (!Se || ce.value && Se && !G.value) || !p.value && oe.ctrlKey && Se || !me && !ce.value && !Ee && Se)
          return !1;
        if (!p && oe.type === "touchstart" && ((pe = oe.touches) == null ? void 0 : pe.length) > 1)
          return oe.preventDefault(), !1;
        if (!re.value && (oe.type === "mousedown" || oe.type === "touchstart") || J.value && Array.isArray(d.value) && d.value.includes(0) && $e === 0 || Array.isArray(d.value) && !d.value.includes($e) && (oe.type === "mousedown" || oe.type === "touchstart"))
          return !1;
        const Ae = Array.isArray(d.value) && d.value.includes($e) || a.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !$e || $e <= 1;
        return (!oe.ctrlKey || O.value || Se) && Ae;
      }), Ce(
        [b, re],
        () => {
          b.value && !M.value ? ye.on("zoom", null) : b.value || ye.on("zoom", (oe) => {
            D.value = { x: oe.transform.x, y: oe.transform.y, zoom: oe.transform.k };
            const pe = U(oe.transform);
            I = Y(re.value, x ?? 0), E.viewportChange(pe), E.move({ event: oe, flowTransform: pe });
          });
        },
        { immediate: !0 }
      ), Ce(
        [b, ce, c, G, p, y, m],
        () => {
          ce.value && !G.value && !b.value ? ke.on(
            "wheel.zoom",
            (oe) => {
              if (se(oe, m.value))
                return !1;
              const pe = G.value || v.value, me = p.value && oe.ctrlKey;
              if (!(!y.value || ce.value || pe || me))
                return !1;
              oe.preventDefault(), oe.stopImmediatePropagation();
              const $e = ke.property("__zoom").k || 1, Se = To();
              if (!O.value && oe.ctrlKey && p.value && Se) {
                const eo = St(oe), Sn = Es(oe), cn = $e * 2 ** Sn;
                ye.scaleTo(ke, cn, eo, oe);
                return;
              }
              const Ae = oe.deltaMode === 1 ? 20 : 1;
              let De = c.value === wo.Vertical ? 0 : oe.deltaX * Ae, et = c.value === wo.Horizontal ? 0 : oe.deltaY * Ae;
              !Se && oe.shiftKey && c.value !== wo.Vertical && !De && et && (De = et, et = 0), ye.translateBy(
                ke,
                -(De / $e) * u.value,
                -(et / $e) * u.value
              );
              const at = U(ke.property("__zoom"));
              $ && clearTimeout($), q.value ? (E.move({ event: oe, flowTransform: at }), E.viewportChange(at), $ = setTimeout(() => {
                E.moveEnd({ event: oe, flowTransform: at }), E.viewportChangeEnd(at), q.value = !1;
              }, 150)) : (q.value = !0, E.moveStart({ event: oe, flowTransform: at }), E.viewportChangeStart(at));
            },
            { passive: !1 }
          ) : typeof H < "u" && ke.on(
            "wheel.zoom",
            function(oe, pe) {
              const me = !y.value && oe.type === "wheel" && !oe.ctrlKey, Ee = G.value || v.value, $e = p.value && oe.ctrlKey;
              if (!Ee && !l.value && !$e && oe.type === "wheel" || me || se(oe, m.value))
                return null;
              oe.preventDefault(), H.call(this, oe, pe);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function Y(ge, Me) {
      return Me === 2 && Array.isArray(ge) && ge.includes(2);
    }
    function W(ge, Me) {
      return ge.x !== Me.x && !Number.isNaN(Me.x) || ge.y !== Me.y && !Number.isNaN(Me.y) || ge.zoom !== Me.k && !Number.isNaN(Me.k);
    }
    function U(ge) {
      return {
        x: ge.x,
        y: ge.y,
        zoom: ge.k
      };
    }
    function se(ge, Me) {
      return ge.target.closest(`.${Me}`);
    }
    return (ge, Me) => (_(), N("div", {
      ref_key: "viewportRef",
      ref: R,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      L(jE, {
        "is-selecting": ne.value,
        "selection-key-pressed": f(P),
        class: xe({
          connecting: ee.value,
          dragging: f(C),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: ie(() => [
          L(KE, null, {
            default: ie(() => [
              qe(ge.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), QE = ["id"], ex = ["id"], tx = ["id"], nx = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, ox = /* @__PURE__ */ be({
  ...nx,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: r } = Be();
    return (o, i) => (_(), N(ue, null, [
      g("div", {
        id: `${f(Kf)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + X(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, QE),
      g("div", {
        id: `${f(Zf)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, ex),
      f(n) ? Z("", !0) : (_(), N("div", {
        key: 0,
        id: `${f(_$)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, X(f(r)), 9, tx))
    ], 64));
  }
});
function rx() {
  const e = Be();
  Ce(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function ix(e, t, n) {
  return n === _e.Left ? e - t : n === _e.Right ? e + t : e;
}
function ax(e, t, n) {
  return n === _e.Top ? e - t : n === _e.Bottom ? e + t : e;
}
const _l = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: r = _e.Top,
  type: o
}) {
  return ze("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: ix(t, e, r),
    cy: ax(n, e, r),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
_l.props = ["radius", "centerX", "centerY", "position", "type"];
_l.compatConfig = { MODE: 3 };
const nc = _l, sx = be({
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
      nodesSelectionActive: a,
      noPanClassName: s,
      getEdgeTypes: l,
      removeSelectedEdges: c,
      findEdge: u,
      findNode: d,
      isValidConnection: h,
      multiSelectionActive: p,
      disableKeyboardA11y: v,
      elementsSelectable: y,
      edgesUpdatable: m,
      edgesFocusable: k,
      hooks: E
    } = Be(), w = j(() => u(e.id)), { emit: b, on: C } = J$(w.value, i), S = Kt(Ci), V = Zn(), T = K(!1), D = K(!1), R = K(""), B = K(null), M = K("source"), q = K(null), $ = Re(
      () => typeof w.value.selectable > "u" ? y.value : w.value.selectable
    ), I = Re(() => typeof w.value.updatable > "u" ? m.value : w.value.updatable), x = Re(() => typeof w.value.focusable > "u" ? k.value : w.value.focusable);
    sn(X$, e.id), sn(K$, q);
    const A = j(() => w.value.class instanceof Function ? w.value.class(w.value) : w.value.class), O = j(() => w.value.style instanceof Function ? w.value.style(w.value) : w.value.style), P = j(() => {
      const z = w.value.type || "default", F = S?.[`edge-${z}`];
      if (F)
        return F;
      let Q = w.value.template ?? l.value[z];
      if (typeof Q == "string" && V) {
        const oe = Object.keys(V.appContext.components);
        oe && oe.includes(z) && (Q = qd(z, !1));
      }
      return Q && typeof Q != "string" ? Q : (i.error(new Qe(Ke.EDGE_TYPE_MISSING, Q)), !1);
    }), { handlePointerDown: G } = vh({
      nodeId: R,
      handleId: B,
      type: M,
      isValidConnection: h,
      edgeUpdaterType: M,
      onEdgeUpdate: J,
      onEdgeUpdateEnd: ne
    });
    return () => {
      const z = d(w.value.source), F = d(w.value.target), Q = "pathOptions" in w.value ? w.value.pathOptions : {};
      if (!z && !F)
        return i.error(new Qe(Ke.EDGE_SOURCE_TARGET_MISSING, w.value.id, w.value.source, w.value.target)), null;
      if (!z)
        return i.error(new Qe(Ke.EDGE_SOURCE_MISSING, w.value.id, w.value.source)), null;
      if (!F)
        return i.error(new Qe(Ke.EDGE_TARGET_MISSING, w.value.id, w.value.target)), null;
      if (!w.value || w.value.hidden || z.hidden || F.hidden)
        return null;
      let oe;
      r.value === ln.Strict ? oe = z.handleBounds.source : oe = [...z.handleBounds.source || [], ...z.handleBounds.target || []];
      const pe = qu(oe, w.value.sourceHandle);
      let me;
      r.value === ln.Strict ? me = F.handleBounds.target : me = [...F.handleBounds.target || [], ...F.handleBounds.source || []];
      const Ee = qu(me, w.value.targetHandle), $e = pe?.position || _e.Bottom, Se = Ee?.position || _e.Top, { x: Ae, y: De } = Yn(z, pe, $e), { x: et, y: at } = Yn(F, Ee, Se);
      return w.value.sourceX = Ae, w.value.sourceY = De, w.value.targetX = et, w.value.targetY = at, ze(
        "g",
        {
          ref: q,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${P.value === !1 ? "default" : w.value.type || "default"}`,
            s.value,
            A.value,
            {
              updating: T.value,
              selected: w.value.selected,
              animated: w.value.animated,
              inactive: !$.value && !E.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: x.value ? 0 : void 0,
          "aria-label": w.value.ariaLabel === null ? void 0 : w.value.ariaLabel ?? `Edge from ${w.value.source} to ${w.value.target}`,
          "aria-describedby": x.value ? `${Zf}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: x.value ? "group" : "img",
          ...w.value.domAttributes,
          onClick: Y,
          onContextmenu: W,
          onDblclick: U,
          onMouseenter: se,
          onMousemove: ge,
          onMouseleave: Me,
          onKeyDown: x.value ? H : void 0
        },
        [
          D.value ? null : ze(P.value === !1 ? l.value.default : P.value, {
            id: e.id,
            sourceNode: z,
            targetNode: F,
            source: w.value.source,
            target: w.value.target,
            type: w.value.type,
            updatable: I.value,
            selected: w.value.selected,
            animated: w.value.animated,
            label: w.value.label,
            labelStyle: w.value.labelStyle,
            labelShowBg: w.value.labelShowBg,
            labelBgStyle: w.value.labelBgStyle,
            labelBgPadding: w.value.labelBgPadding,
            labelBgBorderRadius: w.value.labelBgBorderRadius,
            data: w.value.data,
            events: { ...w.value.events, ...C },
            style: O.value,
            markerStart: `url('#${Mo(w.value.markerStart, t)}')`,
            markerEnd: `url('#${Mo(w.value.markerEnd, t)}')`,
            sourcePosition: $e,
            targetPosition: Se,
            sourceX: Ae,
            sourceY: De,
            targetX: et,
            targetY: at,
            sourceHandleId: w.value.sourceHandle,
            targetHandleId: w.value.targetHandle,
            interactionWidth: w.value.interactionWidth,
            ...Q
          }),
          [
            I.value === "source" || I.value === !0 ? [
              ze(
                "g",
                {
                  onMousedown: ye,
                  onMouseenter: re,
                  onMouseout: ce
                },
                ze(nc, {
                  position: $e,
                  centerX: Ae,
                  centerY: De,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            I.value === "target" || I.value === !0 ? [
              ze(
                "g",
                {
                  onMousedown: ke,
                  onMouseenter: re,
                  onMouseout: ce
                },
                ze(nc, {
                  position: Se,
                  centerX: et,
                  centerY: at,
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
    function re() {
      T.value = !0;
    }
    function ce() {
      T.value = !1;
    }
    function J(z, F) {
      b.update({ event: z, edge: w.value, connection: F });
    }
    function ne(z) {
      b.updateEnd({ event: z, edge: w.value }), D.value = !1;
    }
    function ee(z, F) {
      z.button === 0 && (D.value = !0, R.value = F ? w.value.target : w.value.source, B.value = (F ? w.value.targetHandle : w.value.sourceHandle) ?? null, M.value = F ? "target" : "source", b.updateStart({ event: z, edge: w.value }), G(z));
    }
    function Y(z) {
      var F;
      const Q = { event: z, edge: w.value };
      $.value && (a.value = !1, w.value.selected && p.value ? (c([w.value]), (F = q.value) == null || F.blur()) : n([w.value])), b.click(Q);
    }
    function W(z) {
      b.contextMenu({ event: z, edge: w.value });
    }
    function U(z) {
      b.doubleClick({ event: z, edge: w.value });
    }
    function se(z) {
      b.mouseEnter({ event: z, edge: w.value });
    }
    function ge(z) {
      b.mouseMove({ event: z, edge: w.value });
    }
    function Me(z) {
      b.mouseLeave({ event: z, edge: w.value });
    }
    function ye(z) {
      ee(z, !0);
    }
    function ke(z) {
      ee(z, !1);
    }
    function H(z) {
      var F;
      !v.value && Jf.includes(z.key) && $.value && (z.key === "Escape" ? ((F = q.value) == null || F.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), lx = sx, ux = be({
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
      connectionLineType: a,
      connectionLineStyle: s,
      connectionLineOptions: l,
      connectionStatus: c,
      viewport: u,
      findNode: d
    } = Be(), h = (e = Kt(Ci)) == null ? void 0 : e["connection-line"], p = j(() => {
      var E;
      return d((E = r.value) == null ? void 0 : E.nodeId);
    }), v = j(() => {
      var E;
      return d((E = o.value) == null ? void 0 : E.nodeId) ?? null;
    }), y = j(() => ({
      x: (i.value.x - u.value.x) / u.value.zoom,
      y: (i.value.y - u.value.y) / u.value.zoom
    })), m = j(
      () => l.value.markerStart ? `url(#${Mo(l.value.markerStart, t)})` : ""
    ), k = j(
      () => l.value.markerEnd ? `url(#${Mo(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var E, w, b;
      if (!p.value || !r.value)
        return null;
      const C = r.value.id, S = r.value.type, V = p.value.handleBounds;
      let T = V?.[S] ?? [];
      if (n.value === ln.Loose) {
        const O = V?.[S === "source" ? "target" : "source"] ?? [];
        T = [...T, ...O];
      }
      if (!T)
        return null;
      const D = (C ? T.find((O) => O.id === C) : T[0]) ?? null, R = D?.position ?? _e.Top, { x: B, y: M } = Yn(p.value, D, R);
      let q = null;
      v.value && (n.value === ln.Strict ? q = ((E = v.value.handleBounds[S === "source" ? "target" : "source"]) == null ? void 0 : E.find(
        (O) => {
          var P;
          return O.id === ((P = o.value) == null ? void 0 : P.id);
        }
      )) || null : q = ((w = [...v.value.handleBounds.source ?? [], ...v.value.handleBounds.target ?? []]) == null ? void 0 : w.find(
        (O) => {
          var P;
          return O.id === ((P = o.value) == null ? void 0 : P.id);
        }
      )) || null);
      const $ = ((b = o.value) == null ? void 0 : b.position) ?? (R ? xs[R] : null);
      if (!R || !$)
        return null;
      const I = a.value ?? l.value.type ?? hn.Bezier;
      let x = "";
      const A = {
        sourceX: B,
        sourceY: M,
        sourcePosition: R,
        targetX: y.value.x,
        targetY: y.value.y,
        targetPosition: $
      };
      return I === hn.Bezier ? [x] = kl(A) : I === hn.Step ? [x] = Ss({
        ...A,
        borderRadius: 0
      }) : I === hn.SmoothStep ? [x] = Ss(A) : I === hn.SimpleBezier ? [x] = kh(A) : x = `M${B},${M} ${y.value.x},${y.value.y}`, ze(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        ze(
          "g",
          { class: "vue-flow__connection" },
          h ? ze(h, {
            sourceX: B,
            sourceY: M,
            sourcePosition: R,
            targetX: y.value.x,
            targetY: y.value.y,
            targetPosition: $,
            sourceNode: p.value,
            sourceHandle: D,
            targetNode: v.value,
            targetHandle: q,
            markerEnd: k.value,
            markerStart: m.value,
            connectionStatus: c.value
          }) : ze("path", {
            d: x,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...s.value,
              ...l.value.style
            },
            "marker-end": k.value,
            "marker-start": m.value
          })
        )
      );
    };
  }
}), cx = ux, dx = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], fx = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, hx = /* @__PURE__ */ be({
  ...fx,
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
    return (t, n) => (_(), N("marker", {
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
      t.type === f(Jr).ArrowClosed ? (_(), N("polyline", {
        key: 0,
        style: Ge({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : Z("", !0),
      t.type === f(Jr).Arrow ? (_(), N("polyline", {
        key: 1,
        style: Ge({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : Z("", !0)
    ], 8, dx));
  }
}), px = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, vx = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, mx = /* @__PURE__ */ be({
  ...vx,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: r, defaultMarkerColor: o } = Be(), i = j(() => {
      const a = /* @__PURE__ */ new Set(), s = [], l = (c) => {
        if (c) {
          const u = Mo(c, t);
          a.has(u) || (typeof c == "object" ? s.push({ ...c, id: u, color: c.color || o.value }) : s.push({ id: u, color: o.value, type: c }), a.add(u));
        }
      };
      for (const c of [r.value.markerEnd, r.value.markerStart])
        l(c);
      for (const c of n.value)
        for (const u of [c.markerStart, c.markerEnd])
          l(u);
      return s.sort((c, u) => c.id.localeCompare(u.id));
    });
    return (a, s) => (_(), N("svg", px, [
      g("defs", null, [
        (_(!0), N(ue, null, Ie(i.value, (l) => (_(), le(hx, {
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
}), gx = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, yx = /* @__PURE__ */ be({
  ...gx,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: r } = Be();
    return (o, i) => (_(), N(ue, null, [
      L(mx),
      (_(!0), N(ue, null, Ie(f(n), (a) => (_(), N("svg", {
        key: a.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ge({ zIndex: f(L$)(a, f(t), f(r)) })
      }, [
        L(f(lx), {
          id: a.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      L(f(cx))
    ], 64));
  }
}), wx = be({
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
      emits: a,
      removeSelectedNodes: s,
      addSelectedNodes: l,
      updateNodeDimensions: c,
      onUpdateNodeInternals: u,
      getNodeTypes: d,
      nodeExtent: h,
      elevateNodesOnSelect: p,
      disableKeyboardA11y: v,
      ariaLiveMessage: y,
      snapToGrid: m,
      snapGrid: k,
      nodeDragThreshold: E,
      nodesDraggable: w,
      elementsSelectable: b,
      nodesConnectable: C,
      nodesFocusable: S,
      hooks: V
    } = Be(), T = K(null);
    sn(fh, T), sn(bl, e.id);
    const D = Kt(Ci), R = Zn(), B = gh(), { node: M, parentNode: q } = mh(e.id), { emit: $, on: I } = tE(M, a), x = Re(() => typeof M.draggable > "u" ? w.value : M.draggable), A = Re(() => typeof M.selectable > "u" ? b.value : M.selectable), O = Re(() => typeof M.connectable > "u" ? C.value : M.connectable), P = Re(() => typeof M.focusable > "u" ? S.value : M.focusable), G = j(
      () => A.value || x.value || V.value.nodeClick.hasListeners() || V.value.nodeDoubleClick.hasListeners() || V.value.nodeMouseEnter.hasListeners() || V.value.nodeMouseMove.hasListeners() || V.value.nodeMouseLeave.hasListeners()
    ), re = Re(() => !!M.dimensions.width && !!M.dimensions.height), ce = j(() => {
      const F = M.type || "default", Q = D?.[`node-${F}`];
      if (Q)
        return Q;
      let oe = M.template || d.value[F];
      if (typeof oe == "string" && R) {
        const pe = Object.keys(R.appContext.components);
        pe && pe.includes(F) && (oe = qd(F, !1));
      }
      return oe && typeof oe != "string" ? oe : (a.error(new Qe(Ke.NODE_TYPE_MISSING, oe)), !1);
    }), J = hh({
      id: e.id,
      el: T,
      disabled: () => !x.value,
      selectable: A,
      dragHandle: () => M.dragHandle,
      onStart(F) {
        $.dragStart(F);
      },
      onDrag(F) {
        $.drag(F);
      },
      onStop(F) {
        $.dragStop(F);
      },
      onClick(F) {
        H(F);
      }
    }), ne = j(() => M.class instanceof Function ? M.class(M) : M.class), ee = j(() => {
      const F = (M.style instanceof Function ? M.style(M) : M.style) || {}, Q = M.width instanceof Function ? M.width(M) : M.width, oe = M.height instanceof Function ? M.height(M) : M.height;
      return !F.width && Q && (F.width = typeof Q == "string" ? Q : `${Q}px`), !F.height && oe && (F.height = typeof oe == "string" ? oe : `${oe}px`), F;
    }), Y = Re(() => Number(M.zIndex ?? ee.value.zIndex ?? 0));
    return u((F) => {
      (F.includes(e.id) || !F.length) && U();
    }), Ye(() => {
      Ce(
        () => M.hidden,
        (F = !1, Q, oe) => {
          !F && T.value && (e.resizeObserver.observe(T.value), oe(() => {
            T.value && e.resizeObserver.unobserve(T.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ce([() => M.type, () => M.sourcePosition, () => M.targetPosition], () => {
      Fe(() => {
        c([{ id: e.id, nodeElement: T.value, forceUpdate: !0 }]);
      });
    }), Ce(
      [
        () => M.position.x,
        () => M.position.y,
        () => {
          var F;
          return (F = q.value) == null ? void 0 : F.computedPosition.x;
        },
        () => {
          var F;
          return (F = q.value) == null ? void 0 : F.computedPosition.y;
        },
        () => {
          var F;
          return (F = q.value) == null ? void 0 : F.computedPosition.z;
        },
        Y,
        () => M.selected,
        () => M.dimensions.height,
        () => M.dimensions.width,
        () => {
          var F;
          return (F = q.value) == null ? void 0 : F.dimensions.height;
        },
        () => {
          var F;
          return (F = q.value) == null ? void 0 : F.dimensions.width;
        }
      ],
      ([F, Q, oe, pe, me, Ee]) => {
        const $e = {
          x: F,
          y: Q,
          z: Ee + (p.value && M.selected ? 1e3 : 0)
        };
        typeof oe < "u" && typeof pe < "u" ? M.computedPosition = T$({ x: oe, y: pe, z: me }, $e) : M.computedPosition = $e;
      },
      { flush: "post", immediate: !0 }
    ), Ce([() => M.extent, h], ([F, Q], [oe, pe]) => {
      (F !== oe || Q !== pe) && W();
    }), M.extent === "parent" || typeof M.extent == "object" && "range" in M.extent && M.extent.range === "parent" ? ps(() => re).toBe(!0).then(W) : W(), () => M.hidden ? null : ze(
      "div",
      {
        ref: T,
        "data-id": M.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${ce.value === !1 ? "default" : M.type || "default"}`,
          {
            [n.value]: x.value,
            dragging: J?.value,
            draggable: x.value,
            selected: M.selected,
            selectable: A.value,
            parent: M.isParent
          },
          ne.value
        ],
        style: {
          visibility: re.value ? "visible" : "hidden",
          zIndex: M.computedPosition.z ?? Y.value,
          transform: `translate(${M.computedPosition.x}px,${M.computedPosition.y}px)`,
          pointerEvents: G.value ? "all" : "none",
          ...ee.value
        },
        tabIndex: P.value ? 0 : void 0,
        role: P.value ? "group" : void 0,
        "aria-describedby": v.value ? void 0 : `${Kf}-${t}`,
        "aria-label": M.ariaLabel,
        "aria-roledescription": "node",
        ...M.domAttributes,
        onMouseenter: se,
        onMousemove: ge,
        onMouseleave: Me,
        onContextmenu: ye,
        onClick: H,
        onDblclick: ke,
        onKeydown: z
      },
      [
        ze(ce.value === !1 ? d.value.default : ce.value, {
          id: M.id,
          type: M.type,
          data: M.data,
          events: { ...M.events, ...I },
          selected: M.selected,
          resizing: M.resizing,
          dragging: J.value,
          connectable: O.value,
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
    function W() {
      const F = M.computedPosition, { computedPosition: Q, position: oe } = yl(
        M,
        m.value ? xi(F, k.value) : F,
        a.error,
        h.value,
        q.value
      );
      (M.computedPosition.x !== Q.x || M.computedPosition.y !== Q.y) && (M.computedPosition = { ...M.computedPosition, ...Q }), (M.position.x !== oe.x || M.position.y !== oe.y) && (M.position = oe);
    }
    function U() {
      T.value && c([{ id: e.id, nodeElement: T.value, forceUpdate: !0 }]);
    }
    function se(F) {
      J?.value || $.mouseEnter({ event: F, node: M });
    }
    function ge(F) {
      J?.value || $.mouseMove({ event: F, node: M });
    }
    function Me(F) {
      J?.value || $.mouseLeave({ event: F, node: M });
    }
    function ye(F) {
      return $.contextMenu({ event: F, node: M });
    }
    function ke(F) {
      return $.doubleClick({ event: F, node: M });
    }
    function H(F) {
      A.value && (!r.value || !x.value || E.value > 0) && Cs(
        M,
        i.value,
        l,
        s,
        o,
        !1,
        T.value
      ), $.click({ event: F, node: M });
    }
    function z(F) {
      if (!($s(F) || v.value))
        if (Jf.includes(F.key) && A.value) {
          const Q = F.key === "Escape";
          Cs(
            M,
            i.value,
            l,
            s,
            o,
            Q,
            T.value
          );
        } else x.value && M.selected && Vn[F.key] && (F.preventDefault(), y.value = `Moved selected node ${F.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~M.position.x}, y: ${~~M.position.y}`, B(
          {
            x: Vn[F.key].x,
            y: Vn[F.key].y
          },
          F.shiftKey
        ));
    }
  }
}), bx = wx, kx = {
  height: "0",
  width: "0"
}, _x = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, $x = /* @__PURE__ */ be({
  ..._x,
  setup(e) {
    const { viewportRef: t } = Be(), n = Re(() => {
      var r;
      return (r = t.value) == null ? void 0 : r.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (r, o) => (_(), N("svg", null, [
      (_(), N("foreignObject", kx, [
        (_(), le(jm, {
          to: n.value,
          disabled: !n.value
        }, [
          qe(r.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function Ex(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = Be();
  return j(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const xx = { class: "vue-flow__nodes vue-flow__container" }, Cx = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, Sx = /* @__PURE__ */ be({
  ...Cx,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: r } = Be(), o = Ex(), i = K();
    return Ce(
      o,
      (a) => {
        a && Fe(() => {
          r.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), Ye(() => {
      i.value = new ResizeObserver((a) => {
        const s = a.map((l) => ({
          id: l.target.getAttribute("data-id"),
          nodeElement: l.target,
          forceUpdate: !0
        }));
        Fe(() => n(s));
      });
    }), it(() => {
      var a;
      return (a = i.value) == null ? void 0 : a.disconnect();
    }), (a, s) => (_(), N("div", xx, [
      i.value ? (_(!0), N(ue, { key: 0 }, Ie(f(t), (l, c, u, d) => {
        const h = [l.id];
        if (d && d.key === l.id && Zm(d, h))
          return d;
        const p = (_(), le(f(bx), {
          id: l.id,
          key: l.id,
          "resize-observer": i.value
        }, null, 8, ["id", "resize-observer"]));
        return p.memo = h, p;
      }, s, 0), 128)) : Z("", !0)
    ]));
  }
});
function Nx() {
  const { emits: e } = Be();
  Ye(() => {
    if (dh()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new Qe(Ke.MISSING_STYLES));
    }
  });
}
const Ix = /* @__PURE__ */ g("div", { class: "vue-flow__edge-labels" }, null, -1), Mx = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, $h = /* @__PURE__ */ be({
  ...Mx,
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
    const r = e, o = Ud(), i = Ji(r, "modelValue", n), a = Ji(r, "nodes", n), s = Ji(r, "edges", n), l = Be(r), c = iE({ modelValue: i, nodes: a, edges: s }, r, l);
    return sE(n, l.hooks), rx(), Nx(), sn(Ci, o), Xm(c), t(l), (u, d) => (_(), N("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      L(JE, null, {
        default: ie(() => [
          L(yx),
          Ix,
          L(Sx),
          qe(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      qe(u.$slots, "default"),
      L(ox)
    ], 512));
  }
}), Tx = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Eh = /* @__PURE__ */ be({
  ...Tx,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Be(), r = j(() => `${t.position}`.split("-"));
    return (o, i) => (_(), N("div", {
      class: xe(["vue-flow__panel", r.value]),
      style: Ge({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      qe(o.$slots, "default")
    ], 6));
  }
}), Ao = 216, qo = 76, Ns = 64, po = 6, Is = 10, ua = Is * 2, xh = 34, Ax = 4, Ms = 26, ni = 304, Ox = 20;
function Ch(e, t = !1) {
  const r = e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 0, o = t ? xh : 0, i = Math.max(1, Math.floor((ni - ua - o + po) / (Ns + po))), a = r ? Math.min(r, Ax, i) : 0, s = r ? Math.ceil(r / a) : 0, l = r <= 2 ? Ao : ua + o + a * Ns + (a - 1) * po, c = Math.min(ni, Math.max(Ao, l)), u = a ? Math.floor((c - ua - o - (a - 1) * po) / a) : 0;
  return {
    width: c,
    height: qo + Math.max(0, s - 1) * Ms,
    columns: a,
    rows: s,
    cellWidth: u
  };
}
const Rx = ["title", "aria-label"], Dx = ["title"], Px = {
  key: 2,
  class: "wfn-lock",
  title: "Workflow input/output step — locked and can’t be deleted"
}, Lx = { class: "wfn-well" }, Vx = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, Bx = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, zx = { class: "wfn-body" }, Fx = { class: "wfn-kind" }, Hx = { class: "wfn-title" }, Ux = {
  key: 0,
  class: "wfn-sub"
}, qx = {
  key: 3,
  class: "wfn-await"
}, Wx = {
  key: 0,
  class: "wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, Gx = ["title"], Yx = {
  key: 2,
  class: "wfn-failport"
}, jx = {
  key: 0,
  class: "wfn-faillabel"
}, Sh = /* @__PURE__ */ be({
  __name: "WorkflowNode",
  props: {
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = j(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), r = j(() => t.data.boundaryRole), o = j(() => r.value !== "start"), i = j(() => r.value !== "finish" && r.value !== "error"), a = { position: "relative", transform: "none", left: "auto", top: "auto" }, s = { position: "relative", transform: "none", left: "auto", top: "auto", width: "9px", height: "9px" }, l = j(() => Ch(t.data.outPorts, t.data.failedPort)), c = j(() => ({
      width: `${l.value.width}px`,
      minHeight: `${l.value.height}px`,
      "--wfn-port-columns": String(l.value.columns),
      "--wfn-port-rows": String(l.value.rows),
      "--wfn-port-cell-width": `${l.value.cellWidth}px`,
      "--wfn-port-row-height": `${Ms}px`,
      "--wfn-port-left": `${Is}px`,
      "--wfn-port-right": `${Is + (t.data.failedPort ? xh : 0)}px`,
      "--wfn-port-gap": `${po}px`,
      "--wfn-port-min-width": `${Ns}px`,
      ...n.value ? {
        paddingBottom: `${Ox + Math.max(0, l.value.rows - 1) * Ms}px`
      } : {}
    }));
    return (u, d) => (_(), N("div", {
      class: xe(["wfn", [
        `wfn--${e.data.kind}`,
        f(Kd)(e.data.hueVar),
        e.selected && "wfn--selected",
        `is-${e.data.runStatus}`,
        n.value && "wfn--ports",
        e.data.failedPort && "wfn--has-failport",
        e.data.pinned && "wfn--pinned",
        e.data.failedWired && "wfn--failwired",
        e.data.issue && "wfn--issue",
        r.value && `wfn--boundary wfn--boundary-${r.value}`
      ]]),
      style: Ge(c.value),
      title: e.data.issue || e.data.ref || e.data.title,
      role: "group",
      "aria-label": `${e.data.kindLabel}: ${e.data.title}${e.data.runStatus !== "idle" ? `, ${e.data.runStatus}` : ""}`
    }, [
      e.data.issue ? (_(), N("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        L(f(ae), { icon: "tabler:alert-triangle" })
      ], 8, Dx)) : Z("", !0),
      o.value ? (_(), N(ue, { key: 1 }, [
        L(f(It), {
          id: "in-top",
          type: "target",
          position: f(_e).Top,
          class: "wfn-port",
          "aria-label": "Connect into step",
          title: "Connect into step"
        }, null, 8, ["position"]),
        L(f(It), {
          id: "in-left",
          type: "target",
          position: f(_e).Left,
          class: "wfn-port",
          "aria-label": "Connect into step",
          title: "Connect into step"
        }, null, 8, ["position"])
      ], 64)) : Z("", !0),
      d[1] || (d[1] = g("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      e.data.pinned ? (_(), N("span", Px, [
        L(f(ae), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        })
      ])) : Z("", !0),
      g("div", Lx, [
        L(f(ae), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        e.data.runStatus === "completed" ? (_(), N("span", Vx, [
          L(f(ae), { icon: "tabler:check" })
        ])) : e.data.runStatus === "failed" ? (_(), N("span", Bx, [
          L(f(ae), { icon: "tabler:x" })
        ])) : Z("", !0)
      ]),
      g("div", zx, [
        g("div", Fx, X(e.data.kindLabel), 1),
        g("div", Hx, X(e.data.title), 1),
        e.data.sub ? (_(), N("div", Ux, X(e.data.sub), 1)) : Z("", !0)
      ]),
      e.data.runStatus === "awaiting" ? (_(), N("span", qx, [
        d[0] || (d[0] = g("span", {
          class: "wfn-await-pulse",
          "aria-hidden": "true"
        }, null, -1)),
        g("span", null, X(e.data.awaitingLabel || "Waiting for review"), 1)
      ])) : Z("", !0),
      i.value ? (_(), N(ue, { key: 4 }, [
        n.value ? (_(), N("span", Wx, [
          (_(!0), N(ue, null, Ie(e.data.outPorts, (h) => (_(), N("span", {
            key: h.id,
            class: "wfn-portslot"
          }, [
            L(f(It), {
              id: h.id,
              type: "source",
              position: f(_e).Bottom,
              class: xe(["wfn-port wfn-port--named", `wfn-port--${h.id}`]),
              style: a,
              "aria-label": `Connect from ${h.label}`,
              title: `Connect from ${h.label}`
            }, null, 8, ["id", "position", "class", "aria-label", "title"]),
            g("span", {
              class: "wfn-portlabel",
              title: h.label
            }, X(h.label), 9, Gx)
          ]))), 128))
        ])) : (_(), N(ue, { key: 1 }, [
          L(f(It), {
            id: "out-bottom",
            type: "source",
            position: f(_e).Bottom,
            class: "wfn-port",
            "aria-label": "Connect from output",
            title: "Connect from output"
          }, null, 8, ["position"]),
          L(f(It), {
            id: "out-right",
            type: "source",
            position: f(_e).Right,
            class: "wfn-port",
            "aria-label": "Connect from output",
            title: "Connect from output"
          }, null, 8, ["position"])
        ], 64)),
        e.data.failedPort ? (_(), N("span", Yx, [
          L(f(It), {
            id: "failed",
            type: "source",
            position: f(_e).Right,
            class: "wfn-port wfn-port--failed wfn-port--failaff",
            style: s,
            "aria-label": "Connect from Failed",
            title: "Connect from Failed"
          }, null, 8, ["position"]),
          e.data.failedWired ? (_(), N("span", jx, "Failed")) : Z("", !0)
        ])) : Z("", !0)
      ], 64)) : Z("", !0)
    ], 14, Rx));
  }
});
var Ts = "http://www.w3.org/1999/xhtml";
const oc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Ts,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Nh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), oc.hasOwnProperty(t) ? { space: oc[t], local: e } : e;
}
function Xx(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Ts && t.documentElement.namespaceURI === Ts ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Kx(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Ih(e) {
  var t = Nh(e);
  return (t.local ? Kx : Xx)(t);
}
function Zx() {
}
function Mh(e) {
  return e == null ? Zx : function() {
    return this.querySelector(e);
  };
}
function Jx(e) {
  typeof e != "function" && (e = Mh(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new yt(r, this._parents);
}
function Qx(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function eC() {
  return [];
}
function tC(e) {
  return e == null ? eC : function() {
    return this.querySelectorAll(e);
  };
}
function nC(e) {
  return function() {
    return Qx(e.apply(this, arguments));
  };
}
function oC(e) {
  typeof e == "function" ? e = nC(e) : e = tC(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var a = t[i], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (r.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new yt(r, o);
}
function rC(e) {
  return function() {
    return this.matches(e);
  };
}
function Th(e) {
  return function(t) {
    return t.matches(e);
  };
}
var iC = Array.prototype.find;
function aC(e) {
  return function() {
    return iC.call(this.children, e);
  };
}
function sC() {
  return this.firstElementChild;
}
function lC(e) {
  return this.select(e == null ? sC : aC(typeof e == "function" ? e : Th(e)));
}
var uC = Array.prototype.filter;
function cC() {
  return Array.from(this.children);
}
function dC(e) {
  return function() {
    return uC.call(this.children, e);
  };
}
function fC(e) {
  return this.selectAll(e == null ? cC : dC(typeof e == "function" ? e : Th(e)));
}
function hC(e) {
  typeof e != "function" && (e = rC(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = [], l, c = 0; c < a; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && s.push(l);
  return new yt(r, this._parents);
}
function Ah(e) {
  return new Array(e.length);
}
function pC() {
  return new yt(this._enter || this._groups.map(Ah), this._parents);
}
function oi(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
oi.prototype = {
  constructor: oi,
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
function vC(e) {
  return function() {
    return e;
  };
}
function mC(e, t, n, r, o, i) {
  for (var a = 0, s, l = t.length, c = i.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = i[a], r[a] = s) : n[a] = new oi(e, i[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function gC(e, t, n, r, o, i, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, i[s], s, i) + "", (l = c.get(p)) ? (r[s] = l, l.__data__ = i[s], c.delete(p)) : n[s] = new oi(e, i[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function yC(e) {
  return e.__data__;
}
function wC(e, t) {
  if (!arguments.length) return Array.from(this, yC);
  var n = t ? gC : mC, r = this._parents, o = this._groups;
  typeof e != "function" && (e = vC(e));
  for (var i = o.length, a = new Array(i), s = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], h = d.length, p = bC(e.call(u, u && u.__data__, c, r)), v = p.length, y = s[c] = new Array(v), m = a[c] = new Array(v), k = l[c] = new Array(h);
    n(u, d, y, m, k, p, t);
    for (var E = 0, w = 0, b, C; E < v; ++E)
      if (b = y[E]) {
        for (E >= w && (w = E + 1); !(C = m[w]) && ++w < v; ) ;
        b._next = C || null;
      }
  }
  return a = new yt(a, r), a._enter = s, a._exit = l, a;
}
function bC(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function kC() {
  return new yt(this._exit || this._groups.map(Ah), this._parents);
}
function _C(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function $C(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, a = Math.min(o, i), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = r[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new yt(s, this._parents);
}
function EC() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], a; --o >= 0; )
      (a = r[o]) && (i && a.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(a, i), i = a);
  return this;
}
function xC(e) {
  e || (e = CC);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var a = n[i], s = a.length, l = o[i] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new yt(o, this._parents).order();
}
function CC(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function SC() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function NC() {
  return Array.from(this);
}
function IC() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var a = r[o];
      if (a) return a;
    }
  return null;
}
function MC() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function TC() {
  return !this.node();
}
function AC(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, a = o.length, s; i < a; ++i)
      (s = o[i]) && e.call(s, s.__data__, i, o);
  return this;
}
function OC(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function RC(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function DC(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function PC(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function LC(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function VC(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function BC(e, t) {
  var n = Nh(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? RC : OC : typeof t == "function" ? n.local ? VC : LC : n.local ? PC : DC)(n, t));
}
function Oh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function zC(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function FC(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function HC(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function UC(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? zC : typeof t == "function" ? HC : FC)(e, t, n ?? "")) : qC(this.node(), e);
}
function qC(e, t) {
  return e.style.getPropertyValue(t) || Oh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function WC(e) {
  return function() {
    delete this[e];
  };
}
function GC(e, t) {
  return function() {
    this[e] = t;
  };
}
function YC(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function jC(e, t) {
  return arguments.length > 1 ? this.each((t == null ? WC : typeof t == "function" ? YC : GC)(e, t)) : this.node()[e];
}
function Rh(e) {
  return e.trim().split(/^|\s+/);
}
function $l(e) {
  return e.classList || new Dh(e);
}
function Dh(e) {
  this._node = e, this._names = Rh(e.getAttribute("class") || "");
}
Dh.prototype = {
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
function Ph(e, t) {
  for (var n = $l(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function Lh(e, t) {
  for (var n = $l(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function XC(e) {
  return function() {
    Ph(this, e);
  };
}
function KC(e) {
  return function() {
    Lh(this, e);
  };
}
function ZC(e, t) {
  return function() {
    (t.apply(this, arguments) ? Ph : Lh)(this, e);
  };
}
function JC(e, t) {
  var n = Rh(e + "");
  if (arguments.length < 2) {
    for (var r = $l(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? ZC : t ? XC : KC)(n, t));
}
function QC() {
  this.textContent = "";
}
function eS(e) {
  return function() {
    this.textContent = e;
  };
}
function tS(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function nS(e) {
  return arguments.length ? this.each(e == null ? QC : (typeof e == "function" ? tS : eS)(e)) : this.node().textContent;
}
function oS() {
  this.innerHTML = "";
}
function rS(e) {
  return function() {
    this.innerHTML = e;
  };
}
function iS(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function aS(e) {
  return arguments.length ? this.each(e == null ? oS : (typeof e == "function" ? iS : rS)(e)) : this.node().innerHTML;
}
function sS() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function lS() {
  return this.each(sS);
}
function uS() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function cS() {
  return this.each(uS);
}
function dS(e) {
  var t = typeof e == "function" ? e : Ih(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function fS() {
  return null;
}
function hS(e, t) {
  var n = typeof e == "function" ? e : Ih(e), r = t == null ? fS : typeof t == "function" ? t : Mh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function pS() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function vS() {
  return this.each(pS);
}
function mS() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function gS() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function yS(e) {
  return this.select(e ? gS : mS);
}
function wS(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function bS(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function kS(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function _S(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function $S(e, t, n) {
  return function() {
    var r = this.__on, o, i = bS(t);
    if (r) {
      for (var a = 0, s = r.length; a < s; ++a)
        if ((o = r[a]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = i, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, i, n), o = { type: e.type, name: e.name, value: t, listener: i, options: n }, r ? r.push(o) : this.__on = [o];
  };
}
function ES(e, t, n) {
  var r = kS(e + ""), o, i = r.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, c = s.length, u; l < c; ++l)
        for (o = 0, u = s[l]; o < i; ++o)
          if ((a = r[o]).type === u.type && a.name === u.name)
            return u.value;
    }
    return;
  }
  for (s = t ? $S : _S, o = 0; o < i; ++o) this.each(s(r[o], t, n));
  return this;
}
function Vh(e, t, n) {
  var r = Oh(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function xS(e, t) {
  return function() {
    return Vh(this, e, t);
  };
}
function CS(e, t) {
  return function() {
    return Vh(this, e, t.apply(this, arguments));
  };
}
function SS(e, t) {
  return this.each((typeof t == "function" ? CS : xS)(e, t));
}
function* NS() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, a; o < i; ++o)
      (a = r[o]) && (yield a);
}
var IS = [null];
function yt(e, t) {
  this._groups = e, this._parents = t;
}
function MS() {
  return this;
}
yt.prototype = {
  constructor: yt,
  select: Jx,
  selectAll: oC,
  selectChild: lC,
  selectChildren: fC,
  filter: hC,
  data: wC,
  enter: pC,
  exit: kC,
  join: _C,
  merge: $C,
  selection: MS,
  order: EC,
  sort: xC,
  call: SC,
  nodes: NC,
  node: IC,
  size: MC,
  empty: TC,
  each: AC,
  attr: BC,
  style: UC,
  property: jC,
  classed: JC,
  text: nS,
  html: aS,
  raise: lS,
  lower: cS,
  append: dS,
  insert: hS,
  remove: vS,
  clone: yS,
  datum: wS,
  on: ES,
  dispatch: SS,
  [Symbol.iterator]: NS
};
function Oo(e) {
  return typeof e == "string" ? new yt([[document.querySelector(e)]], [document.documentElement]) : new yt([[e]], IS);
}
function TS(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function rc(e, t) {
  if (e = TS(e), t === void 0 && (t = e.currentTarget), t) {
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
var AS = { value: () => {
} };
function Bh() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new Ir(n);
}
function Ir(e) {
  this._ = e;
}
function OS(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
Ir.prototype = Bh.prototype = {
  constructor: Ir,
  on: function(e, t) {
    var n = this._, r = OS(e + "", n), o, i = -1, a = r.length;
    if (arguments.length < 2) {
      for (; ++i < a; ) if ((o = (e = r[i]).type) && (o = RS(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < a; )
      if (o = (e = r[i]).type) n[o] = ic(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = ic(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new Ir(e);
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
function RS(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function ic(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = AS, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const DS = { passive: !1 }, Ro = { capture: !0, passive: !1 };
function ca(e) {
  e.stopImmediatePropagation();
}
function Bn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function PS(e) {
  var t = e.document.documentElement, n = Oo(e).on("dragstart.drag", Bn, Ro);
  "onselectstart" in t ? n.on("selectstart.drag", Bn, Ro) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function LS(e, t) {
  var n = e.document.documentElement, r = Oo(e).on("dragstart.drag", null);
  t && (r.on("click.drag", Bn, Ro), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const hr = (e) => () => e;
function As(e, {
  sourceEvent: t,
  subject: n,
  target: r,
  identifier: o,
  active: i,
  x: a,
  y: s,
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
    x: { value: a, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
As.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function VS(e) {
  return !e.ctrlKey && !e.button;
}
function BS() {
  return this.parentNode;
}
function zS(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function FS() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function HS() {
  var e = VS, t = BS, n = zS, r = FS, o = {}, i = Bh("start", "drag", "end"), a = 0, s, l, c, u, d = 0;
  function h(b) {
    b.on("mousedown.drag", p).filter(r).on("touchstart.drag", m).on("touchmove.drag", k, DS).on("touchend.drag touchcancel.drag", E).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(b, C) {
    if (!(u || !e.call(this, b, C))) {
      var S = w(this, t.call(this, b, C), b, C, "mouse");
      S && (Oo(b.view).on("mousemove.drag", v, Ro).on("mouseup.drag", y, Ro), PS(b.view), ca(b), c = !1, s = b.clientX, l = b.clientY, S("start", b));
    }
  }
  function v(b) {
    if (Bn(b), !c) {
      var C = b.clientX - s, S = b.clientY - l;
      c = C * C + S * S > d;
    }
    o.mouse("drag", b);
  }
  function y(b) {
    Oo(b.view).on("mousemove.drag mouseup.drag", null), LS(b.view, c), Bn(b), o.mouse("end", b);
  }
  function m(b, C) {
    if (e.call(this, b, C)) {
      var S = b.changedTouches, V = t.call(this, b, C), T = S.length, D, R;
      for (D = 0; D < T; ++D)
        (R = w(this, V, b, C, S[D].identifier, S[D])) && (ca(b), R("start", b, S[D]));
    }
  }
  function k(b) {
    var C = b.changedTouches, S = C.length, V, T;
    for (V = 0; V < S; ++V)
      (T = o[C[V].identifier]) && (Bn(b), T("drag", b, C[V]));
  }
  function E(b) {
    var C = b.changedTouches, S = C.length, V, T;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), V = 0; V < S; ++V)
      (T = o[C[V].identifier]) && (ca(b), T("end", b, C[V]));
  }
  function w(b, C, S, V, T, D) {
    var R = i.copy(), B = rc(D || S, C), M, q, $;
    if (($ = n.call(b, new As("beforestart", {
      sourceEvent: S,
      target: h,
      identifier: T,
      active: a,
      x: B[0],
      y: B[1],
      dx: 0,
      dy: 0,
      dispatch: R
    }), V)) != null)
      return M = $.x - B[0] || 0, q = $.y - B[1] || 0, function I(x, A, O) {
        var P = B, G;
        switch (x) {
          case "start":
            o[T] = I, G = a++;
            break;
          case "end":
            delete o[T], --a;
          case "drag":
            B = rc(O || A, C), G = a;
            break;
        }
        R.call(
          x,
          b,
          new As(x, {
            sourceEvent: A,
            subject: $,
            target: h,
            identifier: T,
            active: G,
            x: B[0] + M,
            y: B[1] + q,
            dx: B[0] - P[0],
            dy: B[1] - P[1],
            dispatch: R
          }),
          V
        );
      };
  }
  return h.filter = function(b) {
    return arguments.length ? (e = typeof b == "function" ? b : hr(!!b), h) : e;
  }, h.container = function(b) {
    return arguments.length ? (t = typeof b == "function" ? b : hr(b), h) : t;
  }, h.subject = function(b) {
    return arguments.length ? (n = typeof b == "function" ? b : hr(b), h) : n;
  }, h.touchable = function(b) {
    return arguments.length ? (r = typeof b == "function" ? b : hr(!!b), h) : r;
  }, h.on = function() {
    var b = i.on.apply(i, arguments);
    return b === i ? h : b;
  }, h.clickDistance = function(b) {
    return arguments.length ? (d = (b = +b) * b, h) : Math.sqrt(d);
  }, h;
}
var En = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(En || {});
function US({ width: e, prevWidth: t, height: n, prevHeight: r, invertX: o, invertY: i }) {
  const a = e - t, s = n - r, l = [a > 0 ? 1 : a < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
  return a && o && (l[0] = l[0] * -1), s && i && (l[1] = l[1] * -1), l;
}
const qS = {
  [En.Line]: "right",
  [En.Handle]: "bottom-right"
}, WS = {
  [En.Line]: "borderColor",
  [En.Handle]: "backgroundColor"
}, GS = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, ac = /* @__PURE__ */ be({
  ...GS,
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
    }, { findNode: i, emits: a, viewport: s, noDragClassName: l } = Be(), c = ph(), u = K();
    let d = o, h = r;
    const p = Re(() => n.position ?? qS[n.variant]), v = j(() => p.value.split("-")), y = Re(() => n.color ? { [WS[n.variant]]: n.color } : {}), m = Re(() => n.variant === En.Handle), k = j(() => m.value && n.autoScale ? `${Math.max(1 / s.value.zoom, 1)}` : void 0);
    return Wd((E) => {
      if (!u.value || !n.nodeId)
        return;
      const w = Oo(u.value), b = p.value.includes("right") || p.value.includes("left"), C = p.value.includes("bottom") || p.value.includes("top"), S = p.value.includes("left"), V = p.value.includes("top"), T = HS().on("start", (D) => {
        const R = i(n.nodeId), { xSnapped: B, ySnapped: M } = c(D);
        h = {
          width: R?.dimensions.width ?? 0,
          height: R?.dimensions.height ?? 0,
          x: R?.position.x ?? 0,
          y: R?.position.y ?? 0
        }, d = {
          ...h,
          pointerX: B,
          pointerY: M,
          aspectRatio: h.width / h.height
        }, t("resizeStart", { event: D, params: h });
      }).on("drag", (D) => {
        var R;
        const { xSnapped: B, ySnapped: M } = c(D), q = i(n.nodeId);
        if (q) {
          const $ = [], {
            pointerX: I,
            pointerY: x,
            width: A,
            height: O,
            x: P,
            y: G,
            aspectRatio: re
          } = d, { x: ce, y: J, width: ne, height: ee } = h, Y = Math.floor(b ? B - I : 0), W = Math.floor(C ? M - x : 0);
          let U = jt(A + (S ? -Y : Y), n.minWidth, n.maxWidth), se = jt(O + (V ? -W : W), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const z = U / se;
            let F = re;
            typeof n.keepAspectRatio == "number" && z !== n.keepAspectRatio && (F = n.keepAspectRatio);
            const Q = b && C, oe = b && !C, pe = C && !b;
            U = z <= F && Q || pe ? se * F : U, se = z > F && Q || oe ? U / F : se, U >= n.maxWidth ? (U = n.maxWidth, se = n.maxWidth / F) : U <= n.minWidth && (U = n.minWidth, se = n.minWidth / F), se >= n.maxHeight ? (se = n.maxHeight, U = n.maxHeight * F) : se <= n.minHeight && (se = n.minHeight, U = n.minHeight * F);
          }
          const ge = U !== ne, Me = se !== ee;
          if (S || V) {
            const z = S ? P - (U - A) : P, F = V ? G - (se - O) : G, Q = z !== ce && ge, oe = F !== J && Me;
            if (Q || oe) {
              const pe = {
                id: q.id,
                type: "position",
                from: q.position,
                position: {
                  x: Q ? z : ce,
                  y: oe ? F : J
                }
              };
              $.push(pe), h.x = pe.position.x, h.y = pe.position.y;
            }
          }
          if (n.nodeId && (ge || Me)) {
            const z = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: U,
                height: se
              }
            };
            $.push(z), h.width = U, h.height = se;
          }
          if ($.length === 0)
            return;
          const ye = US({
            width: h.width,
            prevWidth: ne,
            height: h.height,
            prevHeight: ee,
            invertX: S,
            invertY: V
          }), ke = { ...h, direction: ye };
          if (((R = n.shouldResize) == null ? void 0 : R.call(n, D, ke)) === !1)
            return;
          t("resize", { event: D, params: ke }), a.nodesChange($);
        }
      }).on("end", (D) => {
        if (n.nodeId) {
          const R = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: D, params: h }), a.nodesChange([R]);
        }
      });
      w.call(T), E(() => {
        w.on(".drag", null);
      });
    }), (E, w) => (_(), N("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: xe(["vue-flow__resize-control", [...v.value, E.variant, f(l)]]),
      style: Ge({
        ...y.value,
        scale: k.value
      })
    }, [
      qe(E.$slots, "default")
    ], 6));
  }
}), YS = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, zh = /* @__PURE__ */ be({
  ...YS,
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
    const n = e, { findNode: r, emits: o } = Be(), i = ["top-left", "top-right", "bottom-left", "bottom-right"], a = ["top", "right", "bottom", "left"], s = Kt(bl, null), l = Re(() => typeof n.nodeId == "string" ? n.nodeId : s), c = j(() => r(l.value));
    return Ce(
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
      ([u, d, h, p, v]) => {
        const y = c.value;
        if (y && v) {
          const m = {
            id: y.id,
            type: "dimensions",
            updateStyle: !0,
            dimensions: {
              width: y.dimensions.width,
              height: y.dimensions.height
            }
          };
          u && y.dimensions.width < u && (m.dimensions.width = u), d && y.dimensions.height < d && (m.dimensions.height = d), h && y.dimensions.width > h && (m.dimensions.width = h), p && y.dimensions.height > p && (m.dimensions.height = p), (m.dimensions.width !== y.dimensions.width || m.dimensions.height !== y.dimensions.height) && o.nodesChange([m]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? (_(), N(ue, { key: 0 }, [
      (_(), N(ue, null, Ie(a, (h) => L(ac, {
        key: h,
        class: xe(u.lineClassName),
        style: Ge(u.lineStyle),
        "node-id": l.value,
        position: h,
        variant: f(En).Line,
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
      (_(), N(ue, null, Ie(i, (h) => L(ac, {
        key: h,
        class: xe(u.handleClassName),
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
    ], 64)) : Z("", !0);
  }
}), El = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function jS(e) {
  return El.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function xl(e) {
  return `wf-note--${El.find((n) => n.key === e)?.key || "amber"}`;
}
const Fh = 200, Hh = 120, Uh = "wfPersistNoteSize";
function qh(e, t) {
  const n = j(() => jS(t().color)), r = Kt(Uh, null);
  function o(i) {
    const a = i.params;
    r?.(e, a.x, a.y, a.width, a.height);
  }
  return { hue: n, onResizeEnd: o };
}
const XS = ["source"], KS = {
  key: 1,
  class: "wf-note-empty"
}, Wh = /* @__PURE__ */ be({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = qh(t.id, () => t.data);
    return Ye(() => {
      mi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, i) => (_(), N(ue, null, [
      L(f(zh), {
        "min-width": f(Fh),
        "min-height": f(Hh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      g("div", {
        class: xe(["wf-note", [e.selected && "wf-note--selected", f(xl)(e.data.color)]])
      }, [
        t.data.text ? (_(), N("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, XS)) : (_(), N("div", KS, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), ZS = { class: "wf-frame-title" }, Gh = /* @__PURE__ */ be({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: r } = qh(t.id, () => t.data), o = j(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (i, a) => (_(), N(ue, null, [
      L(f(zh), {
        "min-width": f(Fh),
        "min-height": f(Hh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(r)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      g("div", {
        class: xe(["wf-frame", [e.selected && "wf-frame--selected", f(xl)(e.data.color)]])
      }, [
        g("div", ZS, X(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), JS = { class: "wf-container-head" }, QS = { class: "wf-container-kind" }, e2 = {
  key: 0,
  class: "wf-container-label"
}, Yh = /* @__PURE__ */ be({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (_(), N("div", {
      class: xe(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      g("div", JS, [
        L(f(ae), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        g("span", QS, X(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? (_(), N("span", e2, X(e.data.label), 1)) : Z("", !0)
      ])
    ], 2));
  }
});
function t2(e, t, n, r, o, i, a = 1) {
  const s = n - e, l = r - t, c = Math.max(Math.hypot(s, l), 1);
  let u = -l / c, d = s / c;
  d > 0 && (u = -u, d = -d);
  const h = 48 / Math.max(a, 0.1);
  return {
    x: e + s * 0.35 + u * h,
    y: t + l * 0.35 + d * h
  };
}
const n2 = ["title"], jh = /* @__PURE__ */ be({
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
    const t = e, { getViewport: n } = Be(), r = j(() => kl({
      sourceX: t.sourceX,
      sourceY: t.sourceY,
      sourcePosition: t.sourcePosition || _e.Bottom,
      targetX: t.targetX,
      targetY: t.targetY,
      targetPosition: t.targetPosition || _e.Top,
      curvature: t.curvature
    })), o = j(() => t.data?.unmappedRequired?.length || 0), i = j(() => t.data?.contractUnavailable === !0), a = j(() => t2(
      t.sourceX,
      t.sourceY,
      t.targetX,
      t.targetY,
      r.value[1],
      r.value[2],
      n().zoom
    ));
    return (s, l) => (_(), N(ue, null, [
      L(f(Uo), {
        id: e.id,
        path: r.value[0],
        label: e.label,
        "label-x": r.value[1],
        "label-y": r.value[2],
        "label-style": e.labelStyle,
        "label-show-bg": e.labelShowBg,
        "label-bg-style": e.labelBgStyle,
        "label-bg-padding": e.labelBgPadding,
        "label-bg-border-radius": e.labelBgBorderRadius,
        "marker-start": e.markerStart,
        "marker-end": e.markerEnd,
        "interaction-width": e.interactionWidth
      }, null, 8, ["id", "path", "label", "label-x", "label-y", "label-style", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "marker-start", "marker-end", "interaction-width"]),
      o.value || i.value ? (_(), le(f($x), { key: 0 }, {
        default: ie(() => [
          g("span", {
            class: xe(["wf-edge-completeness-badge", i.value && "is-contract-unavailable"]),
            title: i.value ? "This step’s input fields are unavailable" : `${o.value} required field${o.value === 1 ? "" : "s"} need mapping`,
            style: Ge({ transform: `translate(-50%, -50%) translate(${a.value.x}px, ${a.value.y}px)` })
          }, X(i.value ? "!" : o.value), 15, n2)
        ]),
        _: 1
      })) : Z("", !0)
    ], 64));
  }
});
function gt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function Qn(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return gt(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return gt(e);
}
function Cl(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : gt(e.properties) ? "object" : "any";
}
function Xh(e, t, n, r, o) {
  const i = gt(e.properties);
  if (!i) return [];
  const a = [];
  for (const [s, l] of Object.entries(i)) {
    const c = gt(l) || {}, u = n ? `${n}.${s}` : s, d = Cl(c), h = d === "object" && gt(c.properties) && r + 1 < o ? Xh(c, t, u, r + 1, o) : [];
    a.push({
      name: s,
      path: u,
      expr: `${t}.${u}`,
      type: d,
      description: typeof c.description == "string" ? c.description : void 0,
      depth: r,
      children: h,
      expandable: h.length > 0
    });
  }
  return a;
}
function Kh(e, t = "output", n = 4) {
  const r = Qn(e);
  return r ? Xh(r, t, "", 0, n) : [];
}
function o2(e, t = "output") {
  const n = Qn(e);
  if (!n || gt(n.properties)) return null;
  const r = Cl(n);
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
function Wo(e) {
  const t = Qn(e);
  if (!t) return [];
  const n = gt(t.properties);
  if (!n) return [];
  const r = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = [];
  for (const [i, a] of Object.entries(n)) {
    const s = gt(a) || {};
    o.push({
      key: i,
      title: typeof s.title == "string" && s.title ? s.title : i,
      type: typeof s.type == "string" ? s.type : void 0,
      required: r.has(i),
      description: typeof s.description == "string" ? s.description : void 0
    });
  }
  return o;
}
function r2(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const r = Number(n);
    return Number.isFinite(r) && n.trim() !== "" ? String(r) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function Zh(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : r2(e.value, e.type);
}
function Os(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const r = Zh(n);
    r !== null && t.push(`${n.key}: ${r}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function i2(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function Sl(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), r = [];
  for (const o of e) {
    if (!o.required) continue;
    const i = n.get(o.key);
    (!i || Zh(i) === null) && r.push(o.title || o.key);
  }
  return r;
}
function a2(e, t) {
  const n = Sl(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function Jh(e, t, n = "output") {
  const r = Qn(e), o = r ? gt(r.properties) : null;
  if (!o) return [];
  const i = [];
  for (const a of Wo(t)) {
    const s = gt(o[a.key]);
    if (!s) continue;
    const l = Cl(s), c = a.type || "any";
    Nl(l, c) && i.push({ key: a.key, mode: "expr", value: `${n}.${a.key}`, type: a.type });
  }
  return i;
}
function Nl(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function s2(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : Nl(e, t) ? "ok" : "mismatch";
}
function Il(e) {
  const t = (r) => {
    const o = r.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = gt(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function l2(e, t, n) {
  if (!e || !t) return e;
  const r = (s) => /[A-Za-z0-9_$]/.test(s);
  let o = "", i = "", a = 0;
  for (; a < e.length; ) {
    const s = e[a];
    if (i) {
      o += s, s === i && e[a - 1] !== "\\" && (i = ""), a++;
      continue;
    }
    if (s === '"' || s === "'" || s === "`") {
      i = s, o += s, a++;
      continue;
    }
    if (e.startsWith(t, a) && (a === 0 || !r(e[a - 1])) && (a + t.length >= e.length || !r(e[a + t.length]))) {
      o += n, a += t.length;
      continue;
    }
    o += s, a++;
  }
  return o;
}
function u2(e, t) {
  const n = [];
  let r = 0, o = "", i = 0;
  for (let a = 0; a < e.length; a++) {
    const s = e[a];
    if (o) {
      if (s === "\\") {
        a++;
        continue;
      }
      s === o && (o = "");
      continue;
    }
    if (s === '"' || s === "'" || s === "`") {
      o = s;
      continue;
    }
    if (s === "(" || s === "[" || s === "{") {
      r++;
      continue;
    }
    if (s === ")" || s === "]" || s === "}") {
      if (r--, r < 0) return null;
      continue;
    }
    s === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
  }
  return r !== 0 || o ? null : (n.push(e.slice(i)), n);
}
function c2(e) {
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
function Qh(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const r = u2(n, ",");
  if (r === null) return null;
  const o = [];
  for (const i of r) {
    const a = i.trim();
    if (!a) continue;
    const s = c2(a);
    if (s < 0) return null;
    let l = a.slice(0, s).trim();
    const c = a.slice(s + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function Rs(e, t) {
  const n = Wo(e), r = i2(n), o = (t || "").trim();
  if (!o) return { rows: r, raw: "" };
  const i = Qh(o);
  if (!i) return { rows: r, raw: o };
  if (n.length) {
    const a = new Set(n.map((c) => c.key));
    if (i.some((c) => !a.has(c.key))) return { rows: r, raw: o };
    const s = new Map(i.map((c) => [c.key, c.rhs]));
    return { rows: r.map((c) => s.has(c.key) ? { key: c.key, mode: "expr", value: s.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: i.map((a) => ({ key: a.key, mode: "expr", value: a.rhs })), raw: "" };
}
const sc = 500, d2 = new Set(Object.values(pf));
function ep(e) {
  const t = Il(e);
  return t ? l2(t, "input", "output") : "";
}
function tp() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function vt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function tt(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const f2 = /* @__PURE__ */ new Set([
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
function h2(e) {
  return typeof e == "string" && f2.has(e) ? e : null;
}
function np(e) {
  const t = vt(e), n = tp();
  for (const a of Array.isArray(t.nodes) ? t.nodes : []) {
    const s = op(vt(a));
    s && (n.nodes[s.id] = s);
  }
  for (const a of Array.isArray(t.edges) ? t.edges : []) {
    const s = rp(vt(a));
    s && (n.edges[s.id] = s);
  }
  for (const a of Array.isArray(t.notes) ? t.notes : []) {
    const s = ip(vt(a));
    s && (n.notes[s.id] = s);
  }
  const r = vt(t.layout), o = vt(r.positions ?? t.layout);
  for (const [a, s] of Object.entries(o)) {
    const l = vt(s);
    "x" in l && "y" in l && (n.positions[a] = ap(l));
  }
  const i = vt(t.viewport ?? r.viewport);
  return ("zoom" in i || "x" in i && "y" in i) && (n.viewport = { x: tt(i.x), y: tt(i.y), zoom: tt(i.zoom, 1) }), n.direction = r.direction === "LR" ? "LR" : "TB", n.params = vt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((a) => typeof a == "string") : [], n.headSeq = tt(t.head_seq), n.definitionEditSeq = tt(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function op(e) {
  const t = String(e.id || ""), n = h2(e.kind);
  if (!t || !n) return null;
  const r = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (r.ref = String(e.ref)), e.ref_label != null && (r.ref_label = String(e.ref_label)), e.config != null && (r.config = vt(e.config));
  for (const o of sl)
    e[o] !== void 0 && e[o] !== !1 && (r[o] = e[o]);
  return e.input_schema !== void 0 && (r.input_schema = e.input_schema), e.output_schema !== void 0 && (r.output_schema = e.output_schema), e.config_schema !== void 0 && (r.config_schema = e.config_schema), e.icon != null && (r.icon = String(e.icon)), e.pinned != null && (r.pinned = e.pinned === !0), e.deletable != null && (r.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (r.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (r.child_interface = e.child_interface), Array.isArray(e.ports) && (r.ports = e.ports), r;
}
function rp(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), r = String(e.target_id || "");
  if (!t || !n || !r) return null;
  const o = { id: t, source_id: n, target_id: r };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = ep(e.transform)), o;
}
function ip(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = tt(e.width)), e.height != null && (n.height = tt(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function ap(e) {
  const t = { x: tt(e.x), y: tt(e.y) };
  return e.width != null && (t.width = tt(e.width)), e.height != null && (t.height = tt(e.height)), t;
}
function Mr(e, t) {
  const n = vt(t.body);
  switch (t.type) {
    case Le.NODE_ADDED: {
      const r = op(n);
      return r ? (e.nodes = { ...e.nodes, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.NODE_UPDATED: {
      const r = String(n.id || ""), o = e.nodes[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      for (const a of ["kind", "title", "ref", "ref_label", "config", "input_schema", "output_schema", "config_schema", "icon", "pinned", "deletable", "boundary", "child_interface", "ports"])
        a in n && (i[a] = n[a]);
      for (const a of sl)
        a in n && (i[a] = n[a] === !1 ? void 0 : n[a]);
      return e.nodes = { ...e.nodes, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
    }
    case Le.NODE_REMOVED: {
      const r = String(n.id || "");
      if (!e.nodes[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.nodes };
      delete o[r], e.nodes = o;
      const i = { ...e.positions };
      return delete i[r], e.positions = i, e.edges = Object.fromEntries(
        Object.entries(e.edges).filter(([, a]) => a.source_id !== r && a.target_id !== r)
      ), { changed: !0, unknown: !1 };
    }
    case Le.EDGE_ADDED: {
      const r = rp(n);
      return r ? (e.edges = { ...e.edges, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.EDGE_UPDATED: {
      const r = String(n.id || ""), o = e.edges[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      for (const a of ["source_id", "target_id", "source_port", "target_port"])
        a in n && (i[a] = n[a]);
      return "transform" in n && (i.transform = ep(n.transform)), e.edges = { ...e.edges, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
    }
    case Le.EDGE_REMOVED: {
      const r = String(n.id || "");
      if (!e.edges[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[r], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Le.NOTE_ADDED: {
      const r = ip(n);
      return r ? (e.notes = { ...e.notes, [r.id]: r }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Le.NOTE_UPDATED: {
      const r = String(n.id || ""), o = e.notes[r];
      if (!o) return { changed: !1, unknown: !1 };
      const i = {};
      return "body" in n ? i.text = String(n.body ?? "") : "text" in n && (i.text = String(n.text ?? "")), (n.kind === "frame" || n.kind === "note") && (i.kind = n.kind), "width" in n && (i.width = tt(n.width)), "height" in n && (i.height = tt(n.height)), "color" in n && (i.color = String(n.color ?? "")), e.notes = { ...e.notes, [r]: { ...o, ...i } }, { changed: !0, unknown: !1 };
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
      const o = e.positions[r], i = ap(n);
      return o && (i.width == null && o.width != null && (i.width = o.width), i.height == null && o.height != null && (i.height = o.height)), e.positions = { ...e.positions, [r]: i }, { changed: !0, unknown: !1 };
    }
    case Le.LAYOUT_POSITION_CLEARED: {
      const r = String(n.node_id || "");
      if (!e.positions[r]) return { changed: !1, unknown: !1 };
      const o = { ...e.positions };
      return delete o[r], e.positions = o, { changed: !0, unknown: !1 };
    }
    case Le.LAYOUT_VIEWPORT_SET:
      return e.viewport = { x: tt(n.x), y: tt(n.y), zoom: tt(n.zoom, 1) }, { changed: !0, unknown: !1 };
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
function ri(e, t) {
  for (const n of t) Mr(e, { type: pf[n.type], body: n.body });
}
class p2 {
  doc = tp();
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
      for (const t of this.pending.values()) ri(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a fetched /state snapshot. It reflects everything at or below its
  // head_seq; confirmed events and undo/redo cursors beyond that stay in the doc.
  reset(t) {
    const { canUndo: n, canRedo: r } = this.doc;
    this.doc = np(t), this.doc.headSeq >= this.historySeq ? this.historySeq = this.doc.headSeq : Object.assign(this.doc, { canUndo: n, canRedo: r }), this.tail = this.tail.filter((o) => o.seq > this.doc.headSeq);
    for (const o of this.tail)
      Mr(this.doc, o), this.advanceHead(o);
    this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // The server command/event mapping identifies definition edits. Publication and
  // restore markers advance only the raw head and refresh version metadata.
  advanceHead(t) {
    t.seq > this.doc.headSeq && (this.doc.headSeq = t.seq), d2.has(t.type) && t.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = t.seq);
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, r, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(r), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= sc));
  }
  matchEcho(t, n, r, o) {
    const i = this.echoes.findIndex(
      (a) => a.nodeId === t && a.x === Math.round(n) && a.y === Math.round(r) && o - a.ts <= sc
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
    let a = !1, s = !1;
    for (const l of o) {
      if (l.seq <= this.lastAppliedSeq) continue;
      if (this.tail.push(l), l.type === Le.LAYOUT_POSITION_SET) {
        const u = vt(l.body), d = String(u.node_id || "");
        if (d && this.matchEcho(d, tt(u.x), tt(u.y), r)) {
          this.confirmed && Mr(this.doc, l), this.lastAppliedSeq = l.seq, this.advanceHead(l);
          continue;
        }
      }
      const c = Mr(this.doc, l);
      this.lastAppliedSeq = l.seq, this.advanceHead(l), c.unknown || l.type === Le.VERSION_PUBLISHED || l.type === Le.VERSION_RESTORED ? a = !0 : c.changed && (i.push(l), s = !0);
    }
    return this.projectPending(), { applied: i, needsRefetch: a, changed: s };
  }
  // Fold an apply/undo/redo response: patch the doc from its events, then take the
  // authoritative undo/redo/head cursors from the envelope.
  applyResponse(t, n = Date.now(), r) {
    r !== void 0 && this.pending.delete(r);
    const o = this.ingest(t.events || [], { now: n });
    return this.confirmed && (this.doc = this.confirmed), Number.isFinite(t.head_seq) && (this.doc.headSeq = Math.max(this.doc.headSeq, t.head_seq), this.doc.definitionEditSeq = Math.max(this.doc.definitionEditSeq, t.head_seq), this.lastAppliedSeq = Math.max(this.lastAppliedSeq, t.head_seq)), t.head_seq >= this.historySeq && (this.historySeq = t.head_seq, this.doc.canUndo = t.can_undo === !0, this.doc.canRedo = t.can_redo === !0), this.projectPending(), o;
  }
}
function Do(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((i, a) => Do(i, t[a]));
  const n = e, r = t, o = Object.keys(n);
  return o.length === Object.keys(r).length && o.every((i) => Object.hasOwn(r, i) && Do(n[i], r[i]));
}
function lc(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function v2({ engine: e, request: t, rebuild: n, recover: r, checkpoint: o }) {
  const i = [];
  let a = null, s = null, l = !1;
  const c = () => o?.([...a ? [a.commands] : [], ...i.map((y) => y.commands)]);
  async function u() {
    for (; i.length; ) {
      const y = i.shift();
      a = y;
      try {
        c(), e.applyResponse(await t(y.commands), Date.now(), y.stage), y.resolve(), a = null, c(), n();
      } catch (m) {
        l = !0, i.unshift(y), a = null, await r(m);
        for (const k of i) k.resolve();
        return !1;
      }
    }
    return !0;
  }
  function d() {
    return !s && !l && (s = Promise.resolve().then(u).finally(() => {
      s = null, i.length && !l && d();
    })), s ?? Promise.resolve(!l);
  }
  const v = Object.assign((y, m = !1) => {
    if (!y.length) return Promise.resolve();
    const k = lc(y);
    let E;
    if (k) {
      for (let w = i.length - 1; w >= 0; w--) {
        const b = lc(i[w].commands);
        if (!b) break;
        if (b === k) {
          E = i[w];
          break;
        }
      }
      if (!E && !i.length && a && Do(a.commands, y)) return a.done;
    }
    if (E) {
      const w = [{ ...y[0], body: { ...E.commands[0].body, ...y[0].body } }];
      if (Do(E.commands, w)) return E.done;
      e.rejectCommands(E.stage), E.commands = w, E.stage = e.stageCommands(w);
    } else {
      let w;
      const b = new Promise((C) => {
        w = C;
      });
      E = { commands: y, stage: e.stageCommands(y), done: b, resolve: w }, i.push(E);
    }
    try {
      c();
    } catch (w) {
      return l = !0, r(w).then(() => {
        for (const b of i) b.resolve();
      }), E.done;
    }
    return n(m), l ? E.resolve() : d(), E.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (a || i.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(v, "pending", { get: () => !!a || i.length > 0 }), v;
}
function uc(e) {
  const t = [];
  for (const n of e) {
    const r = n.length === 1 ? n[0] : null;
    let o = !1;
    if (r?.type === Ve.NODE_UPDATE)
      for (let i = t.length - 1; i >= 0; i--) {
        const a = t[i].length === 1 ? t[i][0] : null;
        if (a?.type !== Ve.NODE_UPDATE) break;
        if (a.body.id === r.body.id) {
          t[i] = [{ ...r, body: { ...a.body, ...r.body } }], o = !0;
          break;
        }
      }
    o || t.push(n);
  }
  return t;
}
const m2 = new Set(Object.values(Ve));
function g2(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && m2.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class y2 {
  constructor(t, n, r) {
    this.storage = r, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(uc(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(g2)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const r = JSON.parse(JSON.stringify(t));
    return uc(n).flatMap((o) => {
      const i = o.filter((s) => {
        const l = String(s.body.id || "");
        return s.type === Ve.NODE_ADD ? !r.nodes[l] : s.type === Ve.EDGE_ADD ? !r.edges[l] : s.type === Ve.NOTE_ADD ? !r.notes[l] : !0;
      }), a = JSON.parse(JSON.stringify(r));
      return ri(r, i), Do(a, r) ? [] : [i];
    });
  }
}
const ii = /* @__PURE__ */ new Map();
async function w2(e) {
  const t = ii.get(e);
  t && await t.flush();
}
function b2(e, t) {
  ii.set(e, t);
}
function k2(e, t) {
  const n = () => {
    e.flush();
  }, r = () => {
    document.visibilityState === "hidden" && n();
  };
  Ye(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", r);
  }), it(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", r), e.flush().then(() => {
      ii.get(t()) === e && ii.delete(t());
    });
  });
}
function sp(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function _2(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function Ml(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function st(e, t) {
  const n = (e || "").trim();
  if (n && !sp(n)) return n;
  const r = n || (t || "").trim();
  return r ? Ml(_2(r)) || r : "";
}
function cc(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function Tl(e, t) {
  const n = ou(e), r = ou(t);
  if (!cc(n) || !cc(r)) return { status: "neutral" };
  const o = n.type, i = r.type;
  if (o && i && !hg(o, i))
    return { status: "error", message: `Type mismatch: upstream emits ${o}, this step expects ${i}.` };
  if (o === "any" || i === "any") return { status: "ok" };
  if (i === "object" || !!r.properties && !i) {
    const s = n.properties || {};
    for (const l of r.required || [])
      if (!(l in s))
        return { status: "error", message: `Missing field “${l}”: upstream output has no “${l}”.` };
  }
  return { status: "ok" };
}
function $2(e, t) {
  return Tl(e, t).status === "error" ? "needs-mapping" : "ok";
}
const lp = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function dc(e) {
  return !!e && lp.has(e);
}
function On(e) {
  const t = e || void 0;
  return t && !lp.has(t) ? t : void 0;
}
function up(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = On(e.sourceHandle), r = On(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && On(o.source_port) === n && On(o.target_port) === r);
}
function E2(e, t, n) {
  const r = Wo(t), o = r.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const i = Il(e.transform), a = Rs(t, i), s = i.trim() ? [] : Jh(n, t), l = new Map(s.map((u) => [u.key, u])), c = a.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: a.raw ? [] : Sl(r, c)
  };
}
function x2(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var da, fc;
function Al() {
  if (fc) return da;
  fc = 1;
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
      var h = arguments, p = this;
      return u.forEach(function(v) {
        h.length > 1 ? p.setNode(v, d) : p.setNode(v);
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
      Object.entries(this._nodes).forEach(function([y, m]) {
        u(y) && d.setNode(y, m);
      }), Object.values(this._edgeObjs).forEach(function(y) {
        d.hasNode(y.v) && d.hasNode(y.w) && d.setEdge(y, h.edge(y));
      });
      var p = {};
      function v(y) {
        var m = h.parent(y);
        return m === void 0 || d.hasNode(m) ? (p[y] = m, m) : m in p ? p[m] : v(m);
      }
      return this._isCompound && d.nodes().forEach((y) => d.setParent(y, v(y))), d;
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
      return u.reduce(function(v, y) {
        return p.length > 1 ? h.setEdge(v, y, d) : h.setEdge(v, y), y;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, h, p, v = !1, y = arguments[0];
      typeof y == "object" && y !== null && "v" in y ? (u = y.v, d = y.w, h = y.name, arguments.length === 2 && (p = arguments[1], v = !0)) : (u = y, d = arguments[1], h = arguments[3], arguments.length > 2 && (p = arguments[2], v = !0)), u = "" + u, d = "" + d, h !== void 0 && (h = "" + h);
      var m = a(this._isDirected, u, d, h);
      if (Object.hasOwn(this._edgeLabels, m))
        return v && (this._edgeLabels[m] = p), this;
      if (h !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[m] = v ? p : this._defaultEdgeLabelFn(u, d, h);
      var k = s(this._isDirected, u, d, h);
      return u = k.v, d = k.w, Object.freeze(k), this._edgeObjs[m] = k, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][m] = k, this._out[u][m] = k, this._edgeCount++, this;
    }
    /**
     * Gets the label for the specified edge.
     * Complexity: O(1).
     */
    edge(u, d, h) {
      var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : a(this._isDirected, u, d, h);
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
      var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : a(this._isDirected, u, d, h);
      return Object.hasOwn(this._edgeLabels, p);
    }
    /**
     * Removes the specified edge from the graph. No subgraphs are considered.
     * Complexity: O(1).
     */
    removeEdge(u, d, h) {
      var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : a(this._isDirected, u, d, h), v = this._edgeObjs[p];
      return v && (u = v.v, d = v.w, delete this._edgeLabels[p], delete this._edgeObjs[p], i(this._preds[d], u), i(this._sucs[u], d), delete this._in[d][p], delete this._out[u][p], this._edgeCount--), this;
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
        return d ? p.filter((v) => v.v === d) : p;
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
        return d ? p.filter((v) => v.w === d) : p;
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
  function i(c, u) {
    --c[u] || delete c[u];
  }
  function a(c, u, d, h) {
    var p = "" + u, v = "" + d;
    if (!c && p > v) {
      var y = p;
      p = v, v = y;
    }
    return p + n + v + n + (h === void 0 ? e : h);
  }
  function s(c, u, d, h) {
    var p = "" + u, v = "" + d;
    if (!c && p > v) {
      var y = p;
      p = v, v = y;
    }
    var m = { v: p, w: v };
    return h && (m.name = h), m;
  }
  function l(c, u) {
    return a(c, u.v, u.w, u.name);
  }
  return da = r, da;
}
var fa, hc;
function C2() {
  return hc || (hc = 1, fa = "2.2.4"), fa;
}
var ha, pc;
function S2() {
  return pc || (pc = 1, ha = {
    Graph: Al(),
    version: C2()
  }), ha;
}
var pa, vc;
function N2() {
  if (vc) return pa;
  vc = 1;
  var e = Al();
  pa = {
    write: t,
    read: o
  };
  function t(i) {
    var a = {
      options: {
        directed: i.isDirected(),
        multigraph: i.isMultigraph(),
        compound: i.isCompound()
      },
      nodes: n(i),
      edges: r(i)
    };
    return i.graph() !== void 0 && (a.value = structuredClone(i.graph())), a;
  }
  function n(i) {
    return i.nodes().map(function(a) {
      var s = i.node(a), l = i.parent(a), c = { v: a };
      return s !== void 0 && (c.value = s), l !== void 0 && (c.parent = l), c;
    });
  }
  function r(i) {
    return i.edges().map(function(a) {
      var s = i.edge(a), l = { v: a.v, w: a.w };
      return a.name !== void 0 && (l.name = a.name), s !== void 0 && (l.value = s), l;
    });
  }
  function o(i) {
    var a = new e(i.options).setGraph(i.value);
    return i.nodes.forEach(function(s) {
      a.setNode(s.v, s.value), s.parent && a.setParent(s.v, s.parent);
    }), i.edges.forEach(function(s) {
      a.setEdge({ v: s.v, w: s.w, name: s.name }, s.value);
    }), a;
  }
  return pa;
}
var va, mc;
function I2() {
  if (mc) return va;
  mc = 1, va = e;
  function e(t) {
    var n = {}, r = [], o;
    function i(a) {
      Object.hasOwn(n, a) || (n[a] = !0, o.push(a), t.successors(a).forEach(i), t.predecessors(a).forEach(i));
    }
    return t.nodes().forEach(function(a) {
      o = [], i(a), o.length && r.push(o);
    }), r;
  }
  return va;
}
var ma, gc;
function cp() {
  if (gc) return ma;
  gc = 1;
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
        var i = this._arr, a = i.length;
        return o[n] = a, i.push({ key: n, priority: r }), this._decrease(a), !0;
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
      var r = this._arr, o = 2 * n, i = o + 1, a = n;
      o < r.length && (a = r[o].priority < r[a].priority ? o : a, i < r.length && (a = r[i].priority < r[a].priority ? i : a), a !== n && (this._swap(n, a), this._heapify(a)));
    }
    _decrease(n) {
      for (var r = this._arr, o = r[n].priority, i; n !== 0 && (i = n >> 1, !(r[i].priority < o)); )
        this._swap(n, i), n = i;
    }
    _swap(n, r) {
      var o = this._arr, i = this._keyIndices, a = o[n], s = o[r];
      o[n] = s, o[r] = a, i[s.key] = n, i[a.key] = r;
    }
  }
  return ma = e, ma;
}
var ga, yc;
function dp() {
  if (yc) return ga;
  yc = 1;
  var e = cp();
  ga = n;
  var t = () => 1;
  function n(o, i, a, s) {
    return r(
      o,
      String(i),
      a || t,
      s || function(l) {
        return o.outEdges(l);
      }
    );
  }
  function r(o, i, a, s) {
    var l = {}, c = new e(), u, d, h = function(p) {
      var v = p.v !== u ? p.v : p.w, y = l[v], m = a(p), k = d.distance + m;
      if (m < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + p + " Weight: " + m);
      k < y.distance && (y.distance = k, y.predecessor = u, c.decrease(v, k));
    };
    for (o.nodes().forEach(function(p) {
      var v = p === i ? 0 : Number.POSITIVE_INFINITY;
      l[p] = { distance: v }, c.add(p, v);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      s(u).forEach(h);
    return l;
  }
  return ga;
}
var ya, wc;
function M2() {
  if (wc) return ya;
  wc = 1;
  var e = dp();
  ya = t;
  function t(n, r, o) {
    return n.nodes().reduce(function(i, a) {
      return i[a] = e(n, a, r, o), i;
    }, {});
  }
  return ya;
}
var wa, bc;
function fp() {
  if (bc) return wa;
  bc = 1, wa = e;
  function e(t) {
    var n = 0, r = [], o = {}, i = [];
    function a(s) {
      var l = o[s] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (r.push(s), t.successors(s).forEach(function(d) {
        Object.hasOwn(o, d) ? o[d].onStack && (l.lowlink = Math.min(l.lowlink, o[d].index)) : (a(d), l.lowlink = Math.min(l.lowlink, o[d].lowlink));
      }), l.lowlink === l.index) {
        var c = [], u;
        do
          u = r.pop(), o[u].onStack = !1, c.push(u);
        while (s !== u);
        i.push(c);
      }
    }
    return t.nodes().forEach(function(s) {
      Object.hasOwn(o, s) || a(s);
    }), i;
  }
  return wa;
}
var ba, kc;
function T2() {
  if (kc) return ba;
  kc = 1;
  var e = fp();
  ba = t;
  function t(n) {
    return e(n).filter(function(r) {
      return r.length > 1 || r.length === 1 && n.hasEdge(r[0], r[0]);
    });
  }
  return ba;
}
var ka, _c;
function A2() {
  if (_c) return ka;
  _c = 1, ka = t;
  var e = () => 1;
  function t(r, o, i) {
    return n(
      r,
      o || e,
      i || function(a) {
        return r.outEdges(a);
      }
    );
  }
  function n(r, o, i) {
    var a = {}, s = r.nodes();
    return s.forEach(function(l) {
      a[l] = {}, a[l][l] = { distance: 0 }, s.forEach(function(c) {
        l !== c && (a[l][c] = { distance: Number.POSITIVE_INFINITY });
      }), i(l).forEach(function(c) {
        var u = c.v === l ? c.w : c.v, d = o(c);
        a[l][u] = { distance: d, predecessor: l };
      });
    }), s.forEach(function(l) {
      var c = a[l];
      s.forEach(function(u) {
        var d = a[u];
        s.forEach(function(h) {
          var p = d[l], v = c[h], y = d[h], m = p.distance + v.distance;
          m < y.distance && (y.distance = m, y.predecessor = v.predecessor);
        });
      });
    }), a;
  }
  return ka;
}
var _a, $c;
function hp() {
  if ($c) return _a;
  $c = 1;
  function e(n) {
    var r = {}, o = {}, i = [];
    function a(s) {
      if (Object.hasOwn(o, s))
        throw new t();
      Object.hasOwn(r, s) || (o[s] = !0, r[s] = !0, n.predecessors(s).forEach(a), delete o[s], i.push(s));
    }
    if (n.sinks().forEach(a), Object.keys(r).length !== n.nodeCount())
      throw new t();
    return i;
  }
  class t extends Error {
    constructor() {
      super(...arguments);
    }
  }
  return _a = e, e.CycleException = t, _a;
}
var $a, Ec;
function O2() {
  if (Ec) return $a;
  Ec = 1;
  var e = hp();
  $a = t;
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
  return $a;
}
var Ea, xc;
function pp() {
  if (xc) return Ea;
  xc = 1, Ea = e;
  function e(o, i, a) {
    Array.isArray(i) || (i = [i]);
    var s = o.isDirected() ? (d) => o.successors(d) : (d) => o.neighbors(d), l = a === "post" ? t : n, c = [], u = {};
    return i.forEach((d) => {
      if (!o.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      l(d, s, u, c);
    }), c;
  }
  function t(o, i, a, s) {
    for (var l = [[o, !1]]; l.length > 0; ) {
      var c = l.pop();
      c[1] ? s.push(c[0]) : Object.hasOwn(a, c[0]) || (a[c[0]] = !0, l.push([c[0], !0]), r(i(c[0]), (u) => l.push([u, !1])));
    }
  }
  function n(o, i, a, s) {
    for (var l = [o]; l.length > 0; ) {
      var c = l.pop();
      Object.hasOwn(a, c) || (a[c] = !0, s.push(c), r(i(c), (u) => l.push(u)));
    }
  }
  function r(o, i) {
    for (var a = o.length; a--; )
      i(o[a], a, o);
    return o;
  }
  return Ea;
}
var xa, Cc;
function R2() {
  if (Cc) return xa;
  Cc = 1;
  var e = pp();
  xa = t;
  function t(n, r) {
    return e(n, r, "post");
  }
  return xa;
}
var Ca, Sc;
function D2() {
  if (Sc) return Ca;
  Sc = 1;
  var e = pp();
  Ca = t;
  function t(n, r) {
    return e(n, r, "pre");
  }
  return Ca;
}
var Sa, Nc;
function P2() {
  if (Nc) return Sa;
  Nc = 1;
  var e = Al(), t = cp();
  Sa = n;
  function n(r, o) {
    var i = new e(), a = {}, s = new t(), l;
    function c(d) {
      var h = d.v === l ? d.w : d.v, p = s.priority(h);
      if (p !== void 0) {
        var v = o(d);
        v < p && (a[h] = l, s.decrease(h, v));
      }
    }
    if (r.nodeCount() === 0)
      return i;
    r.nodes().forEach(function(d) {
      s.add(d, Number.POSITIVE_INFINITY), i.setNode(d);
    }), s.decrease(r.nodes()[0], 0);
    for (var u = !1; s.size() > 0; ) {
      if (l = s.removeMin(), Object.hasOwn(a, l))
        i.setEdge(l, a[l]);
      else {
        if (u)
          throw new Error("Input graph is not connected: " + r);
        u = !0;
      }
      r.nodeEdges(l).forEach(c);
    }
    return i;
  }
  return Sa;
}
var Na, Ic;
function L2() {
  return Ic || (Ic = 1, Na = {
    components: I2(),
    dijkstra: dp(),
    dijkstraAll: M2(),
    findCycles: T2(),
    floydWarshall: A2(),
    isAcyclic: O2(),
    postorder: R2(),
    preorder: D2(),
    prim: P2(),
    tarjan: fp(),
    topsort: hp()
  }), Na;
}
var Ia, Mc;
function Et() {
  if (Mc) return Ia;
  Mc = 1;
  var e = S2();
  return Ia = {
    Graph: e.Graph,
    json: N2(),
    alg: L2(),
    version: e.version
  }, Ia;
}
var Ma, Tc;
function V2() {
  if (Tc) return Ma;
  Tc = 1;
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
      let o = [], i = this._sentinel, a = i._prev;
      for (; a !== i; )
        o.push(JSON.stringify(a, n)), a = a._prev;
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
  return Ma = e, Ma;
}
var Ta, Ac;
function B2() {
  if (Ac) return Ta;
  Ac = 1;
  let e = Et().Graph, t = V2();
  Ta = r;
  let n = () => 1;
  function r(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = a(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((p) => c.outEdges(p.v, p.w));
  }
  function o(c, u, d) {
    let h = [], p = u[u.length - 1], v = u[0], y;
    for (; c.nodeCount(); ) {
      for (; y = v.dequeue(); )
        i(c, u, d, y);
      for (; y = p.dequeue(); )
        i(c, u, d, y);
      if (c.nodeCount()) {
        for (let m = u.length - 2; m > 0; --m)
          if (y = u[m].dequeue(), y) {
            h = h.concat(i(c, u, d, y, !0));
            break;
          }
      }
    }
    return h;
  }
  function i(c, u, d, h, p) {
    let v = p ? [] : void 0;
    return c.inEdges(h.v).forEach((y) => {
      let m = c.edge(y), k = c.node(y.v);
      p && v.push({ v: y.v, w: y.w }), k.out -= m, s(u, d, k);
    }), c.outEdges(h.v).forEach((y) => {
      let m = c.edge(y), k = y.w, E = c.node(k);
      E.in -= m, s(u, d, E);
    }), c.removeNode(h.v), v;
  }
  function a(c, u) {
    let d = new e(), h = 0, p = 0;
    c.nodes().forEach((m) => {
      d.setNode(m, { v: m, in: 0, out: 0 });
    }), c.edges().forEach((m) => {
      let k = d.edge(m.v, m.w) || 0, E = u(m), w = k + E;
      d.setEdge(m.v, m.w, w), p = Math.max(p, d.node(m.v).out += E), h = Math.max(h, d.node(m.w).in += E);
    });
    let v = l(p + h + 3).map(() => new t()), y = h + 1;
    return d.nodes().forEach((m) => {
      s(v, y, d.node(m));
    }), { graph: d, buckets: v, zeroIdx: y };
  }
  function s(c, u, d) {
    d.out ? d.in ? c[d.out - d.in + u].enqueue(d) : c[c.length - 1].enqueue(d) : c[0].enqueue(d);
  }
  function l(c) {
    const u = [];
    for (let d = 0; d < c; d++)
      u.push(d);
    return u;
  }
  return Ta;
}
var Aa, Oc;
function Ze() {
  if (Oc) return Aa;
  Oc = 1;
  let e = Et().Graph;
  Aa = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: p,
    asNonCompoundGraph: r,
    buildLayerMatrix: s,
    intersectRect: a,
    mapValues: S,
    maxRank: v,
    normalizeRanks: l,
    notime: k,
    partition: y,
    pick: C,
    predecessorWeights: i,
    range: b,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: m,
    uniqueId: w,
    zipObject: V
  };
  function t(T, D, R, B) {
    for (var M = B; T.hasNode(M); )
      M = w(B);
    return R.dummy = D, T.setNode(M, R), M;
  }
  function n(T) {
    let D = new e().setGraph(T.graph());
    return T.nodes().forEach((R) => D.setNode(R, T.node(R))), T.edges().forEach((R) => {
      let B = D.edge(R.v, R.w) || { weight: 0, minlen: 1 }, M = T.edge(R);
      D.setEdge(R.v, R.w, {
        weight: B.weight + M.weight,
        minlen: Math.max(B.minlen, M.minlen)
      });
    }), D;
  }
  function r(T) {
    let D = new e({ multigraph: T.isMultigraph() }).setGraph(T.graph());
    return T.nodes().forEach((R) => {
      T.children(R).length || D.setNode(R, T.node(R));
    }), T.edges().forEach((R) => {
      D.setEdge(R, T.edge(R));
    }), D;
  }
  function o(T) {
    let D = T.nodes().map((R) => {
      let B = {};
      return T.outEdges(R).forEach((M) => {
        B[M.w] = (B[M.w] || 0) + T.edge(M).weight;
      }), B;
    });
    return V(T.nodes(), D);
  }
  function i(T) {
    let D = T.nodes().map((R) => {
      let B = {};
      return T.inEdges(R).forEach((M) => {
        B[M.v] = (B[M.v] || 0) + T.edge(M).weight;
      }), B;
    });
    return V(T.nodes(), D);
  }
  function a(T, D) {
    let R = T.x, B = T.y, M = D.x - R, q = D.y - B, $ = T.width / 2, I = T.height / 2;
    if (!M && !q)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let x, A;
    return Math.abs(q) * $ > Math.abs(M) * I ? (q < 0 && (I = -I), x = I * M / q, A = I) : (M < 0 && ($ = -$), x = $, A = $ * q / M), { x: R + x, y: B + A };
  }
  function s(T) {
    let D = b(v(T) + 1).map(() => []);
    return T.nodes().forEach((R) => {
      let B = T.node(R), M = B.rank;
      M !== void 0 && (D[M][B.order] = R);
    }), D;
  }
  function l(T) {
    let D = T.nodes().map((B) => {
      let M = T.node(B).rank;
      return M === void 0 ? Number.MAX_VALUE : M;
    }), R = p(Math.min, D);
    T.nodes().forEach((B) => {
      let M = T.node(B);
      Object.hasOwn(M, "rank") && (M.rank -= R);
    });
  }
  function c(T) {
    let D = T.nodes().map(($) => T.node($).rank), R = p(Math.min, D), B = [];
    T.nodes().forEach(($) => {
      let I = T.node($).rank - R;
      B[I] || (B[I] = []), B[I].push($);
    });
    let M = 0, q = T.graph().nodeRankFactor;
    Array.from(B).forEach(($, I) => {
      $ === void 0 && I % q !== 0 ? --M : $ !== void 0 && M && $.forEach((x) => T.node(x).rank += M);
    });
  }
  function u(T, D, R, B) {
    let M = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (M.rank = R, M.order = B), t(T, "border", M, D);
  }
  function d(T, D = h) {
    const R = [];
    for (let B = 0; B < T.length; B += D) {
      const M = T.slice(B, B + D);
      R.push(M);
    }
    return R;
  }
  const h = 65535;
  function p(T, D) {
    if (D.length > h) {
      const R = d(D);
      return T.apply(null, R.map((B) => T.apply(null, B)));
    } else
      return T.apply(null, D);
  }
  function v(T) {
    const R = T.nodes().map((B) => {
      let M = T.node(B).rank;
      return M === void 0 ? Number.MIN_VALUE : M;
    });
    return p(Math.max, R);
  }
  function y(T, D) {
    let R = { lhs: [], rhs: [] };
    return T.forEach((B) => {
      D(B) ? R.lhs.push(B) : R.rhs.push(B);
    }), R;
  }
  function m(T, D) {
    let R = Date.now();
    try {
      return D();
    } finally {
      console.log(T + " time: " + (Date.now() - R) + "ms");
    }
  }
  function k(T, D) {
    return D();
  }
  let E = 0;
  function w(T) {
    var D = ++E;
    return T + ("" + D);
  }
  function b(T, D, R = 1) {
    D == null && (D = T, T = 0);
    let B = (q) => q < D;
    R < 0 && (B = (q) => D < q);
    const M = [];
    for (let q = T; B(q); q += R)
      M.push(q);
    return M;
  }
  function C(T, D) {
    const R = {};
    for (const B of D)
      T[B] !== void 0 && (R[B] = T[B]);
    return R;
  }
  function S(T, D) {
    let R = D;
    return typeof D == "string" && (R = (B) => B[D]), Object.entries(T).reduce((B, [M, q]) => (B[M] = R(q, M), B), {});
  }
  function V(T, D) {
    return T.reduce((R, B, M) => (R[B] = D[M], R), {});
  }
  return Aa;
}
var Oa, Rc;
function z2() {
  if (Rc) return Oa;
  Rc = 1;
  let e = B2(), t = Ze().uniqueId;
  Oa = {
    run: n,
    undo: o
  };
  function n(i) {
    (i.graph().acyclicer === "greedy" ? e(i, s(i)) : r(i)).forEach((l) => {
      let c = i.edge(l);
      i.removeEdge(l), c.forwardName = l.name, c.reversed = !0, i.setEdge(l.w, l.v, c, t("rev"));
    });
    function s(l) {
      return (c) => l.edge(c).weight;
    }
  }
  function r(i) {
    let a = [], s = {}, l = {};
    function c(u) {
      Object.hasOwn(l, u) || (l[u] = !0, s[u] = !0, i.outEdges(u).forEach((d) => {
        Object.hasOwn(s, d.w) ? a.push(d) : c(d.w);
      }), delete s[u]);
    }
    return i.nodes().forEach(c), a;
  }
  function o(i) {
    i.edges().forEach((a) => {
      let s = i.edge(a);
      if (s.reversed) {
        i.removeEdge(a);
        let l = s.forwardName;
        delete s.reversed, delete s.forwardName, i.setEdge(a.w, a.v, s, l);
      }
    });
  }
  return Oa;
}
var Ra, Dc;
function F2() {
  if (Dc) return Ra;
  Dc = 1;
  let e = Ze();
  Ra = {
    run: t,
    undo: r
  };
  function t(o) {
    o.graph().dummyChains = [], o.edges().forEach((i) => n(o, i));
  }
  function n(o, i) {
    let a = i.v, s = o.node(a).rank, l = i.w, c = o.node(l).rank, u = i.name, d = o.edge(i), h = d.labelRank;
    if (c === s + 1) return;
    o.removeEdge(i);
    let p, v, y;
    for (y = 0, ++s; s < c; ++y, ++s)
      d.points = [], v = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: i,
        rank: s
      }, p = e.addDummyNode(o, "edge", v, "_d"), s === h && (v.width = d.width, v.height = d.height, v.dummy = "edge-label", v.labelpos = d.labelpos), o.setEdge(a, p, { weight: d.weight }, u), y === 0 && o.graph().dummyChains.push(p), a = p;
    o.setEdge(a, l, { weight: d.weight }, u);
  }
  function r(o) {
    o.graph().dummyChains.forEach((i) => {
      let a = o.node(i), s = a.edgeLabel, l;
      for (o.setEdge(a.edgeObj, s); a.dummy; )
        l = o.successors(i)[0], o.removeNode(i), s.points.push({ x: a.x, y: a.y }), a.dummy === "edge-label" && (s.x = a.x, s.y = a.y, s.width = a.width, s.height = a.height), i = l, a = o.node(i);
    });
  }
  return Ra;
}
var Da, Pc;
function ai() {
  if (Pc) return Da;
  Pc = 1;
  const { applyWithChunking: e } = Ze();
  Da = {
    longestPath: t,
    slack: n
  };
  function t(r) {
    var o = {};
    function i(a) {
      var s = r.node(a);
      if (Object.hasOwn(o, a))
        return s.rank;
      o[a] = !0;
      let l = r.outEdges(a).map((u) => u == null ? Number.POSITIVE_INFINITY : i(u.w) - r.edge(u).minlen);
      var c = e(Math.min, l);
      return c === Number.POSITIVE_INFINITY && (c = 0), s.rank = c;
    }
    r.sources().forEach(i);
  }
  function n(r, o) {
    return r.node(o.w).rank - r.node(o.v).rank - r.edge(o).minlen;
  }
  return Da;
}
var Pa, Lc;
function vp() {
  if (Lc) return Pa;
  Lc = 1;
  var e = Et().Graph, t = ai().slack;
  Pa = n;
  function n(a) {
    var s = new e({ directed: !1 }), l = a.nodes()[0], c = a.nodeCount();
    s.setNode(l, {});
    for (var u, d; r(s, a) < c; )
      u = o(s, a), d = s.hasNode(u.v) ? t(a, u) : -t(a, u), i(s, a, d);
    return s;
  }
  function r(a, s) {
    function l(c) {
      s.nodeEdges(c).forEach((u) => {
        var d = u.v, h = c === d ? u.w : d;
        !a.hasNode(h) && !t(s, u) && (a.setNode(h, {}), a.setEdge(c, h, {}), l(h));
      });
    }
    return a.nodes().forEach(l), a.nodeCount();
  }
  function o(a, s) {
    return s.edges().reduce((c, u) => {
      let d = Number.POSITIVE_INFINITY;
      return a.hasNode(u.v) !== a.hasNode(u.w) && (d = t(s, u)), d < c[0] ? [d, u] : c;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function i(a, s, l) {
    a.nodes().forEach((c) => s.node(c).rank += l);
  }
  return Pa;
}
var La, Vc;
function H2() {
  if (Vc) return La;
  Vc = 1;
  var e = vp(), t = ai().slack, n = ai().longestPath, r = Et().alg.preorder, o = Et().alg.postorder, i = Ze().simplify;
  La = a, a.initLowLimValues = u, a.initCutValues = s, a.calcCutValue = c, a.leaveEdge = h, a.enterEdge = p, a.exchangeEdges = v;
  function a(E) {
    E = i(E), n(E);
    var w = e(E);
    u(w), s(w, E);
    for (var b, C; b = h(w); )
      C = p(w, E, b), v(w, E, b, C);
  }
  function s(E, w) {
    var b = o(E, E.nodes());
    b = b.slice(0, b.length - 1), b.forEach((C) => l(E, w, C));
  }
  function l(E, w, b) {
    var C = E.node(b), S = C.parent;
    E.edge(b, S).cutvalue = c(E, w, b);
  }
  function c(E, w, b) {
    var C = E.node(b), S = C.parent, V = !0, T = w.edge(b, S), D = 0;
    return T || (V = !1, T = w.edge(S, b)), D = T.weight, w.nodeEdges(b).forEach((R) => {
      var B = R.v === b, M = B ? R.w : R.v;
      if (M !== S) {
        var q = B === V, $ = w.edge(R).weight;
        if (D += q ? $ : -$, m(E, b, M)) {
          var I = E.edge(b, M).cutvalue;
          D += q ? -I : I;
        }
      }
    }), D;
  }
  function u(E, w) {
    arguments.length < 2 && (w = E.nodes()[0]), d(E, {}, 1, w);
  }
  function d(E, w, b, C, S) {
    var V = b, T = E.node(C);
    return w[C] = !0, E.neighbors(C).forEach((D) => {
      Object.hasOwn(w, D) || (b = d(E, w, b, D, C));
    }), T.low = V, T.lim = b++, S ? T.parent = S : delete T.parent, b;
  }
  function h(E) {
    return E.edges().find((w) => E.edge(w).cutvalue < 0);
  }
  function p(E, w, b) {
    var C = b.v, S = b.w;
    w.hasEdge(C, S) || (C = b.w, S = b.v);
    var V = E.node(C), T = E.node(S), D = V, R = !1;
    V.lim > T.lim && (D = T, R = !0);
    var B = w.edges().filter((M) => R === k(E, E.node(M.v), D) && R !== k(E, E.node(M.w), D));
    return B.reduce((M, q) => t(w, q) < t(w, M) ? q : M);
  }
  function v(E, w, b, C) {
    var S = b.v, V = b.w;
    E.removeEdge(S, V), E.setEdge(C.v, C.w, {}), u(E), s(E, w), y(E, w);
  }
  function y(E, w) {
    var b = E.nodes().find((S) => !w.node(S).parent), C = r(E, b);
    C = C.slice(1), C.forEach((S) => {
      var V = E.node(S).parent, T = w.edge(S, V), D = !1;
      T || (T = w.edge(V, S), D = !0), w.node(S).rank = w.node(V).rank + (D ? T.minlen : -T.minlen);
    });
  }
  function m(E, w, b) {
    return E.hasEdge(w, b);
  }
  function k(E, w, b) {
    return b.low <= w.lim && w.lim <= b.lim;
  }
  return La;
}
var Va, Bc;
function U2() {
  if (Bc) return Va;
  Bc = 1;
  var e = ai(), t = e.longestPath, n = vp(), r = H2();
  Va = o;
  function o(l) {
    var c = l.graph().ranker;
    if (c instanceof Function)
      return c(l);
    switch (l.graph().ranker) {
      case "network-simplex":
        s(l);
        break;
      case "tight-tree":
        a(l);
        break;
      case "longest-path":
        i(l);
        break;
      case "none":
        break;
      default:
        s(l);
    }
  }
  var i = t;
  function a(l) {
    t(l), n(l);
  }
  function s(l) {
    r(l);
  }
  return Va;
}
var Ba, zc;
function q2() {
  if (zc) return Ba;
  zc = 1, Ba = e;
  function e(r) {
    let o = n(r);
    r.graph().dummyChains.forEach((i) => {
      let a = r.node(i), s = a.edgeObj, l = t(r, o, s.v, s.w), c = l.path, u = l.lca, d = 0, h = c[d], p = !0;
      for (; i !== s.w; ) {
        if (a = r.node(i), p) {
          for (; (h = c[d]) !== u && r.node(h).maxRank < a.rank; )
            d++;
          h === u && (p = !1);
        }
        if (!p) {
          for (; d < c.length - 1 && r.node(h = c[d + 1]).minRank <= a.rank; )
            d++;
          h = c[d];
        }
        r.setParent(i, h), i = r.successors(i)[0];
      }
    });
  }
  function t(r, o, i, a) {
    let s = [], l = [], c = Math.min(o[i].low, o[a].low), u = Math.max(o[i].lim, o[a].lim), d, h;
    d = i;
    do
      d = r.parent(d), s.push(d);
    while (d && (o[d].low > c || u > o[d].lim));
    for (h = d, d = a; (d = r.parent(d)) !== h; )
      l.push(d);
    return { path: s.concat(l.reverse()), lca: h };
  }
  function n(r) {
    let o = {}, i = 0;
    function a(s) {
      let l = i;
      r.children(s).forEach(a), o[s] = { low: l, lim: i++ };
    }
    return r.children().forEach(a), o;
  }
  return Ba;
}
var za, Fc;
function W2() {
  if (Fc) return za;
  Fc = 1;
  let e = Ze();
  za = {
    run: t,
    cleanup: i
  };
  function t(a) {
    let s = e.addDummyNode(a, "root", {}, "_root"), l = r(a), c = Object.values(l), u = e.applyWithChunking(Math.max, c) - 1, d = 2 * u + 1;
    a.graph().nestingRoot = s, a.edges().forEach((p) => a.edge(p).minlen *= d);
    let h = o(a) + 1;
    a.children().forEach((p) => n(a, s, d, h, u, l, p)), a.graph().nodeRankFactor = d;
  }
  function n(a, s, l, c, u, d, h) {
    let p = a.children(h);
    if (!p.length) {
      h !== s && a.setEdge(s, h, { weight: 0, minlen: l });
      return;
    }
    let v = e.addBorderNode(a, "_bt"), y = e.addBorderNode(a, "_bb"), m = a.node(h);
    a.setParent(v, h), m.borderTop = v, a.setParent(y, h), m.borderBottom = y, p.forEach((k) => {
      n(a, s, l, c, u, d, k);
      let E = a.node(k), w = E.borderTop ? E.borderTop : k, b = E.borderBottom ? E.borderBottom : k, C = E.borderTop ? c : 2 * c, S = w !== b ? 1 : u - d[h] + 1;
      a.setEdge(v, w, {
        weight: C,
        minlen: S,
        nestingEdge: !0
      }), a.setEdge(b, y, {
        weight: C,
        minlen: S,
        nestingEdge: !0
      });
    }), a.parent(h) || a.setEdge(s, v, { weight: 0, minlen: u + d[h] });
  }
  function r(a) {
    var s = {};
    function l(c, u) {
      var d = a.children(c);
      d && d.length && d.forEach((h) => l(h, u + 1)), s[c] = u;
    }
    return a.children().forEach((c) => l(c, 1)), s;
  }
  function o(a) {
    return a.edges().reduce((s, l) => s + a.edge(l).weight, 0);
  }
  function i(a) {
    var s = a.graph();
    a.removeNode(s.nestingRoot), delete s.nestingRoot, a.edges().forEach((l) => {
      var c = a.edge(l);
      c.nestingEdge && a.removeEdge(l);
    });
  }
  return za;
}
var Fa, Hc;
function G2() {
  if (Hc) return Fa;
  Hc = 1;
  let e = Ze();
  Fa = t;
  function t(r) {
    function o(i) {
      let a = r.children(i), s = r.node(i);
      if (a.length && a.forEach(o), Object.hasOwn(s, "minRank")) {
        s.borderLeft = [], s.borderRight = [];
        for (let l = s.minRank, c = s.maxRank + 1; l < c; ++l)
          n(r, "borderLeft", "_bl", i, s, l), n(r, "borderRight", "_br", i, s, l);
      }
    }
    r.children().forEach(o);
  }
  function n(r, o, i, a, s, l) {
    let c = { width: 0, height: 0, rank: l, borderType: o }, u = s[o][l - 1], d = e.addDummyNode(r, "border", c, i);
    s[o][l] = d, r.setParent(d, a), u && r.setEdge(u, d, { weight: 1 });
  }
  return Fa;
}
var Ha, Uc;
function Y2() {
  if (Uc) return Ha;
  Uc = 1, Ha = {
    adjust: e,
    undo: t
  };
  function e(l) {
    let c = l.graph().rankdir.toLowerCase();
    (c === "lr" || c === "rl") && n(l);
  }
  function t(l) {
    let c = l.graph().rankdir.toLowerCase();
    (c === "bt" || c === "rl") && o(l), (c === "lr" || c === "rl") && (a(l), n(l));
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
  function a(l) {
    l.nodes().forEach((c) => s(l.node(c))), l.edges().forEach((c) => {
      let u = l.edge(c);
      u.points.forEach(s), Object.hasOwn(u, "x") && s(u);
    });
  }
  function s(l) {
    let c = l.x;
    l.x = l.y, l.y = c;
  }
  return Ha;
}
var Ua, qc;
function j2() {
  if (qc) return Ua;
  qc = 1;
  let e = Ze();
  Ua = t;
  function t(n) {
    let r = {}, o = n.nodes().filter((u) => !n.children(u).length), i = o.map((u) => n.node(u).rank), a = e.applyWithChunking(Math.max, i), s = e.range(a + 1).map(() => []);
    function l(u) {
      if (r[u]) return;
      r[u] = !0;
      let d = n.node(u);
      s[d.rank].push(u), n.successors(u).forEach(l);
    }
    return o.sort((u, d) => n.node(u).rank - n.node(d).rank).forEach(l), s;
  }
  return Ua;
}
var qa, Wc;
function X2() {
  if (Wc) return qa;
  Wc = 1;
  let e = Ze().zipObject;
  qa = t;
  function t(r, o) {
    let i = 0;
    for (let a = 1; a < o.length; ++a)
      i += n(r, o[a - 1], o[a]);
    return i;
  }
  function n(r, o, i) {
    let a = e(i, i.map((h, p) => p)), s = o.flatMap((h) => r.outEdges(h).map((p) => ({ pos: a[p.w], weight: r.edge(p).weight })).sort((p, v) => p.pos - v.pos)), l = 1;
    for (; l < i.length; ) l <<= 1;
    let c = 2 * l - 1;
    l -= 1;
    let u = new Array(c).fill(0), d = 0;
    return s.forEach((h) => {
      let p = h.pos + l;
      u[p] += h.weight;
      let v = 0;
      for (; p > 0; )
        p % 2 && (v += u[p + 1]), p = p - 1 >> 1, u[p] += h.weight;
      d += h.weight * v;
    }), d;
  }
  return qa;
}
var Wa, Gc;
function K2() {
  if (Gc) return Wa;
  Gc = 1, Wa = e;
  function e(t, n = []) {
    return n.map((r) => {
      let o = t.inEdges(r);
      if (o.length) {
        let i = o.reduce((a, s) => {
          let l = t.edge(s), c = t.node(s.v);
          return {
            sum: a.sum + l.weight * c.order,
            weight: a.weight + l.weight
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
  return Wa;
}
var Ga, Yc;
function Z2() {
  if (Yc) return Ga;
  Yc = 1;
  let e = Ze();
  Ga = t;
  function t(o, i) {
    let a = {};
    o.forEach((l, c) => {
      let u = a[l.v] = {
        indegree: 0,
        in: [],
        out: [],
        vs: [l.v],
        i: c
      };
      l.barycenter !== void 0 && (u.barycenter = l.barycenter, u.weight = l.weight);
    }), i.edges().forEach((l) => {
      let c = a[l.v], u = a[l.w];
      c !== void 0 && u !== void 0 && (u.indegree++, c.out.push(a[l.w]));
    });
    let s = Object.values(a).filter((l) => !l.indegree);
    return n(s);
  }
  function n(o) {
    let i = [];
    function a(l) {
      return (c) => {
        c.merged || (c.barycenter === void 0 || l.barycenter === void 0 || c.barycenter >= l.barycenter) && r(l, c);
      };
    }
    function s(l) {
      return (c) => {
        c.in.push(l), --c.indegree === 0 && o.push(c);
      };
    }
    for (; o.length; ) {
      let l = o.pop();
      i.push(l), l.in.reverse().forEach(a(l)), l.out.forEach(s(l));
    }
    return i.filter((l) => !l.merged).map((l) => e.pick(l, ["vs", "i", "barycenter", "weight"]));
  }
  function r(o, i) {
    let a = 0, s = 0;
    o.weight && (a += o.barycenter * o.weight, s += o.weight), i.weight && (a += i.barycenter * i.weight, s += i.weight), o.vs = i.vs.concat(o.vs), o.barycenter = a / s, o.weight = s, o.i = Math.min(i.i, o.i), i.merged = !0;
  }
  return Ga;
}
var Ya, jc;
function J2() {
  if (jc) return Ya;
  jc = 1;
  let e = Ze();
  Ya = t;
  function t(o, i) {
    let a = e.partition(o, (v) => Object.hasOwn(v, "barycenter")), s = a.lhs, l = a.rhs.sort((v, y) => y.i - v.i), c = [], u = 0, d = 0, h = 0;
    s.sort(r(!!i)), h = n(c, l, h), s.forEach((v) => {
      h += v.vs.length, c.push(v.vs), u += v.barycenter * v.weight, d += v.weight, h = n(c, l, h);
    });
    let p = { vs: c.flat(!0) };
    return d && (p.barycenter = u / d, p.weight = d), p;
  }
  function n(o, i, a) {
    let s;
    for (; i.length && (s = i[i.length - 1]).i <= a; )
      i.pop(), o.push(s.vs), a++;
    return a;
  }
  function r(o) {
    return (i, a) => i.barycenter < a.barycenter ? -1 : i.barycenter > a.barycenter ? 1 : o ? a.i - i.i : i.i - a.i;
  }
  return Ya;
}
var ja, Xc;
function Q2() {
  if (Xc) return ja;
  Xc = 1;
  let e = K2(), t = Z2(), n = J2();
  ja = r;
  function r(a, s, l, c) {
    let u = a.children(s), d = a.node(s), h = d ? d.borderLeft : void 0, p = d ? d.borderRight : void 0, v = {};
    h && (u = u.filter((E) => E !== h && E !== p));
    let y = e(a, u);
    y.forEach((E) => {
      if (a.children(E.v).length) {
        let w = r(a, E.v, l, c);
        v[E.v] = w, Object.hasOwn(w, "barycenter") && i(E, w);
      }
    });
    let m = t(y, l);
    o(m, v);
    let k = n(m, c);
    if (h && (k.vs = [h, k.vs, p].flat(!0), a.predecessors(h).length)) {
      let E = a.node(a.predecessors(h)[0]), w = a.node(a.predecessors(p)[0]);
      Object.hasOwn(k, "barycenter") || (k.barycenter = 0, k.weight = 0), k.barycenter = (k.barycenter * k.weight + E.order + w.order) / (k.weight + 2), k.weight += 2;
    }
    return k;
  }
  function o(a, s) {
    a.forEach((l) => {
      l.vs = l.vs.flatMap((c) => s[c] ? s[c].vs : c);
    });
  }
  function i(a, s) {
    a.barycenter !== void 0 ? (a.barycenter = (a.barycenter * a.weight + s.barycenter * s.weight) / (a.weight + s.weight), a.weight += s.weight) : (a.barycenter = s.barycenter, a.weight = s.weight);
  }
  return ja;
}
var Xa, Kc;
function eN() {
  if (Kc) return Xa;
  Kc = 1;
  let e = Et().Graph, t = Ze();
  Xa = n;
  function n(o, i, a, s) {
    s || (s = o.nodes());
    let l = r(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return s.forEach((u) => {
      let d = o.node(u), h = o.parent(u);
      (d.rank === i || d.minRank <= i && i <= d.maxRank) && (c.setNode(u), c.setParent(u, h || l), o[a](u).forEach((p) => {
        let v = p.v === u ? p.w : p.v, y = c.edge(v, u), m = y !== void 0 ? y.weight : 0;
        c.setEdge(v, u, { weight: o.edge(p).weight + m });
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
  return Xa;
}
var Ka, Zc;
function tN() {
  if (Zc) return Ka;
  Zc = 1, Ka = e;
  function e(t, n, r) {
    let o = {}, i;
    r.forEach((a) => {
      let s = t.parent(a), l, c;
      for (; s; ) {
        if (l = t.parent(s), l ? (c = o[l], o[l] = s) : (c = i, i = s), c && c !== s) {
          n.setEdge(c, s);
          return;
        }
        s = l;
      }
    });
  }
  return Ka;
}
var Za, Jc;
function nN() {
  if (Jc) return Za;
  Jc = 1;
  let e = j2(), t = X2(), n = Q2(), r = eN(), o = tN(), i = Et().Graph, a = Ze();
  Za = s;
  function s(d, h) {
    if (h && typeof h.customOrder == "function") {
      h.customOrder(d, s);
      return;
    }
    let p = a.maxRank(d), v = l(d, a.range(1, p + 1), "inEdges"), y = l(d, a.range(p - 1, -1, -1), "outEdges"), m = e(d);
    if (u(d, m), h && h.disableOptimalOrderHeuristic)
      return;
    let k = Number.POSITIVE_INFINITY, E;
    for (let w = 0, b = 0; b < 4; ++w, ++b) {
      c(w % 2 ? v : y, w % 4 >= 2), m = a.buildLayerMatrix(d);
      let C = t(d, m);
      C < k && (b = 0, E = Object.assign({}, m), k = C);
    }
    u(d, E);
  }
  function l(d, h, p) {
    const v = /* @__PURE__ */ new Map(), y = (m, k) => {
      v.has(m) || v.set(m, []), v.get(m).push(k);
    };
    for (const m of d.nodes()) {
      const k = d.node(m);
      if (typeof k.rank == "number" && y(k.rank, m), typeof k.minRank == "number" && typeof k.maxRank == "number")
        for (let E = k.minRank; E <= k.maxRank; E++)
          E !== k.rank && y(E, m);
    }
    return h.map(function(m) {
      return r(d, m, p, v.get(m) || []);
    });
  }
  function c(d, h) {
    let p = new i();
    d.forEach(function(v) {
      let y = v.graph().root, m = n(v, y, p, h);
      m.vs.forEach((k, E) => v.node(k).order = E), o(v, p, m.vs);
    });
  }
  function u(d, h) {
    Object.values(h).forEach((p) => p.forEach((v, y) => d.node(v).order = y));
  }
  return Za;
}
var Ja, Qc;
function oN() {
  if (Qc) return Ja;
  Qc = 1;
  let e = Et().Graph, t = Ze();
  Ja = {
    positionX: p,
    findType1Conflicts: n,
    findType2Conflicts: r,
    addConflict: i,
    hasConflict: a,
    verticalAlignment: s,
    horizontalCompaction: l,
    alignCoordinates: d,
    findSmallestWidthAlignment: u,
    balance: h
  };
  function n(m, k) {
    let E = {};
    function w(b, C) {
      let S = 0, V = 0, T = b.length, D = C[C.length - 1];
      return C.forEach((R, B) => {
        let M = o(m, R), q = M ? m.node(M).order : T;
        (M || R === D) && (C.slice(V, B + 1).forEach(($) => {
          m.predecessors($).forEach((I) => {
            let x = m.node(I), A = x.order;
            (A < S || q < A) && !(x.dummy && m.node($).dummy) && i(E, I, $);
          });
        }), V = B + 1, S = q);
      }), C;
    }
    return k.length && k.reduce(w), E;
  }
  function r(m, k) {
    let E = {};
    function w(C, S, V, T, D) {
      let R;
      t.range(S, V).forEach((B) => {
        R = C[B], m.node(R).dummy && m.predecessors(R).forEach((M) => {
          let q = m.node(M);
          q.dummy && (q.order < T || q.order > D) && i(E, M, R);
        });
      });
    }
    function b(C, S) {
      let V = -1, T, D = 0;
      return S.forEach((R, B) => {
        if (m.node(R).dummy === "border") {
          let M = m.predecessors(R);
          M.length && (T = m.node(M[0]).order, w(S, D, B, V, T), D = B, V = T);
        }
        w(S, D, S.length, T, C.length);
      }), S;
    }
    return k.length && k.reduce(b), E;
  }
  function o(m, k) {
    if (m.node(k).dummy)
      return m.predecessors(k).find((E) => m.node(E).dummy);
  }
  function i(m, k, E) {
    if (k > E) {
      let b = k;
      k = E, E = b;
    }
    let w = m[k];
    w || (m[k] = w = {}), w[E] = !0;
  }
  function a(m, k, E) {
    if (k > E) {
      let w = k;
      k = E, E = w;
    }
    return !!m[k] && Object.hasOwn(m[k], E);
  }
  function s(m, k, E, w) {
    let b = {}, C = {}, S = {};
    return k.forEach((V) => {
      V.forEach((T, D) => {
        b[T] = T, C[T] = T, S[T] = D;
      });
    }), k.forEach((V) => {
      let T = -1;
      V.forEach((D) => {
        let R = w(D);
        if (R.length) {
          R = R.sort((M, q) => S[M] - S[q]);
          let B = (R.length - 1) / 2;
          for (let M = Math.floor(B), q = Math.ceil(B); M <= q; ++M) {
            let $ = R[M];
            C[D] === D && T < S[$] && !a(E, D, $) && (C[$] = D, C[D] = b[D] = b[$], T = S[$]);
          }
        }
      });
    }), { root: b, align: C };
  }
  function l(m, k, E, w, b) {
    let C = {}, S = c(m, k, E, b), V = b ? "borderLeft" : "borderRight";
    function T(B, M) {
      let q = S.nodes(), $ = q.pop(), I = {};
      for (; $; )
        I[$] ? B($) : (I[$] = !0, q.push($), q = q.concat(M($))), $ = q.pop();
    }
    function D(B) {
      C[B] = S.inEdges(B).reduce((M, q) => Math.max(M, C[q.v] + S.edge(q)), 0);
    }
    function R(B) {
      let M = S.outEdges(B).reduce(($, I) => Math.min($, C[I.w] - S.edge(I)), Number.POSITIVE_INFINITY), q = m.node(B);
      M !== Number.POSITIVE_INFINITY && q.borderType !== V && (C[B] = Math.max(C[B], M));
    }
    return T(D, S.predecessors.bind(S)), T(R, S.successors.bind(S)), Object.keys(w).forEach((B) => C[B] = C[E[B]]), C;
  }
  function c(m, k, E, w) {
    let b = new e(), C = m.graph(), S = v(C.nodesep, C.edgesep, w);
    return k.forEach((V) => {
      let T;
      V.forEach((D) => {
        let R = E[D];
        if (b.setNode(R), T) {
          var B = E[T], M = b.edge(B, R);
          b.setEdge(B, R, Math.max(S(m, D, T), M || 0));
        }
        T = D;
      });
    }), b;
  }
  function u(m, k) {
    return Object.values(k).reduce((E, w) => {
      let b = Number.NEGATIVE_INFINITY, C = Number.POSITIVE_INFINITY;
      Object.entries(w).forEach(([V, T]) => {
        let D = y(m, V) / 2;
        b = Math.max(T + D, b), C = Math.min(T - D, C);
      });
      const S = b - C;
      return S < E[0] && (E = [S, w]), E;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(m, k) {
    let E = Object.values(k), w = t.applyWithChunking(Math.min, E), b = t.applyWithChunking(Math.max, E);
    ["u", "d"].forEach((C) => {
      ["l", "r"].forEach((S) => {
        let V = C + S, T = m[V];
        if (T === k) return;
        let D = Object.values(T), R = w - t.applyWithChunking(Math.min, D);
        S !== "l" && (R = b - t.applyWithChunking(Math.max, D)), R && (m[V] = t.mapValues(T, (B) => B + R));
      });
    });
  }
  function h(m, k) {
    return t.mapValues(m.ul, (E, w) => {
      if (k)
        return m[k.toLowerCase()][w];
      {
        let b = Object.values(m).map((C) => C[w]).sort((C, S) => C - S);
        return (b[1] + b[2]) / 2;
      }
    });
  }
  function p(m) {
    let k = t.buildLayerMatrix(m), E = Object.assign(
      n(m, k),
      r(m, k)
    ), w = {}, b;
    ["u", "d"].forEach((S) => {
      b = S === "u" ? k : Object.values(k).reverse(), ["l", "r"].forEach((V) => {
        V === "r" && (b = b.map((B) => Object.values(B).reverse()));
        let T = (S === "u" ? m.predecessors : m.successors).bind(m), D = s(m, b, E, T), R = l(
          m,
          b,
          D.root,
          D.align,
          V === "r"
        );
        V === "r" && (R = t.mapValues(R, (B) => -B)), w[S + V] = R;
      });
    });
    let C = u(m, w);
    return d(w, C), h(w, m.graph().align);
  }
  function v(m, k, E) {
    return (w, b, C) => {
      let S = w.node(b), V = w.node(C), T = 0, D;
      if (T += S.width / 2, Object.hasOwn(S, "labelpos"))
        switch (S.labelpos.toLowerCase()) {
          case "l":
            D = -S.width / 2;
            break;
          case "r":
            D = S.width / 2;
            break;
        }
      if (D && (T += E ? D : -D), D = 0, T += (S.dummy ? k : m) / 2, T += (V.dummy ? k : m) / 2, T += V.width / 2, Object.hasOwn(V, "labelpos"))
        switch (V.labelpos.toLowerCase()) {
          case "l":
            D = V.width / 2;
            break;
          case "r":
            D = -V.width / 2;
            break;
        }
      return D && (T += E ? D : -D), D = 0, T;
    };
  }
  function y(m, k) {
    return m.node(k).width;
  }
  return Ja;
}
var Qa, ed;
function rN() {
  if (ed) return Qa;
  ed = 1;
  let e = Ze(), t = oN().positionX;
  Qa = n;
  function n(o) {
    o = e.asNonCompoundGraph(o), r(o), Object.entries(t(o)).forEach(([i, a]) => o.node(i).x = a);
  }
  function r(o) {
    let i = e.buildLayerMatrix(o), a = o.graph().ranksep, s = 0;
    i.forEach((l) => {
      const c = l.reduce((u, d) => {
        const h = o.node(d).height;
        return u > h ? u : h;
      }, 0);
      l.forEach((u) => o.node(u).y = s + c / 2), s += c + a;
    });
  }
  return Qa;
}
var es, td;
function iN() {
  if (td) return es;
  td = 1;
  let e = z2(), t = F2(), n = U2(), r = Ze().normalizeRanks, o = q2(), i = Ze().removeEmptyRanks, a = W2(), s = G2(), l = Y2(), c = nN(), u = rN(), d = Ze(), h = Et().Graph;
  es = p;
  function p(J, ne) {
    let ee = ne && ne.debugTiming ? d.time : d.notime;
    ee("layout", () => {
      let Y = ee("  buildLayoutGraph", () => T(J));
      ee("  runLayout", () => v(Y, ee, ne)), ee("  updateInputGraph", () => y(J, Y));
    });
  }
  function v(J, ne, ee) {
    ne("    makeSpaceForEdgeLabels", () => D(J)), ne("    removeSelfEdges", () => O(J)), ne("    acyclic", () => e.run(J)), ne("    nestingGraph.run", () => a.run(J)), ne("    rank", () => n(d.asNonCompoundGraph(J))), ne("    injectEdgeLabelProxies", () => R(J)), ne("    removeEmptyRanks", () => i(J)), ne("    nestingGraph.cleanup", () => a.cleanup(J)), ne("    normalizeRanks", () => r(J)), ne("    assignRankMinMax", () => B(J)), ne("    removeEdgeLabelProxies", () => M(J)), ne("    normalize.run", () => t.run(J)), ne("    parentDummyChains", () => o(J)), ne("    addBorderSegments", () => s(J)), ne("    order", () => c(J, ee)), ne("    insertSelfEdges", () => P(J)), ne("    adjustCoordinateSystem", () => l.adjust(J)), ne("    position", () => u(J)), ne("    positionSelfEdges", () => G(J)), ne("    removeBorderNodes", () => A(J)), ne("    normalize.undo", () => t.undo(J)), ne("    fixupEdgeLabelCoords", () => I(J)), ne("    undoCoordinateSystem", () => l.undo(J)), ne("    translateGraph", () => q(J)), ne("    assignNodeIntersects", () => $(J)), ne("    reversePoints", () => x(J)), ne("    acyclic.undo", () => e.undo(J));
  }
  function y(J, ne) {
    J.nodes().forEach((ee) => {
      let Y = J.node(ee), W = ne.node(ee);
      Y && (Y.x = W.x, Y.y = W.y, Y.rank = W.rank, ne.children(ee).length && (Y.width = W.width, Y.height = W.height));
    }), J.edges().forEach((ee) => {
      let Y = J.edge(ee), W = ne.edge(ee);
      Y.points = W.points, Object.hasOwn(W, "x") && (Y.x = W.x, Y.y = W.y);
    }), J.graph().width = ne.graph().width, J.graph().height = ne.graph().height;
  }
  let m = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], k = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, E = ["acyclicer", "ranker", "rankdir", "align"], w = ["width", "height", "rank"], b = { width: 0, height: 0 }, C = ["minlen", "weight", "width", "height", "labeloffset"], S = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, V = ["labelpos"];
  function T(J) {
    let ne = new h({ multigraph: !0, compound: !0 }), ee = ce(J.graph());
    return ne.setGraph(Object.assign(
      {},
      k,
      re(ee, m),
      d.pick(ee, E)
    )), J.nodes().forEach((Y) => {
      let W = ce(J.node(Y));
      const U = re(W, w);
      Object.keys(b).forEach((se) => {
        U[se] === void 0 && (U[se] = b[se]);
      }), ne.setNode(Y, U), ne.setParent(Y, J.parent(Y));
    }), J.edges().forEach((Y) => {
      let W = ce(J.edge(Y));
      ne.setEdge(Y, Object.assign(
        {},
        S,
        re(W, C),
        d.pick(W, V)
      ));
    }), ne;
  }
  function D(J) {
    let ne = J.graph();
    ne.ranksep /= 2, J.edges().forEach((ee) => {
      let Y = J.edge(ee);
      Y.minlen *= 2, Y.labelpos.toLowerCase() !== "c" && (ne.rankdir === "TB" || ne.rankdir === "BT" ? Y.width += Y.labeloffset : Y.height += Y.labeloffset);
    });
  }
  function R(J) {
    J.edges().forEach((ne) => {
      let ee = J.edge(ne);
      if (ee.width && ee.height) {
        let Y = J.node(ne.v), U = { rank: (J.node(ne.w).rank - Y.rank) / 2 + Y.rank, e: ne };
        d.addDummyNode(J, "edge-proxy", U, "_ep");
      }
    });
  }
  function B(J) {
    let ne = 0;
    J.nodes().forEach((ee) => {
      let Y = J.node(ee);
      Y.borderTop && (Y.minRank = J.node(Y.borderTop).rank, Y.maxRank = J.node(Y.borderBottom).rank, ne = Math.max(ne, Y.maxRank));
    }), J.graph().maxRank = ne;
  }
  function M(J) {
    J.nodes().forEach((ne) => {
      let ee = J.node(ne);
      ee.dummy === "edge-proxy" && (J.edge(ee.e).labelRank = ee.rank, J.removeNode(ne));
    });
  }
  function q(J) {
    let ne = Number.POSITIVE_INFINITY, ee = 0, Y = Number.POSITIVE_INFINITY, W = 0, U = J.graph(), se = U.marginx || 0, ge = U.marginy || 0;
    function Me(ye) {
      let ke = ye.x, H = ye.y, z = ye.width, F = ye.height;
      ne = Math.min(ne, ke - z / 2), ee = Math.max(ee, ke + z / 2), Y = Math.min(Y, H - F / 2), W = Math.max(W, H + F / 2);
    }
    J.nodes().forEach((ye) => Me(J.node(ye))), J.edges().forEach((ye) => {
      let ke = J.edge(ye);
      Object.hasOwn(ke, "x") && Me(ke);
    }), ne -= se, Y -= ge, J.nodes().forEach((ye) => {
      let ke = J.node(ye);
      ke.x -= ne, ke.y -= Y;
    }), J.edges().forEach((ye) => {
      let ke = J.edge(ye);
      ke.points.forEach((H) => {
        H.x -= ne, H.y -= Y;
      }), Object.hasOwn(ke, "x") && (ke.x -= ne), Object.hasOwn(ke, "y") && (ke.y -= Y);
    }), U.width = ee - ne + se, U.height = W - Y + ge;
  }
  function $(J) {
    J.edges().forEach((ne) => {
      let ee = J.edge(ne), Y = J.node(ne.v), W = J.node(ne.w), U, se;
      ee.points ? (U = ee.points[0], se = ee.points[ee.points.length - 1]) : (ee.points = [], U = W, se = Y), ee.points.unshift(d.intersectRect(Y, U)), ee.points.push(d.intersectRect(W, se));
    });
  }
  function I(J) {
    J.edges().forEach((ne) => {
      let ee = J.edge(ne);
      if (Object.hasOwn(ee, "x"))
        switch ((ee.labelpos === "l" || ee.labelpos === "r") && (ee.width -= ee.labeloffset), ee.labelpos) {
          case "l":
            ee.x -= ee.width / 2 + ee.labeloffset;
            break;
          case "r":
            ee.x += ee.width / 2 + ee.labeloffset;
            break;
        }
    });
  }
  function x(J) {
    J.edges().forEach((ne) => {
      let ee = J.edge(ne);
      ee.reversed && ee.points.reverse();
    });
  }
  function A(J) {
    J.nodes().forEach((ne) => {
      if (J.children(ne).length) {
        let ee = J.node(ne), Y = J.node(ee.borderTop), W = J.node(ee.borderBottom), U = J.node(ee.borderLeft[ee.borderLeft.length - 1]), se = J.node(ee.borderRight[ee.borderRight.length - 1]);
        ee.width = Math.abs(se.x - U.x), ee.height = Math.abs(W.y - Y.y), ee.x = U.x + ee.width / 2, ee.y = Y.y + ee.height / 2;
      }
    }), J.nodes().forEach((ne) => {
      J.node(ne).dummy === "border" && J.removeNode(ne);
    });
  }
  function O(J) {
    J.edges().forEach((ne) => {
      if (ne.v === ne.w) {
        var ee = J.node(ne.v);
        ee.selfEdges || (ee.selfEdges = []), ee.selfEdges.push({ e: ne, label: J.edge(ne) }), J.removeEdge(ne);
      }
    });
  }
  function P(J) {
    var ne = d.buildLayerMatrix(J);
    ne.forEach((ee) => {
      var Y = 0;
      ee.forEach((W, U) => {
        var se = J.node(W);
        se.order = U + Y, (se.selfEdges || []).forEach((ge) => {
          d.addDummyNode(J, "selfedge", {
            width: ge.label.width,
            height: ge.label.height,
            rank: se.rank,
            order: U + ++Y,
            e: ge.e,
            label: ge.label
          }, "_se");
        }), delete se.selfEdges;
      });
    });
  }
  function G(J) {
    J.nodes().forEach((ne) => {
      var ee = J.node(ne);
      if (ee.dummy === "selfedge") {
        var Y = J.node(ee.e.v), W = Y.x + Y.width / 2, U = Y.y, se = ee.x - W, ge = Y.height / 2;
        J.setEdge(ee.e, ee.label), J.removeNode(ne), ee.label.points = [
          { x: W + 2 * se / 3, y: U - ge },
          { x: W + 5 * se / 6, y: U - ge },
          { x: W + se, y: U },
          { x: W + 5 * se / 6, y: U + ge },
          { x: W + 2 * se / 3, y: U + ge }
        ], ee.label.x = ee.x, ee.label.y = ee.y;
      }
    });
  }
  function re(J, ne) {
    return d.mapValues(d.pick(J, ne), Number);
  }
  function ce(J) {
    var ne = {};
    return J && Object.entries(J).forEach(([ee, Y]) => {
      typeof ee == "string" && (ee = ee.toLowerCase()), ne[ee] = Y;
    }), ne;
  }
  return es;
}
var ts, nd;
function aN() {
  if (nd) return ts;
  nd = 1;
  let e = Ze(), t = Et().Graph;
  ts = {
    debugOrdering: n
  };
  function n(r) {
    let o = e.buildLayerMatrix(r), i = new t({ compound: !0, multigraph: !0 }).setGraph({});
    return r.nodes().forEach((a) => {
      i.setNode(a, { label: a }), i.setParent(a, "layer" + r.node(a).rank);
    }), r.edges().forEach((a) => i.setEdge(a.v, a.w, {}, a.name)), o.forEach((a, s) => {
      let l = "layer" + s;
      i.setNode(l, { rank: "same" }), a.reduce((c, u) => (i.setEdge(c, u, { style: "invis" }), u));
    }), i;
  }
  return ts;
}
var ns, od;
function sN() {
  return od || (od = 1, ns = "1.1.8"), ns;
}
var os, rd;
function lN() {
  return rd || (rd = 1, os = {
    graphlib: Et(),
    layout: iN(),
    debug: aN(),
    util: {
      time: Ze().time,
      notime: Ze().notime
    },
    version: sN()
  }), os;
}
var uN = lN();
const id = /* @__PURE__ */ x2(uN), pr = 26, ad = 26, cN = 120;
function mp(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function Mi(e) {
  if (!Zd(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const r = n;
  return r.kind === "flow" && typeof r.id == "string" && r.id.length > 0 && typeof r.version == "number" && Number.isInteger(r.version) && r.version > 0;
}
function jn(e) {
  return Mi(e) ? mp(e).filter((t) => t.id !== Ot.id) : gi(e.kind, e.ref).filter((t) => t.id !== Ot.id);
}
function dN(e) {
  return (Mi(e) ? void 0 : Vr(e.kind, e.ref).continuation) || jn(e)[0]?.id || void 0;
}
function Ol(e) {
  return Mi(e) ? mp(e).some((t) => t.id === Ot.id) : gi(e.kind, e.ref).some((t) => t.id === Ot.id);
}
function xn(e) {
  const t = jn(e);
  return Ch(t, Ol(e));
}
function gp(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function Ds(e, t, n, r) {
  const o = e.positions[t];
  return gp(o) ? o : r[t] ? r[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function zn(e, t = "TB") {
  const r = Object.keys(e.nodes).some((i) => !gp(e.positions[i])) ? wp(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((i, a) => {
    o[i.id] = Ds(e, i.id, a, r);
  }), o;
}
function fN(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function hN(e, t, n) {
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const s of t) {
    const l = n[s];
    if (!l) continue;
    r = Math.min(r, l.x), o = Math.min(o, l.y);
    const c = xn(e.nodes[s]);
    i = Math.max(i, l.x + c.width), a = Math.max(a, l.y + c.height);
  }
  return Number.isFinite(r) || (r = 0, o = 0, i = Ao, a = qo), {
    x: r - pr,
    y: o - pr - ad,
    width: i - r + pr * 2,
    height: a - o + pr * 2 + ad
  };
}
function Ti(e, t, n) {
  const r = n || fN(e), o = {}, i = [], a = Object.values(e.nodes).filter((s) => Lr(s.kind) || s.kind === "cycle").map((s) => s.id).sort();
  for (const s of a) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (r[s] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === s || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = s, l.push(d);
        for (const h of r[d] || []) u.push(h.target_id);
      }
    }
    l.length && i.push({ id: s, kind: e.nodes[s].kind, members: l, box: hN(e, l, t) });
  }
  return { containers: i, parentOf: o };
}
function pN(e, t, n, r, o, i = cN) {
  let a = 1 / 0, s = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = r[t], d = (p, v, y) => {
    const m = xn(e.nodes[p]);
    a = Math.min(a, v), s = Math.min(s, y), l = Math.max(l, v + m.width), c = Math.max(c, y + m.height);
  };
  u && d(t, u.x, u.y);
  for (const p of n) {
    if (p === o) continue;
    const v = r[p];
    v && d(p, v.x, v.y);
  }
  Number.isFinite(a) || (a = 0, s = 0, l = Ao, c = qo);
  const h = o && e.nodes[o] ? xn(e.nodes[o]) : null;
  return {
    x: a - i,
    y: s - i,
    width: Math.max(l - a + i * 2, h?.width || 0),
    height: Math.max(c - s + i * 2, h?.height || 0)
  };
}
function vN(e, t, n, r = { width: Ao, height: qo }) {
  const o = Math.max(n.x, n.x + n.width - r.width), i = Math.max(n.y, n.y + n.height - r.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), i)
  };
}
function yp(e, t, n, r) {
  const { containers: o } = Ti(e, n, r);
  let i = null;
  for (const a of o) {
    const s = a.box;
    t.x < s.x || t.x > s.x + s.width || t.y < s.y || t.y > s.y + s.height || (!i || s.width * s.height < i.box.width * i.box.height) && (i = a);
  }
  return i?.id ?? null;
}
function mN(e, t) {
  const n = new Map(t.map((i) => [i, /* @__PURE__ */ new Set()]));
  for (const i of Object.values(e.edges))
    !n.has(i.source_id) || !n.has(i.target_id) || (n.get(i.source_id)?.add(i.target_id), n.get(i.target_id)?.add(i.source_id));
  const r = /* @__PURE__ */ new Set(), o = [];
  for (const i of t) {
    if (r.has(i)) continue;
    const a = [], s = [i];
    for (r.add(i); s.length; ) {
      const l = s.pop();
      a.push(l);
      for (const c of n.get(l) || []) r.has(c) || (r.add(c), s.push(c));
    }
    o.push(a);
  }
  return o;
}
function wp(e, t, n) {
  const r = Object.keys(e.nodes);
  if (!r.length) return {};
  const o = {}, i = mN(e, r).map((p) => {
    const v = new Set(p), y = new id.graphlib.Graph();
    y.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), y.setDefaultEdgeLabel(() => ({}));
    for (const S of p) y.setNode(S, xn(e.nodes[S]));
    const m = /* @__PURE__ */ new Set();
    for (const S of Object.values(e.edges)) {
      if (!v.has(S.source_id) || !v.has(S.target_id)) continue;
      const V = `${S.source_id}->${S.target_id}`;
      m.has(V) || (m.add(V), y.setEdge(S.source_id, S.target_id));
    }
    id.layout(y);
    let k = 1 / 0, E = 1 / 0, w = -1 / 0, b = -1 / 0;
    const C = {};
    for (const S of p) {
      const V = y.node(S);
      if (!V) continue;
      const T = V.x - V.width / 2, D = V.y - V.height / 2;
      C[S] = { x: T, y: D }, k = Math.min(k, T), E = Math.min(E, D), w = Math.max(w, T + V.width), b = Math.max(b, D + V.height);
    }
    for (const S of Object.values(C))
      S.x -= k, S.y -= E;
    return { ids: p, local: C, width: w - k, height: b - E };
  }), a = Math.max(0.01, n?.minZoom || 1), s = Math.max(ni, (n?.width || 1200) / a - 80), l = Math.max(qo, (n?.height || 800) / a - 80), c = s <= ni + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(s, l) * 0.04)));
  let u = 40, d = 40, h = 0;
  for (const p of i)
    if (t === "TB") {
      u > 40 && u + p.width > 40 + s && (u = 40, d += h + c, h = 0);
      for (const v of p.ids) o[v] = { x: Math.round(u + p.local[v].x), y: Math.round(d + p.local[v].y) };
      u += p.width + c, h = Math.max(h, p.height);
    } else {
      d > 40 && d + p.height > 40 + l && (d = 40, u += h + c, h = 0);
      for (const v of p.ids) o[v] = { x: Math.round(u + p.local[v].x), y: Math.round(d + p.local[v].y) };
      d += p.height + c, h = Math.max(h, p.width);
    }
  return o;
}
const gN = 200, yN = 120, wN = 420, bN = 280;
function kN(e) {
  const t = e.child_interface, n = t?.input_schema ?? e.input_schema, r = t?.output_schema ?? e.output_schema;
  if (!(n == null && r == null))
    return `${ru(n)} → ${ru(r)}`;
}
function bp(e, t, n = "TB", r, o = !1) {
  const i = [], a = Object.values(e.nodes), s = zn(e, n), l = {};
  for (const v of Object.values(e.edges)) (l[v.source_id] ||= []).push(v);
  const c = Object.values(e.notes);
  c.forEach((v, y) => {
    if (v.kind !== "frame") return;
    const m = Ds(e, v.id, y, {}), k = m.width || v.width || wN, E = m.height || v.height || bN;
    i.push({
      id: v.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${v.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: m.x, y: m.y },
      data: { text: v.text, kind: "frame", width: k, height: E, color: v.color },
      zIndex: 0,
      style: { width: `${k}px`, height: `${E}px` }
    });
  });
  const { containers: u } = Ti(e, s, l);
  for (const v of u) {
    const y = e.nodes[v.id];
    i.push({
      id: `__box_${v.id}`,
      type: "wfContainer",
      position: { x: v.box.x, y: v.box.y },
      class: "wf-container-node",
      data: {
        kind: v.kind,
        label: st(y.title, y.ref),
        icon: Vr(v.kind).icon
      },
      zIndex: 0,
      selectable: !1,
      draggable: !1,
      focusable: !1,
      style: {
        width: `${v.box.width}px`,
        height: `${v.box.height}px`,
        pointerEvents: "none"
      }
    });
  }
  c.forEach((v, y) => {
    if (v.kind === "frame") return;
    const m = Ds(e, v.id, y, {}), k = m.width || v.width || gN, E = m.height || v.height || yN;
    i.push({
      id: v.id,
      type: "wfNote",
      ariaLabel: `Note: ${v.text || "Empty note"}`,
      focusable: !0,
      position: { x: m.x, y: m.y },
      data: { text: v.text, kind: "note", width: k, height: E, color: v.color },
      zIndex: 0,
      style: { width: `${k}px`, height: `${E}px` }
    });
  });
  const d = {};
  a.forEach((v) => {
    const y = Vr(v.kind, v.ref), m = s[v.id], k = Js(v.kind) ? v.kind : void 0, E = !!k || v.pinned === !0 || !!v.boundary, w = Mi(v), b = jn(v), C = Ol(v), S = C && (l[v.id] || []).some((D) => ds(D.source_port)), V = st(v.title, v.ref), T = t?.node[v.id] || "idle";
    d[v.id] = _N(b, k, C), i.push({
      id: v.id,
      type: "wfNode",
      ariaLabel: `${y.label} step: ${V}${T === "idle" ? "" : `, status ${T}`}`,
      focusable: !0,
      position: { x: m.x, y: m.y },
      zIndex: 1,
      data: {
        kind: v.kind,
        kindLabel: y.label,
        title: V,
        ref: v.ref_label || v.ref || "",
        icon: v.icon || y.icon,
        hueVar: y.hueVar,
        runStatus: T,
        outPorts: b,
        failedPort: C,
        failedWired: S,
        pinned: E,
        boundaryRole: k,
        awaitingLabel: "Waiting",
        awaitingIcon: "tabler:hourglass",
        sub: w ? kN(v) : void 0,
        issue: r?.get(v.id)
      }
    });
  });
  const h = new Set(a.map((v) => v.id)), p = [];
  for (const v of Object.values(e.edges)) {
    if (!h.has(v.source_id) || !h.has(v.target_id)) continue;
    const y = e.nodes[v.source_id], m = e.nodes[v.target_id], k = Qs(e, v), E = yi(m), w = el(m, E), b = !v.transform && $2(k, E) === "needs-mapping", C = E2(v, E, k), S = st(y.title, y.ref), V = st(m.title, m.ref), T = ds(v.source_port) ? "Failed" : jn(y).find((R) => R.id === (v.source_port || ""))?.label, D = `Connection from ${S}${T ? `, ${T} output` : ""} to ${V}`;
    p.push($N(
      v,
      t,
      !o && b,
      o ? [] : C.unmappedRequired,
      n,
      {
        sources: d[v.source_id]?.sources,
        targets: d[v.target_id]?.targets
      },
      !o && w,
      D
    ));
  }
  return { flowNodes: i, flowEdges: p };
}
function _N(e, t, n = !1) {
  const r = t === "start" ? [] : ["in-top", "in-left"], o = e.length > 1 || (e[0]?.id ?? "") !== "", i = t !== "finish" && t !== "error", a = i ? o ? e.map((s) => s.id) : ["out-bottom", "out-right"] : [];
  return i && n && a.push(Ot.id), { sources: a, targets: r };
}
function sd(e, t, n) {
  const r = e || n;
  return !t || t.includes(r) ? r : t.includes(n) ? n : t[0] ?? n;
}
function $N(e, t, n = !1, r = [], o = "TB", i, a = !1, s) {
  const l = t?.edge[e.id] === "active", c = t?.edge[e.id] === "done", u = ["wf-edge"];
  l ? u.push("wf-edge--active") : c ? u.push("wf-edge--done") : n && u.push("wf-edge--needs-map"), r.length && u.push("wf-edge--unmapped-required"), a && u.push("wf-edge--contract-unavailable");
  const d = {
    id: e.id,
    source: e.source_id,
    target: e.target_id,
    type: "mapping-completeness",
    ariaLabel: s,
    focusable: !0,
    animated: l,
    data: {
      active: l,
      done: c,
      needsMapping: n,
      unmappedRequired: r,
      contractUnavailable: a,
      transform: e.transform || ""
    },
    class: u.join(" "),
    style: { strokeWidth: l ? 2 : 1.5 },
    markerEnd: { type: Jr.ArrowClosed, width: 14, height: 12 },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return d.sourceHandle = sd(
    e.source_port,
    i?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), d.targetHandle = sd(
    e.target_port,
    i?.targets,
    o === "LR" ? "in-left" : "in-top"
  ), d;
}
function si(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function EN(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function xN(e, t) {
  return Kh(e, t).map((r) => ({ name: r.name, expr: r.expr, type: r.type || "any" }));
}
function ld(e, t) {
  const n = si(e.key), r = e.type || "any";
  return t.filter((o) => si(o.name) === n && Nl(o.type, r));
}
function CN(e, t) {
  const n = si(e.key);
  return t.some((o) => si(o.name) === n) ? "type" : "none";
}
function SN(e, t) {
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
    why: EN({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: r })
  };
}
function NN(e, t, n = "output") {
  const r = Wo(t);
  if (!r.length || !Qn(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = xN(e, n), i = [], a = [];
  for (const l of r) {
    const c = ld(l, o);
    if (c.length === 1) {
      a.push(SN(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : CN(l, o);
      i.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : ld(l, o)).map((d) => d.expr)
      });
    }
  }
  if (i.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: i };
  if (!a.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const s = a.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: a, transform: Os(s), unresolved: [] };
}
function IN(e, t) {
  const n = e.nodes[t];
  return n ? gi(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function MN(e, t, n, r = _t) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [Ur(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const i = e.nodes[o.source_id];
    return !n.available || !i || !IN(e, i.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        Ur(o.id, { source_port: "failed", transform: "" })
      ],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  }
  if (n.kind === "condition") {
    const i = r(), a = r(), s = r(), l = [
      qr(o.id),
      Fr({
        id: i,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      Hr({
        id: a,
        source_id: o.source_id,
        target_id: i,
        source_port: o.source_port
      }),
      Hr({
        id: s,
        source_id: i,
        target_id: o.target_id,
        source_port: "true",
        target_port: o.target_port,
        transform: o.transform
      })
    ], c = e.positions[o.source_id], u = e.positions[o.target_id];
    return c && u && l.push(At(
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
function TN(e, t, n) {
  const r = t.source, o = t.target;
  if (!r || !o) return null;
  const i = zn(e, n), { parentOf: a } = Ti(e, i), s = t.sourceHandle === "body" ? r : a[r];
  if (!s || a[o] === s || yp(e, i[o], i) === s) return null;
  const l = i[r];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function Ps(e, t, n) {
  const r = e.nodes[t.source], o = e.nodes[t.target], i = dc(t.sourceHandle) && r?.kind === "start" ? "out" : On(t.sourceHandle), a = dc(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : On(t.targetHandle), s = {
    source: t.source,
    target: t.target,
    sourceHandle: i,
    targetHandle: a
  };
  if (!up(s, Object.values(e.edges))) return null;
  const l = _t(), c = [Hr({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: i,
    target_port: a
  })], u = TN(e, t, n);
  u && c.push(At(t.target, u.x, u.y));
  const d = e.nodes[t.source], h = e.nodes[t.target], p = Qs(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let v = yi(h);
  const y = pg(p, h);
  y && h && (c.push(vf(h.id, { config: { ...h.config || {}, output_schema: y } })), v = y);
  const m = NN(p, v, "output"), k = d ? gi(d.kind, d.ref) : [], E = !!d && k.some((b) => b.id === "failed");
  let w = y ? "adopt-finish" : el(h, v) ? "contract-unavailable" : "plain";
  return !y && w !== "contract-unavailable" && m.status === "auto" ? (c.push(Ur(l, { transform: m.transform })), w = "auto") : !y && w !== "contract-unavailable" && m.status === "ambiguous" && (w = "ambiguous"), { edgeId: l, cmds: c, action: w, result: m, sourceId: t.source, targetId: t.target, sourceSchema: p, targetSchema: v, sourceFailureAvailable: E };
}
function AN(e, t, n, r, o) {
  const i = e.edges[t];
  if (!i) return null;
  const a = { ...e }, s = [...r, qr(t)];
  ri(a, s);
  const l = a.nodes[n];
  if (!l || Js(l.kind)) return null;
  const c = Ps(a, {
    source: i.source_id,
    sourceHandle: i.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  ri(a, c.cmds);
  const u = Ps(a, {
    source: n,
    sourceHandle: dN(l) ?? null,
    target: i.target_id,
    targetHandle: i.target_port ?? null
  }, o);
  return u ? [...s, ...c.cmds, ...u.cmds] : null;
}
function ON(e) {
  const { engine: t, apply: n, select: r, layoutDir: o, viewingRun: i } = e, a = K(null), s = K(""), l = K(null), c = K(null), u = Xs(/* @__PURE__ */ new Map()), d = K(0);
  function h() {
    d.value++;
  }
  function p() {
    return { stroke: a.value === "error" ? "var(--wf-danger)" : a.value === "warn" ? "var(--wf-amber)" : a.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function v(M) {
    if (!up(M, Object.values(t.doc.edges)))
      return a.value = "error", s.value = M.source && M.source === M.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const q = t.doc.nodes[M.target || ""], $ = Qs(t.doc, { source_id: M.source || "", source_port: M.sourceHandle || void 0 }), I = yi(q);
    if (el(q, I))
      return a.value = "warn", s.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const x = Tl($, I);
    return x.status === "error" ? (a.value = "warn", s.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (a.value = x.status, s.value = "", x.status);
  }
  function y(M) {
    return "id" in M ? !0 : i.value ? !1 : v(M) !== "error";
  }
  function m() {
    a.value = null, s.value = "", l.value = null;
  }
  function k(M) {
    if (m(), i.value) return;
    const q = Ps(t.doc, M, o.value);
    q && (u.clear(), c.value = null, n(q.cmds), q.action === "auto" ? (u.set(q.edgeId, { id: q.edgeId, sourceId: q.sourceId, targetId: q.targetId, result: q.result }), c.value = null, h()) : q.action === "ambiguous" ? (c.value = {
      id: q.edgeId,
      sourceId: q.sourceId,
      targetId: q.targetId,
      sourceSchema: q.sourceSchema,
      targetSchema: q.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: q.sourceFailureAvailable,
      unresolved: q.result.unresolved
    }, h()) : (q.action === "plain" || q.action === "contract-unavailable") && r("edge", q.edgeId));
  }
  function E() {
    c.value = null, h();
  }
  function w() {
    const M = !!c.value || u.size > 0;
    c.value = null, u.clear(), M && h();
  }
  function b(M) {
    const q = c.value;
    if (!q) return;
    const $ = MN(t.doc, q, M);
    $ && ($.commands.length && n($.commands, $.refit), $.select && r($.select.kind, $.select.id), c.value = null, h());
  }
  function C() {
    const M = c.value;
    M && (r("edge", M.id), c.value = null, h());
  }
  function S(M) {
    u.delete(M) && h();
  }
  function V(M) {
    r("edge", M), u.delete(M) && h();
  }
  function T(M) {
    for (const q of [...u.keys()])
      M.has(q) || u.delete(q);
    c.value && !M.has(c.value.id) && (c.value = null);
  }
  function D(M) {
    for (const q of M) {
      const $ = String(q.id), I = c.value?.id === $ ? "wf-edge--pending" : u.has($) ? "wf-edge--auto" : "";
      if (!I) continue;
      const x = typeof q.class == "string" ? q.class : "";
      q.class = x ? `${x} ${I}` : I;
    }
  }
  function R() {
    m();
  }
  function B(M) {
    a.value && (l.value = { x: M.clientX, y: M.clientY });
  }
  return Ye(() => window.addEventListener("pointerup", m)), it(() => window.removeEventListener("pointerup", m)), {
    connectStatus: a,
    connectMessage: s,
    connectXY: l,
    connectLineStyle: p,
    isValidConnection: y,
    resetConnectHint: m,
    onConnect: k,
    onConnectEnd: R,
    onCanvasMouseMove: B,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: E,
    clearIntentOverlays: w,
    acceptPending: b,
    openPendingMapper: C,
    dismissAutoMapped: S,
    openAutoMapped: V,
    pruneIntent: T,
    decorateEdges: D
  };
}
const Rl = 28, kp = 8;
function RN(e, t = Rl, n = kp) {
  const r = (e % n + n) % n;
  return { dx: r * t, dy: r * t };
}
const _p = 64;
function DN(e, t, n = _p) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function PN(e, t, n = Rl, r = _p, o = 40) {
  let i = { x: e.x, y: e.y }, a = 0;
  for (; a < o && t.some((s) => DN(i, s, r)); )
    i = { x: i.x + n, y: i.y + n }, a++;
  return i;
}
function LN(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function VN(e, t, n, r = Rl, o = 20, i = 24) {
  const a = (s) => !n.some((l) => LN({ ...s, ...t }, l, o));
  if (a(e)) return { ...e };
  for (let s = 1; s <= i; s++) {
    const l = s * r, u = [
      { x: e.x + l, y: e.y },
      { x: e.x, y: e.y + l },
      { x: e.x - l, y: e.y },
      { x: e.x, y: e.y - l },
      { x: e.x + l, y: e.y + l },
      { x: e.x - l, y: e.y + l },
      { x: e.x + l, y: e.y - l },
      { x: e.x - l, y: e.y - l }
    ].find(a);
    if (u) return u;
  }
  return { x: e.x + i * r, y: e.y + i * r };
}
function BN(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function zN(e) {
  const { engine: t, layoutDir: n, apply: r, select: o, catalog: i, getViewport: a, screenToFlowCoordinate: s } = e, l = K(null);
  function c() {
    try {
      const b = a(), C = l.value?.getBoundingClientRect(), S = C ? C.width / 2 : 400, V = C ? C.height / 2 : 260;
      return { x: Math.round((S - b.x) / b.zoom), y: Math.round((V - b.y) / b.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = K(0);
  function d() {
    return Object.values(zn(t.doc, n.value));
  }
  function h(b = zn(t.doc, n.value)) {
    return Object.entries(b).flatMap(([C, S]) => {
      const V = t.doc.nodes[C];
      if (!V) return [];
      const T = xn(V);
      return [{ x: S.x, y: S.y, width: T.width, height: T.height }];
    });
  }
  function p() {
    const b = c(), { dx: C, dy: S } = RN(u.value);
    return u.value = (u.value + 1) % kp, PN({ x: b.x + C, y: b.y + S }, d());
  }
  function v(b, C, S = {}) {
    const V = C ? (u.value = 0, C) : p(), T = _t(), D = [
      Fr({
        id: T,
        kind: b.kind,
        title: b.title,
        ref: b.ref
      }),
      At(T, V.x, V.y)
    ], B = (S.edge ? AN(t.doc, S.edge, T, D, n.value) : null) ?? (S.bodyParent ? [...D, Hr({ id: _t(), source_id: S.bodyParent, target_id: T, source_port: "body" })] : D);
    return r(B), o("node", T), T;
  }
  function y(b) {
    const C = b ? (u.value = 0, b) : p(), S = _t();
    r([du({ id: S, text: "" }), At(S, C.x, C.y)]), o("note", S);
  }
  function m(b) {
    const C = b ? (u.value = 0, b) : p(), S = _t();
    r([
      du({ id: S, text: "Frame", kind: "frame", color: "slate" }),
      At(S, C.x, C.y, 420, 280)
    ]), o("note", S);
  }
  sn(Uh, (b, C, S, V, T) => {
    t.recordLayoutEcho(b, C, S), r([At(b, C, S, V, T)]);
  });
  function E(b) {
    b.preventDefault();
    const C = b.dataTransfer?.getData("application/wf-item");
    if (!C) return;
    let S = { x: 200, y: 160 };
    try {
      S = s({ x: b.clientX, y: b.clientY });
    } catch {
    }
    if (C === "note:new") {
      y(S);
      return;
    }
    if (C === "frame:new") {
      m(S);
      return;
    }
    const V = i.value.find((M) => M.paletteId === C);
    if (!V) return;
    const T = zn(t.doc, n.value), D = yp(t.doc, S, T), R = xn({ kind: V.kind, title: V.title }), B = D ? S : VN(S, R, h(T));
    v(V, B, { edge: BN(b.target) ?? void 0, bodyParent: D || void 0 });
  }
  function w(b) {
    b.preventDefault(), b.dataTransfer && (b.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: v, placeNote: y, placeFrame: m, onDrop: E, onDragOver: w };
}
const FN = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function $p(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && FN.has(n.toUpperCase());
}
function HN(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : $p(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function UN(e) {
  const { deleteSelection: t, runHistory: n, paletteOpen: r, hasSelection: o, clearSelection: i, fit: a, zoomSelection: s } = e, l = K(null);
  function c(p) {
    p.preventDefault(), p.stopPropagation();
  }
  function u(p) {
    return p.composedPath().some((v) => {
      const y = v;
      return typeof y.getAttribute == "function" && y.getAttribute("role") === "dialog";
    });
  }
  function d() {
    Fe(() => {
      l.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function h(p) {
    if (u(p)) return;
    if ($p(p.target)) {
      p.key === "Escape" && (p.target.blur?.(), c(p));
      return;
    }
    const v = HN({ key: p.key, ctrlKey: p.ctrlKey, metaKey: p.metaKey, shiftKey: p.shiftKey, target: p.target });
    v === "delete" ? (c(p), t()) : v === "undo" ? (c(p), n("undo")) : v === "redo" ? (c(p), n("redo")) : v === "palette" ? (c(p), r.value = !0, d()) : v === "fit" ? a && (c(p), a()) : v === "zoom-selection" ? s && o.value && (c(p), s()) : v === "escape" && o.value && (c(p), i());
  }
  return { rootEl: l, onKeyDown: h, focusPaletteSearch: d };
}
function qN(e) {
  const { engine: t, workflowId: n, rev: r, runState: o, viewingRun: i, viewingNodeHeaders: a, rebuild: s, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, h = K(null);
  let p = !1;
  function v() {
    h.value = null, i.value = null, a.value = [], o.value = ef(), l(), s();
  }
  async function y() {
    const Y = h.value;
    if (!(!Y || p)) {
      p = !0;
      try {
        const { run: W, nodes: U, errorRouted: se } = await ji(n, Y);
        if (h.value !== Y) return;
        const ge = Ag(W.status);
        o.value = Xi(t.doc, U, W.status, se), s(), !ge && W.status !== "completed" && (c.value = W.error || `Run ${W.status}.`);
      } catch (W) {
        c.value = Ue(W, "Couldn’t refresh this run.");
      } finally {
        p = !1;
      }
    }
  }
  const m = [];
  try {
    const Y = Dr(`kickside.thread.${n}`, (U) => {
      Mg(U, n) && y();
    });
    typeof Y == "function" && m.push(Y);
    const W = Dr("@visibility", (U) => {
      U === !0 && y();
    });
    typeof W == "function" && m.push(W);
  } catch {
  }
  const k = K(!1), E = K([]), w = K(!1), b = K("");
  async function C() {
    w.value = !0, b.value = "";
    try {
      E.value = await Qd(n, 20);
    } catch (Y) {
      b.value = Ue(Y, "Couldn’t load runs.");
    } finally {
      w.value = !1;
    }
  }
  function S() {
    k.value = !k.value, k.value && (T.value = !1, d.value = !1, C());
  }
  async function V(Y) {
    k.value = !1, v(), i.value = Y, u.value = !0;
    try {
      const { run: W, nodes: U, errorRouted: se } = await ji(n, Y.run_id);
      if (i.value?.run_id !== Y.run_id) return;
      i.value = W, a.value = U, o.value = Xi(t.doc, U, W.status, se), s();
    } catch (W) {
      c.value = Ue(W, "Couldn’t load this run.");
    }
  }
  const T = K(!1), D = K(!1), R = K({}), B = K(0), M = K(""), q = K(!0), $ = j(() => {
    r.value;
    const Y = Tg(t.doc);
    return Y && t.doc.nodes[Y] || null;
  }), I = j(() => {
    const Y = $.value;
    return Y ? (Y.config || {}).input_schema ?? Y.input_schema : void 0;
  });
  function x(Y) {
    if (!Y || typeof Y != "object") return !1;
    const W = Y.properties;
    return !!W && typeof W == "object" && Object.keys(W).length > 0;
  }
  const A = j(() => x(I.value)), O = j(() => !D.value && q.value);
  function P(Y) {
    i.value && v(), k.value = !1, d.value = !1, c.value = "", M.value = "", R.value = Y, q.value = !0, B.value++, T.value = !0;
  }
  function G() {
    if (o.value.active) {
      v();
      return;
    }
    P({});
  }
  function re() {
    T.value = !1;
  }
  async function ce(Y) {
    let W = {};
    try {
      const U = await ji(n, Y.run_id);
      U.input && (W = U.input);
    } catch {
    }
    P(W);
  }
  function J(Y) {
    R.value = Y || {};
  }
  function ne(Y) {
    q.value = Y;
  }
  async function ee() {
    const Y = {};
    Y.input = R.value || {}, M.value = "", D.value = !0;
    try {
      h.value = await Og(n, Y), o.value = Xi(t.doc, [], "running"), T.value = !1, s(), await y();
    } catch (W) {
      M.value = Ue(W, "Couldn’t start the run.");
    } finally {
      D.value = !1;
    }
  }
  return it(() => {
    for (const Y of m) Y();
  }), {
    runId: h,
    runsOpen: k,
    runRows: E,
    runsLoading: w,
    runsError: b,
    simOpen: T,
    simBusy: D,
    simInput: R,
    simInputKey: B,
    simError: M,
    simInputValid: q,
    startInputSchema: I,
    startHasFields: A,
    canRunSimulate: O,
    stopRun: v,
    loadRuns: C,
    toggleRuns: S,
    viewRun: V,
    openSim: G,
    closeSim: re,
    rerunSameInput: ce,
    onSimInput: J,
    onSimValid: ne,
    runSimulate: ee
  };
}
function WN(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: r, hasSelection: o, viewingRun: i, reframe: a } = e, s = K(!1), l = K(!1), c = j(() => n.value && (o.value || !!i.value));
  let u = null, d = 0, h = !1;
  function p() {
    const E = ++d;
    Fe(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      E === d && a();
    })));
  }
  function v() {
    const E = !r.value;
    E && s.value && c.value && (n.value = !1), r.value = E;
  }
  function y() {
    s.value && (r.value = !1), n.value = !0;
  }
  function m() {
    n.value = !1;
  }
  async function k() {
    return !s.value || !r.value ? !1 : (h = !0, r.value = !1, await Fe(), await new Promise((E) => requestAnimationFrame(() => requestAnimationFrame(() => E()))), h = !1, !0);
  }
  return Ce([s, c], ([E, w], b) => {
    E && w && r.value && (r.value = !1), b && b[1] !== w && p();
  }), Ce(r, (E, w) => {
    E && s.value && c.value && (n.value = !1), E !== w && !h && p();
  }), Ye(() => {
    const E = t.value;
    if (!E || typeof ResizeObserver > "u") return;
    const w = (b) => {
      b <= 0 || (s.value = b <= 1180, l.value = b <= 640);
    };
    w(E.getBoundingClientRect().width), u = new ResizeObserver((b) => w(b[0]?.contentRect.width || 0)), u.observe(E);
  }), it(() => {
    u?.disconnect(), u = null;
  }), { compact: s, narrow: l, inspectorVisible: c, togglePalette: v, openInspector: y, closeInspector: m, prepareCanvasAction: k };
}
const Ep = 0.7;
function xp(e = 250, t = 0.2, n = 1) {
  const r = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: Ep / r, maxZoom: 1 / r, duration: e };
}
function GN(e) {
  const t = K(null), n = K(null), r = K(null), o = j(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), i = j(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), a = j(() => (e.revision.value, r.value && e.doc().notes[r.value] || null)), s = j(() => !!(o.value || i.value || a.value));
  function l(C, S) {
    t.value = C === "node" ? S : null, n.value = C === "edge" ? S : null, r.value = C === "note" ? S : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, r.value = null;
  }
  function u(C) {
    if (C.node.type === "wfContainer") return;
    const S = C.node.type === "wfNote" || C.node.type === "wfFrame";
    if (e.readOnly()) {
      S || l("node", C.node.id);
      return;
    }
    l(S ? "note" : "node", C.node.id);
  }
  function d(C) {
    e.readOnly() || l("edge", C.edge.id);
  }
  function h(C) {
    o.value && e.apply([vf(o.value.id, C)]);
  }
  function p(C) {
    i.value && e.apply([Ur(i.value.id, C)]);
  }
  function v(C) {
    a.value && e.apply([_y(a.value.id, C)]);
  }
  function y(C) {
    return C ? C.kind === "start" || C.kind === "finish" || C.kind === "error" || C.pinned === !0 || !!C.boundary : !1;
  }
  function m() {
    const C = o.value;
    if (C) {
      if (y(C)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(C, () => {
        e.readOnly() || !e.doc().nodes[C.id] || (t.value === C.id && c(), e.apply([ky(C.id)]));
      });
    }
  }
  function k() {
    const C = i.value;
    C && (c(), e.apply([qr(C.id)]));
  }
  function E(C) {
    e.readOnly() || !e.doc().edges[C] || (n.value === C && c(), e.apply([qr(C)]));
  }
  function w() {
    const C = a.value;
    C && (c(), e.apply([$y(C.id)]));
  }
  function b() {
    e.readOnly() || (i.value ? k() : a.value ? w() : o.value && m());
  }
  return {
    selectedNodeId: t,
    selectedEdgeId: n,
    selectedNoteId: r,
    selectedNode: o,
    selectedEdge: i,
    selectedNote: a,
    hasSelection: s,
    select: l,
    clearSelection: c,
    onNodeClick: u,
    onEdgeClick: d,
    onPaneClick: c,
    updateNode: h,
    updateEdge: p,
    updateNote: v,
    removeSelectedNode: m,
    removeSelectedEdge: k,
    removeEdge: E,
    removeSelectedNote: w,
    deleteSelection: b
  };
}
function YN() {
  const e = K(!0), t = K(!0), n = K(!1), r = K(!1), o = K(!1), i = K(null);
  return {
    panelOpen: e,
    paletteOpen: t,
    historyOpen: n,
    addTriggerOpen: r,
    shareOpen: o,
    shareHost: i
  };
}
function li(e) {
  return e === "combine";
}
function Dl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function jN(e) {
  return Dl(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function XN(e, t) {
  return jN(t);
}
function KN(e) {
  return Dl(e).output_mode === "array" ? "array" : "object";
}
function ZN(e, t, n) {
  return { kind: "combine", config: { ...Dl(e), mode: t, output_mode: n } };
}
function JN(e, t) {
  const n = e.nodes[t];
  if (!n || !li(n.kind)) return null;
  const r = Object.values(e.edges).filter((a) => a.target_id === t);
  if (r.length < 2) return null;
  let o = null;
  const i = /* @__PURE__ */ new Set();
  for (const a of r) {
    const s = e.nodes[a.source_id];
    if (!s || s.kind !== "branch") return null;
    const l = a.source_port;
    if (l !== "true" && l !== "false") return null;
    if (o === null) o = a.source_id;
    else if (o !== a.source_id) return null;
    i.add(l);
  }
  return o && i.has("true") && i.has("false") ? o : null;
}
function QN(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function eI(e) {
  const {
    engine: t,
    revision: n,
    selectedNode: r,
    selectedEdge: o,
    runState: i,
    viewingRun: a,
    error: s,
    loading: l,
    panelOpen: c,
    select: u
  } = e, d = j(() => {
    n.value;
    const $ = o.value;
    if ($)
      return ds($.source_port) ? vg : iu(t.doc.nodes[$.source_id]);
  }), h = j(() => {
    n.value;
    const $ = o.value;
    return $ ? yi(t.doc.nodes[$.target_id], d.value) : void 0;
  }), p = j(() => {
    n.value;
    const $ = o.value, I = $ ? t.doc.nodes[$.source_id] : null;
    return I ? st(I.title, I.ref) : "";
  }), v = j(() => {
    n.value;
    const $ = o.value, I = $ ? t.doc.nodes[$.target_id] : null;
    return I ? st(I.title, I.ref) : "";
  }), y = j(() => {
    n.value;
    const $ = r.value;
    if (!$) return;
    const I = Object.values(t.doc.edges).filter((x) => x.target_id === $.id);
    if (I.length === 1)
      return iu(t.doc.nodes[I[0].source_id]);
  }), m = j(() => {
    n.value;
    const $ = r.value;
    if (!$) return null;
    const I = JN(t.doc, $.id);
    if (!I) return null;
    const x = t.doc.nodes[I];
    return st(x?.title, x?.ref) || "a Condition";
  }), k = j(() => (n.value, r.value ? i.value.node[r.value.id] : void 0)), E = j(() => {
    n.value;
    const $ = i.value.node;
    for (const I of Object.keys(t.doc.nodes))
      if ($[I] === "failed") return t.doc.nodes[I] || null;
    return null;
  }), w = j(() => {
    const $ = E.value;
    return $ ? st($.title, $.ref) || "A step" : "";
  }), b = j(() => su(a.value?.error)), C = j(() => b.value.generic ? "" : b.value.message), S = j(() => su(s.value));
  function V() {
    const $ = E.value;
    $ && (u("node", $.id), c.value = !0);
  }
  const T = j(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function D($, I) {
    return `${$} ${I}${$ === 1 ? "" : "s"}`;
  }
  const R = j(() => `${D(T.value.nodes, "step")} · ${D(T.value.edges, "connection")}`), B = j(() => (n.value, t.doc.canUndo)), M = j(() => (n.value, t.doc.canRedo)), q = j(() => (n.value, !l.value && T.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: h,
    selectedEdgeSourceTitle: p,
    selectedEdgeTargetTitle: v,
    selectedNodeUpstream: y,
    selectedCombineConflict: m,
    selectedRunStatus: k,
    failedNode: E,
    failedNodeTitle: w,
    failedReason: C,
    runErrorView: b,
    errorView: S,
    openFailedDetails: V,
    counts: T,
    countLabel: R,
    canUndo: B,
    canRedo: M,
    isEmpty: q
  };
}
const tI = "Set a value or make it an input.", ud = {
  node_config_missing: `This step is missing required configuration. ${tI}`,
  branch_predicate_missing: "Set the condition."
};
function nI(e) {
  if (e.code === "branch_predicate_missing") return ud.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : ud[e.code] || "This step isn’t ready to publish yet.";
}
function oI(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function rI(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const r = t.get(n.nodeId);
    r ? r.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function iI(e) {
  const { engine: t, workflowId: n, revision: r, error: o, notice: i, historyOpen: a, publishIssues: s, rebuild: l, select: c } = e, u = K(!1), d = K(0), h = K(!1);
  async function p() {
    try {
      const k = await lf(n);
      d.value = k.reduce((E, w) => Math.max(E, w.version), 0);
    } catch {
    }
  }
  async function v() {
    if (!(!d.value || h.value)) {
      h.value = !0, o.value = "";
      try {
        const k = await al(n);
        wi(ll(k.title), k);
      } catch (k) {
        o.value = Ue(k, "Couldn’t export this Workflow.");
      } finally {
        h.value = !1;
      }
    }
  }
  const y = j(() => (r.value, t.doc.definitionEditSeq));
  async function m() {
    a.value = !1, u.value = !0, o.value = "", i.value = "";
    try {
      const k = await Hg(n);
      s.value.size && (s.value = /* @__PURE__ */ new Map(), l()), k.version && (d.value = Math.max(d.value, k.version)), i.value = k.version ? `Published version ${k.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", k.version && e.published?.(k.version);
    } catch (k) {
      o.value = Ue(k, "Couldn’t publish this Workflow.");
      const E = /* @__PURE__ */ new Map();
      if (k instanceof Ug) {
        for (const [b, C] of rI(k.issues)) E.set(b, nI(C[0]));
        const w = oI(k.issues);
        w && t.doc.nodes[w] && c("node", w);
      }
      s.value = E, l();
    } finally {
      u.value = !1;
    }
  }
  return {
    publishBusy: u,
    publishedVersion: d,
    exportBusy: h,
    loadPublishedState: p,
    exportDefinition: v,
    definitionEditSeq: y,
    doPublish: m
  };
}
const aI = "kickside-automation-manager", sI = "Triggers", lI = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", Ls = "Publish this Workflow before adding a trigger";
function Cp(e) {
  return Number.isFinite(e) && e > 0;
}
function uI(e, t) {
  return {
    tag: aI,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function cI(e) {
  const {
    workflowId: t,
    shareOpen: n,
    shareHost: r,
    historyOpen: o,
    addTriggerOpen: i,
    runsOpen: a,
    simOpen: s,
    publishedVersion: l,
    error: c,
    clearIntentOverlays: u,
    rememberOverlayInvoker: d,
    restoreOverlayFocusFallback: h,
    openRunDialog: p,
    closeSim: v,
    toggleRunsPanel: y
  } = e;
  async function m(R = null) {
    u(), d(R), n.value = !0, await Fe(), r.value && await yf(r.value, t, "Workflow", k);
  }
  function k() {
    n.value = !1, h();
  }
  function E(R = null) {
    u(), o.value || d(R), o.value = !o.value, o.value && (a.value = !1, s.value = !1);
  }
  function w() {
    o.value = !1, h();
  }
  function b(R = null) {
    if (!Cp(l.value)) {
      c.value = `${Ls}.`;
      return;
    }
    u(), d(R), i.value = !0, o.value = !1, a.value = !1, s.value = !1;
  }
  function C() {
    i.value = !1, h();
  }
  function S(R = null) {
    u(), d(R), p();
  }
  function V() {
    v(), h();
  }
  function T(R = null) {
    u(), a.value || d(R), y();
  }
  function D() {
    a.value = !1, h();
  }
  return {
    openShare: m,
    closeShare: k,
    toggleHistory: E,
    closeHistory: w,
    openAddTrigger: b,
    closeAddTrigger: C,
    openSim: S,
    closeRunDialog: V,
    toggleRuns: T,
    closeRuns: D
  };
}
function dI(e) {
  const { engine: t, layoutDir: n, viewingRun: r, canvasEl: o, apply: i, prepareCanvasAction: a, fitView: s, canvasFitOptions: l } = e;
  function c(p) {
    const v = p.nodes?.length ? p.nodes : [p.node], y = zn(t.doc, n.value), { parentOf: m, containers: k } = Ti(t.doc, y), E = [];
    for (const w of v) {
      if (!w) continue;
      let { x: b, y: C } = w.position;
      const S = m[String(w.id)];
      if (S) {
        const V = k.find((T) => T.id === S);
        if (V) {
          const T = pN(t.doc, S, V.members, y, String(w.id)), D = t.doc.nodes[String(w.id)];
          ({ x: b, y: C } = vN(b, C, T, D ? xn(D) : void 0));
        }
      }
      t.recordLayoutEcho(String(w.id), b, C), E.push(At(String(w.id), b, C));
    }
    i(E);
  }
  async function u(p = t.doc.direction) {
    if (r.value) return;
    await a();
    const v = o.value?.getBoundingClientRect(), y = wp(t.doc, p, v ? {
      width: v.width,
      height: v.height,
      minZoom: Ep
    } : void 0), m = Object.entries(y).map(([k, E]) => At(k, E.x, E.y));
    p !== t.doc.direction && m.unshift(Ey(p)), m.length && await i(m, !0);
  }
  function d() {
    u(t.doc.direction === "TB" ? "LR" : "TB");
  }
  async function h() {
    await a();
    try {
      s(l());
    } catch {
    }
  }
  return { onNodeDragStop: c, runAutoLayout: u, toggleDir: d, fit: h };
}
function fI(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], r = e.nodes[t.target_id], o = n ? st(n.title, n.ref) : "Missing source step", i = r ? st(r.title, r.ref) : "Missing destination step", a = t.source_port ? t.source_port === Ot.id ? Ot.label : (n ? jn(n).find((s) => s.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${a} to ${i}`
    };
  });
}
function hI(e) {
  const { engine: t, revision: n, layoutDir: r, clearIntentOverlays: o, rememberOverlayInvoker: i, restoreOverlayFocusFallback: a, onConnect: s } = e, l = K(!1), c = j(() => {
    n.value;
    const m = [];
    for (const k of Object.values(t.doc.nodes)) {
      if (k.kind === "finish" || k.kind === "error") continue;
      const E = st(k.title, k.ref), w = jn(k), b = w.length > 1 || (w[0]?.id ?? "") !== "";
      for (const C of w) {
        const S = b ? C.id : r.value === "LR" ? "out-right" : "out-bottom";
        m.push({
          key: JSON.stringify([k.id, S]),
          nodeId: k.id,
          handle: S,
          label: `${E} — ${C.label || "Output"}`
        });
      }
      Ol(k) && m.push({
        key: JSON.stringify([k.id, Ot.id]),
        nodeId: k.id,
        handle: Ot.id,
        label: `${E} — ${Ot.label}`
      });
    }
    return m;
  }), u = j(() => (n.value, Object.values(t.doc.nodes).filter((m) => m.kind !== "start").map((m) => ({ nodeId: m.id, label: st(m.title, m.ref) })))), d = j(() => (n.value, fI(t.doc))), h = j(() => r.value === "LR" ? "in-left" : "in-top");
  function p(m = null) {
    o(), i(m), l.value = !0;
  }
  function v() {
    l.value = !1, a();
  }
  function y(m) {
    s(m);
  }
  return {
    connectionsOpen: l,
    connectionSources: c,
    connectionTargets: u,
    connectionEdges: d,
    connectionTargetHandle: h,
    openConnections: p,
    closeConnections: v,
    createConnection: y
  };
}
function pI(e) {
  const {
    viewingRun: t,
    paletteOpen: n,
    screenToFlowCoordinate: r,
    placeItem: o,
    placeNote: i,
    placeFrame: a,
    focusPaletteSearch: s,
    onConnect: l,
    settleConnectHint: c
  } = e, u = K(null), d = K(null);
  let h = null, p = !1;
  function v(B) {
    t.value || (B.preventDefault(), B.stopPropagation(), u.value = { x: B.clientX, y: B.clientY });
  }
  function y(B) {
    v(B);
  }
  function m(B) {
    B.event instanceof MouseEvent && (B.node.type === "wfFrame" || B.node.type === "wfNote") && v(B.event);
  }
  function k() {
    u.value = null;
  }
  function E() {
    const B = u.value;
    if (!B) return { x: 0, y: 0 };
    const M = r({ x: B.x, y: B.y });
    return { x: Math.round(M.x), y: Math.round(M.y) };
  }
  function w() {
    k(), n.value = !0, s();
  }
  function b() {
    const B = E();
    k(), i(B);
  }
  function C() {
    const B = E();
    k(), a(B);
  }
  function S(B) {
    p = !1, h = B?.nodeId && B?.handleType === "source" ? { node: B.nodeId, handle: B.handleId ?? void 0 } : null;
  }
  function V(B) {
    p = !0, l(B);
  }
  function T(B) {
    c();
    const M = h;
    if (h = null, p || !M || t.value || !(B instanceof MouseEvent)) return;
    const q = B.target;
    !q || !q.classList.contains("vue-flow__pane") || (d.value = { x: B.clientX, y: B.clientY, source: M.node, sourceHandle: M.handle });
  }
  function D() {
    d.value = null;
  }
  function R(B) {
    const M = d.value;
    if (!M) return;
    D();
    const q = r({ x: M.x, y: M.y }), $ = o(B, { x: Math.round(q.x), y: Math.round(q.y) });
    l({ source: M.source, sourceHandle: M.sourceHandle ?? null, target: $, targetHandle: null });
  }
  return {
    paneMenu: u,
    openPaneMenu: v,
    onPaneContextMenu: y,
    onNodeContextMenu: m,
    closePaneMenu: k,
    menuAddStep: w,
    menuAddNote: b,
    menuAddFrame: C,
    dropPicker: d,
    onConnectStart: S,
    onConnect: V,
    onConnectEnd: T,
    closeDropPicker: D,
    dropPickerPick: R
  };
}
function cd(e, t, n, r, o = 12, i = 14) {
  const a = t.left + n / 2 + o, s = t.right - n / 2 - o, l = a <= s ? Math.min(Math.max(e.left, a), s) : (t.left + t.right) / 2, c = t.top + r + i + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function vI(e, t, n, r) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - r - n,
    bottom: e.top - r
  };
}
function mI(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), r = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * r;
}
function gI(e, t, n, r, o, i = 12, a = 14) {
  const s = [e];
  for (const u of o)
    s.push(
      { left: e.left, top: u.top - i },
      { left: e.left, top: u.bottom + r + a + i },
      { left: u.left - n / 2 - i, top: e.top },
      { left: u.right + n / 2 + i, top: e.top }
    );
  let l = cd(s[0], t, n, r, i, a), c = Number.POSITIVE_INFINITY;
  for (const u of s) {
    const d = cd(u, t, n, r, i, a), h = vI(d, n, r, a), p = o.reduce((m, k) => m + mI(h, k), 0), v = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, y = p * 1e6 + v;
    y < c && (l = d, c = y);
  }
  return l;
}
function yI(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function wI(e) {
  const {
    engine: t,
    flowNodes: n,
    canvasEl: r,
    findNode: o,
    getViewport: i,
    revision: a,
    viewportRevision: s,
    intentRevision: l,
    pendingEdge: c,
    autoMapped: u,
    connectXY: d,
    rebuild: h
  } = e, p = K(null), v = Xs(/* @__PURE__ */ new Map()), y = K(0);
  Ce(l, () => {
    for (const D of [...v.keys()]) u.has(D) || v.delete(D);
    c.value || (p.value = null), h();
  }), Ce(() => c.value?.id, () => {
    p.value = null;
  });
  function m(D, R) {
    return !!D && Math.abs(D.width - R.width) < 0.5 && Math.abs(D.height - R.height) < 0.5;
  }
  function k(D) {
    m(p.value, D) || (p.value = D, y.value++);
  }
  function E(D, R) {
    m(v.get(D), R) || (v.set(D, R), y.value++);
  }
  function w(D) {
    const R = o(D);
    if (!R) return null;
    const B = R.computedPosition || R.position, M = R.dimensions || { width: 180, height: 64 };
    return B ? { x: B.x + (M.width || 180) / 2, y: B.y + (M.height || 64) / 2 } : null;
  }
  function b(D) {
    const R = i();
    return n.value.flatMap((B) => {
      const M = o(B.id);
      if (!M) return [];
      const q = M.computedPosition || M.position, $ = M.dimensions || { width: 180, height: 64 };
      if (!q) return [];
      const I = D.left + R.x + q.x * R.zoom, x = D.top + R.y + q.y * R.zoom;
      return [{
        left: I,
        top: x,
        right: I + ($.width || 180) * R.zoom,
        bottom: x + ($.height || 64) * R.zoom
      }];
    });
  }
  function C(D, R, B) {
    const M = w(D), q = w(R);
    if (!M || !q) return null;
    const $ = r.value?.getBoundingClientRect(), I = i(), x = (M.x + q.x) / 2, A = (M.y + q.y) / 2, O = { left: ($?.left || 0) + I.x + x * I.zoom, top: ($?.top || 0) + I.y + A * I.zoom };
    return $ ? {
      ...gI(O, $, B.width, B.height, b($)),
      maxHeight: Math.max(80, $.height - 24)
    } : { ...O, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const S = j(() => {
    a.value, s.value, l.value, y.value;
    const D = c.value;
    return D ? C(D.sourceId, D.targetId, p.value || { width: 300, height: 1 }) : null;
  }), V = j(() => {
    a.value, s.value, l.value, y.value;
    const D = [];
    for (const R of u.values()) {
      if (!t.doc.edges[R.id]) continue;
      const B = v.get(R.id), M = C(R.sourceId, R.targetId, B || { width: 300, height: 1 });
      M && D.push({ id: R.id, entry: R, left: M.left, top: M.top, maxHeight: M.maxHeight, placed: !!B });
    }
    return D;
  }), T = j(() => d.value ? yI(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: p,
    autoOverlaySizes: v,
    pendingAnchor: S,
    autoMapAnchored: V,
    connectHintPosition: T,
    measurePending: k,
    measureAuto: E
  };
}
function bI(e) {
  return Array.isArray(e) ? e : [];
}
function nt(e) {
  if (e == null) return "";
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e;
    return nt(t.message ?? t.error ?? t.code);
  }
  return "";
}
async function kI(e, t) {
  try {
    const n = [];
    let r = 0;
    do {
      const o = e.includes("?") ? "&" : "?", a = (await Jn.get(`${e}${o}limit=100&offset=${r}`)).data;
      if (a && a.success === !1) return { rows: [], error: nt(a.error) || `${e} failed` };
      n.push(...bI(a?.[t]));
      const s = a?.next_offset;
      if (s != null && (typeof s != "number" || !Number.isSafeInteger(s) || s <= r)) return { rows: [], error: `${e} returns an invalid offset` };
      r = s ?? void 0;
    } while (r !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function _I(e) {
  return {
    id: nt(e.id),
    label: nt(e.label) || nt(e.id),
    category: e.category ? nt(e.category) : void 0,
    icon: e.icon ? nt(e.icon) : void 0,
    hue: e.hue ? nt(e.hue) : void 0,
    blurb: nt(e.blurb),
    waits: e.waits === !0,
    ports: Array.isArray(e.ports) ? e.ports.map((t) => ({
      id: nt(t.id),
      label: nt(t.label) || Ml(nt(t.id)) || "Output",
      condition: t.condition != null ? nt(t.condition) : void 0,
      direction: t.direction != null ? nt(t.direction) : void 0,
      schema: t.schema
    })) : void 0,
    input_schema: e.input_schema,
    config_schema: e.config_schema,
    config_wc: e.config_wc ? nt(e.config_wc) : void 0,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    source_kind: nt(e.source_kind) === "tool" ? "tool" : "block",
    tool: e.tool === !0 || nt(e.source_kind) === "tool",
    public: e.public === !0,
    execution: e.execution
  };
}
function $I(e) {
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
const EI = [
  { paletteId: "logic:branch", kind: "branch", category: "Logic", title: rt.branch.label, subtitle: "Choose a path from a condition", icon: rt.branch.icon },
  { paletteId: "logic:combine", kind: "combine", category: "Logic", title: rt.combine.label, subtitle: "Bring several paths back into one", icon: rt.combine.icon },
  { paletteId: "logic:for-each", kind: "for_each", category: "Logic", title: rt.for_each.label, subtitle: "Run the same steps once per array item", icon: rt.for_each.icon },
  { paletteId: "logic:cycle", kind: "cycle", category: "Logic", title: rt.cycle.label, subtitle: "Repeat while a condition holds", icon: rt.cycle.icon },
  {
    paletteId: "flow:published",
    kind: "flow",
    category: "Workflows",
    title: rt.flow.label,
    subtitle: "Compose an exact published Workflow",
    icon: rt.flow.icon
  }
], xI = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: rt.start.label, subtitle: "Declares the run input", icon: rt.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: rt.finish.label, subtitle: "Declares the successful output", icon: rt.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: rt.error.label, subtitle: "Declares the failed output", icon: rt.error.icon }
], CI = 12;
function SI(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), r = n.length >= 2 ? n[1] : n[0];
  return r ? Ml(r) : "Other";
}
function NI(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = SI(n.ref);
    t.has(r) || t.set(r, []), t.get(r).push(n);
  }
  return [...t.entries()].sort((n, r) => n[0].localeCompare(r[0])).map(([n, r]) => ({ module: n, items: [...r].sort((o, i) => o.title.localeCompare(i.title)) }));
}
const II = "Notes";
function MI(e, t, n) {
  const r = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), i = [...n];
  for (const a of n) o.set(a, []);
  for (const a of e)
    r && !`${a.title} ${a.subtitle} ${a.ref || ""} ${a.kind} ${a.category}`.toLowerCase().includes(r) || (o.has(a.category) || (o.set(a.category, []), i.push(a.category)), o.get(a.category).push(a));
  return i.filter((a) => a === II || (o.get(a)?.length ?? 0) > 0).map((a) => ({ cat: a, items: o.get(a) || [] }));
}
async function TI() {
  const e = await kI("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(_I).filter((r) => r.id && r.public === !0);
  return mg(t), { items: [
    ...xI,
    ...t.map($I),
    ...EI
  ], errors: e.error ? [e.error] : [] };
}
function AI(e) {
  const { workflowId: t, engine: n, catalog: r, catalogErrors: o, catalogLoading: i, load: a, loadPublishedState: s, rebuild: l } = e;
  async function c() {
    try {
      const d = await TI();
      r.value = d.items, o.value = d.errors;
    } catch (d) {
      r.value = [], o.value = [Ue(d, "Couldn’t load Workflow steps.")];
    } finally {
      i.value = !1;
    }
    await a(!0), s();
  }
  zd(c);
  let u = [];
  Ye(() => {
    try {
      u.push(
        Dr(`workflow.${t}`, (d) => {
          const h = d && typeof d == "object" ? d : {}, p = h.data && typeof h.data == "object" ? h.data : h;
          if (p.workflow_id && String(p.workflow_id) !== t) return;
          const v = Array.isArray(p.events) ? p.events : [];
          if (!v.length) return;
          const y = n.ingest(v);
          if (y.needsRefetch) {
            a();
            return;
          }
          y.changed && l();
        })
      );
    } catch {
    }
  }), it(() => {
    for (const d of u)
      try {
        d();
      } catch {
      }
    u = [];
  });
}
var Ut = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(Ut || {});
const Sp = function({ dimensions: e, size: t, color: n }) {
  return ze("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, Np = function({ radius: e, color: t }) {
  return ze("circle", { cx: e, cy: e, r: e, fill: t });
};
Ut.Lines + "", Ut.Dots + "";
const OI = {
  [Ut.Dots]: "#81818a",
  [Ut.Lines]: "#eee"
}, RI = ["id", "x", "y", "width", "height", "patternTransform"], DI = {
  key: 2,
  height: "100",
  width: "100"
}, PI = ["fill"], LI = ["x", "y", "fill"], VI = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Ip = /* @__PURE__ */ be({
  ...VI,
  props: {
    id: {},
    variant: { default: () => Ut.Dots },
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
    const { id: t, viewport: n } = Be(), r = j(() => {
      const a = n.value.zoom, [s, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [s * a || 1, l * a || 1], u = e.size * a, [d, h] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], p = [d * a || 1 + c[0] / 2, h * a || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: p,
        size: u
      };
    }), o = Re(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), i = Re(() => e.color || e.patternColor || OI[e.variant || Ut.Dots]);
    return (a, s) => (_(), N("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Ge({
        height: `${a.height > 100 ? 100 : a.height}%`,
        width: `${a.width > 100 ? 100 : a.width}%`
      })
    }, [
      qe(a.$slots, "pattern-container", { id: o.value }, () => [
        g("pattern", {
          id: o.value,
          x: f(n).x % r.value.scaledGap[0],
          y: f(n).y % r.value.scaledGap[1],
          width: r.value.scaledGap[0],
          height: r.value.scaledGap[1],
          patternTransform: `translate(-${r.value.offset[0]},-${r.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          qe(a.$slots, "pattern", {}, () => [
            a.variant === f(Ut).Lines ? (_(), le(f(Sp), {
              key: 0,
              size: a.lineWidth,
              color: i.value,
              dimensions: r.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : a.variant === f(Ut).Dots ? (_(), le(f(Np), {
              key: 1,
              color: i.value,
              radius: r.value.size / 2
            }, null, 8, ["color", "radius"])) : Z("", !0),
            a.bgColor ? (_(), N("svg", DI, [
              g("rect", {
                width: "100%",
                height: "100%",
                fill: a.bgColor
              }, null, 8, PI)
            ])) : Z("", !0)
          ])
        ], 8, RI)
      ]),
      g("rect", {
        x: a.x,
        y: a.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, LI),
      qe(a.$slots, "default", { id: o.value })
    ], 4));
  }
}), BI = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, zI = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, o] of t)
    n[r] = o;
  return n;
}, FI = {
  type: "button",
  class: "vue-flow__controls-button"
};
function HI(e, t, n, r, o, i) {
  return _(), N("button", FI, [
    qe(e.$slots, "default")
  ]);
}
const vr = /* @__PURE__ */ zI(BI, [["render", HI]]), UI = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, qI = /* @__PURE__ */ g("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), WI = [
  qI
];
function GI(e, t) {
  return _(), N("svg", UI, WI);
}
const YI = { render: GI }, jI = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, XI = /* @__PURE__ */ g("path", { d: "M0 0h32v4.2H0z" }, null, -1), KI = [
  XI
];
function ZI(e, t) {
  return _(), N("svg", jI, KI);
}
const JI = { render: ZI }, QI = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, eM = /* @__PURE__ */ g("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), tM = [
  eM
];
function nM(e, t) {
  return _(), N("svg", QI, tM);
}
const oM = { render: nM }, rM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, iM = /* @__PURE__ */ g("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), aM = [
  iM
];
function sM(e, t) {
  return _(), N("svg", rM, aM);
}
const lM = { render: sM }, uM = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, cM = /* @__PURE__ */ g("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), dM = [
  cM
];
function fM(e, t) {
  return _(), N("svg", uM, dM);
}
const hM = { render: fM }, pM = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, vM = /* @__PURE__ */ be({
  ...pM,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => Xf.BottomLeft }
  },
  emits: ["zoomIn", "zoomOut", "fitView", "interactionChange"],
  setup(e, { emit: t }) {
    const {
      nodesDraggable: n,
      nodesConnectable: r,
      elementsSelectable: o,
      setInteractive: i,
      zoomIn: a,
      zoomOut: s,
      fitView: l,
      viewport: c,
      minZoom: u,
      maxZoom: d
    } = Be(), h = Re(() => n.value || r.value || o.value), p = Re(() => c.value.zoom <= u.value), v = Re(() => c.value.zoom >= d.value);
    function y() {
      a(), t("zoomIn");
    }
    function m() {
      s(), t("zoomOut");
    }
    function k() {
      l(e.fitViewParams), t("fitView");
    }
    function E() {
      i(!h.value), t("interactionChange", !h.value);
    }
    return (w, b) => (_(), le(f(Eh), {
      class: "vue-flow__controls",
      position: w.position
    }, {
      default: ie(() => [
        qe(w.$slots, "top"),
        w.showZoom ? (_(), N(ue, { key: 0 }, [
          qe(w.$slots, "control-zoom-in", {}, () => [
            L(vr, {
              class: "vue-flow__controls-zoomin",
              disabled: v.value,
              onClick: y
            }, {
              default: ie(() => [
                qe(w.$slots, "icon-zoom-in", {}, () => [
                  (_(), le(rn(f(YI))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          qe(w.$slots, "control-zoom-out", {}, () => [
            L(vr, {
              class: "vue-flow__controls-zoomout",
              disabled: p.value,
              onClick: m
            }, {
              default: ie(() => [
                qe(w.$slots, "icon-zoom-out", {}, () => [
                  (_(), le(rn(f(JI))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : Z("", !0),
        w.showFitView ? qe(w.$slots, "control-fit-view", { key: 1 }, () => [
          L(vr, {
            class: "vue-flow__controls-fitview",
            onClick: k
          }, {
            default: ie(() => [
              qe(w.$slots, "icon-fit-view", {}, () => [
                (_(), le(rn(f(oM))))
              ])
            ]),
            _: 3
          })
        ]) : Z("", !0),
        w.showInteractive ? qe(w.$slots, "control-interactive", { key: 2 }, () => [
          w.showInteractive ? (_(), le(vr, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: E
          }, {
            default: ie(() => [
              h.value ? qe(w.$slots, "icon-unlock", { key: 0 }, () => [
                (_(), le(rn(f(hM))))
              ]) : Z("", !0),
              h.value ? Z("", !0) : qe(w.$slots, "icon-lock", { key: 1 }, () => [
                (_(), le(rn(f(lM))))
              ])
            ]),
            _: 3
          })) : Z("", !0)
        ]) : Z("", !0),
        qe(w.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var mM = { value: () => {
} };
function Pl() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new Tr(n);
}
function Tr(e) {
  this._ = e;
}
function gM(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
Tr.prototype = Pl.prototype = {
  constructor: Tr,
  on: function(e, t) {
    var n = this._, r = gM(e + "", n), o, i = -1, a = r.length;
    if (arguments.length < 2) {
      for (; ++i < a; ) if ((o = (e = r[i]).type) && (o = yM(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < a; )
      if (o = (e = r[i]).type) n[o] = dd(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = dd(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new Tr(e);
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
function yM(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function dd(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = mM, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Vs = "http://www.w3.org/1999/xhtml";
const fd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Vs,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Ai(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), fd.hasOwnProperty(t) ? { space: fd[t], local: e } : e;
}
function wM(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Vs && t.documentElement.namespaceURI === Vs ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function bM(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Mp(e) {
  var t = Ai(e);
  return (t.local ? bM : wM)(t);
}
function kM() {
}
function Ll(e) {
  return e == null ? kM : function() {
    return this.querySelector(e);
  };
}
function _M(e) {
  typeof e != "function" && (e = Ll(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new pt(r, this._parents);
}
function $M(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function EM() {
  return [];
}
function Tp(e) {
  return e == null ? EM : function() {
    return this.querySelectorAll(e);
  };
}
function xM(e) {
  return function() {
    return $M(e.apply(this, arguments));
  };
}
function CM(e) {
  typeof e == "function" ? e = xM(e) : e = Tp(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var a = t[i], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (r.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new pt(r, o);
}
function Ap(e) {
  return function() {
    return this.matches(e);
  };
}
function Op(e) {
  return function(t) {
    return t.matches(e);
  };
}
var SM = Array.prototype.find;
function NM(e) {
  return function() {
    return SM.call(this.children, e);
  };
}
function IM() {
  return this.firstElementChild;
}
function MM(e) {
  return this.select(e == null ? IM : NM(typeof e == "function" ? e : Op(e)));
}
var TM = Array.prototype.filter;
function AM() {
  return Array.from(this.children);
}
function OM(e) {
  return function() {
    return TM.call(this.children, e);
  };
}
function RM(e) {
  return this.selectAll(e == null ? AM : OM(typeof e == "function" ? e : Op(e)));
}
function DM(e) {
  typeof e != "function" && (e = Ap(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = [], l, c = 0; c < a; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && s.push(l);
  return new pt(r, this._parents);
}
function Rp(e) {
  return new Array(e.length);
}
function PM() {
  return new pt(this._enter || this._groups.map(Rp), this._parents);
}
function ui(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
ui.prototype = {
  constructor: ui,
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
function LM(e) {
  return function() {
    return e;
  };
}
function VM(e, t, n, r, o, i) {
  for (var a = 0, s, l = t.length, c = i.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = i[a], r[a] = s) : n[a] = new ui(e, i[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function BM(e, t, n, r, o, i, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = i.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, i[s], s, i) + "", (l = c.get(p)) ? (r[s] = l, l.__data__ = i[s], c.delete(p)) : n[s] = new ui(e, i[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function zM(e) {
  return e.__data__;
}
function FM(e, t) {
  if (!arguments.length) return Array.from(this, zM);
  var n = t ? BM : VM, r = this._parents, o = this._groups;
  typeof e != "function" && (e = LM(e));
  for (var i = o.length, a = new Array(i), s = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], d = o[c], h = d.length, p = HM(e.call(u, u && u.__data__, c, r)), v = p.length, y = s[c] = new Array(v), m = a[c] = new Array(v), k = l[c] = new Array(h);
    n(u, d, y, m, k, p, t);
    for (var E = 0, w = 0, b, C; E < v; ++E)
      if (b = y[E]) {
        for (E >= w && (w = E + 1); !(C = m[w]) && ++w < v; ) ;
        b._next = C || null;
      }
  }
  return a = new pt(a, r), a._enter = s, a._exit = l, a;
}
function HM(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function UM() {
  return new pt(this._exit || this._groups.map(Rp), this._parents);
}
function qM(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function WM(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, a = Math.min(o, i), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = r[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new pt(s, this._parents);
}
function GM() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], a; --o >= 0; )
      (a = r[o]) && (i && a.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(a, i), i = a);
  return this;
}
function YM(e) {
  e || (e = jM);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var a = n[i], s = a.length, l = o[i] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new pt(o, this._parents).order();
}
function jM(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function XM() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function KM() {
  return Array.from(this);
}
function ZM() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var a = r[o];
      if (a) return a;
    }
  return null;
}
function JM() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function QM() {
  return !this.node();
}
function eT(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, a = o.length, s; i < a; ++i)
      (s = o[i]) && e.call(s, s.__data__, i, o);
  return this;
}
function tT(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function nT(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function oT(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function rT(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function iT(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function aT(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function sT(e, t) {
  var n = Ai(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? nT : tT : typeof t == "function" ? n.local ? aT : iT : n.local ? rT : oT)(n, t));
}
function Dp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function lT(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function uT(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function cT(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function dT(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? lT : typeof t == "function" ? cT : uT)(e, t, n ?? "")) : Xn(this.node(), e);
}
function Xn(e, t) {
  return e.style.getPropertyValue(t) || Dp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function fT(e) {
  return function() {
    delete this[e];
  };
}
function hT(e, t) {
  return function() {
    this[e] = t;
  };
}
function pT(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function vT(e, t) {
  return arguments.length > 1 ? this.each((t == null ? fT : typeof t == "function" ? pT : hT)(e, t)) : this.node()[e];
}
function Pp(e) {
  return e.trim().split(/^|\s+/);
}
function Vl(e) {
  return e.classList || new Lp(e);
}
function Lp(e) {
  this._node = e, this._names = Pp(e.getAttribute("class") || "");
}
Lp.prototype = {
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
function Vp(e, t) {
  for (var n = Vl(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function Bp(e, t) {
  for (var n = Vl(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function mT(e) {
  return function() {
    Vp(this, e);
  };
}
function gT(e) {
  return function() {
    Bp(this, e);
  };
}
function yT(e, t) {
  return function() {
    (t.apply(this, arguments) ? Vp : Bp)(this, e);
  };
}
function wT(e, t) {
  var n = Pp(e + "");
  if (arguments.length < 2) {
    for (var r = Vl(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? yT : t ? mT : gT)(n, t));
}
function bT() {
  this.textContent = "";
}
function kT(e) {
  return function() {
    this.textContent = e;
  };
}
function _T(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function $T(e) {
  return arguments.length ? this.each(e == null ? bT : (typeof e == "function" ? _T : kT)(e)) : this.node().textContent;
}
function ET() {
  this.innerHTML = "";
}
function xT(e) {
  return function() {
    this.innerHTML = e;
  };
}
function CT(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function ST(e) {
  return arguments.length ? this.each(e == null ? ET : (typeof e == "function" ? CT : xT)(e)) : this.node().innerHTML;
}
function NT() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function IT() {
  return this.each(NT);
}
function MT() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function TT() {
  return this.each(MT);
}
function AT(e) {
  var t = typeof e == "function" ? e : Mp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function OT() {
  return null;
}
function RT(e, t) {
  var n = typeof e == "function" ? e : Mp(e), r = t == null ? OT : typeof t == "function" ? t : Ll(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function DT() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function PT() {
  return this.each(DT);
}
function LT() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function VT() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function BT(e) {
  return this.select(e ? VT : LT);
}
function zT(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function FT(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function HT(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function UT(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function qT(e, t, n) {
  return function() {
    var r = this.__on, o, i = FT(t);
    if (r) {
      for (var a = 0, s = r.length; a < s; ++a)
        if ((o = r[a]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = i, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, i, n), o = { type: e.type, name: e.name, value: t, listener: i, options: n }, r ? r.push(o) : this.__on = [o];
  };
}
function WT(e, t, n) {
  var r = HT(e + ""), o, i = r.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, c = s.length, u; l < c; ++l)
        for (o = 0, u = s[l]; o < i; ++o)
          if ((a = r[o]).type === u.type && a.name === u.name)
            return u.value;
    }
    return;
  }
  for (s = t ? qT : UT, o = 0; o < i; ++o) this.each(s(r[o], t, n));
  return this;
}
function zp(e, t, n) {
  var r = Dp(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function GT(e, t) {
  return function() {
    return zp(this, e, t);
  };
}
function YT(e, t) {
  return function() {
    return zp(this, e, t.apply(this, arguments));
  };
}
function jT(e, t) {
  return this.each((typeof t == "function" ? YT : GT)(e, t));
}
function* XT() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, a; o < i; ++o)
      (a = r[o]) && (yield a);
}
var Fp = [null];
function pt(e, t) {
  this._groups = e, this._parents = t;
}
function Go() {
  return new pt([[document.documentElement]], Fp);
}
function KT() {
  return this;
}
pt.prototype = Go.prototype = {
  constructor: pt,
  select: _M,
  selectAll: CM,
  selectChild: MM,
  selectChildren: RM,
  filter: DM,
  data: FM,
  enter: PM,
  exit: UM,
  join: qM,
  merge: WM,
  selection: KT,
  order: GM,
  sort: YM,
  call: XM,
  nodes: KM,
  node: ZM,
  size: JM,
  empty: QM,
  each: eT,
  attr: sT,
  style: dT,
  property: vT,
  classed: wT,
  text: $T,
  html: ST,
  raise: IT,
  lower: TT,
  append: AT,
  insert: RT,
  remove: PT,
  clone: BT,
  datum: zT,
  on: WT,
  dispatch: jT,
  [Symbol.iterator]: XT
};
function an(e) {
  return typeof e == "string" ? new pt([[document.querySelector(e)]], [document.documentElement]) : new pt([[e]], Fp);
}
function ZT(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function tn(e, t) {
  if (e = ZT(e), t === void 0 && (t = e.currentTarget), t) {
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
const Bs = { capture: !0, passive: !1 };
function zs(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function JT(e) {
  var t = e.document.documentElement, n = an(e).on("dragstart.drag", zs, Bs);
  "onselectstart" in t ? n.on("selectstart.drag", zs, Bs) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function QT(e, t) {
  var n = e.document.documentElement, r = an(e).on("dragstart.drag", null);
  t && (r.on("click.drag", zs, Bs), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Bl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Hp(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function Yo() {
}
var Po = 0.7, ci = 1 / Po, Fn = "\\s*([+-]?\\d+)\\s*", Lo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Dt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", eA = /^#([0-9a-f]{3,8})$/, tA = new RegExp(`^rgb\\(${Fn},${Fn},${Fn}\\)$`), nA = new RegExp(`^rgb\\(${Dt},${Dt},${Dt}\\)$`), oA = new RegExp(`^rgba\\(${Fn},${Fn},${Fn},${Lo}\\)$`), rA = new RegExp(`^rgba\\(${Dt},${Dt},${Dt},${Lo}\\)$`), iA = new RegExp(`^hsl\\(${Lo},${Dt},${Dt}\\)$`), aA = new RegExp(`^hsla\\(${Lo},${Dt},${Dt},${Lo}\\)$`), hd = {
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
Bl(Yo, Vo, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: pd,
  // Deprecated! Use color.formatHex.
  formatHex: pd,
  formatHex8: sA,
  formatHsl: lA,
  formatRgb: vd,
  toString: vd
});
function pd() {
  return this.rgb().formatHex();
}
function sA() {
  return this.rgb().formatHex8();
}
function lA() {
  return Up(this).formatHsl();
}
function vd() {
  return this.rgb().formatRgb();
}
function Vo(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = eA.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? md(t) : n === 3 ? new dt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? mr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? mr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = tA.exec(e)) ? new dt(t[1], t[2], t[3], 1) : (t = nA.exec(e)) ? new dt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = oA.exec(e)) ? mr(t[1], t[2], t[3], t[4]) : (t = rA.exec(e)) ? mr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = iA.exec(e)) ? wd(t[1], t[2] / 100, t[3] / 100, 1) : (t = aA.exec(e)) ? wd(t[1], t[2] / 100, t[3] / 100, t[4]) : hd.hasOwnProperty(e) ? md(hd[e]) : e === "transparent" ? new dt(NaN, NaN, NaN, 0) : null;
}
function md(e) {
  return new dt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function mr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new dt(e, t, n, r);
}
function uA(e) {
  return e instanceof Yo || (e = Vo(e)), e ? (e = e.rgb(), new dt(e.r, e.g, e.b, e.opacity)) : new dt();
}
function Fs(e, t, n, r) {
  return arguments.length === 1 ? uA(e) : new dt(e, t, n, r ?? 1);
}
function dt(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Bl(dt, Fs, Hp(Yo, {
  brighter(e) {
    return e = e == null ? ci : Math.pow(ci, e), new dt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Po : Math.pow(Po, e), new dt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new dt(bn(this.r), bn(this.g), bn(this.b), di(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: gd,
  // Deprecated! Use color.formatHex.
  formatHex: gd,
  formatHex8: cA,
  formatRgb: yd,
  toString: yd
}));
function gd() {
  return `#${gn(this.r)}${gn(this.g)}${gn(this.b)}`;
}
function cA() {
  return `#${gn(this.r)}${gn(this.g)}${gn(this.b)}${gn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function yd() {
  const e = di(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${bn(this.r)}, ${bn(this.g)}, ${bn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function di(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function bn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function gn(e) {
  return e = bn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function wd(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new kt(e, t, n, r);
}
function Up(e) {
  if (e instanceof kt) return new kt(e.h, e.s, e.l, e.opacity);
  if (e instanceof Yo || (e = Vo(e)), !e) return new kt();
  if (e instanceof kt) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), a = NaN, s = i - o, l = (i + o) / 2;
  return s ? (t === i ? a = (n - r) / s + (n < r) * 6 : n === i ? a = (r - t) / s + 2 : a = (t - n) / s + 4, s /= l < 0.5 ? i + o : 2 - i - o, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new kt(a, s, l, e.opacity);
}
function dA(e, t, n, r) {
  return arguments.length === 1 ? Up(e) : new kt(e, t, n, r ?? 1);
}
function kt(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Bl(kt, dA, Hp(Yo, {
  brighter(e) {
    return e = e == null ? ci : Math.pow(ci, e), new kt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Po : Math.pow(Po, e), new kt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new dt(
      rs(e >= 240 ? e - 240 : e + 120, o, r),
      rs(e, o, r),
      rs(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new kt(bd(this.h), gr(this.s), gr(this.l), di(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = di(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${bd(this.h)}, ${gr(this.s) * 100}%, ${gr(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function bd(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function gr(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function rs(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const qp = (e) => () => e;
function fA(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function hA(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function pA(e) {
  return (e = +e) == 1 ? Wp : function(t, n) {
    return n - t ? hA(t, n, e) : qp(isNaN(t) ? n : t);
  };
}
function Wp(e, t) {
  var n = t - e;
  return n ? fA(e, n) : qp(isNaN(e) ? t : e);
}
const kd = (function e(t) {
  var n = pA(t);
  function r(o, i) {
    var a = n((o = Fs(o)).r, (i = Fs(i)).r), s = n(o.g, i.g), l = n(o.b, i.b), c = Wp(o.opacity, i.opacity);
    return function(u) {
      return o.r = a(u), o.g = s(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function on(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var Hs = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, is = new RegExp(Hs.source, "g");
function vA(e) {
  return function() {
    return e;
  };
}
function mA(e) {
  return function(t) {
    return e(t) + "";
  };
}
function gA(e, t) {
  var n = Hs.lastIndex = is.lastIndex = 0, r, o, i, a = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (r = Hs.exec(e)) && (o = is.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), s[a] ? s[a] += i : s[++a] = i), (r = r[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l.push({ i: a, x: on(r, o) })), n = is.lastIndex;
  return n < t.length && (i = t.slice(n), s[a] ? s[a] += i : s[++a] = i), s.length < 2 ? l[0] ? mA(l[0].x) : vA(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) s[(d = l[u]).i] = d.x(c);
    return s.join("");
  });
}
var _d = 180 / Math.PI, Us = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Gp(e, t, n, r, o, i) {
  var a, s, l;
  return (a = Math.sqrt(e * e + t * t)) && (e /= a, t /= a), (l = e * n + t * r) && (n -= e * l, r -= t * l), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, l /= s), e * r < t * n && (e = -e, t = -t, l = -l, a = -a), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * _d,
    skewX: Math.atan(l) * _d,
    scaleX: a,
    scaleY: s
  };
}
var yr;
function yA(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Us : Gp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function wA(e) {
  return e == null || (yr || (yr = document.createElementNS("http://www.w3.org/2000/svg", "g")), yr.setAttribute("transform", e), !(e = yr.transform.baseVal.consolidate())) ? Us : (e = e.matrix, Gp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Yp(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push("translate(", null, t, null, n);
      v.push({ i: y - 4, x: on(c, d) }, { i: y - 2, x: on(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function a(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, r) - 2, x: on(c, u) })) : u && d.push(o(d) + "rotate(" + u + r);
  }
  function s(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, r) - 2, x: on(c, u) }) : u && d.push(o(d) + "skewX(" + u + r);
  }
  function l(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push(o(p) + "scale(", null, ",", null, ")");
      v.push({ i: y - 4, x: on(c, d) }, { i: y - 2, x: on(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, d, h), a(c.rotate, u.rotate, d, h), s(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var v = -1, y = h.length, m; ++v < y; ) d[(m = h[v]).i] = m.x(p);
      return d.join("");
    };
  };
}
var bA = Yp(yA, "px, ", "px)", "deg)"), kA = Yp(wA, ", ", ")", ")"), _A = 1e-12;
function $d(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function $A(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function EA(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const xA = (function e(t, n, r) {
  function o(i, a) {
    var s = i[0], l = i[1], c = i[2], u = a[0], d = a[1], h = a[2], p = u - s, v = d - l, y = p * p + v * v, m, k;
    if (y < _A)
      k = Math.log(h / c) / t, m = function(V) {
        return [
          s + V * p,
          l + V * v,
          c * Math.exp(t * V * k)
        ];
      };
    else {
      var E = Math.sqrt(y), w = (h * h - c * c + r * y) / (2 * c * n * E), b = (h * h - c * c - r * y) / (2 * h * n * E), C = Math.log(Math.sqrt(w * w + 1) - w), S = Math.log(Math.sqrt(b * b + 1) - b);
      k = (S - C) / t, m = function(V) {
        var T = V * k, D = $d(C), R = c / (n * E) * (D * EA(t * T + C) - $A(C));
        return [
          s + R * p,
          l + R * v,
          c * D / $d(t * T + C)
        ];
      };
    }
    return m.duration = k * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(i) {
    var a = Math.max(1e-3, +i), s = a * a, l = s * s;
    return e(a, s, l);
  }, o;
})(Math.SQRT2, 2, 4);
var Kn = 0, vo = 0, lo = 0, jp = 1e3, fi, mo, hi = 0, Cn = 0, Oi = 0, Bo = typeof performance == "object" && performance.now ? performance : Date, Xp = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function zl() {
  return Cn || (Xp(CA), Cn = Bo.now() + Oi);
}
function CA() {
  Cn = 0;
}
function pi() {
  this._call = this._time = this._next = null;
}
pi.prototype = Kp.prototype = {
  constructor: pi,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? zl() : +n) + (t == null ? 0 : +t), !this._next && mo !== this && (mo ? mo._next = this : fi = this, mo = this), this._call = e, this._time = n, qs();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, qs());
  }
};
function Kp(e, t, n) {
  var r = new pi();
  return r.restart(e, t, n), r;
}
function SA() {
  zl(), ++Kn;
  for (var e = fi, t; e; )
    (t = Cn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Kn;
}
function Ed() {
  Cn = (hi = Bo.now()) + Oi, Kn = vo = 0;
  try {
    SA();
  } finally {
    Kn = 0, IA(), Cn = 0;
  }
}
function NA() {
  var e = Bo.now(), t = e - hi;
  t > jp && (Oi -= t, hi = e);
}
function IA() {
  for (var e, t = fi, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : fi = n);
  mo = e, qs(r);
}
function qs(e) {
  if (!Kn) {
    vo && (vo = clearTimeout(vo));
    var t = e - Cn;
    t > 24 ? (e < 1 / 0 && (vo = setTimeout(Ed, e - Bo.now() - Oi)), lo && (lo = clearInterval(lo))) : (lo || (hi = Bo.now(), lo = setInterval(NA, jp)), Kn = 1, Xp(Ed));
  }
}
function xd(e, t, n) {
  var r = new pi();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var MA = Pl("start", "end", "cancel", "interrupt"), TA = [], Zp = 0, Cd = 1, Ws = 2, Ar = 3, Sd = 4, Gs = 5, Or = 6;
function Ri(e, t, n, r, o, i) {
  var a = e.__transition;
  if (!a) e.__transition = {};
  else if (n in a) return;
  AA(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: MA,
    tween: TA,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Zp
  });
}
function Fl(e, t) {
  var n = Ct(e, t);
  if (n.state > Zp) throw new Error("too late; already scheduled");
  return n;
}
function Lt(e, t) {
  var n = Ct(e, t);
  if (n.state > Ar) throw new Error("too late; already running");
  return n;
}
function Ct(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function AA(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = Kp(i, 0, n.time);
  function i(c) {
    n.state = Cd, n.timer.restart(a, n.delay, n.time), n.delay <= c && a(c - n.delay);
  }
  function a(c) {
    var u, d, h, p;
    if (n.state !== Cd) return l();
    for (u in r)
      if (p = r[u], p.name === n.name) {
        if (p.state === Ar) return xd(a);
        p.state === Sd ? (p.state = Or, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete r[u]) : +u < t && (p.state = Or, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete r[u]);
      }
    if (xd(function() {
      n.state === Ar && (n.state = Sd, n.timer.restart(s, n.delay, n.time), s(c));
    }), n.state = Ws, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ws) {
      for (n.state = Ar, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function s(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Gs, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === Gs && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = Or, n.timer.stop(), delete r[t];
    for (var c in r) return;
    delete e.__transition;
  }
}
function Rr(e, t) {
  var n = e.__transition, r, o, i = !0, a;
  if (n) {
    t = t == null ? null : t + "";
    for (a in n) {
      if ((r = n[a]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > Ws && r.state < Gs, r.state = Or, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[a];
    }
    i && delete e.__transition;
  }
}
function OA(e) {
  return this.each(function() {
    Rr(this, e);
  });
}
function RA(e, t) {
  var n, r;
  return function() {
    var o = Lt(this, e), i = o.tween;
    if (i !== n) {
      r = n = i;
      for (var a = 0, s = r.length; a < s; ++a)
        if (r[a].name === t) {
          r = r.slice(), r.splice(a, 1);
          break;
        }
    }
    o.tween = r;
  };
}
function DA(e, t, n) {
  var r, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var i = Lt(this, e), a = i.tween;
    if (a !== r) {
      o = (r = a).slice();
      for (var s = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = s;
          break;
        }
      l === c && o.push(s);
    }
    i.tween = o;
  };
}
function PA(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = Ct(this.node(), n).tween, o = 0, i = r.length, a; o < i; ++o)
      if ((a = r[o]).name === e)
        return a.value;
    return null;
  }
  return this.each((t == null ? RA : DA)(n, e, t));
}
function Hl(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = Lt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Ct(o, r).value[t];
  };
}
function Jp(e, t) {
  var n;
  return (typeof t == "number" ? on : t instanceof Vo ? kd : (n = Vo(t)) ? (t = n, kd) : gA)(e, t);
}
function LA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function VA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function BA(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var a = this.getAttribute(e);
    return a === o ? null : a === r ? i : i = t(r = a, n);
  };
}
function zA(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var a = this.getAttributeNS(e.space, e.local);
    return a === o ? null : a === r ? i : i = t(r = a, n);
  };
}
function FA(e, t, n) {
  var r, o, i;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttribute(e) : (a = this.getAttribute(e), l = s + "", a === l ? null : a === r && l === o ? i : (o = l, i = t(r = a, s)));
  };
}
function HA(e, t, n) {
  var r, o, i;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttributeNS(e.space, e.local) : (a = this.getAttributeNS(e.space, e.local), l = s + "", a === l ? null : a === r && l === o ? i : (o = l, i = t(r = a, s)));
  };
}
function UA(e, t) {
  var n = Ai(e), r = n === "transform" ? kA : Jp;
  return this.attrTween(e, typeof t == "function" ? (n.local ? HA : FA)(n, r, Hl(this, "attr." + e, t)) : t == null ? (n.local ? VA : LA)(n) : (n.local ? zA : BA)(n, r, t));
}
function qA(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function WA(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function GA(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && WA(e, i)), n;
  }
  return o._value = t, o;
}
function YA(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && qA(e, i)), n;
  }
  return o._value = t, o;
}
function jA(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var r = Ai(e);
  return this.tween(n, (r.local ? GA : YA)(r, t));
}
function XA(e, t) {
  return function() {
    Fl(this, e).delay = +t.apply(this, arguments);
  };
}
function KA(e, t) {
  return t = +t, function() {
    Fl(this, e).delay = t;
  };
}
function ZA(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? XA : KA)(t, e)) : Ct(this.node(), t).delay;
}
function JA(e, t) {
  return function() {
    Lt(this, e).duration = +t.apply(this, arguments);
  };
}
function QA(e, t) {
  return t = +t, function() {
    Lt(this, e).duration = t;
  };
}
function eO(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? JA : QA)(t, e)) : Ct(this.node(), t).duration;
}
function tO(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Lt(this, e).ease = t;
  };
}
function nO(e) {
  var t = this._id;
  return arguments.length ? this.each(tO(t, e)) : Ct(this.node(), t).ease;
}
function oO(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Lt(this, e).ease = n;
  };
}
function rO(e) {
  if (typeof e != "function") throw new Error();
  return this.each(oO(this._id, e));
}
function iO(e) {
  typeof e != "function" && (e = Ap(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], a = i.length, s = r[o] = [], l, c = 0; c < a; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && s.push(l);
  return new Xt(r, this._parents, this._name, this._id);
}
function aO(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), a = new Array(r), s = 0; s < i; ++s)
    for (var l = t[s], c = n[s], u = l.length, d = a[s] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; s < r; ++s)
    a[s] = t[s];
  return new Xt(a, this._parents, this._name, this._id);
}
function sO(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function lO(e, t, n) {
  var r, o, i = sO(t) ? Fl : Lt;
  return function() {
    var a = i(this, e), s = a.on;
    s !== r && (o = (r = s).copy()).on(t, n), a.on = o;
  };
}
function uO(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Ct(this.node(), n).on.on(e) : this.each(lO(n, e, t));
}
function cO(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function dO() {
  return this.on("end.remove", cO(this._id));
}
function fO(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ll(e));
  for (var r = this._groups, o = r.length, i = new Array(o), a = 0; a < o; ++a)
    for (var s = r[a], l = s.length, c = i[a] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = s[h]) && (d = e.call(u, u.__data__, h, s)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, Ri(c[h], t, n, h, c, Ct(u, n)));
  return new Xt(i, this._parents, t, n);
}
function hO(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Tp(e));
  for (var r = this._groups, o = r.length, i = [], a = [], s = 0; s < o; ++s)
    for (var l = r[s], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, v = Ct(u, n), y = 0, m = h.length; y < m; ++y)
          (p = h[y]) && Ri(p, t, n, y, h, v);
        i.push(h), a.push(u);
      }
  return new Xt(i, a, t, n);
}
var pO = Go.prototype.constructor;
function vO() {
  return new pO(this._groups, this._parents);
}
function mO(e, t) {
  var n, r, o;
  return function() {
    var i = Xn(this, e), a = (this.style.removeProperty(e), Xn(this, e));
    return i === a ? null : i === n && a === r ? o : o = t(n = i, r = a);
  };
}
function Qp(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function gO(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var a = Xn(this, e);
    return a === o ? null : a === r ? i : i = t(r = a, n);
  };
}
function yO(e, t, n) {
  var r, o, i;
  return function() {
    var a = Xn(this, e), s = n(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(e), Xn(this, e))), a === l ? null : a === r && l === o ? i : (o = l, i = t(r = a, s));
  };
}
function wO(e, t) {
  var n, r, o, i = "style." + t, a = "end." + i, s;
  return function() {
    var l = Lt(this, e), c = l.on, u = l.value[i] == null ? s || (s = Qp(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(a, o = u), l.on = r;
  };
}
function bO(e, t, n) {
  var r = (e += "") == "transform" ? bA : Jp;
  return t == null ? this.styleTween(e, mO(e, r)).on("end.style." + e, Qp(e)) : typeof t == "function" ? this.styleTween(e, yO(e, r, Hl(this, "style." + e, t))).each(wO(this._id, e)) : this.styleTween(e, gO(e, r, t), n).on("end.style." + e, null);
}
function kO(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function _O(e, t, n) {
  var r, o;
  function i() {
    var a = t.apply(this, arguments);
    return a !== o && (r = (o = a) && kO(e, a, n)), r;
  }
  return i._value = t, i;
}
function $O(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, _O(e, t, n ?? ""));
}
function EO(e) {
  return function() {
    this.textContent = e;
  };
}
function xO(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function CO(e) {
  return this.tween("text", typeof e == "function" ? xO(Hl(this, "text", e)) : EO(e == null ? "" : e + ""));
}
function SO(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function NO(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && SO(o)), t;
  }
  return r._value = e, r;
}
function IO(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, NO(e));
}
function MO() {
  for (var e = this._name, t = this._id, n = ev(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var a = r[i], s = a.length, l, c = 0; c < s; ++c)
      if (l = a[c]) {
        var u = Ct(l, t);
        Ri(l, e, n, c, a, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Xt(r, this._parents, e, n);
}
function TO() {
  var e, t, n = this, r = n._id, o = n.size();
  return new Promise(function(i, a) {
    var s = { value: a }, l = { value: function() {
      --o === 0 && i();
    } };
    n.each(function() {
      var c = Lt(this, r), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(l)), c.on = t;
    }), o === 0 && i();
  });
}
var AO = 0;
function Xt(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function ev() {
  return ++AO;
}
var zt = Go.prototype;
Xt.prototype = {
  constructor: Xt,
  select: fO,
  selectAll: hO,
  selectChild: zt.selectChild,
  selectChildren: zt.selectChildren,
  filter: iO,
  merge: aO,
  selection: vO,
  transition: MO,
  call: zt.call,
  nodes: zt.nodes,
  node: zt.node,
  size: zt.size,
  empty: zt.empty,
  each: zt.each,
  on: uO,
  attr: UA,
  attrTween: jA,
  style: bO,
  styleTween: $O,
  text: CO,
  textTween: IO,
  remove: dO,
  tween: PA,
  delay: ZA,
  duration: eO,
  ease: nO,
  easeVarying: rO,
  end: TO,
  [Symbol.iterator]: zt[Symbol.iterator]
};
function OO(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var RO = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: OO
};
function DO(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function PO(e) {
  var t, n;
  e instanceof Xt ? (t = e._id, e = e._name) : (t = ev(), (n = RO).time = zl(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var a = r[i], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && Ri(l, e, t, c, a, n || DO(l, t));
  return new Xt(r, this._parents, e, t);
}
Go.prototype.interrupt = OA;
Go.prototype.transition = PO;
const wr = (e) => () => e;
function LO(e, {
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
function qt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
qt.prototype = {
  constructor: qt,
  scale: function(e) {
    return e === 1 ? this : new qt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new qt(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Ul = new qt(1, 0, 0);
qt.prototype;
function as(e) {
  e.stopImmediatePropagation();
}
function uo(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function VO(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function BO() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Nd() {
  return this.__zoom || Ul;
}
function zO(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function FO() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function HO(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], a = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    a > i ? (i + a) / 2 : Math.min(0, i) || Math.max(0, a)
  );
}
function UO() {
  var e = VO, t = BO, n = HO, r = zO, o = FO, i = [0, 1 / 0], a = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], s = 250, l = xA, c = Pl("start", "zoom", "end"), u, d, h, p = 500, v = 150, y = 0, m = 10;
  function k($) {
    $.property("__zoom", Nd).on("wheel.zoom", T, { passive: !1 }).on("mousedown.zoom", D).on("dblclick.zoom", R).filter(o).on("touchstart.zoom", B).on("touchmove.zoom", M).on("touchend.zoom touchcancel.zoom", q).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  k.transform = function($, I, x, A) {
    var O = $.selection ? $.selection() : $;
    O.property("__zoom", Nd), $ !== O ? C($, I, x, A) : O.interrupt().each(function() {
      S(this, arguments).event(A).start().zoom(null, typeof I == "function" ? I.apply(this, arguments) : I).end();
    });
  }, k.scaleBy = function($, I, x, A) {
    k.scaleTo($, function() {
      var O = this.__zoom.k, P = typeof I == "function" ? I.apply(this, arguments) : I;
      return O * P;
    }, x, A);
  }, k.scaleTo = function($, I, x, A) {
    k.transform($, function() {
      var O = t.apply(this, arguments), P = this.__zoom, G = x == null ? b(O) : typeof x == "function" ? x.apply(this, arguments) : x, re = P.invert(G), ce = typeof I == "function" ? I.apply(this, arguments) : I;
      return n(w(E(P, ce), G, re), O, a);
    }, x, A);
  }, k.translateBy = function($, I, x, A) {
    k.transform($, function() {
      return n(this.__zoom.translate(
        typeof I == "function" ? I.apply(this, arguments) : I,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), a);
    }, null, A);
  }, k.translateTo = function($, I, x, A, O) {
    k.transform($, function() {
      var P = t.apply(this, arguments), G = this.__zoom, re = A == null ? b(P) : typeof A == "function" ? A.apply(this, arguments) : A;
      return n(Ul.translate(re[0], re[1]).scale(G.k).translate(
        typeof I == "function" ? -I.apply(this, arguments) : -I,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), P, a);
    }, A, O);
  };
  function E($, I) {
    return I = Math.max(i[0], Math.min(i[1], I)), I === $.k ? $ : new qt(I, $.x, $.y);
  }
  function w($, I, x) {
    var A = I[0] - x[0] * $.k, O = I[1] - x[1] * $.k;
    return A === $.x && O === $.y ? $ : new qt($.k, A, O);
  }
  function b($) {
    return [(+$[0][0] + +$[1][0]) / 2, (+$[0][1] + +$[1][1]) / 2];
  }
  function C($, I, x, A) {
    $.on("start.zoom", function() {
      S(this, arguments).event(A).start();
    }).on("interrupt.zoom end.zoom", function() {
      S(this, arguments).event(A).end();
    }).tween("zoom", function() {
      var O = this, P = arguments, G = S(O, P).event(A), re = t.apply(O, P), ce = x == null ? b(re) : typeof x == "function" ? x.apply(O, P) : x, J = Math.max(re[1][0] - re[0][0], re[1][1] - re[0][1]), ne = O.__zoom, ee = typeof I == "function" ? I.apply(O, P) : I, Y = l(ne.invert(ce).concat(J / ne.k), ee.invert(ce).concat(J / ee.k));
      return function(W) {
        if (W === 1) W = ee;
        else {
          var U = Y(W), se = J / U[2];
          W = new qt(se, ce[0] - U[0] * se, ce[1] - U[1] * se);
        }
        G.zoom(null, W);
      };
    });
  }
  function S($, I, x) {
    return !x && $.__zooming || new V($, I);
  }
  function V($, I) {
    this.that = $, this.args = I, this.active = 0, this.sourceEvent = null, this.extent = t.apply($, I), this.taps = 0;
  }
  V.prototype = {
    event: function($) {
      return $ && (this.sourceEvent = $), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function($, I) {
      return this.mouse && $ !== "mouse" && (this.mouse[1] = I.invert(this.mouse[0])), this.touch0 && $ !== "touch" && (this.touch0[1] = I.invert(this.touch0[0])), this.touch1 && $ !== "touch" && (this.touch1[1] = I.invert(this.touch1[0])), this.that.__zoom = I, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function($) {
      var I = an(this.that).datum();
      c.call(
        $,
        this.that,
        new LO($, {
          sourceEvent: this.sourceEvent,
          target: k,
          transform: this.that.__zoom,
          dispatch: c
        }),
        I
      );
    }
  };
  function T($, ...I) {
    if (!e.apply(this, arguments)) return;
    var x = S(this, I).event($), A = this.__zoom, O = Math.max(i[0], Math.min(i[1], A.k * Math.pow(2, r.apply(this, arguments)))), P = tn($);
    if (x.wheel)
      (x.mouse[0][0] !== P[0] || x.mouse[0][1] !== P[1]) && (x.mouse[1] = A.invert(x.mouse[0] = P)), clearTimeout(x.wheel);
    else {
      if (A.k === O) return;
      x.mouse = [P, A.invert(P)], Rr(this), x.start();
    }
    uo($), x.wheel = setTimeout(G, v), x.zoom("mouse", n(w(E(A, O), x.mouse[0], x.mouse[1]), x.extent, a));
    function G() {
      x.wheel = null, x.end();
    }
  }
  function D($, ...I) {
    if (h || !e.apply(this, arguments)) return;
    var x = $.currentTarget, A = S(this, I, !0).event($), O = an($.view).on("mousemove.zoom", ce, !0).on("mouseup.zoom", J, !0), P = tn($, x), G = $.clientX, re = $.clientY;
    JT($.view), as($), A.mouse = [P, this.__zoom.invert(P)], Rr(this), A.start();
    function ce(ne) {
      if (uo(ne), !A.moved) {
        var ee = ne.clientX - G, Y = ne.clientY - re;
        A.moved = ee * ee + Y * Y > y;
      }
      A.event(ne).zoom("mouse", n(w(A.that.__zoom, A.mouse[0] = tn(ne, x), A.mouse[1]), A.extent, a));
    }
    function J(ne) {
      O.on("mousemove.zoom mouseup.zoom", null), QT(ne.view, A.moved), uo(ne), A.event(ne).end();
    }
  }
  function R($, ...I) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, A = tn($.changedTouches ? $.changedTouches[0] : $, this), O = x.invert(A), P = x.k * ($.shiftKey ? 0.5 : 2), G = n(w(E(x, P), A, O), t.apply(this, I), a);
      uo($), s > 0 ? an(this).transition().duration(s).call(C, G, A, $) : an(this).call(k.transform, G, A, $);
    }
  }
  function B($, ...I) {
    if (e.apply(this, arguments)) {
      var x = $.touches, A = x.length, O = S(this, I, $.changedTouches.length === A).event($), P, G, re, ce;
      for (as($), G = 0; G < A; ++G)
        re = x[G], ce = tn(re, this), ce = [ce, this.__zoom.invert(ce), re.identifier], O.touch0 ? !O.touch1 && O.touch0[2] !== ce[2] && (O.touch1 = ce, O.taps = 0) : (O.touch0 = ce, P = !0, O.taps = 1 + !!u);
      u && (u = clearTimeout(u)), P && (O.taps < 2 && (d = ce[0], u = setTimeout(function() {
        u = null;
      }, p)), Rr(this), O.start());
    }
  }
  function M($, ...I) {
    if (this.__zooming) {
      var x = S(this, I).event($), A = $.changedTouches, O = A.length, P, G, re, ce;
      for (uo($), P = 0; P < O; ++P)
        G = A[P], re = tn(G, this), x.touch0 && x.touch0[2] === G.identifier ? x.touch0[0] = re : x.touch1 && x.touch1[2] === G.identifier && (x.touch1[0] = re);
      if (G = x.that.__zoom, x.touch1) {
        var J = x.touch0[0], ne = x.touch0[1], ee = x.touch1[0], Y = x.touch1[1], W = (W = ee[0] - J[0]) * W + (W = ee[1] - J[1]) * W, U = (U = Y[0] - ne[0]) * U + (U = Y[1] - ne[1]) * U;
        G = E(G, Math.sqrt(W / U)), re = [(J[0] + ee[0]) / 2, (J[1] + ee[1]) / 2], ce = [(ne[0] + Y[0]) / 2, (ne[1] + Y[1]) / 2];
      } else if (x.touch0) re = x.touch0[0], ce = x.touch0[1];
      else return;
      x.zoom("touch", n(w(G, re, ce), x.extent, a));
    }
  }
  function q($, ...I) {
    if (this.__zooming) {
      var x = S(this, I).event($), A = $.changedTouches, O = A.length, P, G;
      for (as($), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), P = 0; P < O; ++P)
        G = A[P], x.touch0 && x.touch0[2] === G.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === G.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0) x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (G = tn(G, this), Math.hypot(d[0] - G[0], d[1] - G[1]) < m)) {
        var re = an(this).on("dblclick.zoom");
        re && re.apply(this, arguments);
      }
    }
  }
  return k.wheelDelta = function($) {
    return arguments.length ? (r = typeof $ == "function" ? $ : wr(+$), k) : r;
  }, k.filter = function($) {
    return arguments.length ? (e = typeof $ == "function" ? $ : wr(!!$), k) : e;
  }, k.touchable = function($) {
    return arguments.length ? (o = typeof $ == "function" ? $ : wr(!!$), k) : o;
  }, k.extent = function($) {
    return arguments.length ? (t = typeof $ == "function" ? $ : wr([[+$[0][0], +$[0][1]], [+$[1][0], +$[1][1]]]), k) : t;
  }, k.scaleExtent = function($) {
    return arguments.length ? (i[0] = +$[0], i[1] = +$[1], k) : [i[0], i[1]];
  }, k.translateExtent = function($) {
    return arguments.length ? (a[0][0] = +$[0][0], a[1][0] = +$[1][0], a[0][1] = +$[0][1], a[1][1] = +$[1][1], k) : [[a[0][0], a[0][1]], [a[1][0], a[1][1]]];
  }, k.constrain = function($) {
    return arguments.length ? (n = $, k) : n;
  }, k.duration = function($) {
    return arguments.length ? (s = +$, k) : s;
  }, k.interpolate = function($) {
    return arguments.length ? (l = $, k) : l;
  }, k.on = function() {
    var $ = c.on.apply(c, arguments);
    return $ === c ? k : $;
  }, k.clickDistance = function($) {
    return arguments.length ? (y = ($ = +$) * $, k) : Math.sqrt(y);
  }, k.tapDistance = function($) {
    return arguments.length ? (m = +$, k) : m;
  }, k;
}
const tv = Symbol("MiniMapSlots"), qO = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], WO = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, GO = /* @__PURE__ */ be({
  ...WO,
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
    const n = e, r = Kt(tv), o = js(), i = Re(() => o.style ?? {});
    function a(d) {
      t("click", d);
    }
    function s(d) {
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
    return (d, h) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (_(), N(ue, { key: 0 }, [
      f(r)[`node-${n.type}`] ? (_(), le(rn(f(r)[`node-${n.type}`]), tg(ko({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (_(), N("rect", ko({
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
        onClick: a,
        onDblclick: s,
        onMouseenter: l,
        onMousemove: c,
        onMouseleave: u
      }), null, 16, qO))
    ], 64)) : Z("", !0);
  }
}), YO = ["width", "height", "viewBox", "aria-labelledby"], jO = ["id"], XO = ["d", "fill", "stroke", "stroke-width"], KO = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, ZO = /* @__PURE__ */ be({
  ...KO,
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
    const n = Ud(), r = js(), o = 200, i = 150, { id: a, edges: s, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: h, d3Zoom: p, getNodesInitialized: v } = Be(), y = K();
    sn(tv, n);
    const m = Re(() => {
      var O;
      return e.width ?? ((O = r.style) == null ? void 0 : O.width) ?? o;
    }), k = Re(() => {
      var O;
      return e.height ?? ((O = r.style) == null ? void 0 : O.height) ?? i;
    }), E = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", w = j(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), b = j(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), C = j(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), S = j(() => gl(v.value.filter((O) => !O.hidden))), V = j(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), T = j(
      () => v.value && v.value.length ? N$(S.value, V.value) : V.value
    ), D = j(() => {
      const O = T.value.width / m.value, P = T.value.height / k.value;
      return Math.max(O, P);
    }), R = j(() => {
      const O = D.value * m.value, P = D.value * k.value, G = e.offsetScale * D.value;
      return {
        offset: G,
        x: T.value.x - (O - T.value.width) / 2 - G,
        y: T.value.y - (P - T.value.height) / 2 - G,
        width: O + G * 2,
        height: P + G * 2
      };
    }), B = j(() => !R.value.x || !R.value.y ? "" : `
    M${R.value.x - R.value.offset},${R.value.y - R.value.offset}
    h${R.value.width + R.value.offset * 2}
    v${R.value.height + R.value.offset * 2}
    h${-R.value.width - R.value.offset * 2}z
    M${V.value.x + e.maskBorderRadius},${V.value.y}
    h${V.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${V.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(V.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(V.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Wd(
      (O) => {
        if (y.value) {
          const P = an(y.value), G = (J) => {
            if (J.sourceEvent.type !== "wheel" || !h.value || !p.value)
              return;
            const ne = J.sourceEvent.ctrlKey && To() ? 10 : 1, ee = -J.sourceEvent.deltaY * (J.sourceEvent.deltaMode === 1 ? 0.05 : J.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Y = l.value.zoom * 2 ** (ee * ne);
            p.value.scaleTo(h.value, Y);
          }, re = (J) => {
            if (J.sourceEvent.type !== "mousemove" || !h.value || !p.value)
              return;
            const ne = D.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), ee = {
              x: l.value.x - J.sourceEvent.movementX * ne,
              y: l.value.y - J.sourceEvent.movementY * ne
            }, Y = [
              [0, 0],
              [u.value.width, u.value.height]
            ], W = Ul.translate(ee.x, ee.y).scale(l.value.zoom), U = p.value.constrain()(W, Y, c.value);
            p.value.transform(h.value, U);
          }, ce = UO().wheelDelta((J) => Es(J) * (e.zoomStep / 10)).on("zoom", e.pannable ? re : () => {
          }).on("zoom.wheel", e.zoomable ? G : () => {
          });
          P.call(ce), O(() => {
            P.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function M(O) {
      const [P, G] = tn(O);
      t("click", { event: O, position: { x: P, y: G } });
    }
    function q(O, P) {
      const G = { event: O, node: P, connectedEdges: pn([P], s.value) };
      d.miniMapNodeClick(G), t("nodeClick", G);
    }
    function $(O, P) {
      const G = { event: O, node: P, connectedEdges: pn([P], s.value) };
      d.miniMapNodeDoubleClick(G), t("nodeDblclick", G);
    }
    function I(O, P) {
      const G = { event: O, node: P, connectedEdges: pn([P], s.value) };
      d.miniMapNodeMouseEnter(G), t("nodeMouseenter", G);
    }
    function x(O, P) {
      const G = { event: O, node: P, connectedEdges: pn([P], s.value) };
      d.miniMapNodeMouseMove(G), t("nodeMousemove", G);
    }
    function A(O, P) {
      const G = { event: O, node: P, connectedEdges: pn([P], s.value) };
      d.miniMapNodeMouseLeave(G), t("nodeMouseleave", G);
    }
    return (O, P) => (_(), le(f(Eh), {
      position: O.position,
      class: xe(["vue-flow__minimap", { pannable: O.pannable, zoomable: O.zoomable }])
    }, {
      default: ie(() => [
        (_(), N("svg", {
          ref_key: "el",
          ref: y,
          width: m.value,
          height: k.value,
          viewBox: [R.value.x, R.value.y, R.value.width, R.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(a)}`,
          onClick: M
        }, [
          O.ariaLabel ? (_(), N("title", {
            key: 0,
            id: `vue-flow__minimap-${f(a)}`
          }, X(O.ariaLabel), 9, jO)) : Z("", !0),
          (_(!0), N(ue, null, Ie(f(v), (G) => (_(), le(GO, {
            id: G.id,
            key: G.id,
            f: "",
            position: G.computedPosition,
            dimensions: G.dimensions,
            selected: G.selected,
            dragging: G.dragging,
            style: Ge(G.style),
            class: xe(C.value(G)),
            color: w.value(G),
            "border-radius": O.nodeBorderRadius,
            "stroke-color": b.value(G),
            "stroke-width": O.nodeStrokeWidth,
            "shape-rendering": f(E),
            type: G.type,
            hidden: G.hidden,
            onClick: (re) => q(re, G),
            onDblclick: (re) => $(re, G),
            onMouseenter: (re) => I(re, G),
            onMousemove: (re) => x(re, G),
            onMouseleave: (re) => A(re, G)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          g("path", {
            class: "vue-flow__minimap-mask",
            d: B.value,
            fill: O.maskColor,
            stroke: O.maskStrokeColor,
            "stroke-width": O.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, XO)
        ], 8, YO))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), JO = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, QO = { class: "wf-palette-scroll" }, eR = {
  key: 0,
  class: "wf-palette-loading"
}, tR = ["id"], nR = { class: "wf-palette-ico wf-palette-ico--note" }, oR = { class: "wf-palette-ico wf-palette-ico--note" }, rR = { class: "wf-palette-count" }, iR = ["id"], aR = { class: "wf-palette-count" }, sR = { class: "wf-palette-item-body" }, lR = { class: "wf-palette-item-t" }, uR = {
  key: 0,
  class: "wf-palette-item-s"
}, cR = /* @__PURE__ */ be({
  __name: "Palette",
  props: {
    items: {},
    loading: { type: Boolean },
    errors: {}
  },
  emits: ["place", "place-note", "place-frame"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(""), i = K(/* @__PURE__ */ new Set(["Tools", "Destinations", "Notes"])), a = j(() => o.value.trim().length > 0);
    function s(w) {
      return a.value || !i.value.has(w);
    }
    const l = j(() => MI(n.items, o.value, gg));
    function c(w) {
      const b = new Set(i.value);
      b.has(w) ? b.delete(w) : b.add(w), i.value = b;
    }
    function u(w) {
      return `palette-group-${w.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = K(/* @__PURE__ */ new Set());
    function h(w, b) {
      return `${w}::${b}`;
    }
    function p(w, b) {
      return a.value || d.value.has(h(w, b));
    }
    function v(w, b) {
      const C = h(w, b), S = new Set(d.value);
      S.has(C) ? S.delete(C) : S.add(C), d.value = S;
    }
    function y(w) {
      if (w.items.length < CI)
        return w.items.map((C) => ({ kind: "item", key: C.paletteId, item: C }));
      const b = [];
      for (const C of NI(w.items)) {
        const S = p(w.cat, C.module);
        if (b.push({ kind: "sub", key: `s:${C.module}`, module: C.module, count: C.items.length, open: S }), S) for (const V of C.items) b.push({ kind: "item", key: `${C.module}:${V.paletteId}`, item: V });
      }
      return b;
    }
    function m(w, b) {
      w.dataTransfer && (w.dataTransfer.setData("application/wf-item", b.paletteId), w.dataTransfer.effectAllowed = "copy");
    }
    function k(w) {
      w.dataTransfer && (w.dataTransfer.setData("application/wf-item", "note:new"), w.dataTransfer.effectAllowed = "copy");
    }
    function E(w) {
      w.dataTransfer && (w.dataTransfer.setData("application/wf-item", "frame:new"), w.dataTransfer.effectAllowed = "copy");
    }
    return (w, b) => (_(), N("div", JO, [
      L(f(rf), { class: "wf-palette-search" }, {
        default: ie(() => [
          L(f(af), null, {
            default: ie(() => [
              L(f(ae), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          L(f(ot), {
            modelValue: o.value,
            "onUpdate:modelValue": b[0] || (b[0] = (C) => o.value = C),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      g("div", QO, [
        e.loading ? (_(), N("div", eR, [
          L(f($t), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          b[3] || (b[3] = g("span", null, "Loading the catalog…", -1))
        ])) : Z("", !0),
        (_(!0), N(ue, null, Ie(e.loading ? [] : l.value, (C) => (_(), N("div", {
          key: C.cat,
          class: "wf-palette-group"
        }, [
          C.cat === "Notes" ? (_(), N(ue, { key: 0 }, [
            L(f(ve), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": s(C.cat),
              "aria-controls": u(C.cat),
              onClick: (S) => c(C.cat)
            }, {
              default: ie(() => [
                L(f(ae), {
                  icon: s(C.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                b[4] || (b[4] = g("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            s(C.cat) ? (_(), N("div", {
              key: 0,
              id: u(C.cat)
            }, [
              L(f(ve), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: b[1] || (b[1] = (S) => r("place-note")),
                onDragstart: k
              }, {
                default: ie(() => [
                  g("span", nR, [
                    L(f(ae), {
                      icon: "tabler:note",
                      "aria-hidden": "true"
                    })
                  ]),
                  b[5] || (b[5] = g("span", { class: "wf-palette-item-body" }, [
                    g("span", { class: "wf-palette-item-t" }, "Sticky Note"),
                    g("span", { class: "wf-palette-item-s" }, "Annotate the canvas")
                  ], -1))
                ]),
                _: 1
              }),
              s(C.cat) ? (_(), le(f(ve), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: b[2] || (b[2] = (S) => r("place-frame")),
                onDragstart: E
              }, {
                default: ie(() => [
                  g("span", oR, [
                    L(f(ae), {
                      icon: "tabler:box",
                      "aria-hidden": "true"
                    })
                  ]),
                  b[6] || (b[6] = g("span", { class: "wf-palette-item-body" }, [
                    g("span", { class: "wf-palette-item-t" }, "Frame"),
                    g("span", { class: "wf-palette-item-s" }, "Group nodes in a colored region")
                  ], -1))
                ]),
                _: 1
              })) : Z("", !0)
            ], 8, tR)) : Z("", !0)
          ], 64)) : (_(), N(ue, { key: 1 }, [
            L(f(ve), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": s(C.cat),
              "aria-controls": u(C.cat),
              onClick: (S) => c(C.cat)
            }, {
              default: ie(() => [
                L(f(ae), {
                  icon: s(C.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                g("span", null, X(C.cat), 1),
                g("span", rR, X(C.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            s(C.cat) ? (_(), N("div", {
              key: 0,
              id: u(C.cat)
            }, [
              (_(!0), N(ue, null, Ie(y(C), (S) => (_(), N(ue, {
                key: S.key
              }, [
                S.kind === "sub" ? (_(), le(f(ve), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": S.open,
                  onClick: (V) => v(C.cat, S.module)
                }, {
                  default: ie(() => [
                    L(f(ae), {
                      icon: S.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    g("span", null, X(S.module), 1),
                    g("span", aR, X(S.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (_(), le(f(ve), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (V) => r("place", S.item),
                  onDragstart: (V) => m(V, S.item)
                }, {
                  default: ie(() => [
                    g("span", {
                      class: xe(["wf-palette-ico", `wf-palette-ico--${S.item.kind}`])
                    }, [
                      L(f(ae), {
                        icon: S.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    g("span", sR, [
                      g("span", lR, X(S.item.title), 1),
                      S.item.subtitle ? (_(), N("span", uR, X(S.item.subtitle), 1)) : Z("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, iR)) : Z("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (_(), le(f(We), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: ie(() => [
            he(" Some catalogs couldn’t load. " + X(e.errors[0]), 1)
          ]),
          _: 1
        })) : Z("", !0)
      ])
    ]));
  }
});
function dR(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const fR = {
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
function hR(e, t = []) {
  const n = new Map(t.map((o) => [o.engine_node_id, o]));
  function r(o) {
    const i = /* @__PURE__ */ new Set();
    let a = n.get(o);
    for (; a && !i.has(a.engine_node_id); ) {
      i.add(a.engine_node_id);
      const s = a.title.trim();
      if (s && !sp(s)) return s;
      a = n.get(a.parent_engine_node_id || "");
    }
    return "Step";
  }
  return e.map((o, i) => {
    const a = o.raw && typeof o.raw == "object" && !Array.isArray(o.raw) ? o.raw : {};
    let s = fR[o.type] || "Activity recorded";
    if (o.type === "node.updated") {
      const l = typeof a.status == "string" ? a.status : "", c = Rg(l);
      s = l === "waiting" ? "Waiting" : c === "idle" ? "Updated" : c.charAt(0).toUpperCase() + c.slice(1);
    }
    if (o.type === "flow.failed") {
      const l = nl({ status: "failed", error: typeof a.error == "string" ? a.error : void 0 });
      l && (s += `: ${l}`);
    }
    return {
      key: `${o.seq || i}:${o.type}:${o.engine_node_id || ""}`,
      occurredAt: o.occurred_at,
      title: o.engine_node_id ? r(o.engine_node_id) : "Workflow",
      outcome: s
    };
  });
}
const pR = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, vR = { class: "wf-run-section-h" }, mR = {
  key: 0,
  class: "wf-panel-note"
}, gR = {
  key: 2,
  class: "wf-panel-hint"
}, yR = {
  key: 3,
  class: "wf-timeline-list"
}, wR = { class: "wf-timeline-head" }, bR = { class: "wf-timeline-type" }, kR = { class: "wf-timeline-when" }, _R = { class: "wf-timeline-outcome" }, $R = /* @__PURE__ */ be({
  __name: "RunTimeline",
  props: {
    workflowId: {},
    runId: {},
    nodeHeaders: {}
  },
  setup(e) {
    const t = e, n = K(!1), r = K(!1), o = K(""), i = K(null);
    async function a(s = !0) {
      s ? (n.value = !0, o.value = "", i.value = null) : r.value = !0;
      try {
        const l = s ? 0 : i.value?.next_offset ?? 0, c = await Dg(t.workflowId, t.runId, 100, l);
        !s && i.value && (c.events = [...i.value.events, ...c.events]), i.value = c;
      } catch (l) {
        o.value = Ue(l, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        n.value = !1, r.value = !1;
      }
    }
    return Ce(() => [t.workflowId, t.runId], () => {
      a();
    }), Ye(() => {
      a();
    }), (s, l) => (_(), N("section", pR, [
      g("div", vR, [
        L(f(ae), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        l[2] || (l[2] = g("span", null, "Timeline", -1))
      ]),
      l[5] || (l[5] = g("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      n.value ? (_(), N("div", mR, [
        L(f($t), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        l[3] || (l[3] = g("span", null, "Loading timeline…", -1))
      ])) : o.value ? (_(), le(f(We), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          he(X(o.value) + " ", 1),
          L(f(ve), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: l[0] || (l[0] = (c) => a())
          })
        ]),
        _: 1
      })) : i.value?.events.length ? (_(), N("ol", yR, [
        (_(!0), N(ue, null, Ie(f(hR)(i.value.events, e.nodeHeaders), (c) => (_(), N("li", {
          key: c.key,
          class: "wf-timeline-event"
        }, [
          g("div", wR, [
            g("span", bR, X(c.title), 1)
          ]),
          g("span", kR, X(f(Gt)(c.occurredAt)), 1),
          g("p", _R, X(c.outcome), 1)
        ]))), 128))
      ])) : (_(), N("p", gR, "No activity was recorded for this run.")),
      i.value?.next_offset != null ? (_(), le(f(ve), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: r.value,
        loading: r.value,
        onClick: l[1] || (l[1] = (c) => a(!1))
      }, {
        default: ie(() => [
          r.value ? Z("", !0) : (_(), le(f(ae), {
            key: 0,
            icon: "tabler:plus",
            "aria-hidden": "true"
          })),
          l[4] || (l[4] = g("span", null, "Load more activity", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])) : Z("", !0)
    ]));
  }
}), ER = { class: "wf-panel wf-panel--run" }, xR = { class: "wf-panel-hdr wf-panel-hdr--run" }, CR = { class: "wf-panel-how" }, SR = { key: 0 }, NR = { class: "wf-run-actions" }, IR = { class: "wf-run-actions" }, MR = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, TR = { class: "wf-panel-label" }, AR = {
  key: 0,
  class: "wf-run-status"
}, OR = {
  key: 0,
  class: "wf-run-timing"
}, RR = {
  key: 1,
  class: "wf-panel-note"
}, DR = {
  key: 0,
  class: "wf-run-fail"
}, PR = { class: "wf-run-fail-h" }, LR = {
  key: 0,
  class: "wf-run-fail-code"
}, VR = {
  key: 1,
  class: "wf-run-fail-note"
}, BR = { key: 0 }, zR = {
  key: 4,
  class: "wf-run-trace"
}, FR = { class: "wf-run-section-h" }, HR = { class: "wf-panel-hint" }, UR = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, qR = { key: 0 }, WR = {
  key: 1,
  class: "wf-run-tool-id"
}, GR = {
  key: 5,
  class: "wf-panel-hint"
}, Id = /* @__PURE__ */ be({
  __name: "RunNodeOutput",
  props: {
    workflowId: {},
    run: {},
    node: {},
    nodeStatus: {},
    nodeHeaders: {}
  },
  emits: ["close", "exit-run", "rerun"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(!1), i = K(null), a = K(""), s = K({});
    let l = 0;
    function c(q) {
      return q && typeof q == "object" && !Array.isArray(q) ? q : {};
    }
    function u(q) {
      return typeof q == "string" ? q.trim() : "";
    }
    function d(q) {
      return u(c(q).registry_id);
    }
    function h(q) {
      const $ = c(q);
      return s.value[d(q)] || u($.title) || u($.name) || "Tool";
    }
    function p(q) {
      return u(c(q).name);
    }
    async function v(q, $) {
      const I = [...new Set(q.flatMap((x) => x.toolCalls.map(d).filter(Boolean)))];
      if (I.length)
        try {
          const { data: x } = await Jn.get(`/api/v1/agents/tools?ids=${encodeURIComponent(I.join(","))}`);
          if ($ !== l) return;
          const A = {}, O = Array.isArray(x?.tools) ? x.tools : [];
          for (const P of O) {
            const G = u(P?.id), re = u(P?.title);
            G && re && (A[G] = re);
          }
          s.value = A;
        } catch {
        }
    }
    async function y() {
      const q = ++l;
      i.value = null, s.value = {}, a.value = "";
      const $ = n.node;
      if ($) {
        o.value = !0;
        try {
          const I = await nf(n.workflowId, n.run.run_id, $.id), x = Pg(I, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (q !== l) return;
          i.value = x, v(x.agentActions, q);
        } catch {
          a.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    Ce(() => [n.run.run_id, n.node?.id, n.nodeStatus], y, { immediate: !0 }), Ye(() => {
      mi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const m = j(() => st(n.node?.title, n.node?.ref) || "Step"), k = j(() => {
      const q = i.value?.timing.durationMs;
      return q != null ? tf(q) : "";
    }), E = j(() => {
      const q = i.value?.output;
      return q ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), w = j(() => {
      const q = i.value;
      return !!q && (q.input != null || E.value != null || q.error != null || q.agentActions.length > 0);
    }), b = j(() => {
      const q = n.run.step_data_retention_days, $ = Date.parse(n.run.finished_at ?? "");
      return q != null && Number.isFinite($) && Date.now() - $ > q * 864e5;
    }), C = j(() => {
      const q = i.value;
      return q ? q.dataUnavailable || b.value && !w.value : !1;
    }), S = j(() => E.value != null), V = j(() => go(n.run.flow_ref?.version ?? 0)), T = K("overview"), D = K(!1), R = K("");
    function B(q) {
      const $ = tl(q);
      return $ === "ok" ? "success" : $ === "error" ? "danger" : "info";
    }
    async function M() {
      if (!D.value) {
        D.value = !0, R.value = "";
        try {
          wi(dR(n.run.run_id), await Lg(n.workflowId, n.run.run_id));
        } catch {
          R.value = "Couldn’t download the run details. Try again.";
        } finally {
          D.value = !1;
        }
      }
    }
    return (q, $) => (_(), N("aside", ER, [
      L(f(ve), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: $[0] || ($[0] = (I) => r("close"))
      }, {
        default: ie(() => [
          L(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      g("div", xR, [
        L(f(ae), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        $[4] || ($[4] = g("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      g("p", CR, [
        L(f(mt), {
          class: "wf-run-status-tag",
          severity: B(f(Un)(e.run)),
          value: f(Hn)(f(Un)(e.run))
        }, null, 8, ["severity", "value"]),
        L(f(mt), {
          class: "wf-run-version-tag",
          severity: V.value.kind === "published" ? "secondary" : "warn",
          value: V.value.label,
          title: V.value.title
        }, null, 8, ["severity", "value", "title"]),
        g("span", null, [
          he(" Run " + X(f(Br)(e.run.run_id)) + " · started " + X(f(Gt)(e.run.started_at)), 1),
          e.run.finished_at ? (_(), N("span", SR, " · finished " + X(f(Gt)(e.run.finished_at)), 1)) : Z("", !0),
          $[5] || ($[5] = he(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      g("div", NR, [
        L(f(ve), {
          severity: "secondary",
          outlined: "",
          onClick: $[1] || ($[1] = (I) => r("rerun"))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            $[6] || ($[6] = g("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        L(f(ve), {
          severity: "secondary",
          outlined: "",
          onClick: $[2] || ($[2] = (I) => r("exit-run"))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            $[7] || ($[7] = g("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      g("div", IR, [
        L(f(ve), {
          severity: "secondary",
          outlined: "",
          disabled: D.value,
          loading: D.value,
          onClick: M
        }, {
          default: ie(() => [
            D.value ? Z("", !0) : (_(), le(f(ae), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            $[8] || ($[8] = g("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      R.value ? (_(), le(f(We), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          he(X(R.value), 1)
        ]),
        _: 1
      })) : Z("", !0),
      L(f(Xg), {
        value: T.value,
        "onUpdate:value": $[3] || ($[3] = (I) => T.value = I),
        class: "wf-run-tabs"
      }, {
        default: ie(() => [
          L(f(jg), { "aria-label": "Run inspector sections" }, {
            default: ie(() => [
              L(f(lu), { value: "overview" }, {
                default: ie(() => [...$[9] || ($[9] = [
                  he("Overview", -1)
                ])]),
                _: 1
              }),
              L(f(lu), { value: "timeline" }, {
                default: ie(() => [...$[10] || ($[10] = [
                  he("Timeline", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["value"]),
      T.value === "timeline" ? (_(), le($R, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (_(), N(ue, { key: 3 }, [
        g("div", TR, X(m.value), 1),
        e.nodeStatus ? (_(), N("p", AR, [
          L(f(mt), {
            class: "wf-run-status-tag",
            severity: B(e.nodeStatus),
            value: f(Hn)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          k.value ? (_(), N("span", OR, [
            L(f(ae), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            he(X(k.value), 1)
          ])) : Z("", !0)
        ])) : Z("", !0),
        o.value ? (_(), N("div", RR, [
          L(f($t), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          $[11] || ($[11] = g("span", null, "Loading this step’s data…", -1))
        ])) : a.value ? (_(), le(f(We), {
          key: 2,
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(X(a.value), 1)
          ]),
          _: 1
        })) : i.value ? (_(), N(ue, { key: 3 }, [
          i.value.error ? (_(), N("div", DR, [
            g("div", PR, [
              L(f(ae), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              g("span", null, X(i.value.error.message), 1)
            ]),
            i.value.error.code ? (_(), N("span", LR, X(i.value.error.code), 1)) : Z("", !0),
            i.value.error.hasDetail ? i.value.error.detail != null ? (_(), le(oo, {
              key: 2,
              value: i.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : Z("", !0) : (_(), N("p", VR, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : Z("", !0),
          C.value ? (_(), le(f(We), {
            key: 1,
            severity: "info",
            closable: !1
          }, {
            default: ie(() => [
              $[12] || ($[12] = he("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (_(), N("span", BR, ". Step data is kept for " + X(e.run.step_data_retention_days) + " days.", 1)) : Z("", !0)
            ]),
            _: 1
          })) : Z("", !0),
          i.value.input != null ? (_(), le(oo, {
            key: 2,
            value: i.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : Z("", !0),
          S.value ? (_(), le(oo, {
            key: 3,
            value: E.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : Z("", !0),
          i.value.agentActions.length ? (_(), N("section", zR, [
            g("div", FR, [
              L(f(ae), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              $[13] || ($[13] = g("span", null, "Agent trace", -1))
            ]),
            (_(!0), N(ue, null, Ie(i.value.agentActions, (I, x) => (_(), N("div", {
              key: x,
              class: "wf-run-trace-item"
            }, [
              g("p", HR, X(I.toolCalls.length ? `Called ${I.toolCalls.length} tool${I.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              I.toolCalls.length ? (_(), N(ue, { key: 0 }, [
                g("ul", UR, [
                  (_(!0), N(ue, null, Ie(I.toolCalls, (A, O) => (_(), N("li", { key: O }, [
                    g("strong", null, X(h(A)), 1),
                    p(A) && p(A) !== h(A) ? (_(), N("span", qR, " · " + X(p(A)), 1)) : Z("", !0),
                    d(A) ? (_(), N("code", WR, X(d(A)), 1)) : Z("", !0)
                  ]))), 128))
                ]),
                L(oo, {
                  value: I.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : Z("", !0),
              L(oo, {
                value: I.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : Z("", !0),
          !w.value && !C.value ? (_(), N("p", GR, "This step recorded no input or output in this run.")) : Z("", !0)
        ], 64)) : Z("", !0)
      ], 64)) : (_(), N("p", MR, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), YR = {
  key: 0,
  class: "wf-runs-loading"
}, jR = {
  key: 2,
  class: "wf-sim-note"
}, XR = {
  key: 3,
  class: "wf-runs-list"
}, KR = { class: "wf-runs-meta" }, ZR = { class: "wf-runs-time" }, JR = { class: "wf-runs-id" }, QR = ["title"], eD = {
  class: "wf-runs-duration",
  title: "Duration"
}, tD = /* @__PURE__ */ be({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => Vg(n.rows).map((s) => ({
      row: s,
      ver: go(s.flow_ref?.version ?? 0),
      cause: nl(s),
      duration: s.started_at && s.finished_at ? tf(Date.parse(s.finished_at) - Date.parse(s.started_at)) : "—"
    })));
    function i(s) {
      const l = tl(s);
      return l === "ok" ? "success" : l === "error" ? "danger" : "info";
    }
    function a(s) {
      s || r("close");
    }
    return (s, l) => (_(), le(f(Wt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ie(() => [
        e.loading ? (_(), N("div", YR, [
          L(f($t), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          l[0] || (l[0] = g("span", null, "Loading runs…", -1))
        ])) : e.error ? (_(), le(f(We), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(X(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (_(), N("div", XR, [
          (_(!0), N(ue, null, Ie(o.value, ({ row: c, ver: u, cause: d, duration: h }) => (_(), le(f(ve), {
            key: c.run_id,
            class: "wf-runs-row",
            text: "",
            severity: "secondary",
            onClick: (p) => r("select", c)
          }, {
            default: ie(() => [
              L(f(mt), {
                class: "wf-run-status-tag",
                severity: i(f(Un)(c)),
                value: f(Hn)(f(Un)(c))
              }, null, 8, ["severity", "value"]),
              g("span", KR, [
                g("span", ZR, "Started " + X(f(Gt)(c.started_at || c.finished_at)), 1),
                g("span", JR, X(f(Br)(c.run_id)), 1),
                d ? (_(), N("span", {
                  key: 0,
                  class: "wf-runs-cause",
                  title: d
                }, X(d), 9, QR)) : Z("", !0)
              ]),
              g("span", eD, X(h), 1),
              L(f(mt), {
                class: "wf-run-version-tag",
                severity: u.kind === "published" ? "secondary" : "warn",
                value: u.label,
                title: u.title
              }, null, 8, ["severity", "value", "title"]),
              L(f(ae), {
                icon: "tabler:chevron-right",
                class: "wf-runs-go",
                "aria-hidden": "true"
              })
            ]),
            _: 2
          }, 1032, ["onClick"]))), 128))
        ])) : (_(), N("p", jR, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function nD(e, t) {
  return t == null ? !1 : e > t;
}
function ss(e, t) {
  return t ?? e.length;
}
function oD(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], r = e?.error_keys ?? [], o = ss(t, e?.input_count), i = ss(n, e?.output_count), a = ss(r, e?.error_count);
  return {
    input: t,
    output: n,
    error: r,
    inputCount: o,
    outputCount: i,
    errorCount: a,
    empty: o === 0 && i === 0 && a === 0
  };
}
function ls(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function rD(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function iD(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", r = typeof e.target_id == "string" ? e.target_id : "";
  return n && r ? `${n} → ${r}` : t;
}
function aD(e) {
  return e.map((t) => ({ id: t.id, name: iD(t.after || t.before, t.id) }));
}
function sD(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", r = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${r}`;
}
function lD(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const uD = {
  key: 0,
  class: "wf-runs-loading"
}, cD = {
  key: 0,
  class: "wf-sim-note"
}, dD = { key: 0 }, fD = { key: 1 }, hD = { class: "wf-vers-list" }, pD = { class: "wf-vers-meta" }, vD = { class: "wf-vers-when" }, mD = {
  key: 0,
  class: "wf-vers-current"
}, gD = { class: "wf-vers-who" }, yD = {
  key: 0,
  class: "wf-vers-detail"
}, wD = {
  key: 0,
  class: "wf-runs-loading"
}, bD = { class: "wf-vers-detail-h" }, kD = { class: "wf-vers-detail-title" }, _D = {
  key: 0,
  class: "wf-sim-note"
}, $D = {
  key: 1,
  class: "wf-vers-io"
}, ED = { class: "wf-vers-io-row" }, xD = { class: "wf-vers-io-row" }, CD = { class: "wf-vers-io-row" }, SD = { class: "wf-vers-actions" }, ND = {
  key: 0,
  class: "wf-vers-compare"
}, ID = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, MD = { class: "wf-vers-detail-h" }, TD = { class: "wf-vers-detail-title" }, AD = {
  key: 0,
  class: "wf-panel-hint"
}, OD = /* @__PURE__ */ be({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(!1), i = K(""), a = K([]), s = K(null), l = K(null), c = K(!1), u = K(""), d = K(null), h = K(null), p = K(!1), v = K(""), y = K(!1), m = K(""), k = sf();
    async function E() {
      o.value = !0, i.value = "";
      try {
        a.value = await lf(n.workflowId), a.value.length && w(a.value[0].version);
      } catch (I) {
        i.value = Ue(I, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function w(I) {
      s.value = I, l.value = null, u.value = "", h.value = null, v.value = "", c.value = !0;
      try {
        const x = await uf(n.workflowId, I);
        if (s.value !== I) return;
        l.value = x;
      } catch (x) {
        u.value = Ue(x, "Couldn’t load this version.");
      } finally {
        s.value === I && (c.value = !1);
      }
    }
    Ye(E), Ce(() => n.workflowId, () => {
      s.value = null, l.value = null, E();
    });
    const b = j(() => a.value[0] ?? null), C = j(() => nD(n.definitionEditSeq, b.value?.def_seq)), S = j(() => l.value ? oD(l.value.interface) : null), V = j(() => {
      const I = a.value.findIndex((x) => x.version === s.value);
      return I >= 0 ? a.value[I + 1]?.version ?? null : null;
    }), T = j(() => d.value || V.value), D = j(() => a.value.filter((I) => I.version !== s.value)), R = j(() => [
      { label: "previous version", value: null },
      ...D.value.map((I) => ({ label: `v${I.version}`, value: I.version }))
    ]);
    async function B() {
      if (!(s.value == null || T.value == null || p.value)) {
        p.value = !0, v.value = "", h.value = null;
        try {
          const I = Math.min(s.value, T.value), x = Math.max(s.value, T.value);
          h.value = await qg(n.workflowId, I, x);
        } catch (I) {
          v.value = Ue(I, "Couldn’t load this version diff.");
        } finally {
          p.value = !1;
        }
      }
    }
    async function M() {
      if (!(s.value == null || y.value)) {
        y.value = !0, m.value = "";
        try {
          r("restore", await Wg(n.workflowId, s.value));
        } catch (I) {
          m.value = Ue(I, "Couldn’t restore this version as a new draft.");
        } finally {
          y.value = !1;
        }
      }
    }
    function q() {
      if (s.value == null || y.value) return;
      const I = {
        group: "version-restore",
        header: "Restore as new draft",
        message: rD(s.value),
        rejectLabel: "Cancel",
        acceptLabel: "Create new draft",
        accept: () => {
          M();
        }
      };
      k.require(I);
    }
    function $(I) {
      I || r("close");
    }
    return (I, x) => (_(), N(ue, null, [
      L(f(cf), { group: "version-restore" }),
      L(f(Wt), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": $
      }, {
        default: ie(() => [
          o.value ? (_(), N("div", uD, [
            L(f($t), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            x[1] || (x[1] = g("span", null, "Loading versions…", -1))
          ])) : i.value ? (_(), le(f(We), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              he(X(i.value), 1)
            ]),
            _: 1
          })) : (_(), N(ue, { key: 2 }, [
            a.value.length ? (_(), N(ue, { key: 1 }, [
              g("p", {
                class: xe(["wf-vers-draft", C.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                L(f(ae), {
                  icon: C.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                C.value ? (_(), N("span", dD, "Draft has unpublished edits since v" + X(b.value?.version) + ".", 1)) : (_(), N("span", fD, "Draft matches v" + X(b.value?.version) + " — nothing to publish.", 1))
              ], 2),
              g("div", hD, [
                (_(!0), N(ue, null, Ie(a.value, (A, O) => (_(), le(f(ve), {
                  key: A.version,
                  class: xe(["wf-vers-row", A.version === s.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (P) => w(A.version)
                }, {
                  default: ie(() => [
                    L(f(mt), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${A.version}`
                    }, null, 8, ["value"]),
                    g("span", pD, [
                      g("span", vD, [
                        he(X(f(Gt)(A.created_at)), 1),
                        O === 0 ? (_(), N("span", mD, "Current")) : Z("", !0)
                      ]),
                      g("span", gD, X(A.created_by || "Unknown"), 1)
                    ]),
                    L(f(ae), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              s.value != null ? (_(), N("section", yD, [
                c.value ? (_(), N("div", wD, [
                  L(f($t), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${s.value}`
                  }, null, 8, ["aria-label"]),
                  g("span", null, "Loading v" + X(s.value) + "…", 1)
                ])) : u.value ? (_(), le(f(We), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: ie(() => [
                    he(X(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && S.value ? (_(), N(ue, { key: 2 }, [
                  g("div", bD, [
                    g("span", kD, "v" + X(l.value.version) + " inputs and results", 1),
                    x[2] || (x[2] = g("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  S.value.empty ? (_(), N("p", _D, "This version does not define expected input, a result, or error details.")) : (_(), N("dl", $D, [
                    g("div", ED, [
                      x[3] || (x[3] = g("dt", null, "In", -1)),
                      g("dd", null, X(f(ls)(S.value.input, S.value.inputCount)), 1)
                    ]),
                    g("div", xD, [
                      x[4] || (x[4] = g("dt", null, "Out", -1)),
                      g("dd", null, X(f(ls)(S.value.output, S.value.outputCount)), 1)
                    ]),
                    g("div", CD, [
                      x[5] || (x[5] = g("dt", null, "Error", -1)),
                      g("dd", null, X(f(ls)(S.value.error, S.value.errorCount)), 1)
                    ])
                  ])),
                  g("div", SD, [
                    D.value.length ? (_(), N("label", ND, [
                      x[6] || (x[6] = he("Compare with ", -1)),
                      L(f(Tt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": x[0] || (x[0] = (A) => d.value = A),
                        options: R.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : Z("", !0),
                    L(f(ve), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !T.value || p.value,
                      loading: p.value,
                      onClick: B
                    }, {
                      default: ie(() => [
                        p.value ? Z("", !0) : (_(), le(f(ae), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        x[7] || (x[7] = g("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    L(f(ve), {
                      disabled: y.value,
                      loading: y.value,
                      onClick: q
                    }, {
                      default: ie(() => [
                        y.value ? Z("", !0) : (_(), le(f(ae), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        x[8] || (x[8] = g("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  m.value ? (_(), le(f(We), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: ie(() => [
                      he(X(m.value), 1)
                    ]),
                    _: 1
                  })) : Z("", !0),
                  h.value ? (_(), N("section", ID, [
                    g("div", MD, [
                      g("span", TD, "Changes from v" + X(h.value.from_version) + " to v" + X(h.value.to_version), 1),
                      x[9] || (x[9] = g("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(lD)(h.value) ? (_(), N(ue, { key: 1 }, [
                      h.value.interface.changes.length ? (_(), le(f(We), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: ie(() => [
                          L(f(ae), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          g("div", null, [
                            x[10] || (x[10] = g("strong", null, "Expected input or result changed", -1)),
                            (_(!0), N(ue, null, Ie(h.value.interface.changes, (A, O) => (_(), N("span", { key: O }, X(f(sD)(A)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : Z("", !0),
                      (_(!0), N(ue, null, Ie([{ label: "Steps added", rows: h.value.graph.nodes.added }, { label: "Steps removed", rows: h.value.graph.nodes.removed }, { label: "Steps changed", rows: h.value.graph.nodes.changed }, { label: "Connections added", rows: h.value.graph.edges.added }, { label: "Connections removed", rows: h.value.graph.edges.removed }, { label: "Connections changed", rows: h.value.graph.edges.changed }], (A) => Ys((_(), N("div", {
                        key: A.label,
                        class: "wf-vers-diff-group"
                      }, [
                        g("strong", null, X(A.label), 1),
                        (_(!0), N(ue, null, Ie(f(aD)(A.rows), (O) => (_(), N("span", {
                          key: O.id
                        }, X(O.name), 1))), 128))
                      ])), [
                        [ng, A.rows.length]
                      ])), 128))
                    ], 64)) : (_(), N("p", AD, "No input, result, step, or connection changes were recorded."))
                  ])) : Z("", !0)
                ], 64)) : Z("", !0)
              ])) : Z("", !0)
            ], 64)) : (_(), N("p", cD, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), RD = {
  "aria-label": "Run published Workflow",
  class: "wf-published-run"
}, DD = {
  key: 0,
  role: "alert"
}, PD = {
  key: 1,
  role: "status"
}, LD = {
  key: 0,
  role: "alert"
}, VD = /* @__PURE__ */ be({
  __name: "PublishedRunPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(null), i = K({}), a = K(!0), s = K(!1), l = K("");
    let c = 0;
    const u = j(() => JSON.stringify({ kind: "workflow", flow_ref: { kind: "flow", id: n.workflowId, version: n.publishedVersion }, input: i.value }));
    async function d() {
      const h = ++c;
      s.value = !1, l.value = "", i.value = {}, a.value = !0;
      try {
        if (!n.workflowId || !Number.isInteger(n.publishedVersion) || n.publishedVersion < 1) throw new Error("Publish this Workflow before running a published version");
        const p = await uf(n.workflowId, n.publishedVersion);
        if (h !== c) return;
        if (p.version !== n.publishedVersion) throw new Error("Published version does not match the request");
        o.value = p.input_schema, s.value = !0;
      } catch (p) {
        h === c && (l.value = Kg(p, "Could not read the published Workflow"));
      }
    }
    return Ce(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), it(() => {
      c += 1;
    }), (h, p) => (_(), N("section", RD, [
      g("header", null, [
        p[3] || (p[3] = g("h2", null, "Run published Workflow", -1)),
        g("button", {
          type: "button",
          class: "p-button p-button-secondary",
          onClick: p[0] || (p[0] = (v) => r("close"))
        }, "Close published run")
      ]),
      g("p", null, "Run published version " + X(e.publishedVersion) + " with the selected account. Follow its progress in Past runs.", 1),
      l.value ? (_(), N("p", DD, X(l.value), 1)) : s.value ? (_(), N(ue, { key: 2 }, [
        L(rl, {
          mode: "value",
          schema: o.value,
          "model-value": i.value,
          "reset-key": f(c),
          rows: 5,
          "onUpdate:modelValue": p[1] || (p[1] = (v) => i.value = v),
          onValid: p[2] || (p[2] = (v) => a.value = v)
        }, null, 8, ["schema", "model-value", "reset-key"]),
        a.value ? Z("", !0) : (_(), N("p", LD, "Fix the input before queuing a run.")),
        a.value ? (_(), le($r, {
          key: 1,
          tag: "wc-manual-task-launcher",
          attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
        }, null, 8, ["attrs"])) : Z("", !0)
      ], 64)) : (_(), N("p", PD, "Loading published input…"))
    ]));
  }
}), BD = { class: "wf-trigger-description" }, zD = { class: "wf-trigger-body" }, FD = {
  key: 2,
  class: "wf-trigger-loading"
}, HD = /* @__PURE__ */ be({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => uI(n.workflowId, n.publishedVersion)), i = K(!1), a = K("");
    Ye(async () => {
      try {
        await mi(o.value.tag, { timeoutMs: 8e3 }), i.value = !0;
      } catch {
        a.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function s(l) {
      l || r("close");
    }
    return (l, c) => (_(), le(f(Wt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(sI),
      class: "wf-trigger-modal",
      "onUpdate:visible": s
    }, {
      default: ie(() => [
        g("p", BD, X(f(lI)), 1),
        g("div", zD, [
          i.value ? (_(), le(rn(o.value.tag), ko({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => r("close"))
          }), null, 16)) : a.value ? (_(), le(f(We), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              he(X(a.value), 1)
            ]),
            _: 1
          })) : (_(), N("div", FD, [
            L(f($t), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading triggers"
            }),
            c[1] || (c[1] = g("span", null, "Loading triggers…", -1))
          ]))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
}), UD = {
  key: 0,
  class: "wf-callpick-selected"
}, qD = { class: "wf-callpick-selected-top" }, WD = { class: "wf-callpick-badges" }, GD = { class: "wf-callpick-io" }, YD = { class: "wf-callpick-ico" }, jD = { class: "wf-callpick-main" }, XD = { class: "wf-callpick-title" }, KD = { class: "wf-callpick-meta" }, ZD = { key: 0 }, JD = { key: 1 }, QD = { class: "wf-callpick-schema" }, e3 = ["title"], t3 = /* @__PURE__ */ be({
  __name: "FlowPicker",
  props: {
    workflowId: {},
    selectedId: {},
    upstreamSchema: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(!1), i = K(""), a = K([]);
    async function s() {
      o.value = !0, i.value = "";
      try {
        const m = await jd({ filter: "published" });
        a.value = m.map((k) => wg(k, {}, [], n.workflowId)).filter((k) => k.callable && !!k.published_version);
      } catch (m) {
        i.value = m instanceof Error ? m.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    Ye(s), Ce(() => n.workflowId, s);
    function l(m, k) {
      return m.title.toLowerCase().includes(k) || m.trigger_label.toLowerCase().includes(k) || m.id.toLowerCase().includes(k);
    }
    const c = j(() => a.value.find((m) => m.id === n.selectedId) || null);
    function u(m) {
      return Tl(n.upstreamSchema, m.input_schema);
    }
    function d(m) {
      const k = u(m).status;
      return k === "error" ? "tabler:alert-triangle" : k === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function h(m) {
      const k = u(m);
      return k.status === "error" ? k.message || "Needs mapping" : k.status === "ok" ? "Input matches" : "Input unknown";
    }
    function p(m) {
      return [m.id === n.selectedId && "is-selected", m.is_current && "is-current"];
    }
    function v(m) {
      return m.is_current;
    }
    function y(m) {
      return m.id === n.selectedId;
    }
    return (m, k) => (_(), le(yg, {
      rows: a.value,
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
      "row-extra-class": p,
      "is-disabled": v,
      "is-emphasized": y,
      "empty-class": "wf-palette-empty",
      onSelect: k[0] || (k[0] = (E) => r("select", E))
    }, {
      "before-list": ie(() => [
        c.value ? (_(), N("div", UD, [
          g("div", qD, [
            L(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            g("span", null, X(c.value.title), 1)
          ]),
          g("div", WD, [
            L(f(mt), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (_(), le(f(mt), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : Z("", !0)
          ]),
          g("div", GD, [
            g("span", null, [
              k[1] || (k[1] = g("strong", null, "In", -1)),
              he(X(c.value.input_summary), 1)
            ]),
            g("span", null, [
              k[2] || (k[2] = g("strong", null, "Child out", -1)),
              he(X(c.value.output_summary), 1)
            ]),
            k[3] || (k[3] = g("span", null, [
              g("strong", null, "Step out"),
              he("Run details")
            ], -1))
          ])
        ])) : Z("", !0)
      ]),
      row: ie(({ item: E }) => [
        g("span", YD, [
          L(f(ae), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        g("span", jD, [
          g("span", XD, X(E.title), 1),
          g("span", KD, [
            E.is_current ? (_(), N("span", ZD, "Current")) : Z("", !0),
            g("span", null, "v" + X(E.published_version), 1),
            E.has_draft_changes ? (_(), N("span", JD, "Draft")) : Z("", !0)
          ]),
          g("span", QD, [
            g("span", null, [
              k[4] || (k[4] = g("strong", null, "In", -1)),
              he(X(E.input_summary), 1)
            ]),
            g("span", null, [
              k[5] || (k[5] = g("strong", null, "Out", -1)),
              he(X(E.output_summary), 1)
            ])
          ])
        ]),
        g("span", {
          class: xe(["wf-callpick-compat", `is-${u(E).status}`]),
          title: h(E)
        }, [
          L(f(ae), {
            icon: d(E),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, e3)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), n3 = {
  class: "wf-retries",
  "aria-label": "Retries"
}, o3 = { class: "wf-retry-heading" }, r3 = { class: "wf-panel-hint" }, i3 = { class: "wf-retry-field" }, a3 = { class: "wf-panel-hint" }, s3 = ["for"], l3 = { class: "wf-panel-hint" }, u3 = { class: "wf-retry-field" }, c3 = { class: "wf-panel-hint" }, d3 = { class: "wf-retry-field" }, f3 = { class: "wf-panel-hint" }, h3 = { class: "wf-retry-heading" }, p3 = ["for"], v3 = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, m3 = { class: "wf-panel-hint" }, g3 = /* @__PURE__ */ be({
  __name: "RetryPolicyPanel",
  props: {
    node: {},
    execution: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.node.retry_policy || n.execution.retry_policy || void 0), i = j(() => n.execution.retry_policy || void 0), a = j(() => o.value?.maximum_attempts === 0), s = j(() => a.value && !h(n.node.schedule_to_close_timeout || n.execution.schedule_to_close_timeout).trim()), l = ["NotFound", "AlreadyExists", "Invalid", "PermissionDenied", "Unavailable", "Internal", "Canceled", "Conflict", "Timeout", "RateLimited"], c = [
      { field: "initial_interval", label: "Initial interval", default: "1s" },
      { field: "maximum_interval", label: "Maximum interval", default: "100 × initial interval" }
    ], u = [
      { field: "start_to_close_timeout", label: "Per-attempt timeout" },
      { field: "schedule_to_close_timeout", label: "Total window" }
    ];
    function d(v, y) {
      const m = { ...o.value, [v]: y };
      y === void 0 && delete m[v], r("update-node", { retry_policy: m });
    }
    function h(v) {
      return typeof v == "number" ? `${v}ms` : String(v ?? "");
    }
    function p(v) {
      return v.target.value.trim();
    }
    return (v, y) => (_(), N("section", n3, [
      g("div", o3, [
        y[5] || (y[5] = g("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (_(), le(f(ve), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: y[1] || (y[1] = (m) => r("update-node", { retry_policy: !1 }))
        })) : (_(), le(f(ve), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: y[0] || (y[0] = (m) => r("update-node", { retry_policy: { ...i.value } }))
        }))
      ]),
      g("p", r3, X(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (_(), N(ue, { key: 0 }, [
        g("div", i3, [
          y[6] || (y[6] = g("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          L(f(_o), {
            "input-id": "wf-retry-attempts",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.maximum_attempts ?? 3,
            "aria-label": "Maximum attempts",
            "use-grouping": !1,
            min: 0,
            max: Number.MAX_SAFE_INTEGER,
            "max-fraction-digits": 0,
            "onUpdate:modelValue": y[2] || (y[2] = (m) => d("maximum_attempts", m ?? void 0))
          }, null, 8, ["model-value", "max"]),
          g("p", a3, "Block default: " + X(i.value ? i.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (_(), N(ue, null, Ie(c, (m) => g("div", {
          key: m.field,
          class: "wf-retry-field"
        }, [
          g("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, X(m.label), 9, s3),
          L(f(ot), {
            id: `wf-retry-${m.field}`,
            class: "wf-input",
            "model-value": h(o.value[m.field]),
            "aria-label": m.label,
            placeholder: m.default,
            onChange: (k) => d(m.field, p(k) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          g("p", l3, "Block default: " + X(h(i.value?.[m.field]) || (i.value ? m.default : "no policy")), 1)
        ])), 64)),
        g("div", u3, [
          y[7] || (y[7] = g("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          L(f(_o), {
            "input-id": "wf-retry-backoff",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.backoff_coefficient ?? 2,
            "aria-label": "Backoff coefficient",
            min: 1,
            "max-fraction-digits": 6,
            "use-grouping": !1,
            "onUpdate:modelValue": y[3] || (y[3] = (m) => d("backoff_coefficient", m ?? void 0))
          }, null, 8, ["model-value"]),
          g("p", c3, "Block default: " + X(i.value ? i.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        g("div", d3, [
          y[8] || (y[8] = g("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          L(f(zr), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": y[4] || (y[4] = (m) => d("non_retryable_error_types", m ?? []))
          }, null, 8, ["model-value"]),
          g("p", f3, "Block default: " + X(i.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : Z("", !0),
      (_(), N(ue, null, Ie(u, (m) => g("div", {
        key: m.field,
        class: "wf-retry-field"
      }, [
        g("div", h3, [
          g("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, X(m.label), 9, p3),
          e.node[m.field] !== void 0 && e.node[m.field] !== !1 ? (_(), le(f(ve), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${m.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (k) => r("update-node", { [m.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : Z("", !0)
        ]),
        L(f(ot), {
          id: `wf-retry-${m.field}`,
          class: "wf-input",
          "model-value": h(e.node[m.field] || e.execution[m.field]),
          "aria-label": m.label,
          "aria-required": m.field === "schedule_to_close_timeout" && a.value,
          invalid: m.field === "schedule_to_close_timeout" && s.value,
          placeholder: "No timeout",
          onChange: (k) => r("update-node", { [m.field]: p(k) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        m.field === "schedule_to_close_timeout" && s.value ? (_(), N("p", v3, "A zero attempt limit requires a positive total window.")) : Z("", !0),
        g("p", m3, "Block default: " + X(h(e.execution[m.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
});
function nv(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const y3 = 8;
function w3(e, t) {
  const n = nv(t), r = Number(n.batch_size), o = Number.isFinite(r) && r > 0 ? r : y3, i = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: i };
}
function b3(e, t) {
  return { kind: "for_each", config: {
    ...nv(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
const k3 = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", _3 = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", $3 = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", E3 = "How many items run at the same time. Default 8.", x3 = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", C3 = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", S3 = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function N3(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function I3(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function M3(e) {
  return "config" in e;
}
const br = "The assistant couldn’t draft these settings.";
async function T3(e) {
  let t;
  try {
    t = (await Jn.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (r) {
    const o = r?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: Rn(o, br) } : of(r) === 404 ? { error: uu, unavailable: !0 } : o ? { error: Rn(o, br) } : { error: r instanceof Error && r.message ? r.message : br };
  }
  if (!t || typeof t != "object") return { error: uu, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: Rn(n, br) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const A3 = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, O3 = ["for"], R3 = { class: "wf-config-assist__compose" }, D3 = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, P3 = { class: "wf-config-assist__preview-head" }, L3 = {
  key: 0,
  class: "wf-config-assist__notes"
}, V3 = { class: "wf-config-assist__changes" }, B3 = {
  key: 0,
  class: "wf-config-assist__before"
}, z3 = { class: "wf-config-assist__after" }, F3 = { class: "wf-config-assist__actions" }, us = "This step changed while the draft was being prepared. Review the current settings and draft again.", ov = /* @__PURE__ */ be({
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
    const n = e, r = t, o = K(""), i = K(!1), a = K(""), s = K(""), l = K(null), c = K(null), u = K(null), d = K(!1);
    let h = 0, p = "";
    function v(I) {
      const x = /* @__PURE__ */ new WeakSet();
      function A(O, P) {
        if (P > 20) return "[max-depth]";
        if (!O || typeof O != "object") return O;
        if (x.has(O)) return "[cycle]";
        if (x.add(O), Array.isArray(O)) {
          const re = O.map((ce) => A(ce, P + 1));
          return x.delete(O), re;
        }
        const G = {};
        for (const re of Object.keys(O).sort())
          G[re] = A(O[re], P + 1);
        return x.delete(O), G;
      }
      try {
        return JSON.stringify(A(I, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const y = j(() => v([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), m = j(() => c.value || n.configSchema || {}), k = j(() => v(n.currentConfig)), E = j(() => v([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function w() {
      const I = i.value || l.value !== null;
      h += 1, p = "", o.value = "", i.value = !1, a.value = I ? us : "", s.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    Ce(y, w, { flush: "sync" }), Ce(k, (I) => {
      if (p && I === p) {
        p = "";
        return;
      }
      const x = i.value || l.value !== null;
      h += 1, i.value = !1, l.value = null, s.value = "", u.value = null, d.value = !1, x && (a.value = us);
    }, { flush: "sync" }), it(() => {
      h += 1;
    });
    function b(I, x) {
      return v(I) === v(x);
    }
    function C(I) {
      const x = m.value.properties;
      if (x && typeof x == "object" && !Array.isArray(x)) {
        const A = x[I];
        if (A && typeof A == "object" && !Array.isArray(A)) {
          const O = A.title;
          if (typeof O == "string" && O.trim()) return O.trim();
        }
      }
      return I.replace(/_/g, " ").replace(/^./, (A) => A.toUpperCase());
    }
    function S(I) {
      if (I === void 0) return "Not set";
      if (typeof I == "string") return I || "Empty";
      if (Array.isArray(I)) return `${I.length} item${I.length === 1 ? "" : "s"}`;
      if (I && typeof I == "object") {
        const x = I, A = x.properties && typeof x.properties == "object" && !Array.isArray(x.properties) ? Object.keys(x.properties) : [];
        if (x.type === "object" || A.length) {
          const O = Array.isArray(x.required) ? x.required.length : 0;
          return `${A.length} field${A.length === 1 ? "" : "s"}${O ? ` · ${O} required` : ""}`;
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
    const V = j(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((I) => ({
      key: I,
      label: C(I),
      before: n.currentConfig[I],
      after: l.value?.[I],
      changed: !b(n.currentConfig[I], l.value?.[I])
    })));
    function T(I, x = 0) {
      if (!I || typeof I != "object" || Array.isArray(I) || x > 12) return x > 12;
      const A = I;
      if (A.picker != null || A.class != null) return !0;
      const O = A.properties;
      return O && typeof O == "object" && !Array.isArray(O) && Object.values(O).some((P) => T(P, x + 1)) || T(A.items, x + 1) ? !0 : T(A.additionalProperties, x + 1);
    }
    function D(I, x, A) {
      const O = A && typeof A == "object" && !Array.isArray(A) ? A : {};
      if (!(O.type === "object" || !!O.properties && typeof O.properties == "object" && !Array.isArray(O.properties)) || !I || typeof I != "object" || Array.isArray(I) || !x || typeof x != "object" || Array.isArray(x)) return x;
      const G = O.properties && typeof O.properties == "object" && !Array.isArray(O.properties) ? O.properties : {}, re = { ...I };
      for (const [ce, J] of Object.entries(x)) {
        const ne = G[ce] ?? (O.additionalProperties && typeof O.additionalProperties == "object" ? O.additionalProperties : void 0);
        re[ce] = D(re[ce], J, ne);
      }
      return re;
    }
    function R(I) {
      const x = m.value.properties, A = x && typeof x == "object" && !Array.isArray(x) ? x : {};
      if (!Object.keys(A).length) return { ...n.currentConfig, ...I };
      const O = {};
      for (const [P, G] of Object.entries(I)) {
        const re = A[P], ce = re && typeof re == "object" && !Array.isArray(re) ? re : {};
        T(ce) || (O[P] = G);
      }
      return D(n.currentConfig, O, m.value);
    }
    async function B() {
      const I = o.value.trim();
      if (!I || i.value) return;
      i.value = !0;
      const x = ++h, A = E.value;
      a.value = "", d.value = !1;
      const O = await T3({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: I,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (x === h) {
        if (A !== E.value) {
          i.value = !1, l.value = null, s.value = "", a.value = us;
          return;
        }
        if (i.value = !1, !M3(O)) {
          a.value = O.error, l.value = null, s.value = "";
          return;
        }
        O.configSchema && (c.value = O.configSchema), l.value = R(O.config), s.value = O.notes || "";
      }
    }
    function M() {
      l.value = null, s.value = "", a.value = "";
    }
    function q() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const I = { ...l.value };
      p = v(I), r("accept", I), l.value = null, s.value = "", d.value = !0;
    }
    function $() {
      if (!u.value) return;
      const I = { ...u.value };
      p = v(I), r("undo", I), u.value = null, d.value = !1;
    }
    return (I, x) => (_(), N("section", A3, [
      g("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, O3),
      g("div", R3, [
        L(f(ol), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": x[0] || (x[0] = (A) => o.value = A),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            Xe(Te(B, ["meta", "prevent"]), ["enter"]),
            Xe(Te(B, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        L(f(ve), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || i.value,
          loading: i.value,
          onClick: B
        }, {
          default: ie(() => [
            i.value ? Z("", !0) : (_(), le(f(ae), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            g("span", null, X(i.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      a.value ? (_(), le(f(We), {
        key: 0,
        class: "wf-config-assist__error",
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          he(X(a.value), 1)
        ]),
        _: 1
      })) : Z("", !0),
      l.value ? (_(), N("div", D3, [
        g("div", P3, [
          x[1] || (x[1] = g("strong", null, "Review drafted settings", -1)),
          g("span", null, X(V.value.filter((A) => A.changed).length) + " changed", 1)
        ]),
        s.value ? (_(), N("p", L3, X(s.value), 1)) : Z("", !0),
        g("dl", V3, [
          (_(!0), N(ue, null, Ie(V.value, (A) => (_(), N("div", {
            key: A.key,
            class: xe({ "is-unchanged": !A.changed })
          }, [
            g("dt", null, X(A.label), 1),
            g("dd", null, [
              A.changed ? (_(), N("span", B3, X(S(A.before)), 1)) : Z("", !0),
              g("span", z3, X(S(A.after)), 1)
            ])
          ], 2))), 128))
        ]),
        g("div", F3, [
          L(f(ve), {
            class: "wf-config-assist__accept",
            onClick: q
          }, {
            default: ie(() => [...x[2] || (x[2] = [
              he("Accept", -1)
            ])]),
            _: 1
          }),
          L(f(ve), {
            severity: "secondary",
            text: "",
            onClick: M
          }, {
            default: ie(() => [...x[3] || (x[3] = [
              he("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? (_(), le(f(We), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: ie(() => [
          x[5] || (x[5] = g("span", null, "Draft applied. You can edit every field below.", -1)),
          L(f(ve), {
            severity: "secondary",
            outlined: "",
            onClick: $
          }, {
            default: ie(() => [...x[4] || (x[4] = [
              he("Undo", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })) : Z("", !0)
    ]));
  }
});
function kr(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function H3(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function rv(e, t = !1) {
  const n = [];
  function r(o, i = "", a = 0) {
    if (a > 10) return;
    const s = kr(o), l = kr(s.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = kr(u), h = i ? `${i}.${c}` : c, p = H3(d), v = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      p === "array" ? t && n.push({ path: h, label: v, type: p }) : p === "unknown" && Object.keys(kr(d.properties)).length ? r(d, h, a + 1) : t || n.push({ path: h, label: v, type: p });
    }
  }
  return r(e), n;
}
function Md(e) {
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
function U3(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function q3(e, t, n = "output") {
  const r = e.field.trim();
  if (!r) return "";
  const o = `${n}.${r}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const i = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!i) return "";
  const a = e.value.trim();
  if (!a) return "";
  const s = t === "number" && Number.isFinite(Number(a)) ? String(Number(a)) : U3(a);
  return `${o} ${i} ${s}`;
}
function W3(e, t = "output") {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = e.trim().match(new RegExp(`^${n}\\.([A-Za-z_][\\w.]*)\\s*(==|!=|>=|<=|>|<)\\s*(.+)$`));
  if (!r) return null;
  const [, o, i, a] = r;
  if ((i === "==" || i === "!=") && (a === "true" || a === "false"))
    return { field: o, operator: a === "true" === (i === "==") ? "truthy" : "falsy", value: "" };
  const s = { "==": "eq", "!=": "neq", ">": "gt", ">=": "gte", "<": "lt", "<=": "lte" }[i];
  if (!s) return null;
  let l = a.trim();
  return (l.startsWith("'") && l.endsWith("'") || l.startsWith('"') && l.endsWith('"')) && (l = l.slice(1, -1)), { field: o, operator: s, value: l };
}
const G3 = ["aria-label"], Y3 = {
  key: 0,
  class: "wf-predicate-row"
}, j3 = { key: 0 }, X3 = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, K3 = { class: "wf-predicate-advanced" }, Td = /* @__PURE__ */ be({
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
    const n = e, r = t, o = j(() => rv(n.schema)), i = K({ field: "", operator: "eq", value: "" }), a = K(!0), s = K("");
    let l = !1;
    const c = j(() => o.value.find((b) => b.path === i.value.field)), u = j(() => Md(c.value?.type || "unknown")), d = j(() => i.value.operator !== "truthy" && i.value.operator !== "falsy"), h = j(() => c.value?.type === "number" ? "number" : "text"), p = j(() => {
      const b = Number(i.value.value);
      return i.value.value.trim() !== "" && Number.isFinite(b) ? b : null;
    });
    function v(b) {
      s.value = b || "";
      const C = W3(b || "", n.root);
      C && o.value.some((S) => S.path === C.field) ? (i.value = C, a.value = !0) : (i.value = { field: "", operator: "eq", value: "" }, a.value = !b);
    }
    Ce(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      v(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function y(b) {
      l = !0, s.value = b, r("update:modelValue", b);
    }
    function m() {
      const b = q3(i.value, c.value?.type || "unknown", n.root);
      y(b);
    }
    function k(b) {
      i.value.value = b == null ? "" : String(b), m();
    }
    function E(b) {
      i.value.field = b || "";
      const C = Md(c.value?.type || "unknown").map((S) => S.value);
      C.includes(i.value.operator) || (i.value.operator = C[0] || "eq"), i.value.value = "", m();
    }
    function w(b) {
      b && (i.value.operator = b, m());
    }
    return (b, C) => (_(), N("section", {
      class: xe(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (_(), N("div", Y3, [
        g("label", null, [
          C[4] || (C[4] = g("span", null, "Field", -1)),
          L(f(Tt), {
            "model-value": i.value.field || null,
            options: o.value,
            "option-label": "label",
            "option-value": "path",
            placeholder: "Choose a field…",
            "aria-label": "Condition field",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "options"])
        ]),
        g("label", null, [
          C[5] || (C[5] = g("span", null, "Check", -1)),
          L(f(Tt), {
            "model-value": i.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !i.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": w
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (_(), N("label", j3, [
          C[6] || (C[6] = g("span", null, "Value", -1)),
          h.value === "number" ? (_(), le(f(_o), {
            key: 0,
            "model-value": p.value,
            disabled: !i.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": k
          }, null, 8, ["model-value", "disabled"])) : (_(), le(f(ot), {
            key: 1,
            modelValue: i.value.value,
            "onUpdate:modelValue": C[0] || (C[0] = (S) => i.value.value = S),
            disabled: !i.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: m
          }, null, 8, ["modelValue", "disabled"]))
        ])) : Z("", !0)
      ])) : (_(), N("p", X3, "Connect a step with declared output fields to build this visually.")),
      L(f(Zg), {
        collapsed: a.value,
        "onUpdate:collapsed": C[3] || (C[3] = (S) => a.value = S),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ie(() => [
          g("div", K3, [
            L(f(ot), {
              modelValue: s.value,
              "onUpdate:modelValue": C[1] || (C[1] = (S) => s.value = S),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: C[2] || (C[2] = (S) => y(s.value.trim()))
            }, null, 8, ["modelValue"]),
            C[7] || (C[7] = g("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, G3));
  }
}), Z3 = { class: "wf-panel-hint" }, J3 = { class: "wf-panel-hint" }, Q3 = { class: "wf-panel-hint" }, eP = { class: "wf-panel-hint" }, tP = { class: "wf-panel-hint" }, nP = { class: "wf-panel-hint" }, oP = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, rP = /* @__PURE__ */ be({
  __name: "LogicNodePanel",
  props: {
    workflowId: {},
    node: {},
    upstreamSchema: {},
    combineBranchConflict: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.node?.config || {}), i = K("");
    Ce(() => n.node?.id, () => {
      n.node?.kind === "branch" && (i.value = N3(o.value));
    }, { immediate: !0 });
    function a() {
      r("update-node", { config: I3(o.value, i.value) });
    }
    function s(I) {
      i.value = I, a();
    }
    function l(I) {
      s(typeof I.predicate == "string" ? I.predicate : "");
    }
    const c = K(""), u = K(0);
    Ce(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const I = Number(o.value.max_iterations);
      u.value = Number.isFinite(I) && I > 0 ? I : 0;
    }, { immediate: !0 });
    function d() {
      const I = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? I.max_iterations = Math.round(u.value) : delete I.max_iterations, r("update-node", { config: I });
    }
    function h(I) {
      const x = Number(I);
      u.value = Number.isFinite(x) ? x : 0, d();
    }
    function p(I) {
      c.value = I, d();
    }
    const v = K(""), y = K(8), m = K(!1), k = j(() => rv(n.upstreamSchema, !0)), E = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    Ce(() => n.node?.id, () => {
      if (!Lr(n.node?.kind)) return;
      const I = w3(n.node?.kind, o.value);
      v.value = I.sourceKey, y.value = I.batchSize, m.value = I.continueOnError;
    }, { immediate: !0 });
    function w() {
      r("update-node", b3(o.value, {
        sourceKey: v.value,
        batchSize: y.value,
        continueOnError: m.value
      }));
    }
    function b(I) {
      v.value = I || "", w();
    }
    function C(I) {
      m.value = I, w();
    }
    function S(I) {
      const x = Number(I);
      y.value = Math.max(1, Math.round(Number.isFinite(x) ? x : 1)), w();
    }
    const V = K("wait_all"), T = K("object"), D = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], R = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    Ce(() => n.node?.id, () => {
      li(n.node?.kind) && (V.value = XN(n.node?.kind, o.value), T.value = KN(o.value));
    }, { immediate: !0 });
    const B = j(
      () => V.value === "wait_all" && n.combineBranchConflict ? QN(n.combineBranchConflict) : ""
    );
    function M() {
      r("update-node", ZN(o.value, V.value, T.value));
    }
    function q(I) {
      I && (V.value = I, M());
    }
    function $(I) {
      I && (T.value = I, M());
    }
    return (I, x) => e.node.kind === "branch" ? (_(), N(ue, { key: 0 }, [
      x[1] || (x[1] = g("p", { class: "wf-panel-hint" }, [
        he("Set the condition, then connect "),
        g("strong", null, "True"),
        he(" and "),
        g("strong", null, "False"),
        he(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      x[2] || (x[2] = g("div", { class: "wf-panel-label" }, "Condition", -1)),
      L(Td, {
        "model-value": i.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": s
      }, null, 8, ["model-value", "schema"]),
      L(ov, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: i.value },
        "upstream-schema": e.upstreamSchema,
        onAccept: l,
        onUndo: l
      }, null, 8, ["workflow-id", "reset-key", "current-config", "upstream-schema"]),
      x[3] || (x[3] = g("div", {
        class: "wf-branch-outcomes",
        "aria-label": "Condition outcomes"
      }, [
        g("p", null, [
          g("strong", null, "True"),
          g("span", null, "runs when the condition matches")
        ]),
        g("p", null, [
          g("strong", null, "False"),
          g("span", null, "runs when it does not")
        ])
      ], -1))
    ], 64)) : e.node.kind === "cycle" ? (_(), N(ue, { key: 1 }, [
      x[4] || (x[4] = g("p", { class: "wf-panel-hint" }, [
        he("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        g("strong", null, "each pass"),
        he(" port; the "),
        g("strong", null, "when done"),
        he(" port continues after the loop.")
      ], -1)),
      x[5] || (x[5] = g("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      L(Td, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value", "schema"]),
      g("p", Z3, X(f(k3)), 1),
      x[6] || (x[6] = g("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      L(f(_o), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value"]),
      g("p", J3, X(f(_3)), 1)
    ], 64)) : f(Lr)(e.node.kind) ? (_(), N(ue, { key: 2 }, [
      g("p", Q3, X(f($3)), 1),
      x[7] || (x[7] = g("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      k.value.length ? (_(), le(f(Tt), {
        key: 0,
        "model-value": v.value || null,
        options: k.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": b
      }, null, 8, ["model-value", "options"])) : (_(), le(f(ot), {
        key: 1,
        modelValue: v.value,
        "onUpdate:modelValue": x[0] || (x[0] = (A) => v.value = A),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: w
      }, null, 8, ["modelValue"])),
      x[8] || (x[8] = g("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      x[9] || (x[9] = g("div", { class: "wf-panel-label" }, "Batch size", -1)),
      L(f(_o), {
        "model-value": y.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": S
      }, null, 8, ["model-value"]),
      g("p", eP, X(f(E3)), 1),
      x[10] || (x[10] = g("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      L(f(Tt), {
        "model-value": m.value,
        options: E,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": C
      }, null, 8, ["model-value"]),
      g("p", tP, X(m.value ? f(x3) : f(C3)), 1)
    ], 64)) : f(li)(e.node.kind) ? (_(), N(ue, { key: 3 }, [
      x[11] || (x[11] = g("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      x[12] || (x[12] = g("div", { class: "wf-panel-label" }, "When to continue", -1)),
      L(f(Tt), {
        "model-value": V.value,
        options: D,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": q
      }, null, 8, ["model-value"]),
      g("p", nP, X(V.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      B.value ? (_(), N("p", oP, [
        L(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        he(" " + X(B.value), 1)
      ])) : Z("", !0),
      x[13] || (x[13] = g("div", { class: "wf-panel-label" }, "Combine as", -1)),
      L(f(Tt), {
        "model-value": T.value,
        options: R,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": $
      }, null, 8, ["model-value"]),
      x[14] || (x[14] = g("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : Z("", !0);
  }
}), iP = { class: "fm-top" }, aP = {
  key: 0,
  class: "fm-note"
}, sP = {
  key: 1,
  class: "fm-err"
}, lP = {
  key: 2,
  class: "fm-armbar"
}, uP = {
  key: 3,
  class: "fm-contract-missing"
}, cP = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, dP = {
  key: 5,
  class: "fm-cols"
}, fP = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, hP = { class: "fm-col-hd" }, pP = { class: "fm-pills" }, vP = ["aria-expanded", "aria-label", "onClick"], mP = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, gP = ["title", "onClick", "onDragstart"], yP = { class: "fm-pill-name" }, wP = { class: "fm-pill-type" }, bP = {
  key: 0,
  class: "fm-empty"
}, kP = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, _P = { class: "fm-col-hd" }, $P = { class: "fm-raw" }, EP = ["value", "placeholder"], xP = {
  key: 1,
  class: "fm-rows"
}, CP = {
  key: 0,
  class: "fm-empty"
}, SP = ["data-test", "onDragover", "onDragleave", "onDrop"], NP = ["aria-label", "onClick"], IP = { class: "fm-row-name" }, MP = {
  key: 0,
  class: "fm-req"
}, TP = { class: "fm-row-type" }, AP = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, OP = {
  key: 0,
  class: "fm-simple-row"
}, RP = ["value", "aria-label", "onChange"], DP = { value: "" }, PP = ["value"], LP = ["aria-label", "onClick"], VP = {
  key: 1,
  class: "fm-row-body"
}, BP = ["value", "aria-label", "onChange"], zP = {
  key: 0,
  value: "skip"
}, FP = ["onClick"], HP = ["value", "placeholder", "aria-label", "onInput"], UP = ["value", "placeholder", "aria-label", "onInput"], qP = ["aria-label", "onClick"], WP = {
  key: 2,
  class: "fm-empty"
}, GP = /* @__PURE__ */ be({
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
    const n = e, r = t, o = K([]), i = K(!1), a = K(""), s = K(null), l = K({}), c = K(null), u = K(!1), d = K(!1), h = j(() => n.sourceRoot || "output"), p = j(() => Kh(n.sourceSchema, h.value)), v = j(() => o2(n.sourceSchema, h.value)), y = j(() => p.value.length ? p.value : v.value ? [v.value] : []), m = j(() => Wo(n.targetSchema)), k = j(() => m.value.length > 0), E = j(() => !!s.value), w = j(() => {
      const H = /* @__PURE__ */ new Map(), z = (F) => F.forEach((Q) => {
        H.set(Q.expr, Q), Q.children.length && z(Q.children);
      });
      return z(y.value), H;
    }), b = j(() => {
      const H = [], z = (F) => {
        for (const Q of F)
          H.push(Q), Q.expandable && l.value[Q.path] && z(Q.children);
      };
      return z(y.value), H;
    }), C = j(() => {
      const H = [], z = (F) => F.forEach((Q) => {
        H.push(Q), z(Q.children);
      });
      return z(y.value), H;
    }), S = j(() => i.value ? a.value.trim() ? [] : m.value.filter((H) => H.required).map((H) => H.title || H.key) : Sl(m.value, o.value)), V = j(() => i.value ? "" : a2(m.value, o.value)), T = j(() => Qn(n.targetSchema)), D = j(() => T.value ? !k.value && !i.value ? "No mapping needed" : k.value ? V.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), R = j(() => !!V.value || !T.value), B = j(() => d.value ? "" : i.value ? a.value.trim() : Os(o.value));
    function M() {
      if (s.value = null, d.value = !1, !k.value) {
        a.value = Il(n.modelValue), i.value = a.value !== "", o.value = [];
        return;
      }
      const H = Rs(n.targetSchema, n.modelValue), z = (n.modelValue || "").trim() ? [] : Jh(n.sourceSchema, n.targetSchema, h.value), F = new Map(z.map((Q) => [Q.key, Q]));
      o.value = H.rows.map((Q) => F.get(Q.key) || Q), d.value = z.length > 0, a.value = H.raw, i.value = H.raw !== "";
    }
    Ce(() => n.resetKey, M, { immediate: !0 }), Ce(B, (H) => r("update:modelValue", H)), Ce(S, (H) => r("update:missing", H), { immediate: !0 });
    function q(H) {
      return o.value.find((z) => z.key === H) || { key: H, mode: "skip", value: "" };
    }
    function $(H) {
      return (H.mode === "expr" || H.mode === "static") && (H.value ?? "") !== "";
    }
    function I(H) {
      const z = q(H.key);
      if (z.mode !== "expr" || !z.value) return "neutral";
      const F = w.value.get(z.value.trim());
      return F ? s2(F.type, H.type) : "neutral";
    }
    function x(H) {
      s.value = s.value === H ? null : H;
    }
    function A(H) {
      l.value = { ...l.value, [H]: !l.value[H] };
    }
    function O(H, z) {
      d.value = !1, o.value = o.value.map((F) => F.key === H ? { ...F, mode: "expr", value: z } : F);
    }
    function P(H) {
      s.value && (O(H, s.value), s.value = null);
    }
    function G(H, z) {
      z ? O(H, z) : J(H), s.value = null;
    }
    function re(H, z) {
      d.value = !1, o.value = o.value.map((F) => F.key === H ? { ...F, mode: z } : F);
    }
    function ce(H, z) {
      d.value = !1, o.value = o.value.map((F) => F.key === H ? { ...F, value: z } : F);
    }
    function J(H) {
      d.value = !1;
      const z = m.value.find((F) => F.key === H);
      o.value = o.value.map((F) => F.key === H ? { key: H, mode: z?.required ? "static" : "skip", value: "", type: F.type } : F), s.value = null;
    }
    function ne(H, z) {
      H.dataTransfer && (H.dataTransfer.setData("text/plain", z), H.dataTransfer.effectAllowed = "copy"), s.value = z;
    }
    function ee(H, z) {
      H.preventDefault(), c.value = z;
    }
    function Y(H) {
      c.value === H && (c.value = null);
    }
    function W(H, z) {
      H.preventDefault();
      const F = H.dataTransfer?.getData("text/plain") || s.value;
      F && (O(z, F), s.value = null), c.value = null;
    }
    function U() {
      d.value = !1, a.value = Os(o.value), i.value = !0, s.value = null;
    }
    function se() {
      const H = Rs(n.targetSchema, a.value);
      o.value = H.rows, H.raw === "" && (i.value = !1);
    }
    function ge(H) {
      a.value = H.target.value;
    }
    function Me(H) {
      H.key === "Escape" && s.value && (s.value = null, H.stopPropagation());
    }
    function ye(H) {
      if (H.mode === "static" && H.value) return `Fixed value: ${H.value}`;
      if (H.mode === "expr" && H.value) {
        const z = `${h.value}.`;
        return H.value.startsWith(z) ? `From ${H.value.slice(z.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const ke = j(() => `{ field: ${h.value}.value }`);
    return (H, z) => (_(), N("div", {
      class: xe(["fm", { "fm--armed": E.value }]),
      onKeydown: Me
    }, [
      g("div", iP, [
        g("span", {
          class: xe(["fm-status", R.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          L(f(ae), {
            icon: R.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          g("span", null, X(D.value), 1)
        ], 2),
        e.showAssist && T.value ? (_(), N("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: z[0] || (z[0] = (F) => e.assistPending ? r("cancel-assist") : r("assist"))
        }, [
          L(f(ae), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          g("span", null, X(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : Z("", !0)
      ]),
      e.assistPending ? (_(), N("p", aP, "Drafting a field mapping…")) : e.assistError ? (_(), N("p", sP, [
        L(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        he(" " + X(e.assistError), 1)
      ])) : Z("", !0),
      E.value ? (_(), N("div", lP, [
        L(f(ae), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        g("span", null, [
          z[2] || (z[2] = he("Mapping ", -1)),
          g("code", null, X(s.value), 1),
          z[3] || (z[3] = he(" — pick a target field, or press Esc.", -1))
        ])
      ])) : Z("", !0),
      e.simple && !T.value ? (_(), N("div", uP, [
        L(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        z[4] || (z[4] = g("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !k.value && !i.value ? (_(), N("p", cP, " This step takes no input fields, so the connection passes through without a mapping. ")) : (_(), N("div", dP, [
        g("section", fP, [
          g("div", hP, X(e.sourceTitle || "From"), 1),
          g("div", pP, [
            (_(!0), N(ue, null, Ie(b.value, (F) => (_(), N("div", {
              key: F.expr,
              class: "fm-pill-row",
              style: Ge({ "--fm-depth": `${F.depth * 14}px` })
            }, [
              F.expandable ? (_(), N("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[F.path],
                "aria-label": `Expand ${F.name}`,
                onClick: (Q) => A(F.path)
              }, [
                L(f(ae), {
                  icon: l.value[F.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, vP)) : (_(), N("span", mP)),
              g("button", {
                type: "button",
                class: xe(["fm-pill", { "is-sel": s.value === F.expr }]),
                draggable: "true",
                title: F.description || F.expr,
                onClick: (Q) => x(F.expr),
                onDragstart: (Q) => ne(Q, F.expr)
              }, [
                g("span", yP, X(F.name), 1),
                g("span", wP, X(F.type), 1)
              ], 42, gP)
            ], 4))), 128)),
            b.value.length ? Z("", !0) : (_(), N("p", bP, " No fields are available from the previous step yet. "))
          ])
        ]),
        g("section", kP, [
          g("div", _P, X(e.targetTitle || "To"), 1),
          i.value && (!e.simple || u.value) ? (_(), N(ue, { key: 0 }, [
            g("label", $P, [
              z[5] || (z[5] = g("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              g("textarea", {
                class: "fm-raw-input",
                value: a.value,
                rows: "4",
                spellcheck: "false",
                placeholder: ke.value,
                "aria-label": "Mapping expression",
                onInput: ge
              }, null, 40, EP)
            ]),
            z[6] || (z[6] = g("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : i.value ? (_(), N("p", WP, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (_(), N("div", xP, [
            m.value.length ? Z("", !0) : (_(), N("p", CP, "This target takes no input — nothing to map.")),
            (_(!0), N(ue, null, Ie(m.value, (F) => (_(), N("div", {
              key: F.key,
              class: xe(["fm-row", {
                "fm-row--needed": F.required && S.value.includes(F.title || F.key),
                "is-drop": c.value === F.key,
                "is-mapped": $(q(F.key))
              }]),
              "data-test": `fm-row-${F.key}`,
              onDragover: (Q) => ee(Q, F.key),
              onDragleave: (Q) => Y(F.key),
              onDrop: (Q) => W(Q, F.key)
            }, [
              g("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": E.value ? `Map ${s.value} into ${F.title}` : F.title,
                onClick: (Q) => P(F.key)
              }, [
                g("span", IP, X(F.title), 1),
                F.required ? (_(), N("span", MP, "required")) : Z("", !0),
                g("span", TP, X(F.type || "any"), 1),
                I(F) === "mismatch" ? (_(), N("span", AP, "type?")) : Z("", !0),
                E.value ? (_(), le(f(ae), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : Z("", !0)
              ], 8, NP),
              e.simple && !u.value ? (_(), N("div", OP, [
                g("select", {
                  class: "fm-simple-value",
                  value: q(F.key).mode === "expr" ? q(F.key).value : "",
                  "aria-label": `Choose a source field for ${F.title}`,
                  onChange: (Q) => G(F.key, Q.target.value)
                }, [
                  g("option", DP, X(ye(q(F.key))), 1),
                  (_(!0), N(ue, null, Ie(C.value, (Q) => (_(), N("option", {
                    key: Q.expr,
                    value: Q.expr
                  }, X(Q.name), 9, PP))), 128))
                ], 40, RP),
                $(q(F.key)) ? (_(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${F.title}`,
                  title: "Clear",
                  onClick: (Q) => J(F.key)
                }, [
                  L(f(ae), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, LP)) : Z("", !0)
              ])) : (_(), N("div", VP, [
                g("select", {
                  class: "fm-mode",
                  value: q(F.key).mode,
                  "aria-label": `How to fill ${F.title}`,
                  onChange: (Q) => re(F.key, Q.target.value)
                }, [
                  z[7] || (z[7] = g("option", { value: "expr" }, "Field / expression", -1)),
                  z[8] || (z[8] = g("option", { value: "static" }, "Fixed value", -1)),
                  F.required ? Z("", !0) : (_(), N("option", zP, "Leave empty"))
                ], 40, BP),
                q(F.key).mode === "skip" ? (_(), N("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (Q) => P(F.key)
                }, X(E.value ? "Drop it here" : "Left empty"), 9, FP)) : q(F.key).mode === "static" ? (_(), N("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: q(F.key).value,
                  placeholder: F.description || "value",
                  "aria-label": `${F.title} fixed value`,
                  onInput: (Q) => ce(F.key, Q.target.value)
                }, null, 40, HP)) : (_(), N("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: q(F.key).value,
                  placeholder: s.value || `${h.value}.field`,
                  "aria-label": `${F.title} expression`,
                  onInput: (Q) => ce(F.key, Q.target.value)
                }, null, 40, UP)),
                $(q(F.key)) ? (_(), N("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${F.title}`,
                  title: "Clear",
                  onClick: (Q) => J(F.key)
                }, [
                  L(f(ae), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, qP)) : Z("", !0)
              ]))
            ], 42, SP))), 128))
          ]))
        ])
      ])),
      e.simple && (k.value || i.value) ? (_(), N("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: z[1] || (z[1] = (F) => u.value = !u.value)
      }, X(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : k.value && !i.value ? (_(), N("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: U
      }, " Write the whole expression myself ")) : k.value && i.value ? (_(), N("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: se
      }, " Back to fields ")) : Z("", !0),
      e.simple && u.value && k.value && !i.value ? (_(), N("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: U
      }, " Edit the complete expression ")) : Z("", !0),
      e.simple && u.value && k.value && i.value ? (_(), N("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: se
      }, " Back to field mapping ")) : Z("", !0)
    ], 34));
  }
}), vi = "The assistant couldn’t generate a mapping.", iv = 11e4;
function av(e) {
  if (of(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? Rn(t, e instanceof Error && e.message ? e.message : vi) : e instanceof Error && e.message ? e.message : vi;
}
async function YP(e, t, n, r, o = {}, i) {
  try {
    const a = {
      edge: {
        source_id: t.source_id,
        target_id: t.target_id,
        transform: t.transform || ""
      },
      upstream_schema: n ?? null,
      downstream_schema: r ?? null
    };
    o.upstreamSample !== void 0 && (a.upstream_sample = o.upstreamSample), o.downstreamSample !== void 0 && (a.downstream_sample = o.downstreamSample);
    const { data: s } = await Jn.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, a, { timeout: iv, signal: i });
    return s && s.success === !1 ? { error: Rn(s, vi) } : s && typeof s.transform == "string" ? { transform: s.transform } : { error: "The assistant returned no mapping." };
  } catch (a) {
    return { error: av(a) };
  }
}
async function jP(e, t, n, r, o, i, a, s = {}, l) {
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
      available_steps: a
    };
    s.upstreamSample !== void 0 && (c.upstream_sample = s.upstreamSample), s.downstreamSample !== void 0 && (c.downstream_sample = s.downstreamSample);
    const { data: u } = await Jn.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: iv, signal: l });
    return u && u.success === !1 ? { error: Rn(u, vi) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: av(c) };
  }
}
function XP(e) {
  return "transform" in e && typeof e.transform == "string";
}
function KP(e) {
  return "kind" in e;
}
const ZP = { class: "wf-edge-route" }, JP = ["title"], QP = ["title"], e4 = { class: "wf-panel-foot" }, t4 = /* @__PURE__ */ be({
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
    const n = e, r = t, o = K(""), i = K(null), a = K(0);
    let s = null;
    function l() {
      s?.abort(), s = null, i.value = null;
    }
    Ce(() => n.edge?.id, () => {
      l(), o.value = n.edge?.transform || "", i.value = null;
    }, { immediate: !0 });
    const c = j(() => `${n.edge?.id || ""}:${a.value}`);
    function u(v) {
      o.value = v, r("update-edge", { transform: v });
    }
    async function d(v) {
      try {
        const y = await Qd(n.workflowId, 5);
        for (const m of y) {
          const k = await nf(n.workflowId, m.run_id, v), E = Bg(k);
          if (E != null) return E;
        }
      } catch {
      }
      return null;
    }
    async function h() {
      if (!n.edge) return;
      l();
      const v = new AbortController(), y = n.edge.id;
      s = v, i.value = { kind: "loading" };
      const m = await d(n.edge.source_id);
      if (v.signal.aborted || s !== v || n.edge.id !== y) return;
      const k = await YP(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        m != null ? { upstreamSample: m } : {},
        v.signal
      );
      v.signal.aborted || s !== v || n.edge.id !== y || (s = null, XP(k) ? (o.value = k.transform, r("update-edge", { transform: k.transform }), i.value = null, a.value++) : i.value = { kind: "error", message: k.error });
    }
    function p() {
      l();
    }
    return it(l), (v, y) => (_(), N(ue, null, [
      y[2] || (y[2] = g("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        g("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      g("h3", ZP, [
        g("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, X(e.sourceTitle || "Previous step"), 9, JP),
        L(f(ae), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        g("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, X(e.targetTitle || "Next step"), 9, QP)
      ]),
      y[3] || (y[3] = g("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      y[4] || (y[4] = g("div", { class: "wf-panel-label" }, "Data", -1)),
      L(GP, {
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
        onAssist: h,
        onCancelAssist: p
      }, null, 8, ["source-schema", "target-schema", "source-title", "target-title", "model-value", "reset-key", "assist-pending", "assist-error"]),
      y[5] || (y[5] = g("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      g("div", e4, [
        L(f(ve), {
          severity: "danger",
          onClick: y[0] || (y[0] = (m) => r("remove-edge"))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            y[1] || (y[1] = g("span", null, "Delete connection", -1))
          ]),
          _: 1
        })
      ])
    ], 64));
  }
}), n4 = { class: "wf-panel-hdr wf-panel-hdr--note" }, o4 = { class: "wf-panel-hdr-kind" }, r4 = { class: "wf-sr-only" }, i4 = { class: "wf-panel-foot" }, a4 = /* @__PURE__ */ be({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.note?.kind === "frame"), i = [...El], a = j({
      get: () => n.note?.color || "amber",
      set: (l) => r("update-note", { color: l })
    }), s = K("");
    return Ce(() => n.note?.id, () => {
      s.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (_(), N(ue, null, [
      g("div", n4, [
        g("span", o4, X(o.value ? "Frame" : "Note"), 1)
      ]),
      L(f(zr), {
        modelValue: a.value,
        "onUpdate:modelValue": c[0] || (c[0] = (u) => a.value = u),
        class: "wf-note-colors",
        options: i,
        "option-label": "key",
        "option-value": "key",
        "aria-label": o.value ? "Frame color" : "Note color"
      }, {
        option: ie(({ option: u }) => [
          g("span", {
            class: xe(["wf-note-color-dot", f(xl)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          g("span", r4, X(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (_(), N(ue, { key: 0 }, [
        c[7] || (c[7] = g("div", { class: "wf-panel-label" }, "Title", -1)),
        L(f(ot), {
          modelValue: s.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => s.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => r("update-note", { text: s.value })),
          onKeydown: c[3] || (c[3] = Xe((u) => r("update-note", { text: s.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = g("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (_(), N(ue, { key: 1 }, [
        L(f(ol), {
          modelValue: s.value,
          "onUpdate:modelValue": c[4] || (c[4] = (u) => s.value = u),
          class: "wf-textarea",
          rows: "6",
          placeholder: "Write a note… markdown supported",
          "aria-label": "Note text",
          onChange: c[5] || (c[5] = (u) => r("update-note", { text: s.value }))
        }, null, 8, ["modelValue"]),
        c[9] || (c[9] = g("p", { class: "wf-panel-hint" }, "Markdown supported — headings, lists, links, and code.", -1))
      ], 64)),
      g("div", i4, [
        L(f(ve), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => r("remove-note"))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            g("span", null, "Delete " + X(o.value ? "frame" : "note"), 1)
          ]),
          _: 1
        })
      ])
    ], 64));
  }
});
function s4(e) {
  const t = bg(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const r = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [i, a] of Object.entries(n)) {
    const s = a && typeof a == "object" ? { ...a } : {};
    r.has(i) && (s.required = !0), o[i] = s;
  }
  return Object.keys(o).length ? o : void 0;
}
function l4(e) {
  const t = s4(e);
  return t ? { config_schema: t } : null;
}
const u4 = { class: "wf-panel" }, c4 = { class: "wf-panel-hdr-kind" }, d4 = { class: "wf-panel-how" }, f4 = { class: "wf-boundary-tag" }, h4 = { class: "wf-panel-hint" }, p4 = {
  key: 0,
  class: "wf-panel-hint"
}, v4 = { class: "wf-panel-label" }, m4 = {
  key: 0,
  class: "wf-panel-hint"
}, g4 = {
  key: 0,
  class: "wf-panel-label"
}, y4 = {
  key: 1,
  class: "wf-panel-hint"
}, w4 = { class: "wf-panel-hint" }, b4 = {
  key: 5,
  class: "wf-panel-foot"
}, k4 = { class: "wf-panel-hint wf-panel-pinned-note" }, _4 = {
  key: 6,
  class: "wf-panel-foot"
}, $4 = "wc-schema-form", Ad = /* @__PURE__ */ be({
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
    combineBranchConflict: {}
  },
  emits: ["update-node", "remove-node", "update-edge", "remove-edge", "update-note", "remove-note", "close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = j(() => n.node ? Vr(n.node.kind, n.node.ref) : null), i = K({});
    Ce(() => [n.node?.id, n.node?.config], () => {
      i.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function a(P) {
      i.value = P, r("update-node", { config: P });
    }
    const s = j(() => n.node?.kind === "block" && !!n.node.ref), l = j(() => n.node?.ref ? kg[n.node.ref]?.execution : void 0), c = j(() => s.value && ["function", "tool"].includes(l.value?.kind || "")), u = j(() => s.value && _g(n.node?.ref)), d = j(() => !n.node || !s.value ? null : l4(au(n.node.ref))), h = j(() => n.node?.ref === "kickside.inbox:block.review" && d.value?.config_schema.assignee?.readOnly === !0), p = j(() => h.value && typeof i.value.assignee == "string" && i.value.assignee !== ""), v = j(() => {
      const P = d.value;
      if (!P || !h.value) return P;
      const G = { ...P.config_schema };
      return delete G.assignee, { config_schema: G };
    });
    function y() {
      if (!p.value) return;
      const P = { ...i.value };
      delete P.assignee, a(P);
    }
    const m = j(() => n.node && s.value ? $g(n.node.ref) : void 0), k = j(() => Eg(v.value, "workflow-extension-node")), E = j(() => xg(v.value, "workflow-extension-node")), w = j(() => {
      const P = E.value && typeof E.value == "object" ? E.value.properties : null;
      return P && typeof P == "object" && !Array.isArray(P) ? Object.keys(P) : [];
    }), b = j(() => Object.fromEntries(
      w.value.filter((P) => i.value[P] !== void 0).map((P) => [P, i.value[P]])
    )), C = j(() => !!n.node && Js(n.node.kind)), S = j(() => !!n.node && (C.value || n.node.pinned === !0 || !!n.node.boundary)), V = j(() => n.node && C.value ? Cg[n.node.kind] : ""), T = j(() => {
      const P = i.value[V.value];
      return P && typeof P == "object" && !Array.isArray(P) ? P : { type: "object", properties: {} };
    }), D = j(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function R(P) {
      V.value && a({ ...i.value, [V.value]: P });
    }
    function B(P) {
      !n.node || !P || typeof P != "object" || Array.isArray(P) || a({ ...i.value, ...P });
    }
    function M(P) {
      if (!k.value || !P || typeof P != "object" || Array.isArray(P)) return;
      const G = k.value.key;
      G in P && a({ ...i.value, [G]: P[G] });
    }
    function q(P) {
      if (!n.node) return;
      const G = { ...i.value };
      for (const re of w.value) delete G[re];
      Object.assign(G, P), a(G);
    }
    const $ = j(() => {
      const P = i.value.flow_ref;
      return P && typeof P == "object" && !Array.isArray(P) ? String(P.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function I(P) {
      n.node && r("update-node", {
        title: P.title,
        config: {
          flow_ref: {
            kind: "flow",
            id: P.id,
            version: P.published_version
          }
        }
      });
    }
    const x = j(() => {
      const P = n.node?.kind;
      return P === "branch" || P === "cycle" || Lr(P) || li(P);
    }), A = K("");
    Ce(() => n.node?.id, () => {
      A.value = st(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function O() {
      const P = A.value.trim();
      n.node && P && P !== n.node.title && r("update-node", { title: P });
    }
    return (P, G) => (_(), N("aside", u4, [
      L(f(ve), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: G[0] || (G[0] = (re) => r("close"))
      }, {
        default: ie(() => [
          L(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && o.value ? (_(), N(ue, { key: 0 }, [
        g("div", {
          class: xe(["wf-panel-hdr", f(Kd)(o.value.hueVar)])
        }, [
          G[9] || (G[9] = g("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          g("span", c4, X(o.value.label), 1)
        ], 2),
        L(f(ot), {
          modelValue: A.value,
          "onUpdate:modelValue": G[1] || (G[1] = (re) => A.value = re),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: O,
          onKeydown: Xe(O, ["enter"])
        }, null, 8, ["modelValue"]),
        g("p", d4, X(o.value.blurb), 1),
        C.value ? (_(), N(ue, { key: 0 }, [
          g("div", f4, [
            L(f(ae), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            G[10] || (G[10] = g("span", null, "Workflow boundary · can’t be removed", -1))
          ]),
          L(rl, {
            mode: "schema",
            "model-value": T.value,
            "reset-key": e.node.id,
            surface: `workflow.boundary.${e.node.kind}`,
            label: D.value,
            onChange: R
          }, null, 8, ["model-value", "reset-key", "surface", "label"]),
          g("p", h4, X(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
        ], 64)) : Z("", !0),
        s.value ? (_(), N(ue, { key: 1 }, [
          h.value ? (_(), N(ue, { key: 0 }, [
            G[12] || (G[12] = g("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
            p.value ? (_(), N("p", p4, "This step has a saved assignee from an earlier version.")) : Z("", !0),
            p.value ? (_(), le(f(ve), {
              key: 1,
              severity: "secondary",
              text: "",
              onClick: y
            }, {
              default: ie(() => [...G[11] || (G[11] = [
                he("Use Flow runner", -1)
              ])]),
              _: 1
            })) : Z("", !0)
          ], 64)) : Z("", !0),
          m.value ? (_(), N(ue, { key: 1 }, [
            G[13] || (G[13] = g("div", { class: "wf-panel-label" }, "Configuration", -1)),
            L($r, {
              tag: m.value,
              schema: f(au)(e.node.ref),
              config: i.value,
              onChange: B
            }, null, 8, ["tag", "schema", "config"])
          ], 64)) : k.value ? (_(), N(ue, { key: 2 }, [
            g("div", v4, X(u.value ? "Fixed input overrides" : k.value.title || "Configuration"), 1),
            u.value ? (_(), N("p", m4, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Z("", !0),
            L($r, {
              tag: k.value.tag,
              schema: k.value.schema,
              config: i.value,
              attrs: { value: i.value },
              onChange: M
            }, null, 8, ["tag", "schema", "config", "attrs"])
          ], 64)) : Z("", !0),
          !m.value && E.value ? (_(), N(ue, { key: 3 }, [
            k.value ? Z("", !0) : (_(), N("div", g4, X(u.value ? "Fixed input overrides" : "Configuration"), 1)),
            u.value && !k.value ? (_(), N("p", y4, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : Z("", !0),
            L(ov, {
              "workflow-id": e.workflowId,
              "reset-key": e.node.id,
              "config-schema": E.value,
              "current-config": b.value,
              "upstream-schema": e.nodeUpstreamSchema,
              onAccept: q,
              onUndo: q
            }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
            L($r, {
              tag: $4,
              schema: E.value,
              config: i.value,
              onChange: B
            }, null, 8, ["schema", "config"])
          ], 64)) : Z("", !0)
        ], 64)) : Z("", !0),
        e.node && c.value && l.value ? (_(), le(g3, {
          key: e.node.id,
          node: e.node,
          execution: l.value,
          onUpdateNode: G[2] || (G[2] = (re) => r("update-node", re))
        }, null, 8, ["node", "execution"])) : Z("", !0),
        f(Zd)(e.node.kind) ? (_(), N(ue, { key: 3 }, [
          G[14] || (G[14] = g("div", { class: "wf-panel-label" }, "Workflow", -1)),
          L(t3, {
            "workflow-id": n.workflowId,
            "selected-id": $.value,
            "upstream-schema": n.nodeUpstreamSchema,
            onSelect: I
          }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
          g("p", w4, X(f(S3)), 1)
        ], 64)) : Z("", !0),
        x.value ? (_(), le(rP, {
          key: 4,
          "workflow-id": e.workflowId,
          node: e.node,
          "upstream-schema": e.nodeUpstreamSchema,
          "combine-branch-conflict": e.combineBranchConflict,
          onUpdateNode: G[3] || (G[3] = (re) => r("update-node", re))
        }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : Z("", !0),
        S.value ? (_(), N("div", b4, [
          g("p", k4, [
            L(f(ae), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            G[15] || (G[15] = g("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (_(), N("div", _4, [
          L(f(ve), {
            severity: "danger",
            outlined: "",
            onClick: G[4] || (G[4] = (re) => r("remove-node"))
          }, {
            default: ie(() => [
              L(f(ae), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              G[16] || (G[16] = g("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (_(), le(t4, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: G[5] || (G[5] = (re) => r("update-edge", re)),
        onRemoveEdge: G[6] || (G[6] = (re) => r("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (_(), le(a4, {
        key: 2,
        note: e.note,
        onUpdateNote: G[7] || (G[7] = (re) => r("update-note", re)),
        onRemoveNote: G[8] || (G[8] = (re) => r("remove-note"))
      }, null, 8, ["note"])) : Z("", !0)
    ]));
  }
}), E4 = {
  key: 0,
  class: "wf-sim-field"
}, x4 = {
  key: 1,
  class: "wf-sim-note"
}, C4 = /* @__PURE__ */ be({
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
    return (o, i) => (_(), le(f(Wt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": r
    }, {
      footer: ie(() => [
        L(f(ve), {
          label: "Cancel",
          severity: "secondary",
          text: "",
          onClick: i[2] || (i[2] = (a) => n("close"))
        }),
        L(f(ve), {
          disabled: !e.canRun,
          onClick: i[3] || (i[3] = (a) => n("run"))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:player-play",
              "aria-hidden": "true"
            }),
            i[6] || (i[6] = g("span", null, "Run", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ie(() => [
        i[7] || (i[7] = g("p", { class: "wf-sim-hint" }, "Try this Workflow with the input below. It checks the expected input and does not publish your changes.", -1)),
        e.hasFields ? (_(), N("div", E4, [
          i[4] || (i[4] = g("span", { class: "wf-sim-label" }, "Input", -1)),
          L(rl, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": i[0] || (i[0] = (a) => n("update:modelValue", a)),
            onValid: i[1] || (i[1] = (a) => n("valid", a))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (_(), N("p", x4, "This Workflow needs no input.")),
        e.valid ? Z("", !0) : (_(), le(f(We), {
          key: 2,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [...i[5] || (i[5] = [
            he("Fix the JSON above before running.", -1)
          ])]),
          _: 1
        })),
        e.errorMessage ? (_(), le(f(We), {
          key: 3,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(X(e.errorMessage), 1)
          ]),
          _: 1
        })) : Z("", !0)
      ]),
      _: 1
    }));
  }
});
function sv(e) {
  const t = K(null);
  let n = null;
  function r() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return Ye(async () => {
    await Fe(), r(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(r), n.observe(t.value));
  }), it(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const Od = "Mapped automatically", cs = "Mapped automatically — view", S4 = "Click to open the full mapper.";
function N4(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const I4 = "What should flow here?", Rd = "e.g. use the first search result’s link", M4 = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", T4 = "Draft", A4 = "Drafting from your description — this can take up to a minute.", O4 = "Here’s the mapping I drafted", R4 = "Apply", Dd = "Open mapper", Pd = "Redraft", Ld = "Dismiss", Vd = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", D4 = "The connection stays — it needs a mapping before this Workflow can run.", P4 = { class: "wf-intent-hd" }, L4 = {
  key: 0,
  class: "wf-intent-needs"
}, V4 = {
  key: 1,
  class: "wf-intent-note"
}, B4 = {
  key: 2,
  class: "wf-intent-help"
}, z4 = { class: "wf-intent-foot" }, F4 = { class: "wf-intent-hd" }, H4 = {
  key: 0,
  class: "wf-intent-summary"
}, U4 = {
  key: 1,
  class: "wf-intent-rows"
}, q4 = { class: "wf-intent-src" }, W4 = { class: "wf-intent-tgt" }, G4 = {
  key: 1,
  class: "wf-intent-raw"
}, Y4 = {
  key: 2,
  class: "wf-intent-topology"
}, j4 = { class: "wf-intent-step" }, X4 = { class: "wf-intent-raw" }, K4 = {
  key: 3,
  class: "wf-intent-topology"
}, Z4 = {
  key: 4,
  class: "wf-intent-topology"
}, J4 = { class: "wf-intent-step" }, Q4 = { class: "wf-intent-foot" }, e8 = { class: "wf-intent-hd wf-intent-hd--err" }, t8 = { class: "wf-intent-help" }, n8 = { class: "wf-intent-foot" }, o8 = /* @__PURE__ */ be({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, r = t, { overlayEl: o } = sv((C) => r("measure", C)), i = K("intent"), a = K(""), s = K(null), l = K(""), c = K(null);
    let u = null;
    function d() {
      const C = c.value?.$el;
      C instanceof HTMLInputElement && C.focus();
    }
    Ye(() => Fe(d));
    function h() {
      u?.abort(), u = null, i.value = "intent", a.value = "", s.value = null, l.value = "", Fe(d);
    }
    Ce(() => n.edge.id, h), it(() => u?.abort());
    const p = j(() => n.edge.unresolved.map((C) => C.title).filter(Boolean)), v = j(() => {
      const C = s.value?.kind === "mapping" ? s.value.transform : "", S = Qh(C);
      return S && S.length ? S : null;
    }), y = j(() => s.value?.kind === "condition" ? "Add a Condition?" : s.value?.kind === "failure_route" ? "Use the Failed route?" : s.value?.kind === "insert_node" ? "Suggested step" : O4), m = j(() => s.value?.kind === "condition" ? "tabler:arrows-split-2" : s.value?.kind === "failure_route" ? "tabler:route-x-2" : s.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), k = j(() => s.value?.kind === "condition" ? "Add Condition" : s.value?.kind === "failure_route" ? "Use Failed route" : s.value?.kind === "insert_node" ? "Show in palette" : R4);
    async function E() {
      const C = a.value.trim();
      if (!C || i.value === "drafting") return;
      u?.abort();
      const S = new AbortController(), V = n.edge.id;
      u = S, i.value = "drafting", l.value = "";
      const T = await jP(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        C,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        S.signal
      );
      S.signal.aborted || u !== S || n.edge.id !== V || (u = null, KP(T) ? (s.value = T, i.value = "preview") : (l.value = T.error || Vd, i.value = "error"));
    }
    function w() {
      const C = s.value;
      C && (C.kind === "insert_node" ? r("suggest-node", C.block_id) : (C.kind !== "failure_route" || C.available) && r("accept", C));
    }
    function b() {
      i.value = "intent", Fe(d);
    }
    return (C, S) => (_(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: S[6] || (S[6] = Xe(Te((V) => r("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: S[7] || (S[7] = Te(() => {
      }, ["stop"]))
    }, [
      L(f(ve), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(Ld),
        onClick: S[0] || (S[0] = (V) => r("dismiss"))
      }, {
        default: ie(() => [
          L(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      i.value === "intent" || i.value === "drafting" ? (_(), N(ue, { key: 0 }, [
        g("div", P4, [
          L(f(ae), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          g("span", null, X(f(I4)), 1)
        ]),
        p.value.length ? (_(), N("p", L4, [
          S[8] || (S[8] = he("Needs ", -1)),
          g("strong", null, X(p.value.join(", ")), 1),
          S[9] || (S[9] = he(".", -1))
        ])) : Z("", !0),
        L(f(ot), {
          ref_key: "inputEl",
          ref: c,
          modelValue: a.value,
          "onUpdate:modelValue": S[1] || (S[1] = (V) => a.value = V),
          class: "wf-intent-input",
          placeholder: f(Rd),
          disabled: i.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: Xe(Te(E, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        i.value === "drafting" ? (_(), N("p", V4, [
          L(f($t), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          he(" " + X(f(A4)), 1)
        ])) : (_(), N("p", B4, X(f(M4)), 1)),
        g("div", z4, [
          L(f(ve), {
            severity: "secondary",
            outlined: "",
            onClick: S[2] || (S[2] = (V) => r("dismiss"))
          }, {
            default: ie(() => [
              he(X(f(Ld)), 1)
            ]),
            _: 1
          }),
          L(f(ve), {
            class: "wf-intent-submit",
            disabled: !a.value.trim() || i.value === "drafting",
            loading: i.value === "drafting",
            onClick: E
          }, {
            default: ie(() => [
              i.value !== "drafting" ? (_(), le(f(ae), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : Z("", !0),
              g("span", null, X(f(T4)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : i.value === "preview" ? (_(), N(ue, { key: 1 }, [
        g("div", F4, [
          L(f(ae), {
            icon: m.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          g("span", null, X(y.value), 1)
        ]),
        s.value?.summary ? (_(), N("p", H4, X(s.value.summary), 1)) : Z("", !0),
        s.value?.kind === "mapping" ? (_(), N("div", U4, [
          v.value && v.value.length ? (_(!0), N(ue, { key: 0 }, Ie(v.value, (V) => (_(), N("div", {
            key: V.key,
            class: "wf-intent-row"
          }, [
            g("code", q4, X(V.rhs), 1),
            L(f(ae), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            g("code", W4, X(V.key), 1)
          ]))), 128)) : (_(), N("code", G4, X(s.value.transform), 1))
        ])) : s.value?.kind === "condition" ? (_(), N("div", Y4, [
          g("span", j4, [
            L(f(ae), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            S[10] || (S[10] = he("Condition", -1))
          ]),
          g("code", X4, X(s.value.predicate), 1),
          S[11] || (S[11] = g("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : s.value?.kind === "failure_route" ? (_(), N("div", K4, [
          g("span", {
            class: xe(["wf-intent-step", !s.value.available && "is-unavailable"])
          }, [
            L(f(ae), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            S[12] || (S[12] = he("Failed", -1))
          ], 2),
          s.value.available ? Z("", !0) : (_(), le(f(We), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: ie(() => [...S[13] || (S[13] = [
              he("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : s.value?.kind === "insert_node" ? (_(), N("div", Z4, [
          g("span", J4, [
            L(f(ae), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            he(X(s.value.block_title), 1)
          ]),
          S[14] || (S[14] = g("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : Z("", !0),
        g("div", Q4, [
          L(f(ve), {
            severity: "secondary",
            outlined: "",
            onClick: b
          }, {
            default: ie(() => [
              he(X(f(Pd)), 1)
            ]),
            _: 1
          }),
          s.value?.kind === "mapping" ? (_(), le(f(ve), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: S[3] || (S[3] = (V) => r("open-mapper"))
          }, {
            default: ie(() => [
              he(X(f(Dd)), 1)
            ]),
            _: 1
          })) : Z("", !0),
          L(f(ve), {
            class: "wf-intent-submit",
            disabled: s.value?.kind === "failure_route" && !s.value.available,
            onClick: w
          }, {
            default: ie(() => [
              L(f(ae), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              g("span", null, X(k.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (_(), N(ue, { key: 2 }, [
        g("div", e8, [
          L(f(ae), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          S[15] || (S[15] = g("span", null, "Couldn’t draft that", -1))
        ]),
        L(f(We), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(X(l.value || f(Vd)), 1)
          ]),
          _: 1
        }),
        L(f(ot), {
          ref_key: "inputEl",
          ref: c,
          modelValue: a.value,
          "onUpdate:modelValue": S[4] || (S[4] = (V) => a.value = V),
          class: "wf-intent-input",
          placeholder: f(Rd),
          "aria-label": "What should flow across this connection",
          onKeydown: Xe(Te(E, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        g("p", t8, X(f(D4)), 1),
        g("div", n8, [
          L(f(ve), {
            severity: "secondary",
            outlined: "",
            onClick: S[5] || (S[5] = (V) => r("open-mapper"))
          }, {
            default: ie(() => [
              he(X(f(Dd)), 1)
            ]),
            _: 1
          }),
          L(f(ve), {
            class: "wf-intent-submit",
            disabled: !a.value.trim(),
            onClick: E
          }, {
            default: ie(() => [
              L(f(ae), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              g("span", null, X(f(Pd)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), r8 = { class: "wf-automap-hd" }, i8 = { class: "wf-automap-title" }, a8 = { class: "wf-automap-count" }, s8 = { class: "wf-automap-pairs" }, l8 = ["title"], u8 = { class: "wf-automap-src" }, c8 = { class: "wf-automap-tgt" }, d8 = { class: "wf-automap-hint" }, f8 = { class: "wf-automap-tracelbl" }, h8 = {
  key: 0,
  class: "wf-automap-why"
}, p8 = 2600, v8 = 1200, m8 = /* @__PURE__ */ be({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, r = t, { overlayEl: o } = sv((p) => r("measure", p)), i = K("reveal"), a = K(!1);
    let s = null;
    const l = j(() => n.entry.result.fields), c = j(() => N4(l.value.length));
    function u(p) {
      s && clearTimeout(s), s = setTimeout(() => {
        i.value = "trace";
      }, p);
    }
    function d() {
      s && (clearTimeout(s), s = null);
    }
    function h() {
      i.value === "reveal" && u(v8);
    }
    return Ye(() => u(p8)), it(() => {
      s && clearTimeout(s);
    }), (p, v) => (_(), N("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: v[7] || (v[7] = Te(() => {
      }, ["stop"]))
    }, [
      i.value === "reveal" ? (_(), le(f(ve), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(Od)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: h,
        onClick: v[0] || (v[0] = (y) => r("open", e.entry.id))
      }, {
        default: ie(() => [
          g("span", r8, [
            L(f(ae), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            g("span", i8, X(f(Od)), 1),
            g("span", a8, X(c.value), 1)
          ]),
          g("span", s8, [
            (_(!0), N(ue, null, Ie(l.value, (y) => (_(), N("span", {
              key: y.key,
              class: "wf-automap-pair",
              title: y.why
            }, [
              g("code", u8, X(y.sourceName), 1),
              L(f(ae), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              g("code", c8, X(y.title), 1)
            ], 8, l8))), 128))
          ]),
          g("span", d8, X(f(S4)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (_(), N("div", {
        key: 1,
        class: xe(["wf-automap-trace", { "is-open": a.value }]),
        onMouseenter: v[3] || (v[3] = (y) => a.value = !0),
        onMouseleave: v[4] || (v[4] = (y) => a.value = !1),
        onFocusin: v[5] || (v[5] = (y) => a.value = !0),
        onFocusout: v[6] || (v[6] = (y) => a.value = !1)
      }, [
        L(f(ve), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(cs),
          title: f(cs),
          onClick: v[1] || (v[1] = (y) => r("open", e.entry.id))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            g("span", f8, X(f(cs)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        L(f(ve), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: v[2] || (v[2] = (y) => r("dismiss", e.entry.id))
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        a.value ? (_(), N("div", h8, [
          (_(!0), N(ue, null, Ie(l.value, (y) => (_(), N("p", {
            key: y.key,
            class: "wf-automap-whyline"
          }, X(y.why), 1))), 128))
        ])) : Z("", !0)
      ], 34))
    ], 544));
  }
}), g8 = { class: "wf-top" }, y8 = ["title"], w8 = { class: "wf-top-count" }, b8 = { class: "wf-toolbar-menu-wrap" }, k8 = ["disabled"], _8 = ["aria-pressed"], $8 = { class: "wf-toolbar-menu-wrap" }, E8 = ["disabled"], x8 = /* @__PURE__ */ be({
  __name: "CanvasToolbar",
  props: {
    workflowTitle: {},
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
    const n = e, r = j(() => Cp(n.publishedVersion)), o = j(() => r.value ? "Choose when this Workflow runs" : Ls), i = j(() => r.value ? "Add trigger" : `Add trigger unavailable. ${Ls}.`), a = t;
    function s(E) {
      return E.currentTarget instanceof HTMLElement ? E.currentTarget : null;
    }
    function l() {
      const E = K(!1), w = K(null), b = K(null);
      async function C() {
        E.value = !E.value, E.value && (await Fe(), b.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function S(D = !1) {
        E.value && (E.value = !1, D && Fe(() => w.value?.focus()));
      }
      async function V(D) {
        E.value = !1, await Fe(), w.value?.focus(), D();
      }
      function T(D) {
        if (D.key === "Escape") {
          D.preventDefault(), S(!0);
          return;
        }
        if (D.key !== "ArrowDown" && D.key !== "ArrowUp" && D.key !== "Home" && D.key !== "End") return;
        const R = Array.from(b.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!R.length) return;
        D.preventDefault();
        const B = R.indexOf(document.activeElement), M = D.key === "Home" ? 0 : D.key === "End" ? R.length - 1 : D.key === "ArrowDown" ? (B + 1 + R.length) % R.length : (B - 1 + R.length) % R.length;
        R[M].focus();
      }
      return { open: E, button: w, menu: b, toggle: C, close: S, choose: V, onKeydown: T };
    }
    const c = l(), u = l();
    async function d() {
      u.close(), await c.toggle();
    }
    async function h() {
      c.close(), await u.toggle();
    }
    function p(E) {
      if (E instanceof HTMLElement) return E;
      const w = E?.$el;
      return w instanceof HTMLElement ? w : null;
    }
    function v(E) {
      c.button.value = p(E);
    }
    function y(E) {
      c.menu.value = p(E);
    }
    function m(E) {
      u.button.value = p(E);
    }
    function k(E) {
      u.menu.value = p(E);
    }
    return (E, w) => (_(), N("header", g8, [
      L(f(ve), {
        text: "",
        rounded: "",
        title: "Back to Workflows",
        "aria-label": "Back to Workflows",
        onClick: w[0] || (w[0] = (b) => a("back"))
      }, {
        default: ie(() => [
          L(f(ae), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.workflowTitle ? (_(), N("span", {
        key: 0,
        class: "wf-top-title",
        title: e.workflowTitle
      }, X(e.workflowTitle), 9, y8)) : Z("", !0),
      g("span", w8, X(e.countLabel), 1),
      w[31] || (w[31] = g("div", { class: "wf-top-spacer" }, null, -1)),
      L(f(Jg), { class: "wf-edit-actions" }, {
        default: ie(() => [
          L(f(ve), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: w[1] || (w[1] = (b) => a("undo"))
          }, {
            default: ie(() => [
              L(f(ae), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          L(f(ve), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: w[2] || (w[2] = (b) => a("redo"))
          }, {
            default: ie(() => [
              L(f(ae), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          L(f(ve), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: w[3] || (w[3] = (b) => a("edit-connections", s(b)))
          }, {
            default: ie(() => [
              L(f(ae), {
                icon: "tabler:arrows-join-2",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      }),
      w[32] || (w[32] = g("span", { class: "wf-vsep" }, null, -1)),
      g("div", b8, [
        L(f(ve), {
          ref: v,
          class: "wf-toolbar-compactable",
          severity: "secondary",
          outlined: !f(c).open.value,
          title: "View controls",
          "aria-label": "View controls",
          "aria-haspopup": "menu",
          "aria-expanded": f(c).open.value,
          onClick: d
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            w[20] || (w[20] = g("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(c).open.value ? (_(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: w[4] || (w[4] = (b) => f(c).close())
        })) : Z("", !0),
        f(c).open.value ? (_(), N("div", {
          key: 1,
          ref: y,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: w[9] || (w[9] = //@ts-ignore
          (...b) => f(c).onKeydown && f(c).onKeydown(...b))
        }, [
          g("button", {
            role: "menuitem",
            onClick: w[5] || (w[5] = (b) => f(c).choose(() => a("fit")))
          }, [
            L(f(ae), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            w[21] || (w[21] = he("Fit view", -1))
          ]),
          g("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: w[6] || (w[6] = (b) => f(c).choose(() => a("auto-layout")))
          }, [
            L(f(ae), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            w[22] || (w[22] = he("Auto layout", -1))
          ], 8, k8),
          g("button", {
            role: "menuitem",
            onClick: w[7] || (w[7] = (b) => f(c).choose(() => a("toggle-direction")))
          }, [
            L(f(ae), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            he("Lay out " + X(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
          ]),
          w[23] || (w[23] = g("span", {
            class: "wf-toolbar-menu-sep",
            role: "separator"
          }, null, -1)),
          g("button", {
            role: "menuitem",
            "data-testid": "palette-toggle",
            "aria-pressed": e.paletteOpen,
            onClick: w[8] || (w[8] = (b) => f(c).choose(() => a("toggle-palette")))
          }, [
            L(f(ae), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            he(X(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, _8)
        ], 544)) : Z("", !0)
      ]),
      L(f(ve), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: w[10] || (w[10] = (b) => a("toggle-runs", s(b)))
      }, {
        default: ie(() => [
          L(f(ae), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          w[24] || (w[24] = g("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      L(f(ve), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: w[11] || (w[11] = (b) => a("toggle-history", s(b)))
      }, {
        default: ie(() => [
          L(f(ae), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          w[25] || (w[25] = g("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      w[33] || (w[33] = g("span", { class: "wf-vsep" }, null, -1)),
      L(f(ve), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: "",
        disabled: !r.value,
        title: o.value,
        "aria-label": i.value,
        onClick: w[12] || (w[12] = (b) => a("add-trigger", s(b)))
      }, {
        default: ie(() => [
          L(f(ae), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          w[26] || (w[26] = g("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      w[34] || (w[34] = g("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? Z("", !0) : (_(), le(f(ve), {
        key: 1,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: w[13] || (w[13] = (b) => a("run", s(b)))
      }, {
        default: ie(() => [
          e.simBusy ? Z("", !0) : (_(), le(f(ae), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          g("span", null, X(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      L(f(ve), {
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: w[14] || (w[14] = (b) => a("run-published", s(b)))
      }, {
        default: ie(() => [...w[27] || (w[27] = [
          he("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      g("div", $8, [
        L(f(ve), {
          ref: m,
          text: "",
          rounded: "",
          severity: f(u).open.value ? void 0 : "secondary",
          title: "More workflow actions",
          "aria-label": "More workflow actions",
          "aria-haspopup": "menu",
          "aria-expanded": f(u).open.value,
          onClick: h
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(u).open.value ? (_(), N("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: w[15] || (w[15] = (b) => f(u).close())
        })) : Z("", !0),
        f(u).open.value ? (_(), N("div", {
          key: 1,
          ref: k,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: w[18] || (w[18] = //@ts-ignore
          (...b) => f(u).onKeydown && f(u).onKeydown(...b))
        }, [
          g("button", {
            role: "menuitem",
            onClick: w[16] || (w[16] = (b) => f(u).choose(() => a("share", f(u).button.value)))
          }, [
            L(f(ae), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            w[28] || (w[28] = he("Share", -1))
          ]),
          g("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: w[17] || (w[17] = (b) => f(u).choose(() => a("export")))
          }, [
            L(f(ae), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            w[29] || (w[29] = he("Export", -1))
          ], 8, E8)
        ], 544)) : Z("", !0)
      ]),
      L(f(ve), {
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: w[19] || (w[19] = (b) => a("publish"))
      }, {
        default: ie(() => [
          e.publishBusy ? Z("", !0) : (_(), le(f(ae), {
            key: 0,
            icon: "tabler:rocket",
            "aria-hidden": "true"
          })),
          w[30] || (w[30] = g("span", null, "Publish", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])
    ]));
  }
}), C8 = { class: "kx-modal-head-icon" }, S8 = { class: "kx-modal-body" }, N8 = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, I8 = { class: "wf-connections-field" }, M8 = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, T8 = { class: "wf-connections-field" }, A8 = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, O8 = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, R8 = { key: 1 }, D8 = /* @__PURE__ */ be({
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
    }, i = K(null), a = K(null), s = K(!1), l = j(() => n.sources.find((y) => y.key === i.value)), c = j(() => n.targets.filter((y) => y.nodeId !== l.value?.nodeId)), u = j(() => s.value && !l.value), d = j(() => s.value && !a.value);
    Ce(i, () => {
      c.value.some((y) => y.nodeId === a.value) || (a.value = null);
    });
    function h(y) {
      y || r("close");
    }
    function p(y) {
      y.composedPath().find((k) => k instanceof HTMLElement && k.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && r("close");
    }
    function v() {
      s.value = !0;
      const y = l.value;
      !y || !a.value || (r("create", {
        source: y.nodeId,
        sourceHandle: y.handle,
        target: a.value,
        targetHandle: n.targetHandle
      }), r("close"));
    }
    return (y, m) => (_(), le(f(Wt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": h,
      onKeydownCapture: Xe(p, ["esc"])
    }, {
      header: ie(() => [
        g("span", C8, [
          L(f(ae), {
            icon: "tabler:arrows-join-2",
            "aria-hidden": "true"
          })
        ]),
        m[3] || (m[3] = g("div", { class: "kx-modal-head-text" }, [
          g("div", { class: "kx-modal-head-title" }, "Edit connections"),
          g("div", {
            id: "wf-connection-help",
            class: "kx-modal-head-sub"
          }, " Create a connection without dragging on the canvas, or remove an existing connection below. ")
        ], -1))
      ]),
      footer: ie(() => [
        L(f(ve), {
          severity: "secondary",
          text: "",
          onClick: m[2] || (m[2] = (k) => r("close"))
        }, {
          default: ie(() => [...m[8] || (m[8] = [
            he("Close", -1)
          ])]),
          _: 1
        }),
        L(f(ve), {
          disabled: e.disabled,
          onClick: v
        }, {
          default: ie(() => [...m[9] || (m[9] = [
            he("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ie(() => [
        g("div", S8, [
          g("div", N8, [
            g("div", I8, [
              m[4] || (m[4] = g("label", { for: "wf-connection-source" }, [
                he("From "),
                g("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              L(f(Tt), {
                modelValue: i.value,
                "onUpdate:modelValue": m[0] || (m[0] = (k) => i.value = k),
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
              u.value ? (_(), N("small", M8, "Choose a source step and output.")) : Z("", !0)
            ]),
            g("div", T8, [
              m[5] || (m[5] = g("label", { for: "wf-connection-target" }, [
                he("To "),
                g("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              L(f(Tt), {
                modelValue: a.value,
                "onUpdate:modelValue": m[1] || (m[1] = (k) => a.value = k),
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
              d.value ? (_(), N("small", A8, "Choose a destination step.")) : Z("", !0)
            ])
          ]),
          g("section", O8, [
            m[7] || (m[7] = g("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (_(), N("ul", R8, [
              (_(!0), N(ue, null, Ie(e.edges, (k) => (_(), N("li", {
                key: k.id
              }, [
                g("span", null, X(k.label), 1),
                L(f(ve), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${k.label}`,
                  title: "Delete connection",
                  onClick: (E) => r("remove", k.id)
                }, {
                  default: ie(() => [
                    L(f(ae), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]))), 128))
            ])) : (_(), le(f(We), {
              key: 0,
              severity: "info",
              closable: !1
            }, {
              default: ie(() => [...m[6] || (m[6] = [
                he("There are no connections yet.", -1)
              ])]),
              _: 1
            }))
          ])
        ])
      ]),
      _: 1
    }));
  }
}), P8 = { class: "wf-drop-search" }, L8 = {
  class: "wf-drop-list",
  role: "listbox"
}, V8 = ["aria-selected", "onMouseenter", "onClick"], B8 = { class: "wf-drop-title" }, z8 = { class: "wf-drop-cat" }, F8 = {
  key: 0,
  class: "wf-drop-empty"
}, H8 = /* @__PURE__ */ be({
  __name: "ConnectDropPicker",
  props: {
    items: {},
    x: {},
    y: {}
  },
  emits: ["pick", "close"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = K(""), i = K(0), a = K(null), s = j(() => {
      const d = o.value.trim().toLowerCase();
      return (d ? n.items.filter((p) => `${p.title} ${p.subtitle} ${p.category}`.toLowerCase().includes(d)) : n.items).slice(0, 12);
    });
    function l(d) {
      const h = s.value.length;
      h && (i.value = (i.value + d + h) % h);
    }
    function c() {
      const d = s.value[i.value];
      d && r("pick", d);
    }
    function u(d) {
      d.key === "ArrowDown" ? (d.preventDefault(), l(1)) : d.key === "ArrowUp" ? (d.preventDefault(), l(-1)) : d.key === "Enter" ? (d.preventDefault(), c()) : d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), r("close")) : i.value = 0;
    }
    return Ye(() => {
      Fe(() => a.value?.focus());
    }), (d, h) => (_(), N(ue, null, [
      g("div", {
        class: "wf-ctx-backdrop",
        onClick: h[0] || (h[0] = (p) => r("close")),
        onContextmenu: h[1] || (h[1] = Te((p) => r("close"), ["prevent"]))
      }, null, 32),
      g("div", {
        class: "wf-drop-picker",
        role: "dialog",
        "aria-label": "Add a connected step",
        style: Ge({ left: e.x + "px", top: e.y + "px" })
      }, [
        g("div", P8, [
          L(f(ae), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          Ys(g("input", {
            ref_key: "inputEl",
            ref: a,
            "onUpdate:modelValue": h[2] || (h[2] = (p) => o.value = p),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [og, o.value]
          ])
        ]),
        g("ul", L8, [
          (_(!0), N(ue, null, Ie(s.value, (p, v) => (_(), N("li", {
            key: p.paletteId
          }, [
            g("button", {
              class: xe(["wf-drop-item", { on: v === i.value }]),
              role: "option",
              "aria-selected": v === i.value,
              onMouseenter: (y) => i.value = v,
              onClick: (y) => r("pick", p)
            }, [
              L(f(ae), {
                icon: p.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              g("span", B8, X(p.title), 1),
              g("span", z8, X(p.category), 1)
            ], 42, V8)
          ]))), 128)),
          s.value.length ? Z("", !0) : (_(), N("li", F8, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), U8 = ["title"], q8 = {
  key: 0,
  class: "wf-err-code"
}, W8 = { class: "wf-body" }, G8 = {
  key: 0,
  class: "wf-empty-canvas"
}, Y8 = {
  key: 1,
  class: "wf-run-fail-strip",
  role: "status"
}, j8 = { class: "wf-run-fail-strip-txt" }, X8 = { key: 0 }, K8 = {
  key: 4,
  class: "wf-canvas-loading"
}, Z8 = /* @__PURE__ */ be({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, r = n.workflowId, o = Gd(n.model), i = Re(o, "rootEl"), a = Re(o, "canvasEl"), s = Re(o, "shareHost"), l = t;
    return (c, u) => (_(), N("div", {
      ref_key: "rootEl",
      ref: i,
      class: xe(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[21] || (u[21] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      L(f(cf), { group: "node-delete" }),
      L(x8, {
        "workflow-title": f(o).workflowTitle,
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
      }, null, 8, ["workflow-title", "palette-open", "count-label", "can-undo", "can-redo", "viewing-run", "layout-dir", "runs-open", "run-active", "sim-busy", "published-version", "export-busy", "history-open", "publish-busy", "onTogglePalette", "onFit", "onToggleDirection", "onEditConnections", "onToggleRuns", "onAddTrigger", "onShare", "onRun", "onRunPublished", "onExport", "onToggleHistory", "onPublish"]),
      f(o).publishedRunOpen ? (_(), le(VD, {
        key: 0,
        "workflow-id": f(r),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Z("", !0),
      f(o).connectionsOpen ? (_(), le(D8, {
        key: 1,
        sources: f(o).connectionSources,
        targets: f(o).connectionTargets,
        edges: f(o).connectionEdges,
        "target-handle": f(o).connectionTargetHandle,
        disabled: !!f(o).viewingRun,
        onClose: f(o).closeConnections,
        onCreate: f(o).createConnection,
        onRemove: f(o).removeEdge
      }, null, 8, ["sources", "targets", "edges", "target-handle", "disabled", "onClose", "onCreate", "onRemove"])) : Z("", !0),
      f(o).runsOpen ? (_(), le(tD, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : Z("", !0),
      f(o).simOpen ? (_(), le(C4, {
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
      }, null, 8, ["schema", "model-value", "reset-key", "has-fields", "valid", "error-message", "can-run", "onClose", "onRun", "onUpdate:modelValue", "onValid"])) : Z("", !0),
      f(o).historyOpen ? (_(), le(OD, {
        key: 4,
        "workflow-id": f(r),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : Z("", !0),
      f(o).addTriggerOpen ? (_(), le(HD, {
        key: 5,
        "workflow-id": f(r),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : Z("", !0),
      f(o).shareOpen ? (_(), N("div", {
        key: 6,
        ref_key: "shareHost",
        ref: s
      }, null, 512)) : Z("", !0),
      f(o).dropPicker ? (_(), le(H8, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : Z("", !0),
      f(o).paneMenu ? (_(), N(ue, { key: 8 }, [
        g("div", {
          class: "wf-ctx-backdrop",
          onClick: u[5] || (u[5] = //@ts-ignore
          (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d)),
          onContextmenu: u[6] || (u[6] = Te(
            //@ts-ignore
            (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d),
            ["prevent"]
          ))
        }, null, 32),
        g("div", {
          class: "wf-ctx",
          role: "menu",
          style: Ge({ left: f(o).paneMenu.x + "px", top: f(o).paneMenu.y + "px" })
        }, [
          g("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[7] || (u[7] = //@ts-ignore
            (...d) => f(o).menuAddStep && f(o).menuAddStep(...d))
          }, [
            L(f(ae), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            u[22] || (u[22] = he(" Add step…", -1))
          ]),
          g("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[8] || (u[8] = //@ts-ignore
            (...d) => f(o).menuAddNote && f(o).menuAddNote(...d))
          }, [
            L(f(ae), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            u[23] || (u[23] = he(" Add note", -1))
          ]),
          g("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[9] || (u[9] = //@ts-ignore
            (...d) => f(o).menuAddFrame && f(o).menuAddFrame(...d))
          }, [
            L(f(ae), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            u[24] || (u[24] = he(" Add frame", -1))
          ])
        ], 4)
      ], 64)) : Z("", !0),
      L(f(Yg), { position: "top-center" }),
      f(o).viewingRun ? (_(), le(f(We), {
        key: 9,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: ie(() => [
          L(f(mt), {
            class: "wf-run-version-tag",
            severity: f(go)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(go)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(go)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          g("span", {
            class: "wf-run-notice-text",
            title: `Viewing run ${f(Br)(f(o).viewingRun.run_id)} · ${f(Hn)(f(Un)(f(o).viewingRun))} · started ${f(Gt)(f(o).viewingRun.started_at)} — read-only.`
          }, "Viewing run " + X(f(Br)(f(o).viewingRun.run_id)) + " · " + X(f(Hn)(f(Un)(f(o).viewingRun))) + " · started " + X(f(Gt)(f(o).viewingRun.started_at)) + " — read-only.", 9, U8),
          L(f(ve), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: ie(() => [...u[25] || (u[25] = [
              he("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : Z("", !0),
      f(o).error ? (_(), le(f(We), {
        key: 10,
        class: "wf-banner wf-banner--error",
        severity: "error",
        onClose: u[10] || (u[10] = (d) => f(o).error = "")
      }, {
        default: ie(() => [
          g("span", null, X(f(o).errorView.message), 1),
          f(o).errorView.code ? (_(), N("span", q8, X(f(o).errorView.code), 1)) : Z("", !0)
        ]),
        _: 1
      })) : Z("", !0),
      g("div", W8, [
        f(o).paletteOpen && !f(o).viewingRun ? (_(), le(cR, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading || f(o).loading && !f(o).documentReady,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: u[11] || (u[11] = () => f(o).placeNote()),
          onPlaceFrame: u[12] || (u[12] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : Z("", !0),
        g("main", {
          ref_key: "canvasEl",
          ref: a,
          class: "wf-canvas",
          onDrop: u[15] || (u[15] = //@ts-ignore
          (...d) => f(o).onDrop && f(o).onDrop(...d)),
          onDragover: u[16] || (u[16] = //@ts-ignore
          (...d) => f(o).onDragOver && f(o).onDragOver(...d)),
          onMousemove: u[17] || (u[17] = //@ts-ignore
          (...d) => f(o).onCanvasMouseMove && f(o).onCanvasMouseMove(...d))
        }, [
          L(f($h), {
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
            "snap-grid": [10, 10],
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
            onNodeDragStop: f(o).onNodeDragStop,
            onMove: f(o).onViewportMove
          }, {
            default: ie(() => [
              L(f(Ip), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.2
              }),
              L(f(vM), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              L(f(ZO), {
                position: "bottom-right",
                pannable: !0,
                zoomable: !0,
                width: 150,
                height: 96,
                "node-color": "var(--wf-minimap-node)"
              })
            ]),
            _: 1
          }, 8, ["id", "nodes", "edges", "node-types", "edge-types", "connection-line-style", "is-valid-connection", "onNodeClick", "onEdgeClick", "onPaneClick", "onPaneContextMenu", "onNodeContextMenu", "onConnectStart", "onConnect", "onConnectEnd", "onNodeDragStop", "onMove"]),
          f(o).isEmpty ? (_(), N("div", G8, [...u[26] || (u[26] = [
            rg('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : Z("", !0),
          f(o).viewingRun && f(o).failedNode ? (_(), N("div", Y8, [
            L(f(ae), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            g("span", j8, [
              g("strong", null, X(f(o).failedNodeTitle), 1),
              u[27] || (u[27] = he(" failed", -1)),
              f(o).failedReason ? (_(), N("span", X8, ": " + X(f(o).failedReason), 1)) : Z("", !0),
              u[28] || (u[28] = he(".", -1))
            ]),
            L(f(ve), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: ie(() => [
                L(f(ae), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                u[29] || (u[29] = g("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : Z("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (_(), N("div", {
            key: 2,
            class: xe(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: Ge({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            L(f(ae), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            g("span", null, X(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : Z("", !0),
          (_(!0), N(ue, null, Ie(f(o).autoMapAnchored, (d) => (_(), le(m8, {
            key: d.id,
            entry: d.entry,
            style: Ge({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (h) => f(o).measureAuto(d.id, h),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (_(), le(o8, {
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
          }, null, 8, ["workflow-id", "edge", "available-steps", "style", "onMeasure", "onAccept", "onSuggestNode", "onOpenMapper", "onDismiss"])) : Z("", !0),
          f(o).loading ? (_(), N("div", K8, [
            L(f($t), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : Z("", !0)
        ], 544),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? (_(), le(f(ve), {
          key: 1,
          class: "wf-panel-rail",
          text: "",
          rounded: "",
          severity: "secondary",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: f(o).openInspector
        }, {
          default: ie(() => [
            L(f(ae), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : Z("", !0),
        f(o).narrowEditor ? (_(), le(f(Gg), {
          key: 2,
          class: "wf-inspector-drawer",
          visible: f(o).inspectorVisible,
          position: "right",
          modal: !0,
          dismissable: !0,
          "close-on-escape": !0,
          "show-close-icon": !1,
          style: { width: "min(312px, calc(100vw - 44px))" },
          "aria-label": "Workflow inspector",
          "onUpdate:visible": u[19] || (u[19] = (d) => {
            d || f(o).closeInspector();
          })
        }, {
          default: ie(() => [
            f(o).viewingRun ? (_(), le(Id, {
              key: 0,
              "workflow-id": f(r),
              run: f(o).viewingRun,
              node: f(o).selectedNode,
              "node-status": f(o).selectedRunStatus,
              "node-headers": f(o).viewingNodeHeaders,
              onClose: f(o).clearSelection,
              onExitRun: f(o).stopRun,
              onRerun: u[18] || (u[18] = (d) => f(o).rerunSameInput(f(o).viewingRun))
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "onClose", "onExitRun"])) : f(o).hasSelection ? (_(), le(Ad, {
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
              onUpdateNode: f(o).updateNode,
              onRemoveNode: f(o).removeSelectedNode,
              onUpdateEdge: f(o).updateEdge,
              onRemoveEdge: f(o).removeSelectedEdge,
              onUpdateNote: f(o).updateNote,
              onRemoveNote: f(o).removeSelectedNote,
              onClose: f(o).clearSelection
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose"])) : Z("", !0)
          ]),
          _: 1
        }, 8, ["visible"])) : (_(), N(ue, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (_(), le(Id, {
            key: 0,
            "workflow-id": f(r),
            run: f(o).viewingRun,
            node: f(o).selectedNode,
            "node-status": f(o).selectedRunStatus,
            "node-headers": f(o).viewingNodeHeaders,
            onClose: f(o).clearSelection,
            onExitRun: f(o).stopRun,
            onRerun: u[20] || (u[20] = (d) => f(o).rerunSameInput(f(o).viewingRun))
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "onClose", "onExitRun"])) : f(o).panelOpen && f(o).hasSelection ? (_(), le(Ad, {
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
            onUpdateNode: f(o).updateNode,
            onRemoveNode: f(o).removeSelectedNode,
            onUpdateEdge: f(o).updateEdge,
            onRemoveEdge: f(o).removeSelectedEdge,
            onUpdateNote: f(o).updateNote,
            onRemoveNote: f(o).removeSelectedNote,
            onClose: f(o).clearSelection
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose"])) : Z("", !0)
        ], 64))
      ])
    ], 34));
  }
}), J8 = /* @__PURE__ */ be({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    workflowTitle: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, r = j(() => (n.workflowTitle || "").trim()), o = t, i = new p2(), a = K(0), s = K(!0), l = K(""), c = ut(null), u = ut(null);
    let d = 0;
    function h(Ne = null) {
      d += 1;
      const Oe = Mn.value?.getRootNode();
      c.value = Oe?.activeElement instanceof HTMLElement ? Oe.activeElement : null, u.value = Ne ?? Mn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function p() {
      const Ne = d, Oe = c.value, He = u.value ?? Mn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await Fe();
      const fn = Mn.value?.getRootNode();
      await df({
        root: fn ?? null,
        target: Oe,
        fallback: He,
        isCurrent: () => Ne === d
      }) && (d += 1, c.value = null, u.value = null);
    }
    const v = ut([]), y = ut([]), m = K(/* @__PURE__ */ new Map()), k = j(() => (a.value, i.doc.direction)), E = K([]), w = K([]), b = K(!0), C = j(() => {
      const Ne = /* @__PURE__ */ new Map();
      for (const Oe of E.value) {
        const He = String(Oe.kind);
        Oe.ref || He === "start" || He === "finish" || He === "error" || Ne.has(He) || Ne.set(He, Oe.title);
      }
      return [...Ne].map(([Oe, He]) => ({ kind: Oe, title: He }));
    }), S = K(ef()), V = K(""), T = Fg(), D = sf();
    Ce(V, (Ne) => {
      Ne && (T.add({ severity: "success", summary: "Workflow updated", detail: Ne, life: 5e3 }), V.value = "");
    });
    const R = K(null), B = K([]), {
      panelOpen: M,
      paletteOpen: q,
      historyOpen: $,
      addTriggerOpen: I,
      shareOpen: x,
      shareHost: A
    } = YN(), {
      selectedNode: O,
      selectedEdge: P,
      selectedNote: G,
      hasSelection: re,
      select: ce,
      clearSelection: J,
      onNodeClick: ne,
      onEdgeClick: ee,
      onPaneClick: Y,
      updateNode: W,
      updateEdge: U,
      updateNote: se,
      removeSelectedNode: ge,
      removeSelectedEdge: Me,
      removeEdge: ye,
      removeSelectedNote: ke,
      deleteSelection: H
    } = GN({
      doc: () => i.doc,
      revision: a,
      readOnly: () => !!R.value,
      apply: (Ne) => er(Ne),
      openInspector: () => {
        M.value = !0;
      },
      reportError: (Ne) => {
        l.value = Ne;
      },
      confirmNodeRemoval: (Ne, Oe) => {
        D.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${st(Ne.title, Ne.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: "Delete step",
          accept: Oe
        });
      }
    }), {
      publishBusy: z,
      publishedVersion: F,
      exportBusy: Q,
      loadPublishedState: oe,
      exportDefinition: pe,
      definitionEditSeq: me,
      doPublish: Ee
    } = iI({
      engine: i,
      workflowId: n.workflowId,
      revision: a,
      error: l,
      notice: V,
      historyOpen: $,
      publishIssues: m,
      rebuild: dn,
      select: ce,
      published: (Ne) => o("published", { kind: "flow", id: n.workflowId, version: Ne })
    }), $e = { wfNode: lt(Sh), wfNote: lt(Wh), wfFrame: lt(Gh), wfContainer: lt(Yh) }, Se = { "mapping-completeness": lt(jh) }, Ae = `wf-${n.workflowId}`, { fitView: De, screenToFlowCoordinate: et, getViewport: at, onNodesInitialized: eo, findNode: Sn, getSelectedNodes: cn } = Be(Ae), Vt = K(0);
    function Zt() {
      Vt.value++;
    }
    let Jt = !1;
    eo(() => {
      Jt || s.value || (Jt = !0, Fe(() => De(nr())));
    });
    const to = eI({
      engine: i,
      revision: a,
      selectedNode: O,
      selectedEdge: P,
      runState: S,
      viewingRun: R,
      error: l,
      loading: s,
      panelOpen: M,
      select: ce
    }), {
      selectedEdgeUpstream: Di,
      selectedEdgeDownstream: Pi,
      selectedEdgeSourceTitle: jo,
      selectedEdgeTargetTitle: Xo,
      selectedNodeUpstream: Li,
      selectedCombineConflict: Vi,
      selectedRunStatus: Ko,
      failedNode: Bi,
      failedNodeTitle: Zo,
      failedReason: zi,
      errorView: fe,
      openFailedDetails: te,
      countLabel: de,
      canUndo: Je,
      canRedo: ft,
      isEmpty: lv
    } = to;
    function dn(Ne = !1) {
      Ig(i.doc.nodes, E.value);
      const Oe = S.value.active || !!R.value, He = bp(i.doc, Oe ? S.value : void 0, k.value, m.value, !!R.value);
      Nv(new Set(He.flowEdges.map((fn) => String(fn.id)))), Iv(He.flowEdges), v.value = He.flowNodes, y.value = He.flowEdges, a.value++, Ne && Fe(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          De(nr());
        } catch {
        }
      })));
    }
    let no = null, Fi = !1, Hi = !1, Nn = null, Jo = "";
    const Qo = K(!1);
    async function uv() {
      try {
        if (!Nn) {
          const Oe = await Yd("/api/v1/user/me"), He = Pr(Oe.user), fn = String(He.id || He.email || "");
          if (!fn) throw new Error("Unable to identify the Workflow editor session.");
          Jo = `${fn}:${n.workflowId}`, await w2(Jo), Nn = new y2(fn, n.workflowId, localStorage);
        }
        const Ne = await Jd(n.workflowId);
        if (i.reset(Ne), !Qo.value) {
          const Oe = Nn.read(i.doc);
          Nn.write(Oe), Qo.value = !0, b2(Jo, In);
          for (const He of Oe) In(He);
        }
        m.value = /* @__PURE__ */ new Map(), l.value = "", dn(Hi), Hi = !1;
      } catch (Ne) {
        l.value = Ue(Ne, "Couldn’t load this Workflow.");
      }
    }
    function Ui(Ne = !1) {
      return Hi ||= Ne, no ? (Fi = !0, no) : (no = (async () => {
        s.value = !0;
        do
          Fi = !1, await uv();
        while (Fi);
        s.value = !1, no = null;
      })(), no);
    }
    const In = v2({
      checkpoint: (Ne) => {
        if (!Nn) throw new Error("Workflow edits are not ready to save.");
        Nn.write(Ne);
      },
      engine: i,
      request: async (Ne) => {
        const Oe = await Xd(n.workflowId, Ne);
        return l.value = "", Oe;
      },
      rebuild: dn,
      recover: async (Ne) => {
        const Oe = Ue(Ne, "Couldn’t save the change.");
        await Ui(), l.value = Oe;
      }
    });
    k2(In, () => Jo);
    async function ql(Ne) {
      await In.flush() && Ne();
    }
    async function er(Ne, Oe = !1) {
      if (R.value) {
        l.value = "Exit run view to edit this Workflow.";
        return;
      }
      if (Ne.length) {
        if (!Qo.value) {
          l.value = "Wait for Workflow edits to finish loading.";
          return;
        }
        try {
          await In(Ne, Oe);
        } catch (He) {
          l.value = Ue(He, "Couldn’t preserve the pending change.");
        }
      }
    }
    async function Wl(Ne) {
      if (!R.value && !(Ne === "undo" && !i.doc.canUndo) && !(Ne === "redo" && !i.doc.canRedo))
        try {
          if (!await In.flush()) return;
          i.applyResponse(await (Ne === "undo" ? Sg : Ng)(n.workflowId)), dn(), await Ui();
        } catch (Oe) {
          l.value = Ue(Oe, Ne === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Gl = async () => !1;
    const { canvasEl: tr, placeItem: Yl, placeNote: jl, placeFrame: Xl, onDrop: cv, onDragOver: dv } = zN({
      engine: i,
      layoutDir: k,
      apply: er,
      select: ce,
      catalog: E,
      getViewport: at,
      screenToFlowCoordinate: et
    }), { onNodeDragStop: fv, runAutoLayout: hv, toggleDir: pv, fit: Kl } = dI({
      engine: i,
      layoutDir: k,
      viewingRun: R,
      canvasEl: tr,
      apply: er,
      prepareCanvasAction: () => Gl(),
      fitView: De,
      canvasFitOptions: nr
    });
    function nr(Ne = 250) {
      const Oe = tr.value?.getBoundingClientRect().width || 0, He = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return xp(Ne, Oe > 0 && Oe <= 640 ? 0.02 : 0.2, He);
    }
    const {
      connectStatus: vv,
      connectMessage: mv,
      connectXY: gv,
      connectLineStyle: yv,
      isValidConnection: wv,
      onConnect: Zl,
      onConnectEnd: bv,
      onCanvasMouseMove: kv,
      pendingEdge: Jl,
      autoMapped: _v,
      intentRev: $v,
      dismissPending: Ql,
      acceptPending: Ev,
      openPendingMapper: xv,
      dismissAutoMapped: Cv,
      openAutoMapped: Sv,
      clearIntentOverlays: qi,
      pruneIntent: Nv,
      decorateEdges: Iv
    } = ON({
      engine: i,
      apply: er,
      select: ce,
      layoutDir: k,
      viewingRun: R
    }), {
      connectionsOpen: Mv,
      connectionSources: Tv,
      connectionTargets: Av,
      connectionEdges: Ov,
      connectionTargetHandle: Rv,
      openConnections: Dv,
      closeConnections: Pv,
      createConnection: Lv
    } = hI({
      engine: i,
      revision: a,
      layoutDir: k,
      clearIntentOverlays: qi,
      rememberOverlayInvoker: h,
      restoreOverlayFocusFallback: p,
      onConnect: Zl
    }), {
      pendingOverlaySize: Vv,
      pendingAnchor: Bv,
      autoMapAnchored: zv,
      connectHintPosition: Fv,
      measurePending: Hv,
      measureAuto: Uv
    } = wI({
      engine: i,
      flowNodes: v,
      canvasEl: tr,
      findNode: Sn,
      getViewport: at,
      revision: a,
      viewportRevision: Vt,
      intentRevision: $v,
      pendingEdge: Jl,
      autoMapped: _v,
      connectXY: gv,
      rebuild: dn
    }), {
      runsOpen: Wi,
      runRows: qv,
      runsLoading: Wv,
      runsError: Gv,
      simOpen: Gi,
      simBusy: Yv,
      simInput: jv,
      simInputKey: Xv,
      simError: Kv,
      simInputValid: Zv,
      startInputSchema: Jv,
      startHasFields: Qv,
      canRunSimulate: em,
      stopRun: tm,
      toggleRuns: nm,
      viewRun: om,
      openSim: rm,
      closeSim: im,
      rerunSameInput: am,
      onSimInput: sm,
      onSimValid: lm,
      runSimulate: um
    } = qN({
      engine: i,
      workflowId: n.workflowId,
      rev: a,
      runState: S,
      viewingRun: R,
      viewingNodeHeaders: B,
      rebuild: dn,
      clearSelection: J,
      error: l,
      panelOpen: M,
      historyOpen: $
    }), {
      openShare: cm,
      toggleHistory: dm,
      closeHistory: fm,
      openAddTrigger: hm,
      closeAddTrigger: pm,
      openSim: vm,
      closeRunDialog: mm,
      toggleRuns: gm,
      closeRuns: ym
    } = cI({
      workflowId: n.workflowId,
      shareOpen: x,
      shareHost: A,
      historyOpen: $,
      addTriggerOpen: I,
      runsOpen: Wi,
      simOpen: Gi,
      publishedVersion: F,
      error: l,
      clearIntentOverlays: qi,
      rememberOverlayInvoker: h,
      restoreOverlayFocusFallback: p,
      openRunDialog: rm,
      closeSim: im,
      toggleRunsPanel: nm
    }), Yi = K(!1);
    function wm(Ne = null) {
      !F.value || R.value || (qi(), h(Ne), Yi.value = !0, $.value = !1, Wi.value = !1, Gi.value = !1, I.value = !1);
    }
    function bm() {
      Yi.value = !1, p();
    }
    const { rootEl: Mn, onKeyDown: km, focusPaletteSearch: _m } = UN({
      deleteSelection: H,
      runHistory: Wl,
      paletteOpen: q,
      hasSelection: re,
      clearSelection: J,
      fit: () => Kl(),
      zoomSelection: () => {
        const Ne = cn.value.map((Oe) => Oe.id);
        Ne.length && De({ nodes: Ne, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: $m,
      onPaneContextMenu: Em,
      onNodeContextMenu: xm,
      closePaneMenu: Cm,
      menuAddStep: Sm,
      menuAddNote: Nm,
      menuAddFrame: Im,
      dropPicker: Mm,
      onConnectStart: Tm,
      onConnect: Am,
      onConnectEnd: Om,
      closeDropPicker: Rm,
      dropPickerPick: Dm
    } = pI({
      viewingRun: R,
      paletteOpen: q,
      screenToFlowCoordinate: et,
      placeItem: Yl,
      placeNote: jl,
      placeFrame: Xl,
      focusPaletteSearch: _m,
      onConnect: Zl,
      settleConnectHint: bv
    }), eu = WN({
      rootEl: Mn,
      panelOpen: M,
      paletteOpen: q,
      hasSelection: re,
      viewingRun: R,
      reframe: () => {
        try {
          De(nr(180));
        } catch {
        }
      }
    }), { narrow: Pm, inspectorVisible: Lm, togglePalette: Vm, openInspector: Bm, closeInspector: zm } = eu;
    Gl = eu.prepareCanvasAction;
    function Fm(Ne) {
      const Oe = E.value.find((He) => !He.ref && String(He.kind) === Ne);
      Ql(), q.value = !0, V.value = Oe ? `Suggested step: ${Oe.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    AI({
      workflowId: n.workflowId,
      engine: i,
      catalog: E,
      catalogErrors: w,
      catalogLoading: b,
      load: Ui,
      loadPublishedState: oe,
      rebuild: dn
    });
    const Hm = Gd({
      rootEl: Mn,
      canvasEl: tr,
      shareHost: A,
      workflowTitle: r,
      runState: S,
      viewingRun: R,
      onKeyDown: km,
      paletteOpen: q,
      countLabel: de,
      canUndo: Je,
      canRedo: ft,
      layoutDir: k,
      runsOpen: Wi,
      simBusy: Yv,
      publishedVersion: F,
      exportBusy: Q,
      historyOpen: $,
      publishBusy: z,
      publishedRunOpen: Yi,
      openPublishedRun: wm,
      closePublishedRun: bm,
      togglePalette: Vm,
      runHistory: Wl,
      fit: Kl,
      runAutoLayout: hv,
      toggleDir: pv,
      openConnections: Dv,
      toggleRuns: gm,
      openAddTrigger: hm,
      openShare: cm,
      openSim: vm,
      exportDefinition: pe,
      toggleHistory: dm,
      doPublish: Ee,
      connectionsOpen: Mv,
      connectionSources: Tv,
      connectionTargets: Av,
      connectionEdges: Ov,
      connectionTargetHandle: Rv,
      removeEdge: ye,
      closeConnections: Pv,
      createConnection: Lv,
      runRows: qv,
      runsLoading: Wv,
      runsError: Gv,
      viewRun: om,
      closeRuns: ym,
      simOpen: Gi,
      startInputSchema: Jv,
      simInput: jv,
      simInputKey: Xv,
      startHasFields: Qv,
      simInputValid: Zv,
      simError: Kv,
      canRunSimulate: em,
      closeRunDialog: mm,
      runSimulate: um,
      onSimInput: sm,
      onSimValid: lm,
      definitionEditSeq: me,
      closeHistory: fm,
      addTriggerOpen: I,
      closeAddTrigger: pm,
      shareOpen: x,
      dropPicker: Mm,
      catalog: E,
      dropPickerPick: Dm,
      closeDropPicker: Rm,
      paneMenu: $m,
      closePaneMenu: Cm,
      menuAddStep: Sm,
      menuAddNote: Nm,
      menuAddFrame: Im,
      stopRun: tm,
      error: l,
      errorView: fe,
      catalogLoading: b,
      catalogErrors: w,
      placeItem: Yl,
      placeNote: jl,
      placeFrame: Xl,
      onDrop: cv,
      onDragOver: dv,
      onCanvasMouseMove: kv,
      flowId: Ae,
      flowNodes: v,
      flowEdges: y,
      nodeTypes: $e,
      edgeTypes: Se,
      connectLineStyle: yv,
      isValidConnection: wv,
      onNodeClick: ne,
      onEdgeClick: ee,
      onPaneClick: Y,
      onPaneContextMenu: Em,
      onNodeContextMenu: xm,
      onConnectStart: Tm,
      onConnect: Am,
      onConnectEnd: Om,
      onNodeDragStop: fv,
      onViewportMove: Zt,
      isEmpty: lv,
      failedNode: Bi,
      failedNodeTitle: Zo,
      failedReason: zi,
      openFailedDetails: te,
      connectStatus: vv,
      connectHintPosition: Fv,
      connectMessage: mv,
      autoMapAnchored: zv,
      measureAuto: Uv,
      openAutoMapped: Sv,
      dismissAutoMapped: Cv,
      pendingEdge: Jl,
      pendingAnchor: Bv,
      availableSteps: C,
      pendingOverlaySize: Vv,
      measurePending: Hv,
      acceptPending: Ev,
      showSuggestedNode: Fm,
      openPendingMapper: xv,
      dismissPending: Ql,
      loading: s,
      documentReady: Qo,
      panelOpen: M,
      hasSelection: re,
      openInspector: Bm,
      narrowEditor: Pm,
      inspectorVisible: Lm,
      closeInspector: zm,
      selectedNode: O,
      selectedRunStatus: Ko,
      viewingNodeHeaders: B,
      clearSelection: J,
      rerunSameInput: am,
      selectedEdge: P,
      selectedNote: G,
      selectedEdgeUpstream: Di,
      selectedEdgeDownstream: Pi,
      selectedEdgeSourceTitle: jo,
      selectedEdgeTargetTitle: Xo,
      selectedNodeUpstream: Li,
      selectedCombineConflict: Vi,
      updateNode: W,
      removeSelectedNode: ge,
      updateEdge: U,
      removeSelectedEdge: Me,
      updateNote: se,
      removeSelectedNote: ke
    });
    return (Ne, Oe) => (_(), le(Z8, {
      "workflow-id": n.workflowId,
      model: f(Hm),
      onBack: Oe[0] || (Oe[0] = (He) => ql(() => o("back"))),
      onOpenWorkflow: Oe[1] || (Oe[1] = (He) => ql(() => o("open-workflow", He)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), Q8 = { class: "wfp" }, e5 = {
  key: 0,
  class: "wfp-state"
}, t5 = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, n5 = /* @__PURE__ */ be({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: lt(Sh), wfNote: lt(Wh), wfFrame: lt(Gh), wfContainer: lt(Yh) }, r = { "mapping-completeness": lt(jh) }, o = `wf-preview-${t.workflowId}`, { fitView: i, onNodesInitialized: a } = Be(o);
    a(() => {
      i(xp(0));
    });
    const s = ut([]), l = ut([]), c = K(!0), u = K("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const h = np(await Jd(t.workflowId)), p = bp(h);
        s.value = p.flowNodes, l.value = p.flowEdges;
      } catch (h) {
        u.value = h instanceof Error ? h.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return Ce(() => t.workflowId, d, { immediate: !0 }), (h, p) => (_(), N("div", Q8, [
      c.value ? (_(), N("div", e5, [
        L(f(ae), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        p[0] || (p[0] = he(" Loading workflow…", -1))
      ])) : u.value ? (_(), N("div", t5, X(u.value), 1)) : (_(), le(f($h), {
        key: 2,
        id: o,
        nodes: s.value,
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
        default: ie(() => [
          L(f(Ip), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), o5 = /* @__PURE__ */ be({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = Bd(), n = Um(), r = K(null), o = K("");
    Ce(
      () => t.value?.route,
      () => {
        r.value = null;
      }
    );
    const i = j(() => r.value ?? t.value?.route ?? ""), a = j(() => i.value.replace(/^\//, "").split("/")), s = j(() => a.value[1] === "return" ? decodeURIComponent(a.value[2] || "") : ""), l = j(() => {
      const v = /^\/?([^/]+)(?:\/return\/[^/]+)?\/?$/.exec(i.value.trim()), y = v ? v[1] : "";
      return y && y !== "/" ? y : "";
    });
    function c(v, y) {
      y !== void 0 ? o.value = y : v || (o.value = ""), r.value = v, n("navigate", { route: v });
    }
    function u() {
      s.value ? n("navigate", { route: s.value }) : c("");
    }
    function d() {
      s.value && n("navigate", { route: s.value });
    }
    const h = K(null), p = j(() => t.value?.mode === "preview");
    return (v, y) => (_(), N("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      p.value && l.value ? (_(), le(n5, {
        key: 0,
        "workflow-id": l.value
      }, null, 8, ["workflow-id"])) : l.value ? (_(), le(J8, {
        key: 1,
        "workflow-id": l.value,
        "workflow-title": o.value,
        onBack: u,
        onOpenWorkflow: c,
        onPublished: d
      }, null, 8, ["workflow-id", "workflow-title"])) : (_(), le($1, {
        key: 2,
        onOpen: y[0] || (y[0] = (m, k) => c(m, k))
      }))
    ], 512));
  }
}), r5 = {
  install(e) {
    e.use(Wm), e.use(Gm);
  }
}, H5 = {
  rootComponent: o5,
  plugins: [qm, r5]
};
export {
  H5 as mountConfig
};
