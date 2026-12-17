import { u as _d, b as kd, a as Bm, P as Fm } from "./wc-runtime-BGqR6wyP.js";
import Hm from "primevue/confirmationservice";
import qm from "primevue/toastservice";
import { watch as ke, onBeforeUnmount as tt, defineComponent as ye, openBlock as x, createElementBlock as M, createVNode as z, unref as f, createElementVNode as C, createCommentVNode as J, computed as W, withCtx as ie, normalizeClass as Ie, toDisplayString as Z, withModifiers as qe, Fragment as fe, createTextVNode as ue, ref as j, nextTick as Ve, normalizeStyle as Ue, renderSlot as ze, renderList as Oe, withDirectives as Be, withKeys as ot, createBlock as se, createPropsRestProxy as Um, toRef as Ne, onMounted as Ye, getCurrentScope as Ed, inject as Ut, effectScope as xd, provide as Qt, getCurrentInstance as zn, useAttrs as As, mergeProps as so, Teleport as Wm, useSlots as $d, onUnmounted as Ym, reactive as Ts, onScopeDispose as ui, resolveDynamicComponent as Zt, onBeforeMount as Gm, shallowRef as it, isMemoSame as jm, toValue as Ae, isRef as Ms, toRefs as Xm, customRef as Km, resolveComponent as Sd, h as Pe, markRaw as nt, readonly as Zm, watchEffect as Cd, normalizeProps as Jm, vShow as Qm, proxyRefs as Nd, createStaticVNode as eg } from "vue";
import { on as _i, api as Bn, loadByTagName as er } from "@wippy-fe/proxy";
import st from "primevue/inputtext";
import pe from "primevue/button";
import Fe from "primevue/message";
import Ll from "primevue/skeleton";
import { Icon as ae } from "@iconify/vue";
import en from "primevue/dialog";
import { n as lo, p as tg, a as ki, s as ng, g as Id, b as tr, h as We, l as Ad, d as Vl, c as Td, e as og, f as Md, i as zl, t as ig, F as At, o as nr, j as Ei, k as Od, m as xi, q as Os, r as ja, u as Rs, v as or, w as Ds, x as Bl, y as rg, z as ag, A as Fl, K as Qe, B as sg, C as lg, _ as ug, D as cg, E as dg, G as fg, H as hg, I as Hl, J as pg, L as vg, M as mg, N as gg, O as yg, P as wg, Q as Rd, R as bg } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-BtmC7__n.js";
import { r as tn, a as Ps, b as uo, c as Ls, i as _g, s as kg, g as Nr, d as Eg, e as Ir, f as xg, l as Dd, h as Pd, p as ql, n as $g, j as Sg, k as Ld, m as oo, o as co, q as Vs, _ as qn, t as Vd, u as Cg, v as Ng, w as Ig, x as zd, y as Ag } from "./http-error-6ETmuVeZ.js";
import Nt from "primevue/select";
import zs from "primevue/selectbutton";
import bt from "primevue/progressspinner";
import wt from "primevue/tag";
import Tg from "primevue/fileupload";
import Bs from "primevue/textarea";
import { useConfirm as Bd } from "primevue/useconfirm";
import { useToast as Mg } from "primevue/usetoast";
import { p as Og, P as Rg, l as Fd, g as Hd, a as Dg, r as Pg } from "./versions-Cip2V0ie.js";
import qd from "primevue/confirmdialog";
import Lg from "primevue/drawer";
import Vg from "primevue/toast";
import zg from "primevue/iconfield";
import Bg from "primevue/inputicon";
import Ul from "primevue/tab";
import Fg from "primevue/tablist";
import Hg from "primevue/tabs";
import { _ as ci } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as qg } from "./errMsg-CxKGcp1F.js";
import { _ as Fs, h as $n, A as Wl } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-Cbk7Y6zQ.js";
import fo from "primevue/inputnumber";
import Ug from "primevue/panel";
import Wg from "primevue/buttongroup";
function Un(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Yg(e, t) {
  return e;
}
function Gg(e, t, n) {
  const i = Un(e) ? e : {}, o = [
    i,
    Un(i.data) ? i.data : null,
    Un(i.payload) ? i.payload : null,
    Un(i.detail) ? i.detail : null
  ].filter(Boolean);
  for (const r of o) {
    if (r.event !== "component.meta.changed" && r.event !== "component.deleting" && r.event !== "component.deleted") continue;
    const a = String(r.component_id || ""), s = String(i.topic || r.topic || "");
    if (!a && (!s.startsWith("component.") || s === "component.")) continue;
    const l = a || t || s.slice(10);
    return r.event === "component.deleting" && typeof r.deletion_job_id == "string" && r.deletion_job_id ? { event: r.event, component_id: l, deletion_job_id: r.deletion_job_id } : r.event !== "component.meta.changed" ? { event: r.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: Yg(Un(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function jg(e, t) {
  const n = Gg(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Xg(e, t, n, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function a(c, u) {
    const d = e.value.find((b) => t(b) === c), h = r.get(c), p = u?.job_id || h?.state.deletion_job_id || d?.deletion_job_id, v = h ? h.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((h || d?.deleting_at) && p === v || p && h?.superseded.has(p)) return;
    const g = {
      deleting_at: h?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: p
    }, m = new Set(h?.superseded);
    for (const b of [h?.state.deletion_job_id, d?.deletion_job_id])
      b && b !== p && m.add(b);
    r.set(c, { state: g, superseded: m }), d && (Object.assign(d, g), d.deletion_job = void 0);
  }
  const s = ke(() => e.value, (c, u = []) => {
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
        const g = h.deletion_job_id;
        h.deleting_at && g && g !== p.state.deletion_job_id && !p.superseded.has(g) && (p.state.deletion_job_id && p.superseded.add(p.state.deletion_job_id), p.state.deletion_job_id = g), g !== p.state.deletion_job_id && (h.deletion_job = void 0), Object.assign(h, p.state);
      }
      const v = u.find((g) => t(g) === t(h));
      h.deletion_job === void 0 && v?.deletion_job_id === h.deletion_job_id && (h.deletion_job = v?.deletion_job);
    }
  }, { immediate: !0 }), l = _i("@message", (c) => {
    const u = jg(c);
    if (!u) return;
    const d = e.value.find((h) => t(h) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((h) => t(h) !== u.component_id)) : d && a(u.component_id, { job_id: u.deletion_job_id });
  });
  return tt(() => {
    s(), typeof l == "function" && l();
  }), { acceptDeletion: a };
}
function Kg() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
async function Ud(e, t) {
  const n = lo(t), i = await tg(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = ki(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return lo(r);
}
function Yl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Zg(e) {
  const t = Yl(e), n = Yl(t.document);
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
async function Wd(e) {
  const t = await Id(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return Zg(t.flow);
}
async function Jg(e) {
  let t;
  try {
    t = (await Bn.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const a = ng(r);
    throw a ? new Error(a) : r;
  }
  const n = ki(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = ki(n.flow), o = String(i.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(i.title || "Imported Workflow") };
}
function Uo(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function Yd({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Uo(e?.activeElement ?? null) || (t && Uo(t) && t.focus(), !Uo(e?.activeElement ?? null) && n && Uo(n) && n.focus()), !0) : !1;
}
const Qg = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function ey(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function ty(e) {
  const t = Number(e.published_version) || 0;
  if (t > 0) {
    const n = e.has_draft_changes === !0;
    return {
      published: !0,
      publishedVersion: t,
      version: `v${t}`,
      hasDraft: n,
      label: n ? `v${t} · draft` : `v${t}`,
      tone: n ? "draft" : "published"
    };
  }
  return { published: !1, publishedVersion: 0, version: null, hasDraft: !0, label: "Draft", tone: "draft" };
}
function ny(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function oy(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", status: "", cause: "", title: "No runs yet" };
  const i = Ps(n.status), o = n.started_at || n.finished_at || null, r = tn(o, t), a = uo(n.status), s = Ls(n);
  return {
    present: !0,
    tone: i,
    icon: Qg[i],
    label: o ? r : a,
    status: n.status,
    cause: s,
    title: [a, o ? r : "", s].filter(Boolean).join(" · ")
  };
}
function iy(e, t = Date.now()) {
  const n = Number(e.node_count) || 0, i = Number(e.run_count) || 0;
  return {
    id: e.id,
    deleting_at: e.deleting_at,
    deletion_job_id: e.deletion_job_id,
    deletion_job: e.deletion_job,
    title: e.title,
    steps: n,
    runs: i,
    labels: lo(e.labels),
    location: ny(e),
    subline: ey(n, i),
    status: ty(e),
    lastRun: oy(e, t),
    updated: e.updated_at ? tn(e.updated_at, t) : "No edits"
  };
}
function ry(e, t = Date.now()) {
  return e.map((n) => iy(n, t));
}
const ir = "", ay = "No label";
function sy(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => tr(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function ly(e, t) {
  const n = t.trim();
  return !n || e.some((i) => tr(i, n)) ? e : [...e, n];
}
function uy(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !tr(i, n)) : e;
}
function cy(e, t) {
  return e.labels.some((n) => tr(n, t));
}
function dy(e, t) {
  return t === ir ? e.filter((n) => n.labels.length === 0) : e.filter((n) => cy(n, t));
}
function fy(e) {
  const t = /* @__PURE__ */ new Map(), n = [];
  for (const o of e) {
    if (o.labels.length === 0) {
      n.push(o);
      continue;
    }
    for (const r of o.labels) {
      const a = r.toLowerCase(), s = t.get(a);
      s ? s.rows.push(o) : t.set(a, { key: r, header: r, rows: [o] });
    }
  }
  const i = Array.from(t.values()).sort(
    (o, r) => o.header.localeCompare(r.header, void 0, { sensitivity: "base" })
  );
  return n.length && i.push({ key: ir, header: ay, rows: n }), i;
}
class hy {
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
const Re = {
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
}, Te = {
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
}, Gd = {
  [Re.NODE_ADD]: Te.NODE_ADDED,
  [Re.NODE_UPDATE]: Te.NODE_UPDATED,
  [Re.NODE_REMOVE]: Te.NODE_REMOVED,
  [Re.EDGE_ADD]: Te.EDGE_ADDED,
  [Re.EDGE_UPDATE]: Te.EDGE_UPDATED,
  [Re.EDGE_REMOVE]: Te.EDGE_REMOVED,
  [Re.NOTE_ADD]: Te.NOTE_ADDED,
  [Re.NOTE_UPDATE]: Te.NOTE_UPDATED,
  [Re.NOTE_REMOVE]: Te.NOTE_REMOVED,
  [Re.LAYOUT_SET_POSITION]: Te.LAYOUT_POSITION_SET,
  [Re.LAYOUT_CLEAR_POSITION]: Te.LAYOUT_POSITION_CLEARED,
  [Re.LAYOUT_SET_VIEWPORT]: Te.LAYOUT_VIEWPORT_SET,
  [Re.LAYOUT_SET_DIRECTION]: Te.LAYOUT_DIRECTION_SET,
  [Re.PARAM_SET]: Te.PARAM_SET,
  [Re.LABELS_SET]: Te.LABELS_SET
}, Hs = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function yt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function $i(e) {
  const t = { id: e.id || yt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Hs) e[n] !== void 0 && (t[n] = e[n]);
  return { type: Re.NODE_ADD, body: t };
}
function jd(e, t) {
  return { type: Re.NODE_UPDATE, body: { id: e, ...t } };
}
function py(e) {
  return { type: Re.NODE_REMOVE, body: { id: e } };
}
function Si(e) {
  const t = { id: e.id || yt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: Re.EDGE_ADD, body: t };
}
function Ci(e, t) {
  return { type: Re.EDGE_UPDATE, body: { id: e, ...t } };
}
function Ni(e) {
  return { type: Re.EDGE_REMOVE, body: { id: e } };
}
function Gl(e) {
  const t = { id: e.id || yt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: Re.NOTE_ADD, body: t };
}
function vy(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: Re.NOTE_UPDATE, body: n };
}
function my(e) {
  return { type: Re.NOTE_REMOVE, body: { id: e } };
}
function It(e, t, n, i, o) {
  const r = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(i) && i && (r.width = Math.round(i)), Number.isFinite(o) && o && (r.height = Math.round(o)), { type: Re.LAYOUT_SET_POSITION, body: r };
}
function gy(e) {
  return { type: Re.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const jl = { type: "object", properties: {} };
function yy() {
  const e = yt(), t = yt();
  return [
    $i({ id: e, kind: "start", title: "Start", config: { input_schema: jl } }),
    It(e, 240, 80),
    $i({ id: t, kind: "finish", title: "Finish", config: { output_schema: jl } }),
    It(t, 240, 340)
  ];
}
const wy = { class: "kx-search" }, by = ["aria-label", "value", "placeholder"], Xd = /* @__PURE__ */ ye({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (i, o) => (x(), M("div", wy, [
      z(f(ae), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      C("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": e.placeholder || "Search",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: o[0] || (o[0] = (r) => n("update:modelValue", r.target.value))
      }, null, 40, by),
      e.modelValue ? (x(), M("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: o[1] || (o[1] = (r) => n("update:modelValue", ""))
      }, [
        z(f(ae), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : J("", !0)
    ]));
  }
}), _y = { class: "kx-head" }, ky = { class: "kx-head-icon" }, Ey = { class: "kx-head-actions" }, xy = {
  key: 0,
  class: "wf-label-filter"
}, $y = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", Ar = "__all__", Sy = /* @__PURE__ */ ye({
  __name: "WorkflowListHeader",
  props: {
    totalCount: {},
    labelVocab: {},
    q: {},
    labelFilter: {},
    groupBy: {}
  },
  emits: ["update:q", "update:labelFilter", "update:groupBy", "import", "create"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = [
      { label: "Flat", value: "flat" },
      { label: "Grouped", value: "label" }
    ], r = W(() => [
      { label: "All labels", value: Ar },
      ...n.labelVocab.map((c) => ({ label: c, value: c })),
      { label: "No label", value: ir }
    ]);
    function a(c) {
      i("update:labelFilter", c === Ar || c === null ? null : c);
    }
    function s(c) {
      c && i("update:groupBy", c);
    }
    function l(c) {
      return c.currentTarget instanceof HTMLElement ? c.currentTarget : null;
    }
    return (c, u) => (x(), M("header", _y, [
      C("div", ky, [
        z(f(ae), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      C("div", { class: "kx-head-text" }, [
        C("h1", {
          class: "kx-title",
          title: $y
        }, "Workflows")
      ]),
      C("div", Ey, [
        z(Xd, {
          "model-value": e.q,
          class: "kx-search-bar",
          placeholder: "Search Workflows…",
          "onUpdate:modelValue": u[0] || (u[0] = (d) => i("update:q", d))
        }, null, 8, ["model-value"]),
        e.labelVocab.length ? (x(), M("div", xy, [
          z(f(ae), {
            icon: "tabler:tag",
            class: "wf-label-filter-ico",
            "aria-hidden": "true"
          }),
          z(f(Nt), {
            class: "wf-label-select",
            "model-value": e.labelFilter === null ? Ar : e.labelFilter,
            options: r.value,
            "option-label": "label",
            "option-value": "value",
            "aria-label": "Filter by label",
            "onUpdate:modelValue": a
          }, null, 8, ["model-value", "options"])
        ])) : J("", !0),
        z(f(zs), {
          class: "wf-groupby",
          "model-value": e.groupBy,
          options: [...o],
          "option-label": "label",
          "option-value": "value",
          "aria-label": "Group by label",
          "allow-empty": !1,
          "onUpdate:modelValue": s
        }, null, 8, ["model-value", "options"]),
        z(f(pe), {
          "data-testid": "import-workflow",
          severity: "secondary",
          outlined: "",
          title: "Import a Workflow JSON file",
          onClick: u[1] || (u[1] = (d) => i("import", l(d)))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:file-import",
              "aria-hidden": "true"
            }),
            u[3] || (u[3] = C("span", null, "Import", -1))
          ]),
          _: 1
        }),
        C("span", {
          class: Ie(["kx-count-muted", { "kx-count--pending": e.totalCount === null }])
        }, Z(e.totalCount ?? 0) + " Workflow" + Z(e.totalCount === 1 ? "" : "s"), 3),
        z(f(pe), {
          "data-testid": "create-workflow",
          onClick: u[2] || (u[2] = (d) => i("create", l(d)))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            u[4] || (u[4] = C("span", null, "New Workflow", -1))
          ]),
          _: 1
        })
      ])
    ]));
  }
}), Cy = { key: 0 }, Ny = /* @__PURE__ */ ye({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = W(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (i, o) => e.state.deleting_at ? (x(), M("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = qe(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = qe(() => {
      }, ["stop"]))
    }, [
      n.value ? (x(), M(fe, { key: 0 }, [
        C("span", null, [
          o[3] || (o[3] = ue("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (x(), M("span", Cy, ": " + Z(e.state.deletion_job.last_error), 1)) : J("", !0)
        ]),
        z(f(pe), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = qe((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : (x(), M(fe, { key: 1 }, [
        z(f(bt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = C("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : J("", !0);
  }
}), Wn = "data-kx-cut-title";
function Iy(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Tr(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Iy(e))
    e.hasAttribute(Wn) || e.setAttribute(Wn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(Wn)) {
    const i = e.getAttribute(Wn) ?? "";
    i ? e.setAttribute("title", i) : e.removeAttribute("title"), e.removeAttribute(Wn);
  }
}
const He = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Tr(e, n.text)), n.observer.observe(e)), Tr(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Tr(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, Ay = 2e3;
function Xl(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), a = Math.min(Math.max(0, e.requestedWidth), r), s = e.align === "right" ? e.anchor.right - a : e.anchor.left, l = Math.max(t, Math.min(s, i - t - a)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", h = d === "above" ? u : c, p = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), h)), v = Math.min(Math.max(0, e.panelHeight ?? p), p), g = d === "above" ? e.anchor.top - n - v : e.anchor.bottom + n, m = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - m.left),
    width: Math.round(a),
    maxHeight: p,
    side: d,
    top: Math.round(g - m.top)
  };
}
const Kd = /* @__PURE__ */ ye({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Ay }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(null), r = j({ position: "fixed", visibility: "hidden" });
    function a() {
      const g = n.anchor, m = o.value;
      if (!g || !m) return;
      const b = g instanceof HTMLElement ? g.getBoundingClientRect() : new DOMRect(g.x, g.y, 0, 0), E = n.width === "anchor" ? Math.max(n.minWidth, b.width) : Math.max(n.minWidth, n.width), y = {
        anchor: b,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, w = Xl(y);
      Object.assign(m.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${w.width}px`,
        maxHeight: `${w.maxHeight}px`,
        visibility: "hidden"
      });
      const S = m.getBoundingClientRect(), N = Xl({
        ...y,
        containingBlockOrigin: { left: S.left, top: S.top },
        panelHeight: S.height
      }), F = {
        position: "fixed",
        left: `${N.left}px`,
        top: `${N.top}px`,
        width: `${N.width}px`,
        maxHeight: `${N.maxHeight}px`,
        "--anchored-panel-available-height": `${N.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      r.value = F;
    }
    let s = null, l = !1;
    function c() {
      l || !n.open || (l = !0, requestAnimationFrame(() => {
        l = !1, n.open && a();
      }));
    }
    function u() {
      typeof ResizeObserver > "u" || (s = new ResizeObserver(c), o.value && s.observe(o.value), n.anchor instanceof HTMLElement && s.observe(n.anchor));
    }
    function d() {
      s?.disconnect(), s = null, l = !1;
    }
    ke(() => n.open, async (g) => {
      d(), g && (r.value = { position: "fixed", visibility: "hidden" }, await Ve(), a(), u());
    }, { immediate: !0 });
    function h(g) {
      if (!n.open) return;
      const m = g.composedPath();
      o.value && m.includes(o.value) || n.anchor instanceof HTMLElement && m.includes(n.anchor) || i("update:open", !1);
    }
    function p(g) {
      !n.open || g.key !== "Escape" || (g.preventDefault(), g.stopImmediatePropagation(), i("update:open", !1));
    }
    function v() {
      n.open && a();
    }
    return document.addEventListener("click", h), document.addEventListener("keydown", p, !0), window.addEventListener("resize", v), window.addEventListener("scroll", v, !0), tt(() => {
      d(), document.removeEventListener("click", h), document.removeEventListener("keydown", p, !0), window.removeEventListener("resize", v), window.removeEventListener("scroll", v, !0);
    }), (g, m) => e.open ? (x(), M("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: Ue(r.value)
    }, [
      ze(g.$slots, "default")
    ], 4)) : J("", !0);
  }
});
function Zd(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function qs(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const Ty = {
  class: "kx-list wf-table",
  role: "table",
  "aria-label": "Workflows"
}, My = {
  key: 0,
  class: "wf-group-head",
  role: "row"
}, Oy = { class: "wf-group-title kx-cut" }, Ry = { class: "wf-group-count" }, Dy = ["onClick", "onKeydown"], Py = {
  class: "wf-row-main",
  role: "cell"
}, Ly = { class: "wf-row-icon" }, Vy = { class: "wf-row-text" }, zy = { class: "wf-row-name" }, By = {
  key: 0,
  class: "wf-row-sub"
}, Fy = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, Hy = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, qy = {
  key: 0,
  class: "wf-last-run-cause kx-cut"
}, Uy = { class: "wf-label-chip-text kx-cut" }, Wy = ["title"], Yy = { key: 1 }, Gy = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, jy = {
  class: "wf-row-menu",
  role: "menu",
  "aria-label": "Workflow actions"
}, Xy = {
  key: 0,
  class: "wf-row-menu-sep",
  role: "separator"
}, Ky = ["title", "disabled", "aria-label", "onClick"], Kl = 1, Zy = /* @__PURE__ */ ye({
  __name: "WorkflowTable",
  props: {
    items: {}
  },
  emits: ["open", "labels-saved", "label-error", "export-error", "share", "ask-delete"],
  setup(e, { emit: t }) {
    function n($) {
      return $ === "published" ? "success" : "warn";
    }
    function i($) {
      return $.lastRun.present ? $.lastRun.tone === "ok" ? "success" : $.lastRun.tone === "error" ? "danger" : "info" : "secondary";
    }
    const o = e, r = t, a = ($) => $.labels.slice(0, Kl), s = ($) => $.labels.slice(Kl), l = ($) => [$.subline, $.location.present ? $.location.title : ""].filter(Boolean).join(" · "), c = j(null), u = j(""), d = j(""), h = j(null), p = j(null), v = j(""), g = j(null), m = W({
      get: () => p.value !== null,
      set: ($) => {
        $ || O();
      }
    }), b = W(() => {
      const $ = p.value;
      if (!$) return null;
      const k = o.items.find((A) => A.kind === "row" && A.row.id === $);
      return k?.kind === "row" ? k.row : null;
    });
    function E($, k) {
      k.stopPropagation();
      const A = c.value !== $;
      c.value = A ? $ : null, u.value = "", r("label-error", ""), A && Ve(y);
    }
    function y() {
      const $ = h.value?.$el;
      $ instanceof HTMLInputElement && $.focus();
    }
    function w() {
      c.value = null, u.value = "";
    }
    async function S($, k) {
      d.value = $, r("label-error", "");
      try {
        const A = await Ud($, k);
        r("labels-saved", $, A);
      } catch (A) {
        r("label-error", We(A, "Couldn’t update labels."));
      } finally {
        d.value = "";
      }
    }
    async function N($) {
      const k = lo($.labels), A = ly(k, u.value);
      u.value = "", A !== k && await S($.id, A);
    }
    async function F($, k, A) {
      A.stopPropagation(), await S($.id, uy(lo($.labels), k));
    }
    function T($, k) {
      if (k.stopPropagation(), p.value === $) {
        O();
        return;
      }
      p.value = $, g.value = k.currentTarget instanceof HTMLElement ? k.currentTarget : null;
    }
    function O() {
      p.value = null, g.value = null;
    }
    function P($) {
      $.disabled || !$.command || $.command();
    }
    async function V($) {
      if (!(!$.status.published || v.value)) {
        v.value = $.id, r("export-error", "");
        try {
          const k = await Wd($.id);
          qs(Zd(k.title), k), O();
        } catch (k) {
          r("export-error", We(k, "Couldn’t export this Workflow."));
        } finally {
          v.value = "";
        }
      }
    }
    function I($) {
      const k = g.value;
      O(), r("ask-delete", $, k);
    }
    function H($) {
      const k = g.value;
      O(), r("share", $, k);
    }
    const _ = W(() => {
      const $ = b.value;
      if (!$) return [];
      const k = $.status.published && v.value !== $.id, A = $.status.published ? "Export" : "Export unavailable. Publish this Workflow before exporting it.";
      return [
        {
          label: "Share",
          icon: "tabler:share",
          title: "Share this Workflow",
          command: () => H($)
        },
        { separator: !0 },
        {
          label: A,
          visibleLabel: "Export",
          icon: "tabler:download",
          disabled: !k,
          title: $.status.published ? "Download this published Workflow as JSON" : "Publish this Workflow before exporting it",
          command: () => V($)
        },
        { separator: !0 },
        {
          label: "Delete",
          icon: "tabler:trash",
          title: "Delete this Workflow",
          danger: !0,
          command: () => I($)
        }
      ];
    });
    return ($, k) => (x(), M(fe, null, [
      C("div", Ty, [
        k[5] || (k[5] = C("div", {
          class: "wf-table-head",
          role: "row"
        }, [
          C("span", { role: "columnheader" }, "Name"),
          C("span", { role: "columnheader" }, "Status"),
          C("span", { role: "columnheader" }, "Last run"),
          C("span", { role: "columnheader" }, "Labels"),
          C("span", { role: "columnheader" }, "Updated"),
          C("span", {
            role: "columnheader",
            class: "wf-sr-only"
          }, "Actions")
        ], -1)),
        (x(!0), M(fe, null, Oe(e.items, (A) => (x(), M(fe, {
          key: A.key
        }, [
          A.kind === "header" ? (x(), M("div", My, [
            z(f(ae), {
              icon: A.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Be((x(), M("span", Oy, [
              ue(Z(A.header), 1)
            ])), [
              [f(He)]
            ]),
            C("span", Ry, Z(A.count), 1)
          ])) : (x(), M("div", {
            key: 1,
            class: "kx-row wf-row",
            role: "row",
            tabindex: "0",
            onClick: (B) => !A.row.deleting_at && r("open", A.row.id),
            onKeydown: [
              ot(qe((B) => !A.row.deleting_at && r("open", A.row.id), ["self"]), ["enter"]),
              ot(qe((B) => !A.row.deleting_at && r("open", A.row.id), ["self", "prevent"]), ["space"])
            ]
          }, [
            C("span", Py, [
              C("span", Ly, [
                z(f(ae), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              C("span", Vy, [
                z(Ny, {
                  state: A.row,
                  onRetry: (B) => I(A.row)
                }, null, 8, ["state", "onRetry"]),
                C("span", zy, [
                  Be((x(), M("strong", null, [
                    ue(Z(A.row.title), 1)
                  ])), [
                    [f(He)]
                  ])
                ]),
                l(A.row) ? Be((x(), M("span", By, [
                  ue(Z(l(A.row)), 1)
                ])), [
                  [f(He)]
                ]) : J("", !0)
              ])
            ]),
            C("span", Fy, [
              z(f(wt), {
                class: "wf-status-tag",
                severity: n(A.row.status.tone),
                title: A.row.status.hasDraft && A.row.status.published ? "Published, with unpublished draft edits" : A.row.status.published ? "Published" : "Not published yet"
              }, {
                default: ie(() => [
                  A.row.status.hasDraft && A.row.status.published ? (x(), se(f(ae), {
                    key: 0,
                    icon: "tabler:pencil",
                    class: "wf-pill-ico",
                    "aria-hidden": "true"
                  })) : J("", !0),
                  ue(" " + Z(A.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            C("span", Hy, [
              z(f(wt), {
                class: "wf-last-run-tag",
                severity: i(A.row),
                title: A.row.lastRun.title
              }, {
                default: ie(() => [
                  A.row.lastRun.present && A.row.lastRun.tone === "pending" ? (x(), se(f(bt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : (x(), se(f(ae), {
                    key: 1,
                    icon: A.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  C("span", null, Z(A.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              A.row.lastRun.cause ? Be((x(), M("span", qy, [
                ue(Z(A.row.lastRun.cause), 1)
              ])), [
                [f(He)]
              ]) : J("", !0)
            ]),
            C("span", {
              class: "wf-labels-cell",
              role: "cell",
              "data-label": "Labels",
              onClick: k[2] || (k[2] = qe(() => {
              }, ["stop"]))
            }, [
              (x(!0), M(fe, null, Oe(a(A.row), (B) => (x(), M("span", {
                key: B,
                class: "wf-label-chip"
              }, [
                Be((x(), M("span", Uy, [
                  ue(Z(B), 1)
                ])), [
                  [f(He)]
                ]),
                z(f(pe), {
                  class: "wf-label-x",
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Remove label ${B}`,
                  disabled: !!A.row.deleting_at || d.value === A.row.id,
                  onClick: qe((q) => F(A.row, B, q), ["stop"])
                }, {
                  default: ie(() => [
                    z(f(ae), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])
              ]))), 128)),
              s(A.row).length && c.value !== A.row.id ? (x(), M("span", {
                key: 0,
                class: "wf-label-more",
                title: s(A.row).join(", ")
              }, "+" + Z(s(A.row).length), 9, Wy)) : J("", !0),
              c.value === A.row.id ? (x(), M(fe, { key: 1 }, [
                z(f(st), {
                  ref_for: !0,
                  ref_key: "labelInputRef",
                  ref: h,
                  modelValue: u.value,
                  "onUpdate:modelValue": k[0] || (k[0] = (B) => u.value = B),
                  class: "wf-label-input",
                  type: "text",
                  placeholder: "Add label…",
                  "aria-label": `Add a label to ${A.row.title}`,
                  onClick: k[1] || (k[1] = qe(() => {
                  }, ["stop"])),
                  onKeydown: [
                    ot(qe((B) => N(A.row), ["stop", "prevent"]), ["enter"]),
                    ot(qe(w, ["stop"]), ["escape"])
                  ]
                }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
                z(f(pe), {
                  class: "wf-label-done",
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": "Done editing labels",
                  onClick: qe(w, ["stop"])
                }, {
                  default: ie(() => [
                    z(f(ae), {
                      icon: "tabler:check",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })
              ], 64)) : (x(), se(f(pe), {
                key: 2,
                class: "wf-label-add",
                text: "",
                severity: "secondary",
                "aria-label": `Add a label to ${A.row.title}`,
                disabled: !!A.row.deleting_at || d.value === A.row.id,
                loading: d.value === A.row.id,
                onClick: qe((B) => E(A.row.id, B), ["stop"])
              }, {
                default: ie(() => [
                  d.value !== A.row.id ? (x(), se(f(ae), {
                    key: 0,
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  })) : J("", !0),
                  A.row.labels.length ? J("", !0) : (x(), M("span", Yy, "Label"))
                ]),
                _: 2
              }, 1032, ["aria-label", "disabled", "loading", "onClick"]))
            ]),
            Be((x(), M("span", Gy, [
              ue(Z(A.row.updated), 1)
            ])), [
              [f(He)]
            ]),
            C("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: k[3] || (k[3] = qe(() => {
              }, ["stop"]))
            }, [
              z(f(pe), {
                class: Ie(["wf-row-menu-btn", p.value === A.row.id && "is-open"]),
                disabled: !!A.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${A.row.title}`,
                "aria-expanded": p.value === A.row.id,
                onClick: qe((B) => T(A.row.id, B), ["stop"])
              }, {
                default: ie(() => [
                  z(f(ae), {
                    icon: "tabler:dots-vertical",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "class", "aria-label", "aria-expanded", "onClick"])
            ])
          ], 40, Dy))
        ], 64))), 128))
      ]),
      z(Kd, {
        open: m.value,
        "onUpdate:open": k[4] || (k[4] = (A) => m.value = A),
        anchor: g.value,
        align: "right",
        width: 190
      }, {
        default: ie(() => [
          C("div", jy, [
            (x(!0), M(fe, null, Oe(_.value, (A, B) => (x(), M(fe, { key: B }, [
              A.separator ? (x(), M("div", Xy)) : (x(), M("button", {
                key: 1,
                type: "button",
                class: Ie(["wf-row-menu-item", A.danger && "wf-row-menu-item--danger"]),
                role: "menuitem",
                title: A.title,
                disabled: A.disabled,
                "aria-label": A.label,
                onClick: (q) => P(A)
              }, [
                A.icon ? (x(), se(f(ae), {
                  key: 0,
                  icon: A.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : J("", !0),
                C("span", null, Z(A.visibleLabel || A.label), 1)
              ], 10, Ky))
            ], 64))), 128))
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), Jy = { class: "kx-modal-head-icon" }, Qy = { class: "kx-modal-body" }, ew = { class: "kx-field" }, tw = { class: "kx-field" }, nw = /* @__PURE__ */ ye({
  __name: "ImportModal",
  props: {
    open: { type: Boolean }
  },
  emits: ["close", "open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(""), r = j(!1), a = j(""), s = j(null), l = { severity: "secondary", outlined: !0 }, c = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    ke(() => n.open, (p) => {
      p && (o.value = "", a.value = "", s.value?.clear());
    });
    function u(p) {
      p || i("close");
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
      if (r.value) return;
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
      r.value = !0, a.value = "";
      try {
        const { flowId: g } = await Jg(v);
        i("open", g);
      } catch (g) {
        a.value = We(g, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (p, v) => (x(), se(f(en), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: ie(() => [
        C("span", Jy, [
          z(f(ae), {
            icon: "tabler:file-import",
            "aria-hidden": "true"
          })
        ]),
        v[2] || (v[2] = C("div", {
          class: "kx-modal-head-text",
          style: { flex: "1" }
        }, [
          C("div", { class: "kx-modal-head-title" }, "Import a Workflow"),
          C("div", { class: "kx-modal-head-sub" }, "Paste an exported Workflow or choose a file. We’ll create a draft copy.")
        ], -1))
      ]),
      footer: ie(() => [
        z(f(pe), {
          severity: "secondary",
          text: "",
          onClick: v[1] || (v[1] = (g) => i("close"))
        }, {
          default: ie(() => [...v[4] || (v[4] = [
            ue("Cancel", -1)
          ])]),
          _: 1
        }),
        z(f(pe), {
          disabled: r.value,
          loading: r.value,
          onClick: h
        }, {
          default: ie(() => [
            r.value ? J("", !0) : (x(), se(f(ae), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            v[5] || (v[5] = C("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: ie(() => [
        C("div", Qy, [
          C("div", ew, [
            z(f(Tg), {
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
                z(f(ae), {
                  icon: "tabler:upload",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 512)
          ]),
          C("div", tw, [
            v[3] || (v[3] = C("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            z(f(Bs), {
              modelValue: o.value,
              "onUpdate:modelValue": v[0] || (v[0] = (g) => o.value = g),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          a.value ? (x(), se(f(Fe), {
            key: 0,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              ue(Z(a.value), 1)
            ]),
            _: 1
          })) : J("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Mr = "kickside-share";
function ow(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Jd(e, t, n, i) {
  if (e.innerHTML = "", !customElements.get(Mr))
    try {
      await er(Mr, { timeoutMs: 8e3 });
    } catch {
    }
  const o = document.createElement(Mr);
  o.setAttribute("config", JSON.stringify(ow(t, n))), o.style.display = "block";
  let r = null, a = !1, s = !1;
  const l = () => {
    s || (s = !0, r?.disconnect(), i());
  }, c = () => {
    !!o.shadowRoot?.querySelector('[role="dialog"]') ? a = !0 : a && l();
  };
  return o.addEventListener("close", l), e.appendChild(o), queueMicrotask(() => {
    o.shadowRoot && (r = new MutationObserver(c), r.observe(o.shadowRoot, { childList: !0, subtree: !0 }), c());
  }), o;
}
const iw = { class: "kx-modal-head-icon" }, rw = { class: "kx-modal-body" }, aw = { class: "kx-field" }, sw = { class: "kx-field" }, lw = {
  key: 0,
  class: "wf-create-place"
}, uw = { class: "kx-modal-head-icon wf-del-icon" }, cw = { class: "kx-modal-body" }, dw = { class: "wf-del-note" }, fw = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, hw = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, pw = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, vw = { class: "kx-empty-sub" }, mw = {
  key: 3,
  class: "kx-empty"
}, gw = { class: "kx-empty-ico" }, yw = {
  key: 4,
  class: "kx-empty"
}, ww = { class: "kx-empty-ico" }, bw = { class: "kx-empty-title" }, _w = { class: "kx-empty-sub" }, kw = /* @__PURE__ */ ye({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = _d(), o = W(() => {
      const re = i.value || {};
      return (typeof re.parentId == "string" ? re.parentId : "").trim();
    }), r = j([]), a = j(!0), s = j(""), l = j(!1), c = W(() => a.value && r.value.length === 0), u = j(""), d = j(""), h = j(""), p = j(""), v = j(!1), g = j(null), m = j("flat"), b = j(""), E = j(!1), y = j(!1), w = j(null), S = j(null), N = j(null), F = j(null), T = j(null);
    let O = 0;
    function P(re = null) {
      O += 1;
      const te = N.value?.getRootNode();
      F.value = te?.activeElement instanceof HTMLElement ? te.activeElement : null, T.value = re;
    }
    async function V() {
      const re = O, te = F.value, de = T.value;
      await Ve();
      const be = N.value?.getRootNode();
      await Yd({
        root: be ?? null,
        target: te,
        fallback: de,
        isCurrent: () => re === O
      }) && (O += 1, F.value = null, T.value = null);
    }
    const I = new hy({
      createWorkflow: (re, te) => og(re, te),
      applyScaffold: (re) => Td(re, yy()).then(() => {
      }),
      setLabels: (re, te) => Ud(re, te).then(() => {
      }),
      deleteWorkflow: (re) => Vl(re)
    }), H = W(() => ry(r.value)), _ = W(() => sy(H.value)), $ = W(() => {
      const re = d.value.trim().toLowerCase();
      let te = H.value.filter((de) => re ? `${de.title} ${de.id}`.toLowerCase().includes(re) : !0);
      return g.value !== null && (te = dy(te, g.value)), te;
    }), k = W(() => fy($.value)), A = W(() => {
      if (m.value !== "label") return $.value.map((te) => ({ kind: "row", key: te.id, row: te }));
      const re = [];
      for (const te of k.value) {
        re.push({ kind: "header", key: `h:${te.key}`, header: te.header, empty: te.key === ir, count: te.rows.length });
        for (const de of te.rows) re.push({ kind: "row", key: `${te.key}:${de.id}`, row: de });
      }
      return re;
    }), B = W(() => r.value.length);
    function q(re, te) {
      r.value = r.value.map((de) => de.id === re ? { ...de, labels: te } : de);
    }
    const U = Kg();
    async function ne() {
      const re = U();
      a.value = !0, s.value = "";
      try {
        const te = await Ad();
        re() && (r.value = te, l.value = !0);
      } catch (te) {
        re() && (s.value = We(te, "Couldn’t load your Workflows."));
      } finally {
        re() && (a.value = !1);
      }
    }
    const ce = W(() => !!h.value.trim() && !v.value);
    function G() {
      P(), h.value = "", p.value = "", u.value = "", E.value = !0;
    }
    function Q() {
      E.value = !1, V(), I.pendingDraftId && I.abandon().then(ne);
    }
    async function K() {
      if (!E.value || v.value) return;
      const re = h.value.trim();
      if (!re) {
        u.value = "Name your Workflow first.";
        return;
      }
      v.value = !0, u.value = "";
      try {
        const te = await I.create(re, p.value, o.value || void 0);
        E.value = !1, n("open", te);
      } catch (te) {
        u.value = We(te, "Couldn’t create the Workflow.");
      } finally {
        v.value = !1;
      }
    }
    const X = j(null), oe = j(!1), le = j(!1), he = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function _e() {
      P(), y.value = !0;
    }
    function $e() {
      y.value = !1, V();
    }
    function me(re) {
      const te = Array.from(N.value?.querySelectorAll("button[aria-label]") ?? []).find((de) => de.getAttribute("aria-label") === `Actions for ${re.title}`) ?? null;
      P(te), le.value = !1, X.value = re;
    }
    function ge() {
      le.value = !1, X.value = null, V();
    }
    async function L() {
      le.value && (le.value = !1, await Ve(), N.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), O += 1, F.value = null, T.value = null);
    }
    async function R() {
      const re = X.value;
      if (!(!re || oe.value)) {
        oe.value = !0, u.value = "";
        try {
          await Vl(re.id), ee(re.id), await ne(), le.value = !0, X.value = null;
        } catch (te) {
          u.value = We(te, "Couldn’t delete this Workflow.");
        } finally {
          oe.value = !1;
        }
      }
    }
    async function D(re) {
      const te = Array.from(N.value?.querySelectorAll("button[aria-label]") ?? []).find((de) => de.getAttribute("aria-label") === `Actions for ${re.title}`) ?? null;
      P(te), w.value = re, await Ve(), S.value && await Jd(S.value, re.id, re.title, Y);
    }
    function Y() {
      w.value = null, V();
    }
    kd(ne);
    const { acceptDeletion: ee } = Xg(r, (re) => re.id, void 0, ne);
    return (re, te) => (x(), M("div", {
      ref_key: "rootEl",
      ref: N,
      class: "wf-list kx"
    }, [
      z(Sy, {
        "total-count": l.value ? B.value : null,
        "label-vocab": _.value,
        q: d.value,
        "onUpdate:q": te[0] || (te[0] = (de) => d.value = de),
        "label-filter": g.value,
        "onUpdate:labelFilter": te[1] || (te[1] = (de) => g.value = de),
        "group-by": m.value,
        "onUpdate:groupBy": te[2] || (te[2] = (de) => m.value = de),
        onImport: _e,
        onCreate: G
      }, null, 8, ["total-count", "label-vocab", "q", "label-filter", "group-by"]),
      u.value ? (x(), se(f(Fe), {
        key: 0,
        class: "wf-banner",
        severity: "error",
        onClose: te[3] || (te[3] = (de) => u.value = "")
      }, {
        default: ie(() => [
          ue(Z(u.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      b.value ? (x(), se(f(Fe), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: te[4] || (te[4] = (de) => b.value = "")
      }, {
        default: ie(() => [
          ue(Z(b.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      z(f(en), {
        visible: E.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: he,
        "aria-label": "New Workflow",
        "onUpdate:visible": te[7] || (te[7] = (de) => {
          de || Q();
        })
      }, {
        header: ie(() => [
          C("span", iw, [
            z(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          te[13] || (te[13] = C("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            C("div", { class: "kx-modal-head-title" }, "New Workflow"),
            C("div", { class: "kx-modal-head-sub" }, "Start with inputs and a result. Add an Error exit only when you need one.")
          ], -1))
        ]),
        footer: ie(() => [
          z(f(pe), {
            severity: "secondary",
            text: "",
            onClick: Q
          }, {
            default: ie(() => [...te[17] || (te[17] = [
              ue("Cancel", -1)
            ])]),
            _: 1
          }),
          z(f(pe), {
            disabled: !ce.value,
            loading: v.value,
            onClick: K
          }, {
            default: ie(() => [
              v.value ? J("", !0) : (x(), se(f(ae), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              te[18] || (te[18] = C("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ie(() => [
          C("div", rw, [
            C("div", aw, [
              te[14] || (te[14] = C("label", { class: "kx-field-lbl" }, "Name", -1)),
              z(f(st), {
                modelValue: h.value,
                "onUpdate:modelValue": te[5] || (te[5] = (de) => h.value = de),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: ot(K, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            C("div", sw, [
              te[15] || (te[15] = C("label", { class: "kx-field-lbl" }, [
                ue("Label "),
                C("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              z(f(st), {
                modelValue: p.value,
                "onUpdate:modelValue": te[6] || (te[6] = (de) => p.value = de),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: ot(K, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? (x(), M("p", lw, [
              z(f(ae), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              te[16] || (te[16] = C("span", null, "Placed in the selected folder.", -1))
            ])) : J("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      z(nw, {
        open: y.value,
        onClose: $e,
        onOpen: te[8] || (te[8] = (de) => n("open", de))
      }, null, 8, ["open"]),
      z(f(en), {
        visible: !!X.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: he,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": te[9] || (te[9] = (de) => {
          de || ge();
        }),
        onAfterHide: L
      }, {
        header: ie(() => [
          C("span", uw, [
            z(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          te[19] || (te[19] = C("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            C("div", { class: "kx-modal-head-title" }, "Delete Workflow"),
            C("div", { class: "kx-modal-head-sub" }, "This removes the Workflow and its history. It can’t be undone.")
          ], -1))
        ]),
        footer: ie(() => [
          z(f(pe), {
            severity: "secondary",
            text: "",
            onClick: ge
          }, {
            default: ie(() => [...te[22] || (te[22] = [
              ue("Cancel", -1)
            ])]),
            _: 1
          }),
          z(f(pe), {
            severity: "danger",
            disabled: oe.value,
            loading: oe.value,
            onClick: R
          }, {
            default: ie(() => [
              oe.value ? J("", !0) : (x(), se(f(ae), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              te[23] || (te[23] = C("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ie(() => [
          C("div", cw, [
            C("p", dw, [
              te[20] || (te[20] = ue("Delete ", -1)),
              C("strong", null, Z(X.value?.title), 1),
              te[21] || (te[21] = ue("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      C("main", {
        class: Ie(["kx-body", { "kx-body--state": !c.value && !$.value.length }])
      }, [
        s.value && r.value.length ? (x(), se(f(Fe), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ie(() => [
            ue(Z(s.value) + " ", 1),
            z(f(pe), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: ne
            })
          ]),
          _: 1
        })) : J("", !0),
        c.value ? (x(), M("div", fw, [
          C("div", hw, [
            (x(), M(fe, null, Oe(3, (de) => C("div", {
              key: de,
              class: "wf-list-skeleton-row"
            }, [
              z(f(Ll), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              z(f(Ll), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : s.value && !r.value.length ? (x(), M("div", pw, [
          te[24] || (te[24] = C("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          C("p", vw, Z(s.value), 1),
          z(f(pe), {
            label: "Retry",
            onClick: ne
          })
        ])) : !$.value.length && !d.value.trim() && g.value === null ? (x(), M("div", mw, [
          C("div", gw, [
            z(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          te[26] || (te[26] = C("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          te[27] || (te[27] = C("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1)),
          z(f(pe), { onClick: G }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              te[25] || (te[25] = C("span", null, "New Workflow", -1))
            ]),
            _: 1
          })
        ])) : $.value.length ? (x(), se(Zy, {
          key: 5,
          items: A.value,
          onOpen: te[10] || (te[10] = (de) => n("open", de)),
          onLabelsSaved: q,
          onLabelError: te[11] || (te[11] = (de) => b.value = de),
          onExportError: te[12] || (te[12] = (de) => u.value = de),
          onShare: D,
          onAskDelete: me
        }, null, 8, ["items"])) : (x(), M("div", yw, [
          C("div", ww, [
            z(f(ae), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          C("p", bw, Z(g.value !== null ? "No Workflows with this label" : "No matches"), 1),
          C("p", _w, Z(g.value !== null ? "No Workflows carry this label yet — add it to a Workflow from its row." : `Nothing matches "${d.value}".`), 1)
        ]))
      ], 2),
      w.value ? (x(), M("div", {
        key: 2,
        ref_key: "shareHost",
        ref: S
      }, null, 512)) : J("", !0)
    ], 512));
  }
});
function ho(e) {
  return Ed() ? (ui(e), !0) : !1;
}
function Lt(e) {
  return typeof e == "function" ? e() : f(e);
}
const Ew = typeof window < "u" && typeof document < "u", xw = (e) => typeof e < "u", $w = Object.prototype.toString, Sw = (e) => $w.call(e) === "[object Object]", Cw = () => {
};
function Nw(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const Qd = (e) => e();
function Iw(e = Qd) {
  const t = j(!0);
  function n() {
    t.value = !1;
  }
  function i() {
    t.value = !0;
  }
  const o = (...r) => {
    t.value && e(...r);
  };
  return { isActive: Zm(t), pause: n, resume: i, eventFilter: o };
}
function Zl(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function Aw(e, t, n = {}) {
  const {
    eventFilter: i = Qd,
    ...o
  } = n;
  return ke(
    e,
    Nw(
      i,
      t
    ),
    o
  );
}
function kn(e, t, n = {}) {
  const {
    eventFilter: i,
    ...o
  } = n, { eventFilter: r, pause: a, resume: s, isActive: l } = Iw(i);
  return { stop: Aw(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: a, resume: s, isActive: l };
}
function Tw(e, t = {}) {
  if (!Ms(e))
    return Xm(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = Km(() => ({
      get() {
        return e.value[i];
      },
      set(o) {
        var r;
        if ((r = Lt(t.replaceRef)) != null ? r : !0)
          if (Array.isArray(e.value)) {
            const s = [...e.value];
            s[i] = o, e.value = s;
          } else {
            const s = { ...e.value, [i]: o };
            Object.setPrototypeOf(s, Object.getPrototypeOf(e.value)), e.value = s;
          }
        else
          e.value[i] = o;
      }
    }));
  return n;
}
function Xa(e, t = !1) {
  function n(d, { flush: h = "sync", deep: p = !1, timeout: v, throwOnTimeout: g } = {}) {
    let m = null;
    const E = [new Promise((y) => {
      m = ke(
        e,
        (w) => {
          d(w) !== t && (m?.(), y(w));
        },
        {
          flush: h,
          deep: p,
          immediate: !0
        }
      );
    })];
    return v != null && E.push(
      Zl(v, g).then(() => Lt(e)).finally(() => m?.())
    ), Promise.race(E);
  }
  function i(d, h) {
    if (!Ms(d))
      return n((w) => w === d, h);
    const { flush: p = "sync", deep: v = !1, timeout: g, throwOnTimeout: m } = h ?? {};
    let b = null;
    const y = [new Promise((w) => {
      b = ke(
        [e, d],
        ([S, N]) => {
          t !== (S === N) && (b?.(), w(S));
        },
        {
          flush: p,
          deep: v,
          immediate: !0
        }
      );
    })];
    return g != null && y.push(
      Zl(g, m).then(() => Lt(e)).finally(() => (b?.(), Lt(e)))
    ), Promise.race(y);
  }
  function o(d) {
    return n((h) => !!h, d);
  }
  function r(d) {
    return i(null, d);
  }
  function a(d) {
    return i(void 0, d);
  }
  function s(d) {
    return n(Number.isNaN, d);
  }
  function l(d, h) {
    return n((p) => {
      const v = Array.from(p);
      return v.includes(d) || v.includes(Lt(d));
    }, h);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, h) {
    let p = -1;
    return n(() => (p += 1, p >= d), h);
  }
  return Array.isArray(Lt(e)) ? {
    toMatch: n,
    toContains: l,
    changed: c,
    changedTimes: u,
    get not() {
      return Xa(e, !t);
    }
  } : {
    toMatch: n,
    toBe: i,
    toBeTruthy: o,
    toBeNull: r,
    toBeNaN: s,
    toBeUndefined: a,
    changed: c,
    changedTimes: u,
    get not() {
      return Xa(e, !t);
    }
  };
}
function Ka(e) {
  return Xa(e);
}
function Mw(e) {
  var t;
  const n = Lt(e);
  return (t = n?.$el) != null ? t : n;
}
const ef = Ew ? window : void 0;
function tf(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = ef) : [t, n, i, o] = e, !t)
    return Cw;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], a = () => {
    r.forEach((u) => u()), r.length = 0;
  }, s = (u, d, h, p) => (u.addEventListener(d, h, p), () => u.removeEventListener(d, h, p)), l = ke(
    () => [Mw(t), Lt(o)],
    ([u, d]) => {
      if (a(), !u)
        return;
      const h = Sw(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((p) => i.map((v) => s(u, p, v, h)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), a();
  };
  return ho(c), c;
}
function Ow(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Jl(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = ef,
    eventName: r = "keydown",
    passive: a = !1,
    dedupe: s = !1
  } = i, l = Ow(t);
  return tf(o, r, (u) => {
    u.repeat && Lt(s) || l(u) && n(u);
  }, a);
}
function Rw(e) {
  return JSON.parse(JSON.stringify(e));
}
function Or(e, t, n, i = {}) {
  var o, r, a;
  const {
    clone: s = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: h
  } = i, p = zn(), v = n || p?.emit || ((o = p?.$emit) == null ? void 0 : o.bind(p)) || ((a = (r = p?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : a.bind(p?.proxy));
  let g = c;
  t || (t = "modelValue"), g = g || `update:${t.toString()}`;
  const m = (y) => s ? typeof s == "function" ? s(y) : Rw(y) : y, b = () => xw(e[t]) ? m(e[t]) : d, E = (y) => {
    h ? h(y) && v(g, y) : v(g, y);
  };
  if (l) {
    const y = b(), w = j(y);
    let S = !1;
    return ke(
      () => e[t],
      (N) => {
        S || (S = !0, w.value = m(N), Ve(() => S = !1));
      }
    ), ke(
      w,
      (N) => {
        !S && (N !== e[t] || u) && E(N);
      },
      { deep: u }
    ), w;
  } else
    return W({
      get() {
        return b();
      },
      set(y) {
        E(y);
      }
    });
}
var Dw = { value: () => {
} };
function rr() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i))
      throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new di(n);
}
function di(e) {
  this._ = e;
}
function Pw(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
di.prototype = rr.prototype = {
  constructor: di,
  on: function(e, t) {
    var n = this._, i = Pw(e + "", n), o, r = -1, a = i.length;
    if (arguments.length < 2) {
      for (; ++r < a; )
        if ((o = (e = i[r]).type) && (o = Lw(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < a; )
      if (o = (e = i[r]).type)
        n[o] = Ql(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = Ql(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new di(e);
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
function Lw(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Ql(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Dw, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Za = "http://www.w3.org/1999/xhtml";
const eu = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Za,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ar(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), eu.hasOwnProperty(t) ? { space: eu[t], local: e } : e;
}
function Vw(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Za && t.documentElement.namespaceURI === Za ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function zw(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function nf(e) {
  var t = ar(e);
  return (t.local ? zw : Vw)(t);
}
function Bw() {
}
function Us(e) {
  return e == null ? Bw : function() {
    return this.querySelector(e);
  };
}
function Fw(e) {
  typeof e != "function" && (e = Us(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new lt(i, this._parents);
}
function Hw(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function qw() {
  return [];
}
function of(e) {
  return e == null ? qw : function() {
    return this.querySelectorAll(e);
  };
}
function Uw(e) {
  return function() {
    return Hw(e.apply(this, arguments));
  };
}
function Ww(e) {
  typeof e == "function" ? e = Uw(e) : e = of(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var a = t[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (i.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new lt(i, o);
}
function rf(e) {
  return function() {
    return this.matches(e);
  };
}
function af(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Yw = Array.prototype.find;
function Gw(e) {
  return function() {
    return Yw.call(this.children, e);
  };
}
function jw() {
  return this.firstElementChild;
}
function Xw(e) {
  return this.select(e == null ? jw : Gw(typeof e == "function" ? e : af(e)));
}
var Kw = Array.prototype.filter;
function Zw() {
  return Array.from(this.children);
}
function Jw(e) {
  return function() {
    return Kw.call(this.children, e);
  };
}
function Qw(e) {
  return this.selectAll(e == null ? Zw : Jw(typeof e == "function" ? e : af(e)));
}
function eb(e) {
  typeof e != "function" && (e = rf(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new lt(i, this._parents);
}
function sf(e) {
  return new Array(e.length);
}
function tb() {
  return new lt(this._enter || this._groups.map(sf), this._parents);
}
function Ii(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Ii.prototype = {
  constructor: Ii,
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
function nb(e) {
  return function() {
    return e;
  };
}
function ob(e, t, n, i, o, r) {
  for (var a = 0, s, l = t.length, c = r.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = r[a], i[a] = s) : n[a] = new Ii(e, r[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function ib(e, t, n, i, o, r, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, r[s], s, r) + "", (l = c.get(p)) ? (i[s] = l, l.__data__ = r[s], c.delete(p)) : n[s] = new Ii(e, r[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function rb(e) {
  return e.__data__;
}
function ab(e, t) {
  if (!arguments.length)
    return Array.from(this, rb);
  var n = t ? ib : ob, i = this._parents, o = this._groups;
  typeof e != "function" && (e = nb(e));
  for (var r = o.length, a = new Array(r), s = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = sb(e.call(u, u && u.__data__, c, i)), v = p.length, g = s[c] = new Array(v), m = a[c] = new Array(v), b = l[c] = new Array(h);
    n(u, d, g, m, b, p, t);
    for (var E = 0, y = 0, w, S; E < v; ++E)
      if (w = g[E]) {
        for (E >= y && (y = E + 1); !(S = m[y]) && ++y < v; )
          ;
        w._next = S || null;
      }
  }
  return a = new lt(a, i), a._enter = s, a._exit = l, a;
}
function sb(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function lb() {
  return new lt(this._exit || this._groups.map(sf), this._parents);
}
function ub(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function cb(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, a = Math.min(o, r), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new lt(s, this._parents);
}
function db() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], a; --o >= 0; )
      (a = i[o]) && (r && a.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(a, r), r = a);
  return this;
}
function fb(e) {
  e || (e = hb);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var a = n[r], s = a.length, l = o[r] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new lt(o, this._parents).order();
}
function hb(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function pb() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function vb() {
  return Array.from(this);
}
function mb() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var a = i[o];
      if (a)
        return a;
    }
  return null;
}
function gb() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function yb() {
  return !this.node();
}
function wb(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, a = o.length, s; r < a; ++r)
      (s = o[r]) && e.call(s, s.__data__, r, o);
  return this;
}
function bb(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function _b(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function kb(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Eb(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function xb(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function $b(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Sb(e, t) {
  var n = ar(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? _b : bb : typeof t == "function" ? n.local ? $b : xb : n.local ? Eb : kb)(n, t));
}
function lf(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Cb(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Nb(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Ib(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function Ab(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Cb : typeof t == "function" ? Ib : Nb)(e, t, n ?? "")) : Mn(this.node(), e);
}
function Mn(e, t) {
  return e.style.getPropertyValue(t) || lf(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Tb(e) {
  return function() {
    delete this[e];
  };
}
function Mb(e, t) {
  return function() {
    this[e] = t;
  };
}
function Ob(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Rb(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Tb : typeof t == "function" ? Ob : Mb)(e, t)) : this.node()[e];
}
function uf(e) {
  return e.trim().split(/^|\s+/);
}
function Ws(e) {
  return e.classList || new cf(e);
}
function cf(e) {
  this._node = e, this._names = uf(e.getAttribute("class") || "");
}
cf.prototype = {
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
function df(e, t) {
  for (var n = Ws(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function ff(e, t) {
  for (var n = Ws(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function Db(e) {
  return function() {
    df(this, e);
  };
}
function Pb(e) {
  return function() {
    ff(this, e);
  };
}
function Lb(e, t) {
  return function() {
    (t.apply(this, arguments) ? df : ff)(this, e);
  };
}
function Vb(e, t) {
  var n = uf(e + "");
  if (arguments.length < 2) {
    for (var i = Ws(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Lb : t ? Db : Pb)(n, t));
}
function zb() {
  this.textContent = "";
}
function Bb(e) {
  return function() {
    this.textContent = e;
  };
}
function Fb(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Hb(e) {
  return arguments.length ? this.each(e == null ? zb : (typeof e == "function" ? Fb : Bb)(e)) : this.node().textContent;
}
function qb() {
  this.innerHTML = "";
}
function Ub(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Wb(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Yb(e) {
  return arguments.length ? this.each(e == null ? qb : (typeof e == "function" ? Wb : Ub)(e)) : this.node().innerHTML;
}
function Gb() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function jb() {
  return this.each(Gb);
}
function Xb() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Kb() {
  return this.each(Xb);
}
function Zb(e) {
  var t = typeof e == "function" ? e : nf(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Jb() {
  return null;
}
function Qb(e, t) {
  var n = typeof e == "function" ? e : nf(e), i = t == null ? Jb : typeof t == "function" ? t : Us(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function e1() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function t1() {
  return this.each(e1);
}
function n1() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function o1() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function i1(e) {
  return this.select(e ? o1 : n1);
}
function r1(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function a1(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function s1(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function l1(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function u1(e, t, n) {
  return function() {
    var i = this.__on, o, r = a1(t);
    if (i) {
      for (var a = 0, s = i.length; a < s; ++a)
        if ((o = i[a]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = r, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), o = { type: e.type, name: e.name, value: t, listener: r, options: n }, i ? i.push(o) : this.__on = [o];
  };
}
function c1(e, t, n) {
  var i = s1(e + ""), o, r = i.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, c = s.length, u; l < c; ++l)
        for (o = 0, u = s[l]; o < r; ++o)
          if ((a = i[o]).type === u.type && a.name === u.name)
            return u.value;
    }
    return;
  }
  for (s = t ? u1 : l1, o = 0; o < r; ++o)
    this.each(s(i[o], t, n));
  return this;
}
function hf(e, t, n) {
  var i = lf(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function d1(e, t) {
  return function() {
    return hf(this, e, t);
  };
}
function f1(e, t) {
  return function() {
    return hf(this, e, t.apply(this, arguments));
  };
}
function h1(e, t) {
  return this.each((typeof t == "function" ? f1 : d1)(e, t));
}
function* p1() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, a; o < r; ++o)
      (a = i[o]) && (yield a);
}
var pf = [null];
function lt(e, t) {
  this._groups = e, this._parents = t;
}
function Ao() {
  return new lt([[document.documentElement]], pf);
}
function v1() {
  return this;
}
lt.prototype = Ao.prototype = {
  constructor: lt,
  select: Fw,
  selectAll: Ww,
  selectChild: Xw,
  selectChildren: Qw,
  filter: eb,
  data: ab,
  enter: tb,
  exit: lb,
  join: ub,
  merge: cb,
  selection: v1,
  order: db,
  sort: fb,
  call: pb,
  nodes: vb,
  node: mb,
  size: gb,
  empty: yb,
  each: wb,
  attr: Sb,
  style: Ab,
  property: Rb,
  classed: Vb,
  text: Hb,
  html: Yb,
  raise: jb,
  lower: Kb,
  append: Zb,
  insert: Qb,
  remove: t1,
  clone: i1,
  datum: r1,
  on: c1,
  dispatch: h1,
  [Symbol.iterator]: p1
};
function vt(e) {
  return typeof e == "string" ? new lt([[document.querySelector(e)]], [document.documentElement]) : new lt([[e]], pf);
}
function m1(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function xt(e, t) {
  if (e = m1(e), t === void 0 && (t = e.currentTarget), t) {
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
const g1 = { passive: !1 }, po = { capture: !0, passive: !1 };
function Rr(e) {
  e.stopImmediatePropagation();
}
function Sn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function vf(e) {
  var t = e.document.documentElement, n = vt(e).on("dragstart.drag", Sn, po);
  "onselectstart" in t ? n.on("selectstart.drag", Sn, po) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function mf(e, t) {
  var n = e.document.documentElement, i = vt(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Sn, po), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Wo = (e) => () => e;
function Ja(e, {
  sourceEvent: t,
  subject: n,
  target: i,
  identifier: o,
  active: r,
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
    target: { value: i, enumerable: !0, configurable: !0 },
    identifier: { value: o, enumerable: !0, configurable: !0 },
    active: { value: r, enumerable: !0, configurable: !0 },
    x: { value: a, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
Ja.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function y1(e) {
  return !e.ctrlKey && !e.button;
}
function w1() {
  return this.parentNode;
}
function b1(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function _1() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function k1() {
  var e = y1, t = w1, n = b1, i = _1, o = {}, r = rr("start", "drag", "end"), a = 0, s, l, c, u, d = 0;
  function h(w) {
    w.on("mousedown.drag", p).filter(i).on("touchstart.drag", m).on("touchmove.drag", b, g1).on("touchend.drag touchcancel.drag", E).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(w, S) {
    if (!(u || !e.call(this, w, S))) {
      var N = y(this, t.call(this, w, S), w, S, "mouse");
      N && (vt(w.view).on("mousemove.drag", v, po).on("mouseup.drag", g, po), vf(w.view), Rr(w), c = !1, s = w.clientX, l = w.clientY, N("start", w));
    }
  }
  function v(w) {
    if (Sn(w), !c) {
      var S = w.clientX - s, N = w.clientY - l;
      c = S * S + N * N > d;
    }
    o.mouse("drag", w);
  }
  function g(w) {
    vt(w.view).on("mousemove.drag mouseup.drag", null), mf(w.view, c), Sn(w), o.mouse("end", w);
  }
  function m(w, S) {
    if (e.call(this, w, S)) {
      var N = w.changedTouches, F = t.call(this, w, S), T = N.length, O, P;
      for (O = 0; O < T; ++O)
        (P = y(this, F, w, S, N[O].identifier, N[O])) && (Rr(w), P("start", w, N[O]));
    }
  }
  function b(w) {
    var S = w.changedTouches, N = S.length, F, T;
    for (F = 0; F < N; ++F)
      (T = o[S[F].identifier]) && (Sn(w), T("drag", w, S[F]));
  }
  function E(w) {
    var S = w.changedTouches, N = S.length, F, T;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), F = 0; F < N; ++F)
      (T = o[S[F].identifier]) && (Rr(w), T("end", w, S[F]));
  }
  function y(w, S, N, F, T, O) {
    var P = r.copy(), V = xt(O || N, S), I, H, _;
    if ((_ = n.call(w, new Ja("beforestart", {
      sourceEvent: N,
      target: h,
      identifier: T,
      active: a,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: P
    }), F)) != null)
      return I = _.x - V[0] || 0, H = _.y - V[1] || 0, function $(k, A, B) {
        var q = V, U;
        switch (k) {
          case "start":
            o[T] = $, U = a++;
            break;
          case "end":
            delete o[T], --a;
          case "drag":
            V = xt(B || A, S), U = a;
            break;
        }
        P.call(
          k,
          w,
          new Ja(k, {
            sourceEvent: A,
            subject: _,
            target: h,
            identifier: T,
            active: U,
            x: V[0] + I,
            y: V[1] + H,
            dx: V[0] - q[0],
            dy: V[1] - q[1],
            dispatch: P
          }),
          F
        );
      };
  }
  return h.filter = function(w) {
    return arguments.length ? (e = typeof w == "function" ? w : Wo(!!w), h) : e;
  }, h.container = function(w) {
    return arguments.length ? (t = typeof w == "function" ? w : Wo(w), h) : t;
  }, h.subject = function(w) {
    return arguments.length ? (n = typeof w == "function" ? w : Wo(w), h) : n;
  }, h.touchable = function(w) {
    return arguments.length ? (i = typeof w == "function" ? w : Wo(!!w), h) : i;
  }, h.on = function() {
    var w = r.on.apply(r, arguments);
    return w === r ? h : w;
  }, h.clickDistance = function(w) {
    return arguments.length ? (d = (w = +w) * w, h) : Math.sqrt(d);
  }, h;
}
function Ys(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function gf(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function To() {
}
var vo = 0.7, Ai = 1 / vo, Cn = "\\s*([+-]?\\d+)\\s*", mo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Tt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", E1 = /^#([0-9a-f]{3,8})$/, x1 = new RegExp(`^rgb\\(${Cn},${Cn},${Cn}\\)$`), $1 = new RegExp(`^rgb\\(${Tt},${Tt},${Tt}\\)$`), S1 = new RegExp(`^rgba\\(${Cn},${Cn},${Cn},${mo}\\)$`), C1 = new RegExp(`^rgba\\(${Tt},${Tt},${Tt},${mo}\\)$`), N1 = new RegExp(`^hsl\\(${mo},${Tt},${Tt}\\)$`), I1 = new RegExp(`^hsla\\(${mo},${Tt},${Tt},${mo}\\)$`), tu = {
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
Ys(To, hn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: nu,
  // Deprecated! Use color.formatHex.
  formatHex: nu,
  formatHex8: A1,
  formatHsl: T1,
  formatRgb: ou,
  toString: ou
});
function nu() {
  return this.rgb().formatHex();
}
function A1() {
  return this.rgb().formatHex8();
}
function T1() {
  return yf(this).formatHsl();
}
function ou() {
  return this.rgb().formatRgb();
}
function hn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = E1.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? iu(t) : n === 3 ? new rt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Yo(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Yo(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = x1.exec(e)) ? new rt(t[1], t[2], t[3], 1) : (t = $1.exec(e)) ? new rt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = S1.exec(e)) ? Yo(t[1], t[2], t[3], t[4]) : (t = C1.exec(e)) ? Yo(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = N1.exec(e)) ? su(t[1], t[2] / 100, t[3] / 100, 1) : (t = I1.exec(e)) ? su(t[1], t[2] / 100, t[3] / 100, t[4]) : tu.hasOwnProperty(e) ? iu(tu[e]) : e === "transparent" ? new rt(NaN, NaN, NaN, 0) : null;
}
function iu(e) {
  return new rt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Yo(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new rt(e, t, n, i);
}
function M1(e) {
  return e instanceof To || (e = hn(e)), e ? (e = e.rgb(), new rt(e.r, e.g, e.b, e.opacity)) : new rt();
}
function Qa(e, t, n, i) {
  return arguments.length === 1 ? M1(e) : new rt(e, t, n, i ?? 1);
}
function rt(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
Ys(rt, Qa, gf(To, {
  brighter(e) {
    return e = e == null ? Ai : Math.pow(Ai, e), new rt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? vo : Math.pow(vo, e), new rt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new rt(cn(this.r), cn(this.g), cn(this.b), Ti(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: ru,
  // Deprecated! Use color.formatHex.
  formatHex: ru,
  formatHex8: O1,
  formatRgb: au,
  toString: au
}));
function ru() {
  return `#${ln(this.r)}${ln(this.g)}${ln(this.b)}`;
}
function O1() {
  return `#${ln(this.r)}${ln(this.g)}${ln(this.b)}${ln((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function au() {
  const e = Ti(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${cn(this.r)}, ${cn(this.g)}, ${cn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Ti(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function cn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function ln(e) {
  return e = cn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function su(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new mt(e, t, n, i);
}
function yf(e) {
  if (e instanceof mt)
    return new mt(e.h, e.s, e.l, e.opacity);
  if (e instanceof To || (e = hn(e)), !e)
    return new mt();
  if (e instanceof mt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), a = NaN, s = r - o, l = (r + o) / 2;
  return s ? (t === r ? a = (n - i) / s + (n < i) * 6 : n === r ? a = (i - t) / s + 2 : a = (t - n) / s + 4, s /= l < 0.5 ? r + o : 2 - r - o, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new mt(a, s, l, e.opacity);
}
function R1(e, t, n, i) {
  return arguments.length === 1 ? yf(e) : new mt(e, t, n, i ?? 1);
}
function mt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
Ys(mt, R1, gf(To, {
  brighter(e) {
    return e = e == null ? Ai : Math.pow(Ai, e), new mt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? vo : Math.pow(vo, e), new mt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new rt(
      Dr(e >= 240 ? e - 240 : e + 120, o, i),
      Dr(e, o, i),
      Dr(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new mt(lu(this.h), Go(this.s), Go(this.l), Ti(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Ti(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${lu(this.h)}, ${Go(this.s) * 100}%, ${Go(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function lu(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Go(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Dr(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Gs = (e) => () => e;
function D1(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function P1(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function L1(e) {
  return (e = +e) == 1 ? wf : function(t, n) {
    return n - t ? P1(t, n, e) : Gs(isNaN(t) ? n : t);
  };
}
function wf(e, t) {
  var n = t - e;
  return n ? D1(e, n) : Gs(isNaN(e) ? t : e);
}
const Mi = (function e(t) {
  var n = L1(t);
  function i(o, r) {
    var a = n((o = Qa(o)).r, (r = Qa(r)).r), s = n(o.g, r.g), l = n(o.b, r.b), c = wf(o.opacity, r.opacity);
    return function(u) {
      return o.r = a(u), o.g = s(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function V1(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function z1(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function B1(e, t) {
  var n = t ? t.length : 0, i = e ? Math.min(n, e.length) : 0, o = new Array(i), r = new Array(n), a;
  for (a = 0; a < i; ++a)
    o[a] = io(e[a], t[a]);
  for (; a < n; ++a)
    r[a] = t[a];
  return function(s) {
    for (a = 0; a < i; ++a)
      r[a] = o[a](s);
    return r;
  };
}
function F1(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return n.setTime(e * (1 - i) + t * i), n;
  };
}
function $t(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function H1(e, t) {
  var n = {}, i = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = io(e[o], t[o]) : i[o] = t[o];
  return function(r) {
    for (o in n)
      i[o] = n[o](r);
    return i;
  };
}
var es = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Pr = new RegExp(es.source, "g");
function q1(e) {
  return function() {
    return e;
  };
}
function U1(e) {
  return function(t) {
    return e(t) + "";
  };
}
function bf(e, t) {
  var n = es.lastIndex = Pr.lastIndex = 0, i, o, r, a = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (i = es.exec(e)) && (o = Pr.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), s[a] ? s[a] += r : s[++a] = r), (i = i[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l.push({ i: a, x: $t(i, o) })), n = Pr.lastIndex;
  return n < t.length && (r = t.slice(n), s[a] ? s[a] += r : s[++a] = r), s.length < 2 ? l[0] ? U1(l[0].x) : q1(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      s[(d = l[u]).i] = d.x(c);
    return s.join("");
  });
}
function io(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Gs(t) : (n === "number" ? $t : n === "string" ? (i = hn(t)) ? (t = i, Mi) : bf : t instanceof hn ? Mi : t instanceof Date ? F1 : z1(t) ? V1 : Array.isArray(t) ? B1 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? H1 : $t)(e, t);
}
var uu = 180 / Math.PI, ts = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function _f(e, t, n, i, o, r) {
  var a, s, l;
  return (a = Math.sqrt(e * e + t * t)) && (e /= a, t /= a), (l = e * n + t * i) && (n -= e * l, i -= t * l), (s = Math.sqrt(n * n + i * i)) && (n /= s, i /= s, l /= s), e * i < t * n && (e = -e, t = -t, l = -l, a = -a), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * uu,
    skewX: Math.atan(l) * uu,
    scaleX: a,
    scaleY: s
  };
}
var jo;
function W1(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ts : _f(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Y1(e) {
  return e == null || (jo || (jo = document.createElementNS("http://www.w3.org/2000/svg", "g")), jo.setAttribute("transform", e), !(e = jo.transform.baseVal.consolidate())) ? ts : (e = e.matrix, _f(e.a, e.b, e.c, e.d, e.e, e.f));
}
function kf(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var g = p.push("translate(", null, t, null, n);
      v.push({ i: g - 4, x: $t(c, d) }, { i: g - 2, x: $t(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function a(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: $t(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function s(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: $t(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var g = p.push(o(p) + "scale(", null, ",", null, ")");
      v.push({ i: g - 4, x: $t(c, d) }, { i: g - 2, x: $t(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, h), a(c.rotate, u.rotate, d, h), s(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var v = -1, g = h.length, m; ++v < g; )
        d[(m = h[v]).i] = m.x(p);
      return d.join("");
    };
  };
}
var G1 = kf(W1, "px, ", "px)", "deg)"), j1 = kf(Y1, ", ", ")", ")"), X1 = 1e-12;
function cu(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function K1(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Z1(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const fi = (function e(t, n, i) {
  function o(r, a) {
    var s = r[0], l = r[1], c = r[2], u = a[0], d = a[1], h = a[2], p = u - s, v = d - l, g = p * p + v * v, m, b;
    if (g < X1)
      b = Math.log(h / c) / t, m = function(F) {
        return [
          s + F * p,
          l + F * v,
          c * Math.exp(t * F * b)
        ];
      };
    else {
      var E = Math.sqrt(g), y = (h * h - c * c + i * g) / (2 * c * n * E), w = (h * h - c * c - i * g) / (2 * h * n * E), S = Math.log(Math.sqrt(y * y + 1) - y), N = Math.log(Math.sqrt(w * w + 1) - w);
      b = (N - S) / t, m = function(F) {
        var T = F * b, O = cu(S), P = c / (n * E) * (O * Z1(t * T + S) - K1(S));
        return [
          s + P * p,
          l + P * v,
          c * O / cu(t * T + S)
        ];
      };
    }
    return m.duration = b * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(r) {
    var a = Math.max(1e-3, +r), s = a * a, l = s * s;
    return e(a, s, l);
  }, o;
})(Math.SQRT2, 2, 4);
var On = 0, Zn = 0, Yn = 0, Ef = 1e3, Oi, Jn, Ri = 0, pn = 0, sr = 0, go = typeof performance == "object" && performance.now ? performance : Date, xf = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function js() {
  return pn || (xf(J1), pn = go.now() + sr);
}
function J1() {
  pn = 0;
}
function Di() {
  this._call = this._time = this._next = null;
}
Di.prototype = $f.prototype = {
  constructor: Di,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? js() : +n) + (t == null ? 0 : +t), !this._next && Jn !== this && (Jn ? Jn._next = this : Oi = this, Jn = this), this._call = e, this._time = n, ns();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ns());
  }
};
function $f(e, t, n) {
  var i = new Di();
  return i.restart(e, t, n), i;
}
function Q1() {
  js(), ++On;
  for (var e = Oi, t; e; )
    (t = pn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --On;
}
function du() {
  pn = (Ri = go.now()) + sr, On = Zn = 0;
  try {
    Q1();
  } finally {
    On = 0, t0(), pn = 0;
  }
}
function e0() {
  var e = go.now(), t = e - Ri;
  t > Ef && (sr -= t, Ri = e);
}
function t0() {
  for (var e, t = Oi, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Oi = n);
  Jn = e, ns(i);
}
function ns(e) {
  if (!On) {
    Zn && (Zn = clearTimeout(Zn));
    var t = e - pn;
    t > 24 ? (e < 1 / 0 && (Zn = setTimeout(du, e - go.now() - sr)), Yn && (Yn = clearInterval(Yn))) : (Yn || (Ri = go.now(), Yn = setInterval(e0, Ef)), On = 1, xf(du));
  }
}
function fu(e, t, n) {
  var i = new Di();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var n0 = rr("start", "end", "cancel", "interrupt"), o0 = [], Sf = 0, hu = 1, os = 2, hi = 3, pu = 4, is = 5, pi = 6;
function lr(e, t, n, i, o, r) {
  var a = e.__transition;
  if (!a)
    e.__transition = {};
  else if (n in a)
    return;
  i0(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: n0,
    tween: o0,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Sf
  });
}
function Xs(e, t) {
  var n = kt(e, t);
  if (n.state > Sf)
    throw new Error("too late; already scheduled");
  return n;
}
function Ot(e, t) {
  var n = kt(e, t);
  if (n.state > hi)
    throw new Error("too late; already running");
  return n;
}
function kt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function i0(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = $f(r, 0, n.time);
  function r(c) {
    n.state = hu, n.timer.restart(a, n.delay, n.time), n.delay <= c && a(c - n.delay);
  }
  function a(c) {
    var u, d, h, p;
    if (n.state !== hu)
      return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === hi)
          return fu(a);
        p.state === pu ? (p.state = pi, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = pi, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (fu(function() {
      n.state === hi && (n.state = pu, n.timer.restart(s, n.delay, n.time), s(c));
    }), n.state = os, n.on.call("start", e, e.__data__, n.index, n.group), n.state === os) {
      for (n.state = hi, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function s(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = is, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === is && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = pi, n.timer.stop(), delete i[t];
    for (var c in i)
      return;
    delete e.__transition;
  }
}
function vi(e, t) {
  var n = e.__transition, i, o, r = !0, a;
  if (n) {
    t = t == null ? null : t + "";
    for (a in n) {
      if ((i = n[a]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > os && i.state < is, i.state = pi, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[a];
    }
    r && delete e.__transition;
  }
}
function r0(e) {
  return this.each(function() {
    vi(this, e);
  });
}
function a0(e, t) {
  var n, i;
  return function() {
    var o = Ot(this, e), r = o.tween;
    if (r !== n) {
      i = n = r;
      for (var a = 0, s = i.length; a < s; ++a)
        if (i[a].name === t) {
          i = i.slice(), i.splice(a, 1);
          break;
        }
    }
    o.tween = i;
  };
}
function s0(e, t, n) {
  var i, o;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var r = Ot(this, e), a = r.tween;
    if (a !== i) {
      o = (i = a).slice();
      for (var s = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = s;
          break;
        }
      l === c && o.push(s);
    }
    r.tween = o;
  };
}
function l0(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = kt(this.node(), n).tween, o = 0, r = i.length, a; o < r; ++o)
      if ((a = i[o]).name === e)
        return a.value;
    return null;
  }
  return this.each((t == null ? a0 : s0)(n, e, t));
}
function Ks(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Ot(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return kt(o, i).value[t];
  };
}
function Cf(e, t) {
  var n;
  return (typeof t == "number" ? $t : t instanceof hn ? Mi : (n = hn(t)) ? (t = n, Mi) : bf)(e, t);
}
function u0(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function c0(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function d0(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttribute(e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function f0(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttributeNS(e.space, e.local);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function h0(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttribute(e) : (a = this.getAttribute(e), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function p0(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttributeNS(e.space, e.local) : (a = this.getAttributeNS(e.space, e.local), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function v0(e, t) {
  var n = ar(e), i = n === "transform" ? j1 : Cf;
  return this.attrTween(e, typeof t == "function" ? (n.local ? p0 : h0)(n, i, Ks(this, "attr." + e, t)) : t == null ? (n.local ? c0 : u0)(n) : (n.local ? f0 : d0)(n, i, t));
}
function m0(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function g0(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function y0(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && g0(e, r)), n;
  }
  return o._value = t, o;
}
function w0(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && m0(e, r)), n;
  }
  return o._value = t, o;
}
function b0(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = ar(e);
  return this.tween(n, (i.local ? y0 : w0)(i, t));
}
function _0(e, t) {
  return function() {
    Xs(this, e).delay = +t.apply(this, arguments);
  };
}
function k0(e, t) {
  return t = +t, function() {
    Xs(this, e).delay = t;
  };
}
function E0(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? _0 : k0)(t, e)) : kt(this.node(), t).delay;
}
function x0(e, t) {
  return function() {
    Ot(this, e).duration = +t.apply(this, arguments);
  };
}
function $0(e, t) {
  return t = +t, function() {
    Ot(this, e).duration = t;
  };
}
function S0(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? x0 : $0)(t, e)) : kt(this.node(), t).duration;
}
function C0(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Ot(this, e).ease = t;
  };
}
function N0(e) {
  var t = this._id;
  return arguments.length ? this.each(C0(t, e)) : kt(this.node(), t).ease;
}
function I0(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Ot(this, e).ease = n;
  };
}
function A0(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(I0(this._id, e));
}
function T0(e) {
  typeof e != "function" && (e = rf(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new Ft(i, this._parents, this._name, this._id);
}
function M0(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), a = new Array(i), s = 0; s < r; ++s)
    for (var l = t[s], c = n[s], u = l.length, d = a[s] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; s < i; ++s)
    a[s] = t[s];
  return new Ft(a, this._parents, this._name, this._id);
}
function O0(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function R0(e, t, n) {
  var i, o, r = O0(t) ? Xs : Ot;
  return function() {
    var a = r(this, e), s = a.on;
    s !== i && (o = (i = s).copy()).on(t, n), a.on = o;
  };
}
function D0(e, t) {
  var n = this._id;
  return arguments.length < 2 ? kt(this.node(), n).on.on(e) : this.each(R0(n, e, t));
}
function P0(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function L0() {
  return this.on("end.remove", P0(this._id));
}
function V0(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Us(e));
  for (var i = this._groups, o = i.length, r = new Array(o), a = 0; a < o; ++a)
    for (var s = i[a], l = s.length, c = r[a] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = s[h]) && (d = e.call(u, u.__data__, h, s)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, lr(c[h], t, n, h, c, kt(u, n)));
  return new Ft(r, this._parents, t, n);
}
function z0(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = of(e));
  for (var i = this._groups, o = i.length, r = [], a = [], s = 0; s < o; ++s)
    for (var l = i[s], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, v = kt(u, n), g = 0, m = h.length; g < m; ++g)
          (p = h[g]) && lr(p, t, n, g, h, v);
        r.push(h), a.push(u);
      }
  return new Ft(r, a, t, n);
}
var B0 = Ao.prototype.constructor;
function F0() {
  return new B0(this._groups, this._parents);
}
function H0(e, t) {
  var n, i, o;
  return function() {
    var r = Mn(this, e), a = (this.style.removeProperty(e), Mn(this, e));
    return r === a ? null : r === n && a === i ? o : o = t(n = r, i = a);
  };
}
function Nf(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function q0(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = Mn(this, e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function U0(e, t, n) {
  var i, o, r;
  return function() {
    var a = Mn(this, e), s = n(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(e), Mn(this, e))), a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s));
  };
}
function W0(e, t) {
  var n, i, o, r = "style." + t, a = "end." + r, s;
  return function() {
    var l = Ot(this, e), c = l.on, u = l.value[r] == null ? s || (s = Nf(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(a, o = u), l.on = i;
  };
}
function Y0(e, t, n) {
  var i = (e += "") == "transform" ? G1 : Cf;
  return t == null ? this.styleTween(e, H0(e, i)).on("end.style." + e, Nf(e)) : typeof t == "function" ? this.styleTween(e, U0(e, i, Ks(this, "style." + e, t))).each(W0(this._id, e)) : this.styleTween(e, q0(e, i, t), n).on("end.style." + e, null);
}
function G0(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function j0(e, t, n) {
  var i, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (i = (o = a) && G0(e, a, n)), i;
  }
  return r._value = t, r;
}
function X0(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, j0(e, t, n ?? ""));
}
function K0(e) {
  return function() {
    this.textContent = e;
  };
}
function Z0(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function J0(e) {
  return this.tween("text", typeof e == "function" ? Z0(Ks(this, "text", e)) : K0(e == null ? "" : e + ""));
}
function Q0(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function e_(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && Q0(o)), t;
  }
  return i._value = e, i;
}
function t_(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, e_(e));
}
function n_() {
  for (var e = this._name, t = this._id, n = If(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      if (l = a[c]) {
        var u = kt(l, t);
        lr(l, e, n, c, a, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Ft(i, this._parents, e, n);
}
function o_() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, a) {
    var s = { value: a }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Ot(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var i_ = 0;
function Ft(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function If() {
  return ++i_;
}
var Dt = Ao.prototype;
Ft.prototype = {
  constructor: Ft,
  select: V0,
  selectAll: z0,
  selectChild: Dt.selectChild,
  selectChildren: Dt.selectChildren,
  filter: T0,
  merge: M0,
  selection: F0,
  transition: n_,
  call: Dt.call,
  nodes: Dt.nodes,
  node: Dt.node,
  size: Dt.size,
  empty: Dt.empty,
  each: Dt.each,
  on: D0,
  attr: v0,
  attrTween: b0,
  style: Y0,
  styleTween: X0,
  text: J0,
  textTween: t_,
  remove: L0,
  tween: l0,
  delay: E0,
  duration: S0,
  ease: N0,
  easeVarying: A0,
  end: o_,
  [Symbol.iterator]: Dt[Symbol.iterator]
};
function r_(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var a_ = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: r_
};
function s_(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function l_(e) {
  var t, n;
  e instanceof Ft ? (t = e._id, e = e._name) : (t = If(), (n = a_).time = js(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && lr(l, e, t, c, a, n || s_(l, t));
  return new Ft(i, this._parents, e, t);
}
Ao.prototype.interrupt = r0;
Ao.prototype.transition = l_;
const Xo = (e) => () => e;
function u_(e, {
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
function Vt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Vt.prototype = {
  constructor: Vt,
  scale: function(e) {
    return e === 1 ? this : new Vt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Vt(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Rn = new Vt(1, 0, 0);
Vt.prototype;
function Lr(e) {
  e.stopImmediatePropagation();
}
function Gn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function c_(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function d_() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function vu() {
  return this.__zoom || Rn;
}
function f_(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function h_() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function p_(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], a = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    a > r ? (r + a) / 2 : Math.min(0, r) || Math.max(0, a)
  );
}
function v_() {
  var e = c_, t = d_, n = p_, i = f_, o = h_, r = [0, 1 / 0], a = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], s = 250, l = fi, c = rr("start", "zoom", "end"), u, d, h, p = 500, v = 150, g = 0, m = 10;
  function b(_) {
    _.property("__zoom", vu).on("wheel.zoom", T, { passive: !1 }).on("mousedown.zoom", O).on("dblclick.zoom", P).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", I).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  b.transform = function(_, $, k, A) {
    var B = _.selection ? _.selection() : _;
    B.property("__zoom", vu), _ !== B ? S(_, $, k, A) : B.interrupt().each(function() {
      N(this, arguments).event(A).start().zoom(null, typeof $ == "function" ? $.apply(this, arguments) : $).end();
    });
  }, b.scaleBy = function(_, $, k, A) {
    b.scaleTo(_, function() {
      var B = this.__zoom.k, q = typeof $ == "function" ? $.apply(this, arguments) : $;
      return B * q;
    }, k, A);
  }, b.scaleTo = function(_, $, k, A) {
    b.transform(_, function() {
      var B = t.apply(this, arguments), q = this.__zoom, U = k == null ? w(B) : typeof k == "function" ? k.apply(this, arguments) : k, ne = q.invert(U), ce = typeof $ == "function" ? $.apply(this, arguments) : $;
      return n(y(E(q, ce), U, ne), B, a);
    }, k, A);
  }, b.translateBy = function(_, $, k, A) {
    b.transform(_, function() {
      return n(this.__zoom.translate(
        typeof $ == "function" ? $.apply(this, arguments) : $,
        typeof k == "function" ? k.apply(this, arguments) : k
      ), t.apply(this, arguments), a);
    }, null, A);
  }, b.translateTo = function(_, $, k, A, B) {
    b.transform(_, function() {
      var q = t.apply(this, arguments), U = this.__zoom, ne = A == null ? w(q) : typeof A == "function" ? A.apply(this, arguments) : A;
      return n(Rn.translate(ne[0], ne[1]).scale(U.k).translate(
        typeof $ == "function" ? -$.apply(this, arguments) : -$,
        typeof k == "function" ? -k.apply(this, arguments) : -k
      ), q, a);
    }, A, B);
  };
  function E(_, $) {
    return $ = Math.max(r[0], Math.min(r[1], $)), $ === _.k ? _ : new Vt($, _.x, _.y);
  }
  function y(_, $, k) {
    var A = $[0] - k[0] * _.k, B = $[1] - k[1] * _.k;
    return A === _.x && B === _.y ? _ : new Vt(_.k, A, B);
  }
  function w(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function S(_, $, k, A) {
    _.on("start.zoom", function() {
      N(this, arguments).event(A).start();
    }).on("interrupt.zoom end.zoom", function() {
      N(this, arguments).event(A).end();
    }).tween("zoom", function() {
      var B = this, q = arguments, U = N(B, q).event(A), ne = t.apply(B, q), ce = k == null ? w(ne) : typeof k == "function" ? k.apply(B, q) : k, G = Math.max(ne[1][0] - ne[0][0], ne[1][1] - ne[0][1]), Q = B.__zoom, K = typeof $ == "function" ? $.apply(B, q) : $, X = l(Q.invert(ce).concat(G / Q.k), K.invert(ce).concat(G / K.k));
      return function(oe) {
        if (oe === 1)
          oe = K;
        else {
          var le = X(oe), he = G / le[2];
          oe = new Vt(he, ce[0] - le[0] * he, ce[1] - le[1] * he);
        }
        U.zoom(null, oe);
      };
    });
  }
  function N(_, $, k) {
    return !k && _.__zooming || new F(_, $);
  }
  function F(_, $) {
    this.that = _, this.args = $, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, $), this.taps = 0;
  }
  F.prototype = {
    event: function(_) {
      return _ && (this.sourceEvent = _), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(_, $) {
      return this.mouse && _ !== "mouse" && (this.mouse[1] = $.invert(this.mouse[0])), this.touch0 && _ !== "touch" && (this.touch0[1] = $.invert(this.touch0[0])), this.touch1 && _ !== "touch" && (this.touch1[1] = $.invert(this.touch1[0])), this.that.__zoom = $, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(_) {
      var $ = vt(this.that).datum();
      c.call(
        _,
        this.that,
        new u_(_, {
          sourceEvent: this.sourceEvent,
          target: b,
          transform: this.that.__zoom,
          dispatch: c
        }),
        $
      );
    }
  };
  function T(_, ...$) {
    if (!e.apply(this, arguments))
      return;
    var k = N(this, $).event(_), A = this.__zoom, B = Math.max(r[0], Math.min(r[1], A.k * Math.pow(2, i.apply(this, arguments)))), q = xt(_);
    if (k.wheel)
      (k.mouse[0][0] !== q[0] || k.mouse[0][1] !== q[1]) && (k.mouse[1] = A.invert(k.mouse[0] = q)), clearTimeout(k.wheel);
    else {
      if (A.k === B)
        return;
      k.mouse = [q, A.invert(q)], vi(this), k.start();
    }
    Gn(_), k.wheel = setTimeout(U, v), k.zoom("mouse", n(y(E(A, B), k.mouse[0], k.mouse[1]), k.extent, a));
    function U() {
      k.wheel = null, k.end();
    }
  }
  function O(_, ...$) {
    if (h || !e.apply(this, arguments))
      return;
    var k = _.currentTarget, A = N(this, $, !0).event(_), B = vt(_.view).on("mousemove.zoom", ce, !0).on("mouseup.zoom", G, !0), q = xt(_, k), U = _.clientX, ne = _.clientY;
    vf(_.view), Lr(_), A.mouse = [q, this.__zoom.invert(q)], vi(this), A.start();
    function ce(Q) {
      if (Gn(Q), !A.moved) {
        var K = Q.clientX - U, X = Q.clientY - ne;
        A.moved = K * K + X * X > g;
      }
      A.event(Q).zoom("mouse", n(y(A.that.__zoom, A.mouse[0] = xt(Q, k), A.mouse[1]), A.extent, a));
    }
    function G(Q) {
      B.on("mousemove.zoom mouseup.zoom", null), mf(Q.view, A.moved), Gn(Q), A.event(Q).end();
    }
  }
  function P(_, ...$) {
    if (e.apply(this, arguments)) {
      var k = this.__zoom, A = xt(_.changedTouches ? _.changedTouches[0] : _, this), B = k.invert(A), q = k.k * (_.shiftKey ? 0.5 : 2), U = n(y(E(k, q), A, B), t.apply(this, $), a);
      Gn(_), s > 0 ? vt(this).transition().duration(s).call(S, U, A, _) : vt(this).call(b.transform, U, A, _);
    }
  }
  function V(_, ...$) {
    if (e.apply(this, arguments)) {
      var k = _.touches, A = k.length, B = N(this, $, _.changedTouches.length === A).event(_), q, U, ne, ce;
      for (Lr(_), U = 0; U < A; ++U)
        ne = k[U], ce = xt(ne, this), ce = [ce, this.__zoom.invert(ce), ne.identifier], B.touch0 ? !B.touch1 && B.touch0[2] !== ce[2] && (B.touch1 = ce, B.taps = 0) : (B.touch0 = ce, q = !0, B.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (B.taps < 2 && (d = ce[0], u = setTimeout(function() {
        u = null;
      }, p)), vi(this), B.start());
    }
  }
  function I(_, ...$) {
    if (this.__zooming) {
      var k = N(this, $).event(_), A = _.changedTouches, B = A.length, q, U, ne, ce;
      for (Gn(_), q = 0; q < B; ++q)
        U = A[q], ne = xt(U, this), k.touch0 && k.touch0[2] === U.identifier ? k.touch0[0] = ne : k.touch1 && k.touch1[2] === U.identifier && (k.touch1[0] = ne);
      if (U = k.that.__zoom, k.touch1) {
        var G = k.touch0[0], Q = k.touch0[1], K = k.touch1[0], X = k.touch1[1], oe = (oe = K[0] - G[0]) * oe + (oe = K[1] - G[1]) * oe, le = (le = X[0] - Q[0]) * le + (le = X[1] - Q[1]) * le;
        U = E(U, Math.sqrt(oe / le)), ne = [(G[0] + K[0]) / 2, (G[1] + K[1]) / 2], ce = [(Q[0] + X[0]) / 2, (Q[1] + X[1]) / 2];
      } else if (k.touch0)
        ne = k.touch0[0], ce = k.touch0[1];
      else
        return;
      k.zoom("touch", n(y(U, ne, ce), k.extent, a));
    }
  }
  function H(_, ...$) {
    if (this.__zooming) {
      var k = N(this, $).event(_), A = _.changedTouches, B = A.length, q, U;
      for (Lr(_), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), q = 0; q < B; ++q)
        U = A[q], k.touch0 && k.touch0[2] === U.identifier ? delete k.touch0 : k.touch1 && k.touch1[2] === U.identifier && delete k.touch1;
      if (k.touch1 && !k.touch0 && (k.touch0 = k.touch1, delete k.touch1), k.touch0)
        k.touch0[1] = this.__zoom.invert(k.touch0[0]);
      else if (k.end(), k.taps === 2 && (U = xt(U, this), Math.hypot(d[0] - U[0], d[1] - U[1]) < m)) {
        var ne = vt(this).on("dblclick.zoom");
        ne && ne.apply(this, arguments);
      }
    }
  }
  return b.wheelDelta = function(_) {
    return arguments.length ? (i = typeof _ == "function" ? _ : Xo(+_), b) : i;
  }, b.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : Xo(!!_), b) : e;
  }, b.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : Xo(!!_), b) : o;
  }, b.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : Xo([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), b) : t;
  }, b.scaleExtent = function(_) {
    return arguments.length ? (r[0] = +_[0], r[1] = +_[1], b) : [r[0], r[1]];
  }, b.translateExtent = function(_) {
    return arguments.length ? (a[0][0] = +_[0][0], a[1][0] = +_[1][0], a[0][1] = +_[0][1], a[1][1] = +_[1][1], b) : [[a[0][0], a[0][1]], [a[1][0], a[1][1]]];
  }, b.constrain = function(_) {
    return arguments.length ? (n = _, b) : n;
  }, b.duration = function(_) {
    return arguments.length ? (s = +_, b) : s;
  }, b.interpolate = function(_) {
    return arguments.length ? (l = _, b) : l;
  }, b.on = function() {
    var _ = c.on.apply(c, arguments);
    return _ === c ? b : _;
  }, b.clickDistance = function(_) {
    return arguments.length ? (g = (_ = +_) * _, b) : Math.sqrt(g);
  }, b.tapDistance = function(_) {
    return arguments.length ? (m = +_, b) : m;
  }, b;
}
var we = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(we || {}), Zs = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Zs || {}), rn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(rn || {}), nn = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(nn || {}), Pi = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Pi || {}), ro = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(ro || {}), Af = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Af || {});
const m_ = ["INPUT", "SELECT", "TEXTAREA"], g_ = typeof document < "u" ? document : null;
function rs(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return m_.includes(i?.nodeName) || o || !!r;
}
function y_(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function mu(e, t, n, i) {
  const o = t.replace("+", `
`).replace(`

`, `
+`).split(`
`).map((a) => a.trim().toLowerCase());
  if (o.length === 1)
    return e.toLowerCase() === t.toLowerCase();
  i || n.add(e.toLowerCase());
  const r = o.every(
    (a, s) => n.has(a) && Array.from(n.values())[s] === o[s]
  );
  return i && n.delete(e.toLowerCase()), r;
}
function w_(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = b_(n.code, e);
    return Array.isArray(e) ? e.some((o) => mu(n[i], o, t, n.type === "keyup")) : mu(n[i], e, t, n.type === "keyup");
  };
}
function b_(e, t) {
  return t.includes(e) ? "code" : "key";
}
function ao(e, t) {
  const n = W(() => Ae(t?.target) ?? g_), i = it(Ae(e) === !0);
  let o = !1;
  const r = /* @__PURE__ */ new Set();
  let a = l(Ae(e));
  ke(
    () => Ae(e),
    (c, u) => {
      typeof u == "boolean" && typeof c != "boolean" && s(), a = l(c);
    },
    {
      immediate: !0
    }
  ), tf(["blur", "contextmenu"], s), Jl(
    (...c) => a(...c),
    (c) => {
      var u, d;
      const h = Ae(t?.actInsideInputWithModifier) ?? !0, p = Ae(t?.preventDefault) ?? !1;
      if (o = y_(c), (!o || o && !h) && rs(c))
        return;
      const g = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, m = g?.nodeName === "BUTTON" || g?.nodeName === "A";
      !p && (o || !m) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), Jl(
    (...c) => a(...c),
    (c) => {
      const u = Ae(t?.actInsideInputWithModifier) ?? !0;
      if (i.value) {
        if ((!o || o && !u) && rs(c))
          return;
        o = !1, i.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function s() {
    o = !1, r.clear(), i.value = Ae(e) === !0;
  }
  function l(c) {
    return c === null ? (s(), () => !1) : typeof c == "boolean" ? (s(), i.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? w_(c, r) : c;
  }
  return i;
}
const Tf = "vue-flow__node-desc", Mf = "vue-flow__edge-desc", __ = "vue-flow__aria-live", Of = ["Enter", " ", "Escape"], Nn = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function Li(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function Vi(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), i = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * i);
}
function ur(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function Ht(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function Rf(e, t) {
  return {
    x: Ht(e.x, t[0][0], t[1][0]),
    y: Ht(e.y, t[0][1], t[1][1])
  };
}
function gu(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function on(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function dn(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !on(e);
}
function Qn(e) {
  return dn(e) && "computedPosition" in e;
}
function Ko(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function k_(e) {
  return Ko(e.width) && Ko(e.height) && Ko(e.x) && Ko(e.y);
}
function E_(e, t, n) {
  const i = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: nt({
      width: 0,
      height: 0
    }),
    computedPosition: nt({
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
    data: Ge(e.data) ? e.data : {},
    events: nt(Ge(e.events) ? e.events : {})
  };
  return Object.assign(t ?? i, e, { id: e.id.toString(), parentNode: n });
}
function Df(e, t, n) {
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
    data: Ge(e.data) ? e.data : {},
    events: nt(Ge(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? r, e, { id: e.id.toString() });
}
function Pf(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), a = i === "source" ? "target" : "source";
  for (const s of n)
    s[a] === o && r.add(s[i]);
  return t.filter((s) => r.has(s.id));
}
function x_(...e) {
  if (e.length === 3) {
    const [r, a, s] = e;
    return Pf(r, a, s, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => on(r) && r.source === i).map((r) => n.find((a) => dn(a) && a.id === r.target));
}
function $_(...e) {
  if (e.length === 3) {
    const [r, a, s] = e;
    return Pf(r, a, s, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => on(r) && r.target === i).map((r) => n.find((a) => dn(a) && a.id === r.source));
}
function Lf({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function S_(e, t) {
  return t.some(
    (n) => on(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function yo({ x: e, y: t }, { x: n, y: i, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + i
  };
}
function wo({ x: e, y: t }, { x: n, y: i, zoom: o }, r = !1, a = [1, 1]) {
  const s = {
    x: (e - n) / o,
    y: (t - i) / o
  };
  return r ? cr(s, a) : s;
}
function Vf(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function zi({ x: e, y: t, width: n, height: i }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + i
  };
}
function zf({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function C_(e, t) {
  return zf(Vf(zi(e), zi(t)));
}
function Js(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    t = Vf(
      t,
      zi({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return zf(t);
}
function Bf(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...wo(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, a = [];
  for (const s of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = s, d = l.width ?? s.width ?? null, h = l.height ?? s.height ?? null;
    if (o && !c || u)
      continue;
    const p = Vi(r, Li(s)), v = d === null || h === null, g = i && p > 0, m = (d ?? 0) * (h ?? 0);
    (v || g || p >= m || s.dragging) && a.push(s);
  }
  return a;
}
function an(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const i of e)
      n.add(i.id);
  return t.filter((i) => n.has(i.source) || n.has(i.target));
}
function En(e, t) {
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
  return Mo(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function N_(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const i = En(e, n), o = En(e, t);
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
    const i = En(e.top ?? e.y ?? 0, n), o = En(e.bottom ?? e.y ?? 0, n), r = En(e.left ?? e.x ?? 0, t), a = En(e.right ?? e.x ?? 0, t);
    return { top: i, right: a, bottom: o, left: r, x: r + a, y: i + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function I_(e, t, n, i, o, r) {
  const { x: a, y: s } = yo(e, { x: t, y: n, zoom: i }), { x: l, y: c } = yo(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: i
    }
  ), u = o - l, d = r - c;
  return {
    left: Math.floor(a),
    top: Math.floor(s),
    right: Math.floor(u),
    bottom: Math.floor(d)
  };
}
function yu(e, t, n, i, o, r = 0.1) {
  const a = N_(r, t, n), s = (t - a.x) / e.width, l = (n - a.y) / e.height, c = Math.min(s, l), u = Ht(c, i, o), d = e.x + e.width / 2, h = e.y + e.height / 2, p = t / 2 - d * u, v = n / 2 - h * u, g = I_(e, p, v, u, t, n), m = {
    left: Math.min(g.left - a.left, 0),
    top: Math.min(g.top - a.top, 0),
    right: Math.min(g.right - a.right, 0),
    bottom: Math.min(g.bottom - a.bottom, 0)
  };
  return {
    x: p - m.left + m.right,
    y: v - m.top + m.bottom,
    zoom: u
  };
}
function A_(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function Ff(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : Ff(n, t) : !1;
}
function bo(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function as(e) {
  const t = e.ctrlKey && _o() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function wu(e, t, n) {
  return e < t ? Ht(Math.abs(e - t), 1, t) / t : e > n ? -Ht(Math.abs(e - n), 1, t) / t : 0;
}
function Hf(e, t, n = 15, i = 40) {
  const o = wu(e.x, i, t.width - i) * n, r = wu(e.y, i, t.height - i) * n;
  return [o, r];
}
function Vr(e, t) {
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
          const a = Number(o.width.replace("px", ""));
          o.width = `${a + r}px`;
        } else
          o.width += r;
        e.position.x = 0;
      }
      if (e.position.y < 0) {
        const r = Math.abs(e.position.y);
        if (t.position.y = t.position.y - r, typeof o.height == "string") {
          const a = Number(o.height.replace("px", ""));
          o.height = `${a + r}px`;
        } else
          o.height += r;
        e.position.y = 0;
      }
      t.dimensions.width = Number(o.width.toString().replace("px", "")), t.dimensions.height = Number(o.height.toString().replace("px", "")), typeof t.style == "function" ? t.style = (r) => {
        const a = t.style;
        return {
          ...a(r),
          ...o
        };
      } : t.style = {
        ...t.style,
        ...o
      };
    }
  }
}
function bu(e, t) {
  var n, i;
  const o = e.filter((a) => a.type === "add" || a.type === "remove");
  for (const a of o)
    if (a.type === "add")
      t.findIndex((l) => l.id === a.item.id) === -1 && t.push(a.item);
    else if (a.type === "remove") {
      const s = t.findIndex((l) => l.id === a.id);
      s !== -1 && t.splice(s, 1);
    }
  const r = t.map((a) => a.id);
  for (const a of t)
    for (const s of e)
      if (s.id === a.id)
        switch (s.type) {
          case "select":
            a.selected = s.selected;
            break;
          case "position":
            if (Qn(a) && (typeof s.position < "u" && (a.position = s.position), typeof s.dragging < "u" && (a.dragging = s.dragging), a.expandParent && a.parentNode)) {
              const l = t[r.indexOf(a.parentNode)];
              l && Qn(l) && Vr(a, l);
            }
            break;
          case "dimensions":
            if (Qn(a) && (typeof s.dimensions < "u" && (a.dimensions = s.dimensions), typeof s.updateStyle < "u" && s.updateStyle && (a.style = {
              ...a.style || {},
              width: `${(n = s.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = s.dimensions) == null ? void 0 : i.height}px`
            }), typeof s.resizing < "u" && (a.resizing = s.resizing), a.expandParent && a.parentNode)) {
              const l = t[r.indexOf(a.parentNode)];
              l && Qn(l) && (!!l.dimensions.width && !!l.dimensions.height ? Vr(a, l) : Ve(() => {
                Vr(a, l);
              }));
            }
            break;
        }
  return t;
}
function Gt(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function _u(e) {
  return {
    item: e,
    type: "add"
  };
}
function ku(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Eu(e, t, n, i, o) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: i || null,
    targetHandle: o || null,
    type: "remove"
  };
}
function Xt(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const i = [];
  for (const [o, r] of e) {
    const a = t.has(o);
    !(r.selected === void 0 && !a) && r.selected !== a && (n && (r.selected = a), i.push(Gt(r.id, a)));
  }
  return i;
}
const xu = () => {
};
function ve(e) {
  const t = /* @__PURE__ */ new Set();
  let n = xu, i = () => !1;
  const o = () => t.size > 0 || i(), r = (h) => {
    n = h;
  }, a = () => {
    n = xu;
  }, s = (h) => {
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
      return ho(p), { off: p };
    },
    off: c,
    trigger: (h) => {
      const p = [n];
      return o() ? p.push(...t) : e && p.push(e), Promise.allSettled(p.map((v) => v(h)));
    },
    hasListeners: o,
    listeners: t,
    setEmitter: r,
    removeEmitter: a,
    setHasEmitListeners: s,
    removeHasEmitListeners: l
  };
}
function $u(e, t, n) {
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
function T_(e, t, n, i) {
  var o, r;
  const a = /* @__PURE__ */ new Map();
  for (const [s, l] of e)
    (l.selected || l.id === i) && (!l.parentNode || !Ff(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(s) && a.set(s, {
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
  return Array.from(a.values());
}
function zr({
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
function qf(e) {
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
function M_(e, t, n) {
  const [i, o, r, a] = typeof e != "string" ? qf(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + a, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function O_(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = M_(o, e, i);
      r && (o = r);
    } else
      t(new Ke(je.NODE_EXTENT_INVALID, e.id)), o = n;
  else if (Array.isArray(o)) {
    const r = i?.computedPosition.x || 0, a = i?.computedPosition.y || 0;
    o = [
      [o[0][0] + r, o[0][1] + a],
      [o[1][0] + r, o[1][1] + a]
    ];
  } else if (o !== "parent" && o?.range && Array.isArray(o.range)) {
    const [r, a, s, l] = qf(o.padding), c = i?.computedPosition.x || 0, u = i?.computedPosition.y || 0;
    o = [
      [o.range[0][0] + c + l, o.range[0][1] + u + r],
      [o.range[1][0] + c - a, o.range[1][1] + u - s]
    ];
  }
  return o === "parent" ? [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
  ] : o;
}
function R_({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Qs(e, t, n, i, o) {
  const r = R_(e.dimensions, O_(e, n, i, o)), a = Rf(t, r);
  return {
    position: {
      x: a.x - (o?.computedPosition.x || 0),
      y: a.y - (o?.computedPosition.y || 0)
    },
    computedPosition: a
  };
}
function Dn(e, t, n = we.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: a, height: s } = t ?? V_(e);
  if (i)
    return { x: o + a / 2, y: r + s / 2 };
  switch (t?.position ?? n) {
    case we.Top:
      return { x: o + a / 2, y: r };
    case we.Right:
      return { x: o + a, y: r + s / 2 };
    case we.Bottom:
      return { x: o + a / 2, y: r + s };
    case we.Left:
      return { x: o, y: r + s / 2 };
  }
}
function Su(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function D_({
  sourcePos: e,
  targetPos: t,
  sourceWidth: n,
  sourceHeight: i,
  targetWidth: o,
  targetHeight: r,
  width: a,
  height: s,
  viewport: l
}) {
  const c = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + o),
    y2: Math.max(e.y + i, t.y + r)
  };
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const u = zi({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: a / l.zoom,
    height: s / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), h = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * h) > 0;
}
function P_(e, t, n = !1) {
  const i = typeof e.zIndex == "number";
  let o = i ? e.zIndex : 0;
  const r = t(e.source), a = t(e.target);
  return !r || !a ? 0 : (n && (o = i ? e.zIndex : Math.max(r.computedPosition.z || 0, a.computedPosition.z || 0)), o);
}
var je = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(je || {});
const Cu = {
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
class Ke extends Error {
  constructor(t, ...n) {
    var i;
    super((i = Cu[t]) == null ? void 0 : i.call(Cu, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function el(e) {
  return "clientX" in e;
}
function L_(e) {
  return "sourceEvent" in e;
}
function Ct(e, t) {
  const n = el(e);
  let i, o;
  return n ? (i = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (i = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (i = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (i = 0, o = 0), {
    x: i - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const _o = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function V_(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function cr(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const z_ = () => !0;
function Br(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function B_(e, t, n) {
  const i = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    Vi(o, Li(r)) > 0 && i.push(r);
  return i;
}
const F_ = 250;
function H_(e, t, n, i) {
  var o, r;
  let a = [], s = Number.POSITIVE_INFINITY;
  const l = B_(e, n, t + F_);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((r = c.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of u) {
      if (i.nodeId === d.nodeId && i.type === d.type && i.id === d.id)
        continue;
      const { x: h, y: p } = Dn(c, d, d.position, !0), v = Math.sqrt((h - e.x) ** 2 + (p - e.y) ** 2);
      v > t || (v < s ? (a = [{ ...d, x: h, y: p }], s = v) : v === s && a.push({ ...d, x: h, y: p }));
    }
  }
  if (!a.length)
    return null;
  if (a.length > 1) {
    const c = i.type === "source" ? "target" : "source";
    return a.find((u) => u.type === c) ?? a[0];
  }
  return a[0];
}
function Nu(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: i,
  fromHandleId: o,
  fromType: r,
  doc: a,
  lib: s,
  flowId: l,
  isValidConnection: c = z_
}, u, d, h, p) {
  const v = r === "target", g = t ? a.querySelector(`.${s}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: m, y: b } = Ct(e), E = a.elementFromPoint(m, b), y = E?.classList.contains(`${s}-flow__handle`) ? E : g, w = {
    handleDomNode: y,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (y) {
    const S = Uf(void 0, y), N = y.getAttribute("data-nodeid"), F = y.getAttribute("data-handleid"), T = y.classList.contains("connectable"), O = y.classList.contains("connectableend");
    if (!N || !S)
      return w;
    const P = {
      source: v ? N : i,
      sourceHandle: v ? F : o,
      target: v ? i : N,
      targetHandle: v ? o : F
    };
    w.connection = P;
    const I = T && O && (n === nn.Strict ? v && S === "source" || !v && S === "target" : N !== i || F !== o);
    w.isValid = I && c(P, {
      nodes: d,
      edges: u,
      sourceNode: h(P.source),
      targetNode: h(P.target)
    }), w.toHandle = Wf(N, S, F, p, n, !0);
  }
  return w;
}
function Uf(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function q_(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function U_(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function Wf(e, t, n, i, o, r = !1) {
  var a, s, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === nn.Strict ? (a = c.handleBounds) == null ? void 0 : a[t] : [...((s = c.handleBounds) == null ? void 0 : s.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((h) => h.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...Dn(c, d, d.position, !0) } : d;
}
const ss = {
  [we.Left]: we.Right,
  [we.Right]: we.Left,
  [we.Top]: we.Bottom,
  [we.Bottom]: we.Top
}, W_ = ["production", "prod"];
function Mo(e, ...t) {
  Yf() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function Yf() {
  return !W_.includes("production");
}
function Iu(e, t, n, i, o) {
  const r = t.querySelectorAll(`.vue-flow__handle.${e}`);
  return r?.length ? Array.from(r).map((a) => {
    const s = a.getBoundingClientRect();
    return {
      id: a.getAttribute("data-handleid"),
      type: e,
      nodeId: o,
      position: a.getAttribute("data-handlepos"),
      x: (s.left - n.left) / i,
      y: (s.top - n.top) / i,
      ...ur(a)
    };
  }) : null;
}
function ls(e, t, n, i, o, r = !1, a) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), Ve(() => {
    a.blur();
  })) : n([e]);
}
function Ge(e) {
  return typeof f(e) < "u";
}
function Y_(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new Ke(je.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return on(e) ? o = e : o = {
    ...e,
    id: Lf(e)
  }, o = Df(o, void 0, i), S_(o, t) ? !1 : o;
}
function G_(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new Ke(je.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new Ke(je.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...a } = e;
  return {
    ...a,
    id: i ? Lf(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function Au(e, t, n) {
  const i = {}, o = [];
  for (let r = 0; r < e.length; ++r) {
    const a = e[r];
    if (!dn(a)) {
      n(
        new Ke(je.NODE_INVALID, a?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const s = E_(a, t(a.id), a.parentNode);
    a.parentNode && (i[a.parentNode] = !0), o[r] = s;
  }
  for (const r of o) {
    const a = t(r.parentNode) || o.find((s) => s.id === r.parentNode);
    r.parentNode && !a && n(new Ke(je.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || i[r.id]) && (i[r.id] && (r.isParent = !0), a && (a.isParent = !0));
  }
  return o;
}
function Tu(e, t, n, i, o, r) {
  let a = o;
  const s = i.get(a) || /* @__PURE__ */ new Map();
  i.set(a, s.set(n, t)), a = `${o}-${e}`;
  const l = i.get(a) || /* @__PURE__ */ new Map();
  if (i.set(a, l.set(n, t)), r) {
    a = `${o}-${e}-${r}`;
    const c = i.get(a) || /* @__PURE__ */ new Map();
    i.set(a, c.set(n, t));
  }
}
function Fr(e, t, n) {
  e.clear();
  for (const i of n) {
    const { source: o, target: r, sourceHandle: a = null, targetHandle: s = null } = i, l = { edgeId: i.id, source: o, target: r, sourceHandle: a, targetHandle: s }, c = `${o}-${a}--${r}-${s}`, u = `${r}-${s}--${o}-${a}`;
    Tu("source", l, u, e, o, a), Tu("target", l, c, e, r, s);
  }
}
function Mu(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function Hr(e, t, n, i, o, r, a, s) {
  const l = [];
  for (const c of e) {
    const u = on(c) ? c : Y_(c, s, o, r);
    if (!u)
      continue;
    const d = n(u.source), h = n(u.target);
    if (!d || !h) {
      o(new Ke(je.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new Ke(je.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!h) {
      o(new Ke(je.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: s,
      nodes: a,
      sourceNode: d,
      targetNode: h
    })) {
      o(new Ke(je.EDGE_INVALID, u.id));
      continue;
    }
    const p = i(u.id);
    l.push({
      ...Df(u, p, r),
      sourceNode: d,
      targetNode: h
    });
  }
  return l;
}
const Ou = Symbol("vueFlow"), tl = Symbol("nodeId"), Gf = Symbol("nodeRef"), j_ = Symbol("edgeId"), X_ = Symbol("edgeRef"), dr = Symbol("slots");
function jf(e) {
  const {
    vueFlowRef: t,
    snapToGrid: n,
    snapGrid: i,
    noDragClassName: o,
    nodeLookup: r,
    nodeExtent: a,
    nodeDragThreshold: s,
    viewport: l,
    autoPanOnNodeDrag: c,
    autoPanSpeed: u,
    nodesDraggable: d,
    panBy: h,
    findNode: p,
    multiSelectionActive: v,
    nodesSelectionActive: g,
    selectNodesOnDrag: m,
    removeSelectedElements: b,
    addSelectedNodes: E,
    updateNodePositions: y,
    emits: w
  } = De(), { onStart: S, onDrag: N, onStop: F, onClick: T, el: O, disabled: P, id: V, selectable: I, dragHandle: H } = e, _ = it(!1);
  let $ = [], k, A = null, B = { x: void 0, y: void 0 }, q = { x: 0, y: 0 }, U = null, ne = !1, ce = !1, G = 0, Q = !1;
  const K = Xf(), X = ({ x: me, y: ge }) => {
    B = { x: me, y: ge };
    let L = !1;
    if ($ = $.map((R) => {
      const D = { x: me - R.distance.x, y: ge - R.distance.y }, { computedPosition: Y } = Qs(
        R,
        n.value ? cr(D, i.value) : D,
        w.error,
        a.value,
        R.parentNode ? p(R.parentNode) : void 0
      );
      return L = L || R.position.x !== Y.x || R.position.y !== Y.y, R.position = Y, R;
    }), ce = ce || L, !!L && (y($, !0, !0), _.value = !0, U)) {
      const [R, D] = zr({
        id: V,
        dragItems: $,
        findNode: p
      });
      N({ event: U, node: R, nodes: D });
    }
  }, oe = () => {
    if (!A)
      return;
    const [me, ge] = Hf(q, A, u.value);
    if (me !== 0 || ge !== 0) {
      const L = {
        x: (B.x ?? 0) - me / l.value.zoom,
        y: (B.y ?? 0) - ge / l.value.zoom
      };
      h({ x: me, y: ge }) && X(L);
    }
    G = requestAnimationFrame(oe);
  }, le = (me, ge) => {
    ne = !0;
    const L = p(V);
    !m.value && !v.value && L && (L.selected || b()), L && Ae(I) && m.value && ls(
      L,
      v.value,
      E,
      b,
      g,
      !1,
      ge
    );
    const R = K(me.sourceEvent);
    if (B = R, $ = T_(r.value, d.value, R, V), $.length) {
      const [D, Y] = zr({
        id: V,
        dragItems: $,
        findNode: p
      });
      S({ event: me.sourceEvent, node: D, nodes: Y });
    }
  }, he = (me, ge) => {
    var L;
    me.sourceEvent.type === "touchmove" && me.sourceEvent.touches.length > 1 || (ce = !1, s.value === 0 && le(me, ge), B = K(me.sourceEvent), A = ((L = t.value) == null ? void 0 : L.getBoundingClientRect()) || null, q = Ct(me.sourceEvent, A));
  }, _e = (me, ge) => {
    const L = K(me.sourceEvent);
    if (!Q && ne && c.value && (Q = !0, oe()), !ne) {
      const R = L.xSnapped - (B.x ?? 0), D = L.ySnapped - (B.y ?? 0);
      Math.sqrt(R * R + D * D) > s.value && le(me, ge);
    }
    (B.x !== L.xSnapped || B.y !== L.ySnapped) && $.length && ne && (U = me.sourceEvent, q = Ct(me.sourceEvent, A), X(L));
  }, $e = (me) => {
    let ge = !1;
    if (!ne && !_.value && !v.value) {
      const L = me.sourceEvent, R = K(L), D = R.xSnapped - (B.x ?? 0), Y = R.ySnapped - (B.y ?? 0), ee = Math.sqrt(D * D + Y * Y);
      ee !== 0 && ee <= s.value && (T?.(L), ge = !0);
    }
    if ($.length && !ge) {
      ce && (y($, !1, !1), ce = !1);
      const [L, R] = zr({
        id: V,
        dragItems: $,
        findNode: p
      });
      F({ event: me.sourceEvent, node: L, nodes: R });
    }
    $ = [], _.value = !1, Q = !1, ne = !1, B = { x: void 0, y: void 0 }, cancelAnimationFrame(G);
  };
  return ke([() => Ae(P), O], ([me, ge], L, R) => {
    if (ge) {
      const D = vt(ge);
      me || (k = k1().on("start", (Y) => he(Y, ge)).on("drag", (Y) => _e(Y, ge)).on("end", (Y) => $e(Y)).filter((Y) => {
        const ee = Y.target, re = Ae(H);
        return !Y.button && (!o.value || !$u(ee, `.${o.value}`, ge) && (!re || $u(ee, re, ge)));
      }), D.call(k)), R(() => {
        D.on(".drag", null), k && (k.on("start", null), k.on("drag", null), k.on("end", null));
      });
    }
  }), _;
}
function K_() {
  return {
    doubleClick: ve(),
    click: ve(),
    mouseEnter: ve(),
    mouseMove: ve(),
    mouseLeave: ve(),
    contextMenu: ve(),
    updateStart: ve(),
    update: ve(),
    updateEnd: ve()
  };
}
function Z_(e, t) {
  const n = K_();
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
function Xf() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = De();
  return (o) => {
    var r;
    const a = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, s = L_(o) ? o.sourceEvent : o, { x: l, y: c } = Ct(s, a), u = wo({ x: l, y: c }, e.value), { x: d, y: h } = n.value ? cr(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: h,
      ...u
    };
  };
}
function Zo() {
  return !0;
}
function Kf({
  handleId: e,
  nodeId: t,
  type: n,
  isValidConnection: i,
  edgeUpdaterType: o,
  onEdgeUpdate: r,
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
    autoPanSpeed: g,
    findNode: m,
    panBy: b,
    startConnection: E,
    updateConnection: y,
    endConnection: w,
    emits: S,
    viewport: N,
    edges: F,
    nodes: T,
    isValidConnection: O,
    nodeLookup: P
  } = De();
  let V = null, I = !1, H = null;
  function _(k) {
    var A;
    const B = Ae(n) === "target", q = el(k), U = gu(k.target), ne = k.currentTarget;
    if (ne && (q && k.button === 0 || !q)) {
      let ce = function(be) {
        L = Ct(be, $e), X = H_(
          wo(L, N.value, !1, [1, 1]),
          u.value,
          P.value,
          Y
        ), R || (D(), R = !0);
        const Ee = Nu(
          be,
          {
            handle: X,
            connectionMode: c.value,
            fromNodeId: Ae(t),
            fromHandleId: Ae(e),
            fromType: B ? "target" : "source",
            isValidConnection: K,
            doc: U,
            lib: "vue",
            flowId: s,
            nodeLookup: P.value
          },
          F.value,
          T.value,
          m,
          P.value
        );
        H = Ee.handleDomNode, V = Ee.connection, I = U_(!!X, Ee.isValid);
        const Se = {
          // from stays the same
          ...de,
          isValid: I,
          to: Ee.toHandle && I ? yo({ x: Ee.toHandle.x, y: Ee.toHandle.y }, N.value) : L,
          toHandle: Ee.toHandle,
          toPosition: I && Ee.toHandle ? Ee.toHandle.position : ss[Y.position],
          toNode: Ee.toHandle ? P.value.get(Ee.toHandle.nodeId) : null
        };
        if (I && X && de?.toHandle && Se.toHandle && de.toHandle.type === Se.toHandle.type && de.toHandle.nodeId === Se.toHandle.nodeId && de.toHandle.id === Se.toHandle.id && de.to.x === Se.to.x && de.to.y === Se.to.y)
          return;
        const Me = X ?? Ee.toHandle;
        if (y(
          Me && I ? yo(
            {
              x: Me.x,
              y: Me.y
            },
            N.value
          ) : L,
          Me,
          q_(!!Me, I)
        ), de = Se, !X && !I && !H)
          return Br(ge);
        V && V.source !== V.target && H && (Br(ge), ge = H, H.classList.add("connecting", "vue-flow__handle-connecting"), H.classList.toggle("valid", !!I), H.classList.toggle("vue-flow__handle-valid", !!I));
      }, G = function(be) {
        "touches" in be && be.touches.length > 0 || ((X || H) && V && I && (r ? r(be, V) : S.connect(V)), S.connectEnd(be), o && a?.(be), Br(ge), cancelAnimationFrame(oe), w(be), R = !1, I = !1, V = null, H = null, U.removeEventListener("mousemove", ce), U.removeEventListener("mouseup", G), U.removeEventListener("touchmove", ce), U.removeEventListener("touchend", G));
      };
      const Q = m(Ae(t));
      let K = Ae(i) || O.value || Zo;
      !K && Q && (K = (B ? Q.isValidSourcePos : Q.isValidTargetPos) || Zo);
      let X, oe = 0;
      const { x: le, y: he } = Ct(k), _e = Uf(Ae(o), ne), $e = (A = l.value) == null ? void 0 : A.getBoundingClientRect();
      if (!$e || !_e)
        return;
      const me = Wf(Ae(t), _e, Ae(e), P.value, c.value);
      if (!me)
        return;
      let ge, L = Ct(k, $e), R = !1;
      const D = () => {
        if (!v.value)
          return;
        const [be, Ee] = Hf(L, $e, g.value);
        b({ x: be, y: Ee }), oe = requestAnimationFrame(D);
      }, Y = {
        ...me,
        nodeId: Ae(t),
        type: _e,
        position: me.position
      }, ee = P.value.get(Ae(t)), te = {
        inProgress: !0,
        isValid: null,
        from: Dn(ee, Y, we.Left, !0),
        fromHandle: Y,
        fromPosition: Y.position,
        fromNode: ee,
        to: L,
        toHandle: null,
        toPosition: ss[Y.position],
        toNode: null
      };
      E(
        {
          nodeId: Ae(t),
          id: Ae(e),
          type: _e,
          position: ne?.getAttribute("data-handlepos") || we.Top,
          ...L
        },
        {
          x: le - $e.left,
          y: he - $e.top
        }
      ), S.connectStart({ event: k, nodeId: Ae(t), handleId: Ae(e), handleType: _e });
      let de = te;
      U.addEventListener("mousemove", ce), U.addEventListener("mouseup", G), U.addEventListener("touchmove", ce), U.addEventListener("touchend", G);
    }
  }
  function $(k) {
    var A, B;
    if (!d.value)
      return;
    const q = Ae(n) === "target";
    if (!h.value) {
      S.clickConnectStart({ event: k, nodeId: Ae(t), handleId: Ae(e) }), E(
        {
          nodeId: Ae(t),
          type: Ae(n),
          id: Ae(e),
          position: we.Top,
          ...Ct(k)
        },
        void 0,
        !0
      );
      return;
    }
    let U = Ae(i) || O.value || Zo;
    const ne = m(Ae(t));
    if (!U && ne && (U = (q ? ne.isValidSourcePos : ne.isValidTargetPos) || Zo), ne && (typeof ne.connectable > "u" ? p.value : ne.connectable) === !1)
      return;
    const ce = gu(k.target), G = Nu(
      k,
      {
        handle: {
          nodeId: Ae(t),
          id: Ae(e),
          type: Ae(n),
          position: we.Top,
          ...Ct(k)
        },
        connectionMode: c.value,
        fromNodeId: h.value.nodeId,
        fromHandleId: h.value.id ?? null,
        fromType: h.value.type,
        isValidConnection: U,
        doc: ce,
        lib: "vue",
        flowId: s,
        nodeLookup: P.value
      },
      F.value,
      T.value,
      m,
      P.value
    ), Q = ((A = G.connection) == null ? void 0 : A.source) === ((B = G.connection) == null ? void 0 : B.target);
    G.isValid && G.connection && !Q && S.connect(G.connection), S.clickConnectEnd(k), w(k, !0);
  }
  return {
    handlePointerDown: _,
    handleClick: $
  };
}
function J_() {
  return Ut(tl, "");
}
function Zf(e) {
  const t = e ?? J_() ?? "", n = Ut(Gf, j(null)), { findNode: i, edges: o, emits: r } = De(), a = i(t);
  return a || r.error(new Ke(je.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: a,
    parentNode: W(() => i(a.parentNode)),
    connectedEdges: W(() => an([a], o.value))
  };
}
function Q_() {
  return {
    doubleClick: ve(),
    click: ve(),
    mouseEnter: ve(),
    mouseMove: ve(),
    mouseLeave: ve(),
    contextMenu: ve(),
    dragStart: ve(),
    drag: ve(),
    dragStop: ve()
  };
}
function ek(e, t) {
  const n = Q_();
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
function Jf() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: a, emits: s } = De();
  return (l, c = !1) => {
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, h = c ? 4 : 1, p = l.x * u * h, v = l.y * d * h, g = [];
    for (const m of e.value)
      if (m.draggable || a && typeof m.draggable > "u") {
        const b = { x: m.computedPosition.x + p, y: m.computedPosition.y + v }, { position: E } = Qs(
          m,
          b,
          s.error,
          t.value,
          m.parentNode ? i(m.parentNode) : void 0
        );
        g.push({
          id: m.id,
          position: E,
          from: m.position,
          distance: { x: l.x, y: l.y },
          dimensions: m.dimensions
        });
      }
    n(g, !0, !1);
  };
}
const Jo = 0.1, tk = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function Yt() {
  return Mo("Viewport not initialized yet."), Promise.resolve(!1);
}
const nk = {
  zoomIn: Yt,
  zoomOut: Yt,
  zoomTo: Yt,
  fitView: Yt,
  setCenter: Yt,
  fitBounds: Yt,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: Yt,
  setTransform: Yt,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function ok(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? io : fi).scaleBy(
        qr(e.d3Selection, o?.duration, o?.ease, () => {
          r(!0);
        }),
        i
      ) : r(!1);
    });
  }
  function n(i, o, r, a) {
    return new Promise((s) => {
      var l;
      const { x: c, y: u } = Rf({ x: -i, y: -o }, e.translateExtent), d = Rn.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(a?.interpolate === "linear" ? io : fi).transform(
        qr(e.d3Selection, a?.duration, a?.ease, () => {
          s(!0);
        }),
        d
      ) : s(!1);
    });
  }
  return W(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (o) => t(1.2, o),
    zoomOut: (o) => t(1 / 1.2, o),
    zoomTo: (o, r) => new Promise((a) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? io : fi).scaleTo(
        qr(e.d3Selection, r?.duration, r?.ease, () => {
          a(!0);
        }),
        o
      ) : a(!1);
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
      padding: Jo,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, a;
      const s = [];
      for (const h of e.nodes)
        h.dimensions.width && h.dimensions.height && (o?.includeHiddenNodes || !h.hidden) && (!((r = o.nodes) != null && r.length) || (a = o.nodes) != null && a.length && o.nodes.includes(h.id)) && s.push(h);
      if (!s.length)
        return Promise.resolve(!1);
      const l = Js(s), { x: c, y: u, zoom: d } = yu(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? Jo
      );
      return n(c, u, d, o);
    },
    setCenter: (o, r, a) => {
      const s = typeof a?.zoom < "u" ? a.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * s, c = e.dimensions.height / 2 - r * s;
      return n(l, c, s, a);
    },
    fitBounds: (o, r = { padding: Jo }) => {
      const { x: a, y: s, zoom: l } = yu(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? Jo
      );
      return n(a, s, l, r);
    },
    project: (o) => wo(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: a } = e.vueFlowRef.getBoundingClientRect(), s = {
          x: o.x - r,
          y: o.y - a
        };
        return wo(s, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: a } = e.vueFlowRef.getBoundingClientRect(), s = {
          x: o.x + r,
          y: o.y + a
        };
        return yo(s, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : nk);
}
function qr(e, t = 0, n = tk, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function ik(e, t, n) {
  const i = xd(!0);
  return i.run(() => {
    const o = () => {
      i.run(() => {
        let g, m, b = !!(n.nodes.value.length || n.edges.value.length);
        g = kn([e.modelValue, () => {
          var E, y;
          return (y = (E = e.modelValue) == null ? void 0 : E.value) == null ? void 0 : y.length;
        }], ([E]) => {
          E && Array.isArray(E) && (m?.pause(), n.setElements(E), !m && !b && E.length ? b = !0 : m?.resume());
        }), m = kn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([E, y]) => {
            var w;
            (w = e.modelValue) != null && w.value && Array.isArray(e.modelValue.value) && (g?.pause(), e.modelValue.value = [...E, ...y], Ve(() => {
              g?.resume();
            }));
          },
          { immediate: b }
        ), ui(() => {
          g?.stop(), m?.stop();
        });
      });
    }, r = () => {
      i.run(() => {
        let g, m, b = !!n.nodes.value.length;
        g = kn([e.nodes, () => {
          var E, y;
          return (y = (E = e.nodes) == null ? void 0 : E.value) == null ? void 0 : y.length;
        }], ([E]) => {
          E && Array.isArray(E) && (m?.pause(), n.setNodes(E), !m && !b && E.length ? b = !0 : m?.resume());
        }), m = kn(
          [n.nodes, () => n.nodes.value.length],
          ([E]) => {
            var y;
            (y = e.nodes) != null && y.value && Array.isArray(e.nodes.value) && (g?.pause(), e.nodes.value = [...E], Ve(() => {
              g?.resume();
            }));
          },
          { immediate: b }
        ), ui(() => {
          g?.stop(), m?.stop();
        });
      });
    }, a = () => {
      i.run(() => {
        let g, m, b = !!n.edges.value.length;
        g = kn([e.edges, () => {
          var E, y;
          return (y = (E = e.edges) == null ? void 0 : E.value) == null ? void 0 : y.length;
        }], ([E]) => {
          E && Array.isArray(E) && (m?.pause(), n.setEdges(E), !m && !b && E.length ? b = !0 : m?.resume());
        }), m = kn(
          [n.edges, () => n.edges.value.length],
          ([E]) => {
            var y;
            (y = e.edges) != null && y.value && Array.isArray(e.edges.value) && (g?.pause(), e.edges.value = [...E], Ve(() => {
              g?.resume();
            }));
          },
          { immediate: b }
        ), ui(() => {
          g?.stop(), m?.stop();
        });
      });
    }, s = () => {
      i.run(() => {
        ke(
          () => t.maxZoom,
          () => {
            t.maxZoom && Ge(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, l = () => {
      i.run(() => {
        ke(
          () => t.minZoom,
          () => {
            t.minZoom && Ge(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      i.run(() => {
        ke(
          () => t.translateExtent,
          () => {
            t.translateExtent && Ge(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, u = () => {
      i.run(() => {
        ke(
          () => t.nodeExtent,
          () => {
            t.nodeExtent && Ge(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, d = () => {
      i.run(() => {
        ke(
          () => t.applyDefault,
          () => {
            Ge(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, h = () => {
      i.run(() => {
        const g = async (m) => {
          let b = m;
          typeof t.autoConnect == "function" && (b = await t.autoConnect(m)), b !== !1 && n.addEdges([b]);
        };
        ke(
          () => t.autoConnect,
          () => {
            Ge(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), ke(
          n.autoConnect,
          (m, b, E) => {
            m ? n.onConnect(g) : n.hooks.value.connect.off(g), E(() => {
              n.hooks.value.connect.off(g);
            });
          },
          { immediate: !0 }
        );
      });
    }, p = () => {
      const g = [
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
        const b = m;
        if (!g.includes(b)) {
          const E = Ne(() => t[b]), y = n[b];
          Ms(y) && i.run(() => {
            ke(
              E,
              (w) => {
                Ge(w) && (y.value = w);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      o(), r(), a(), l(), s(), c(), u(), d(), h(), p();
    })();
  }), () => i.stop();
}
function rk() {
  return {
    edgesChange: ve(),
    nodesChange: ve(),
    nodeDoubleClick: ve(),
    nodeClick: ve(),
    nodeMouseEnter: ve(),
    nodeMouseMove: ve(),
    nodeMouseLeave: ve(),
    nodeContextMenu: ve(),
    nodeDragStart: ve(),
    nodeDrag: ve(),
    nodeDragStop: ve(),
    nodesInitialized: ve(),
    miniMapNodeClick: ve(),
    miniMapNodeDoubleClick: ve(),
    miniMapNodeMouseEnter: ve(),
    miniMapNodeMouseMove: ve(),
    miniMapNodeMouseLeave: ve(),
    connect: ve(),
    connectStart: ve(),
    connectEnd: ve(),
    clickConnectStart: ve(),
    clickConnectEnd: ve(),
    paneReady: ve(),
    init: ve(),
    move: ve(),
    moveStart: ve(),
    moveEnd: ve(),
    selectionDragStart: ve(),
    selectionDrag: ve(),
    selectionDragStop: ve(),
    selectionContextMenu: ve(),
    selectionStart: ve(),
    selectionEnd: ve(),
    viewportChangeStart: ve(),
    viewportChange: ve(),
    viewportChangeEnd: ve(),
    paneScroll: ve(),
    paneClick: ve(),
    paneContextMenu: ve(),
    paneMouseEnter: ve(),
    paneMouseMove: ve(),
    paneMouseLeave: ve(),
    edgeContextMenu: ve(),
    edgeMouseEnter: ve(),
    edgeMouseMove: ve(),
    edgeMouseLeave: ve(),
    edgeDoubleClick: ve(),
    edgeClick: ve(),
    edgeUpdateStart: ve(),
    edgeUpdate: ve(),
    edgeUpdateEnd: ve(),
    updateNodeInternals: ve(),
    error: ve((e) => Mo(e.message))
  };
}
function ak(e, t) {
  const n = zn();
  Gm(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const a = (s) => {
        e(o, s);
      };
      r.setEmitter(a), ho(r.removeEmitter), r.setHasEmitListeners(() => i(o)), ho(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const a = sk(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[a]);
  }
}
function sk(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Qf() {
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
    selectionMode: Zs.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: ro.Free,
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
      type: rn.Bezier,
      style: {}
    },
    connectionMode: nn.Loose,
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
    multiSelectionKeyCode: _o() ? "Meta" : "Control",
    zoomActivationKeyCode: _o() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: rk(),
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
const lk = [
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
function uk(e, t, n) {
  const i = ok(e), o = (L) => {
    const R = L ?? [];
    e.hooks.updateNodeInternals.trigger(R);
  }, r = (L) => $_(L, e.nodes, e.edges), a = (L) => x_(L, e.nodes, e.edges), s = (L) => an(L, e.edges), l = ({ id: L, type: R, nodeId: D }) => {
    var Y;
    const ee = L ? `-${R}-${L}` : `-${R}`;
    return Array.from(((Y = e.connectionLookup.get(`${D}${ee}`)) == null ? void 0 : Y.values()) ?? []);
  }, c = (L) => {
    if (L)
      return t.value.get(L);
  }, u = (L) => {
    if (L)
      return n.value.get(L);
  }, d = (L, R, D) => {
    var Y, ee;
    const re = [];
    for (const te of L) {
      const de = {
        id: te.id,
        type: "position",
        dragging: D,
        from: te.from
      };
      if (R && (de.position = te.position, te.parentNode)) {
        const be = c(te.parentNode);
        de.position = {
          x: de.position.x - (((Y = be?.computedPosition) == null ? void 0 : Y.x) ?? 0),
          y: de.position.y - (((ee = be?.computedPosition) == null ? void 0 : ee.y) ?? 0)
        };
      }
      re.push(de);
    }
    re?.length && e.hooks.nodesChange.trigger(re);
  }, h = (L) => {
    if (!e.vueFlowRef)
      return;
    const R = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!R)
      return;
    const D = window.getComputedStyle(R), { m22: Y } = new window.DOMMatrixReadOnly(D.transform), ee = [];
    for (const re of L) {
      const te = re, de = c(te.id);
      if (de) {
        const be = ur(te.nodeElement);
        if (!!(be.width && be.height && (de.dimensions.width !== be.width || de.dimensions.height !== be.height || te.forceUpdate))) {
          const Se = te.nodeElement.getBoundingClientRect();
          de.dimensions = be, de.handleBounds.source = Iu("source", te.nodeElement, Se, Y, de.id), de.handleBounds.target = Iu("target", te.nodeElement, Se, Y, de.id), ee.push({
            id: de.id,
            type: "dimensions",
            dimensions: be
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && i.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), ee.length && e.hooks.nodesChange.trigger(ee);
  }, p = (L, R) => {
    const D = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Set();
    for (const te of L)
      dn(te) ? D.add(te.id) : on(te) && Y.add(te.id);
    const ee = Xt(t.value, D, !0), re = Xt(n.value, Y);
    if (e.multiSelectionActive) {
      for (const te of D)
        ee.push(Gt(te, R));
      for (const te of Y)
        re.push(Gt(te, R));
    }
    ee.length && e.hooks.nodesChange.trigger(ee), re.length && e.hooks.edgesChange.trigger(re);
  }, v = (L) => {
    if (e.multiSelectionActive) {
      const R = L.map((D) => Gt(D.id, !0));
      e.hooks.nodesChange.trigger(R);
      return;
    }
    e.hooks.nodesChange.trigger(Xt(t.value, new Set(L.map((R) => R.id)), !0)), e.hooks.edgesChange.trigger(Xt(n.value));
  }, g = (L) => {
    if (e.multiSelectionActive) {
      const R = L.map((D) => Gt(D.id, !0));
      e.hooks.edgesChange.trigger(R);
      return;
    }
    e.hooks.edgesChange.trigger(Xt(n.value, new Set(L.map((R) => R.id)))), e.hooks.nodesChange.trigger(Xt(t.value, /* @__PURE__ */ new Set(), !0));
  }, m = (L) => {
    p(L, !0);
  }, b = (L) => {
    const D = (L || e.nodes).map((Y) => (Y.selected = !1, Gt(Y.id, !1)));
    e.hooks.nodesChange.trigger(D);
  }, E = (L) => {
    const D = (L || e.edges).map((Y) => (Y.selected = !1, Gt(Y.id, !1)));
    e.hooks.edgesChange.trigger(D);
  }, y = (L) => {
    if (!L || !L.length)
      return p([], !1);
    const R = L.reduce(
      (D, Y) => {
        const ee = Gt(Y.id, !1);
        return dn(Y) ? D.nodes.push(ee) : D.edges.push(ee), D;
      },
      { nodes: [], edges: [] }
    );
    R.nodes.length && e.hooks.nodesChange.trigger(R.nodes), R.edges.length && e.hooks.edgesChange.trigger(R.edges);
  }, w = (L) => {
    var R;
    (R = e.d3Zoom) == null || R.scaleExtent([L, e.maxZoom]), e.minZoom = L;
  }, S = (L) => {
    var R;
    (R = e.d3Zoom) == null || R.scaleExtent([e.minZoom, L]), e.maxZoom = L;
  }, N = (L) => {
    var R;
    (R = e.d3Zoom) == null || R.translateExtent(L), e.translateExtent = L;
  }, F = (L) => {
    e.nodeExtent = L, o();
  }, T = (L) => {
    var R;
    (R = e.d3Zoom) == null || R.clickDistance(L);
  }, O = (L) => {
    e.nodesDraggable = L, e.nodesConnectable = L, e.elementsSelectable = L;
  }, P = (L) => {
    const R = L instanceof Function ? L(e.nodes) : L;
    !e.initialized && !R.length || (e.nodes = Au(R, c, e.hooks.error.trigger));
  }, V = (L) => {
    const R = L instanceof Function ? L(e.edges) : L;
    if (!e.initialized && !R.length)
      return;
    const D = Hr(
      R,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Fr(e.connectionLookup, n.value, D), e.edges = D;
  }, I = (L) => {
    const R = L instanceof Function ? L([...e.nodes, ...e.edges]) : L;
    !e.initialized && !R.length || (P(R.filter(dn)), V(R.filter(on)));
  }, H = (L) => {
    let R = L instanceof Function ? L(e.nodes) : L;
    R = Array.isArray(R) ? R : [R];
    const D = Au(R, c, e.hooks.error.trigger), Y = [];
    for (const ee of D)
      Y.push(_u(ee));
    Y.length && e.hooks.nodesChange.trigger(Y);
  }, _ = (L) => {
    let R = L instanceof Function ? L(e.edges) : L;
    R = Array.isArray(R) ? R : [R];
    const D = Hr(
      R,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), Y = [];
    for (const ee of D)
      Y.push(_u(ee));
    Y.length && e.hooks.edgesChange.trigger(Y);
  }, $ = (L, R = !0, D = !1) => {
    const Y = L instanceof Function ? L(e.nodes) : L, ee = Array.isArray(Y) ? Y : [Y], re = [], te = [];
    function de(Ee) {
      const Se = s(Ee);
      for (const Me of Se)
        (!Ge(Me.deletable) || Me.deletable) && te.push(Eu(Me.id, Me.source, Me.target, Me.sourceHandle, Me.targetHandle));
    }
    function be(Ee) {
      const Se = [];
      for (const Me of e.nodes)
        Me.parentNode === Ee && Se.push(Me);
      if (Se.length) {
        for (const Me of Se)
          re.push(ku(Me.id));
        R && de(Se);
        for (const Me of Se)
          be(Me.id);
      }
    }
    for (const Ee of ee) {
      const Se = typeof Ee == "string" ? c(Ee) : Ee;
      Se && (Ge(Se.deletable) && !Se.deletable || (re.push(ku(Se.id)), R && de([Se]), D && be(Se.id)));
    }
    te.length && e.hooks.edgesChange.trigger(te), re.length && e.hooks.nodesChange.trigger(re);
  }, k = (L) => {
    const R = L instanceof Function ? L(e.edges) : L, D = Array.isArray(R) ? R : [R], Y = [];
    for (const ee of D) {
      const re = typeof ee == "string" ? u(ee) : ee;
      re && (Ge(re.deletable) && !re.deletable || Y.push(
        Eu(
          typeof ee == "string" ? ee : ee.id,
          re.source,
          re.target,
          re.sourceHandle,
          re.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(Y);
  }, A = (L, R, D = !0) => {
    const Y = u(L.id);
    if (!Y)
      return !1;
    const ee = e.edges.indexOf(Y), re = G_(L, R, Y, D, e.hooks.error.trigger);
    if (re) {
      const [te] = Hr(
        [re],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((de, be) => be === ee ? te : de), Fr(e.connectionLookup, n.value, [te]), te;
    }
    return !1;
  }, B = (L, R, D = { replace: !1 }) => {
    const Y = u(L);
    if (!Y)
      return;
    const ee = typeof R == "function" ? R(Y) : R;
    Y.data = D.replace ? ee : { ...Y.data, ...ee };
  }, q = (L) => bu(L, e.nodes), U = (L) => {
    const R = bu(L, e.edges);
    return Fr(e.connectionLookup, n.value, R), R;
  }, ne = (L, R, D = { replace: !1 }) => {
    const Y = c(L);
    if (!Y)
      return;
    const ee = typeof R == "function" ? R(Y) : R;
    D.replace ? e.nodes.splice(e.nodes.indexOf(Y), 1, ee) : Object.assign(Y, ee);
  }, ce = (L, R, D = { replace: !1 }) => {
    const Y = c(L);
    if (!Y)
      return;
    const ee = typeof R == "function" ? R(Y) : R;
    Y.data = D.replace ? ee : { ...Y.data, ...ee };
  }, G = (L, R, D = !1) => {
    D ? e.connectionClickStartHandle = L : e.connectionStartHandle = L, e.connectionEndHandle = null, e.connectionStatus = null, R && (e.connectionPosition = R);
  }, Q = (L, R = null, D = null) => {
    e.connectionStartHandle && (e.connectionPosition = L, e.connectionEndHandle = R, e.connectionStatus = D);
  }, K = (L, R) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, R ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, X = (L) => {
    const R = k_(L), D = R ? null : Qn(L) ? L : c(L.id);
    return !R && !D ? [null, null, R] : [R ? L : Li(D), D, R];
  }, oe = (L, R = !0, D = e.nodes) => {
    const [Y, ee, re] = X(L);
    if (!Y)
      return [];
    const te = [];
    for (const de of D || e.nodes) {
      if (!re && (de.id === ee.id || !de.computedPosition))
        continue;
      const be = Li(de), Ee = Vi(be, Y);
      (R && Ee > 0 || Ee >= be.width * be.height || Ee >= Number(Y.width) * Number(Y.height)) && te.push(de);
    }
    return te;
  }, le = (L, R, D = !0) => {
    const [Y] = X(L);
    if (!Y)
      return !1;
    const ee = Vi(Y, R);
    return D && ee > 0 || ee >= Number(Y.width) * Number(Y.height);
  }, he = (L) => {
    const { viewport: R, dimensions: D, d3Zoom: Y, d3Selection: ee, translateExtent: re } = e;
    if (!Y || !ee || !L.x && !L.y)
      return !1;
    const te = Rn.translate(R.x + L.x, R.y + L.y).scale(R.zoom), de = [
      [0, 0],
      [D.width, D.height]
    ], be = Y.constrain()(te, de, re), Ee = e.viewport.x !== be.x || e.viewport.y !== be.y || e.viewport.zoom !== be.k;
    return Y.transform(ee, be), Ee;
  }, _e = (L) => {
    const R = L instanceof Function ? L(e) : L, D = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    Ge(R.defaultEdgeOptions) && (e.defaultEdgeOptions = R.defaultEdgeOptions);
    const Y = R.modelValue || R.nodes || R.edges ? [] : void 0;
    Y && (R.modelValue && Y.push(...R.modelValue), R.nodes && Y.push(...R.nodes), R.edges && Y.push(...R.edges), I(Y));
    const ee = () => {
      Ge(R.maxZoom) && S(R.maxZoom), Ge(R.minZoom) && w(R.minZoom), Ge(R.translateExtent) && N(R.translateExtent);
    };
    for (const re of Object.keys(R)) {
      const te = re, de = R[te];
      ![...lk, ...D].includes(te) && Ge(de) && (e[te] = de);
    }
    Ka(() => e.d3Zoom).not.toBeNull().then(ee), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: h,
    setElements: I,
    setNodes: P,
    setEdges: V,
    addNodes: H,
    addEdges: _,
    removeNodes: $,
    removeEdges: k,
    findNode: c,
    findEdge: u,
    updateEdge: A,
    updateEdgeData: B,
    updateNode: ne,
    updateNodeData: ce,
    applyEdgeChanges: U,
    applyNodeChanges: q,
    addSelectedElements: m,
    addSelectedNodes: v,
    addSelectedEdges: g,
    setMinZoom: w,
    setMaxZoom: S,
    setTranslateExtent: N,
    setNodeExtent: F,
    setPaneClickDistance: T,
    removeSelectedElements: y,
    removeSelectedNodes: b,
    removeSelectedEdges: E,
    startConnection: G,
    updateConnection: Q,
    endConnection: K,
    setInteractive: O,
    setState: _e,
    getIntersectingNodes: oe,
    getIncomers: r,
    getOutgoers: a,
    getConnectedEdges: s,
    getHandleConnections: l,
    isNodeIntersecting: le,
    panBy: he,
    fitView: (L) => i.value.fitView(L),
    zoomIn: (L) => i.value.zoomIn(L),
    zoomOut: (L) => i.value.zoomOut(L),
    zoomTo: (L, R) => i.value.zoomTo(L, R),
    setViewport: (L, R) => i.value.setViewport(L, R),
    setTransform: (L, R) => i.value.setTransform(L, R),
    getViewport: () => i.value.getViewport(),
    getTransform: () => i.value.getTransform(),
    setCenter: (L, R, D) => i.value.setCenter(L, R, D),
    fitBounds: (L, R) => i.value.fitBounds(L, R),
    project: (L) => i.value.project(L),
    screenToFlowCoordinate: (L) => i.value.screenToFlowCoordinate(L),
    flowToScreenCoordinate: (L) => i.value.flowToScreenCoordinate(L),
    toObject: () => {
      const L = [], R = [];
      for (const D of e.nodes) {
        const {
          computedPosition: Y,
          handleBounds: ee,
          selected: re,
          dimensions: te,
          isParent: de,
          resizing: be,
          dragging: Ee,
          events: Se,
          ...Me
        } = D;
        L.push(Me);
      }
      for (const D of e.edges) {
        const { selected: Y, sourceNode: ee, targetNode: re, events: te, ...de } = D;
        R.push(de);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: L,
          edges: R,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (L) => new Promise((R) => {
      const { nodes: D, edges: Y, position: ee, zoom: re, viewport: te } = L;
      D && P(D), Y && V(Y);
      const [de, be] = te?.x && te?.y ? [te.x, te.y] : ee ?? [null, null];
      if (de && be) {
        const Ee = te?.zoom || re || e.viewport.zoom;
        return Ka(() => i.value.viewportInitialized).toBe(!0).then(() => {
          i.value.setViewport({
            x: de,
            y: be,
            zoom: Ee
          }).then(() => {
            R(!0);
          });
        });
      } else
        R(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: i,
    $reset: () => {
      const L = Qf();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const R = Rn.translate(L.defaultViewport.x ?? 0, L.defaultViewport.y ?? 0).scale(Ht(L.defaultViewport.zoom ?? 1, L.minZoom, L.maxZoom)), D = e.viewportRef.getBoundingClientRect(), Y = [
          [0, 0],
          [D.width, D.height]
        ], ee = e.d3Zoom.constrain()(R, Y, L.translateExtent);
        e.d3Zoom.transform(e.d3Selection, ee);
      }
      _e(L);
    },
    $destroy: () => {
    }
  };
}
const ck = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], dk = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, St = /* @__PURE__ */ ye({
  ...dk,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => we.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = Um(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = Ne(() => n.type ?? "source"), o = Ne(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: a,
      connectionClickStartHandle: s,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: h
    } = De(), { id: p, node: v, nodeEl: g, connectedEdges: m } = Zf(), b = j(), E = Ne(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), y = Ne(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), w = Ne(
      () => {
        var V, I, H, _, $, k;
        return ((V = a.value) == null ? void 0 : V.nodeId) === p && ((I = a.value) == null ? void 0 : I.id) === e.id && ((H = a.value) == null ? void 0 : H.type) === i.value || ((_ = l.value) == null ? void 0 : _.nodeId) === p && (($ = l.value) == null ? void 0 : $.id) === e.id && ((k = l.value) == null ? void 0 : k.type) === i.value;
      }
    ), S = Ne(
      () => {
        var V, I, H;
        return ((V = s.value) == null ? void 0 : V.nodeId) === p && ((I = s.value) == null ? void 0 : I.id) === e.id && ((H = s.value) == null ? void 0 : H.type) === i.value;
      }
    ), { handlePointerDown: N, handleClick: F } = Kf({
      nodeId: p,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), T = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !m.value.some((V) => {
      const I = V[`${i.value}Handle`];
      return V[i.value] !== p ? !1 : I ? I === e.id : !0;
    }) : typeof e.connectable == "number" ? m.value.filter((V) => {
      const I = V[`${i.value}Handle`];
      return V[i.value] !== p ? !1 : I ? I === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(v, m.value) : Ge(e.connectable) ? e.connectable : u.value);
    Ye(() => {
      var V;
      if (!v.dimensions.width || !v.dimensions.height)
        return;
      const I = (V = v.handleBounds[i.value]) == null ? void 0 : V.find((q) => q.id === e.id);
      if (!c.value || I)
        return;
      const H = c.value.querySelector(".vue-flow__transformationpane");
      if (!g.value || !b.value || !H || !e.id)
        return;
      const _ = g.value.getBoundingClientRect(), $ = b.value.getBoundingClientRect(), k = window.getComputedStyle(H), { m22: A } = new window.DOMMatrixReadOnly(k.transform), B = {
        id: e.id,
        position: e.position,
        x: ($.left - _.left) / A,
        y: ($.top - _.top) / A,
        type: i.value,
        nodeId: p,
        ...ur(b.value)
      };
      v.handleBounds[i.value] = [...v.handleBounds[i.value] ?? [], B];
    });
    function O(V) {
      const I = el(V);
      T.value && E.value && (I && V.button === 0 || !I) && N(V);
    }
    function P(V) {
      !p || !s.value && !E.value || T.value && F(V);
    }
    return t({
      handleClick: F,
      handlePointerDown: N,
      onClick: P,
      onPointerDown: O
    }), (V, I) => (x(), M("div", {
      ref_key: "handle",
      ref: b,
      "data-id": `${f(r)}-${f(p)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(p),
      "data-handlepos": V.position,
      class: Ie(["vue-flow__handle", [
        `vue-flow__handle-${V.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(h),
        i.value,
        {
          connectable: T.value,
          connecting: S.value,
          connectablestart: E.value,
          connectableend: y.value,
          connectionindicator: T.value && (E.value && !w.value || y.value && w.value)
        }
      ]]),
      onMousedown: O,
      onTouchstartPassive: O,
      onClick: P
    }, [
      ze(V.$slots, "default", { id: V.id })
    ], 42, ck));
  }
}), fr = function({
  sourcePosition: e = we.Bottom,
  targetPosition: t = we.Top,
  label: n,
  connectable: i = !0,
  isValidTargetPos: o,
  isValidSourcePos: r,
  data: a
}) {
  const s = a.label ?? n;
  return [
    Pe(St, { type: "target", position: t, connectable: i, isValidConnection: o }),
    typeof s != "string" && s ? Pe(s) : Pe(fe, [s]),
    Pe(St, { type: "source", position: e, connectable: i, isValidConnection: r })
  ];
};
fr.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
fr.inheritAttrs = !1;
fr.compatConfig = { MODE: 3 };
const fk = fr, hr = function({
  targetPosition: e = we.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    Pe(St, { type: "target", position: e, connectable: n, isValidConnection: i }),
    typeof r != "string" && r ? Pe(r) : Pe(fe, [r])
  ];
};
hr.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
hr.inheritAttrs = !1;
hr.compatConfig = { MODE: 3 };
const hk = hr, pr = function({
  sourcePosition: e = we.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    typeof r != "string" && r ? Pe(r) : Pe(fe, [r]),
    Pe(St, { type: "source", position: e, connectable: n, isValidConnection: i })
  ];
};
pr.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
pr.inheritAttrs = !1;
pr.compatConfig = { MODE: 3 };
const pk = pr, vk = ["transform"], mk = ["width", "height", "x", "y", "rx", "ry"], gk = ["y"], yk = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, wk = /* @__PURE__ */ ye({
  ...yk,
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
    const t = j({ x: 0, y: 0, width: 0, height: 0 }), n = j(null), i = W(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    Ye(o), ke([() => e.x, () => e.y, n, () => e.label], o);
    function o() {
      if (!n.value)
        return;
      const r = n.value.getBBox();
      (r.width !== t.value.width || r.height !== t.value.height) && (t.value = r);
    }
    return (r, a) => (x(), M("g", {
      transform: i.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      r.labelShowBg ? (x(), M("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * r.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * r.labelBgPadding[1]}px`,
        x: -r.labelBgPadding[0],
        y: -r.labelBgPadding[1],
        style: Ue(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, mk)) : J("", !0),
      C("text", so(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        ze(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (x(), se(Zt(r.label), { key: 0 })) : (x(), M(fe, { key: 1 }, [
            ue(Z(r.label), 1)
          ], 64))
        ])
      ], 16, gk)
    ], 8, vk));
  }
}), bk = ["id", "d", "marker-end", "marker-start"], _k = ["d", "stroke-width"], kk = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Oo = /* @__PURE__ */ ye({
  ...kk,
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
    const n = j(null), i = j(null), o = j(null), r = As();
    return t({
      pathEl: n,
      interactionEl: i,
      labelEl: o
    }), (a, s) => (x(), M(fe, null, [
      C("path", so(f(r), {
        id: a.id,
        ref_key: "pathEl",
        ref: n,
        d: a.path,
        class: "vue-flow__edge-path",
        "marker-end": a.markerEnd,
        "marker-start": a.markerStart
      }), null, 16, bk),
      a.interactionWidth ? (x(), M("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: a.path,
        "stroke-width": a.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, _k)) : J("", !0),
      a.label && a.labelX && a.labelY ? (x(), se(wk, {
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
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : J("", !0)
    ], 64));
  }
});
function eh({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, a = Math.abs(i - t) / 2, s = i < t ? i + a : i - a;
  return [r, s, o, a];
}
function th({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i,
  sourceControlX: o,
  sourceControlY: r,
  targetControlX: a,
  targetControlY: s
}) {
  const l = e * 0.125 + o * 0.375 + a * 0.375 + n * 0.125, c = t * 0.125 + r * 0.375 + s * 0.375 + i * 0.125, u = Math.abs(l - e), d = Math.abs(c - t);
  return [l, c, u, d];
}
function Qo(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Ru({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
  let a, s;
  switch (e) {
    case we.Left:
      a = t - Qo(t - i, r), s = n;
      break;
    case we.Right:
      a = t + Qo(i - t, r), s = n;
      break;
    case we.Top:
      a = t, s = n - Qo(n - o, r);
      break;
    case we.Bottom:
      a = t, s = n + Qo(o - n, r);
      break;
  }
  return [a, s];
}
function nl(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = we.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: a = we.Top,
    curvature: s = 0.25
  } = e, [l, c] = Ru({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: s
  }), [u, d] = Ru({
    pos: a,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: s
  }), [h, p, v, g] = th({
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
    v,
    g
  ];
}
function Du({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
  let r, a;
  switch (e) {
    case we.Left:
    case we.Right:
      r = 0.5 * (t + i), a = n;
      break;
    case we.Top:
    case we.Bottom:
      r = t, a = 0.5 * (n + o);
      break;
  }
  return [r, a];
}
function nh(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = we.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: a = we.Top
  } = e, [s, l] = Du({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [c, u] = Du({
    pos: a,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, h, p, v] = th({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: r,
    sourceControlX: s,
    sourceControlY: l,
    targetControlX: c,
    targetControlY: u
  });
  return [
    `M${t},${n} C${s},${l} ${c},${u} ${o},${r}`,
    d,
    h,
    p,
    v
  ];
}
const Pu = {
  [we.Left]: { x: -1, y: 0 },
  [we.Right]: { x: 1, y: 0 },
  [we.Top]: { x: 0, y: -1 },
  [we.Bottom]: { x: 0, y: 1 }
};
function Ek({
  source: e,
  sourcePosition: t = we.Bottom,
  target: n
}) {
  return t === we.Left || t === we.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Lu(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function xk({
  source: e,
  sourcePosition: t = we.Bottom,
  target: n,
  targetPosition: i = we.Top,
  center: o,
  offset: r
}) {
  const a = Pu[t], s = Pu[i], l = { x: e.x + a.x * r, y: e.y + a.y * r }, c = { x: n.x + s.x * r, y: n.y + s.y * r }, u = Ek({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", h = u[d];
  let p, v, g;
  const m = { x: 0, y: 0 }, b = { x: 0, y: 0 }, [E, y, w, S] = eh({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (a[d] * s[d] === -1) {
    v = o.x ?? E, g = o.y ?? y;
    const F = [
      { x: v, y: l.y },
      { x: v, y: c.y }
    ], T = [
      { x: l.x, y: g },
      { x: c.x, y: g }
    ];
    a[d] === h ? p = d === "x" ? F : T : p = d === "x" ? T : F;
  } else {
    const F = [{ x: l.x, y: c.y }], T = [{ x: c.x, y: l.y }];
    if (d === "x" ? p = a.x === h ? T : F : p = a.y === h ? F : T, t === i) {
      const H = Math.abs(e[d] - n[d]);
      if (H <= r) {
        const _ = Math.min(r - 1, r - H);
        a[d] === h ? m[d] = (l[d] > e[d] ? -1 : 1) * _ : b[d] = (c[d] > n[d] ? -1 : 1) * _;
      }
    }
    if (t !== i) {
      const H = d === "x" ? "y" : "x", _ = a[d] === s[H], $ = l[H] > c[H], k = l[H] < c[H];
      (a[d] === 1 && (!_ && $ || _ && k) || a[d] !== 1 && (!_ && k || _ && $)) && (p = d === "x" ? F : T);
    }
    const O = { x: l.x + m.x, y: l.y + m.y }, P = { x: c.x + b.x, y: c.y + b.y }, V = Math.max(Math.abs(O.x - p[0].x), Math.abs(P.x - p[0].x)), I = Math.max(Math.abs(O.y - p[0].y), Math.abs(P.y - p[0].y));
    V >= I ? (v = (O.x + P.x) / 2, g = p[0].y) : (v = p[0].x, g = (O.y + P.y) / 2);
  }
  return [[
    e,
    { x: l.x + m.x, y: l.y + m.y },
    ...p,
    { x: c.x + b.x, y: c.y + b.y },
    n
  ], v, g, w, S];
}
function $k(e, t, n, i) {
  const o = Math.min(Lu(e, t) / 2, Lu(t, n) / 2, i), { x: r, y: a } = t;
  if (e.x === r && r === n.x || e.y === a && a === n.y)
    return `L${r} ${a}`;
  if (e.y === a) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${r + o * c},${a}Q ${r},${a} ${r},${a + o * u}`;
  }
  const s = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${r},${a + o * l}Q ${r},${a} ${r + o * s},${a}`;
}
function us(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = we.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: a = we.Top,
    borderRadius: s = 5,
    centerX: l,
    centerY: c,
    offset: u = 20
  } = e, [d, h, p, v, g] = xk({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: a,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((b, E, y) => {
    let w;
    return y > 0 && y < d.length - 1 ? w = $k(d[y - 1], E, d[y + 1], s) : w = `${y === 0 ? "M" : "L"}${E.x} ${E.y}`, b += w, b;
  }, ""), h, p, v, g];
}
function Sk(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, a, s, l] = eh({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, a, s, l];
}
const Ck = ye({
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
      const [n, i, o] = Sk(e);
      return Pe(Oo, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Nk = Ck, Ik = ye({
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
      const [n, i, o] = us({
        ...e,
        sourcePosition: e.sourcePosition ?? we.Bottom,
        targetPosition: e.targetPosition ?? we.Top
      });
      return Pe(Oo, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), oh = Ik, Ak = ye({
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
    return () => Pe(oh, { ...e, ...t, borderRadius: 0 });
  }
}), Tk = Ak, Mk = ye({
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
      const [n, i, o] = nl({
        ...e,
        sourcePosition: e.sourcePosition ?? we.Bottom,
        targetPosition: e.targetPosition ?? we.Top
      });
      return Pe(Oo, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Ok = Mk, Rk = ye({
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
      const [n, i, o] = nh({
        ...e,
        sourcePosition: e.sourcePosition ?? we.Bottom,
        targetPosition: e.targetPosition ?? we.Top
      });
      return Pe(Oo, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Dk = Rk, Pk = {
  input: pk,
  default: fk,
  output: hk
}, Lk = {
  default: Ok,
  straight: Nk,
  step: Tk,
  smoothstep: oh,
  simplebezier: Dk
};
function Vk(e, t, n) {
  const i = W(() => (g) => t.value.get(g)), o = W(() => (g) => n.value.get(g)), r = W(() => {
    const g = {
      ...Lk,
      ...e.edgeTypes
    }, m = Object.keys(g);
    for (const b of e.edges)
      b.type && !m.includes(b.type) && (g[b.type] = b.type);
    return g;
  }), a = W(() => {
    const g = {
      ...Pk,
      ...e.nodeTypes
    }, m = Object.keys(g);
    for (const b of e.nodes)
      b.type && !m.includes(b.type) && (g[b.type] = b.type);
    return g;
  }), s = W(() => e.onlyRenderVisibleElements ? Bf(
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
      const g = [];
      for (const m of e.edges) {
        const b = t.value.get(m.source), E = t.value.get(m.target);
        D_({
          sourcePos: b.computedPosition || { x: 0, y: 0 },
          targetPos: E.computedPosition || { x: 0, y: 0 },
          sourceWidth: b.dimensions.width,
          sourceHeight: b.dimensions.height,
          targetWidth: E.dimensions.width,
          targetHeight: E.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && g.push(m);
      }
      return g;
    }
    return e.edges;
  }), c = W(() => [...s.value, ...l.value]), u = W(() => {
    const g = [];
    for (const m of e.nodes)
      m.selected && g.push(m);
    return g;
  }), d = W(() => {
    const g = [];
    for (const m of e.edges)
      m.selected && g.push(m);
    return g;
  }), h = W(() => [
    ...u.value,
    ...d.value
  ]), p = W(() => {
    const g = [];
    for (const m of e.nodes)
      m.dimensions.width && m.dimensions.height && m.handleBounds !== void 0 && g.push(m);
    return g;
  }), v = W(
    () => s.value.length > 0 && p.value.length === s.value.length
  );
  return {
    getNode: i,
    getEdge: o,
    getElements: c,
    getEdgeTypes: r,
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
class sn {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = zn()) == null ? void 0 : t.appContext.app, i = n?.config.globalProperties.$vueFlowStorage ?? sn.instance;
    return sn.instance = i ?? new sn(), n && (n.config.globalProperties.$vueFlowStorage = sn.instance), sn.instance;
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
    const i = Qf(), o = Ts(i), r = {};
    for (const [h, p] of Object.entries(o.hooks)) {
      const v = `on${h.charAt(0).toUpperCase() + h.slice(1)}`;
      r[v] = p.on;
    }
    const a = {};
    for (const [h, p] of Object.entries(o.hooks))
      a[h] = p.trigger;
    const s = W(() => {
      const h = /* @__PURE__ */ new Map();
      for (const p of o.nodes)
        h.set(p.id, p);
      return h;
    }), l = W(() => {
      const h = /* @__PURE__ */ new Map();
      for (const p of o.edges)
        h.set(p.id, p);
      return h;
    }), c = Vk(o, s, l), u = uk(o, s, l);
    u.setState({ ...o, ...n });
    const d = {
      ...r,
      ...c,
      ...u,
      ...Tw(o),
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
function De(e) {
  const t = sn.getInstance(), n = Ed(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, a = r ?? n?.vueFlowId;
  let s;
  if (n) {
    const l = Ut(Ou, null);
    typeof l < "u" && l !== null && (!a || l.id === a) && (s = l);
  }
  if (s || a && (s = t.get(a)), !s || a && s.id !== a) {
    const l = r ?? t.getId(), c = t.create(l, o);
    s = c, (n ?? xd(!0)).run(() => {
      ke(
        c.applyDefault,
        (d, h, p) => {
          const v = (m) => {
            c.applyNodeChanges(m);
          }, g = (m) => {
            c.applyEdgeChanges(m);
          };
          d ? (c.onNodesChange(v), c.onEdgesChange(g)) : (c.hooks.value.nodesChange.off(v), c.hooks.value.edgesChange.off(g)), p(() => {
            c.hooks.value.nodesChange.off(v), c.hooks.value.edgesChange.off(g);
          });
        },
        { immediate: !0 }
      ), ho(() => {
        if (s) {
          const d = t.get(s.id);
          d ? d.$destroy() : Mo(`No store instance found for id ${s.id} in storage.`);
        }
      });
    });
  } else
    i && s.setState(o);
  if (n && (Qt(Ou, s), n.vueFlowId = s.id), i) {
    const l = zn();
    l?.type.name !== "VueFlow" && s.emits.error(new Ke(je.USEVUEFLOW_OPTIONS));
  }
  return s;
}
function zk(e) {
  const { emits: t, dimensions: n } = De();
  let i;
  Ye(() => {
    const o = () => {
      var r, a;
      if (!e.value || !(((a = (r = e.value).checkVisibility) == null ? void 0 : a.call(r)) ?? !0))
        return;
      const s = ur(e.value);
      (s.width === 0 || s.height === 0) && t.error(new Ke(je.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: s.width || 500, height: s.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (i = new ResizeObserver(() => o()), i.observe(e.value)), tt(() => {
      window.removeEventListener("resize", o), i && e.value && i.unobserve(e.value);
    });
  });
}
const Bk = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, Fk = /* @__PURE__ */ ye({
  ...Bk,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (x(), M("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Ue({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), Hk = ["tabIndex"], qk = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, Uk = /* @__PURE__ */ ye({
  ...qk,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: a } = De(), s = Jf(), l = j(null), c = jf({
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
      r.value || (v = l.value) == null || v.focus({ preventScroll: !0 });
    });
    const u = W(() => Js(i.value)), d = W(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function h(v) {
      t.selectionContextMenu({ event: v, nodes: i.value });
    }
    function p(v) {
      r.value || Nn[v.key] && (v.preventDefault(), s(
        {
          x: Nn[v.key].x,
          y: Nn[v.key].y
        },
        v.shiftKey
      ));
    }
    return (v, g) => !f(a) && u.value.width && u.value.height ? (x(), M("div", {
      key: 0,
      class: Ie(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: Ue({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      C("div", {
        ref_key: "el",
        ref: l,
        class: Ie([{ dragging: f(c) }, "vue-flow__nodesselection-rect"]),
        style: Ue(d.value),
        tabIndex: f(r) ? void 0 : -1,
        onContextmenu: h,
        onKeydown: p
      }, null, 46, Hk)
    ], 6)) : J("", !0);
  }
});
function Wk(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const Yk = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, Gk = /* @__PURE__ */ ye({
  ...Yk,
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
      removeSelectedElements: a,
      userSelectionRect: s,
      elementsSelectable: l,
      nodesSelectionActive: c,
      getSelectedEdges: u,
      getSelectedNodes: d,
      removeNodes: h,
      removeEdges: p,
      selectionMode: v,
      deleteKeyCode: g,
      multiSelectionKeyCode: m,
      multiSelectionActive: b,
      edgeLookup: E,
      nodeLookup: y,
      connectionLookup: w,
      defaultEdgeOptions: S,
      connectionStartHandle: N,
      panOnDrag: F
    } = De(), T = it(null), O = it(/* @__PURE__ */ new Set()), P = it(/* @__PURE__ */ new Set()), V = it(null), I = Ne(() => l.value && (e.isSelecting || r.value)), H = Ne(() => N.value !== null);
    let _ = !1, $ = !1;
    const k = ao(g, { actInsideInputWithModifier: !1 }), A = ao(m);
    ke(k, (K) => {
      K && (h(d.value), p(u.value), c.value = !1);
    }), ke(A, (K) => {
      b.value = K;
    });
    function B(K, X) {
      return (oe) => {
        oe.target === X && K?.(oe);
      };
    }
    function q(K) {
      if (_ || H.value) {
        _ = !1;
        return;
      }
      o.paneClick(K), a(), c.value = !1;
    }
    function U(K) {
      var X;
      if (Array.isArray(F.value) && ((X = F.value) != null && X.includes(2))) {
        K.preventDefault();
        return;
      }
      o.paneContextMenu(K);
    }
    function ne(K) {
      o.paneScroll(K);
    }
    function ce(K) {
      var X, oe, le;
      if (V.value = ((X = t.value) == null ? void 0 : X.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || K.button !== 0 || K.target !== T.value || !V.value)
        return;
      (le = (oe = K.target) == null ? void 0 : oe.setPointerCapture) == null || le.call(oe, K.pointerId);
      const { x: he, y: _e } = Wk(K, V.value);
      $ = !0, _ = !1, a(), s.value = {
        width: 0,
        height: 0,
        startX: he,
        startY: _e,
        x: he,
        y: _e
      }, o.selectionStart(K);
    }
    function G(K) {
      var X;
      if (!V.value || !s.value)
        return;
      _ = !0;
      const { x: oe, y: le } = Ct(K, V.value), { startX: he = 0, startY: _e = 0 } = s.value, $e = {
        startX: he,
        startY: _e,
        x: oe < he ? oe : he,
        y: le < _e ? le : _e,
        width: Math.abs(oe - he),
        height: Math.abs(le - _e)
      }, me = O.value, ge = P.value;
      O.value = new Set(
        Bf(n.value, $e, i.value, v.value === Zs.Partial, !0).map(
          (R) => R.id
        )
      ), P.value = /* @__PURE__ */ new Set();
      const L = ((X = S.value) == null ? void 0 : X.selectable) ?? !0;
      for (const R of O.value) {
        const D = w.value.get(R);
        if (D)
          for (const { edgeId: Y } of D.values()) {
            const ee = E.value.get(Y);
            ee && (ee.selectable ?? L) && P.value.add(Y);
          }
      }
      if (!Mu(me, O.value)) {
        const R = Xt(y.value, O.value, !0);
        o.nodesChange(R);
      }
      if (!Mu(ge, P.value)) {
        const R = Xt(E.value, P.value);
        o.edgesChange(R);
      }
      s.value = $e, r.value = !0, c.value = !1;
    }
    function Q(K) {
      var X;
      K.button !== 0 || !$ || ((X = K.target) == null || X.releasePointerCapture(K.pointerId), !r.value && s.value && K.target === T.value && q(K), r.value = !1, s.value = null, c.value = O.value.size > 0, o.selectionEnd(K), e.selectionKeyPressed && (_ = !1), $ = !1);
    }
    return (K, X) => (x(), M("div", {
      ref_key: "container",
      ref: T,
      class: Ie(["vue-flow__pane vue-flow__container", { selection: K.isSelecting }]),
      onClick: X[0] || (X[0] = (oe) => I.value ? void 0 : B(q, T.value)(oe)),
      onContextmenu: X[1] || (X[1] = (oe) => B(U, T.value)(oe)),
      onWheelPassive: X[2] || (X[2] = (oe) => B(ne, T.value)(oe)),
      onPointerenter: X[3] || (X[3] = (oe) => I.value ? void 0 : f(o).paneMouseEnter(oe)),
      onPointerdown: X[4] || (X[4] = (oe) => I.value ? ce(oe) : f(o).paneMouseMove(oe)),
      onPointermove: X[5] || (X[5] = (oe) => I.value ? G(oe) : f(o).paneMouseMove(oe)),
      onPointerup: X[6] || (X[6] = (oe) => I.value ? Q(oe) : void 0),
      onPointerleave: X[7] || (X[7] = (oe) => f(o).paneMouseLeave(oe))
    }, [
      ze(K.$slots, "default"),
      f(r) && f(s) ? (x(), se(Fk, {
        key: 0,
        "user-selection-rect": f(s)
      }, null, 8, ["user-selection-rect"])) : J("", !0),
      f(c) && f(d).length ? (x(), se(Uk, { key: 1 })) : J("", !0)
    ], 34));
  }
}), jk = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, Xk = /* @__PURE__ */ ye({
  ...jk,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = De(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (a, s) => (x(), M("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Ue({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      ze(a.$slots, "default")
    ], 4));
  }
}), Kk = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, Zk = /* @__PURE__ */ ye({
  ...Kk,
  setup(e) {
    const {
      minZoom: t,
      maxZoom: n,
      defaultViewport: i,
      translateExtent: o,
      zoomActivationKeyCode: r,
      selectionKeyCode: a,
      panActivationKeyCode: s,
      panOnScroll: l,
      panOnScrollMode: c,
      panOnScrollSpeed: u,
      panOnDrag: d,
      zoomOnDoubleClick: h,
      zoomOnPinch: p,
      zoomOnScroll: v,
      preventScrolling: g,
      noWheelClassName: m,
      noPanClassName: b,
      emits: E,
      connectionStartHandle: y,
      userSelectionActive: w,
      paneDragging: S,
      d3Zoom: N,
      d3Selection: F,
      d3ZoomHandler: T,
      viewport: O,
      viewportRef: P,
      paneClickDistance: V
    } = De();
    zk(P);
    const I = it(!1), H = it(!1);
    let _ = null, $ = !1, k = 0, A = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const B = ao(s), q = ao(a), U = ao(r), ne = Ne(
      () => (!q.value || q.value && a.value === !0) && (B.value || d.value)
    ), ce = Ne(() => B.value || l.value), G = Ne(() => a.value === !0 && ne.value !== !0), Q = Ne(
      () => q.value && a.value !== !0 || w.value || G.value
    ), K = Ne(() => y.value !== null);
    Ye(() => {
      if (!P.value) {
        Mo("Viewport element is missing");
        return;
      }
      const _e = P.value, $e = _e.getBoundingClientRect(), me = v_().clickDistance(V.value).scaleExtent([t.value, n.value]).translateExtent(o.value), ge = vt(_e).call(me), L = ge.on("wheel.zoom"), R = Rn.translate(i.value.x ?? 0, i.value.y ?? 0).scale(Ht(i.value.zoom ?? 1, t.value, n.value)), D = [
        [0, 0],
        [$e.width, $e.height]
      ], Y = me.constrain()(R, D, o.value);
      me.transform(ge, Y), me.wheelDelta(as), N.value = me, F.value = ge, T.value = L, O.value = { x: Y.x, y: Y.y, zoom: Y.k }, me.on("start", (ee) => {
        var re;
        if (!ee.sourceEvent)
          return null;
        k = ee.sourceEvent.button, I.value = !0;
        const te = le(ee.transform);
        ((re = ee.sourceEvent) == null ? void 0 : re.type) === "mousedown" && (S.value = !0), A = te, E.viewportChangeStart(te), E.moveStart({ event: ee, flowTransform: te });
      }), me.on("end", (ee) => {
        if (!ee.sourceEvent)
          return null;
        if (I.value = !1, S.value = !1, X(ne.value, k ?? 0) && !$ && E.paneContextMenu(ee.sourceEvent), $ = !1, oe(A, ee.transform)) {
          const re = le(ee.transform);
          A = re, E.viewportChangeEnd(re), E.moveEnd({ event: ee, flowTransform: re });
        }
      }), me.filter((ee) => {
        var re;
        const te = U.value || v.value, de = p.value && ee.ctrlKey, be = ee.button, Ee = ee.type === "wheel";
        if (be === 1 && ee.type === "mousedown" && (he(ee, "vue-flow__node") || he(ee, "vue-flow__edge")))
          return !0;
        if (!ne.value && !te && !ce.value && !h.value && !p.value || w.value || K.value && !Ee || !h.value && ee.type === "dblclick" || he(ee, m.value) && Ee || he(ee, b.value) && (!Ee || ce.value && Ee && !U.value) || !p.value && ee.ctrlKey && Ee || !te && !ce.value && !de && Ee)
          return !1;
        if (!p && ee.type === "touchstart" && ((re = ee.touches) == null ? void 0 : re.length) > 1)
          return ee.preventDefault(), !1;
        if (!ne.value && (ee.type === "mousedown" || ee.type === "touchstart") || G.value && Array.isArray(d.value) && d.value.includes(0) && be === 0 || Array.isArray(d.value) && !d.value.includes(be) && (ee.type === "mousedown" || ee.type === "touchstart"))
          return !1;
        const Se = Array.isArray(d.value) && d.value.includes(be) || a.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !be || be <= 1;
        return (!ee.ctrlKey || B.value || Ee) && Se;
      }), ke(
        [w, ne],
        () => {
          w.value && !I.value ? me.on("zoom", null) : w.value || me.on("zoom", (ee) => {
            O.value = { x: ee.transform.x, y: ee.transform.y, zoom: ee.transform.k };
            const re = le(ee.transform);
            $ = X(ne.value, k ?? 0), E.viewportChange(re), E.move({ event: ee, flowTransform: re });
          });
        },
        { immediate: !0 }
      ), ke(
        [w, ce, c, U, p, g, m],
        () => {
          ce.value && !U.value && !w.value ? ge.on(
            "wheel.zoom",
            (ee) => {
              if (he(ee, m.value))
                return !1;
              const re = U.value || v.value, te = p.value && ee.ctrlKey;
              if (!(!g.value || ce.value || re || te))
                return !1;
              ee.preventDefault(), ee.stopImmediatePropagation();
              const be = ge.property("__zoom").k || 1, Ee = _o();
              if (!B.value && ee.ctrlKey && p.value && Ee) {
                const br = xt(ee), _r = as(ee), Vo = be * 2 ** _r;
                me.scaleTo(ge, Vo, br, ee);
                return;
              }
              const Se = ee.deltaMode === 1 ? 20 : 1;
              let Me = c.value === ro.Vertical ? 0 : ee.deltaX * Se, pt = c.value === ro.Horizontal ? 0 : ee.deltaY * Se;
              !Ee && ee.shiftKey && c.value !== ro.Vertical && !Me && pt && (Me = pt, pt = 0), me.translateBy(
                ge,
                -(Me / be) * u.value,
                -(pt / be) * u.value
              );
              const ct = le(ge.property("__zoom"));
              _ && clearTimeout(_), H.value ? (E.move({ event: ee, flowTransform: ct }), E.viewportChange(ct), _ = setTimeout(() => {
                E.moveEnd({ event: ee, flowTransform: ct }), E.viewportChangeEnd(ct), H.value = !1;
              }, 150)) : (H.value = !0, E.moveStart({ event: ee, flowTransform: ct }), E.viewportChangeStart(ct));
            },
            { passive: !1 }
          ) : typeof L < "u" && ge.on(
            "wheel.zoom",
            function(ee, re) {
              const te = !g.value && ee.type === "wheel" && !ee.ctrlKey, de = U.value || v.value, be = p.value && ee.ctrlKey;
              if (!de && !l.value && !be && ee.type === "wheel" || te || he(ee, m.value))
                return null;
              ee.preventDefault(), L.call(this, ee, re);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function X(_e, $e) {
      return $e === 2 && Array.isArray(_e) && _e.includes(2);
    }
    function oe(_e, $e) {
      return _e.x !== $e.x && !Number.isNaN($e.x) || _e.y !== $e.y && !Number.isNaN($e.y) || _e.zoom !== $e.k && !Number.isNaN($e.k);
    }
    function le(_e) {
      return {
        x: _e.x,
        y: _e.y,
        zoom: _e.k
      };
    }
    function he(_e, $e) {
      return _e.target.closest(`.${$e}`);
    }
    return (_e, $e) => (x(), M("div", {
      ref_key: "viewportRef",
      ref: P,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      z(Gk, {
        "is-selecting": Q.value,
        "selection-key-pressed": f(q),
        class: Ie({
          connecting: K.value,
          dragging: f(S),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: ie(() => [
          z(Xk, null, {
            default: ie(() => [
              ze(_e.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), Jk = ["id"], Qk = ["id"], eE = ["id"], tE = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, nE = /* @__PURE__ */ ye({
  ...tE,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = De();
    return (o, r) => (x(), M(fe, null, [
      C("div", {
        id: `${f(Tf)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + Z(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, Jk),
      C("div", {
        id: `${f(Mf)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, Qk),
      f(n) ? J("", !0) : (x(), M("div", {
        key: 0,
        id: `${f(__)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, Z(f(i)), 9, eE))
    ], 64));
  }
});
function oE() {
  const e = De();
  ke(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function iE(e, t, n) {
  return n === we.Left ? e - t : n === we.Right ? e + t : e;
}
function rE(e, t, n) {
  return n === we.Top ? e - t : n === we.Bottom ? e + t : e;
}
const ol = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: i = we.Top,
  type: o
}) {
  return Pe("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: iE(t, e, i),
    cy: rE(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
ol.props = ["radius", "centerX", "centerY", "position", "type"];
ol.compatConfig = { MODE: 3 };
const Vu = ol, aE = ye({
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
      nodesSelectionActive: a,
      noPanClassName: s,
      getEdgeTypes: l,
      removeSelectedEdges: c,
      findEdge: u,
      findNode: d,
      isValidConnection: h,
      multiSelectionActive: p,
      disableKeyboardA11y: v,
      elementsSelectable: g,
      edgesUpdatable: m,
      edgesFocusable: b,
      hooks: E
    } = De(), y = W(() => u(e.id)), { emit: w, on: S } = Z_(y.value, r), N = Ut(dr), F = zn(), T = j(!1), O = j(!1), P = j(""), V = j(null), I = j("source"), H = j(null), _ = Ne(
      () => typeof y.value.selectable > "u" ? g.value : y.value.selectable
    ), $ = Ne(() => typeof y.value.updatable > "u" ? m.value : y.value.updatable), k = Ne(() => typeof y.value.focusable > "u" ? b.value : y.value.focusable);
    Qt(j_, e.id), Qt(X_, H);
    const A = W(() => y.value.class instanceof Function ? y.value.class(y.value) : y.value.class), B = W(() => y.value.style instanceof Function ? y.value.style(y.value) : y.value.style), q = W(() => {
      const R = y.value.type || "default", D = N?.[`edge-${R}`];
      if (D)
        return D;
      let Y = y.value.template ?? l.value[R];
      if (typeof Y == "string" && F) {
        const ee = Object.keys(F.appContext.components);
        ee && ee.includes(R) && (Y = Sd(R, !1));
      }
      return Y && typeof Y != "string" ? Y : (r.error(new Ke(je.EDGE_TYPE_MISSING, Y)), !1);
    }), { handlePointerDown: U } = Kf({
      nodeId: P,
      handleId: V,
      type: I,
      isValidConnection: h,
      edgeUpdaterType: I,
      onEdgeUpdate: G,
      onEdgeUpdateEnd: Q
    });
    return () => {
      const R = d(y.value.source), D = d(y.value.target), Y = "pathOptions" in y.value ? y.value.pathOptions : {};
      if (!R && !D)
        return r.error(new Ke(je.EDGE_SOURCE_TARGET_MISSING, y.value.id, y.value.source, y.value.target)), null;
      if (!R)
        return r.error(new Ke(je.EDGE_SOURCE_MISSING, y.value.id, y.value.source)), null;
      if (!D)
        return r.error(new Ke(je.EDGE_TARGET_MISSING, y.value.id, y.value.target)), null;
      if (!y.value || y.value.hidden || R.hidden || D.hidden)
        return null;
      let ee;
      i.value === nn.Strict ? ee = R.handleBounds.source : ee = [...R.handleBounds.source || [], ...R.handleBounds.target || []];
      const re = Su(ee, y.value.sourceHandle);
      let te;
      i.value === nn.Strict ? te = D.handleBounds.target : te = [...D.handleBounds.target || [], ...D.handleBounds.source || []];
      const de = Su(te, y.value.targetHandle), be = re?.position || we.Bottom, Ee = de?.position || we.Top, { x: Se, y: Me } = Dn(R, re, be), { x: pt, y: ct } = Dn(D, de, Ee);
      return y.value.sourceX = Se, y.value.sourceY = Me, y.value.targetX = pt, y.value.targetY = ct, Pe(
        "g",
        {
          ref: H,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${q.value === !1 ? "default" : y.value.type || "default"}`,
            s.value,
            A.value,
            {
              updating: T.value,
              selected: y.value.selected,
              animated: y.value.animated,
              inactive: !_.value && !E.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: k.value ? 0 : void 0,
          "aria-label": y.value.ariaLabel === null ? void 0 : y.value.ariaLabel ?? `Edge from ${y.value.source} to ${y.value.target}`,
          "aria-describedby": k.value ? `${Mf}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: k.value ? "group" : "img",
          ...y.value.domAttributes,
          onClick: X,
          onContextmenu: oe,
          onDblclick: le,
          onMouseenter: he,
          onMousemove: _e,
          onMouseleave: $e,
          onKeyDown: k.value ? L : void 0
        },
        [
          O.value ? null : Pe(q.value === !1 ? l.value.default : q.value, {
            id: e.id,
            sourceNode: R,
            targetNode: D,
            source: y.value.source,
            target: y.value.target,
            type: y.value.type,
            updatable: $.value,
            selected: y.value.selected,
            animated: y.value.animated,
            label: y.value.label,
            labelStyle: y.value.labelStyle,
            labelShowBg: y.value.labelShowBg,
            labelBgStyle: y.value.labelBgStyle,
            labelBgPadding: y.value.labelBgPadding,
            labelBgBorderRadius: y.value.labelBgBorderRadius,
            data: y.value.data,
            events: { ...y.value.events, ...S },
            style: B.value,
            markerStart: `url('#${bo(y.value.markerStart, t)}')`,
            markerEnd: `url('#${bo(y.value.markerEnd, t)}')`,
            sourcePosition: be,
            targetPosition: Ee,
            sourceX: Se,
            sourceY: Me,
            targetX: pt,
            targetY: ct,
            sourceHandleId: y.value.sourceHandle,
            targetHandleId: y.value.targetHandle,
            interactionWidth: y.value.interactionWidth,
            ...Y
          }),
          [
            $.value === "source" || $.value === !0 ? [
              Pe(
                "g",
                {
                  onMousedown: me,
                  onMouseenter: ne,
                  onMouseout: ce
                },
                Pe(Vu, {
                  position: be,
                  centerX: Se,
                  centerY: Me,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            $.value === "target" || $.value === !0 ? [
              Pe(
                "g",
                {
                  onMousedown: ge,
                  onMouseenter: ne,
                  onMouseout: ce
                },
                Pe(Vu, {
                  position: Ee,
                  centerX: pt,
                  centerY: ct,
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
    function ne() {
      T.value = !0;
    }
    function ce() {
      T.value = !1;
    }
    function G(R, D) {
      w.update({ event: R, edge: y.value, connection: D });
    }
    function Q(R) {
      w.updateEnd({ event: R, edge: y.value }), O.value = !1;
    }
    function K(R, D) {
      R.button === 0 && (O.value = !0, P.value = D ? y.value.target : y.value.source, V.value = (D ? y.value.targetHandle : y.value.sourceHandle) ?? null, I.value = D ? "target" : "source", w.updateStart({ event: R, edge: y.value }), U(R));
    }
    function X(R) {
      var D;
      const Y = { event: R, edge: y.value };
      _.value && (a.value = !1, y.value.selected && p.value ? (c([y.value]), (D = H.value) == null || D.blur()) : n([y.value])), w.click(Y);
    }
    function oe(R) {
      w.contextMenu({ event: R, edge: y.value });
    }
    function le(R) {
      w.doubleClick({ event: R, edge: y.value });
    }
    function he(R) {
      w.mouseEnter({ event: R, edge: y.value });
    }
    function _e(R) {
      w.mouseMove({ event: R, edge: y.value });
    }
    function $e(R) {
      w.mouseLeave({ event: R, edge: y.value });
    }
    function me(R) {
      K(R, !0);
    }
    function ge(R) {
      K(R, !1);
    }
    function L(R) {
      var D;
      !v.value && Of.includes(R.key) && _.value && (R.key === "Escape" ? ((D = H.value) == null || D.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), sE = aE, lE = ye({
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
      connectionLineType: a,
      connectionLineStyle: s,
      connectionLineOptions: l,
      connectionStatus: c,
      viewport: u,
      findNode: d
    } = De(), h = (e = Ut(dr)) == null ? void 0 : e["connection-line"], p = W(() => {
      var E;
      return d((E = i.value) == null ? void 0 : E.nodeId);
    }), v = W(() => {
      var E;
      return d((E = o.value) == null ? void 0 : E.nodeId) ?? null;
    }), g = W(() => ({
      x: (r.value.x - u.value.x) / u.value.zoom,
      y: (r.value.y - u.value.y) / u.value.zoom
    })), m = W(
      () => l.value.markerStart ? `url(#${bo(l.value.markerStart, t)})` : ""
    ), b = W(
      () => l.value.markerEnd ? `url(#${bo(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var E, y, w;
      if (!p.value || !i.value)
        return null;
      const S = i.value.id, N = i.value.type, F = p.value.handleBounds;
      let T = F?.[N] ?? [];
      if (n.value === nn.Loose) {
        const B = F?.[N === "source" ? "target" : "source"] ?? [];
        T = [...T, ...B];
      }
      if (!T)
        return null;
      const O = (S ? T.find((B) => B.id === S) : T[0]) ?? null, P = O?.position ?? we.Top, { x: V, y: I } = Dn(p.value, O, P);
      let H = null;
      v.value && (n.value === nn.Strict ? H = ((E = v.value.handleBounds[N === "source" ? "target" : "source"]) == null ? void 0 : E.find(
        (B) => {
          var q;
          return B.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null : H = ((y = [...v.value.handleBounds.source ?? [], ...v.value.handleBounds.target ?? []]) == null ? void 0 : y.find(
        (B) => {
          var q;
          return B.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null);
      const _ = ((w = o.value) == null ? void 0 : w.position) ?? (P ? ss[P] : null);
      if (!P || !_)
        return null;
      const $ = a.value ?? l.value.type ?? rn.Bezier;
      let k = "";
      const A = {
        sourceX: V,
        sourceY: I,
        sourcePosition: P,
        targetX: g.value.x,
        targetY: g.value.y,
        targetPosition: _
      };
      return $ === rn.Bezier ? [k] = nl(A) : $ === rn.Step ? [k] = us({
        ...A,
        borderRadius: 0
      }) : $ === rn.SmoothStep ? [k] = us(A) : $ === rn.SimpleBezier ? [k] = nh(A) : k = `M${V},${I} ${g.value.x},${g.value.y}`, Pe(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Pe(
          "g",
          { class: "vue-flow__connection" },
          h ? Pe(h, {
            sourceX: V,
            sourceY: I,
            sourcePosition: P,
            targetX: g.value.x,
            targetY: g.value.y,
            targetPosition: _,
            sourceNode: p.value,
            sourceHandle: O,
            targetNode: v.value,
            targetHandle: H,
            markerEnd: b.value,
            markerStart: m.value,
            connectionStatus: c.value
          }) : Pe("path", {
            d: k,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...s.value,
              ...l.value.style
            },
            "marker-end": b.value,
            "marker-start": m.value
          })
        )
      );
    };
  }
}), uE = lE, cE = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], dE = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, fE = /* @__PURE__ */ ye({
  ...dE,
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
    return (t, n) => (x(), M("marker", {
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
      t.type === f(Pi).ArrowClosed ? (x(), M("polyline", {
        key: 0,
        style: Ue({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : J("", !0),
      t.type === f(Pi).Arrow ? (x(), M("polyline", {
        key: 1,
        style: Ue({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : J("", !0)
    ], 8, cE));
  }
}), hE = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, pE = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, vE = /* @__PURE__ */ ye({
  ...pE,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: i, defaultMarkerColor: o } = De(), r = W(() => {
      const a = /* @__PURE__ */ new Set(), s = [], l = (c) => {
        if (c) {
          const u = bo(c, t);
          a.has(u) || (typeof c == "object" ? s.push({ ...c, id: u, color: c.color || o.value }) : s.push({ id: u, color: o.value, type: c }), a.add(u));
        }
      };
      for (const c of [i.value.markerEnd, i.value.markerStart])
        l(c);
      for (const c of n.value)
        for (const u of [c.markerStart, c.markerEnd])
          l(u);
      return s.sort((c, u) => c.id.localeCompare(u.id));
    });
    return (a, s) => (x(), M("svg", hE, [
      C("defs", null, [
        (x(!0), M(fe, null, Oe(r.value, (l) => (x(), se(fE, {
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
}), mE = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, gE = /* @__PURE__ */ ye({
  ...mE,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = De();
    return (o, r) => (x(), M(fe, null, [
      z(vE),
      (x(!0), M(fe, null, Oe(f(n), (a) => (x(), M("svg", {
        key: a.id,
        class: "vue-flow__edges vue-flow__container",
        style: Ue({ zIndex: f(P_)(a, f(t), f(i)) })
      }, [
        z(f(sE), {
          id: a.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      z(f(uE))
    ], 64));
  }
}), yE = ye({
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
      emits: a,
      removeSelectedNodes: s,
      addSelectedNodes: l,
      updateNodeDimensions: c,
      onUpdateNodeInternals: u,
      getNodeTypes: d,
      nodeExtent: h,
      elevateNodesOnSelect: p,
      disableKeyboardA11y: v,
      ariaLiveMessage: g,
      snapToGrid: m,
      snapGrid: b,
      nodeDragThreshold: E,
      nodesDraggable: y,
      elementsSelectable: w,
      nodesConnectable: S,
      nodesFocusable: N,
      hooks: F
    } = De(), T = j(null);
    Qt(Gf, T), Qt(tl, e.id);
    const O = Ut(dr), P = zn(), V = Jf(), { node: I, parentNode: H } = Zf(e.id), { emit: _, on: $ } = ek(I, a), k = Ne(() => typeof I.draggable > "u" ? y.value : I.draggable), A = Ne(() => typeof I.selectable > "u" ? w.value : I.selectable), B = Ne(() => typeof I.connectable > "u" ? S.value : I.connectable), q = Ne(() => typeof I.focusable > "u" ? N.value : I.focusable), U = W(
      () => A.value || k.value || F.value.nodeClick.hasListeners() || F.value.nodeDoubleClick.hasListeners() || F.value.nodeMouseEnter.hasListeners() || F.value.nodeMouseMove.hasListeners() || F.value.nodeMouseLeave.hasListeners()
    ), ne = Ne(() => !!I.dimensions.width && !!I.dimensions.height), ce = W(() => {
      const D = I.type || "default", Y = O?.[`node-${D}`];
      if (Y)
        return Y;
      let ee = I.template || d.value[D];
      if (typeof ee == "string" && P) {
        const re = Object.keys(P.appContext.components);
        re && re.includes(D) && (ee = Sd(D, !1));
      }
      return ee && typeof ee != "string" ? ee : (a.error(new Ke(je.NODE_TYPE_MISSING, ee)), !1);
    }), G = jf({
      id: e.id,
      el: T,
      disabled: () => !k.value,
      selectable: A,
      dragHandle: () => I.dragHandle,
      onStart(D) {
        _.dragStart(D);
      },
      onDrag(D) {
        _.drag(D);
      },
      onStop(D) {
        _.dragStop(D);
      },
      onClick(D) {
        L(D);
      }
    }), Q = W(() => I.class instanceof Function ? I.class(I) : I.class), K = W(() => {
      const D = (I.style instanceof Function ? I.style(I) : I.style) || {}, Y = I.width instanceof Function ? I.width(I) : I.width, ee = I.height instanceof Function ? I.height(I) : I.height;
      return !D.width && Y && (D.width = typeof Y == "string" ? Y : `${Y}px`), !D.height && ee && (D.height = typeof ee == "string" ? ee : `${ee}px`), D;
    }), X = Ne(() => Number(I.zIndex ?? K.value.zIndex ?? 0));
    return u((D) => {
      (D.includes(e.id) || !D.length) && le();
    }), Ye(() => {
      ke(
        () => I.hidden,
        (D = !1, Y, ee) => {
          !D && T.value && (e.resizeObserver.observe(T.value), ee(() => {
            T.value && e.resizeObserver.unobserve(T.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), ke([() => I.type, () => I.sourcePosition, () => I.targetPosition], () => {
      Ve(() => {
        c([{ id: e.id, nodeElement: T.value, forceUpdate: !0 }]);
      });
    }), ke(
      [
        () => I.position.x,
        () => I.position.y,
        () => {
          var D;
          return (D = H.value) == null ? void 0 : D.computedPosition.x;
        },
        () => {
          var D;
          return (D = H.value) == null ? void 0 : D.computedPosition.y;
        },
        () => {
          var D;
          return (D = H.value) == null ? void 0 : D.computedPosition.z;
        },
        X,
        () => I.selected,
        () => I.dimensions.height,
        () => I.dimensions.width,
        () => {
          var D;
          return (D = H.value) == null ? void 0 : D.dimensions.height;
        },
        () => {
          var D;
          return (D = H.value) == null ? void 0 : D.dimensions.width;
        }
      ],
      ([D, Y, ee, re, te, de]) => {
        const be = {
          x: D,
          y: Y,
          z: de + (p.value && I.selected ? 1e3 : 0)
        };
        typeof ee < "u" && typeof re < "u" ? I.computedPosition = A_({ x: ee, y: re, z: te }, be) : I.computedPosition = be;
      },
      { flush: "post", immediate: !0 }
    ), ke([() => I.extent, h], ([D, Y], [ee, re]) => {
      (D !== ee || Y !== re) && oe();
    }), I.extent === "parent" || typeof I.extent == "object" && "range" in I.extent && I.extent.range === "parent" ? Ka(() => ne).toBe(!0).then(oe) : oe(), () => I.hidden ? null : Pe(
      "div",
      {
        ref: T,
        "data-id": I.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${ce.value === !1 ? "default" : I.type || "default"}`,
          {
            [n.value]: k.value,
            dragging: G?.value,
            draggable: k.value,
            selected: I.selected,
            selectable: A.value,
            parent: I.isParent
          },
          Q.value
        ],
        style: {
          visibility: ne.value ? "visible" : "hidden",
          zIndex: I.computedPosition.z ?? X.value,
          transform: `translate(${I.computedPosition.x}px,${I.computedPosition.y}px)`,
          pointerEvents: U.value ? "all" : "none",
          ...K.value
        },
        tabIndex: q.value ? 0 : void 0,
        role: q.value ? "group" : void 0,
        "aria-describedby": v.value ? void 0 : `${Tf}-${t}`,
        "aria-label": I.ariaLabel,
        "aria-roledescription": "node",
        ...I.domAttributes,
        onMouseenter: he,
        onMousemove: _e,
        onMouseleave: $e,
        onContextmenu: me,
        onClick: L,
        onDblclick: ge,
        onKeydown: R
      },
      [
        Pe(ce.value === !1 ? d.value.default : ce.value, {
          id: I.id,
          type: I.type,
          data: I.data,
          events: { ...I.events, ...$ },
          selected: I.selected,
          resizing: I.resizing,
          dragging: G.value,
          connectable: B.value,
          position: I.computedPosition,
          dimensions: I.dimensions,
          isValidTargetPos: I.isValidTargetPos,
          isValidSourcePos: I.isValidSourcePos,
          parent: I.parentNode,
          parentNodeId: I.parentNode,
          zIndex: I.computedPosition.z ?? X.value,
          targetPosition: I.targetPosition,
          sourcePosition: I.sourcePosition,
          label: I.label,
          dragHandle: I.dragHandle,
          onUpdateNodeInternals: le
        })
      ]
    );
    function oe() {
      const D = I.computedPosition, { computedPosition: Y, position: ee } = Qs(
        I,
        m.value ? cr(D, b.value) : D,
        a.error,
        h.value,
        H.value
      );
      (I.computedPosition.x !== Y.x || I.computedPosition.y !== Y.y) && (I.computedPosition = { ...I.computedPosition, ...Y }), (I.position.x !== ee.x || I.position.y !== ee.y) && (I.position = ee);
    }
    function le() {
      T.value && c([{ id: e.id, nodeElement: T.value, forceUpdate: !0 }]);
    }
    function he(D) {
      G?.value || _.mouseEnter({ event: D, node: I });
    }
    function _e(D) {
      G?.value || _.mouseMove({ event: D, node: I });
    }
    function $e(D) {
      G?.value || _.mouseLeave({ event: D, node: I });
    }
    function me(D) {
      return _.contextMenu({ event: D, node: I });
    }
    function ge(D) {
      return _.doubleClick({ event: D, node: I });
    }
    function L(D) {
      A.value && (!i.value || !k.value || E.value > 0) && ls(
        I,
        r.value,
        l,
        s,
        o,
        !1,
        T.value
      ), _.click({ event: D, node: I });
    }
    function R(D) {
      if (!(rs(D) || v.value))
        if (Of.includes(D.key) && A.value) {
          const Y = D.key === "Escape";
          ls(
            I,
            r.value,
            l,
            s,
            o,
            Y,
            T.value
          );
        } else k.value && I.selected && Nn[D.key] && (D.preventDefault(), g.value = `Moved selected node ${D.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~I.position.x}, y: ${~~I.position.y}`, V(
          {
            x: Nn[D.key].x,
            y: Nn[D.key].y
          },
          D.shiftKey
        ));
    }
  }
}), wE = yE, bE = {
  height: "0",
  width: "0"
}, _E = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, kE = /* @__PURE__ */ ye({
  ..._E,
  setup(e) {
    const { viewportRef: t } = De(), n = Ne(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => (x(), M("svg", null, [
      (x(), M("foreignObject", bE, [
        (x(), se(Wm, {
          to: n.value,
          disabled: !n.value
        }, [
          ze(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function EE(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = De();
  return W(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const xE = { class: "vue-flow__nodes vue-flow__container" }, $E = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, SE = /* @__PURE__ */ ye({
  ...$E,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = De(), o = EE(), r = j();
    return ke(
      o,
      (a) => {
        a && Ve(() => {
          i.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), Ye(() => {
      r.value = new ResizeObserver((a) => {
        const s = a.map((l) => ({
          id: l.target.getAttribute("data-id"),
          nodeElement: l.target,
          forceUpdate: !0
        }));
        Ve(() => n(s));
      });
    }), tt(() => {
      var a;
      return (a = r.value) == null ? void 0 : a.disconnect();
    }), (a, s) => (x(), M("div", xE, [
      r.value ? (x(!0), M(fe, { key: 0 }, Oe(f(t), (l, c, u, d) => {
        const h = [l.id];
        if (d && d.key === l.id && jm(d, h))
          return d;
        const p = (x(), se(f(wE), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return p.memo = h, p;
      }, s, 0), 128)) : J("", !0)
    ]));
  }
});
function CE() {
  const { emits: e } = De();
  Ye(() => {
    if (Yf()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new Ke(je.MISSING_STYLES));
    }
  });
}
const NE = /* @__PURE__ */ C("div", { class: "vue-flow__edge-labels" }, null, -1), IE = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, ih = /* @__PURE__ */ ye({
  ...IE,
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
    const i = e, o = $d(), r = Or(i, "modelValue", n), a = Or(i, "nodes", n), s = Or(i, "edges", n), l = De(i), c = ik({ modelValue: r, nodes: a, edges: s }, i, l);
    return ak(n, l.hooks), oE(), CE(), Qt(dr, o), Ym(c), t(l), (u, d) => (x(), M("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      z(Zk, null, {
        default: ie(() => [
          z(gE),
          NE,
          z(SE),
          ze(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      ze(u.$slots, "default"),
      z(nE)
    ], 512));
  }
}), AE = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, rh = /* @__PURE__ */ ye({
  ...AE,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = De(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => (x(), M("div", {
      class: Ie(["vue-flow__panel", i.value]),
      style: Ue({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      ze(o.$slots, "default")
    ], 6));
  }
}), ko = 216, Ro = 76, cs = 64, eo = 6, ds = 10, Ur = ds * 2, ah = 34, TE = 4, fs = 26, Bi = 304, ME = 20;
function sh(e, t = !1) {
  const i = e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 0, o = t ? ah : 0, r = Math.max(1, Math.floor((Bi - Ur - o + eo) / (cs + eo))), a = i ? Math.min(i, TE, r) : 0, s = i ? Math.ceil(i / a) : 0, l = i <= 2 ? ko : Ur + o + a * cs + (a - 1) * eo, c = Math.min(Bi, Math.max(ko, l)), u = a ? Math.floor((c - Ur - o - (a - 1) * eo) / a) : 0;
  return {
    width: c,
    height: Ro + Math.max(0, s - 1) * fs,
    columns: a,
    rows: s,
    cellWidth: u
  };
}
const OE = ["title", "aria-label"], RE = ["title"], DE = {
  key: 2,
  class: "wfn-lock",
  title: "Workflow input/output step — locked and can’t be deleted"
}, PE = { class: "wfn-well" }, LE = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, VE = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, zE = { class: "wfn-body" }, BE = { class: "wfn-kind" }, FE = { class: "wfn-title kx-cut" }, HE = {
  key: 0,
  class: "wfn-sub kx-cut"
}, qE = {
  key: 3,
  class: "wfn-await"
}, UE = {
  key: 0,
  class: "wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, WE = ["title"], YE = {
  key: 2,
  class: "wfn-failport"
}, GE = {
  key: 0,
  class: "wfn-faillabel"
}, lh = /* @__PURE__ */ ye({
  __name: "WorkflowNode",
  props: {
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), i = W(() => t.data.boundaryRole), o = W(() => i.value !== "start"), r = W(() => i.value !== "finish" && i.value !== "error"), a = { position: "relative", transform: "none", left: "auto", top: "auto" }, s = { position: "relative", transform: "none", left: "auto", top: "auto", width: "9px", height: "9px" }, l = W(() => sh(t.data.outPorts, t.data.failedPort)), c = W(() => ({
      width: `${l.value.width}px`,
      minHeight: `${l.value.height}px`,
      "--wfn-port-columns": String(l.value.columns),
      "--wfn-port-rows": String(l.value.rows),
      "--wfn-port-cell-width": `${l.value.cellWidth}px`,
      "--wfn-port-row-height": `${fs}px`,
      "--wfn-port-left": `${ds}px`,
      "--wfn-port-right": `${ds + (t.data.failedPort ? ah : 0)}px`,
      "--wfn-port-gap": `${eo}px`,
      "--wfn-port-min-width": `${cs}px`,
      ...n.value ? {
        paddingBottom: `${ME + Math.max(0, l.value.rows - 1) * fs}px`
      } : {}
    }));
    return (u, d) => (x(), M("div", {
      class: Ie(["wfn", [
        `wfn--${e.data.kind}`,
        f(Md)(e.data.hueVar),
        e.selected && "wfn--selected",
        `is-${e.data.runStatus}`,
        n.value && "wfn--ports",
        e.data.failedPort && "wfn--has-failport",
        e.data.pinned && "wfn--pinned",
        e.data.failedWired && "wfn--failwired",
        e.data.issue && "wfn--issue",
        i.value && `wfn--boundary wfn--boundary-${i.value}`
      ]]),
      style: Ue(c.value),
      title: e.data.issue || e.data.ref || e.data.title,
      role: "group",
      "aria-label": `${e.data.kindLabel}: ${e.data.title}${e.data.runStatus !== "idle" ? `, ${e.data.runStatus}` : ""}`
    }, [
      e.data.issue ? (x(), M("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        z(f(ae), { icon: "tabler:alert-triangle" })
      ], 8, RE)) : J("", !0),
      o.value ? (x(), M(fe, { key: 1 }, [
        z(f(St), {
          id: "in-top",
          type: "target",
          position: f(we).Top,
          class: "wfn-port",
          "aria-label": "Connect into step",
          title: "Connect into step"
        }, null, 8, ["position"]),
        z(f(St), {
          id: "in-left",
          type: "target",
          position: f(we).Left,
          class: "wfn-port",
          "aria-label": "Connect into step",
          title: "Connect into step"
        }, null, 8, ["position"])
      ], 64)) : J("", !0),
      d[1] || (d[1] = C("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      e.data.pinned ? (x(), M("span", DE, [
        z(f(ae), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        })
      ])) : J("", !0),
      C("div", PE, [
        z(f(ae), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        e.data.runStatus === "completed" ? (x(), M("span", LE, [
          z(f(ae), { icon: "tabler:check" })
        ])) : e.data.runStatus === "failed" ? (x(), M("span", VE, [
          z(f(ae), { icon: "tabler:x" })
        ])) : J("", !0)
      ]),
      C("div", zE, [
        C("div", BE, Z(e.data.kindLabel), 1),
        Be((x(), M("div", FE, [
          ue(Z(e.data.title), 1)
        ])), [
          [f(He)]
        ]),
        e.data.sub ? Be((x(), M("div", HE, [
          ue(Z(e.data.sub), 1)
        ])), [
          [f(He)]
        ]) : J("", !0)
      ]),
      e.data.runStatus === "awaiting" ? (x(), M("span", qE, [
        d[0] || (d[0] = C("span", {
          class: "wfn-await-pulse",
          "aria-hidden": "true"
        }, null, -1)),
        C("span", null, Z(e.data.awaitingLabel || "Waiting for review"), 1)
      ])) : J("", !0),
      r.value ? (x(), M(fe, { key: 4 }, [
        n.value ? (x(), M("span", UE, [
          (x(!0), M(fe, null, Oe(e.data.outPorts, (h) => (x(), M("span", {
            key: h.id,
            class: "wfn-portslot"
          }, [
            z(f(St), {
              id: h.id,
              type: "source",
              position: f(we).Bottom,
              class: Ie(["wfn-port wfn-port--named", `wfn-port--${h.id}`]),
              style: a,
              "aria-label": `Connect from ${h.label}`,
              title: `Connect from ${h.label}`
            }, null, 8, ["id", "position", "class", "aria-label", "title"]),
            Be((x(), M("span", {
              class: "wfn-portlabel kx-cut",
              title: h.label
            }, [
              ue(Z(h.label), 1)
            ], 8, WE)), [
              [f(He)]
            ])
          ]))), 128))
        ])) : (x(), M(fe, { key: 1 }, [
          z(f(St), {
            id: "out-bottom",
            type: "source",
            position: f(we).Bottom,
            class: "wfn-port",
            "aria-label": "Connect from output",
            title: "Connect from output"
          }, null, 8, ["position"]),
          z(f(St), {
            id: "out-right",
            type: "source",
            position: f(we).Right,
            class: "wfn-port",
            "aria-label": "Connect from output",
            title: "Connect from output"
          }, null, 8, ["position"])
        ], 64)),
        e.data.failedPort ? (x(), M("span", YE, [
          z(f(St), {
            id: "failed",
            type: "source",
            position: f(we).Right,
            class: "wfn-port wfn-port--failed wfn-port--failaff",
            style: s,
            "aria-label": "Connect from Failed",
            title: "Connect from Failed"
          }, null, 8, ["position"]),
          e.data.failedWired ? (x(), M("span", GE, "Failed")) : J("", !0)
        ])) : J("", !0)
      ], 64)) : J("", !0)
    ], 14, OE));
  }
});
var hs = "http://www.w3.org/1999/xhtml";
const zu = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: hs,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function uh(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), zu.hasOwnProperty(t) ? { space: zu[t], local: e } : e;
}
function jE(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === hs && t.documentElement.namespaceURI === hs ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function XE(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function ch(e) {
  var t = uh(e);
  return (t.local ? XE : jE)(t);
}
function KE() {
}
function dh(e) {
  return e == null ? KE : function() {
    return this.querySelector(e);
  };
}
function ZE(e) {
  typeof e != "function" && (e = dh(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new ht(i, this._parents);
}
function JE(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function QE() {
  return [];
}
function ex(e) {
  return e == null ? QE : function() {
    return this.querySelectorAll(e);
  };
}
function tx(e) {
  return function() {
    return JE(e.apply(this, arguments));
  };
}
function nx(e) {
  typeof e == "function" ? e = tx(e) : e = ex(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var a = t[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (i.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new ht(i, o);
}
function ox(e) {
  return function() {
    return this.matches(e);
  };
}
function fh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var ix = Array.prototype.find;
function rx(e) {
  return function() {
    return ix.call(this.children, e);
  };
}
function ax() {
  return this.firstElementChild;
}
function sx(e) {
  return this.select(e == null ? ax : rx(typeof e == "function" ? e : fh(e)));
}
var lx = Array.prototype.filter;
function ux() {
  return Array.from(this.children);
}
function cx(e) {
  return function() {
    return lx.call(this.children, e);
  };
}
function dx(e) {
  return this.selectAll(e == null ? ux : cx(typeof e == "function" ? e : fh(e)));
}
function fx(e) {
  typeof e != "function" && (e = ox(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new ht(i, this._parents);
}
function hh(e) {
  return new Array(e.length);
}
function hx() {
  return new ht(this._enter || this._groups.map(hh), this._parents);
}
function Fi(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Fi.prototype = {
  constructor: Fi,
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
function px(e) {
  return function() {
    return e;
  };
}
function vx(e, t, n, i, o, r) {
  for (var a = 0, s, l = t.length, c = r.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = r[a], i[a] = s) : n[a] = new Fi(e, r[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function mx(e, t, n, i, o, r, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, r[s], s, r) + "", (l = c.get(p)) ? (i[s] = l, l.__data__ = r[s], c.delete(p)) : n[s] = new Fi(e, r[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function gx(e) {
  return e.__data__;
}
function yx(e, t) {
  if (!arguments.length) return Array.from(this, gx);
  var n = t ? mx : vx, i = this._parents, o = this._groups;
  typeof e != "function" && (e = px(e));
  for (var r = o.length, a = new Array(r), s = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = wx(e.call(u, u && u.__data__, c, i)), v = p.length, g = s[c] = new Array(v), m = a[c] = new Array(v), b = l[c] = new Array(h);
    n(u, d, g, m, b, p, t);
    for (var E = 0, y = 0, w, S; E < v; ++E)
      if (w = g[E]) {
        for (E >= y && (y = E + 1); !(S = m[y]) && ++y < v; ) ;
        w._next = S || null;
      }
  }
  return a = new ht(a, i), a._enter = s, a._exit = l, a;
}
function wx(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function bx() {
  return new ht(this._exit || this._groups.map(hh), this._parents);
}
function _x(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function kx(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, a = Math.min(o, r), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new ht(s, this._parents);
}
function Ex() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], a; --o >= 0; )
      (a = i[o]) && (r && a.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(a, r), r = a);
  return this;
}
function xx(e) {
  e || (e = $x);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var a = n[r], s = a.length, l = o[r] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new ht(o, this._parents).order();
}
function $x(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Sx() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Cx() {
  return Array.from(this);
}
function Nx() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var a = i[o];
      if (a) return a;
    }
  return null;
}
function Ix() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function Ax() {
  return !this.node();
}
function Tx(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, a = o.length, s; r < a; ++r)
      (s = o[r]) && e.call(s, s.__data__, r, o);
  return this;
}
function Mx(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Ox(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Rx(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Dx(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Px(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Lx(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Vx(e, t) {
  var n = uh(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Ox : Mx : typeof t == "function" ? n.local ? Lx : Px : n.local ? Dx : Rx)(n, t));
}
function ph(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function zx(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Bx(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Fx(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function Hx(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? zx : typeof t == "function" ? Fx : Bx)(e, t, n ?? "")) : qx(this.node(), e);
}
function qx(e, t) {
  return e.style.getPropertyValue(t) || ph(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Ux(e) {
  return function() {
    delete this[e];
  };
}
function Wx(e, t) {
  return function() {
    this[e] = t;
  };
}
function Yx(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Gx(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Ux : typeof t == "function" ? Yx : Wx)(e, t)) : this.node()[e];
}
function vh(e) {
  return e.trim().split(/^|\s+/);
}
function il(e) {
  return e.classList || new mh(e);
}
function mh(e) {
  this._node = e, this._names = vh(e.getAttribute("class") || "");
}
mh.prototype = {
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
function gh(e, t) {
  for (var n = il(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function yh(e, t) {
  for (var n = il(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function jx(e) {
  return function() {
    gh(this, e);
  };
}
function Xx(e) {
  return function() {
    yh(this, e);
  };
}
function Kx(e, t) {
  return function() {
    (t.apply(this, arguments) ? gh : yh)(this, e);
  };
}
function Zx(e, t) {
  var n = vh(e + "");
  if (arguments.length < 2) {
    for (var i = il(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Kx : t ? jx : Xx)(n, t));
}
function Jx() {
  this.textContent = "";
}
function Qx(e) {
  return function() {
    this.textContent = e;
  };
}
function e$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function t$(e) {
  return arguments.length ? this.each(e == null ? Jx : (typeof e == "function" ? e$ : Qx)(e)) : this.node().textContent;
}
function n$() {
  this.innerHTML = "";
}
function o$(e) {
  return function() {
    this.innerHTML = e;
  };
}
function i$(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function r$(e) {
  return arguments.length ? this.each(e == null ? n$ : (typeof e == "function" ? i$ : o$)(e)) : this.node().innerHTML;
}
function a$() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function s$() {
  return this.each(a$);
}
function l$() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function u$() {
  return this.each(l$);
}
function c$(e) {
  var t = typeof e == "function" ? e : ch(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function d$() {
  return null;
}
function f$(e, t) {
  var n = typeof e == "function" ? e : ch(e), i = t == null ? d$ : typeof t == "function" ? t : dh(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function h$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function p$() {
  return this.each(h$);
}
function v$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function m$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function g$(e) {
  return this.select(e ? m$ : v$);
}
function y$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function w$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function b$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function _$(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function k$(e, t, n) {
  return function() {
    var i = this.__on, o, r = w$(t);
    if (i) {
      for (var a = 0, s = i.length; a < s; ++a)
        if ((o = i[a]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = r, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), o = { type: e.type, name: e.name, value: t, listener: r, options: n }, i ? i.push(o) : this.__on = [o];
  };
}
function E$(e, t, n) {
  var i = b$(e + ""), o, r = i.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, c = s.length, u; l < c; ++l)
        for (o = 0, u = s[l]; o < r; ++o)
          if ((a = i[o]).type === u.type && a.name === u.name)
            return u.value;
    }
    return;
  }
  for (s = t ? k$ : _$, o = 0; o < r; ++o) this.each(s(i[o], t, n));
  return this;
}
function wh(e, t, n) {
  var i = ph(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function x$(e, t) {
  return function() {
    return wh(this, e, t);
  };
}
function $$(e, t) {
  return function() {
    return wh(this, e, t.apply(this, arguments));
  };
}
function S$(e, t) {
  return this.each((typeof t == "function" ? $$ : x$)(e, t));
}
function* C$() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, a; o < r; ++o)
      (a = i[o]) && (yield a);
}
var N$ = [null];
function ht(e, t) {
  this._groups = e, this._parents = t;
}
function I$() {
  return this;
}
ht.prototype = {
  constructor: ht,
  select: ZE,
  selectAll: nx,
  selectChild: sx,
  selectChildren: dx,
  filter: fx,
  data: yx,
  enter: hx,
  exit: bx,
  join: _x,
  merge: kx,
  selection: I$,
  order: Ex,
  sort: xx,
  call: Sx,
  nodes: Cx,
  node: Nx,
  size: Ix,
  empty: Ax,
  each: Tx,
  attr: Vx,
  style: Hx,
  property: Gx,
  classed: Zx,
  text: t$,
  html: r$,
  raise: s$,
  lower: u$,
  append: c$,
  insert: f$,
  remove: p$,
  clone: g$,
  datum: y$,
  on: E$,
  dispatch: S$,
  [Symbol.iterator]: C$
};
function Eo(e) {
  return typeof e == "string" ? new ht([[document.querySelector(e)]], [document.documentElement]) : new ht([[e]], N$);
}
function A$(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Bu(e, t) {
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
var T$ = { value: () => {
} };
function bh() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new mi(n);
}
function mi(e) {
  this._ = e;
}
function M$(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
mi.prototype = bh.prototype = {
  constructor: mi,
  on: function(e, t) {
    var n = this._, i = M$(e + "", n), o, r = -1, a = i.length;
    if (arguments.length < 2) {
      for (; ++r < a; ) if ((o = (e = i[r]).type) && (o = O$(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < a; )
      if (o = (e = i[r]).type) n[o] = Fu(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Fu(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new mi(e);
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
function O$(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Fu(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = T$, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const R$ = { passive: !1 }, xo = { capture: !0, passive: !1 };
function Wr(e) {
  e.stopImmediatePropagation();
}
function In(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function D$(e) {
  var t = e.document.documentElement, n = Eo(e).on("dragstart.drag", In, xo);
  "onselectstart" in t ? n.on("selectstart.drag", In, xo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function P$(e, t) {
  var n = e.document.documentElement, i = Eo(e).on("dragstart.drag", null);
  t && (i.on("click.drag", In, xo), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const ei = (e) => () => e;
function ps(e, {
  sourceEvent: t,
  subject: n,
  target: i,
  identifier: o,
  active: r,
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
    target: { value: i, enumerable: !0, configurable: !0 },
    identifier: { value: o, enumerable: !0, configurable: !0 },
    active: { value: r, enumerable: !0, configurable: !0 },
    x: { value: a, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
ps.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function L$(e) {
  return !e.ctrlKey && !e.button;
}
function V$() {
  return this.parentNode;
}
function z$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function B$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function F$() {
  var e = L$, t = V$, n = z$, i = B$, o = {}, r = bh("start", "drag", "end"), a = 0, s, l, c, u, d = 0;
  function h(w) {
    w.on("mousedown.drag", p).filter(i).on("touchstart.drag", m).on("touchmove.drag", b, R$).on("touchend.drag touchcancel.drag", E).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(w, S) {
    if (!(u || !e.call(this, w, S))) {
      var N = y(this, t.call(this, w, S), w, S, "mouse");
      N && (Eo(w.view).on("mousemove.drag", v, xo).on("mouseup.drag", g, xo), D$(w.view), Wr(w), c = !1, s = w.clientX, l = w.clientY, N("start", w));
    }
  }
  function v(w) {
    if (In(w), !c) {
      var S = w.clientX - s, N = w.clientY - l;
      c = S * S + N * N > d;
    }
    o.mouse("drag", w);
  }
  function g(w) {
    Eo(w.view).on("mousemove.drag mouseup.drag", null), P$(w.view, c), In(w), o.mouse("end", w);
  }
  function m(w, S) {
    if (e.call(this, w, S)) {
      var N = w.changedTouches, F = t.call(this, w, S), T = N.length, O, P;
      for (O = 0; O < T; ++O)
        (P = y(this, F, w, S, N[O].identifier, N[O])) && (Wr(w), P("start", w, N[O]));
    }
  }
  function b(w) {
    var S = w.changedTouches, N = S.length, F, T;
    for (F = 0; F < N; ++F)
      (T = o[S[F].identifier]) && (In(w), T("drag", w, S[F]));
  }
  function E(w) {
    var S = w.changedTouches, N = S.length, F, T;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), F = 0; F < N; ++F)
      (T = o[S[F].identifier]) && (Wr(w), T("end", w, S[F]));
  }
  function y(w, S, N, F, T, O) {
    var P = r.copy(), V = Bu(O || N, S), I, H, _;
    if ((_ = n.call(w, new ps("beforestart", {
      sourceEvent: N,
      target: h,
      identifier: T,
      active: a,
      x: V[0],
      y: V[1],
      dx: 0,
      dy: 0,
      dispatch: P
    }), F)) != null)
      return I = _.x - V[0] || 0, H = _.y - V[1] || 0, function $(k, A, B) {
        var q = V, U;
        switch (k) {
          case "start":
            o[T] = $, U = a++;
            break;
          case "end":
            delete o[T], --a;
          case "drag":
            V = Bu(B || A, S), U = a;
            break;
        }
        P.call(
          k,
          w,
          new ps(k, {
            sourceEvent: A,
            subject: _,
            target: h,
            identifier: T,
            active: U,
            x: V[0] + I,
            y: V[1] + H,
            dx: V[0] - q[0],
            dy: V[1] - q[1],
            dispatch: P
          }),
          F
        );
      };
  }
  return h.filter = function(w) {
    return arguments.length ? (e = typeof w == "function" ? w : ei(!!w), h) : e;
  }, h.container = function(w) {
    return arguments.length ? (t = typeof w == "function" ? w : ei(w), h) : t;
  }, h.subject = function(w) {
    return arguments.length ? (n = typeof w == "function" ? w : ei(w), h) : n;
  }, h.touchable = function(w) {
    return arguments.length ? (i = typeof w == "function" ? w : ei(!!w), h) : i;
  }, h.on = function() {
    var w = r.on.apply(r, arguments);
    return w === r ? h : w;
  }, h.clickDistance = function(w) {
    return arguments.length ? (d = (w = +w) * w, h) : Math.sqrt(d);
  }, h;
}
var vn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(vn || {});
function H$({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const a = e - t, s = n - i, l = [a > 0 ? 1 : a < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
  return a && o && (l[0] = l[0] * -1), s && r && (l[1] = l[1] * -1), l;
}
const q$ = {
  [vn.Line]: "right",
  [vn.Handle]: "bottom-right"
}, U$ = {
  [vn.Line]: "borderColor",
  [vn.Handle]: "backgroundColor"
}, W$ = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, Hu = /* @__PURE__ */ ye({
  ...W$,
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
    }, { findNode: r, emits: a, viewport: s, noDragClassName: l } = De(), c = Xf(), u = j();
    let d = o, h = i;
    const p = Ne(() => n.position ?? q$[n.variant]), v = W(() => p.value.split("-")), g = Ne(() => n.color ? { [U$[n.variant]]: n.color } : {}), m = Ne(() => n.variant === vn.Handle), b = W(() => m.value && n.autoScale ? `${Math.max(1 / s.value.zoom, 1)}` : void 0);
    return Cd((E) => {
      if (!u.value || !n.nodeId)
        return;
      const y = Eo(u.value), w = p.value.includes("right") || p.value.includes("left"), S = p.value.includes("bottom") || p.value.includes("top"), N = p.value.includes("left"), F = p.value.includes("top"), T = F$().on("start", (O) => {
        const P = r(n.nodeId), { xSnapped: V, ySnapped: I } = c(O);
        h = {
          width: P?.dimensions.width ?? 0,
          height: P?.dimensions.height ?? 0,
          x: P?.position.x ?? 0,
          y: P?.position.y ?? 0
        }, d = {
          ...h,
          pointerX: V,
          pointerY: I,
          aspectRatio: h.width / h.height
        }, t("resizeStart", { event: O, params: h });
      }).on("drag", (O) => {
        var P;
        const { xSnapped: V, ySnapped: I } = c(O), H = r(n.nodeId);
        if (H) {
          const _ = [], {
            pointerX: $,
            pointerY: k,
            width: A,
            height: B,
            x: q,
            y: U,
            aspectRatio: ne
          } = d, { x: ce, y: G, width: Q, height: K } = h, X = Math.floor(w ? V - $ : 0), oe = Math.floor(S ? I - k : 0);
          let le = Ht(A + (N ? -X : X), n.minWidth, n.maxWidth), he = Ht(B + (F ? -oe : oe), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const R = le / he;
            let D = ne;
            typeof n.keepAspectRatio == "number" && R !== n.keepAspectRatio && (D = n.keepAspectRatio);
            const Y = w && S, ee = w && !S, re = S && !w;
            le = R <= D && Y || re ? he * D : le, he = R > D && Y || ee ? le / D : he, le >= n.maxWidth ? (le = n.maxWidth, he = n.maxWidth / D) : le <= n.minWidth && (le = n.minWidth, he = n.minWidth / D), he >= n.maxHeight ? (he = n.maxHeight, le = n.maxHeight * D) : he <= n.minHeight && (he = n.minHeight, le = n.minHeight * D);
          }
          const _e = le !== Q, $e = he !== K;
          if (N || F) {
            const R = N ? q - (le - A) : q, D = F ? U - (he - B) : U, Y = R !== ce && _e, ee = D !== G && $e;
            if (Y || ee) {
              const re = {
                id: H.id,
                type: "position",
                from: H.position,
                position: {
                  x: Y ? R : ce,
                  y: ee ? D : G
                }
              };
              _.push(re), h.x = re.position.x, h.y = re.position.y;
            }
          }
          if (n.nodeId && (_e || $e)) {
            const R = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: le,
                height: he
              }
            };
            _.push(R), h.width = le, h.height = he;
          }
          if (_.length === 0)
            return;
          const me = H$({
            width: h.width,
            prevWidth: Q,
            height: h.height,
            prevHeight: K,
            invertX: N,
            invertY: F
          }), ge = { ...h, direction: me };
          if (((P = n.shouldResize) == null ? void 0 : P.call(n, O, ge)) === !1)
            return;
          t("resize", { event: O, params: ge }), a.nodesChange(_);
        }
      }).on("end", (O) => {
        if (n.nodeId) {
          const P = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: O, params: h }), a.nodesChange([P]);
        }
      });
      y.call(T), E(() => {
        y.on(".drag", null);
      });
    }), (E, y) => (x(), M("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: Ie(["vue-flow__resize-control", [...v.value, E.variant, f(l)]]),
      style: Ue({
        ...g.value,
        scale: b.value
      })
    }, [
      ze(E.$slots, "default")
    ], 6));
  }
}), Y$ = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, _h = /* @__PURE__ */ ye({
  ...Y$,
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
    const n = e, { findNode: i, emits: o } = De(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], a = ["top", "right", "bottom", "left"], s = Ut(tl, null), l = Ne(() => typeof n.nodeId == "string" ? n.nodeId : s), c = W(() => i(l.value));
    return ke(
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
        const g = c.value;
        if (g && v) {
          const m = {
            id: g.id,
            type: "dimensions",
            updateStyle: !0,
            dimensions: {
              width: g.dimensions.width,
              height: g.dimensions.height
            }
          };
          u && g.dimensions.width < u && (m.dimensions.width = u), d && g.dimensions.height < d && (m.dimensions.height = d), h && g.dimensions.width > h && (m.dimensions.width = h), p && g.dimensions.height > p && (m.dimensions.height = p), (m.dimensions.width !== g.dimensions.width || m.dimensions.height !== g.dimensions.height) && o.nodesChange([m]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? (x(), M(fe, { key: 0 }, [
      (x(), M(fe, null, Oe(a, (h) => z(Hu, {
        key: h,
        class: Ie(u.lineClassName),
        style: Ue(u.lineStyle),
        "node-id": l.value,
        position: h,
        variant: f(vn).Line,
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
      (x(), M(fe, null, Oe(r, (h) => z(Hu, {
        key: h,
        class: Ie(u.handleClassName),
        style: Ue(u.handleStyle),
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
    ], 64)) : J("", !0);
  }
}), rl = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function G$(e) {
  return rl.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function al(e) {
  return `wf-note--${rl.find((n) => n.key === e)?.key || "amber"}`;
}
const kh = 200, Eh = 120, xh = "wfPersistNoteSize";
function $h(e, t) {
  const n = W(() => G$(t().color)), i = Ut(xh, null);
  function o(r) {
    const a = r.params;
    i?.(e, a.x, a.y, a.width, a.height);
  }
  return { hue: n, onResizeEnd: o };
}
const j$ = ["source"], X$ = {
  key: 1,
  class: "wf-note-empty"
}, Sh = /* @__PURE__ */ ye({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = $h(t.id, () => t.data);
    return Ye(() => {
      er("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => (x(), M(fe, null, [
      z(f(_h), {
        "min-width": f(kh),
        "min-height": f(Eh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      C("div", {
        class: Ie(["wf-note", [e.selected && "wf-note--selected", f(al)(e.data.color)]])
      }, [
        t.data.text ? (x(), M("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, j$)) : (x(), M("div", X$, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), K$ = { class: "wf-frame-title kx-cut" }, Ch = /* @__PURE__ */ ye({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = $h(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, a) => (x(), M(fe, null, [
      z(f(_h), {
        "min-width": f(kh),
        "min-height": f(Eh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      C("div", {
        class: Ie(["wf-frame", [e.selected && "wf-frame--selected", f(al)(e.data.color)]])
      }, [
        Be((x(), M("div", K$, [
          ue(Z(o.value || "Frame"), 1)
        ])), [
          [f(He)]
        ])
      ], 2)
    ], 64));
  }
}), Z$ = { class: "wf-container-head" }, J$ = { class: "wf-container-kind" }, Q$ = {
  key: 0,
  class: "wf-container-label kx-cut"
}, Nh = /* @__PURE__ */ ye({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => (x(), M("div", {
      class: Ie(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      C("div", Z$, [
        z(f(ae), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        C("span", J$, Z(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? Be((x(), M("span", Q$, [
          ue(Z(e.data.label), 1)
        ])), [
          [f(He)]
        ]) : J("", !0)
      ])
    ], 2));
  }
});
function eS(e, t, n, i, o, r, a = 1) {
  const s = n - e, l = i - t, c = Math.max(Math.hypot(s, l), 1);
  let u = -l / c, d = s / c;
  d > 0 && (u = -u, d = -d);
  const h = 48 / Math.max(a, 0.1);
  return {
    x: e + s * 0.35 + u * h,
    y: t + l * 0.35 + d * h
  };
}
const tS = ["title"], Ih = /* @__PURE__ */ ye({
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
    const t = e, { getViewport: n } = De(), i = W(() => nl({
      sourceX: t.sourceX,
      sourceY: t.sourceY,
      sourcePosition: t.sourcePosition || we.Bottom,
      targetX: t.targetX,
      targetY: t.targetY,
      targetPosition: t.targetPosition || we.Top,
      curvature: t.curvature
    })), o = W(() => t.data?.unmappedRequired?.length || 0), r = W(() => t.data?.contractUnavailable === !0), a = W(() => eS(
      t.sourceX,
      t.sourceY,
      t.targetX,
      t.targetY,
      i.value[1],
      i.value[2],
      n().zoom
    ));
    return (s, l) => (x(), M(fe, null, [
      z(f(Oo), {
        id: e.id,
        path: i.value[0],
        label: e.label,
        "label-x": i.value[1],
        "label-y": i.value[2],
        "label-style": e.labelStyle,
        "label-show-bg": e.labelShowBg,
        "label-bg-style": e.labelBgStyle,
        "label-bg-padding": e.labelBgPadding,
        "label-bg-border-radius": e.labelBgBorderRadius,
        "marker-start": e.markerStart,
        "marker-end": e.markerEnd,
        "interaction-width": e.interactionWidth
      }, null, 8, ["id", "path", "label", "label-x", "label-y", "label-style", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "marker-start", "marker-end", "interaction-width"]),
      o.value || r.value ? (x(), se(f(kE), { key: 0 }, {
        default: ie(() => [
          C("span", {
            class: Ie(["wf-edge-completeness-badge", r.value && "is-contract-unavailable"]),
            title: r.value ? "This step’s input fields are unavailable" : `${o.value} required field${o.value === 1 ? "" : "s"} need mapping`,
            style: Ue({ transform: `translate(-50%, -50%) translate(${a.value.x}px, ${a.value.y}px)` })
          }, Z(r.value ? "!" : o.value), 15, tS)
        ]),
        _: 1
      })) : J("", !0)
    ], 64));
  }
});
function ft(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function Fn(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return ft(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return ft(e);
}
function sl(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : ft(e.properties) ? "object" : "any";
}
function Ah(e, t, n, i, o) {
  const r = ft(e.properties);
  if (!r) return [];
  const a = [];
  for (const [s, l] of Object.entries(r)) {
    const c = ft(l) || {}, u = n ? `${n}.${s}` : s, d = sl(c), h = d === "object" && ft(c.properties) && i + 1 < o ? Ah(c, t, u, i + 1, o) : [];
    a.push({
      name: s,
      path: u,
      expr: `${t}.${u}`,
      type: d,
      description: typeof c.description == "string" ? c.description : void 0,
      depth: i,
      children: h,
      expandable: h.length > 0
    });
  }
  return a;
}
function Th(e, t = "output", n = 4) {
  const i = Fn(e);
  return i ? Ah(i, t, "", 0, n) : [];
}
function nS(e, t = "output") {
  const n = Fn(e);
  if (!n || ft(n.properties)) return null;
  const i = sl(n);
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
function Do(e) {
  const t = Fn(e);
  if (!t) return [];
  const n = ft(t.properties);
  if (!n) return [];
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = [];
  for (const [r, a] of Object.entries(n)) {
    const s = ft(a) || {};
    o.push({
      key: r,
      title: typeof s.title == "string" && s.title ? s.title : r,
      type: typeof s.type == "string" ? s.type : void 0,
      required: i.has(r),
      description: typeof s.description == "string" ? s.description : void 0
    });
  }
  return o;
}
function oS(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function Mh(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : oS(e.value, e.type);
}
function vs(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = Mh(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function iS(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function ll(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || Mh(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function rS(e, t) {
  const n = ll(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function Oh(e, t, n = "output") {
  const i = Fn(e), o = i ? ft(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const a of Do(t)) {
    const s = ft(o[a.key]);
    if (!s) continue;
    const l = sl(s), c = a.type || "any";
    ul(l, c) && r.push({ key: a.key, mode: "expr", value: `${n}.${a.key}`, type: a.type });
  }
  return r;
}
function ul(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function aS(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : ul(e, t) ? "ok" : "mismatch";
}
function cl(e) {
  const t = (i) => {
    const o = i.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = ft(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function sS(e, t, n) {
  if (!e || !t) return e;
  const i = (s) => /[A-Za-z0-9_$]/.test(s);
  let o = "", r = "", a = 0;
  for (; a < e.length; ) {
    const s = e[a];
    if (r) {
      o += s, s === r && e[a - 1] !== "\\" && (r = ""), a++;
      continue;
    }
    if (s === '"' || s === "'" || s === "`") {
      r = s, o += s, a++;
      continue;
    }
    if (e.startsWith(t, a) && (a === 0 || !i(e[a - 1])) && (a + t.length >= e.length || !i(e[a + t.length]))) {
      o += n, a += t.length;
      continue;
    }
    o += s, a++;
  }
  return o;
}
function lS(e, t) {
  const n = [];
  let i = 0, o = "", r = 0;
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
      i++;
      continue;
    }
    if (s === ")" || s === "]" || s === "}") {
      if (i--, i < 0) return null;
      continue;
    }
    s === t && i === 0 && (n.push(e.slice(r, a)), r = a + 1);
  }
  return i !== 0 || o ? null : (n.push(e.slice(r)), n);
}
function uS(e) {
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
function Rh(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const i = lS(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const a = r.trim();
    if (!a) continue;
    const s = uS(a);
    if (s < 0) return null;
    let l = a.slice(0, s).trim();
    const c = a.slice(s + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function ms(e, t) {
  const n = Do(e), i = iS(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = Rh(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const a = new Set(n.map((c) => c.key));
    if (r.some((c) => !a.has(c.key))) return { rows: i, raw: o };
    const s = new Map(r.map((c) => [c.key, c.rhs]));
    return { rows: i.map((c) => s.has(c.key) ? { key: c.key, mode: "expr", value: s.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: r.map((a) => ({ key: a.key, mode: "expr", value: a.rhs })), raw: "" };
}
const qu = 500, cS = new Set(Object.values(Gd));
function Dh(e) {
  const t = cl(e);
  return t ? sS(t, "input", "output") : "";
}
function Ph() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function dt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ze(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const dS = /* @__PURE__ */ new Set([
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
function fS(e) {
  return typeof e == "string" && dS.has(e) ? e : null;
}
function Lh(e) {
  const t = dt(e), n = Ph();
  for (const a of Array.isArray(t.nodes) ? t.nodes : []) {
    const s = Vh(dt(a));
    s && (n.nodes[s.id] = s);
  }
  for (const a of Array.isArray(t.edges) ? t.edges : []) {
    const s = zh(dt(a));
    s && (n.edges[s.id] = s);
  }
  for (const a of Array.isArray(t.notes) ? t.notes : []) {
    const s = Bh(dt(a));
    s && (n.notes[s.id] = s);
  }
  const i = dt(t.layout), o = dt(i.positions ?? t.layout);
  for (const [a, s] of Object.entries(o)) {
    const l = dt(s);
    "x" in l && "y" in l && (n.positions[a] = Fh(l));
  }
  const r = dt(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: Ze(r.x), y: Ze(r.y), zoom: Ze(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = dt(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((a) => typeof a == "string") : [], n.headSeq = Ze(t.head_seq), n.definitionEditSeq = Ze(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function Vh(e) {
  const t = String(e.id || ""), n = fS(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = dt(e.config));
  for (const o of Hs)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function zh(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = Dh(e.transform)), o;
}
function Bh(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = Ze(e.width)), e.height != null && (n.height = Ze(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function Fh(e) {
  const t = { x: Ze(e.x), y: Ze(e.y) };
  return e.width != null && (t.width = Ze(e.width)), e.height != null && (t.height = Ze(e.height)), t;
}
function gs(e, t) {
  const n = dt(t.body);
  switch (t.type) {
    case Te.NODE_ADDED: {
      const i = Vh(n);
      return i ? (e.nodes = { ...e.nodes, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Te.NODE_UPDATED: {
      const i = String(n.id || ""), o = e.nodes[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const a of ["kind", "title", "ref", "ref_label", "config", "input_schema", "output_schema", "config_schema", "icon", "pinned", "deletable", "boundary", "child_interface", "ports"])
        a in n && (r[a] = n[a]);
      for (const a of Hs)
        a in n && (r[a] = n[a] === !1 ? void 0 : n[a]);
      return e.nodes = { ...e.nodes, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Te.NODE_REMOVED: {
      const i = String(n.id || "");
      if (!e.nodes[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.nodes };
      delete o[i], e.nodes = o;
      const r = { ...e.positions };
      return delete r[i], e.positions = r, e.edges = Object.fromEntries(
        Object.entries(e.edges).filter(([, a]) => a.source_id !== i && a.target_id !== i)
      ), { changed: !0, unknown: !1 };
    }
    case Te.EDGE_ADDED: {
      const i = zh(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Te.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const a of ["source_id", "target_id", "source_port", "target_port"])
        a in n && (r[a] = n[a]);
      return "transform" in n && (r.transform = Dh(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Te.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Te.NOTE_ADDED: {
      const i = Bh(n);
      return i ? (e.notes = { ...e.notes, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Te.NOTE_UPDATED: {
      const i = String(n.id || ""), o = e.notes[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      return "body" in n ? r.text = String(n.body ?? "") : "text" in n && (r.text = String(n.text ?? "")), (n.kind === "frame" || n.kind === "note") && (r.kind = n.kind), "width" in n && (r.width = Ze(n.width)), "height" in n && (r.height = Ze(n.height)), "color" in n && (r.color = String(n.color ?? "")), e.notes = { ...e.notes, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Te.NOTE_REMOVED: {
      const i = String(n.id || "");
      if (!e.notes[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.notes };
      return delete o[i], e.notes = o, { changed: !0, unknown: !1 };
    }
    case Te.LAYOUT_POSITION_SET: {
      const i = String(n.node_id || "");
      if (!i) return { changed: !1, unknown: !1 };
      const o = e.positions[i], r = Fh(n);
      return o && (r.width == null && o.width != null && (r.width = o.width), r.height == null && o.height != null && (r.height = o.height)), e.positions = { ...e.positions, [i]: r }, { changed: !0, unknown: !1 };
    }
    case Te.LAYOUT_POSITION_CLEARED: {
      const i = String(n.node_id || "");
      if (!e.positions[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.positions };
      return delete o[i], e.positions = o, { changed: !0, unknown: !1 };
    }
    case Te.LAYOUT_VIEWPORT_SET:
      return e.viewport = { x: Ze(n.x), y: Ze(n.y), zoom: Ze(n.zoom, 1) }, { changed: !0, unknown: !1 };
    case Te.LAYOUT_DIRECTION_SET:
      return e.direction = n.direction === "LR" ? "LR" : "TB", { changed: !0, unknown: !1 };
    case Te.PARAM_SET: {
      const i = String(n.key || "");
      return i ? (e.params = { ...e.params, [i]: n.value }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Te.LABELS_SET:
      return e.labels = Array.isArray(n.labels) ? n.labels.filter((i) => typeof i == "string") : [], { changed: !0, unknown: !1 };
    case Te.VERSION_PUBLISHED:
    case Te.VERSION_RESTORED:
      return { changed: !1, unknown: !1 };
    default:
      return { changed: !1, unknown: !0 };
  }
}
function Hi(e, t) {
  for (const n of t) gs(e, { type: Gd[n.type], body: n.body });
}
class hS {
  doc = Ph();
  lastAppliedSeq = 0;
  echoes = [];
  confirmed = null;
  pending = /* @__PURE__ */ new Map();
  nextEdit = 0;
  historySeq = 0;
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
      for (const t of this.pending.values()) Hi(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a freshly fetched /state snapshot. Everything at or below head_seq is,
  // by definition, already reflected.
  reset(t) {
    this.doc = Lh(t), this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.historySeq = this.doc.headSeq, this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, i, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(i), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= qu));
  }
  matchEcho(t, n, i, o) {
    const r = this.echoes.findIndex(
      (a) => a.nodeId === t && a.x === Math.round(n) && a.y === Math.round(i) && o - a.ts <= qu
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
    let a = !1, s = !1;
    for (const l of o) {
      if (l.seq <= this.lastAppliedSeq) continue;
      if (l.type === Te.LAYOUT_POSITION_SET) {
        const u = dt(l.body), d = String(u.node_id || "");
        if (d && this.matchEcho(d, Ze(u.x), Ze(u.y), i)) {
          this.confirmed && gs(this.doc, l), this.lastAppliedSeq = l.seq, l.seq > this.doc.headSeq && (this.doc.headSeq = l.seq), l.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = l.seq);
          continue;
        }
      }
      const c = gs(this.doc, l);
      this.lastAppliedSeq = l.seq, l.seq > this.doc.headSeq && (this.doc.headSeq = l.seq), cS.has(l.type) && l.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = l.seq), c.unknown || l.type === Te.VERSION_PUBLISHED || l.type === Te.VERSION_RESTORED ? a = !0 : c.changed && (r.push(l), s = !0);
    }
    return this.projectPending(), { applied: r, needsRefetch: a, changed: s };
  }
  // Fold an apply/undo/redo response: patch the doc from its events, then take the
  // authoritative undo/redo/head cursors from the envelope.
  applyResponse(t, n = Date.now(), i) {
    i !== void 0 && this.pending.delete(i);
    const o = this.ingest(t.events || [], { now: n });
    return this.confirmed && (this.doc = this.confirmed), Number.isFinite(t.head_seq) && (this.doc.headSeq = Math.max(this.doc.headSeq, t.head_seq), this.doc.definitionEditSeq = Math.max(this.doc.definitionEditSeq, t.head_seq), this.lastAppliedSeq = Math.max(this.lastAppliedSeq, t.head_seq)), t.head_seq >= this.historySeq && (this.historySeq = t.head_seq, this.doc.canUndo = t.can_undo === !0, this.doc.canRedo = t.can_redo === !0), this.projectPending(), o;
  }
}
function $o(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((r, a) => $o(r, t[a]));
  const n = e, i = t, o = Object.keys(n);
  return o.length === Object.keys(i).length && o.every((r) => Object.hasOwn(i, r) && $o(n[r], i[r]));
}
function Uu(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function pS({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
  const r = [];
  let a = null, s = null, l = !1;
  const c = () => o?.([...a ? [a.commands] : [], ...r.map((g) => g.commands)]);
  async function u() {
    for (; r.length; ) {
      const g = r.shift();
      a = g;
      try {
        c(), e.applyResponse(await t(g.commands), Date.now(), g.stage), g.resolve(), a = null, c(), n();
      } catch (m) {
        l = !0, r.unshift(g), a = null, await i(m);
        for (const b of r) b.resolve();
        return !1;
      }
    }
    return !0;
  }
  function d() {
    return !s && !l && (s = Promise.resolve().then(u).finally(() => {
      s = null, r.length && !l && d();
    })), s ?? Promise.resolve(!l);
  }
  const v = Object.assign((g, m = !1) => {
    if (!g.length) return Promise.resolve();
    const b = Uu(g);
    let E;
    if (b) {
      for (let y = r.length - 1; y >= 0; y--) {
        const w = Uu(r[y].commands);
        if (!w) break;
        if (w === b) {
          E = r[y];
          break;
        }
      }
      if (!E && !r.length && a && $o(a.commands, g)) return a.done;
    }
    if (E) {
      const y = [{ ...g[0], body: { ...E.commands[0].body, ...g[0].body } }];
      if ($o(E.commands, y)) return E.done;
      e.rejectCommands(E.stage), E.commands = y, E.stage = e.stageCommands(y);
    } else {
      let y;
      const w = new Promise((S) => {
        y = S;
      });
      E = { commands: g, stage: e.stageCommands(g), done: w, resolve: y }, r.push(E);
    }
    try {
      c();
    } catch (y) {
      return l = !0, i(y).then(() => {
        for (const w of r) w.resolve();
      }), E.done;
    }
    return n(m), l ? E.resolve() : d(), E.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (a || r.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(v, "pending", { get: () => !!a || r.length > 0 }), v;
}
function Wu(e) {
  const t = [];
  for (const n of e) {
    const i = n.length === 1 ? n[0] : null;
    let o = !1;
    if (i?.type === Re.NODE_UPDATE)
      for (let r = t.length - 1; r >= 0; r--) {
        const a = t[r].length === 1 ? t[r][0] : null;
        if (a?.type !== Re.NODE_UPDATE) break;
        if (a.body.id === i.body.id) {
          t[r] = [{ ...i, body: { ...a.body, ...i.body } }], o = !0;
          break;
        }
      }
    o || t.push(n);
  }
  return t;
}
const vS = new Set(Object.values(Re));
function mS(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && vS.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class gS {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(Wu(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(mS)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return Wu(n).flatMap((o) => {
      const r = o.filter((s) => {
        const l = String(s.body.id || "");
        return s.type === Re.NODE_ADD ? !i.nodes[l] : s.type === Re.EDGE_ADD ? !i.edges[l] : s.type === Re.NOTE_ADD ? !i.notes[l] : !0;
      }), a = JSON.parse(JSON.stringify(i));
      return Hi(i, r), $o(a, i) ? [] : [r];
    });
  }
}
const qi = /* @__PURE__ */ new Map();
async function yS(e) {
  const t = qi.get(e);
  t && await t.flush();
}
function wS(e, t) {
  qi.set(e, t);
}
function bS(e, t) {
  const n = () => {
    e.flush();
  }, i = () => {
    document.visibilityState === "hidden" && n();
  };
  Ye(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", i);
  }), tt(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", i), e.flush().then(() => {
      qi.get(t()) === e && qi.delete(t());
    });
  });
}
function Hh(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function _S(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function dl(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function et(e, t) {
  const n = (e || "").trim();
  if (n && !Hh(n)) return n;
  const i = n || (t || "").trim();
  return i ? dl(_S(i)) || i : "";
}
function Yu(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function fl(e, t) {
  const n = zl(e), i = zl(t);
  if (!Yu(n) || !Yu(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !ig(o, r))
    return { status: "error", message: `Type mismatch: upstream emits ${o}, this step expects ${r}.` };
  if (o === "any" || r === "any") return { status: "ok" };
  if (r === "object" || !!i.properties && !r) {
    const s = n.properties || {};
    for (const l of i.required || [])
      if (!(l in s))
        return { status: "error", message: `Missing field “${l}”: upstream output has no “${l}”.` };
  }
  return { status: "ok" };
}
function kS(e, t) {
  return fl(e, t).status === "error" ? "needs-mapping" : "ok";
}
const qh = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Gu(e) {
  return !!e && qh.has(e);
}
function xn(e) {
  const t = e || void 0;
  return t && !qh.has(t) ? t : void 0;
}
function Uh(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = xn(e.sourceHandle), i = xn(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && xn(o.source_port) === n && xn(o.target_port) === i);
}
function ES(e, t, n) {
  const i = Do(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = cl(e.transform), a = ms(t, r), s = r.trim() ? [] : Oh(n, t), l = new Map(s.map((u) => [u.key, u])), c = a.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: a.raw ? [] : ll(i, c)
  };
}
function xS(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Yr, ju;
function hl() {
  if (ju) return Yr;
  ju = 1;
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
      Object.entries(this._nodes).forEach(function([g, m]) {
        u(g) && d.setNode(g, m);
      }), Object.values(this._edgeObjs).forEach(function(g) {
        d.hasNode(g.v) && d.hasNode(g.w) && d.setEdge(g, h.edge(g));
      });
      var p = {};
      function v(g) {
        var m = h.parent(g);
        return m === void 0 || d.hasNode(m) ? (p[g] = m, m) : m in p ? p[m] : v(m);
      }
      return this._isCompound && d.nodes().forEach((g) => d.setParent(g, v(g))), d;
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
      return u.reduce(function(v, g) {
        return p.length > 1 ? h.setEdge(v, g, d) : h.setEdge(v, g), g;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, h, p, v = !1, g = arguments[0];
      typeof g == "object" && g !== null && "v" in g ? (u = g.v, d = g.w, h = g.name, arguments.length === 2 && (p = arguments[1], v = !0)) : (u = g, d = arguments[1], h = arguments[3], arguments.length > 2 && (p = arguments[2], v = !0)), u = "" + u, d = "" + d, h !== void 0 && (h = "" + h);
      var m = a(this._isDirected, u, d, h);
      if (Object.hasOwn(this._edgeLabels, m))
        return v && (this._edgeLabels[m] = p), this;
      if (h !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[m] = v ? p : this._defaultEdgeLabelFn(u, d, h);
      var b = s(this._isDirected, u, d, h);
      return u = b.v, d = b.w, Object.freeze(b), this._edgeObjs[m] = b, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][m] = b, this._out[u][m] = b, this._edgeCount++, this;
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
      return v && (u = v.v, d = v.w, delete this._edgeLabels[p], delete this._edgeObjs[p], r(this._preds[d], u), r(this._sucs[u], d), delete this._in[d][p], delete this._out[u][p], this._edgeCount--), this;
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
  function r(c, u) {
    --c[u] || delete c[u];
  }
  function a(c, u, d, h) {
    var p = "" + u, v = "" + d;
    if (!c && p > v) {
      var g = p;
      p = v, v = g;
    }
    return p + n + v + n + (h === void 0 ? e : h);
  }
  function s(c, u, d, h) {
    var p = "" + u, v = "" + d;
    if (!c && p > v) {
      var g = p;
      p = v, v = g;
    }
    var m = { v: p, w: v };
    return h && (m.name = h), m;
  }
  function l(c, u) {
    return a(c, u.v, u.w, u.name);
  }
  return Yr = i, Yr;
}
var Gr, Xu;
function $S() {
  return Xu || (Xu = 1, Gr = "2.2.4"), Gr;
}
var jr, Ku;
function SS() {
  return Ku || (Ku = 1, jr = {
    Graph: hl(),
    version: $S()
  }), jr;
}
var Xr, Zu;
function CS() {
  if (Zu) return Xr;
  Zu = 1;
  var e = hl();
  Xr = {
    write: t,
    read: o
  };
  function t(r) {
    var a = {
      options: {
        directed: r.isDirected(),
        multigraph: r.isMultigraph(),
        compound: r.isCompound()
      },
      nodes: n(r),
      edges: i(r)
    };
    return r.graph() !== void 0 && (a.value = structuredClone(r.graph())), a;
  }
  function n(r) {
    return r.nodes().map(function(a) {
      var s = r.node(a), l = r.parent(a), c = { v: a };
      return s !== void 0 && (c.value = s), l !== void 0 && (c.parent = l), c;
    });
  }
  function i(r) {
    return r.edges().map(function(a) {
      var s = r.edge(a), l = { v: a.v, w: a.w };
      return a.name !== void 0 && (l.name = a.name), s !== void 0 && (l.value = s), l;
    });
  }
  function o(r) {
    var a = new e(r.options).setGraph(r.value);
    return r.nodes.forEach(function(s) {
      a.setNode(s.v, s.value), s.parent && a.setParent(s.v, s.parent);
    }), r.edges.forEach(function(s) {
      a.setEdge({ v: s.v, w: s.w, name: s.name }, s.value);
    }), a;
  }
  return Xr;
}
var Kr, Ju;
function NS() {
  if (Ju) return Kr;
  Ju = 1, Kr = e;
  function e(t) {
    var n = {}, i = [], o;
    function r(a) {
      Object.hasOwn(n, a) || (n[a] = !0, o.push(a), t.successors(a).forEach(r), t.predecessors(a).forEach(r));
    }
    return t.nodes().forEach(function(a) {
      o = [], r(a), o.length && i.push(o);
    }), i;
  }
  return Kr;
}
var Zr, Qu;
function Wh() {
  if (Qu) return Zr;
  Qu = 1;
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
        var r = this._arr, a = r.length;
        return o[n] = a, r.push({ key: n, priority: i }), this._decrease(a), !0;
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
      var i = this._arr, o = 2 * n, r = o + 1, a = n;
      o < i.length && (a = i[o].priority < i[a].priority ? o : a, r < i.length && (a = i[r].priority < i[a].priority ? r : a), a !== n && (this._swap(n, a), this._heapify(a)));
    }
    _decrease(n) {
      for (var i = this._arr, o = i[n].priority, r; n !== 0 && (r = n >> 1, !(i[r].priority < o)); )
        this._swap(n, r), n = r;
    }
    _swap(n, i) {
      var o = this._arr, r = this._keyIndices, a = o[n], s = o[i];
      o[n] = s, o[i] = a, r[s.key] = n, r[a.key] = i;
    }
  }
  return Zr = e, Zr;
}
var Jr, ec;
function Yh() {
  if (ec) return Jr;
  ec = 1;
  var e = Wh();
  Jr = n;
  var t = () => 1;
  function n(o, r, a, s) {
    return i(
      o,
      String(r),
      a || t,
      s || function(l) {
        return o.outEdges(l);
      }
    );
  }
  function i(o, r, a, s) {
    var l = {}, c = new e(), u, d, h = function(p) {
      var v = p.v !== u ? p.v : p.w, g = l[v], m = a(p), b = d.distance + m;
      if (m < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + p + " Weight: " + m);
      b < g.distance && (g.distance = b, g.predecessor = u, c.decrease(v, b));
    };
    for (o.nodes().forEach(function(p) {
      var v = p === r ? 0 : Number.POSITIVE_INFINITY;
      l[p] = { distance: v }, c.add(p, v);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      s(u).forEach(h);
    return l;
  }
  return Jr;
}
var Qr, tc;
function IS() {
  if (tc) return Qr;
  tc = 1;
  var e = Yh();
  Qr = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, a) {
      return r[a] = e(n, a, i, o), r;
    }, {});
  }
  return Qr;
}
var ea, nc;
function Gh() {
  if (nc) return ea;
  nc = 1, ea = e;
  function e(t) {
    var n = 0, i = [], o = {}, r = [];
    function a(s) {
      var l = o[s] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (i.push(s), t.successors(s).forEach(function(d) {
        Object.hasOwn(o, d) ? o[d].onStack && (l.lowlink = Math.min(l.lowlink, o[d].index)) : (a(d), l.lowlink = Math.min(l.lowlink, o[d].lowlink));
      }), l.lowlink === l.index) {
        var c = [], u;
        do
          u = i.pop(), o[u].onStack = !1, c.push(u);
        while (s !== u);
        r.push(c);
      }
    }
    return t.nodes().forEach(function(s) {
      Object.hasOwn(o, s) || a(s);
    }), r;
  }
  return ea;
}
var ta, oc;
function AS() {
  if (oc) return ta;
  oc = 1;
  var e = Gh();
  ta = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return ta;
}
var na, ic;
function TS() {
  if (ic) return na;
  ic = 1, na = t;
  var e = () => 1;
  function t(i, o, r) {
    return n(
      i,
      o || e,
      r || function(a) {
        return i.outEdges(a);
      }
    );
  }
  function n(i, o, r) {
    var a = {}, s = i.nodes();
    return s.forEach(function(l) {
      a[l] = {}, a[l][l] = { distance: 0 }, s.forEach(function(c) {
        l !== c && (a[l][c] = { distance: Number.POSITIVE_INFINITY });
      }), r(l).forEach(function(c) {
        var u = c.v === l ? c.w : c.v, d = o(c);
        a[l][u] = { distance: d, predecessor: l };
      });
    }), s.forEach(function(l) {
      var c = a[l];
      s.forEach(function(u) {
        var d = a[u];
        s.forEach(function(h) {
          var p = d[l], v = c[h], g = d[h], m = p.distance + v.distance;
          m < g.distance && (g.distance = m, g.predecessor = v.predecessor);
        });
      });
    }), a;
  }
  return na;
}
var oa, rc;
function jh() {
  if (rc) return oa;
  rc = 1;
  function e(n) {
    var i = {}, o = {}, r = [];
    function a(s) {
      if (Object.hasOwn(o, s))
        throw new t();
      Object.hasOwn(i, s) || (o[s] = !0, i[s] = !0, n.predecessors(s).forEach(a), delete o[s], r.push(s));
    }
    if (n.sinks().forEach(a), Object.keys(i).length !== n.nodeCount())
      throw new t();
    return r;
  }
  class t extends Error {
    constructor() {
      super(...arguments);
    }
  }
  return oa = e, e.CycleException = t, oa;
}
var ia, ac;
function MS() {
  if (ac) return ia;
  ac = 1;
  var e = jh();
  ia = t;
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
  return ia;
}
var ra, sc;
function Xh() {
  if (sc) return ra;
  sc = 1, ra = e;
  function e(o, r, a) {
    Array.isArray(r) || (r = [r]);
    var s = o.isDirected() ? (d) => o.successors(d) : (d) => o.neighbors(d), l = a === "post" ? t : n, c = [], u = {};
    return r.forEach((d) => {
      if (!o.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      l(d, s, u, c);
    }), c;
  }
  function t(o, r, a, s) {
    for (var l = [[o, !1]]; l.length > 0; ) {
      var c = l.pop();
      c[1] ? s.push(c[0]) : Object.hasOwn(a, c[0]) || (a[c[0]] = !0, l.push([c[0], !0]), i(r(c[0]), (u) => l.push([u, !1])));
    }
  }
  function n(o, r, a, s) {
    for (var l = [o]; l.length > 0; ) {
      var c = l.pop();
      Object.hasOwn(a, c) || (a[c] = !0, s.push(c), i(r(c), (u) => l.push(u)));
    }
  }
  function i(o, r) {
    for (var a = o.length; a--; )
      r(o[a], a, o);
    return o;
  }
  return ra;
}
var aa, lc;
function OS() {
  if (lc) return aa;
  lc = 1;
  var e = Xh();
  aa = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return aa;
}
var sa, uc;
function RS() {
  if (uc) return sa;
  uc = 1;
  var e = Xh();
  sa = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return sa;
}
var la, cc;
function DS() {
  if (cc) return la;
  cc = 1;
  var e = hl(), t = Wh();
  la = n;
  function n(i, o) {
    var r = new e(), a = {}, s = new t(), l;
    function c(d) {
      var h = d.v === l ? d.w : d.v, p = s.priority(h);
      if (p !== void 0) {
        var v = o(d);
        v < p && (a[h] = l, s.decrease(h, v));
      }
    }
    if (i.nodeCount() === 0)
      return r;
    i.nodes().forEach(function(d) {
      s.add(d, Number.POSITIVE_INFINITY), r.setNode(d);
    }), s.decrease(i.nodes()[0], 0);
    for (var u = !1; s.size() > 0; ) {
      if (l = s.removeMin(), Object.hasOwn(a, l))
        r.setEdge(l, a[l]);
      else {
        if (u)
          throw new Error("Input graph is not connected: " + i);
        u = !0;
      }
      i.nodeEdges(l).forEach(c);
    }
    return r;
  }
  return la;
}
var ua, dc;
function PS() {
  return dc || (dc = 1, ua = {
    components: NS(),
    dijkstra: Yh(),
    dijkstraAll: IS(),
    findCycles: AS(),
    floydWarshall: TS(),
    isAcyclic: MS(),
    postorder: OS(),
    preorder: RS(),
    prim: DS(),
    tarjan: Gh(),
    topsort: jh()
  }), ua;
}
var ca, fc;
function _t() {
  if (fc) return ca;
  fc = 1;
  var e = SS();
  return ca = {
    Graph: e.Graph,
    json: CS(),
    alg: PS(),
    version: e.version
  }, ca;
}
var da, hc;
function LS() {
  if (hc) return da;
  hc = 1;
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
      let o = [], r = this._sentinel, a = r._prev;
      for (; a !== r; )
        o.push(JSON.stringify(a, n)), a = a._prev;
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
  return da = e, da;
}
var fa, pc;
function VS() {
  if (pc) return fa;
  pc = 1;
  let e = _t().Graph, t = LS();
  fa = i;
  let n = () => 1;
  function i(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = a(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((p) => c.outEdges(p.v, p.w));
  }
  function o(c, u, d) {
    let h = [], p = u[u.length - 1], v = u[0], g;
    for (; c.nodeCount(); ) {
      for (; g = v.dequeue(); )
        r(c, u, d, g);
      for (; g = p.dequeue(); )
        r(c, u, d, g);
      if (c.nodeCount()) {
        for (let m = u.length - 2; m > 0; --m)
          if (g = u[m].dequeue(), g) {
            h = h.concat(r(c, u, d, g, !0));
            break;
          }
      }
    }
    return h;
  }
  function r(c, u, d, h, p) {
    let v = p ? [] : void 0;
    return c.inEdges(h.v).forEach((g) => {
      let m = c.edge(g), b = c.node(g.v);
      p && v.push({ v: g.v, w: g.w }), b.out -= m, s(u, d, b);
    }), c.outEdges(h.v).forEach((g) => {
      let m = c.edge(g), b = g.w, E = c.node(b);
      E.in -= m, s(u, d, E);
    }), c.removeNode(h.v), v;
  }
  function a(c, u) {
    let d = new e(), h = 0, p = 0;
    c.nodes().forEach((m) => {
      d.setNode(m, { v: m, in: 0, out: 0 });
    }), c.edges().forEach((m) => {
      let b = d.edge(m.v, m.w) || 0, E = u(m), y = b + E;
      d.setEdge(m.v, m.w, y), p = Math.max(p, d.node(m.v).out += E), h = Math.max(h, d.node(m.w).in += E);
    });
    let v = l(p + h + 3).map(() => new t()), g = h + 1;
    return d.nodes().forEach((m) => {
      s(v, g, d.node(m));
    }), { graph: d, buckets: v, zeroIdx: g };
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
  return fa;
}
var ha, vc;
function Xe() {
  if (vc) return ha;
  vc = 1;
  let e = _t().Graph;
  ha = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: p,
    asNonCompoundGraph: i,
    buildLayerMatrix: s,
    intersectRect: a,
    mapValues: N,
    maxRank: v,
    normalizeRanks: l,
    notime: b,
    partition: g,
    pick: S,
    predecessorWeights: r,
    range: w,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: m,
    uniqueId: y,
    zipObject: F
  };
  function t(T, O, P, V) {
    for (var I = V; T.hasNode(I); )
      I = y(V);
    return P.dummy = O, T.setNode(I, P), I;
  }
  function n(T) {
    let O = new e().setGraph(T.graph());
    return T.nodes().forEach((P) => O.setNode(P, T.node(P))), T.edges().forEach((P) => {
      let V = O.edge(P.v, P.w) || { weight: 0, minlen: 1 }, I = T.edge(P);
      O.setEdge(P.v, P.w, {
        weight: V.weight + I.weight,
        minlen: Math.max(V.minlen, I.minlen)
      });
    }), O;
  }
  function i(T) {
    let O = new e({ multigraph: T.isMultigraph() }).setGraph(T.graph());
    return T.nodes().forEach((P) => {
      T.children(P).length || O.setNode(P, T.node(P));
    }), T.edges().forEach((P) => {
      O.setEdge(P, T.edge(P));
    }), O;
  }
  function o(T) {
    let O = T.nodes().map((P) => {
      let V = {};
      return T.outEdges(P).forEach((I) => {
        V[I.w] = (V[I.w] || 0) + T.edge(I).weight;
      }), V;
    });
    return F(T.nodes(), O);
  }
  function r(T) {
    let O = T.nodes().map((P) => {
      let V = {};
      return T.inEdges(P).forEach((I) => {
        V[I.v] = (V[I.v] || 0) + T.edge(I).weight;
      }), V;
    });
    return F(T.nodes(), O);
  }
  function a(T, O) {
    let P = T.x, V = T.y, I = O.x - P, H = O.y - V, _ = T.width / 2, $ = T.height / 2;
    if (!I && !H)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let k, A;
    return Math.abs(H) * _ > Math.abs(I) * $ ? (H < 0 && ($ = -$), k = $ * I / H, A = $) : (I < 0 && (_ = -_), k = _, A = _ * H / I), { x: P + k, y: V + A };
  }
  function s(T) {
    let O = w(v(T) + 1).map(() => []);
    return T.nodes().forEach((P) => {
      let V = T.node(P), I = V.rank;
      I !== void 0 && (O[I][V.order] = P);
    }), O;
  }
  function l(T) {
    let O = T.nodes().map((V) => {
      let I = T.node(V).rank;
      return I === void 0 ? Number.MAX_VALUE : I;
    }), P = p(Math.min, O);
    T.nodes().forEach((V) => {
      let I = T.node(V);
      Object.hasOwn(I, "rank") && (I.rank -= P);
    });
  }
  function c(T) {
    let O = T.nodes().map((_) => T.node(_).rank), P = p(Math.min, O), V = [];
    T.nodes().forEach((_) => {
      let $ = T.node(_).rank - P;
      V[$] || (V[$] = []), V[$].push(_);
    });
    let I = 0, H = T.graph().nodeRankFactor;
    Array.from(V).forEach((_, $) => {
      _ === void 0 && $ % H !== 0 ? --I : _ !== void 0 && I && _.forEach((k) => T.node(k).rank += I);
    });
  }
  function u(T, O, P, V) {
    let I = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (I.rank = P, I.order = V), t(T, "border", I, O);
  }
  function d(T, O = h) {
    const P = [];
    for (let V = 0; V < T.length; V += O) {
      const I = T.slice(V, V + O);
      P.push(I);
    }
    return P;
  }
  const h = 65535;
  function p(T, O) {
    if (O.length > h) {
      const P = d(O);
      return T.apply(null, P.map((V) => T.apply(null, V)));
    } else
      return T.apply(null, O);
  }
  function v(T) {
    const P = T.nodes().map((V) => {
      let I = T.node(V).rank;
      return I === void 0 ? Number.MIN_VALUE : I;
    });
    return p(Math.max, P);
  }
  function g(T, O) {
    let P = { lhs: [], rhs: [] };
    return T.forEach((V) => {
      O(V) ? P.lhs.push(V) : P.rhs.push(V);
    }), P;
  }
  function m(T, O) {
    let P = Date.now();
    try {
      return O();
    } finally {
      console.log(T + " time: " + (Date.now() - P) + "ms");
    }
  }
  function b(T, O) {
    return O();
  }
  let E = 0;
  function y(T) {
    var O = ++E;
    return T + ("" + O);
  }
  function w(T, O, P = 1) {
    O == null && (O = T, T = 0);
    let V = (H) => H < O;
    P < 0 && (V = (H) => O < H);
    const I = [];
    for (let H = T; V(H); H += P)
      I.push(H);
    return I;
  }
  function S(T, O) {
    const P = {};
    for (const V of O)
      T[V] !== void 0 && (P[V] = T[V]);
    return P;
  }
  function N(T, O) {
    let P = O;
    return typeof O == "string" && (P = (V) => V[O]), Object.entries(T).reduce((V, [I, H]) => (V[I] = P(H, I), V), {});
  }
  function F(T, O) {
    return T.reduce((P, V, I) => (P[V] = O[I], P), {});
  }
  return ha;
}
var pa, mc;
function zS() {
  if (mc) return pa;
  mc = 1;
  let e = VS(), t = Xe().uniqueId;
  pa = {
    run: n,
    undo: o
  };
  function n(r) {
    (r.graph().acyclicer === "greedy" ? e(r, s(r)) : i(r)).forEach((l) => {
      let c = r.edge(l);
      r.removeEdge(l), c.forwardName = l.name, c.reversed = !0, r.setEdge(l.w, l.v, c, t("rev"));
    });
    function s(l) {
      return (c) => l.edge(c).weight;
    }
  }
  function i(r) {
    let a = [], s = {}, l = {};
    function c(u) {
      Object.hasOwn(l, u) || (l[u] = !0, s[u] = !0, r.outEdges(u).forEach((d) => {
        Object.hasOwn(s, d.w) ? a.push(d) : c(d.w);
      }), delete s[u]);
    }
    return r.nodes().forEach(c), a;
  }
  function o(r) {
    r.edges().forEach((a) => {
      let s = r.edge(a);
      if (s.reversed) {
        r.removeEdge(a);
        let l = s.forwardName;
        delete s.reversed, delete s.forwardName, r.setEdge(a.w, a.v, s, l);
      }
    });
  }
  return pa;
}
var va, gc;
function BS() {
  if (gc) return va;
  gc = 1;
  let e = Xe();
  va = {
    run: t,
    undo: i
  };
  function t(o) {
    o.graph().dummyChains = [], o.edges().forEach((r) => n(o, r));
  }
  function n(o, r) {
    let a = r.v, s = o.node(a).rank, l = r.w, c = o.node(l).rank, u = r.name, d = o.edge(r), h = d.labelRank;
    if (c === s + 1) return;
    o.removeEdge(r);
    let p, v, g;
    for (g = 0, ++s; s < c; ++g, ++s)
      d.points = [], v = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: r,
        rank: s
      }, p = e.addDummyNode(o, "edge", v, "_d"), s === h && (v.width = d.width, v.height = d.height, v.dummy = "edge-label", v.labelpos = d.labelpos), o.setEdge(a, p, { weight: d.weight }, u), g === 0 && o.graph().dummyChains.push(p), a = p;
    o.setEdge(a, l, { weight: d.weight }, u);
  }
  function i(o) {
    o.graph().dummyChains.forEach((r) => {
      let a = o.node(r), s = a.edgeLabel, l;
      for (o.setEdge(a.edgeObj, s); a.dummy; )
        l = o.successors(r)[0], o.removeNode(r), s.points.push({ x: a.x, y: a.y }), a.dummy === "edge-label" && (s.x = a.x, s.y = a.y, s.width = a.width, s.height = a.height), r = l, a = o.node(r);
    });
  }
  return va;
}
var ma, yc;
function Ui() {
  if (yc) return ma;
  yc = 1;
  const { applyWithChunking: e } = Xe();
  ma = {
    longestPath: t,
    slack: n
  };
  function t(i) {
    var o = {};
    function r(a) {
      var s = i.node(a);
      if (Object.hasOwn(o, a))
        return s.rank;
      o[a] = !0;
      let l = i.outEdges(a).map((u) => u == null ? Number.POSITIVE_INFINITY : r(u.w) - i.edge(u).minlen);
      var c = e(Math.min, l);
      return c === Number.POSITIVE_INFINITY && (c = 0), s.rank = c;
    }
    i.sources().forEach(r);
  }
  function n(i, o) {
    return i.node(o.w).rank - i.node(o.v).rank - i.edge(o).minlen;
  }
  return ma;
}
var ga, wc;
function Kh() {
  if (wc) return ga;
  wc = 1;
  var e = _t().Graph, t = Ui().slack;
  ga = n;
  function n(a) {
    var s = new e({ directed: !1 }), l = a.nodes()[0], c = a.nodeCount();
    s.setNode(l, {});
    for (var u, d; i(s, a) < c; )
      u = o(s, a), d = s.hasNode(u.v) ? t(a, u) : -t(a, u), r(s, a, d);
    return s;
  }
  function i(a, s) {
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
  function r(a, s, l) {
    a.nodes().forEach((c) => s.node(c).rank += l);
  }
  return ga;
}
var ya, bc;
function FS() {
  if (bc) return ya;
  bc = 1;
  var e = Kh(), t = Ui().slack, n = Ui().longestPath, i = _t().alg.preorder, o = _t().alg.postorder, r = Xe().simplify;
  ya = a, a.initLowLimValues = u, a.initCutValues = s, a.calcCutValue = c, a.leaveEdge = h, a.enterEdge = p, a.exchangeEdges = v;
  function a(E) {
    E = r(E), n(E);
    var y = e(E);
    u(y), s(y, E);
    for (var w, S; w = h(y); )
      S = p(y, E, w), v(y, E, w, S);
  }
  function s(E, y) {
    var w = o(E, E.nodes());
    w = w.slice(0, w.length - 1), w.forEach((S) => l(E, y, S));
  }
  function l(E, y, w) {
    var S = E.node(w), N = S.parent;
    E.edge(w, N).cutvalue = c(E, y, w);
  }
  function c(E, y, w) {
    var S = E.node(w), N = S.parent, F = !0, T = y.edge(w, N), O = 0;
    return T || (F = !1, T = y.edge(N, w)), O = T.weight, y.nodeEdges(w).forEach((P) => {
      var V = P.v === w, I = V ? P.w : P.v;
      if (I !== N) {
        var H = V === F, _ = y.edge(P).weight;
        if (O += H ? _ : -_, m(E, w, I)) {
          var $ = E.edge(w, I).cutvalue;
          O += H ? -$ : $;
        }
      }
    }), O;
  }
  function u(E, y) {
    arguments.length < 2 && (y = E.nodes()[0]), d(E, {}, 1, y);
  }
  function d(E, y, w, S, N) {
    var F = w, T = E.node(S);
    return y[S] = !0, E.neighbors(S).forEach((O) => {
      Object.hasOwn(y, O) || (w = d(E, y, w, O, S));
    }), T.low = F, T.lim = w++, N ? T.parent = N : delete T.parent, w;
  }
  function h(E) {
    return E.edges().find((y) => E.edge(y).cutvalue < 0);
  }
  function p(E, y, w) {
    var S = w.v, N = w.w;
    y.hasEdge(S, N) || (S = w.w, N = w.v);
    var F = E.node(S), T = E.node(N), O = F, P = !1;
    F.lim > T.lim && (O = T, P = !0);
    var V = y.edges().filter((I) => P === b(E, E.node(I.v), O) && P !== b(E, E.node(I.w), O));
    return V.reduce((I, H) => t(y, H) < t(y, I) ? H : I);
  }
  function v(E, y, w, S) {
    var N = w.v, F = w.w;
    E.removeEdge(N, F), E.setEdge(S.v, S.w, {}), u(E), s(E, y), g(E, y);
  }
  function g(E, y) {
    var w = E.nodes().find((N) => !y.node(N).parent), S = i(E, w);
    S = S.slice(1), S.forEach((N) => {
      var F = E.node(N).parent, T = y.edge(N, F), O = !1;
      T || (T = y.edge(F, N), O = !0), y.node(N).rank = y.node(F).rank + (O ? T.minlen : -T.minlen);
    });
  }
  function m(E, y, w) {
    return E.hasEdge(y, w);
  }
  function b(E, y, w) {
    return w.low <= y.lim && y.lim <= w.lim;
  }
  return ya;
}
var wa, _c;
function HS() {
  if (_c) return wa;
  _c = 1;
  var e = Ui(), t = e.longestPath, n = Kh(), i = FS();
  wa = o;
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
        r(l);
        break;
      case "none":
        break;
      default:
        s(l);
    }
  }
  var r = t;
  function a(l) {
    t(l), n(l);
  }
  function s(l) {
    i(l);
  }
  return wa;
}
var ba, kc;
function qS() {
  if (kc) return ba;
  kc = 1, ba = e;
  function e(i) {
    let o = n(i);
    i.graph().dummyChains.forEach((r) => {
      let a = i.node(r), s = a.edgeObj, l = t(i, o, s.v, s.w), c = l.path, u = l.lca, d = 0, h = c[d], p = !0;
      for (; r !== s.w; ) {
        if (a = i.node(r), p) {
          for (; (h = c[d]) !== u && i.node(h).maxRank < a.rank; )
            d++;
          h === u && (p = !1);
        }
        if (!p) {
          for (; d < c.length - 1 && i.node(h = c[d + 1]).minRank <= a.rank; )
            d++;
          h = c[d];
        }
        i.setParent(r, h), r = i.successors(r)[0];
      }
    });
  }
  function t(i, o, r, a) {
    let s = [], l = [], c = Math.min(o[r].low, o[a].low), u = Math.max(o[r].lim, o[a].lim), d, h;
    d = r;
    do
      d = i.parent(d), s.push(d);
    while (d && (o[d].low > c || u > o[d].lim));
    for (h = d, d = a; (d = i.parent(d)) !== h; )
      l.push(d);
    return { path: s.concat(l.reverse()), lca: h };
  }
  function n(i) {
    let o = {}, r = 0;
    function a(s) {
      let l = r;
      i.children(s).forEach(a), o[s] = { low: l, lim: r++ };
    }
    return i.children().forEach(a), o;
  }
  return ba;
}
var _a, Ec;
function US() {
  if (Ec) return _a;
  Ec = 1;
  let e = Xe();
  _a = {
    run: t,
    cleanup: r
  };
  function t(a) {
    let s = e.addDummyNode(a, "root", {}, "_root"), l = i(a), c = Object.values(l), u = e.applyWithChunking(Math.max, c) - 1, d = 2 * u + 1;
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
    let v = e.addBorderNode(a, "_bt"), g = e.addBorderNode(a, "_bb"), m = a.node(h);
    a.setParent(v, h), m.borderTop = v, a.setParent(g, h), m.borderBottom = g, p.forEach((b) => {
      n(a, s, l, c, u, d, b);
      let E = a.node(b), y = E.borderTop ? E.borderTop : b, w = E.borderBottom ? E.borderBottom : b, S = E.borderTop ? c : 2 * c, N = y !== w ? 1 : u - d[h] + 1;
      a.setEdge(v, y, {
        weight: S,
        minlen: N,
        nestingEdge: !0
      }), a.setEdge(w, g, {
        weight: S,
        minlen: N,
        nestingEdge: !0
      });
    }), a.parent(h) || a.setEdge(s, v, { weight: 0, minlen: u + d[h] });
  }
  function i(a) {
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
  function r(a) {
    var s = a.graph();
    a.removeNode(s.nestingRoot), delete s.nestingRoot, a.edges().forEach((l) => {
      var c = a.edge(l);
      c.nestingEdge && a.removeEdge(l);
    });
  }
  return _a;
}
var ka, xc;
function WS() {
  if (xc) return ka;
  xc = 1;
  let e = Xe();
  ka = t;
  function t(i) {
    function o(r) {
      let a = i.children(r), s = i.node(r);
      if (a.length && a.forEach(o), Object.hasOwn(s, "minRank")) {
        s.borderLeft = [], s.borderRight = [];
        for (let l = s.minRank, c = s.maxRank + 1; l < c; ++l)
          n(i, "borderLeft", "_bl", r, s, l), n(i, "borderRight", "_br", r, s, l);
      }
    }
    i.children().forEach(o);
  }
  function n(i, o, r, a, s, l) {
    let c = { width: 0, height: 0, rank: l, borderType: o }, u = s[o][l - 1], d = e.addDummyNode(i, "border", c, r);
    s[o][l] = d, i.setParent(d, a), u && i.setEdge(u, d, { weight: 1 });
  }
  return ka;
}
var Ea, $c;
function YS() {
  if ($c) return Ea;
  $c = 1, Ea = {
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
  return Ea;
}
var xa, Sc;
function GS() {
  if (Sc) return xa;
  Sc = 1;
  let e = Xe();
  xa = t;
  function t(n) {
    let i = {}, o = n.nodes().filter((u) => !n.children(u).length), r = o.map((u) => n.node(u).rank), a = e.applyWithChunking(Math.max, r), s = e.range(a + 1).map(() => []);
    function l(u) {
      if (i[u]) return;
      i[u] = !0;
      let d = n.node(u);
      s[d.rank].push(u), n.successors(u).forEach(l);
    }
    return o.sort((u, d) => n.node(u).rank - n.node(d).rank).forEach(l), s;
  }
  return xa;
}
var $a, Cc;
function jS() {
  if (Cc) return $a;
  Cc = 1;
  let e = Xe().zipObject;
  $a = t;
  function t(i, o) {
    let r = 0;
    for (let a = 1; a < o.length; ++a)
      r += n(i, o[a - 1], o[a]);
    return r;
  }
  function n(i, o, r) {
    let a = e(r, r.map((h, p) => p)), s = o.flatMap((h) => i.outEdges(h).map((p) => ({ pos: a[p.w], weight: i.edge(p).weight })).sort((p, v) => p.pos - v.pos)), l = 1;
    for (; l < r.length; ) l <<= 1;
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
  return $a;
}
var Sa, Nc;
function XS() {
  if (Nc) return Sa;
  Nc = 1, Sa = e;
  function e(t, n = []) {
    return n.map((i) => {
      let o = t.inEdges(i);
      if (o.length) {
        let r = o.reduce((a, s) => {
          let l = t.edge(s), c = t.node(s.v);
          return {
            sum: a.sum + l.weight * c.order,
            weight: a.weight + l.weight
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
  return Sa;
}
var Ca, Ic;
function KS() {
  if (Ic) return Ca;
  Ic = 1;
  let e = Xe();
  Ca = t;
  function t(o, r) {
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
    }), r.edges().forEach((l) => {
      let c = a[l.v], u = a[l.w];
      c !== void 0 && u !== void 0 && (u.indegree++, c.out.push(a[l.w]));
    });
    let s = Object.values(a).filter((l) => !l.indegree);
    return n(s);
  }
  function n(o) {
    let r = [];
    function a(l) {
      return (c) => {
        c.merged || (c.barycenter === void 0 || l.barycenter === void 0 || c.barycenter >= l.barycenter) && i(l, c);
      };
    }
    function s(l) {
      return (c) => {
        c.in.push(l), --c.indegree === 0 && o.push(c);
      };
    }
    for (; o.length; ) {
      let l = o.pop();
      r.push(l), l.in.reverse().forEach(a(l)), l.out.forEach(s(l));
    }
    return r.filter((l) => !l.merged).map((l) => e.pick(l, ["vs", "i", "barycenter", "weight"]));
  }
  function i(o, r) {
    let a = 0, s = 0;
    o.weight && (a += o.barycenter * o.weight, s += o.weight), r.weight && (a += r.barycenter * r.weight, s += r.weight), o.vs = r.vs.concat(o.vs), o.barycenter = a / s, o.weight = s, o.i = Math.min(r.i, o.i), r.merged = !0;
  }
  return Ca;
}
var Na, Ac;
function ZS() {
  if (Ac) return Na;
  Ac = 1;
  let e = Xe();
  Na = t;
  function t(o, r) {
    let a = e.partition(o, (v) => Object.hasOwn(v, "barycenter")), s = a.lhs, l = a.rhs.sort((v, g) => g.i - v.i), c = [], u = 0, d = 0, h = 0;
    s.sort(i(!!r)), h = n(c, l, h), s.forEach((v) => {
      h += v.vs.length, c.push(v.vs), u += v.barycenter * v.weight, d += v.weight, h = n(c, l, h);
    });
    let p = { vs: c.flat(!0) };
    return d && (p.barycenter = u / d, p.weight = d), p;
  }
  function n(o, r, a) {
    let s;
    for (; r.length && (s = r[r.length - 1]).i <= a; )
      r.pop(), o.push(s.vs), a++;
    return a;
  }
  function i(o) {
    return (r, a) => r.barycenter < a.barycenter ? -1 : r.barycenter > a.barycenter ? 1 : o ? a.i - r.i : r.i - a.i;
  }
  return Na;
}
var Ia, Tc;
function JS() {
  if (Tc) return Ia;
  Tc = 1;
  let e = XS(), t = KS(), n = ZS();
  Ia = i;
  function i(a, s, l, c) {
    let u = a.children(s), d = a.node(s), h = d ? d.borderLeft : void 0, p = d ? d.borderRight : void 0, v = {};
    h && (u = u.filter((E) => E !== h && E !== p));
    let g = e(a, u);
    g.forEach((E) => {
      if (a.children(E.v).length) {
        let y = i(a, E.v, l, c);
        v[E.v] = y, Object.hasOwn(y, "barycenter") && r(E, y);
      }
    });
    let m = t(g, l);
    o(m, v);
    let b = n(m, c);
    if (h && (b.vs = [h, b.vs, p].flat(!0), a.predecessors(h).length)) {
      let E = a.node(a.predecessors(h)[0]), y = a.node(a.predecessors(p)[0]);
      Object.hasOwn(b, "barycenter") || (b.barycenter = 0, b.weight = 0), b.barycenter = (b.barycenter * b.weight + E.order + y.order) / (b.weight + 2), b.weight += 2;
    }
    return b;
  }
  function o(a, s) {
    a.forEach((l) => {
      l.vs = l.vs.flatMap((c) => s[c] ? s[c].vs : c);
    });
  }
  function r(a, s) {
    a.barycenter !== void 0 ? (a.barycenter = (a.barycenter * a.weight + s.barycenter * s.weight) / (a.weight + s.weight), a.weight += s.weight) : (a.barycenter = s.barycenter, a.weight = s.weight);
  }
  return Ia;
}
var Aa, Mc;
function QS() {
  if (Mc) return Aa;
  Mc = 1;
  let e = _t().Graph, t = Xe();
  Aa = n;
  function n(o, r, a, s) {
    s || (s = o.nodes());
    let l = i(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return s.forEach((u) => {
      let d = o.node(u), h = o.parent(u);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (c.setNode(u), c.setParent(u, h || l), o[a](u).forEach((p) => {
        let v = p.v === u ? p.w : p.v, g = c.edge(v, u), m = g !== void 0 ? g.weight : 0;
        c.setEdge(v, u, { weight: o.edge(p).weight + m });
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
  return Aa;
}
var Ta, Oc;
function eC() {
  if (Oc) return Ta;
  Oc = 1, Ta = e;
  function e(t, n, i) {
    let o = {}, r;
    i.forEach((a) => {
      let s = t.parent(a), l, c;
      for (; s; ) {
        if (l = t.parent(s), l ? (c = o[l], o[l] = s) : (c = r, r = s), c && c !== s) {
          n.setEdge(c, s);
          return;
        }
        s = l;
      }
    });
  }
  return Ta;
}
var Ma, Rc;
function tC() {
  if (Rc) return Ma;
  Rc = 1;
  let e = GS(), t = jS(), n = JS(), i = QS(), o = eC(), r = _t().Graph, a = Xe();
  Ma = s;
  function s(d, h) {
    if (h && typeof h.customOrder == "function") {
      h.customOrder(d, s);
      return;
    }
    let p = a.maxRank(d), v = l(d, a.range(1, p + 1), "inEdges"), g = l(d, a.range(p - 1, -1, -1), "outEdges"), m = e(d);
    if (u(d, m), h && h.disableOptimalOrderHeuristic)
      return;
    let b = Number.POSITIVE_INFINITY, E;
    for (let y = 0, w = 0; w < 4; ++y, ++w) {
      c(y % 2 ? v : g, y % 4 >= 2), m = a.buildLayerMatrix(d);
      let S = t(d, m);
      S < b && (w = 0, E = Object.assign({}, m), b = S);
    }
    u(d, E);
  }
  function l(d, h, p) {
    const v = /* @__PURE__ */ new Map(), g = (m, b) => {
      v.has(m) || v.set(m, []), v.get(m).push(b);
    };
    for (const m of d.nodes()) {
      const b = d.node(m);
      if (typeof b.rank == "number" && g(b.rank, m), typeof b.minRank == "number" && typeof b.maxRank == "number")
        for (let E = b.minRank; E <= b.maxRank; E++)
          E !== b.rank && g(E, m);
    }
    return h.map(function(m) {
      return i(d, m, p, v.get(m) || []);
    });
  }
  function c(d, h) {
    let p = new r();
    d.forEach(function(v) {
      let g = v.graph().root, m = n(v, g, p, h);
      m.vs.forEach((b, E) => v.node(b).order = E), o(v, p, m.vs);
    });
  }
  function u(d, h) {
    Object.values(h).forEach((p) => p.forEach((v, g) => d.node(v).order = g));
  }
  return Ma;
}
var Oa, Dc;
function nC() {
  if (Dc) return Oa;
  Dc = 1;
  let e = _t().Graph, t = Xe();
  Oa = {
    positionX: p,
    findType1Conflicts: n,
    findType2Conflicts: i,
    addConflict: r,
    hasConflict: a,
    verticalAlignment: s,
    horizontalCompaction: l,
    alignCoordinates: d,
    findSmallestWidthAlignment: u,
    balance: h
  };
  function n(m, b) {
    let E = {};
    function y(w, S) {
      let N = 0, F = 0, T = w.length, O = S[S.length - 1];
      return S.forEach((P, V) => {
        let I = o(m, P), H = I ? m.node(I).order : T;
        (I || P === O) && (S.slice(F, V + 1).forEach((_) => {
          m.predecessors(_).forEach(($) => {
            let k = m.node($), A = k.order;
            (A < N || H < A) && !(k.dummy && m.node(_).dummy) && r(E, $, _);
          });
        }), F = V + 1, N = H);
      }), S;
    }
    return b.length && b.reduce(y), E;
  }
  function i(m, b) {
    let E = {};
    function y(S, N, F, T, O) {
      let P;
      t.range(N, F).forEach((V) => {
        P = S[V], m.node(P).dummy && m.predecessors(P).forEach((I) => {
          let H = m.node(I);
          H.dummy && (H.order < T || H.order > O) && r(E, I, P);
        });
      });
    }
    function w(S, N) {
      let F = -1, T, O = 0;
      return N.forEach((P, V) => {
        if (m.node(P).dummy === "border") {
          let I = m.predecessors(P);
          I.length && (T = m.node(I[0]).order, y(N, O, V, F, T), O = V, F = T);
        }
        y(N, O, N.length, T, S.length);
      }), N;
    }
    return b.length && b.reduce(w), E;
  }
  function o(m, b) {
    if (m.node(b).dummy)
      return m.predecessors(b).find((E) => m.node(E).dummy);
  }
  function r(m, b, E) {
    if (b > E) {
      let w = b;
      b = E, E = w;
    }
    let y = m[b];
    y || (m[b] = y = {}), y[E] = !0;
  }
  function a(m, b, E) {
    if (b > E) {
      let y = b;
      b = E, E = y;
    }
    return !!m[b] && Object.hasOwn(m[b], E);
  }
  function s(m, b, E, y) {
    let w = {}, S = {}, N = {};
    return b.forEach((F) => {
      F.forEach((T, O) => {
        w[T] = T, S[T] = T, N[T] = O;
      });
    }), b.forEach((F) => {
      let T = -1;
      F.forEach((O) => {
        let P = y(O);
        if (P.length) {
          P = P.sort((I, H) => N[I] - N[H]);
          let V = (P.length - 1) / 2;
          for (let I = Math.floor(V), H = Math.ceil(V); I <= H; ++I) {
            let _ = P[I];
            S[O] === O && T < N[_] && !a(E, O, _) && (S[_] = O, S[O] = w[O] = w[_], T = N[_]);
          }
        }
      });
    }), { root: w, align: S };
  }
  function l(m, b, E, y, w) {
    let S = {}, N = c(m, b, E, w), F = w ? "borderLeft" : "borderRight";
    function T(V, I) {
      let H = N.nodes(), _ = H.pop(), $ = {};
      for (; _; )
        $[_] ? V(_) : ($[_] = !0, H.push(_), H = H.concat(I(_))), _ = H.pop();
    }
    function O(V) {
      S[V] = N.inEdges(V).reduce((I, H) => Math.max(I, S[H.v] + N.edge(H)), 0);
    }
    function P(V) {
      let I = N.outEdges(V).reduce((_, $) => Math.min(_, S[$.w] - N.edge($)), Number.POSITIVE_INFINITY), H = m.node(V);
      I !== Number.POSITIVE_INFINITY && H.borderType !== F && (S[V] = Math.max(S[V], I));
    }
    return T(O, N.predecessors.bind(N)), T(P, N.successors.bind(N)), Object.keys(y).forEach((V) => S[V] = S[E[V]]), S;
  }
  function c(m, b, E, y) {
    let w = new e(), S = m.graph(), N = v(S.nodesep, S.edgesep, y);
    return b.forEach((F) => {
      let T;
      F.forEach((O) => {
        let P = E[O];
        if (w.setNode(P), T) {
          var V = E[T], I = w.edge(V, P);
          w.setEdge(V, P, Math.max(N(m, O, T), I || 0));
        }
        T = O;
      });
    }), w;
  }
  function u(m, b) {
    return Object.values(b).reduce((E, y) => {
      let w = Number.NEGATIVE_INFINITY, S = Number.POSITIVE_INFINITY;
      Object.entries(y).forEach(([F, T]) => {
        let O = g(m, F) / 2;
        w = Math.max(T + O, w), S = Math.min(T - O, S);
      });
      const N = w - S;
      return N < E[0] && (E = [N, y]), E;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(m, b) {
    let E = Object.values(b), y = t.applyWithChunking(Math.min, E), w = t.applyWithChunking(Math.max, E);
    ["u", "d"].forEach((S) => {
      ["l", "r"].forEach((N) => {
        let F = S + N, T = m[F];
        if (T === b) return;
        let O = Object.values(T), P = y - t.applyWithChunking(Math.min, O);
        N !== "l" && (P = w - t.applyWithChunking(Math.max, O)), P && (m[F] = t.mapValues(T, (V) => V + P));
      });
    });
  }
  function h(m, b) {
    return t.mapValues(m.ul, (E, y) => {
      if (b)
        return m[b.toLowerCase()][y];
      {
        let w = Object.values(m).map((S) => S[y]).sort((S, N) => S - N);
        return (w[1] + w[2]) / 2;
      }
    });
  }
  function p(m) {
    let b = t.buildLayerMatrix(m), E = Object.assign(
      n(m, b),
      i(m, b)
    ), y = {}, w;
    ["u", "d"].forEach((N) => {
      w = N === "u" ? b : Object.values(b).reverse(), ["l", "r"].forEach((F) => {
        F === "r" && (w = w.map((V) => Object.values(V).reverse()));
        let T = (N === "u" ? m.predecessors : m.successors).bind(m), O = s(m, w, E, T), P = l(
          m,
          w,
          O.root,
          O.align,
          F === "r"
        );
        F === "r" && (P = t.mapValues(P, (V) => -V)), y[N + F] = P;
      });
    });
    let S = u(m, y);
    return d(y, S), h(y, m.graph().align);
  }
  function v(m, b, E) {
    return (y, w, S) => {
      let N = y.node(w), F = y.node(S), T = 0, O;
      if (T += N.width / 2, Object.hasOwn(N, "labelpos"))
        switch (N.labelpos.toLowerCase()) {
          case "l":
            O = -N.width / 2;
            break;
          case "r":
            O = N.width / 2;
            break;
        }
      if (O && (T += E ? O : -O), O = 0, T += (N.dummy ? b : m) / 2, T += (F.dummy ? b : m) / 2, T += F.width / 2, Object.hasOwn(F, "labelpos"))
        switch (F.labelpos.toLowerCase()) {
          case "l":
            O = F.width / 2;
            break;
          case "r":
            O = -F.width / 2;
            break;
        }
      return O && (T += E ? O : -O), O = 0, T;
    };
  }
  function g(m, b) {
    return m.node(b).width;
  }
  return Oa;
}
var Ra, Pc;
function oC() {
  if (Pc) return Ra;
  Pc = 1;
  let e = Xe(), t = nC().positionX;
  Ra = n;
  function n(o) {
    o = e.asNonCompoundGraph(o), i(o), Object.entries(t(o)).forEach(([r, a]) => o.node(r).x = a);
  }
  function i(o) {
    let r = e.buildLayerMatrix(o), a = o.graph().ranksep, s = 0;
    r.forEach((l) => {
      const c = l.reduce((u, d) => {
        const h = o.node(d).height;
        return u > h ? u : h;
      }, 0);
      l.forEach((u) => o.node(u).y = s + c / 2), s += c + a;
    });
  }
  return Ra;
}
var Da, Lc;
function iC() {
  if (Lc) return Da;
  Lc = 1;
  let e = zS(), t = BS(), n = HS(), i = Xe().normalizeRanks, o = qS(), r = Xe().removeEmptyRanks, a = US(), s = WS(), l = YS(), c = tC(), u = oC(), d = Xe(), h = _t().Graph;
  Da = p;
  function p(G, Q) {
    let K = Q && Q.debugTiming ? d.time : d.notime;
    K("layout", () => {
      let X = K("  buildLayoutGraph", () => T(G));
      K("  runLayout", () => v(X, K, Q)), K("  updateInputGraph", () => g(G, X));
    });
  }
  function v(G, Q, K) {
    Q("    makeSpaceForEdgeLabels", () => O(G)), Q("    removeSelfEdges", () => B(G)), Q("    acyclic", () => e.run(G)), Q("    nestingGraph.run", () => a.run(G)), Q("    rank", () => n(d.asNonCompoundGraph(G))), Q("    injectEdgeLabelProxies", () => P(G)), Q("    removeEmptyRanks", () => r(G)), Q("    nestingGraph.cleanup", () => a.cleanup(G)), Q("    normalizeRanks", () => i(G)), Q("    assignRankMinMax", () => V(G)), Q("    removeEdgeLabelProxies", () => I(G)), Q("    normalize.run", () => t.run(G)), Q("    parentDummyChains", () => o(G)), Q("    addBorderSegments", () => s(G)), Q("    order", () => c(G, K)), Q("    insertSelfEdges", () => q(G)), Q("    adjustCoordinateSystem", () => l.adjust(G)), Q("    position", () => u(G)), Q("    positionSelfEdges", () => U(G)), Q("    removeBorderNodes", () => A(G)), Q("    normalize.undo", () => t.undo(G)), Q("    fixupEdgeLabelCoords", () => $(G)), Q("    undoCoordinateSystem", () => l.undo(G)), Q("    translateGraph", () => H(G)), Q("    assignNodeIntersects", () => _(G)), Q("    reversePoints", () => k(G)), Q("    acyclic.undo", () => e.undo(G));
  }
  function g(G, Q) {
    G.nodes().forEach((K) => {
      let X = G.node(K), oe = Q.node(K);
      X && (X.x = oe.x, X.y = oe.y, X.rank = oe.rank, Q.children(K).length && (X.width = oe.width, X.height = oe.height));
    }), G.edges().forEach((K) => {
      let X = G.edge(K), oe = Q.edge(K);
      X.points = oe.points, Object.hasOwn(oe, "x") && (X.x = oe.x, X.y = oe.y);
    }), G.graph().width = Q.graph().width, G.graph().height = Q.graph().height;
  }
  let m = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], b = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, E = ["acyclicer", "ranker", "rankdir", "align"], y = ["width", "height", "rank"], w = { width: 0, height: 0 }, S = ["minlen", "weight", "width", "height", "labeloffset"], N = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, F = ["labelpos"];
  function T(G) {
    let Q = new h({ multigraph: !0, compound: !0 }), K = ce(G.graph());
    return Q.setGraph(Object.assign(
      {},
      b,
      ne(K, m),
      d.pick(K, E)
    )), G.nodes().forEach((X) => {
      let oe = ce(G.node(X));
      const le = ne(oe, y);
      Object.keys(w).forEach((he) => {
        le[he] === void 0 && (le[he] = w[he]);
      }), Q.setNode(X, le), Q.setParent(X, G.parent(X));
    }), G.edges().forEach((X) => {
      let oe = ce(G.edge(X));
      Q.setEdge(X, Object.assign(
        {},
        N,
        ne(oe, S),
        d.pick(oe, F)
      ));
    }), Q;
  }
  function O(G) {
    let Q = G.graph();
    Q.ranksep /= 2, G.edges().forEach((K) => {
      let X = G.edge(K);
      X.minlen *= 2, X.labelpos.toLowerCase() !== "c" && (Q.rankdir === "TB" || Q.rankdir === "BT" ? X.width += X.labeloffset : X.height += X.labeloffset);
    });
  }
  function P(G) {
    G.edges().forEach((Q) => {
      let K = G.edge(Q);
      if (K.width && K.height) {
        let X = G.node(Q.v), le = { rank: (G.node(Q.w).rank - X.rank) / 2 + X.rank, e: Q };
        d.addDummyNode(G, "edge-proxy", le, "_ep");
      }
    });
  }
  function V(G) {
    let Q = 0;
    G.nodes().forEach((K) => {
      let X = G.node(K);
      X.borderTop && (X.minRank = G.node(X.borderTop).rank, X.maxRank = G.node(X.borderBottom).rank, Q = Math.max(Q, X.maxRank));
    }), G.graph().maxRank = Q;
  }
  function I(G) {
    G.nodes().forEach((Q) => {
      let K = G.node(Q);
      K.dummy === "edge-proxy" && (G.edge(K.e).labelRank = K.rank, G.removeNode(Q));
    });
  }
  function H(G) {
    let Q = Number.POSITIVE_INFINITY, K = 0, X = Number.POSITIVE_INFINITY, oe = 0, le = G.graph(), he = le.marginx || 0, _e = le.marginy || 0;
    function $e(me) {
      let ge = me.x, L = me.y, R = me.width, D = me.height;
      Q = Math.min(Q, ge - R / 2), K = Math.max(K, ge + R / 2), X = Math.min(X, L - D / 2), oe = Math.max(oe, L + D / 2);
    }
    G.nodes().forEach((me) => $e(G.node(me))), G.edges().forEach((me) => {
      let ge = G.edge(me);
      Object.hasOwn(ge, "x") && $e(ge);
    }), Q -= he, X -= _e, G.nodes().forEach((me) => {
      let ge = G.node(me);
      ge.x -= Q, ge.y -= X;
    }), G.edges().forEach((me) => {
      let ge = G.edge(me);
      ge.points.forEach((L) => {
        L.x -= Q, L.y -= X;
      }), Object.hasOwn(ge, "x") && (ge.x -= Q), Object.hasOwn(ge, "y") && (ge.y -= X);
    }), le.width = K - Q + he, le.height = oe - X + _e;
  }
  function _(G) {
    G.edges().forEach((Q) => {
      let K = G.edge(Q), X = G.node(Q.v), oe = G.node(Q.w), le, he;
      K.points ? (le = K.points[0], he = K.points[K.points.length - 1]) : (K.points = [], le = oe, he = X), K.points.unshift(d.intersectRect(X, le)), K.points.push(d.intersectRect(oe, he));
    });
  }
  function $(G) {
    G.edges().forEach((Q) => {
      let K = G.edge(Q);
      if (Object.hasOwn(K, "x"))
        switch ((K.labelpos === "l" || K.labelpos === "r") && (K.width -= K.labeloffset), K.labelpos) {
          case "l":
            K.x -= K.width / 2 + K.labeloffset;
            break;
          case "r":
            K.x += K.width / 2 + K.labeloffset;
            break;
        }
    });
  }
  function k(G) {
    G.edges().forEach((Q) => {
      let K = G.edge(Q);
      K.reversed && K.points.reverse();
    });
  }
  function A(G) {
    G.nodes().forEach((Q) => {
      if (G.children(Q).length) {
        let K = G.node(Q), X = G.node(K.borderTop), oe = G.node(K.borderBottom), le = G.node(K.borderLeft[K.borderLeft.length - 1]), he = G.node(K.borderRight[K.borderRight.length - 1]);
        K.width = Math.abs(he.x - le.x), K.height = Math.abs(oe.y - X.y), K.x = le.x + K.width / 2, K.y = X.y + K.height / 2;
      }
    }), G.nodes().forEach((Q) => {
      G.node(Q).dummy === "border" && G.removeNode(Q);
    });
  }
  function B(G) {
    G.edges().forEach((Q) => {
      if (Q.v === Q.w) {
        var K = G.node(Q.v);
        K.selfEdges || (K.selfEdges = []), K.selfEdges.push({ e: Q, label: G.edge(Q) }), G.removeEdge(Q);
      }
    });
  }
  function q(G) {
    var Q = d.buildLayerMatrix(G);
    Q.forEach((K) => {
      var X = 0;
      K.forEach((oe, le) => {
        var he = G.node(oe);
        he.order = le + X, (he.selfEdges || []).forEach((_e) => {
          d.addDummyNode(G, "selfedge", {
            width: _e.label.width,
            height: _e.label.height,
            rank: he.rank,
            order: le + ++X,
            e: _e.e,
            label: _e.label
          }, "_se");
        }), delete he.selfEdges;
      });
    });
  }
  function U(G) {
    G.nodes().forEach((Q) => {
      var K = G.node(Q);
      if (K.dummy === "selfedge") {
        var X = G.node(K.e.v), oe = X.x + X.width / 2, le = X.y, he = K.x - oe, _e = X.height / 2;
        G.setEdge(K.e, K.label), G.removeNode(Q), K.label.points = [
          { x: oe + 2 * he / 3, y: le - _e },
          { x: oe + 5 * he / 6, y: le - _e },
          { x: oe + he, y: le },
          { x: oe + 5 * he / 6, y: le + _e },
          { x: oe + 2 * he / 3, y: le + _e }
        ], K.label.x = K.x, K.label.y = K.y;
      }
    });
  }
  function ne(G, Q) {
    return d.mapValues(d.pick(G, Q), Number);
  }
  function ce(G) {
    var Q = {};
    return G && Object.entries(G).forEach(([K, X]) => {
      typeof K == "string" && (K = K.toLowerCase()), Q[K] = X;
    }), Q;
  }
  return Da;
}
var Pa, Vc;
function rC() {
  if (Vc) return Pa;
  Vc = 1;
  let e = Xe(), t = _t().Graph;
  Pa = {
    debugOrdering: n
  };
  function n(i) {
    let o = e.buildLayerMatrix(i), r = new t({ compound: !0, multigraph: !0 }).setGraph({});
    return i.nodes().forEach((a) => {
      r.setNode(a, { label: a }), r.setParent(a, "layer" + i.node(a).rank);
    }), i.edges().forEach((a) => r.setEdge(a.v, a.w, {}, a.name)), o.forEach((a, s) => {
      let l = "layer" + s;
      r.setNode(l, { rank: "same" }), a.reduce((c, u) => (r.setEdge(c, u, { style: "invis" }), u));
    }), r;
  }
  return Pa;
}
var La, zc;
function aC() {
  return zc || (zc = 1, La = "1.1.8"), La;
}
var Va, Bc;
function sC() {
  return Bc || (Bc = 1, Va = {
    graphlib: _t(),
    layout: iC(),
    debug: rC(),
    util: {
      time: Xe().time,
      notime: Xe().notime
    },
    version: aC()
  }), Va;
}
var lC = sC();
const Fc = /* @__PURE__ */ xS(lC), ti = 26, Hc = 26, uC = 120;
function Zh(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function vr(e) {
  if (!Od(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function Pn(e) {
  return vr(e) ? Zh(e).filter((t) => t.id !== At.id) : nr(e.kind, e.ref).filter((t) => t.id !== At.id);
}
function cC(e) {
  return (vr(e) ? void 0 : xi(e.kind, e.ref).continuation) || Pn(e)[0]?.id || void 0;
}
function pl(e) {
  return vr(e) ? Zh(e).some((t) => t.id === At.id) : nr(e.kind, e.ref).some((t) => t.id === At.id);
}
function mn(e) {
  const t = Pn(e);
  return sh(t, pl(e));
}
function Jh(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function ys(e, t, n, i) {
  const o = e.positions[t];
  return Jh(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function An(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Jh(e.positions[r])) ? ep(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, a) => {
    o[r.id] = ys(e, r.id, a, i);
  }), o;
}
function dC(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function fC(e, t, n) {
  let i = 1 / 0, o = 1 / 0, r = -1 / 0, a = -1 / 0;
  for (const s of t) {
    const l = n[s];
    if (!l) continue;
    i = Math.min(i, l.x), o = Math.min(o, l.y);
    const c = mn(e.nodes[s]);
    r = Math.max(r, l.x + c.width), a = Math.max(a, l.y + c.height);
  }
  return Number.isFinite(i) || (i = 0, o = 0, r = ko, a = Ro), {
    x: i - ti,
    y: o - ti - Hc,
    width: r - i + ti * 2,
    height: a - o + ti * 2 + Hc
  };
}
function mr(e, t, n) {
  const i = n || dC(e), o = {}, r = [], a = Object.values(e.nodes).filter((s) => Ei(s.kind) || s.kind === "cycle").map((s) => s.id).sort();
  for (const s of a) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (i[s] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === s || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = s, l.push(d);
        for (const h of i[d] || []) u.push(h.target_id);
      }
    }
    l.length && r.push({ id: s, kind: e.nodes[s].kind, members: l, box: fC(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function hC(e, t, n, i, o, r = uC) {
  let a = 1 / 0, s = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = i[t], d = (p, v, g) => {
    const m = mn(e.nodes[p]);
    a = Math.min(a, v), s = Math.min(s, g), l = Math.max(l, v + m.width), c = Math.max(c, g + m.height);
  };
  u && d(t, u.x, u.y);
  for (const p of n) {
    if (p === o) continue;
    const v = i[p];
    v && d(p, v.x, v.y);
  }
  Number.isFinite(a) || (a = 0, s = 0, l = ko, c = Ro);
  const h = o && e.nodes[o] ? mn(e.nodes[o]) : null;
  return {
    x: a - r,
    y: s - r,
    width: Math.max(l - a + r * 2, h?.width || 0),
    height: Math.max(c - s + r * 2, h?.height || 0)
  };
}
function pC(e, t, n, i = { width: ko, height: Ro }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function Qh(e, t, n, i) {
  const { containers: o } = mr(e, n, i);
  let r = null;
  for (const a of o) {
    const s = a.box;
    t.x < s.x || t.x > s.x + s.width || t.y < s.y || t.y > s.y + s.height || (!r || s.width * s.height < r.box.width * r.box.height) && (r = a);
  }
  return r?.id ?? null;
}
function vC(e, t) {
  const n = new Map(t.map((r) => [r, /* @__PURE__ */ new Set()]));
  for (const r of Object.values(e.edges))
    !n.has(r.source_id) || !n.has(r.target_id) || (n.get(r.source_id)?.add(r.target_id), n.get(r.target_id)?.add(r.source_id));
  const i = /* @__PURE__ */ new Set(), o = [];
  for (const r of t) {
    if (i.has(r)) continue;
    const a = [], s = [r];
    for (i.add(r); s.length; ) {
      const l = s.pop();
      a.push(l);
      for (const c of n.get(l) || []) i.has(c) || (i.add(c), s.push(c));
    }
    o.push(a);
  }
  return o;
}
function ep(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = vC(e, i).map((p) => {
    const v = new Set(p), g = new Fc.graphlib.Graph();
    g.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), g.setDefaultEdgeLabel(() => ({}));
    for (const N of p) g.setNode(N, mn(e.nodes[N]));
    const m = /* @__PURE__ */ new Set();
    for (const N of Object.values(e.edges)) {
      if (!v.has(N.source_id) || !v.has(N.target_id)) continue;
      const F = `${N.source_id}->${N.target_id}`;
      m.has(F) || (m.add(F), g.setEdge(N.source_id, N.target_id));
    }
    Fc.layout(g);
    let b = 1 / 0, E = 1 / 0, y = -1 / 0, w = -1 / 0;
    const S = {};
    for (const N of p) {
      const F = g.node(N);
      if (!F) continue;
      const T = F.x - F.width / 2, O = F.y - F.height / 2;
      S[N] = { x: T, y: O }, b = Math.min(b, T), E = Math.min(E, O), y = Math.max(y, T + F.width), w = Math.max(w, O + F.height);
    }
    for (const N of Object.values(S))
      N.x -= b, N.y -= E;
    return { ids: p, local: S, width: y - b, height: w - E };
  }), a = Math.max(0.01, n?.minZoom || 1), s = Math.max(Bi, (n?.width || 1200) / a - 80), l = Math.max(Ro, (n?.height || 800) / a - 80), c = s <= Bi + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(s, l) * 0.04)));
  let u = 40, d = 40, h = 0;
  for (const p of r)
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
const mC = 200, gC = 120, yC = 420, wC = 280;
function bC(e) {
  const t = e.child_interface, n = t?.input_schema ?? e.input_schema, i = t?.output_schema ?? e.output_schema;
  if (!(n == null && i == null))
    return `${Bl(n)} → ${Bl(i)}`;
}
function tp(e, t, n = "TB", i, o = !1) {
  const r = [], a = Object.values(e.nodes), s = An(e, n), l = {};
  for (const v of Object.values(e.edges)) (l[v.source_id] ||= []).push(v);
  const c = Object.values(e.notes);
  c.forEach((v, g) => {
    if (v.kind !== "frame") return;
    const m = ys(e, v.id, g, {}), b = m.width || v.width || yC, E = m.height || v.height || wC;
    r.push({
      id: v.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${v.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: m.x, y: m.y },
      data: { text: v.text, kind: "frame", width: b, height: E, color: v.color },
      zIndex: 0,
      style: { width: `${b}px`, height: `${E}px` }
    });
  });
  const { containers: u } = mr(e, s, l);
  for (const v of u) {
    const g = e.nodes[v.id];
    r.push({
      id: `__box_${v.id}`,
      type: "wfContainer",
      position: { x: v.box.x, y: v.box.y },
      class: "wf-container-node",
      data: {
        kind: v.kind,
        label: et(g.title, g.ref),
        icon: xi(v.kind).icon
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
  c.forEach((v, g) => {
    if (v.kind === "frame") return;
    const m = ys(e, v.id, g, {}), b = m.width || v.width || mC, E = m.height || v.height || gC;
    r.push({
      id: v.id,
      type: "wfNote",
      ariaLabel: `Note: ${v.text || "Empty note"}`,
      focusable: !0,
      position: { x: m.x, y: m.y },
      data: { text: v.text, kind: "note", width: b, height: E, color: v.color },
      zIndex: 0,
      style: { width: `${b}px`, height: `${E}px` }
    });
  });
  const d = {};
  a.forEach((v) => {
    const g = xi(v.kind, v.ref), m = s[v.id], b = Os(v.kind) ? v.kind : void 0, E = !!b || v.pinned === !0 || !!v.boundary, y = vr(v), w = Pn(v), S = pl(v), N = S && (l[v.id] || []).some((O) => ja(O.source_port)), F = et(v.title, v.ref), T = t?.node[v.id] || "idle";
    d[v.id] = _C(w, b, S), r.push({
      id: v.id,
      type: "wfNode",
      ariaLabel: `${g.label} step: ${F}${T === "idle" ? "" : `, status ${T}`}`,
      focusable: !0,
      position: { x: m.x, y: m.y },
      zIndex: 1,
      data: {
        kind: v.kind,
        kindLabel: g.label,
        title: F,
        ref: v.ref_label || v.ref || "",
        icon: v.icon || g.icon,
        hueVar: g.hueVar,
        runStatus: T,
        outPorts: w,
        failedPort: S,
        failedWired: N,
        pinned: E,
        boundaryRole: b,
        awaitingLabel: "Waiting",
        awaitingIcon: "tabler:hourglass",
        sub: y ? bC(v) : void 0,
        issue: i?.get(v.id)
      }
    });
  });
  const h = new Set(a.map((v) => v.id)), p = [];
  for (const v of Object.values(e.edges)) {
    if (!h.has(v.source_id) || !h.has(v.target_id)) continue;
    const g = e.nodes[v.source_id], m = e.nodes[v.target_id], b = Rs(e, v), E = or(m), y = Ds(m, E), w = !v.transform && kS(b, E) === "needs-mapping", S = ES(v, E, b), N = et(g.title, g.ref), F = et(m.title, m.ref), T = ja(v.source_port) ? "Failed" : Pn(g).find((P) => P.id === (v.source_port || ""))?.label, O = `Connection from ${N}${T ? `, ${T} output` : ""} to ${F}`;
    p.push(kC(
      v,
      t,
      !o && w,
      o ? [] : S.unmappedRequired,
      n,
      {
        sources: d[v.source_id]?.sources,
        targets: d[v.target_id]?.targets
      },
      !o && y,
      O
    ));
  }
  return { flowNodes: r, flowEdges: p };
}
function _C(e, t, n = !1) {
  const i = t === "start" ? [] : ["in-top", "in-left"], o = e.length > 1 || (e[0]?.id ?? "") !== "", r = t !== "finish" && t !== "error", a = r ? o ? e.map((s) => s.id) : ["out-bottom", "out-right"] : [];
  return r && n && a.push(At.id), { sources: a, targets: i };
}
function qc(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function kC(e, t, n = !1, i = [], o = "TB", r, a = !1, s) {
  const l = t?.edge[e.id] === "active", c = t?.edge[e.id] === "done", u = ["wf-edge"];
  l ? u.push("wf-edge--active") : c ? u.push("wf-edge--done") : n && u.push("wf-edge--needs-map"), i.length && u.push("wf-edge--unmapped-required"), a && u.push("wf-edge--contract-unavailable");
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
      unmappedRequired: i,
      contractUnavailable: a,
      transform: e.transform || ""
    },
    class: u.join(" "),
    style: { strokeWidth: l ? 2 : 1.5 },
    markerEnd: { type: Pi.ArrowClosed, width: 14, height: 12 },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return d.sourceHandle = qc(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), d.targetHandle = qc(
    e.target_port,
    r?.targets,
    o === "LR" ? "in-left" : "in-top"
  ), d;
}
function Wi(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function EC(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function xC(e, t) {
  return Th(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function Uc(e, t) {
  const n = Wi(e.key), i = e.type || "any";
  return t.filter((o) => Wi(o.name) === n && ul(o.type, i));
}
function $C(e, t) {
  const n = Wi(e.key);
  return t.some((o) => Wi(o.name) === n) ? "type" : "none";
}
function SC(e, t) {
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
    why: EC({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function CC(e, t, n = "output") {
  const i = Do(t);
  if (!i.length || !Fn(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = xC(e, n), r = [], a = [];
  for (const l of i) {
    const c = Uc(l, o);
    if (c.length === 1) {
      a.push(SC(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : $C(l, o);
      r.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : Uc(l, o)).map((d) => d.expr)
      });
    }
  }
  if (r.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: r };
  if (!a.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const s = a.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: a, transform: vs(s), unresolved: [] };
}
function NC(e, t) {
  const n = e.nodes[t];
  return n ? nr(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function IC(e, t, n, i = yt) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [Ci(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const r = e.nodes[o.source_id];
    return !n.available || !r || !NC(e, r.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        Ci(o.id, { source_port: "failed", transform: "" })
      ],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  }
  if (n.kind === "condition") {
    const r = i(), a = i(), s = i(), l = [
      Ni(o.id),
      $i({
        id: r,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      Si({
        id: a,
        source_id: o.source_id,
        target_id: r,
        source_port: o.source_port
      }),
      Si({
        id: s,
        source_id: r,
        target_id: o.target_id,
        source_port: "true",
        target_port: o.target_port,
        transform: o.transform
      })
    ], c = e.positions[o.source_id], u = e.positions[o.target_id];
    return c && u && l.push(It(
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
function AC(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = An(e, n), { parentOf: a } = mr(e, r), s = t.sourceHandle === "body" ? i : a[i];
  if (!s || a[o] === s || Qh(e, r[o], r) === s) return null;
  const l = r[i];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function ws(e, t, n) {
  const i = e.nodes[t.source], o = e.nodes[t.target], r = Gu(t.sourceHandle) && i?.kind === "start" ? "out" : xn(t.sourceHandle), a = Gu(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : xn(t.targetHandle), s = {
    source: t.source,
    target: t.target,
    sourceHandle: r,
    targetHandle: a
  };
  if (!Uh(s, Object.values(e.edges))) return null;
  const l = yt(), c = [Si({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: a
  })], u = AC(e, t, n);
  u && c.push(It(t.target, u.x, u.y));
  const d = e.nodes[t.source], h = e.nodes[t.target], p = Rs(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let v = or(h);
  const g = rg(p, h);
  g && h && (c.push(jd(h.id, { config: { ...h.config || {}, output_schema: g } })), v = g);
  const m = CC(p, v, "output"), b = d ? nr(d.kind, d.ref) : [], E = !!d && b.some((w) => w.id === "failed");
  let y = g ? "adopt-finish" : Ds(h, v) ? "contract-unavailable" : "plain";
  return !g && y !== "contract-unavailable" && m.status === "auto" ? (c.push(Ci(l, { transform: m.transform })), y = "auto") : !g && y !== "contract-unavailable" && m.status === "ambiguous" && (y = "ambiguous"), { edgeId: l, cmds: c, action: y, result: m, sourceId: t.source, targetId: t.target, sourceSchema: p, targetSchema: v, sourceFailureAvailable: E };
}
function TC(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const a = { ...e }, s = [...i, Ni(t)];
  Hi(a, s);
  const l = a.nodes[n];
  if (!l || Os(l.kind)) return null;
  const c = ws(a, {
    source: r.source_id,
    sourceHandle: r.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  Hi(a, c.cmds);
  const u = ws(a, {
    source: n,
    sourceHandle: cC(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return u ? [...s, ...c.cmds, ...u.cmds] : null;
}
function MC(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, a = j(null), s = j(""), l = j(null), c = j(null), u = Ts(/* @__PURE__ */ new Map()), d = j(0);
  function h() {
    d.value++;
  }
  function p() {
    return { stroke: a.value === "error" ? "var(--wf-danger)" : a.value === "warn" ? "var(--wf-amber)" : a.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function v(I) {
    if (!Uh(I, Object.values(t.doc.edges)))
      return a.value = "error", s.value = I.source && I.source === I.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const H = t.doc.nodes[I.target || ""], _ = Rs(t.doc, { source_id: I.source || "", source_port: I.sourceHandle || void 0 }), $ = or(H);
    if (Ds(H, $))
      return a.value = "warn", s.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const k = fl(_, $);
    return k.status === "error" ? (a.value = "warn", s.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (a.value = k.status, s.value = "", k.status);
  }
  function g(I) {
    return "id" in I ? !0 : r.value ? !1 : v(I) !== "error";
  }
  function m() {
    a.value = null, s.value = "", l.value = null;
  }
  function b(I) {
    if (m(), r.value) return;
    const H = ws(t.doc, I, o.value);
    H && (u.clear(), c.value = null, n(H.cmds), H.action === "auto" ? (u.set(H.edgeId, { id: H.edgeId, sourceId: H.sourceId, targetId: H.targetId, result: H.result }), c.value = null, h()) : H.action === "ambiguous" ? (c.value = {
      id: H.edgeId,
      sourceId: H.sourceId,
      targetId: H.targetId,
      sourceSchema: H.sourceSchema,
      targetSchema: H.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: H.sourceFailureAvailable,
      unresolved: H.result.unresolved
    }, h()) : (H.action === "plain" || H.action === "contract-unavailable") && i("edge", H.edgeId));
  }
  function E() {
    c.value = null, h();
  }
  function y() {
    const I = !!c.value || u.size > 0;
    c.value = null, u.clear(), I && h();
  }
  function w(I) {
    const H = c.value;
    if (!H) return;
    const _ = IC(t.doc, H, I);
    _ && (_.commands.length && n(_.commands, _.refit), _.select && i(_.select.kind, _.select.id), c.value = null, h());
  }
  function S() {
    const I = c.value;
    I && (i("edge", I.id), c.value = null, h());
  }
  function N(I) {
    u.delete(I) && h();
  }
  function F(I) {
    i("edge", I), u.delete(I) && h();
  }
  function T(I) {
    for (const H of [...u.keys()])
      I.has(H) || u.delete(H);
    c.value && !I.has(c.value.id) && (c.value = null);
  }
  function O(I) {
    for (const H of I) {
      const _ = String(H.id), $ = c.value?.id === _ ? "wf-edge--pending" : u.has(_) ? "wf-edge--auto" : "";
      if (!$) continue;
      const k = typeof H.class == "string" ? H.class : "";
      H.class = k ? `${k} ${$}` : $;
    }
  }
  function P() {
    m();
  }
  function V(I) {
    a.value && (l.value = { x: I.clientX, y: I.clientY });
  }
  return Ye(() => window.addEventListener("pointerup", m)), tt(() => window.removeEventListener("pointerup", m)), {
    connectStatus: a,
    connectMessage: s,
    connectXY: l,
    connectLineStyle: p,
    isValidConnection: g,
    resetConnectHint: m,
    onConnect: b,
    onConnectEnd: P,
    onCanvasMouseMove: V,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: E,
    clearIntentOverlays: y,
    acceptPending: w,
    openPendingMapper: S,
    dismissAutoMapped: N,
    openAutoMapped: F,
    pruneIntent: T,
    decorateEdges: O
  };
}
const vl = 28, np = 8;
function OC(e, t = vl, n = np) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const op = 64;
function RC(e, t, n = op) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function DC(e, t, n = vl, i = op, o = 40) {
  let r = { x: e.x, y: e.y }, a = 0;
  for (; a < o && t.some((s) => RC(r, s, i)); )
    r = { x: r.x + n, y: r.y + n }, a++;
  return r;
}
function PC(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function LC(e, t, n, i = vl, o = 20, r = 24) {
  const a = (s) => !n.some((l) => PC({ ...s, ...t }, l, o));
  if (a(e)) return { ...e };
  for (let s = 1; s <= r; s++) {
    const l = s * i, u = [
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
  return { x: e.x + r * i, y: e.y + r * i };
}
function VC(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function zC(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: a, screenToFlowCoordinate: s } = e, l = j(null);
  function c() {
    try {
      const w = a(), S = l.value?.getBoundingClientRect(), N = S ? S.width / 2 : 400, F = S ? S.height / 2 : 260;
      return { x: Math.round((N - w.x) / w.zoom), y: Math.round((F - w.y) / w.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = j(0);
  function d() {
    return Object.values(An(t.doc, n.value));
  }
  function h(w = An(t.doc, n.value)) {
    return Object.entries(w).flatMap(([S, N]) => {
      const F = t.doc.nodes[S];
      if (!F) return [];
      const T = mn(F);
      return [{ x: N.x, y: N.y, width: T.width, height: T.height }];
    });
  }
  function p() {
    const w = c(), { dx: S, dy: N } = OC(u.value);
    return u.value = (u.value + 1) % np, DC({ x: w.x + S, y: w.y + N }, d());
  }
  function v(w, S, N = {}) {
    const F = S ? (u.value = 0, S) : p(), T = yt(), O = [
      $i({
        id: T,
        kind: w.kind,
        title: w.title,
        ref: w.ref
      }),
      It(T, F.x, F.y)
    ], V = (N.edge ? TC(t.doc, N.edge, T, O, n.value) : null) ?? (N.bodyParent ? [...O, Si({ id: yt(), source_id: N.bodyParent, target_id: T, source_port: "body" })] : O);
    return i(V), o("node", T), T;
  }
  function g(w) {
    const S = w ? (u.value = 0, w) : p(), N = yt();
    i([Gl({ id: N, text: "" }), It(N, S.x, S.y)]), o("note", N);
  }
  function m(w) {
    const S = w ? (u.value = 0, w) : p(), N = yt();
    i([
      Gl({ id: N, text: "Frame", kind: "frame", color: "slate" }),
      It(N, S.x, S.y, 420, 280)
    ]), o("note", N);
  }
  Qt(xh, (w, S, N, F, T) => {
    t.recordLayoutEcho(w, S, N), i([It(w, S, N, F, T)]);
  });
  function E(w) {
    w.preventDefault();
    const S = w.dataTransfer?.getData("application/wf-item");
    if (!S) return;
    let N = { x: 200, y: 160 };
    try {
      N = s({ x: w.clientX, y: w.clientY });
    } catch {
    }
    if (S === "note:new") {
      g(N);
      return;
    }
    if (S === "frame:new") {
      m(N);
      return;
    }
    const F = r.value.find((I) => I.paletteId === S);
    if (!F) return;
    const T = An(t.doc, n.value), O = Qh(t.doc, N, T), P = mn({ kind: F.kind, title: F.title }), V = O ? N : LC(N, P, h(T));
    v(F, V, { edge: VC(w.target) ?? void 0, bodyParent: O || void 0 });
  }
  function y(w) {
    w.preventDefault(), w.dataTransfer && (w.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: v, placeNote: g, placeFrame: m, onDrop: E, onDragOver: y };
}
const BC = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function ip(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && BC.has(n.toUpperCase());
}
function FC(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : ip(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function HC(e) {
  const { deleteSelection: t, runHistory: n, paletteOpen: i, hasSelection: o, clearSelection: r, fit: a, zoomSelection: s } = e, l = j(null);
  function c(p) {
    p.preventDefault(), p.stopPropagation();
  }
  function u(p) {
    return p.composedPath().some((v) => {
      const g = v;
      return typeof g.getAttribute == "function" && g.getAttribute("role") === "dialog";
    });
  }
  function d() {
    Ve(() => {
      l.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function h(p) {
    if (u(p)) return;
    if (ip(p.target)) {
      p.key === "Escape" && (p.target.blur?.(), c(p));
      return;
    }
    const v = FC({ key: p.key, ctrlKey: p.ctrlKey, metaKey: p.metaKey, shiftKey: p.shiftKey, target: p.target });
    v === "delete" ? (c(p), t()) : v === "undo" ? (c(p), n("undo")) : v === "redo" ? (c(p), n("redo")) : v === "palette" ? (c(p), i.value = !0, d()) : v === "fit" ? a && (c(p), a()) : v === "zoom-selection" ? s && o.value && (c(p), s()) : v === "escape" && o.value && (c(p), r());
  }
  return { rootEl: l, onKeyDown: h, focusPaletteSearch: d };
}
function qC(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: a, rebuild: s, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, h = j(null);
  let p = !1;
  function v() {
    h.value = null, r.value = null, a.value = [], o.value = Pd(), l(), s();
  }
  async function g() {
    const X = h.value;
    if (!(!X || p)) {
      p = !0;
      try {
        const { run: oe, nodes: le, errorRouted: he } = await Nr(n, X);
        if (h.value !== X) return;
        const _e = Eg(oe.status);
        o.value = Ir(t.doc, le, oe.status, he), s(), !_e && oe.status !== "completed" && (c.value = oe.error || `Run ${oe.status}.`);
      } catch (oe) {
        c.value = We(oe, "Couldn’t refresh this run.");
      } finally {
        p = !1;
      }
    }
  }
  const m = [];
  try {
    const X = _i(`kickside.thread.${n}`, (le) => {
      _g(le, n) && g();
    });
    typeof X == "function" && m.push(X);
    const oe = _i("@visibility", (le) => {
      le === !0 && g();
    });
    typeof oe == "function" && m.push(oe);
  } catch {
  }
  const b = j(!1), E = j([]), y = j(!1), w = j("");
  async function S() {
    y.value = !0, w.value = "";
    try {
      E.value = await Dd(n, 20);
    } catch (X) {
      w.value = We(X, "Couldn’t load runs.");
    } finally {
      y.value = !1;
    }
  }
  function N() {
    b.value = !b.value, b.value && (T.value = !1, d.value = !1, S());
  }
  async function F(X) {
    b.value = !1, v(), r.value = X, u.value = !0;
    try {
      const { run: oe, nodes: le, errorRouted: he } = await Nr(n, X.run_id);
      if (r.value?.run_id !== X.run_id) return;
      r.value = oe, a.value = le, o.value = Ir(t.doc, le, oe.status, he), s();
    } catch (oe) {
      c.value = We(oe, "Couldn’t load this run.");
    }
  }
  const T = j(!1), O = j(!1), P = j({}), V = j(0), I = j(""), H = j(!0), _ = W(() => {
    i.value;
    const X = kg(t.doc);
    return X && t.doc.nodes[X] || null;
  }), $ = W(() => {
    const X = _.value;
    return X ? (X.config || {}).input_schema ?? X.input_schema : void 0;
  });
  function k(X) {
    if (!X || typeof X != "object") return !1;
    const oe = X.properties;
    return !!oe && typeof oe == "object" && Object.keys(oe).length > 0;
  }
  const A = W(() => k($.value)), B = W(() => !O.value && H.value);
  function q(X) {
    r.value && v(), b.value = !1, d.value = !1, c.value = "", I.value = "", P.value = X, H.value = !0, V.value++, T.value = !0;
  }
  function U() {
    if (o.value.active) {
      v();
      return;
    }
    q({});
  }
  function ne() {
    T.value = !1;
  }
  async function ce(X) {
    let oe = {};
    try {
      const le = await Nr(n, X.run_id);
      le.input && (oe = le.input);
    } catch {
    }
    q(oe);
  }
  function G(X) {
    P.value = X || {};
  }
  function Q(X) {
    H.value = X;
  }
  async function K() {
    const X = {};
    X.input = P.value || {}, I.value = "", O.value = !0;
    try {
      h.value = await xg(n, X), o.value = Ir(t.doc, [], "running"), T.value = !1, s(), await g();
    } catch (oe) {
      I.value = We(oe, "Couldn’t start the run.");
    } finally {
      O.value = !1;
    }
  }
  return tt(() => {
    for (const X of m) X();
  }), {
    runId: h,
    runsOpen: b,
    runRows: E,
    runsLoading: y,
    runsError: w,
    simOpen: T,
    simBusy: O,
    simInput: P,
    simInputKey: V,
    simError: I,
    simInputValid: H,
    startInputSchema: $,
    startHasFields: A,
    canRunSimulate: B,
    stopRun: v,
    loadRuns: S,
    toggleRuns: N,
    viewRun: F,
    openSim: U,
    closeSim: ne,
    rerunSameInput: ce,
    onSimInput: G,
    onSimValid: Q,
    runSimulate: K
  };
}
function UC(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: i, hasSelection: o, viewingRun: r, reframe: a } = e, s = j(!1), l = j(!1), c = W(() => n.value && (o.value || !!r.value));
  let u = null, d = 0, h = !1;
  function p() {
    const E = ++d;
    Ve(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      E === d && a();
    })));
  }
  function v() {
    const E = !i.value;
    E && s.value && c.value && (n.value = !1), i.value = E;
  }
  function g() {
    s.value && (i.value = !1), n.value = !0;
  }
  function m() {
    n.value = !1;
  }
  async function b() {
    return !s.value || !i.value ? !1 : (h = !0, i.value = !1, await Ve(), await new Promise((E) => requestAnimationFrame(() => requestAnimationFrame(() => E()))), h = !1, !0);
  }
  return ke([s, c], ([E, y], w) => {
    E && y && i.value && (i.value = !1), w && w[1] !== y && p();
  }), ke(i, (E, y) => {
    E && s.value && c.value && (n.value = !1), E !== y && !h && p();
  }), Ye(() => {
    const E = t.value;
    if (!E || typeof ResizeObserver > "u") return;
    const y = (w) => {
      w <= 0 || (s.value = w <= 1180, l.value = w <= 640);
    };
    y(E.getBoundingClientRect().width), u = new ResizeObserver((w) => y(w[0]?.contentRect.width || 0)), u.observe(E);
  }), tt(() => {
    u?.disconnect(), u = null;
  }), { compact: s, narrow: l, inspectorVisible: c, togglePalette: v, openInspector: g, closeInspector: m, prepareCanvasAction: b };
}
const rp = 0.7;
function ap(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: rp / i, maxZoom: 1 / i, duration: e };
}
function WC(e) {
  const t = j(null), n = j(null), i = j(null), o = W(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = W(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), a = W(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), s = W(() => !!(o.value || r.value || a.value));
  function l(S, N) {
    t.value = S === "node" ? N : null, n.value = S === "edge" ? N : null, i.value = S === "note" ? N : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, i.value = null;
  }
  function u(S) {
    if (S.node.type === "wfContainer") return;
    const N = S.node.type === "wfNote" || S.node.type === "wfFrame";
    if (e.readOnly()) {
      N || l("node", S.node.id);
      return;
    }
    l(N ? "note" : "node", S.node.id);
  }
  function d(S) {
    e.readOnly() || l("edge", S.edge.id);
  }
  function h(S) {
    o.value && e.apply([jd(o.value.id, S)]);
  }
  function p(S) {
    r.value && e.apply([Ci(r.value.id, S)]);
  }
  function v(S) {
    a.value && e.apply([vy(a.value.id, S)]);
  }
  function g(S) {
    return S ? S.kind === "start" || S.kind === "finish" || S.kind === "error" || S.pinned === !0 || !!S.boundary : !1;
  }
  function m() {
    const S = o.value;
    if (S) {
      if (g(S)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(S, () => {
        e.readOnly() || !e.doc().nodes[S.id] || (t.value === S.id && c(), e.apply([py(S.id)]));
      });
    }
  }
  function b() {
    const S = r.value;
    S && (c(), e.apply([Ni(S.id)]));
  }
  function E(S) {
    e.readOnly() || !e.doc().edges[S] || (n.value === S && c(), e.apply([Ni(S)]));
  }
  function y() {
    const S = a.value;
    S && (c(), e.apply([my(S.id)]));
  }
  function w() {
    e.readOnly() || (r.value ? b() : a.value ? y() : o.value && m());
  }
  return {
    selectedNodeId: t,
    selectedEdgeId: n,
    selectedNoteId: i,
    selectedNode: o,
    selectedEdge: r,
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
    removeSelectedEdge: b,
    removeEdge: E,
    removeSelectedNote: y,
    deleteSelection: w
  };
}
function YC() {
  const e = j(!0), t = j(!0), n = j(!1), i = j(!1), o = j(!1), r = j(null);
  return {
    panelOpen: e,
    paletteOpen: t,
    historyOpen: n,
    addTriggerOpen: i,
    shareOpen: o,
    shareHost: r
  };
}
function Yi(e) {
  return e === "combine";
}
function ml(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function GC(e) {
  return ml(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function jC(e, t) {
  return GC(t);
}
function XC(e) {
  return ml(e).output_mode === "array" ? "array" : "object";
}
function KC(e, t, n) {
  return { kind: "combine", config: { ...ml(e), mode: t, output_mode: n } };
}
function ZC(e, t) {
  const n = e.nodes[t];
  if (!n || !Yi(n.kind)) return null;
  const i = Object.values(e.edges).filter((a) => a.target_id === t);
  if (i.length < 2) return null;
  let o = null;
  const r = /* @__PURE__ */ new Set();
  for (const a of i) {
    const s = e.nodes[a.source_id];
    if (!s || s.kind !== "branch") return null;
    const l = a.source_port;
    if (l !== "true" && l !== "false") return null;
    if (o === null) o = a.source_id;
    else if (o !== a.source_id) return null;
    r.add(l);
  }
  return o && r.has("true") && r.has("false") ? o : null;
}
function JC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function QC(e) {
  const {
    engine: t,
    revision: n,
    selectedNode: i,
    selectedEdge: o,
    runState: r,
    viewingRun: a,
    error: s,
    loading: l,
    panelOpen: c,
    select: u
  } = e, d = W(() => {
    n.value;
    const _ = o.value;
    if (_)
      return ja(_.source_port) ? ag : Fl(t.doc.nodes[_.source_id]);
  }), h = W(() => {
    n.value;
    const _ = o.value;
    return _ ? or(t.doc.nodes[_.target_id], d.value) : void 0;
  }), p = W(() => {
    n.value;
    const _ = o.value, $ = _ ? t.doc.nodes[_.source_id] : null;
    return $ ? et($.title, $.ref) : "";
  }), v = W(() => {
    n.value;
    const _ = o.value, $ = _ ? t.doc.nodes[_.target_id] : null;
    return $ ? et($.title, $.ref) : "";
  }), g = W(() => {
    n.value;
    const _ = i.value;
    if (!_) return;
    const $ = Object.values(t.doc.edges).filter((k) => k.target_id === _.id);
    if ($.length === 1)
      return Fl(t.doc.nodes[$[0].source_id]);
  }), m = W(() => {
    n.value;
    const _ = i.value;
    if (!_) return null;
    const $ = ZC(t.doc, _.id);
    if (!$) return null;
    const k = t.doc.nodes[$];
    return et(k?.title, k?.ref) || "a Condition";
  }), b = W(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), E = W(() => {
    n.value;
    const _ = r.value.node;
    for (const $ of Object.keys(t.doc.nodes))
      if (_[$] === "failed") return t.doc.nodes[$] || null;
    return null;
  }), y = W(() => {
    const _ = E.value;
    return _ ? et(_.title, _.ref) || "A step" : "";
  }), w = W(() => ql(a.value?.error)), S = W(() => w.value.generic ? "" : w.value.message), N = W(() => ql(s.value));
  function F() {
    const _ = E.value;
    _ && (u("node", _.id), c.value = !0);
  }
  const T = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function O(_, $) {
    return `${_} ${$}${_ === 1 ? "" : "s"}`;
  }
  const P = W(() => `${O(T.value.nodes, "step")} · ${O(T.value.edges, "connection")}`), V = W(() => (n.value, t.doc.canUndo)), I = W(() => (n.value, t.doc.canRedo)), H = W(() => (n.value, !l.value && T.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: h,
    selectedEdgeSourceTitle: p,
    selectedEdgeTargetTitle: v,
    selectedNodeUpstream: g,
    selectedCombineConflict: m,
    selectedRunStatus: b,
    failedNode: E,
    failedNodeTitle: y,
    failedReason: S,
    runErrorView: w,
    errorView: N,
    openFailedDetails: F,
    counts: T,
    countLabel: P,
    canUndo: V,
    canRedo: I,
    isEmpty: H
  };
}
const eN = "Set a value or make it an input.", Wc = {
  node_config_missing: `This step is missing required configuration. ${eN}`,
  branch_predicate_missing: "Set the condition."
};
function tN(e) {
  if (e.code === "branch_predicate_missing") return Wc.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : Wc[e.code] || "This step isn’t ready to publish yet.";
}
function nN(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function oN(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function iN(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: a, publishIssues: s, rebuild: l, select: c } = e, u = j(!1), d = j(0), h = j(!1);
  async function p() {
    try {
      const b = await Fd(n);
      d.value = b.reduce((E, y) => Math.max(E, y.version), 0);
    } catch {
    }
  }
  async function v() {
    if (!(!d.value || h.value)) {
      h.value = !0, o.value = "";
      try {
        const b = await Wd(n);
        qs(Zd(b.title), b);
      } catch (b) {
        o.value = We(b, "Couldn’t export this Workflow.");
      } finally {
        h.value = !1;
      }
    }
  }
  const g = W(() => (i.value, t.doc.definitionEditSeq));
  async function m() {
    a.value = !1, u.value = !0, o.value = "", r.value = "";
    try {
      const b = await Og(n);
      s.value.size && (s.value = /* @__PURE__ */ new Map(), l()), b.version && (d.value = Math.max(d.value, b.version)), r.value = b.version ? `Published version ${b.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", b.version && e.published?.(b.version);
    } catch (b) {
      o.value = We(b, "Couldn’t publish this Workflow.");
      const E = /* @__PURE__ */ new Map();
      if (b instanceof Rg) {
        for (const [w, S] of oN(b.issues)) E.set(w, tN(S[0]));
        const y = nN(b.issues);
        y && t.doc.nodes[y] && c("node", y);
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
    definitionEditSeq: g,
    doPublish: m
  };
}
const rN = "kickside-automation-manager", aN = "Triggers", sN = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", bs = "Publish this Workflow before adding a trigger";
function sp(e) {
  return Number.isFinite(e) && e > 0;
}
function lN(e, t) {
  return {
    tag: rN,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function uN(e) {
  const {
    workflowId: t,
    shareOpen: n,
    shareHost: i,
    historyOpen: o,
    addTriggerOpen: r,
    runsOpen: a,
    simOpen: s,
    publishedVersion: l,
    error: c,
    clearIntentOverlays: u,
    rememberOverlayInvoker: d,
    restoreOverlayFocusFallback: h,
    openRunDialog: p,
    closeSim: v,
    toggleRunsPanel: g
  } = e;
  async function m(P = null) {
    u(), d(P), n.value = !0, await Ve(), i.value && await Jd(i.value, t, "Workflow", b);
  }
  function b() {
    n.value = !1, h();
  }
  function E(P = null) {
    u(), o.value || d(P), o.value = !o.value, o.value && (a.value = !1, s.value = !1);
  }
  function y() {
    o.value = !1, h();
  }
  function w(P = null) {
    if (!sp(l.value)) {
      c.value = `${bs}.`;
      return;
    }
    u(), d(P), r.value = !0, o.value = !1, a.value = !1, s.value = !1;
  }
  function S() {
    r.value = !1, h();
  }
  function N(P = null) {
    u(), d(P), p();
  }
  function F() {
    v(), h();
  }
  function T(P = null) {
    u(), a.value || d(P), g();
  }
  function O() {
    a.value = !1, h();
  }
  return {
    openShare: m,
    closeShare: b,
    toggleHistory: E,
    closeHistory: y,
    openAddTrigger: w,
    closeAddTrigger: S,
    openSim: N,
    closeRunDialog: F,
    toggleRuns: T,
    closeRuns: O
  };
}
function cN(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: a, fitView: s, canvasFitOptions: l } = e;
  function c(p) {
    const v = p.nodes?.length ? p.nodes : [p.node], g = An(t.doc, n.value), { parentOf: m, containers: b } = mr(t.doc, g), E = [];
    for (const y of v) {
      if (!y) continue;
      let { x: w, y: S } = y.position;
      const N = m[String(y.id)];
      if (N) {
        const F = b.find((T) => T.id === N);
        if (F) {
          const T = hC(t.doc, N, F.members, g, String(y.id)), O = t.doc.nodes[String(y.id)];
          ({ x: w, y: S } = pC(w, S, T, O ? mn(O) : void 0));
        }
      }
      t.recordLayoutEcho(String(y.id), w, S), E.push(It(String(y.id), w, S));
    }
    r(E);
  }
  async function u(p = t.doc.direction) {
    if (i.value) return;
    await a();
    const v = o.value?.getBoundingClientRect(), g = ep(t.doc, p, v ? {
      width: v.width,
      height: v.height,
      minZoom: rp
    } : void 0), m = Object.entries(g).map(([b, E]) => It(b, E.x, E.y));
    p !== t.doc.direction && m.unshift(gy(p)), m.length && await r(m, !0);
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
function dN(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? et(n.title, n.ref) : "Missing source step", r = i ? et(i.title, i.ref) : "Missing destination step", a = t.source_port ? t.source_port === At.id ? At.label : (n ? Pn(n).find((s) => s.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${a} to ${r}`
    };
  });
}
function fN(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: a, onConnect: s } = e, l = j(!1), c = W(() => {
    n.value;
    const m = [];
    for (const b of Object.values(t.doc.nodes)) {
      if (b.kind === "finish" || b.kind === "error") continue;
      const E = et(b.title, b.ref), y = Pn(b), w = y.length > 1 || (y[0]?.id ?? "") !== "";
      for (const S of y) {
        const N = w ? S.id : i.value === "LR" ? "out-right" : "out-bottom";
        m.push({
          key: JSON.stringify([b.id, N]),
          nodeId: b.id,
          handle: N,
          label: `${E} — ${S.label || "Output"}`
        });
      }
      pl(b) && m.push({
        key: JSON.stringify([b.id, At.id]),
        nodeId: b.id,
        handle: At.id,
        label: `${E} — ${At.label}`
      });
    }
    return m;
  }), u = W(() => (n.value, Object.values(t.doc.nodes).filter((m) => m.kind !== "start").map((m) => ({ nodeId: m.id, label: et(m.title, m.ref) })))), d = W(() => (n.value, dN(t.doc))), h = W(() => i.value === "LR" ? "in-left" : "in-top");
  function p(m = null) {
    o(), r(m), l.value = !0;
  }
  function v() {
    l.value = !1, a();
  }
  function g(m) {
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
    createConnection: g
  };
}
function hN(e) {
  const {
    viewingRun: t,
    paletteOpen: n,
    screenToFlowCoordinate: i,
    placeItem: o,
    placeNote: r,
    placeFrame: a,
    focusPaletteSearch: s,
    onConnect: l,
    settleConnectHint: c
  } = e, u = j(null), d = j(null);
  let h = null, p = !1;
  function v(V) {
    t.value || (V.preventDefault(), V.stopPropagation(), u.value = { x: V.clientX, y: V.clientY });
  }
  function g(V) {
    v(V);
  }
  function m(V) {
    V.event instanceof MouseEvent && (V.node.type === "wfFrame" || V.node.type === "wfNote") && v(V.event);
  }
  function b() {
    u.value = null;
  }
  function E() {
    const V = u.value;
    if (!V) return { x: 0, y: 0 };
    const I = i({ x: V.x, y: V.y });
    return { x: Math.round(I.x), y: Math.round(I.y) };
  }
  function y() {
    b(), n.value = !0, s();
  }
  function w() {
    const V = E();
    b(), r(V);
  }
  function S() {
    const V = E();
    b(), a(V);
  }
  function N(V) {
    p = !1, h = V?.nodeId && V?.handleType === "source" ? { node: V.nodeId, handle: V.handleId ?? void 0 } : null;
  }
  function F(V) {
    p = !0, l(V);
  }
  function T(V) {
    c();
    const I = h;
    if (h = null, p || !I || t.value || !(V instanceof MouseEvent)) return;
    const H = V.target;
    !H || !H.classList.contains("vue-flow__pane") || (d.value = { x: V.clientX, y: V.clientY, source: I.node, sourceHandle: I.handle });
  }
  function O() {
    d.value = null;
  }
  function P(V) {
    const I = d.value;
    if (!I) return;
    O();
    const H = i({ x: I.x, y: I.y }), _ = o(V, { x: Math.round(H.x), y: Math.round(H.y) });
    l({ source: I.source, sourceHandle: I.sourceHandle ?? null, target: _, targetHandle: null });
  }
  return {
    paneMenu: u,
    openPaneMenu: v,
    onPaneContextMenu: g,
    onNodeContextMenu: m,
    closePaneMenu: b,
    menuAddStep: y,
    menuAddNote: w,
    menuAddFrame: S,
    dropPicker: d,
    onConnectStart: N,
    onConnect: F,
    onConnectEnd: T,
    closeDropPicker: O,
    dropPickerPick: P
  };
}
function Yc(e, t, n, i, o = 12, r = 14) {
  const a = t.left + n / 2 + o, s = t.right - n / 2 - o, l = a <= s ? Math.min(Math.max(e.left, a), s) : (t.left + t.right) / 2, c = t.top + i + r + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function pN(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function vN(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function mN(e, t, n, i, o, r = 12, a = 14) {
  const s = [e];
  for (const u of o)
    s.push(
      { left: e.left, top: u.top - r },
      { left: e.left, top: u.bottom + i + a + r },
      { left: u.left - n / 2 - r, top: e.top },
      { left: u.right + n / 2 + r, top: e.top }
    );
  let l = Yc(s[0], t, n, i, r, a), c = Number.POSITIVE_INFINITY;
  for (const u of s) {
    const d = Yc(u, t, n, i, r, a), h = pN(d, n, i, a), p = o.reduce((m, b) => m + vN(h, b), 0), v = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, g = p * 1e6 + v;
    g < c && (l = d, c = g);
  }
  return l;
}
function gN(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function yN(e) {
  const {
    engine: t,
    flowNodes: n,
    canvasEl: i,
    findNode: o,
    getViewport: r,
    revision: a,
    viewportRevision: s,
    intentRevision: l,
    pendingEdge: c,
    autoMapped: u,
    connectXY: d,
    rebuild: h
  } = e, p = j(null), v = Ts(/* @__PURE__ */ new Map()), g = j(0);
  ke(l, () => {
    for (const O of [...v.keys()]) u.has(O) || v.delete(O);
    c.value || (p.value = null), h();
  }), ke(() => c.value?.id, () => {
    p.value = null;
  });
  function m(O, P) {
    return !!O && Math.abs(O.width - P.width) < 0.5 && Math.abs(O.height - P.height) < 0.5;
  }
  function b(O) {
    m(p.value, O) || (p.value = O, g.value++);
  }
  function E(O, P) {
    m(v.get(O), P) || (v.set(O, P), g.value++);
  }
  function y(O) {
    const P = o(O);
    if (!P) return null;
    const V = P.computedPosition || P.position, I = P.dimensions || { width: 180, height: 64 };
    return V ? { x: V.x + (I.width || 180) / 2, y: V.y + (I.height || 64) / 2 } : null;
  }
  function w(O) {
    const P = r();
    return n.value.flatMap((V) => {
      const I = o(V.id);
      if (!I) return [];
      const H = I.computedPosition || I.position, _ = I.dimensions || { width: 180, height: 64 };
      if (!H) return [];
      const $ = O.left + P.x + H.x * P.zoom, k = O.top + P.y + H.y * P.zoom;
      return [{
        left: $,
        top: k,
        right: $ + (_.width || 180) * P.zoom,
        bottom: k + (_.height || 64) * P.zoom
      }];
    });
  }
  function S(O, P, V) {
    const I = y(O), H = y(P);
    if (!I || !H) return null;
    const _ = i.value?.getBoundingClientRect(), $ = r(), k = (I.x + H.x) / 2, A = (I.y + H.y) / 2, B = { left: (_?.left || 0) + $.x + k * $.zoom, top: (_?.top || 0) + $.y + A * $.zoom };
    return _ ? {
      ...mN(B, _, V.width, V.height, w(_)),
      maxHeight: Math.max(80, _.height - 24)
    } : { ...B, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const N = W(() => {
    a.value, s.value, l.value, g.value;
    const O = c.value;
    return O ? S(O.sourceId, O.targetId, p.value || { width: 300, height: 1 }) : null;
  }), F = W(() => {
    a.value, s.value, l.value, g.value;
    const O = [];
    for (const P of u.values()) {
      if (!t.doc.edges[P.id]) continue;
      const V = v.get(P.id), I = S(P.sourceId, P.targetId, V || { width: 300, height: 1 });
      I && O.push({ id: P.id, entry: P, left: I.left, top: I.top, maxHeight: I.maxHeight, placed: !!V });
    }
    return O;
  }), T = W(() => d.value ? gN(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: p,
    autoOverlaySizes: v,
    pendingAnchor: N,
    autoMapAnchored: F,
    connectHintPosition: T,
    measurePending: b,
    measureAuto: E
  };
}
function wN(e) {
  return Array.isArray(e) ? e : [];
}
function Je(e) {
  if (e == null) return "";
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e;
    return Je(t.message ?? t.error ?? t.code);
  }
  return "";
}
async function bN(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", a = (await Bn.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (a && a.success === !1) return { rows: [], error: Je(a.error) || `${e} failed` };
      n.push(...wN(a?.[t]));
      const s = a?.next_offset;
      if (s != null && (typeof s != "number" || !Number.isSafeInteger(s) || s <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = s ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function _N(e) {
  return {
    id: Je(e.id),
    label: Je(e.label) || Je(e.id),
    category: e.category ? Je(e.category) : void 0,
    icon: e.icon ? Je(e.icon) : void 0,
    hue: e.hue ? Je(e.hue) : void 0,
    blurb: Je(e.blurb),
    waits: e.waits === !0,
    ports: Array.isArray(e.ports) ? e.ports.map((t) => ({
      id: Je(t.id),
      label: Je(t.label) || dl(Je(t.id)) || "Output",
      condition: t.condition != null ? Je(t.condition) : void 0,
      direction: t.direction != null ? Je(t.direction) : void 0,
      schema: t.schema
    })) : void 0,
    input_schema: e.input_schema,
    config_schema: e.config_schema,
    config_wc: e.config_wc ? Je(e.config_wc) : void 0,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    source_kind: Je(e.source_kind) === "tool" ? "tool" : "block",
    tool: e.tool === !0 || Je(e.source_kind) === "tool",
    public: e.public === !0,
    execution: e.execution
  };
}
function kN(e) {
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
const EN = [
  { paletteId: "logic:branch", kind: "branch", category: "Logic", title: Qe.branch.label, subtitle: "Choose a path from a condition", icon: Qe.branch.icon },
  { paletteId: "logic:combine", kind: "combine", category: "Logic", title: Qe.combine.label, subtitle: "Bring several paths back into one", icon: Qe.combine.icon },
  { paletteId: "logic:for-each", kind: "for_each", category: "Logic", title: Qe.for_each.label, subtitle: "Run the same steps once per array item", icon: Qe.for_each.icon },
  { paletteId: "logic:cycle", kind: "cycle", category: "Logic", title: Qe.cycle.label, subtitle: "Repeat while a condition holds", icon: Qe.cycle.icon },
  {
    paletteId: "flow:published",
    kind: "flow",
    category: "Workflows",
    title: Qe.flow.label,
    subtitle: "Compose an exact published Workflow",
    icon: Qe.flow.icon
  }
], xN = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: Qe.start.label, subtitle: "Declares the run input", icon: Qe.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: Qe.finish.label, subtitle: "Declares the successful output", icon: Qe.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: Qe.error.label, subtitle: "Declares the failed output", icon: Qe.error.icon }
], $N = 12;
function SN(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? dl(i) : "Other";
}
function CN(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = SN(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const NN = "Notes";
function IN(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const a of n) o.set(a, []);
  for (const a of e)
    i && !`${a.title} ${a.subtitle} ${a.ref || ""} ${a.kind} ${a.category}`.toLowerCase().includes(i) || (o.has(a.category) || (o.set(a.category, []), r.push(a.category)), o.get(a.category).push(a));
  return r.filter((a) => a === NN || (o.get(a)?.length ?? 0) > 0).map((a) => ({ cat: a, items: o.get(a) || [] }));
}
async function AN() {
  const e = await bN("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(_N).filter((i) => i.id && i.public === !0);
  return sg(t), { items: [
    ...xN,
    ...t.map(kN),
    ...EN
  ], errors: e.error ? [e.error] : [] };
}
function TN(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: a, loadPublishedState: s, rebuild: l } = e;
  async function c() {
    try {
      const d = await AN();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [We(d, "Couldn’t load Workflow steps.")];
    } finally {
      r.value = !1;
    }
    await a(!0), s();
  }
  kd(c);
  let u = [];
  Ye(() => {
    try {
      u.push(
        _i(`workflow.${t}`, (d) => {
          const h = d && typeof d == "object" ? d : {}, p = h.data && typeof h.data == "object" ? h.data : h;
          if (p.workflow_id && String(p.workflow_id) !== t) return;
          const v = Array.isArray(p.events) ? p.events : [];
          if (!v.length) return;
          const g = n.ingest(v);
          if (g.needsRefetch) {
            a();
            return;
          }
          g.changed && l();
        })
      );
    } catch {
    }
  }), tt(() => {
    for (const d of u)
      try {
        d();
      } catch {
      }
    u = [];
  });
}
var zt = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(zt || {});
const lp = function({ dimensions: e, size: t, color: n }) {
  return Pe("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, up = function({ radius: e, color: t }) {
  return Pe("circle", { cx: e, cy: e, r: e, fill: t });
};
zt.Lines + "", zt.Dots + "";
const MN = {
  [zt.Dots]: "#81818a",
  [zt.Lines]: "#eee"
}, ON = ["id", "x", "y", "width", "height", "patternTransform"], RN = {
  key: 2,
  height: "100",
  width: "100"
}, DN = ["fill"], PN = ["x", "y", "fill"], LN = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, cp = /* @__PURE__ */ ye({
  ...LN,
  props: {
    id: {},
    variant: { default: () => zt.Dots },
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
    const { id: t, viewport: n } = De(), i = W(() => {
      const a = n.value.zoom, [s, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [s * a || 1, l * a || 1], u = e.size * a, [d, h] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], p = [d * a || 1 + c[0] / 2, h * a || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: p,
        size: u
      };
    }), o = Ne(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = Ne(() => e.color || e.patternColor || MN[e.variant || zt.Dots]);
    return (a, s) => (x(), M("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Ue({
        height: `${a.height > 100 ? 100 : a.height}%`,
        width: `${a.width > 100 ? 100 : a.width}%`
      })
    }, [
      ze(a.$slots, "pattern-container", { id: o.value }, () => [
        C("pattern", {
          id: o.value,
          x: f(n).x % i.value.scaledGap[0],
          y: f(n).y % i.value.scaledGap[1],
          width: i.value.scaledGap[0],
          height: i.value.scaledGap[1],
          patternTransform: `translate(-${i.value.offset[0]},-${i.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          ze(a.$slots, "pattern", {}, () => [
            a.variant === f(zt).Lines ? (x(), se(f(lp), {
              key: 0,
              size: a.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : a.variant === f(zt).Dots ? (x(), se(f(up), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : J("", !0),
            a.bgColor ? (x(), M("svg", RN, [
              C("rect", {
                width: "100%",
                height: "100%",
                fill: a.bgColor
              }, null, 8, DN)
            ])) : J("", !0)
          ])
        ], 8, ON)
      ]),
      C("rect", {
        x: a.x,
        y: a.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, PN),
      ze(a.$slots, "default", { id: o.value })
    ], 4));
  }
}), VN = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, zN = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, BN = {
  type: "button",
  class: "vue-flow__controls-button"
};
function FN(e, t, n, i, o, r) {
  return x(), M("button", BN, [
    ze(e.$slots, "default")
  ]);
}
const ni = /* @__PURE__ */ zN(VN, [["render", FN]]), HN = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, qN = /* @__PURE__ */ C("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), UN = [
  qN
];
function WN(e, t) {
  return x(), M("svg", HN, UN);
}
const YN = { render: WN }, GN = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, jN = /* @__PURE__ */ C("path", { d: "M0 0h32v4.2H0z" }, null, -1), XN = [
  jN
];
function KN(e, t) {
  return x(), M("svg", GN, XN);
}
const ZN = { render: KN }, JN = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, QN = /* @__PURE__ */ C("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), e2 = [
  QN
];
function t2(e, t) {
  return x(), M("svg", JN, e2);
}
const n2 = { render: t2 }, o2 = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, i2 = /* @__PURE__ */ C("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), r2 = [
  i2
];
function a2(e, t) {
  return x(), M("svg", o2, r2);
}
const s2 = { render: a2 }, l2 = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, u2 = /* @__PURE__ */ C("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), c2 = [
  u2
];
function d2(e, t) {
  return x(), M("svg", l2, c2);
}
const f2 = { render: d2 }, h2 = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, p2 = /* @__PURE__ */ ye({
  ...h2,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => Af.BottomLeft }
  },
  emits: ["zoomIn", "zoomOut", "fitView", "interactionChange"],
  setup(e, { emit: t }) {
    const {
      nodesDraggable: n,
      nodesConnectable: i,
      elementsSelectable: o,
      setInteractive: r,
      zoomIn: a,
      zoomOut: s,
      fitView: l,
      viewport: c,
      minZoom: u,
      maxZoom: d
    } = De(), h = Ne(() => n.value || i.value || o.value), p = Ne(() => c.value.zoom <= u.value), v = Ne(() => c.value.zoom >= d.value);
    function g() {
      a(), t("zoomIn");
    }
    function m() {
      s(), t("zoomOut");
    }
    function b() {
      l(e.fitViewParams), t("fitView");
    }
    function E() {
      r(!h.value), t("interactionChange", !h.value);
    }
    return (y, w) => (x(), se(f(rh), {
      class: "vue-flow__controls",
      position: y.position
    }, {
      default: ie(() => [
        ze(y.$slots, "top"),
        y.showZoom ? (x(), M(fe, { key: 0 }, [
          ze(y.$slots, "control-zoom-in", {}, () => [
            z(ni, {
              class: "vue-flow__controls-zoomin",
              disabled: v.value,
              onClick: g
            }, {
              default: ie(() => [
                ze(y.$slots, "icon-zoom-in", {}, () => [
                  (x(), se(Zt(f(YN))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          ze(y.$slots, "control-zoom-out", {}, () => [
            z(ni, {
              class: "vue-flow__controls-zoomout",
              disabled: p.value,
              onClick: m
            }, {
              default: ie(() => [
                ze(y.$slots, "icon-zoom-out", {}, () => [
                  (x(), se(Zt(f(ZN))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : J("", !0),
        y.showFitView ? ze(y.$slots, "control-fit-view", { key: 1 }, () => [
          z(ni, {
            class: "vue-flow__controls-fitview",
            onClick: b
          }, {
            default: ie(() => [
              ze(y.$slots, "icon-fit-view", {}, () => [
                (x(), se(Zt(f(n2))))
              ])
            ]),
            _: 3
          })
        ]) : J("", !0),
        y.showInteractive ? ze(y.$slots, "control-interactive", { key: 2 }, () => [
          y.showInteractive ? (x(), se(ni, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: E
          }, {
            default: ie(() => [
              h.value ? ze(y.$slots, "icon-unlock", { key: 0 }, () => [
                (x(), se(Zt(f(f2))))
              ]) : J("", !0),
              h.value ? J("", !0) : ze(y.$slots, "icon-lock", { key: 1 }, () => [
                (x(), se(Zt(f(s2))))
              ])
            ]),
            _: 3
          })) : J("", !0)
        ]) : J("", !0),
        ze(y.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var v2 = { value: () => {
} };
function gl() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new gi(n);
}
function gi(e) {
  this._ = e;
}
function m2(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
gi.prototype = gl.prototype = {
  constructor: gi,
  on: function(e, t) {
    var n = this._, i = m2(e + "", n), o, r = -1, a = i.length;
    if (arguments.length < 2) {
      for (; ++r < a; ) if ((o = (e = i[r]).type) && (o = g2(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < a; )
      if (o = (e = i[r]).type) n[o] = Gc(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Gc(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new gi(e);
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
function g2(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Gc(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = v2, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var _s = "http://www.w3.org/1999/xhtml";
const jc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: _s,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function gr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), jc.hasOwnProperty(t) ? { space: jc[t], local: e } : e;
}
function y2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === _s && t.documentElement.namespaceURI === _s ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function w2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function dp(e) {
  var t = gr(e);
  return (t.local ? w2 : y2)(t);
}
function b2() {
}
function yl(e) {
  return e == null ? b2 : function() {
    return this.querySelector(e);
  };
}
function _2(e) {
  typeof e != "function" && (e = yl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new ut(i, this._parents);
}
function k2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function E2() {
  return [];
}
function fp(e) {
  return e == null ? E2 : function() {
    return this.querySelectorAll(e);
  };
}
function x2(e) {
  return function() {
    return k2(e.apply(this, arguments));
  };
}
function $2(e) {
  typeof e == "function" ? e = x2(e) : e = fp(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var a = t[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (i.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new ut(i, o);
}
function hp(e) {
  return function() {
    return this.matches(e);
  };
}
function pp(e) {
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
  return this.select(e == null ? N2 : C2(typeof e == "function" ? e : pp(e)));
}
var A2 = Array.prototype.filter;
function T2() {
  return Array.from(this.children);
}
function M2(e) {
  return function() {
    return A2.call(this.children, e);
  };
}
function O2(e) {
  return this.selectAll(e == null ? T2 : M2(typeof e == "function" ? e : pp(e)));
}
function R2(e) {
  typeof e != "function" && (e = hp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new ut(i, this._parents);
}
function vp(e) {
  return new Array(e.length);
}
function D2() {
  return new ut(this._enter || this._groups.map(vp), this._parents);
}
function Gi(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Gi.prototype = {
  constructor: Gi,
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
  for (var a = 0, s, l = t.length, c = r.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = r[a], i[a] = s) : n[a] = new Gi(e, r[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function V2(e, t, n, i, o, r, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, r[s], s, r) + "", (l = c.get(p)) ? (i[s] = l, l.__data__ = r[s], c.delete(p)) : n[s] = new Gi(e, r[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function z2(e) {
  return e.__data__;
}
function B2(e, t) {
  if (!arguments.length) return Array.from(this, z2);
  var n = t ? V2 : L2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = P2(e));
  for (var r = o.length, a = new Array(r), s = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = F2(e.call(u, u && u.__data__, c, i)), v = p.length, g = s[c] = new Array(v), m = a[c] = new Array(v), b = l[c] = new Array(h);
    n(u, d, g, m, b, p, t);
    for (var E = 0, y = 0, w, S; E < v; ++E)
      if (w = g[E]) {
        for (E >= y && (y = E + 1); !(S = m[y]) && ++y < v; ) ;
        w._next = S || null;
      }
  }
  return a = new ut(a, i), a._enter = s, a._exit = l, a;
}
function F2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function H2() {
  return new ut(this._exit || this._groups.map(vp), this._parents);
}
function q2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function U2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, a = Math.min(o, r), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new ut(s, this._parents);
}
function W2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], a; --o >= 0; )
      (a = i[o]) && (r && a.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(a, r), r = a);
  return this;
}
function Y2(e) {
  e || (e = G2);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var a = n[r], s = a.length, l = o[r] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new ut(o, this._parents).order();
}
function G2(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function j2() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function X2() {
  return Array.from(this);
}
function K2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var a = i[o];
      if (a) return a;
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
    for (var o = t[n], r = 0, a = o.length, s; r < a; ++r)
      (s = o[r]) && e.call(s, s.__data__, r, o);
  return this;
}
function eI(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function tI(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function nI(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function oI(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function iI(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function rI(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function aI(e, t) {
  var n = gr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? tI : eI : typeof t == "function" ? n.local ? rI : iI : n.local ? oI : nI)(n, t));
}
function mp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function sI(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function lI(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function uI(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function cI(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? sI : typeof t == "function" ? uI : lI)(e, t, n ?? "")) : Ln(this.node(), e);
}
function Ln(e, t) {
  return e.style.getPropertyValue(t) || mp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function dI(e) {
  return function() {
    delete this[e];
  };
}
function fI(e, t) {
  return function() {
    this[e] = t;
  };
}
function hI(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function pI(e, t) {
  return arguments.length > 1 ? this.each((t == null ? dI : typeof t == "function" ? hI : fI)(e, t)) : this.node()[e];
}
function gp(e) {
  return e.trim().split(/^|\s+/);
}
function wl(e) {
  return e.classList || new yp(e);
}
function yp(e) {
  this._node = e, this._names = gp(e.getAttribute("class") || "");
}
yp.prototype = {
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
function wp(e, t) {
  for (var n = wl(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function bp(e, t) {
  for (var n = wl(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function vI(e) {
  return function() {
    wp(this, e);
  };
}
function mI(e) {
  return function() {
    bp(this, e);
  };
}
function gI(e, t) {
  return function() {
    (t.apply(this, arguments) ? wp : bp)(this, e);
  };
}
function yI(e, t) {
  var n = gp(e + "");
  if (arguments.length < 2) {
    for (var i = wl(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? gI : t ? vI : mI)(n, t));
}
function wI() {
  this.textContent = "";
}
function bI(e) {
  return function() {
    this.textContent = e;
  };
}
function _I(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function kI(e) {
  return arguments.length ? this.each(e == null ? wI : (typeof e == "function" ? _I : bI)(e)) : this.node().textContent;
}
function EI() {
  this.innerHTML = "";
}
function xI(e) {
  return function() {
    this.innerHTML = e;
  };
}
function $I(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function SI(e) {
  return arguments.length ? this.each(e == null ? EI : (typeof e == "function" ? $I : xI)(e)) : this.node().innerHTML;
}
function CI() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function NI() {
  return this.each(CI);
}
function II() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function AI() {
  return this.each(II);
}
function TI(e) {
  var t = typeof e == "function" ? e : dp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function MI() {
  return null;
}
function OI(e, t) {
  var n = typeof e == "function" ? e : dp(e), i = t == null ? MI : typeof t == "function" ? t : yl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function RI() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function DI() {
  return this.each(RI);
}
function PI() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function LI() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function VI(e) {
  return this.select(e ? LI : PI);
}
function zI(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function BI(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function FI(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function HI(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function qI(e, t, n) {
  return function() {
    var i = this.__on, o, r = BI(t);
    if (i) {
      for (var a = 0, s = i.length; a < s; ++a)
        if ((o = i[a]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = r, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), o = { type: e.type, name: e.name, value: t, listener: r, options: n }, i ? i.push(o) : this.__on = [o];
  };
}
function UI(e, t, n) {
  var i = FI(e + ""), o, r = i.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, c = s.length, u; l < c; ++l)
        for (o = 0, u = s[l]; o < r; ++o)
          if ((a = i[o]).type === u.type && a.name === u.name)
            return u.value;
    }
    return;
  }
  for (s = t ? qI : HI, o = 0; o < r; ++o) this.each(s(i[o], t, n));
  return this;
}
function _p(e, t, n) {
  var i = mp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function WI(e, t) {
  return function() {
    return _p(this, e, t);
  };
}
function YI(e, t) {
  return function() {
    return _p(this, e, t.apply(this, arguments));
  };
}
function GI(e, t) {
  return this.each((typeof t == "function" ? YI : WI)(e, t));
}
function* jI() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, a; o < r; ++o)
      (a = i[o]) && (yield a);
}
var kp = [null];
function ut(e, t) {
  this._groups = e, this._parents = t;
}
function Po() {
  return new ut([[document.documentElement]], kp);
}
function XI() {
  return this;
}
ut.prototype = Po.prototype = {
  constructor: ut,
  select: _2,
  selectAll: $2,
  selectChild: I2,
  selectChildren: O2,
  filter: R2,
  data: B2,
  enter: D2,
  exit: H2,
  join: q2,
  merge: U2,
  selection: XI,
  order: W2,
  sort: Y2,
  call: j2,
  nodes: X2,
  node: K2,
  size: Z2,
  empty: J2,
  each: Q2,
  attr: aI,
  style: cI,
  property: pI,
  classed: yI,
  text: kI,
  html: SI,
  raise: NI,
  lower: AI,
  append: TI,
  insert: OI,
  remove: DI,
  clone: VI,
  datum: zI,
  on: UI,
  dispatch: GI,
  [Symbol.iterator]: jI
};
function Jt(e) {
  return typeof e == "string" ? new ut([[document.querySelector(e)]], [document.documentElement]) : new ut([[e]], kp);
}
function KI(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function jt(e, t) {
  if (e = KI(e), t === void 0 && (t = e.currentTarget), t) {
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
const ks = { capture: !0, passive: !1 };
function Es(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function ZI(e) {
  var t = e.document.documentElement, n = Jt(e).on("dragstart.drag", Es, ks);
  "onselectstart" in t ? n.on("selectstart.drag", Es, ks) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function JI(e, t) {
  var n = e.document.documentElement, i = Jt(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Es, ks), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function bl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Ep(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function Lo() {
}
var So = 0.7, ji = 1 / So, Tn = "\\s*([+-]?\\d+)\\s*", Co = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Mt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", QI = /^#([0-9a-f]{3,8})$/, eA = new RegExp(`^rgb\\(${Tn},${Tn},${Tn}\\)$`), tA = new RegExp(`^rgb\\(${Mt},${Mt},${Mt}\\)$`), nA = new RegExp(`^rgba\\(${Tn},${Tn},${Tn},${Co}\\)$`), oA = new RegExp(`^rgba\\(${Mt},${Mt},${Mt},${Co}\\)$`), iA = new RegExp(`^hsl\\(${Co},${Mt},${Mt}\\)$`), rA = new RegExp(`^hsla\\(${Co},${Mt},${Mt},${Co}\\)$`), Xc = {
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
bl(Lo, No, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Kc,
  // Deprecated! Use color.formatHex.
  formatHex: Kc,
  formatHex8: aA,
  formatHsl: sA,
  formatRgb: Zc,
  toString: Zc
});
function Kc() {
  return this.rgb().formatHex();
}
function aA() {
  return this.rgb().formatHex8();
}
function sA() {
  return xp(this).formatHsl();
}
function Zc() {
  return this.rgb().formatRgb();
}
function No(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = QI.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Jc(t) : n === 3 ? new at(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? oi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? oi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = eA.exec(e)) ? new at(t[1], t[2], t[3], 1) : (t = tA.exec(e)) ? new at(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = nA.exec(e)) ? oi(t[1], t[2], t[3], t[4]) : (t = oA.exec(e)) ? oi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = iA.exec(e)) ? td(t[1], t[2] / 100, t[3] / 100, 1) : (t = rA.exec(e)) ? td(t[1], t[2] / 100, t[3] / 100, t[4]) : Xc.hasOwnProperty(e) ? Jc(Xc[e]) : e === "transparent" ? new at(NaN, NaN, NaN, 0) : null;
}
function Jc(e) {
  return new at(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function oi(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new at(e, t, n, i);
}
function lA(e) {
  return e instanceof Lo || (e = No(e)), e ? (e = e.rgb(), new at(e.r, e.g, e.b, e.opacity)) : new at();
}
function xs(e, t, n, i) {
  return arguments.length === 1 ? lA(e) : new at(e, t, n, i ?? 1);
}
function at(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
bl(at, xs, Ep(Lo, {
  brighter(e) {
    return e = e == null ? ji : Math.pow(ji, e), new at(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? So : Math.pow(So, e), new at(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new at(fn(this.r), fn(this.g), fn(this.b), Xi(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Qc,
  // Deprecated! Use color.formatHex.
  formatHex: Qc,
  formatHex8: uA,
  formatRgb: ed,
  toString: ed
}));
function Qc() {
  return `#${un(this.r)}${un(this.g)}${un(this.b)}`;
}
function uA() {
  return `#${un(this.r)}${un(this.g)}${un(this.b)}${un((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ed() {
  const e = Xi(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${fn(this.r)}, ${fn(this.g)}, ${fn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Xi(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function fn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function un(e) {
  return e = fn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function td(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new gt(e, t, n, i);
}
function xp(e) {
  if (e instanceof gt) return new gt(e.h, e.s, e.l, e.opacity);
  if (e instanceof Lo || (e = No(e)), !e) return new gt();
  if (e instanceof gt) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), a = NaN, s = r - o, l = (r + o) / 2;
  return s ? (t === r ? a = (n - i) / s + (n < i) * 6 : n === r ? a = (i - t) / s + 2 : a = (t - n) / s + 4, s /= l < 0.5 ? r + o : 2 - r - o, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new gt(a, s, l, e.opacity);
}
function cA(e, t, n, i) {
  return arguments.length === 1 ? xp(e) : new gt(e, t, n, i ?? 1);
}
function gt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
bl(gt, cA, Ep(Lo, {
  brighter(e) {
    return e = e == null ? ji : Math.pow(ji, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? So : Math.pow(So, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new at(
      za(e >= 240 ? e - 240 : e + 120, o, i),
      za(e, o, i),
      za(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new gt(nd(this.h), ii(this.s), ii(this.l), Xi(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Xi(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${nd(this.h)}, ${ii(this.s) * 100}%, ${ii(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function nd(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ii(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function za(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const $p = (e) => () => e;
function dA(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function fA(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function hA(e) {
  return (e = +e) == 1 ? Sp : function(t, n) {
    return n - t ? fA(t, n, e) : $p(isNaN(t) ? n : t);
  };
}
function Sp(e, t) {
  var n = t - e;
  return n ? dA(e, n) : $p(isNaN(e) ? t : e);
}
const od = (function e(t) {
  var n = hA(t);
  function i(o, r) {
    var a = n((o = xs(o)).r, (r = xs(r)).r), s = n(o.g, r.g), l = n(o.b, r.b), c = Sp(o.opacity, r.opacity);
    return function(u) {
      return o.r = a(u), o.g = s(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function Kt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var $s = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ba = new RegExp($s.source, "g");
function pA(e) {
  return function() {
    return e;
  };
}
function vA(e) {
  return function(t) {
    return e(t) + "";
  };
}
function mA(e, t) {
  var n = $s.lastIndex = Ba.lastIndex = 0, i, o, r, a = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (i = $s.exec(e)) && (o = Ba.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), s[a] ? s[a] += r : s[++a] = r), (i = i[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l.push({ i: a, x: Kt(i, o) })), n = Ba.lastIndex;
  return n < t.length && (r = t.slice(n), s[a] ? s[a] += r : s[++a] = r), s.length < 2 ? l[0] ? vA(l[0].x) : pA(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) s[(d = l[u]).i] = d.x(c);
    return s.join("");
  });
}
var id = 180 / Math.PI, Ss = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Cp(e, t, n, i, o, r) {
  var a, s, l;
  return (a = Math.sqrt(e * e + t * t)) && (e /= a, t /= a), (l = e * n + t * i) && (n -= e * l, i -= t * l), (s = Math.sqrt(n * n + i * i)) && (n /= s, i /= s, l /= s), e * i < t * n && (e = -e, t = -t, l = -l, a = -a), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * id,
    skewX: Math.atan(l) * id,
    scaleX: a,
    scaleY: s
  };
}
var ri;
function gA(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ss : Cp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function yA(e) {
  return e == null || (ri || (ri = document.createElementNS("http://www.w3.org/2000/svg", "g")), ri.setAttribute("transform", e), !(e = ri.transform.baseVal.consolidate())) ? Ss : (e = e.matrix, Cp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Np(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var g = p.push("translate(", null, t, null, n);
      v.push({ i: g - 4, x: Kt(c, d) }, { i: g - 2, x: Kt(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function a(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Kt(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function s(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Kt(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var g = p.push(o(p) + "scale(", null, ",", null, ")");
      v.push({ i: g - 4, x: Kt(c, d) }, { i: g - 2, x: Kt(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, h), a(c.rotate, u.rotate, d, h), s(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var v = -1, g = h.length, m; ++v < g; ) d[(m = h[v]).i] = m.x(p);
      return d.join("");
    };
  };
}
var wA = Np(gA, "px, ", "px)", "deg)"), bA = Np(yA, ", ", ")", ")"), _A = 1e-12;
function rd(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function kA(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function EA(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const xA = (function e(t, n, i) {
  function o(r, a) {
    var s = r[0], l = r[1], c = r[2], u = a[0], d = a[1], h = a[2], p = u - s, v = d - l, g = p * p + v * v, m, b;
    if (g < _A)
      b = Math.log(h / c) / t, m = function(F) {
        return [
          s + F * p,
          l + F * v,
          c * Math.exp(t * F * b)
        ];
      };
    else {
      var E = Math.sqrt(g), y = (h * h - c * c + i * g) / (2 * c * n * E), w = (h * h - c * c - i * g) / (2 * h * n * E), S = Math.log(Math.sqrt(y * y + 1) - y), N = Math.log(Math.sqrt(w * w + 1) - w);
      b = (N - S) / t, m = function(F) {
        var T = F * b, O = rd(S), P = c / (n * E) * (O * EA(t * T + S) - kA(S));
        return [
          s + P * p,
          l + P * v,
          c * O / rd(t * T + S)
        ];
      };
    }
    return m.duration = b * 1e3 * t / Math.SQRT2, m;
  }
  return o.rho = function(r) {
    var a = Math.max(1e-3, +r), s = a * a, l = s * s;
    return e(a, s, l);
  }, o;
})(Math.SQRT2, 2, 4);
var Vn = 0, to = 0, jn = 0, Ip = 1e3, Ki, no, Zi = 0, gn = 0, yr = 0, Io = typeof performance == "object" && performance.now ? performance : Date, Ap = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function _l() {
  return gn || (Ap($A), gn = Io.now() + yr);
}
function $A() {
  gn = 0;
}
function Ji() {
  this._call = this._time = this._next = null;
}
Ji.prototype = Tp.prototype = {
  constructor: Ji,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? _l() : +n) + (t == null ? 0 : +t), !this._next && no !== this && (no ? no._next = this : Ki = this, no = this), this._call = e, this._time = n, Cs();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Cs());
  }
};
function Tp(e, t, n) {
  var i = new Ji();
  return i.restart(e, t, n), i;
}
function SA() {
  _l(), ++Vn;
  for (var e = Ki, t; e; )
    (t = gn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Vn;
}
function ad() {
  gn = (Zi = Io.now()) + yr, Vn = to = 0;
  try {
    SA();
  } finally {
    Vn = 0, NA(), gn = 0;
  }
}
function CA() {
  var e = Io.now(), t = e - Zi;
  t > Ip && (yr -= t, Zi = e);
}
function NA() {
  for (var e, t = Ki, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Ki = n);
  no = e, Cs(i);
}
function Cs(e) {
  if (!Vn) {
    to && (to = clearTimeout(to));
    var t = e - gn;
    t > 24 ? (e < 1 / 0 && (to = setTimeout(ad, e - Io.now() - yr)), jn && (jn = clearInterval(jn))) : (jn || (Zi = Io.now(), jn = setInterval(CA, Ip)), Vn = 1, Ap(ad));
  }
}
function sd(e, t, n) {
  var i = new Ji();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var IA = gl("start", "end", "cancel", "interrupt"), AA = [], Mp = 0, ld = 1, Ns = 2, yi = 3, ud = 4, Is = 5, wi = 6;
function wr(e, t, n, i, o, r) {
  var a = e.__transition;
  if (!a) e.__transition = {};
  else if (n in a) return;
  TA(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: IA,
    tween: AA,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Mp
  });
}
function kl(e, t) {
  var n = Et(e, t);
  if (n.state > Mp) throw new Error("too late; already scheduled");
  return n;
}
function Rt(e, t) {
  var n = Et(e, t);
  if (n.state > yi) throw new Error("too late; already running");
  return n;
}
function Et(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function TA(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = Tp(r, 0, n.time);
  function r(c) {
    n.state = ld, n.timer.restart(a, n.delay, n.time), n.delay <= c && a(c - n.delay);
  }
  function a(c) {
    var u, d, h, p;
    if (n.state !== ld) return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === yi) return sd(a);
        p.state === ud ? (p.state = wi, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = wi, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (sd(function() {
      n.state === yi && (n.state = ud, n.timer.restart(s, n.delay, n.time), s(c));
    }), n.state = Ns, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ns) {
      for (n.state = yi, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function s(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Is, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === Is && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = wi, n.timer.stop(), delete i[t];
    for (var c in i) return;
    delete e.__transition;
  }
}
function bi(e, t) {
  var n = e.__transition, i, o, r = !0, a;
  if (n) {
    t = t == null ? null : t + "";
    for (a in n) {
      if ((i = n[a]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > Ns && i.state < Is, i.state = wi, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[a];
    }
    r && delete e.__transition;
  }
}
function MA(e) {
  return this.each(function() {
    bi(this, e);
  });
}
function OA(e, t) {
  var n, i;
  return function() {
    var o = Rt(this, e), r = o.tween;
    if (r !== n) {
      i = n = r;
      for (var a = 0, s = i.length; a < s; ++a)
        if (i[a].name === t) {
          i = i.slice(), i.splice(a, 1);
          break;
        }
    }
    o.tween = i;
  };
}
function RA(e, t, n) {
  var i, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var r = Rt(this, e), a = r.tween;
    if (a !== i) {
      o = (i = a).slice();
      for (var s = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = s;
          break;
        }
      l === c && o.push(s);
    }
    r.tween = o;
  };
}
function DA(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Et(this.node(), n).tween, o = 0, r = i.length, a; o < r; ++o)
      if ((a = i[o]).name === e)
        return a.value;
    return null;
  }
  return this.each((t == null ? OA : RA)(n, e, t));
}
function El(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Rt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return Et(o, i).value[t];
  };
}
function Op(e, t) {
  var n;
  return (typeof t == "number" ? Kt : t instanceof No ? od : (n = No(t)) ? (t = n, od) : mA)(e, t);
}
function PA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function LA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function VA(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttribute(e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function zA(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttributeNS(e.space, e.local);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function BA(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttribute(e) : (a = this.getAttribute(e), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function FA(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttributeNS(e.space, e.local) : (a = this.getAttributeNS(e.space, e.local), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function HA(e, t) {
  var n = gr(e), i = n === "transform" ? bA : Op;
  return this.attrTween(e, typeof t == "function" ? (n.local ? FA : BA)(n, i, El(this, "attr." + e, t)) : t == null ? (n.local ? LA : PA)(n) : (n.local ? zA : VA)(n, i, t));
}
function qA(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function UA(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function WA(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && UA(e, r)), n;
  }
  return o._value = t, o;
}
function YA(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && qA(e, r)), n;
  }
  return o._value = t, o;
}
function GA(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = gr(e);
  return this.tween(n, (i.local ? WA : YA)(i, t));
}
function jA(e, t) {
  return function() {
    kl(this, e).delay = +t.apply(this, arguments);
  };
}
function XA(e, t) {
  return t = +t, function() {
    kl(this, e).delay = t;
  };
}
function KA(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? jA : XA)(t, e)) : Et(this.node(), t).delay;
}
function ZA(e, t) {
  return function() {
    Rt(this, e).duration = +t.apply(this, arguments);
  };
}
function JA(e, t) {
  return t = +t, function() {
    Rt(this, e).duration = t;
  };
}
function QA(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? ZA : JA)(t, e)) : Et(this.node(), t).duration;
}
function eT(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Rt(this, e).ease = t;
  };
}
function tT(e) {
  var t = this._id;
  return arguments.length ? this.each(eT(t, e)) : Et(this.node(), t).ease;
}
function nT(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Rt(this, e).ease = n;
  };
}
function oT(e) {
  if (typeof e != "function") throw new Error();
  return this.each(nT(this._id, e));
}
function iT(e) {
  typeof e != "function" && (e = hp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new qt(i, this._parents, this._name, this._id);
}
function rT(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), a = new Array(i), s = 0; s < r; ++s)
    for (var l = t[s], c = n[s], u = l.length, d = a[s] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; s < i; ++s)
    a[s] = t[s];
  return new qt(a, this._parents, this._name, this._id);
}
function aT(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function sT(e, t, n) {
  var i, o, r = aT(t) ? kl : Rt;
  return function() {
    var a = r(this, e), s = a.on;
    s !== i && (o = (i = s).copy()).on(t, n), a.on = o;
  };
}
function lT(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Et(this.node(), n).on.on(e) : this.each(sT(n, e, t));
}
function uT(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function cT() {
  return this.on("end.remove", uT(this._id));
}
function dT(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = yl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), a = 0; a < o; ++a)
    for (var s = i[a], l = s.length, c = r[a] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = s[h]) && (d = e.call(u, u.__data__, h, s)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, wr(c[h], t, n, h, c, Et(u, n)));
  return new qt(r, this._parents, t, n);
}
function fT(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = fp(e));
  for (var i = this._groups, o = i.length, r = [], a = [], s = 0; s < o; ++s)
    for (var l = i[s], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, v = Et(u, n), g = 0, m = h.length; g < m; ++g)
          (p = h[g]) && wr(p, t, n, g, h, v);
        r.push(h), a.push(u);
      }
  return new qt(r, a, t, n);
}
var hT = Po.prototype.constructor;
function pT() {
  return new hT(this._groups, this._parents);
}
function vT(e, t) {
  var n, i, o;
  return function() {
    var r = Ln(this, e), a = (this.style.removeProperty(e), Ln(this, e));
    return r === a ? null : r === n && a === i ? o : o = t(n = r, i = a);
  };
}
function Rp(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function mT(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = Ln(this, e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function gT(e, t, n) {
  var i, o, r;
  return function() {
    var a = Ln(this, e), s = n(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(e), Ln(this, e))), a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s));
  };
}
function yT(e, t) {
  var n, i, o, r = "style." + t, a = "end." + r, s;
  return function() {
    var l = Rt(this, e), c = l.on, u = l.value[r] == null ? s || (s = Rp(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(a, o = u), l.on = i;
  };
}
function wT(e, t, n) {
  var i = (e += "") == "transform" ? wA : Op;
  return t == null ? this.styleTween(e, vT(e, i)).on("end.style." + e, Rp(e)) : typeof t == "function" ? this.styleTween(e, gT(e, i, El(this, "style." + e, t))).each(yT(this._id, e)) : this.styleTween(e, mT(e, i, t), n).on("end.style." + e, null);
}
function bT(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function _T(e, t, n) {
  var i, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (i = (o = a) && bT(e, a, n)), i;
  }
  return r._value = t, r;
}
function kT(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, _T(e, t, n ?? ""));
}
function ET(e) {
  return function() {
    this.textContent = e;
  };
}
function xT(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function $T(e) {
  return this.tween("text", typeof e == "function" ? xT(El(this, "text", e)) : ET(e == null ? "" : e + ""));
}
function ST(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function CT(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && ST(o)), t;
  }
  return i._value = e, i;
}
function NT(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, CT(e));
}
function IT() {
  for (var e = this._name, t = this._id, n = Dp(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      if (l = a[c]) {
        var u = Et(l, t);
        wr(l, e, n, c, a, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new qt(i, this._parents, e, n);
}
function AT() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, a) {
    var s = { value: a }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Rt(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var TT = 0;
function qt(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function Dp() {
  return ++TT;
}
var Pt = Po.prototype;
qt.prototype = {
  constructor: qt,
  select: dT,
  selectAll: fT,
  selectChild: Pt.selectChild,
  selectChildren: Pt.selectChildren,
  filter: iT,
  merge: rT,
  selection: pT,
  transition: IT,
  call: Pt.call,
  nodes: Pt.nodes,
  node: Pt.node,
  size: Pt.size,
  empty: Pt.empty,
  each: Pt.each,
  on: lT,
  attr: HA,
  attrTween: GA,
  style: wT,
  styleTween: kT,
  text: $T,
  textTween: NT,
  remove: cT,
  tween: DA,
  delay: KA,
  duration: QA,
  ease: tT,
  easeVarying: oT,
  end: AT,
  [Symbol.iterator]: Pt[Symbol.iterator]
};
function MT(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var OT = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: MT
};
function RT(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function DT(e) {
  var t, n;
  e instanceof qt ? (t = e._id, e = e._name) : (t = Dp(), (n = OT).time = _l(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && wr(l, e, t, c, a, n || RT(l, t));
  return new qt(i, this._parents, e, t);
}
Po.prototype.interrupt = MA;
Po.prototype.transition = DT;
const ai = (e) => () => e;
function PT(e, {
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
function Bt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Bt.prototype = {
  constructor: Bt,
  scale: function(e) {
    return e === 1 ? this : new Bt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Bt(this.k, this.x + this.k * e, this.y + this.k * t);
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
var xl = new Bt(1, 0, 0);
Bt.prototype;
function Fa(e) {
  e.stopImmediatePropagation();
}
function Xn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function LT(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function VT() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function cd() {
  return this.__zoom || xl;
}
function zT(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function BT() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function FT(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], a = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    a > r ? (r + a) / 2 : Math.min(0, r) || Math.max(0, a)
  );
}
function HT() {
  var e = LT, t = VT, n = FT, i = zT, o = BT, r = [0, 1 / 0], a = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], s = 250, l = xA, c = gl("start", "zoom", "end"), u, d, h, p = 500, v = 150, g = 0, m = 10;
  function b(_) {
    _.property("__zoom", cd).on("wheel.zoom", T, { passive: !1 }).on("mousedown.zoom", O).on("dblclick.zoom", P).filter(o).on("touchstart.zoom", V).on("touchmove.zoom", I).on("touchend.zoom touchcancel.zoom", H).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  b.transform = function(_, $, k, A) {
    var B = _.selection ? _.selection() : _;
    B.property("__zoom", cd), _ !== B ? S(_, $, k, A) : B.interrupt().each(function() {
      N(this, arguments).event(A).start().zoom(null, typeof $ == "function" ? $.apply(this, arguments) : $).end();
    });
  }, b.scaleBy = function(_, $, k, A) {
    b.scaleTo(_, function() {
      var B = this.__zoom.k, q = typeof $ == "function" ? $.apply(this, arguments) : $;
      return B * q;
    }, k, A);
  }, b.scaleTo = function(_, $, k, A) {
    b.transform(_, function() {
      var B = t.apply(this, arguments), q = this.__zoom, U = k == null ? w(B) : typeof k == "function" ? k.apply(this, arguments) : k, ne = q.invert(U), ce = typeof $ == "function" ? $.apply(this, arguments) : $;
      return n(y(E(q, ce), U, ne), B, a);
    }, k, A);
  }, b.translateBy = function(_, $, k, A) {
    b.transform(_, function() {
      return n(this.__zoom.translate(
        typeof $ == "function" ? $.apply(this, arguments) : $,
        typeof k == "function" ? k.apply(this, arguments) : k
      ), t.apply(this, arguments), a);
    }, null, A);
  }, b.translateTo = function(_, $, k, A, B) {
    b.transform(_, function() {
      var q = t.apply(this, arguments), U = this.__zoom, ne = A == null ? w(q) : typeof A == "function" ? A.apply(this, arguments) : A;
      return n(xl.translate(ne[0], ne[1]).scale(U.k).translate(
        typeof $ == "function" ? -$.apply(this, arguments) : -$,
        typeof k == "function" ? -k.apply(this, arguments) : -k
      ), q, a);
    }, A, B);
  };
  function E(_, $) {
    return $ = Math.max(r[0], Math.min(r[1], $)), $ === _.k ? _ : new Bt($, _.x, _.y);
  }
  function y(_, $, k) {
    var A = $[0] - k[0] * _.k, B = $[1] - k[1] * _.k;
    return A === _.x && B === _.y ? _ : new Bt(_.k, A, B);
  }
  function w(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function S(_, $, k, A) {
    _.on("start.zoom", function() {
      N(this, arguments).event(A).start();
    }).on("interrupt.zoom end.zoom", function() {
      N(this, arguments).event(A).end();
    }).tween("zoom", function() {
      var B = this, q = arguments, U = N(B, q).event(A), ne = t.apply(B, q), ce = k == null ? w(ne) : typeof k == "function" ? k.apply(B, q) : k, G = Math.max(ne[1][0] - ne[0][0], ne[1][1] - ne[0][1]), Q = B.__zoom, K = typeof $ == "function" ? $.apply(B, q) : $, X = l(Q.invert(ce).concat(G / Q.k), K.invert(ce).concat(G / K.k));
      return function(oe) {
        if (oe === 1) oe = K;
        else {
          var le = X(oe), he = G / le[2];
          oe = new Bt(he, ce[0] - le[0] * he, ce[1] - le[1] * he);
        }
        U.zoom(null, oe);
      };
    });
  }
  function N(_, $, k) {
    return !k && _.__zooming || new F(_, $);
  }
  function F(_, $) {
    this.that = _, this.args = $, this.active = 0, this.sourceEvent = null, this.extent = t.apply(_, $), this.taps = 0;
  }
  F.prototype = {
    event: function(_) {
      return _ && (this.sourceEvent = _), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(_, $) {
      return this.mouse && _ !== "mouse" && (this.mouse[1] = $.invert(this.mouse[0])), this.touch0 && _ !== "touch" && (this.touch0[1] = $.invert(this.touch0[0])), this.touch1 && _ !== "touch" && (this.touch1[1] = $.invert(this.touch1[0])), this.that.__zoom = $, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(_) {
      var $ = Jt(this.that).datum();
      c.call(
        _,
        this.that,
        new PT(_, {
          sourceEvent: this.sourceEvent,
          target: b,
          transform: this.that.__zoom,
          dispatch: c
        }),
        $
      );
    }
  };
  function T(_, ...$) {
    if (!e.apply(this, arguments)) return;
    var k = N(this, $).event(_), A = this.__zoom, B = Math.max(r[0], Math.min(r[1], A.k * Math.pow(2, i.apply(this, arguments)))), q = jt(_);
    if (k.wheel)
      (k.mouse[0][0] !== q[0] || k.mouse[0][1] !== q[1]) && (k.mouse[1] = A.invert(k.mouse[0] = q)), clearTimeout(k.wheel);
    else {
      if (A.k === B) return;
      k.mouse = [q, A.invert(q)], bi(this), k.start();
    }
    Xn(_), k.wheel = setTimeout(U, v), k.zoom("mouse", n(y(E(A, B), k.mouse[0], k.mouse[1]), k.extent, a));
    function U() {
      k.wheel = null, k.end();
    }
  }
  function O(_, ...$) {
    if (h || !e.apply(this, arguments)) return;
    var k = _.currentTarget, A = N(this, $, !0).event(_), B = Jt(_.view).on("mousemove.zoom", ce, !0).on("mouseup.zoom", G, !0), q = jt(_, k), U = _.clientX, ne = _.clientY;
    ZI(_.view), Fa(_), A.mouse = [q, this.__zoom.invert(q)], bi(this), A.start();
    function ce(Q) {
      if (Xn(Q), !A.moved) {
        var K = Q.clientX - U, X = Q.clientY - ne;
        A.moved = K * K + X * X > g;
      }
      A.event(Q).zoom("mouse", n(y(A.that.__zoom, A.mouse[0] = jt(Q, k), A.mouse[1]), A.extent, a));
    }
    function G(Q) {
      B.on("mousemove.zoom mouseup.zoom", null), JI(Q.view, A.moved), Xn(Q), A.event(Q).end();
    }
  }
  function P(_, ...$) {
    if (e.apply(this, arguments)) {
      var k = this.__zoom, A = jt(_.changedTouches ? _.changedTouches[0] : _, this), B = k.invert(A), q = k.k * (_.shiftKey ? 0.5 : 2), U = n(y(E(k, q), A, B), t.apply(this, $), a);
      Xn(_), s > 0 ? Jt(this).transition().duration(s).call(S, U, A, _) : Jt(this).call(b.transform, U, A, _);
    }
  }
  function V(_, ...$) {
    if (e.apply(this, arguments)) {
      var k = _.touches, A = k.length, B = N(this, $, _.changedTouches.length === A).event(_), q, U, ne, ce;
      for (Fa(_), U = 0; U < A; ++U)
        ne = k[U], ce = jt(ne, this), ce = [ce, this.__zoom.invert(ce), ne.identifier], B.touch0 ? !B.touch1 && B.touch0[2] !== ce[2] && (B.touch1 = ce, B.taps = 0) : (B.touch0 = ce, q = !0, B.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (B.taps < 2 && (d = ce[0], u = setTimeout(function() {
        u = null;
      }, p)), bi(this), B.start());
    }
  }
  function I(_, ...$) {
    if (this.__zooming) {
      var k = N(this, $).event(_), A = _.changedTouches, B = A.length, q, U, ne, ce;
      for (Xn(_), q = 0; q < B; ++q)
        U = A[q], ne = jt(U, this), k.touch0 && k.touch0[2] === U.identifier ? k.touch0[0] = ne : k.touch1 && k.touch1[2] === U.identifier && (k.touch1[0] = ne);
      if (U = k.that.__zoom, k.touch1) {
        var G = k.touch0[0], Q = k.touch0[1], K = k.touch1[0], X = k.touch1[1], oe = (oe = K[0] - G[0]) * oe + (oe = K[1] - G[1]) * oe, le = (le = X[0] - Q[0]) * le + (le = X[1] - Q[1]) * le;
        U = E(U, Math.sqrt(oe / le)), ne = [(G[0] + K[0]) / 2, (G[1] + K[1]) / 2], ce = [(Q[0] + X[0]) / 2, (Q[1] + X[1]) / 2];
      } else if (k.touch0) ne = k.touch0[0], ce = k.touch0[1];
      else return;
      k.zoom("touch", n(y(U, ne, ce), k.extent, a));
    }
  }
  function H(_, ...$) {
    if (this.__zooming) {
      var k = N(this, $).event(_), A = _.changedTouches, B = A.length, q, U;
      for (Fa(_), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), q = 0; q < B; ++q)
        U = A[q], k.touch0 && k.touch0[2] === U.identifier ? delete k.touch0 : k.touch1 && k.touch1[2] === U.identifier && delete k.touch1;
      if (k.touch1 && !k.touch0 && (k.touch0 = k.touch1, delete k.touch1), k.touch0) k.touch0[1] = this.__zoom.invert(k.touch0[0]);
      else if (k.end(), k.taps === 2 && (U = jt(U, this), Math.hypot(d[0] - U[0], d[1] - U[1]) < m)) {
        var ne = Jt(this).on("dblclick.zoom");
        ne && ne.apply(this, arguments);
      }
    }
  }
  return b.wheelDelta = function(_) {
    return arguments.length ? (i = typeof _ == "function" ? _ : ai(+_), b) : i;
  }, b.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : ai(!!_), b) : e;
  }, b.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : ai(!!_), b) : o;
  }, b.extent = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : ai([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), b) : t;
  }, b.scaleExtent = function(_) {
    return arguments.length ? (r[0] = +_[0], r[1] = +_[1], b) : [r[0], r[1]];
  }, b.translateExtent = function(_) {
    return arguments.length ? (a[0][0] = +_[0][0], a[1][0] = +_[1][0], a[0][1] = +_[0][1], a[1][1] = +_[1][1], b) : [[a[0][0], a[0][1]], [a[1][0], a[1][1]]];
  }, b.constrain = function(_) {
    return arguments.length ? (n = _, b) : n;
  }, b.duration = function(_) {
    return arguments.length ? (s = +_, b) : s;
  }, b.interpolate = function(_) {
    return arguments.length ? (l = _, b) : l;
  }, b.on = function() {
    var _ = c.on.apply(c, arguments);
    return _ === c ? b : _;
  }, b.clickDistance = function(_) {
    return arguments.length ? (g = (_ = +_) * _, b) : Math.sqrt(g);
  }, b.tapDistance = function(_) {
    return arguments.length ? (m = +_, b) : m;
  }, b;
}
const Pp = Symbol("MiniMapSlots"), qT = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], UT = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, WT = /* @__PURE__ */ ye({
  ...UT,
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
    const n = e, i = Ut(Pp), o = As(), r = Ne(() => o.style ?? {});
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
    return (d, h) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (x(), M(fe, { key: 0 }, [
      f(i)[`node-${n.type}`] ? (x(), se(Zt(f(i)[`node-${n.type}`]), Jm(so({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (x(), M("rect", so({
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
        onClick: a,
        onDblclick: s,
        onMouseenter: l,
        onMousemove: c,
        onMouseleave: u
      }), null, 16, qT))
    ], 64)) : J("", !0);
  }
}), YT = ["width", "height", "viewBox", "aria-labelledby"], GT = ["id"], jT = ["d", "fill", "stroke", "stroke-width"], XT = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, KT = /* @__PURE__ */ ye({
  ...XT,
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
    const n = $d(), i = As(), o = 200, r = 150, { id: a, edges: s, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: h, d3Zoom: p, getNodesInitialized: v } = De(), g = j();
    Qt(Pp, n);
    const m = Ne(() => {
      var B;
      return e.width ?? ((B = i.style) == null ? void 0 : B.width) ?? o;
    }), b = Ne(() => {
      var B;
      return e.height ?? ((B = i.style) == null ? void 0 : B.height) ?? r;
    }), E = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", y = W(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), w = W(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), S = W(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), N = W(() => Js(v.value.filter((B) => !B.hidden))), F = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), T = W(
      () => v.value && v.value.length ? C_(N.value, F.value) : F.value
    ), O = W(() => {
      const B = T.value.width / m.value, q = T.value.height / b.value;
      return Math.max(B, q);
    }), P = W(() => {
      const B = O.value * m.value, q = O.value * b.value, U = e.offsetScale * O.value;
      return {
        offset: U,
        x: T.value.x - (B - T.value.width) / 2 - U,
        y: T.value.y - (q - T.value.height) / 2 - U,
        width: B + U * 2,
        height: q + U * 2
      };
    }), V = W(() => !P.value.x || !P.value.y ? "" : `
    M${P.value.x - P.value.offset},${P.value.y - P.value.offset}
    h${P.value.width + P.value.offset * 2}
    v${P.value.height + P.value.offset * 2}
    h${-P.value.width - P.value.offset * 2}z
    M${F.value.x + e.maskBorderRadius},${F.value.y}
    h${F.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${F.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(F.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(F.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Cd(
      (B) => {
        if (g.value) {
          const q = Jt(g.value), U = (G) => {
            if (G.sourceEvent.type !== "wheel" || !h.value || !p.value)
              return;
            const Q = G.sourceEvent.ctrlKey && _o() ? 10 : 1, K = -G.sourceEvent.deltaY * (G.sourceEvent.deltaMode === 1 ? 0.05 : G.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, X = l.value.zoom * 2 ** (K * Q);
            p.value.scaleTo(h.value, X);
          }, ne = (G) => {
            if (G.sourceEvent.type !== "mousemove" || !h.value || !p.value)
              return;
            const Q = O.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), K = {
              x: l.value.x - G.sourceEvent.movementX * Q,
              y: l.value.y - G.sourceEvent.movementY * Q
            }, X = [
              [0, 0],
              [u.value.width, u.value.height]
            ], oe = xl.translate(K.x, K.y).scale(l.value.zoom), le = p.value.constrain()(oe, X, c.value);
            p.value.transform(h.value, le);
          }, ce = HT().wheelDelta((G) => as(G) * (e.zoomStep / 10)).on("zoom", e.pannable ? ne : () => {
          }).on("zoom.wheel", e.zoomable ? U : () => {
          });
          q.call(ce), B(() => {
            q.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function I(B) {
      const [q, U] = jt(B);
      t("click", { event: B, position: { x: q, y: U } });
    }
    function H(B, q) {
      const U = { event: B, node: q, connectedEdges: an([q], s.value) };
      d.miniMapNodeClick(U), t("nodeClick", U);
    }
    function _(B, q) {
      const U = { event: B, node: q, connectedEdges: an([q], s.value) };
      d.miniMapNodeDoubleClick(U), t("nodeDblclick", U);
    }
    function $(B, q) {
      const U = { event: B, node: q, connectedEdges: an([q], s.value) };
      d.miniMapNodeMouseEnter(U), t("nodeMouseenter", U);
    }
    function k(B, q) {
      const U = { event: B, node: q, connectedEdges: an([q], s.value) };
      d.miniMapNodeMouseMove(U), t("nodeMousemove", U);
    }
    function A(B, q) {
      const U = { event: B, node: q, connectedEdges: an([q], s.value) };
      d.miniMapNodeMouseLeave(U), t("nodeMouseleave", U);
    }
    return (B, q) => (x(), se(f(rh), {
      position: B.position,
      class: Ie(["vue-flow__minimap", { pannable: B.pannable, zoomable: B.zoomable }])
    }, {
      default: ie(() => [
        (x(), M("svg", {
          ref_key: "el",
          ref: g,
          width: m.value,
          height: b.value,
          viewBox: [P.value.x, P.value.y, P.value.width, P.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(a)}`,
          onClick: I
        }, [
          B.ariaLabel ? (x(), M("title", {
            key: 0,
            id: `vue-flow__minimap-${f(a)}`
          }, Z(B.ariaLabel), 9, GT)) : J("", !0),
          (x(!0), M(fe, null, Oe(f(v), (U) => (x(), se(WT, {
            id: U.id,
            key: U.id,
            f: "",
            position: U.computedPosition,
            dimensions: U.dimensions,
            selected: U.selected,
            dragging: U.dragging,
            style: Ue(U.style),
            class: Ie(S.value(U)),
            color: y.value(U),
            "border-radius": B.nodeBorderRadius,
            "stroke-color": w.value(U),
            "stroke-width": B.nodeStrokeWidth,
            "shape-rendering": f(E),
            type: U.type,
            hidden: U.hidden,
            onClick: (ne) => H(ne, U),
            onDblclick: (ne) => _(ne, U),
            onMouseenter: (ne) => $(ne, U),
            onMousemove: (ne) => k(ne, U),
            onMouseleave: (ne) => A(ne, U)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          C("path", {
            class: "vue-flow__minimap-mask",
            d: V.value,
            fill: B.maskColor,
            stroke: B.maskStrokeColor,
            "stroke-width": B.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, jT)
        ], 8, YT))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), ZT = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, JT = { class: "wf-palette-scroll" }, QT = {
  key: 0,
  class: "kx-loading"
}, eM = ["id"], tM = { class: "wf-palette-ico wf-palette-ico--note" }, nM = { class: "wf-palette-item-body" }, oM = { class: "wf-palette-item-t kx-cut" }, iM = { class: "wf-palette-item-s kx-cut" }, rM = { class: "wf-palette-ico wf-palette-ico--note" }, aM = { class: "wf-palette-item-body" }, sM = { class: "wf-palette-item-t kx-cut" }, lM = { class: "wf-palette-item-s kx-cut" }, uM = { class: "wf-palette-count" }, cM = ["id"], dM = { class: "wf-palette-count" }, fM = { class: "wf-palette-item-body" }, hM = { class: "wf-palette-item-t kx-cut" }, pM = {
  key: 0,
  class: "wf-palette-item-s kx-cut"
}, vM = /* @__PURE__ */ ye({
  __name: "Palette",
  props: {
    items: {},
    loading: { type: Boolean },
    errors: {}
  },
  emits: ["place", "place-note", "place-frame"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(""), r = j(/* @__PURE__ */ new Set(["Tools", "Destinations", "Notes"])), a = W(() => o.value.trim().length > 0);
    function s(y) {
      return a.value || !r.value.has(y);
    }
    const l = W(() => IN(n.items, o.value, lg));
    function c(y) {
      const w = new Set(r.value);
      w.has(y) ? w.delete(y) : w.add(y), r.value = w;
    }
    function u(y) {
      return `palette-group-${y.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = j(/* @__PURE__ */ new Set());
    function h(y, w) {
      return `${y}::${w}`;
    }
    function p(y, w) {
      return a.value || d.value.has(h(y, w));
    }
    function v(y, w) {
      const S = h(y, w), N = new Set(d.value);
      N.has(S) ? N.delete(S) : N.add(S), d.value = N;
    }
    function g(y) {
      if (y.items.length < $N)
        return y.items.map((S) => ({ kind: "item", key: S.paletteId, item: S }));
      const w = [];
      for (const S of CN(y.items)) {
        const N = p(y.cat, S.module);
        if (w.push({ kind: "sub", key: `s:${S.module}`, module: S.module, count: S.items.length, open: N }), N) for (const F of S.items) w.push({ kind: "item", key: `${S.module}:${F.paletteId}`, item: F });
      }
      return w;
    }
    function m(y, w) {
      y.dataTransfer && (y.dataTransfer.setData("application/wf-item", w.paletteId), y.dataTransfer.effectAllowed = "copy");
    }
    function b(y) {
      y.dataTransfer && (y.dataTransfer.setData("application/wf-item", "note:new"), y.dataTransfer.effectAllowed = "copy");
    }
    function E(y) {
      y.dataTransfer && (y.dataTransfer.setData("application/wf-item", "frame:new"), y.dataTransfer.effectAllowed = "copy");
    }
    return (y, w) => (x(), M("div", ZT, [
      z(f(zg), { class: "wf-palette-search" }, {
        default: ie(() => [
          z(f(Bg), null, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          z(f(st), {
            modelValue: o.value,
            "onUpdate:modelValue": w[0] || (w[0] = (S) => o.value = S),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      C("div", JT, [
        e.loading ? (x(), M("div", QT, [
          z(f(bt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          w[3] || (w[3] = C("span", null, "Loading the catalog…", -1))
        ])) : J("", !0),
        (x(!0), M(fe, null, Oe(l.value, (S) => (x(), M("div", {
          key: S.cat,
          class: "wf-palette-group"
        }, [
          S.cat === "Notes" ? (x(), M(fe, { key: 0 }, [
            z(f(pe), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": s(S.cat),
              "aria-controls": u(S.cat),
              onClick: (N) => c(S.cat)
            }, {
              default: ie(() => [
                z(f(ae), {
                  icon: s(S.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                w[4] || (w[4] = C("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            s(S.cat) ? (x(), M("div", {
              key: 0,
              id: u(S.cat)
            }, [
              z(f(pe), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: w[1] || (w[1] = (N) => i("place-note")),
                onDragstart: b
              }, {
                default: ie(() => [
                  C("span", tM, [
                    z(f(ae), {
                      icon: "tabler:note",
                      "aria-hidden": "true"
                    })
                  ]),
                  C("span", nM, [
                    Be((x(), M("span", oM, [...w[5] || (w[5] = [
                      ue("Sticky Note", -1)
                    ])])), [
                      [f(He)]
                    ]),
                    Be((x(), M("span", iM, [...w[6] || (w[6] = [
                      ue("Annotate the canvas", -1)
                    ])])), [
                      [f(He)]
                    ])
                  ])
                ]),
                _: 1
              }),
              s(S.cat) ? (x(), se(f(pe), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: w[2] || (w[2] = (N) => i("place-frame")),
                onDragstart: E
              }, {
                default: ie(() => [
                  C("span", rM, [
                    z(f(ae), {
                      icon: "tabler:box",
                      "aria-hidden": "true"
                    })
                  ]),
                  C("span", aM, [
                    Be((x(), M("span", sM, [...w[7] || (w[7] = [
                      ue("Frame", -1)
                    ])])), [
                      [f(He)]
                    ]),
                    Be((x(), M("span", lM, [...w[8] || (w[8] = [
                      ue("Group nodes in a colored region", -1)
                    ])])), [
                      [f(He)]
                    ])
                  ])
                ]),
                _: 1
              })) : J("", !0)
            ], 8, eM)) : J("", !0)
          ], 64)) : (x(), M(fe, { key: 1 }, [
            z(f(pe), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": s(S.cat),
              "aria-controls": u(S.cat),
              onClick: (N) => c(S.cat)
            }, {
              default: ie(() => [
                z(f(ae), {
                  icon: s(S.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                C("span", null, Z(S.cat), 1),
                C("span", uM, Z(S.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            s(S.cat) ? (x(), M("div", {
              key: 0,
              id: u(S.cat)
            }, [
              (x(!0), M(fe, null, Oe(g(S), (N) => (x(), M(fe, {
                key: N.key
              }, [
                N.kind === "sub" ? (x(), se(f(pe), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": N.open,
                  onClick: (F) => v(S.cat, N.module)
                }, {
                  default: ie(() => [
                    z(f(ae), {
                      icon: N.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    C("span", null, Z(N.module), 1),
                    C("span", dM, Z(N.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : (x(), se(f(pe), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (F) => i("place", N.item),
                  onDragstart: (F) => m(F, N.item)
                }, {
                  default: ie(() => [
                    C("span", {
                      class: Ie(["wf-palette-ico", `wf-palette-ico--${N.item.kind}`])
                    }, [
                      z(f(ae), {
                        icon: N.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    C("span", fM, [
                      Be((x(), M("span", hM, [
                        ue(Z(N.item.title), 1)
                      ])), [
                        [f(He)]
                      ]),
                      N.item.subtitle ? Be((x(), M("span", pM, [
                        ue(Z(N.item.subtitle), 1)
                      ])), [
                        [f(He)]
                      ]) : J("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, cM)) : J("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? (x(), se(f(Fe), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: ie(() => [
            ue(" Some catalogs couldn’t load. " + Z(e.errors[0]), 1)
          ]),
          _: 1
        })) : J("", !0)
      ])
    ]));
  }
});
function mM(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const gM = {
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
function yM(e, t = []) {
  const n = new Map(t.map((o) => [o.engine_node_id, o]));
  function i(o) {
    const r = /* @__PURE__ */ new Set();
    let a = n.get(o);
    for (; a && !r.has(a.engine_node_id); ) {
      r.add(a.engine_node_id);
      const s = a.title.trim();
      if (s && !Hh(s)) return s;
      a = n.get(a.parent_engine_node_id || "");
    }
    return "Step";
  }
  return e.map((o, r) => {
    const a = o.raw && typeof o.raw == "object" && !Array.isArray(o.raw) ? o.raw : {};
    let s = gM[o.type] || "Activity recorded";
    if (o.type === "node.updated") {
      const l = typeof a.status == "string" ? a.status : "", c = $g(l);
      s = l === "waiting" ? "Waiting" : c === "idle" ? "Updated" : c.charAt(0).toUpperCase() + c.slice(1);
    }
    if (o.type === "flow.failed") {
      const l = Ls({ status: "failed", error: typeof a.error == "string" ? a.error : void 0 });
      l && (s += `: ${l}`);
    }
    return {
      key: `${o.seq || r}:${o.type}:${o.engine_node_id || ""}`,
      occurredAt: o.occurred_at,
      title: o.engine_node_id ? i(o.engine_node_id) : "Workflow",
      outcome: s
    };
  });
}
const wM = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, bM = { class: "wf-run-section-h" }, _M = {
  key: 0,
  class: "wf-panel-note"
}, kM = {
  key: 2,
  class: "wf-panel-hint"
}, EM = {
  key: 3,
  class: "wf-timeline-list"
}, xM = { class: "wf-timeline-head" }, $M = { class: "wf-timeline-type" }, SM = { class: "wf-timeline-when" }, CM = { class: "wf-timeline-outcome" }, NM = /* @__PURE__ */ ye({
  __name: "RunTimeline",
  props: {
    workflowId: {},
    runId: {},
    nodeHeaders: {}
  },
  setup(e) {
    const t = e, n = j(!1), i = j(!1), o = j(""), r = j(null);
    async function a(s = !0) {
      s ? (n.value = !0, o.value = "", r.value = null) : i.value = !0;
      try {
        const l = s ? 0 : r.value?.next_offset ?? 0, c = await Sg(t.workflowId, t.runId, 100, l);
        !s && r.value && (c.events = [...r.value.events, ...c.events]), r.value = c;
      } catch (l) {
        o.value = We(l, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        n.value = !1, i.value = !1;
      }
    }
    return ke(() => [t.workflowId, t.runId], () => {
      a();
    }), Ye(() => {
      a();
    }), (s, l) => (x(), M("section", wM, [
      C("div", bM, [
        z(f(ae), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        l[2] || (l[2] = C("span", null, "Timeline", -1))
      ]),
      l[5] || (l[5] = C("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      n.value ? (x(), M("div", _M, [
        z(f(bt), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        l[3] || (l[3] = C("span", null, "Loading timeline…", -1))
      ])) : o.value ? (x(), se(f(Fe), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          ue(Z(o.value) + " ", 1),
          z(f(pe), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: l[0] || (l[0] = (c) => a())
          })
        ]),
        _: 1
      })) : r.value?.events.length ? (x(), M("ol", EM, [
        (x(!0), M(fe, null, Oe(f(yM)(r.value.events, e.nodeHeaders), (c) => (x(), M("li", {
          key: c.key,
          class: "wf-timeline-event"
        }, [
          C("div", xM, [
            C("span", $M, Z(c.title), 1)
          ]),
          C("span", SM, Z(f(tn)(c.occurredAt)), 1),
          C("p", CM, Z(c.outcome), 1)
        ]))), 128))
      ])) : (x(), M("p", kM, "No activity was recorded for this run.")),
      r.value?.next_offset != null ? (x(), se(f(pe), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: i.value,
        loading: i.value,
        onClick: l[1] || (l[1] = (c) => a(!1))
      }, {
        default: ie(() => [
          i.value ? J("", !0) : (x(), se(f(ae), {
            key: 0,
            icon: "tabler:plus",
            "aria-hidden": "true"
          })),
          l[4] || (l[4] = C("span", null, "Load more activity", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])) : J("", !0)
    ]));
  }
}), IM = { class: "wf-panel wf-panel--run" }, AM = { class: "wf-panel-hdr wf-panel-hdr--run" }, TM = { class: "wf-panel-how" }, MM = { key: 0 }, OM = { class: "wf-run-actions" }, RM = { class: "wf-run-actions" }, DM = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, PM = { class: "wf-panel-label" }, LM = {
  key: 0,
  class: "wf-run-status"
}, VM = {
  key: 0,
  class: "wf-run-timing"
}, zM = {
  key: 1,
  class: "wf-panel-note"
}, BM = {
  key: 0,
  class: "wf-run-fail"
}, FM = { class: "wf-run-fail-h" }, HM = {
  key: 0,
  class: "wf-run-fail-code"
}, qM = {
  key: 1,
  class: "wf-run-fail-note"
}, UM = { key: 0 }, WM = {
  key: 4,
  class: "wf-run-trace"
}, YM = { class: "wf-run-section-h" }, GM = { class: "wf-panel-hint" }, jM = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, XM = { key: 0 }, KM = {
  key: 1,
  class: "wf-run-tool-id"
}, ZM = {
  key: 5,
  class: "wf-panel-hint"
}, dd = /* @__PURE__ */ ye({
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
    const n = e, i = t, o = j(!1), r = j(null), a = j(""), s = j({});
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
    function h(H) {
      const _ = c(H);
      return s.value[d(H)] || u(_.title) || u(_.name) || "Tool";
    }
    function p(H) {
      return u(c(H).name);
    }
    async function v(H, _) {
      const $ = [...new Set(H.flatMap((k) => k.toolCalls.map(d).filter(Boolean)))];
      if ($.length)
        try {
          const { data: k } = await Bn.get(`/api/v1/agents/tools?ids=${encodeURIComponent($.join(","))}`);
          if (_ !== l) return;
          const A = {}, B = Array.isArray(k?.tools) ? k.tools : [];
          for (const q of B) {
            const U = u(q?.id), ne = u(q?.title);
            U && ne && (A[U] = ne);
          }
          s.value = A;
        } catch {
        }
    }
    async function g() {
      const H = ++l;
      r.value = null, s.value = {}, a.value = "";
      const _ = n.node;
      if (_) {
        o.value = !0;
        try {
          const $ = await Vd(n.workflowId, n.run.run_id, _.id), k = Cg($, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (H !== l) return;
          r.value = k, v(k.agentActions, H);
        } catch {
          a.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    ke(() => [n.run.run_id, n.node?.id, n.nodeStatus], g, { immediate: !0 }), Ye(() => {
      er("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const m = W(() => et(n.node?.title, n.node?.ref) || "Step"), b = W(() => {
      const H = r.value?.timing.durationMs;
      return H != null ? Ld(H) : "";
    }), E = W(() => {
      const H = r.value?.output;
      return H ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), y = W(() => {
      const H = r.value;
      return !!H && (H.input != null || E.value != null || H.error != null || H.agentActions.length > 0);
    }), w = W(() => {
      const H = n.run.step_data_retention_days, _ = Date.parse(n.run.finished_at ?? "");
      return H != null && Number.isFinite(_) && Date.now() - _ > H * 864e5;
    }), S = W(() => {
      const H = r.value;
      return H ? H.dataUnavailable || w.value && !y.value : !1;
    }), N = W(() => E.value != null), F = W(() => oo(n.run.flow_ref?.version ?? 0)), T = j("overview"), O = j(!1), P = j("");
    function V(H) {
      const _ = Ps(H);
      return _ === "ok" ? "success" : _ === "error" ? "danger" : "info";
    }
    async function I() {
      if (!O.value) {
        O.value = !0, P.value = "";
        try {
          qs(mM(n.run.run_id), await Ng(n.workflowId, n.run.run_id));
        } catch {
          P.value = "Couldn’t download the run details. Try again.";
        } finally {
          O.value = !1;
        }
      }
    }
    return (H, _) => (x(), M("aside", IM, [
      z(f(pe), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: _[0] || (_[0] = ($) => i("close"))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      C("div", AM, [
        z(f(ae), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        _[4] || (_[4] = C("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      C("p", TM, [
        z(f(wt), {
          class: "wf-run-status-tag",
          severity: V(f(co)(e.run)),
          value: f(uo)(f(co)(e.run))
        }, null, 8, ["severity", "value"]),
        z(f(wt), {
          class: "wf-run-version-tag",
          severity: F.value.kind === "published" ? "secondary" : "warn",
          value: F.value.label,
          title: F.value.title
        }, null, 8, ["severity", "value", "title"]),
        C("span", null, [
          ue(" Run " + Z(f(Vs)(e.run.run_id)) + " · started " + Z(f(tn)(e.run.started_at)), 1),
          e.run.finished_at ? (x(), M("span", MM, " · finished " + Z(f(tn)(e.run.finished_at)), 1)) : J("", !0),
          _[5] || (_[5] = ue(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      C("div", OM, [
        z(f(pe), {
          severity: "secondary",
          outlined: "",
          onClick: _[1] || (_[1] = ($) => i("rerun"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            _[6] || (_[6] = C("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        z(f(pe), {
          severity: "secondary",
          outlined: "",
          onClick: _[2] || (_[2] = ($) => i("exit-run"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            _[7] || (_[7] = C("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      C("div", RM, [
        z(f(pe), {
          severity: "secondary",
          outlined: "",
          disabled: O.value,
          loading: O.value,
          onClick: I
        }, {
          default: ie(() => [
            O.value ? J("", !0) : (x(), se(f(ae), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            _[8] || (_[8] = C("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      P.value ? (x(), se(f(Fe), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          ue(Z(P.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      z(f(Hg), {
        value: T.value,
        "onUpdate:value": _[3] || (_[3] = ($) => T.value = $),
        class: "wf-run-tabs"
      }, {
        default: ie(() => [
          z(f(Fg), { "aria-label": "Run inspector sections" }, {
            default: ie(() => [
              z(f(Ul), { value: "overview" }, {
                default: ie(() => [..._[9] || (_[9] = [
                  ue("Overview", -1)
                ])]),
                _: 1
              }),
              z(f(Ul), { value: "timeline" }, {
                default: ie(() => [..._[10] || (_[10] = [
                  ue("Timeline", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["value"]),
      T.value === "timeline" ? (x(), se(NM, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? (x(), M(fe, { key: 3 }, [
        C("div", PM, Z(m.value), 1),
        e.nodeStatus ? (x(), M("p", LM, [
          z(f(wt), {
            class: "wf-run-status-tag",
            severity: V(e.nodeStatus),
            value: f(uo)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          b.value ? (x(), M("span", VM, [
            z(f(ae), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            ue(Z(b.value), 1)
          ])) : J("", !0)
        ])) : J("", !0),
        o.value ? (x(), M("div", zM, [
          z(f(bt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          _[11] || (_[11] = C("span", null, "Loading this step’s data…", -1))
        ])) : a.value ? (x(), se(f(Fe), {
          key: 2,
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            ue(Z(a.value), 1)
          ]),
          _: 1
        })) : r.value ? (x(), M(fe, { key: 3 }, [
          r.value.error ? (x(), M("div", BM, [
            C("div", FM, [
              z(f(ae), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              C("span", null, Z(r.value.error.message), 1)
            ]),
            r.value.error.code ? (x(), M("span", HM, Z(r.value.error.code), 1)) : J("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? (x(), se(qn, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : J("", !0) : (x(), M("p", qM, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : J("", !0),
          S.value ? (x(), se(f(Fe), {
            key: 1,
            severity: "info",
            closable: !1
          }, {
            default: ie(() => [
              _[12] || (_[12] = ue("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? (x(), M("span", UM, ". Step data is kept for " + Z(e.run.step_data_retention_days) + " days.", 1)) : J("", !0)
            ]),
            _: 1
          })) : J("", !0),
          r.value.input != null ? (x(), se(qn, {
            key: 2,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : J("", !0),
          N.value ? (x(), se(qn, {
            key: 3,
            value: E.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : J("", !0),
          r.value.agentActions.length ? (x(), M("section", WM, [
            C("div", YM, [
              z(f(ae), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              _[13] || (_[13] = C("span", null, "Agent trace", -1))
            ]),
            (x(!0), M(fe, null, Oe(r.value.agentActions, ($, k) => (x(), M("div", {
              key: k,
              class: "wf-run-trace-item"
            }, [
              C("p", GM, Z($.toolCalls.length ? `Called ${$.toolCalls.length} tool${$.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              $.toolCalls.length ? (x(), M(fe, { key: 0 }, [
                C("ul", jM, [
                  (x(!0), M(fe, null, Oe($.toolCalls, (A, B) => (x(), M("li", { key: B }, [
                    C("strong", null, Z(h(A)), 1),
                    p(A) && p(A) !== h(A) ? (x(), M("span", XM, " · " + Z(p(A)), 1)) : J("", !0),
                    d(A) ? (x(), M("code", KM, Z(d(A)), 1)) : J("", !0)
                  ]))), 128))
                ]),
                z(qn, {
                  value: $.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : J("", !0),
              z(qn, {
                value: $.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : J("", !0),
          !y.value && !S.value ? (x(), M("p", ZM, "This step recorded no input or output in this run.")) : J("", !0)
        ], 64)) : J("", !0)
      ], 64)) : (x(), M("p", DM, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), JM = {
  key: 0,
  class: "kx-loading"
}, QM = {
  key: 2,
  class: "wf-sim-note"
}, eO = {
  key: 3,
  class: "wf-runs-list"
}, tO = { class: "wf-runs-meta" }, nO = { class: "wf-runs-time" }, oO = { class: "wf-runs-id" }, iO = ["title"], rO = {
  class: "wf-runs-duration",
  title: "Duration"
}, aO = /* @__PURE__ */ ye({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => Ig(n.rows).map((s) => ({
      row: s,
      ver: oo(s.flow_ref?.version ?? 0),
      cause: Ls(s),
      duration: s.started_at && s.finished_at ? Ld(Date.parse(s.finished_at) - Date.parse(s.started_at)) : "—"
    })));
    function r(s) {
      const l = Ps(s);
      return l === "ok" ? "success" : l === "error" ? "danger" : "info";
    }
    function a(s) {
      s || i("close");
    }
    return (s, l) => (x(), se(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ie(() => [
        e.loading ? (x(), M("div", JM, [
          z(f(bt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          l[0] || (l[0] = C("span", null, "Loading runs…", -1))
        ])) : e.error ? (x(), se(f(Fe), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            ue(Z(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? (x(), M("div", eO, [
          (x(!0), M(fe, null, Oe(o.value, ({ row: c, ver: u, cause: d, duration: h }) => (x(), se(f(pe), {
            key: c.run_id,
            class: "wf-runs-row",
            text: "",
            severity: "secondary",
            onClick: (p) => i("select", c)
          }, {
            default: ie(() => [
              z(f(wt), {
                class: "wf-run-status-tag",
                severity: r(f(co)(c)),
                value: f(uo)(f(co)(c))
              }, null, 8, ["severity", "value"]),
              C("span", tO, [
                C("span", nO, "Started " + Z(f(tn)(c.started_at || c.finished_at)), 1),
                C("span", oO, Z(f(Vs)(c.run_id)), 1),
                d ? Be((x(), M("span", {
                  key: 0,
                  class: "wf-runs-cause kx-cut",
                  title: d
                }, [
                  ue(Z(d), 1)
                ], 8, iO)), [
                  [f(He)]
                ]) : J("", !0)
              ]),
              C("span", rO, Z(h), 1),
              z(f(wt), {
                class: "wf-run-version-tag",
                severity: u.kind === "published" ? "secondary" : "warn",
                value: u.label,
                title: u.title
              }, null, 8, ["severity", "value", "title"]),
              z(f(ae), {
                icon: "tabler:chevron-right",
                class: "wf-runs-go",
                "aria-hidden": "true"
              })
            ]),
            _: 2
          }, 1032, ["onClick"]))), 128))
        ])) : (x(), M("p", QM, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function sO(e, t) {
  return t == null ? !1 : e > t;
}
function Ha(e, t) {
  return t ?? e.length;
}
function lO(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], i = e?.error_keys ?? [], o = Ha(t, e?.input_count), r = Ha(n, e?.output_count), a = Ha(i, e?.error_count);
  return {
    input: t,
    output: n,
    error: i,
    inputCount: o,
    outputCount: r,
    errorCount: a,
    empty: o === 0 && r === 0 && a === 0
  };
}
function qa(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function uO(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function cO(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function dO(e) {
  return e.map((t) => ({ id: t.id, name: cO(t.after || t.before, t.id) }));
}
function fO(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function hO(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const pO = {
  key: 0,
  class: "kx-loading"
}, vO = {
  key: 0,
  class: "wf-sim-note"
}, mO = { key: 0 }, gO = { key: 1 }, yO = { class: "wf-vers-list" }, wO = { class: "wf-vers-meta" }, bO = { class: "wf-vers-when" }, _O = {
  key: 0,
  class: "wf-vers-current"
}, kO = { class: "wf-vers-who kx-cut" }, EO = {
  key: 0,
  class: "wf-vers-detail"
}, xO = {
  key: 0,
  class: "kx-loading"
}, $O = { class: "wf-vers-detail-h" }, SO = { class: "wf-vers-detail-title" }, CO = {
  key: 0,
  class: "wf-sim-note"
}, NO = {
  key: 1,
  class: "wf-vers-io"
}, IO = { class: "wf-vers-io-row" }, AO = { class: "wf-vers-io-row" }, TO = { class: "wf-vers-io-row" }, MO = { class: "wf-vers-actions" }, OO = {
  key: 0,
  class: "wf-vers-compare"
}, RO = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, DO = { class: "wf-vers-detail-h" }, PO = { class: "wf-vers-detail-title" }, LO = {
  key: 0,
  class: "wf-panel-hint"
}, VO = /* @__PURE__ */ ye({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(!1), r = j(""), a = j([]), s = j(null), l = j(null), c = j(!1), u = j(""), d = j(null), h = j(null), p = j(!1), v = j(""), g = j(!1), m = j(""), b = Bd();
    async function E() {
      o.value = !0, r.value = "";
      try {
        a.value = await Fd(n.workflowId), a.value.length && y(a.value[0].version);
      } catch ($) {
        r.value = We($, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function y($) {
      s.value = $, l.value = null, u.value = "", h.value = null, v.value = "", c.value = !0;
      try {
        const k = await Hd(n.workflowId, $);
        if (s.value !== $) return;
        l.value = k;
      } catch (k) {
        u.value = We(k, "Couldn’t load this version.");
      } finally {
        s.value === $ && (c.value = !1);
      }
    }
    Ye(E), ke(() => n.workflowId, () => {
      s.value = null, l.value = null, E();
    });
    const w = W(() => a.value[0] ?? null), S = W(() => sO(n.definitionEditSeq, w.value?.def_seq)), N = W(() => l.value ? lO(l.value.interface) : null), F = W(() => {
      const $ = a.value.findIndex((k) => k.version === s.value);
      return $ >= 0 ? a.value[$ + 1]?.version ?? null : null;
    }), T = W(() => d.value || F.value), O = W(() => a.value.filter(($) => $.version !== s.value)), P = W(() => [
      { label: "previous version", value: null },
      ...O.value.map(($) => ({ label: `v${$.version}`, value: $.version }))
    ]);
    async function V() {
      if (!(s.value == null || T.value == null || p.value)) {
        p.value = !0, v.value = "", h.value = null;
        try {
          const $ = Math.min(s.value, T.value), k = Math.max(s.value, T.value);
          h.value = await Dg(n.workflowId, $, k);
        } catch ($) {
          v.value = We($, "Couldn’t load this version diff.");
        } finally {
          p.value = !1;
        }
      }
    }
    async function I() {
      if (!(s.value == null || g.value)) {
        g.value = !0, m.value = "";
        try {
          i("restore", await Pg(n.workflowId, s.value));
        } catch ($) {
          m.value = We($, "Couldn’t restore this version as a new draft.");
        } finally {
          g.value = !1;
        }
      }
    }
    function H() {
      if (s.value == null || g.value) return;
      const $ = {
        group: "version-restore",
        header: "Restore as new draft",
        message: uO(s.value),
        rejectLabel: "Cancel",
        acceptLabel: "Create new draft",
        accept: () => {
          I();
        }
      };
      b.require($);
    }
    function _($) {
      $ || i("close");
    }
    return ($, k) => (x(), M(fe, null, [
      z(f(qd), { group: "version-restore" }),
      z(f(en), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": _
      }, {
        default: ie(() => [
          o.value ? (x(), M("div", pO, [
            z(f(bt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            k[1] || (k[1] = C("span", null, "Loading versions…", -1))
          ])) : r.value ? (x(), se(f(Fe), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              ue(Z(r.value), 1)
            ]),
            _: 1
          })) : (x(), M(fe, { key: 2 }, [
            a.value.length ? (x(), M(fe, { key: 1 }, [
              C("p", {
                class: Ie(["wf-vers-draft", S.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                z(f(ae), {
                  icon: S.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                S.value ? (x(), M("span", mO, "Draft has unpublished edits since v" + Z(w.value?.version) + ".", 1)) : (x(), M("span", gO, "Draft matches v" + Z(w.value?.version) + " — nothing to publish.", 1))
              ], 2),
              C("div", yO, [
                (x(!0), M(fe, null, Oe(a.value, (A, B) => (x(), se(f(pe), {
                  key: A.version,
                  class: Ie(["wf-vers-row", A.version === s.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (q) => y(A.version)
                }, {
                  default: ie(() => [
                    z(f(wt), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${A.version}`
                    }, null, 8, ["value"]),
                    C("span", wO, [
                      C("span", bO, [
                        ue(Z(f(tn)(A.created_at)), 1),
                        B === 0 ? (x(), M("span", _O, "Current")) : J("", !0)
                      ]),
                      Be((x(), M("span", kO, [
                        ue(Z(A.created_by || "Unknown"), 1)
                      ])), [
                        [f(He)]
                      ])
                    ]),
                    z(f(ae), {
                      icon: "tabler:chevron-right",
                      class: "wf-runs-go",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]))), 128))
              ]),
              s.value != null ? (x(), M("section", EO, [
                c.value ? (x(), M("div", xO, [
                  z(f(bt), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${s.value}`
                  }, null, 8, ["aria-label"]),
                  C("span", null, "Loading v" + Z(s.value) + "…", 1)
                ])) : u.value ? (x(), se(f(Fe), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: ie(() => [
                    ue(Z(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && N.value ? (x(), M(fe, { key: 2 }, [
                  C("div", $O, [
                    C("span", SO, "v" + Z(l.value.version) + " inputs and results", 1),
                    k[2] || (k[2] = C("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  N.value.empty ? (x(), M("p", CO, "This version does not define expected input, a result, or error details.")) : (x(), M("dl", NO, [
                    C("div", IO, [
                      k[3] || (k[3] = C("dt", null, "In", -1)),
                      C("dd", null, Z(f(qa)(N.value.input, N.value.inputCount)), 1)
                    ]),
                    C("div", AO, [
                      k[4] || (k[4] = C("dt", null, "Out", -1)),
                      C("dd", null, Z(f(qa)(N.value.output, N.value.outputCount)), 1)
                    ]),
                    C("div", TO, [
                      k[5] || (k[5] = C("dt", null, "Error", -1)),
                      C("dd", null, Z(f(qa)(N.value.error, N.value.errorCount)), 1)
                    ])
                  ])),
                  C("div", MO, [
                    O.value.length ? (x(), M("label", OO, [
                      k[6] || (k[6] = ue("Compare with ", -1)),
                      z(f(Nt), {
                        modelValue: d.value,
                        "onUpdate:modelValue": k[0] || (k[0] = (A) => d.value = A),
                        options: P.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : J("", !0),
                    z(f(pe), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !T.value || p.value,
                      loading: p.value,
                      onClick: V
                    }, {
                      default: ie(() => [
                        p.value ? J("", !0) : (x(), se(f(ae), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        k[7] || (k[7] = C("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    z(f(pe), {
                      disabled: g.value,
                      loading: g.value,
                      onClick: H
                    }, {
                      default: ie(() => [
                        g.value ? J("", !0) : (x(), se(f(ae), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        k[8] || (k[8] = C("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  m.value ? (x(), se(f(Fe), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: ie(() => [
                      ue(Z(m.value), 1)
                    ]),
                    _: 1
                  })) : J("", !0),
                  h.value ? (x(), M("section", RO, [
                    C("div", DO, [
                      C("span", PO, "Changes from v" + Z(h.value.from_version) + " to v" + Z(h.value.to_version), 1),
                      k[9] || (k[9] = C("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(hO)(h.value) ? (x(), M(fe, { key: 1 }, [
                      h.value.interface.changes.length ? (x(), se(f(Fe), {
                        key: 0,
                        class: "wf-vers-compat",
                        severity: "warn",
                        closable: !1
                      }, {
                        default: ie(() => [
                          z(f(ae), {
                            icon: "tabler:alert-triangle",
                            "aria-hidden": "true"
                          }),
                          C("div", null, [
                            k[10] || (k[10] = C("strong", null, "Expected input or result changed", -1)),
                            (x(!0), M(fe, null, Oe(h.value.interface.changes, (A, B) => (x(), M("span", { key: B }, Z(f(fO)(A)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : J("", !0),
                      (x(!0), M(fe, null, Oe([{ label: "Steps added", rows: h.value.graph.nodes.added }, { label: "Steps removed", rows: h.value.graph.nodes.removed }, { label: "Steps changed", rows: h.value.graph.nodes.changed }, { label: "Connections added", rows: h.value.graph.edges.added }, { label: "Connections removed", rows: h.value.graph.edges.removed }, { label: "Connections changed", rows: h.value.graph.edges.changed }], (A) => Be((x(), M("div", {
                        key: A.label,
                        class: "wf-vers-diff-group"
                      }, [
                        C("strong", null, Z(A.label), 1),
                        (x(!0), M(fe, null, Oe(f(dO)(A.rows), (B) => (x(), M("span", {
                          key: B.id
                        }, Z(B.name), 1))), 128))
                      ])), [
                        [Qm, A.rows.length]
                      ])), 128))
                    ], 64)) : (x(), M("p", LO, "No input, result, step, or connection changes were recorded."))
                  ])) : J("", !0)
                ], 64)) : J("", !0)
              ])) : J("", !0)
            ], 64)) : (x(), M("p", vO, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), zO = {
  "aria-label": "Run published Workflow",
  class: "wf-published-run"
}, BO = {
  key: 0,
  role: "alert"
}, FO = {
  key: 1,
  role: "status"
}, HO = {
  key: 0,
  role: "alert"
}, qO = /* @__PURE__ */ ye({
  __name: "PublishedRunPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(null), r = j({}), a = j(!0), s = j(!1), l = j("");
    let c = 0;
    const u = W(() => JSON.stringify({ kind: "workflow", flow_ref: { kind: "flow", id: n.workflowId, version: n.publishedVersion }, input: r.value }));
    async function d() {
      const h = ++c;
      s.value = !1, l.value = "", r.value = {}, a.value = !0;
      try {
        if (!n.workflowId || !Number.isInteger(n.publishedVersion) || n.publishedVersion < 1) throw new Error("Publish this Workflow before running a published version");
        const p = await Hd(n.workflowId, n.publishedVersion);
        if (h !== c) return;
        if (p.version !== n.publishedVersion) throw new Error("Published version does not match the request");
        o.value = p.input_schema, s.value = !0;
      } catch (p) {
        h === c && (l.value = qg(p, "Could not read the published Workflow"));
      }
    }
    return ke(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), tt(() => {
      c += 1;
    }), (h, p) => (x(), M("section", zO, [
      C("header", null, [
        p[3] || (p[3] = C("h2", null, "Run published Workflow", -1)),
        C("button", {
          type: "button",
          class: "p-button p-button-secondary",
          onClick: p[0] || (p[0] = (v) => i("close"))
        }, "Close published run")
      ]),
      C("p", null, "Run published version " + Z(e.publishedVersion) + " with the selected account. Follow its progress in Past runs.", 1),
      l.value ? (x(), M("p", BO, Z(l.value), 1)) : s.value ? (x(), M(fe, { key: 2 }, [
        z(Fs, {
          mode: "value",
          schema: o.value,
          "model-value": r.value,
          "reset-key": f(c),
          rows: 5,
          "onUpdate:modelValue": p[1] || (p[1] = (v) => r.value = v),
          onValid: p[2] || (p[2] = (v) => a.value = v)
        }, null, 8, ["schema", "model-value", "reset-key"]),
        a.value ? J("", !0) : (x(), M("p", HO, "Fix the input before queuing a run.")),
        a.value ? (x(), se(ci, {
          key: 1,
          tag: "wc-manual-task-launcher",
          attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
        }, null, 8, ["attrs"])) : J("", !0)
      ], 64)) : (x(), M("p", FO, "Loading published input…"))
    ]));
  }
}), UO = { class: "wf-trigger-description" }, WO = { class: "wf-trigger-body" }, YO = {
  key: 2,
  class: "wf-trigger-loading"
}, GO = /* @__PURE__ */ ye({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => lN(n.workflowId, n.publishedVersion)), r = j(!1), a = j("");
    Ye(async () => {
      try {
        await er(o.value.tag, { timeoutMs: 8e3 }), r.value = !0;
      } catch {
        a.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function s(l) {
      l || i("close");
    }
    return (l, c) => (x(), se(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(aN),
      class: "wf-trigger-modal",
      "onUpdate:visible": s
    }, {
      default: ie(() => [
        C("p", UO, Z(f(sN)), 1),
        C("div", WO, [
          r.value ? (x(), se(Zt(o.value.tag), so({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => i("close"))
          }), null, 16)) : a.value ? (x(), se(f(Fe), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              ue(Z(a.value), 1)
            ]),
            _: 1
          })) : (x(), M("div", YO, [
            z(f(bt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading triggers"
            }),
            c[1] || (c[1] = C("span", null, "Loading triggers…", -1))
          ]))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
}), jO = {
  key: 0,
  class: "wf-callpick-selected"
}, XO = { class: "wf-callpick-selected-top" }, KO = { class: "wf-callpick-badges" }, ZO = { class: "wf-callpick-io" }, JO = { class: "wf-callpick-ico" }, QO = { class: "wf-callpick-main" }, eR = { class: "wf-callpick-title kx-cut" }, tR = { class: "wf-callpick-meta" }, nR = { key: 0 }, oR = { key: 1 }, iR = { class: "wf-callpick-schema" }, rR = ["title"], aR = /* @__PURE__ */ ye({
  __name: "FlowPicker",
  props: {
    workflowId: {},
    selectedId: {},
    upstreamSchema: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(!1), r = j(""), a = j([]);
    async function s() {
      o.value = !0, r.value = "";
      try {
        const m = await Ad({ filter: "published" });
        a.value = m.map((b) => cg(b, {}, [], n.workflowId)).filter((b) => b.callable && !!b.published_version);
      } catch (m) {
        r.value = m instanceof Error ? m.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    Ye(s), ke(() => n.workflowId, s);
    function l(m, b) {
      return m.title.toLowerCase().includes(b) || m.trigger_label.toLowerCase().includes(b) || m.id.toLowerCase().includes(b);
    }
    const c = W(() => a.value.find((m) => m.id === n.selectedId) || null);
    function u(m) {
      return fl(n.upstreamSchema, m.input_schema);
    }
    function d(m) {
      const b = u(m).status;
      return b === "error" ? "tabler:alert-triangle" : b === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function h(m) {
      const b = u(m);
      return b.status === "error" ? b.message || "Needs mapping" : b.status === "ok" ? "Input matches" : "Input unknown";
    }
    function p(m) {
      return [m.id === n.selectedId && "is-selected", m.is_current && "is-current"];
    }
    function v(m) {
      return m.is_current;
    }
    function g(m) {
      return m.id === n.selectedId;
    }
    return (m, b) => (x(), se(ug, {
      rows: a.value,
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
      "is-disabled": v,
      "is-emphasized": g,
      "empty-class": "wf-palette-empty",
      onSelect: b[0] || (b[0] = (E) => i("select", E))
    }, {
      "before-list": ie(() => [
        c.value ? (x(), M("div", jO, [
          C("div", XO, [
            z(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            C("span", null, Z(c.value.title), 1)
          ]),
          C("div", KO, [
            z(f(wt), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? (x(), se(f(wt), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : J("", !0)
          ]),
          C("div", ZO, [
            C("span", null, [
              b[1] || (b[1] = C("strong", null, "In", -1)),
              ue(Z(c.value.input_summary), 1)
            ]),
            C("span", null, [
              b[2] || (b[2] = C("strong", null, "Child out", -1)),
              ue(Z(c.value.output_summary), 1)
            ]),
            b[3] || (b[3] = C("span", null, [
              C("strong", null, "Step out"),
              ue("Run details")
            ], -1))
          ])
        ])) : J("", !0)
      ]),
      row: ie(({ item: E }) => [
        C("span", JO, [
          z(f(ae), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        C("span", QO, [
          Be((x(), M("span", eR, [
            ue(Z(E.title), 1)
          ])), [
            [f(He)]
          ]),
          C("span", tR, [
            E.is_current ? (x(), M("span", nR, "Current")) : J("", !0),
            C("span", null, "v" + Z(E.published_version), 1),
            E.has_draft_changes ? (x(), M("span", oR, "Draft")) : J("", !0)
          ]),
          C("span", iR, [
            C("span", null, [
              b[4] || (b[4] = C("strong", null, "In", -1)),
              ue(Z(E.input_summary), 1)
            ]),
            C("span", null, [
              b[5] || (b[5] = C("strong", null, "Out", -1)),
              ue(Z(E.output_summary), 1)
            ])
          ])
        ]),
        C("span", {
          class: Ie(["wf-callpick-compat", `is-${u(E).status}`]),
          title: h(E)
        }, [
          z(f(ae), {
            icon: d(E),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, rR)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), sR = {
  class: "wf-retries",
  "aria-label": "Retries"
}, lR = { class: "wf-retry-heading" }, uR = { class: "wf-panel-hint" }, cR = { class: "wf-retry-field" }, dR = { class: "wf-panel-hint" }, fR = ["for"], hR = { class: "wf-panel-hint" }, pR = { class: "wf-retry-field" }, vR = { class: "wf-panel-hint" }, mR = { class: "wf-retry-field" }, gR = { class: "wf-panel-hint" }, yR = { class: "wf-retry-heading" }, wR = ["for"], bR = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, _R = { class: "wf-panel-hint" }, kR = /* @__PURE__ */ ye({
  __name: "RetryPolicyPanel",
  props: {
    node: {},
    execution: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.node.retry_policy || n.execution.retry_policy || void 0), r = W(() => n.execution.retry_policy || void 0), a = W(() => o.value?.maximum_attempts === 0), s = W(() => a.value && !h(n.node.schedule_to_close_timeout || n.execution.schedule_to_close_timeout).trim()), l = ["NotFound", "AlreadyExists", "Invalid", "PermissionDenied", "Unavailable", "Internal", "Canceled", "Conflict", "Timeout", "RateLimited"], c = [
      { field: "initial_interval", label: "Initial interval", default: "1s" },
      { field: "maximum_interval", label: "Maximum interval", default: "100 × initial interval" }
    ], u = [
      { field: "start_to_close_timeout", label: "Per-attempt timeout" },
      { field: "schedule_to_close_timeout", label: "Total window" }
    ];
    function d(v, g) {
      const m = { ...o.value, [v]: g };
      g === void 0 && delete m[v], i("update-node", { retry_policy: m });
    }
    function h(v) {
      return typeof v == "number" ? `${v}ms` : String(v ?? "");
    }
    function p(v) {
      return v.target.value.trim();
    }
    return (v, g) => (x(), M("section", sR, [
      C("div", lR, [
        g[5] || (g[5] = C("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? (x(), se(f(pe), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: g[1] || (g[1] = (m) => i("update-node", { retry_policy: !1 }))
        })) : (x(), se(f(pe), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: g[0] || (g[0] = (m) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      C("p", uR, Z(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? (x(), M(fe, { key: 0 }, [
        C("div", cR, [
          g[6] || (g[6] = C("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          z(f(fo), {
            "input-id": "wf-retry-attempts",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.maximum_attempts ?? 3,
            "aria-label": "Maximum attempts",
            "use-grouping": !1,
            min: 0,
            max: Number.MAX_SAFE_INTEGER,
            "max-fraction-digits": 0,
            "onUpdate:modelValue": g[2] || (g[2] = (m) => d("maximum_attempts", m ?? void 0))
          }, null, 8, ["model-value", "max"]),
          C("p", dR, "Block default: " + Z(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        (x(), M(fe, null, Oe(c, (m) => C("div", {
          key: m.field,
          class: "wf-retry-field"
        }, [
          C("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, Z(m.label), 9, fR),
          z(f(st), {
            id: `wf-retry-${m.field}`,
            class: "wf-input",
            "model-value": h(o.value[m.field]),
            "aria-label": m.label,
            placeholder: m.default,
            onChange: (b) => d(m.field, p(b) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          C("p", hR, "Block default: " + Z(h(r.value?.[m.field]) || (r.value ? m.default : "no policy")), 1)
        ])), 64)),
        C("div", pR, [
          g[7] || (g[7] = C("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          z(f(fo), {
            "input-id": "wf-retry-backoff",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.backoff_coefficient ?? 2,
            "aria-label": "Backoff coefficient",
            min: 1,
            "max-fraction-digits": 6,
            "use-grouping": !1,
            "onUpdate:modelValue": g[3] || (g[3] = (m) => d("backoff_coefficient", m ?? void 0))
          }, null, 8, ["model-value"]),
          C("p", vR, "Block default: " + Z(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        C("div", mR, [
          g[8] || (g[8] = C("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          z(f(zs), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": g[4] || (g[4] = (m) => d("non_retryable_error_types", m ?? []))
          }, null, 8, ["model-value"]),
          C("p", gR, "Block default: " + Z(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : J("", !0),
      (x(), M(fe, null, Oe(u, (m) => C("div", {
        key: m.field,
        class: "wf-retry-field"
      }, [
        C("div", yR, [
          C("label", {
            class: "wf-retry-label",
            for: `wf-retry-${m.field}`
          }, Z(m.label), 9, wR),
          e.node[m.field] !== void 0 && e.node[m.field] !== !1 ? (x(), se(f(pe), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${m.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (b) => i("update-node", { [m.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : J("", !0)
        ]),
        z(f(st), {
          id: `wf-retry-${m.field}`,
          class: "wf-input",
          "model-value": h(e.node[m.field] || e.execution[m.field]),
          "aria-label": m.label,
          "aria-required": m.field === "schedule_to_close_timeout" && a.value,
          invalid: m.field === "schedule_to_close_timeout" && s.value,
          placeholder: "No timeout",
          onChange: (b) => i("update-node", { [m.field]: p(b) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        m.field === "schedule_to_close_timeout" && s.value ? (x(), M("p", bR, "A zero attempt limit requires a positive total window.")) : J("", !0),
        C("p", _R, "Block default: " + Z(h(e.execution[m.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
});
function Lp(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const ER = 8;
function xR(e, t) {
  const n = Lp(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : ER, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function $R(e, t) {
  return { kind: "for_each", config: {
    ...Lp(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
const SR = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", CR = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", NR = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", IR = "How many items run at the same time. Default 8.", AR = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", TR = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", MR = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function OR(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function RR(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function DR(e) {
  return "config" in e;
}
const si = "The assistant couldn’t draft these settings.";
async function PR(e) {
  let t;
  try {
    t = (await Bn.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: $n(o, si) } : zd(i) === 404 ? { error: Wl, unavailable: !0 } : o ? { error: $n(o, si) } : { error: i instanceof Error && i.message ? i.message : si };
  }
  if (!t || typeof t != "object") return { error: Wl, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: $n(n, si) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const LR = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, VR = ["for"], zR = { class: "wf-config-assist__compose" }, BR = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, FR = { class: "wf-config-assist__preview-head" }, HR = {
  key: 0,
  class: "wf-config-assist__notes"
}, qR = { class: "wf-config-assist__changes" }, UR = {
  key: 0,
  class: "wf-config-assist__before"
}, WR = { class: "wf-config-assist__after" }, YR = { class: "wf-config-assist__actions" }, Ua = "This step changed while the draft was being prepared. Review the current settings and draft again.", Vp = /* @__PURE__ */ ye({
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
    const n = e, i = t, o = j(""), r = j(!1), a = j(""), s = j(""), l = j(null), c = j(null), u = j(null), d = j(!1);
    let h = 0, p = "";
    function v($) {
      const k = /* @__PURE__ */ new WeakSet();
      function A(B, q) {
        if (q > 20) return "[max-depth]";
        if (!B || typeof B != "object") return B;
        if (k.has(B)) return "[cycle]";
        if (k.add(B), Array.isArray(B)) {
          const ne = B.map((ce) => A(ce, q + 1));
          return k.delete(B), ne;
        }
        const U = {};
        for (const ne of Object.keys(B).sort())
          U[ne] = A(B[ne], q + 1);
        return k.delete(B), U;
      }
      try {
        return JSON.stringify(A($, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const g = W(() => v([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), m = W(() => c.value || n.configSchema || {}), b = W(() => v(n.currentConfig)), E = W(() => v([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function y() {
      const $ = r.value || l.value !== null;
      h += 1, p = "", o.value = "", r.value = !1, a.value = $ ? Ua : "", s.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    ke(g, y, { flush: "sync" }), ke(b, ($) => {
      if (p && $ === p) {
        p = "";
        return;
      }
      const k = r.value || l.value !== null;
      h += 1, r.value = !1, l.value = null, s.value = "", u.value = null, d.value = !1, k && (a.value = Ua);
    }, { flush: "sync" }), tt(() => {
      h += 1;
    });
    function w($, k) {
      return v($) === v(k);
    }
    function S($) {
      const k = m.value.properties;
      if (k && typeof k == "object" && !Array.isArray(k)) {
        const A = k[$];
        if (A && typeof A == "object" && !Array.isArray(A)) {
          const B = A.title;
          if (typeof B == "string" && B.trim()) return B.trim();
        }
      }
      return $.replace(/_/g, " ").replace(/^./, (A) => A.toUpperCase());
    }
    function N($) {
      if ($ === void 0) return "Not set";
      if (typeof $ == "string") return $ || "Empty";
      if (Array.isArray($)) return `${$.length} item${$.length === 1 ? "" : "s"}`;
      if ($ && typeof $ == "object") {
        const k = $, A = k.properties && typeof k.properties == "object" && !Array.isArray(k.properties) ? Object.keys(k.properties) : [];
        if (k.type === "object" || A.length) {
          const B = Array.isArray(k.required) ? k.required.length : 0;
          return `${A.length} field${A.length === 1 ? "" : "s"}${B ? ` · ${B} required` : ""}`;
        }
        try {
          return JSON.stringify(k, null, 2);
        } catch {
          return "Settings";
        }
      }
      try {
        return JSON.stringify($);
      } catch {
        return String($);
      }
    }
    const F = W(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map(($) => ({
      key: $,
      label: S($),
      before: n.currentConfig[$],
      after: l.value?.[$],
      changed: !w(n.currentConfig[$], l.value?.[$])
    })));
    function T($, k = 0) {
      if (!$ || typeof $ != "object" || Array.isArray($) || k > 12) return k > 12;
      const A = $;
      if (A.picker != null || A.class != null) return !0;
      const B = A.properties;
      return B && typeof B == "object" && !Array.isArray(B) && Object.values(B).some((q) => T(q, k + 1)) || T(A.items, k + 1) ? !0 : T(A.additionalProperties, k + 1);
    }
    function O($, k, A) {
      const B = A && typeof A == "object" && !Array.isArray(A) ? A : {};
      if (!(B.type === "object" || !!B.properties && typeof B.properties == "object" && !Array.isArray(B.properties)) || !$ || typeof $ != "object" || Array.isArray($) || !k || typeof k != "object" || Array.isArray(k)) return k;
      const U = B.properties && typeof B.properties == "object" && !Array.isArray(B.properties) ? B.properties : {}, ne = { ...$ };
      for (const [ce, G] of Object.entries(k)) {
        const Q = U[ce] ?? (B.additionalProperties && typeof B.additionalProperties == "object" ? B.additionalProperties : void 0);
        ne[ce] = O(ne[ce], G, Q);
      }
      return ne;
    }
    function P($) {
      const k = m.value.properties, A = k && typeof k == "object" && !Array.isArray(k) ? k : {};
      if (!Object.keys(A).length) return { ...n.currentConfig, ...$ };
      const B = {};
      for (const [q, U] of Object.entries($)) {
        const ne = A[q], ce = ne && typeof ne == "object" && !Array.isArray(ne) ? ne : {};
        T(ce) || (B[q] = U);
      }
      return O(n.currentConfig, B, m.value);
    }
    async function V() {
      const $ = o.value.trim();
      if (!$ || r.value) return;
      r.value = !0;
      const k = ++h, A = E.value;
      a.value = "", d.value = !1;
      const B = await PR({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: $,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (k === h) {
        if (A !== E.value) {
          r.value = !1, l.value = null, s.value = "", a.value = Ua;
          return;
        }
        if (r.value = !1, !DR(B)) {
          a.value = B.error, l.value = null, s.value = "";
          return;
        }
        B.configSchema && (c.value = B.configSchema), l.value = P(B.config), s.value = B.notes || "";
      }
    }
    function I() {
      l.value = null, s.value = "", a.value = "";
    }
    function H() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const $ = { ...l.value };
      p = v($), i("accept", $), l.value = null, s.value = "", d.value = !0;
    }
    function _() {
      if (!u.value) return;
      const $ = { ...u.value };
      p = v($), i("undo", $), u.value = null, d.value = !1;
    }
    return ($, k) => (x(), M("section", LR, [
      C("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, VR),
      C("div", zR, [
        z(f(Bs), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": k[0] || (k[0] = (A) => o.value = A),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            ot(qe(V, ["meta", "prevent"]), ["enter"]),
            ot(qe(V, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        z(f(pe), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || r.value,
          loading: r.value,
          onClick: V
        }, {
          default: ie(() => [
            r.value ? J("", !0) : (x(), se(f(ae), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            C("span", null, Z(r.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      a.value ? (x(), se(f(Fe), {
        key: 0,
        class: "wf-config-assist__error",
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          ue(Z(a.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      l.value ? (x(), M("div", BR, [
        C("div", FR, [
          k[1] || (k[1] = C("strong", null, "Review drafted settings", -1)),
          C("span", null, Z(F.value.filter((A) => A.changed).length) + " changed", 1)
        ]),
        s.value ? (x(), M("p", HR, Z(s.value), 1)) : J("", !0),
        C("dl", qR, [
          (x(!0), M(fe, null, Oe(F.value, (A) => (x(), M("div", {
            key: A.key,
            class: Ie({ "is-unchanged": !A.changed })
          }, [
            C("dt", null, Z(A.label), 1),
            C("dd", null, [
              A.changed ? (x(), M("span", UR, Z(N(A.before)), 1)) : J("", !0),
              C("span", WR, Z(N(A.after)), 1)
            ])
          ], 2))), 128))
        ]),
        C("div", YR, [
          z(f(pe), {
            class: "wf-config-assist__accept",
            onClick: H
          }, {
            default: ie(() => [...k[2] || (k[2] = [
              ue("Accept", -1)
            ])]),
            _: 1
          }),
          z(f(pe), {
            severity: "secondary",
            text: "",
            onClick: I
          }, {
            default: ie(() => [...k[3] || (k[3] = [
              ue("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? (x(), se(f(Fe), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: ie(() => [
          k[5] || (k[5] = C("span", null, "Draft applied. You can edit every field below.", -1)),
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: _
          }, {
            default: ie(() => [...k[4] || (k[4] = [
              ue("Undo", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })) : J("", !0)
    ]));
  }
});
function li(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function GR(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function zp(e, t = !1) {
  const n = [];
  function i(o, r = "", a = 0) {
    if (a > 10) return;
    const s = li(o), l = li(s.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = li(u), h = r ? `${r}.${c}` : c, p = GR(d), v = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      p === "array" ? t && n.push({ path: h, label: v, type: p }) : p === "unknown" && Object.keys(li(d.properties)).length ? i(d, h, a + 1) : t || n.push({ path: h, label: v, type: p });
    }
  }
  return i(e), n;
}
function fd(e) {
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
function jR(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function XR(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const a = e.value.trim();
  if (!a) return "";
  const s = t === "number" && Number.isFinite(Number(a)) ? String(Number(a)) : jR(a);
  return `${o} ${r} ${s}`;
}
function KR(e, t = "output") {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = e.trim().match(new RegExp(`^${n}\\.([A-Za-z_][\\w.]*)\\s*(==|!=|>=|<=|>|<)\\s*(.+)$`));
  if (!i) return null;
  const [, o, r, a] = i;
  if ((r === "==" || r === "!=") && (a === "true" || a === "false"))
    return { field: o, operator: a === "true" === (r === "==") ? "truthy" : "falsy", value: "" };
  const s = { "==": "eq", "!=": "neq", ">": "gt", ">=": "gte", "<": "lt", "<=": "lte" }[r];
  if (!s) return null;
  let l = a.trim();
  return (l.startsWith("'") && l.endsWith("'") || l.startsWith('"') && l.endsWith('"')) && (l = l.slice(1, -1)), { field: o, operator: s, value: l };
}
const ZR = ["aria-label"], JR = {
  key: 0,
  class: "wf-predicate-row"
}, QR = { key: 0 }, eD = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, tD = { class: "wf-predicate-advanced" }, hd = /* @__PURE__ */ ye({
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
    const n = e, i = t, o = W(() => zp(n.schema)), r = j({ field: "", operator: "eq", value: "" }), a = j(!0), s = j("");
    let l = !1;
    const c = W(() => o.value.find((w) => w.path === r.value.field)), u = W(() => fd(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), h = W(() => c.value?.type === "number" ? "number" : "text"), p = W(() => {
      const w = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(w) ? w : null;
    });
    function v(w) {
      s.value = w || "";
      const S = KR(w || "", n.root);
      S && o.value.some((N) => N.path === S.field) ? (r.value = S, a.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, a.value = !w);
    }
    ke(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      v(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function g(w) {
      l = !0, s.value = w, i("update:modelValue", w);
    }
    function m() {
      const w = XR(r.value, c.value?.type || "unknown", n.root);
      g(w);
    }
    function b(w) {
      r.value.value = w == null ? "" : String(w), m();
    }
    function E(w) {
      r.value.field = w || "";
      const S = fd(c.value?.type || "unknown").map((N) => N.value);
      S.includes(r.value.operator) || (r.value.operator = S[0] || "eq"), r.value.value = "", m();
    }
    function y(w) {
      w && (r.value.operator = w, m());
    }
    return (w, S) => (x(), M("section", {
      class: Ie(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? (x(), M("div", JR, [
        C("label", null, [
          S[4] || (S[4] = C("span", null, "Field", -1)),
          z(f(Nt), {
            "model-value": r.value.field || null,
            options: o.value,
            "option-label": "label",
            "option-value": "path",
            placeholder: "Choose a field…",
            "aria-label": "Condition field",
            "onUpdate:modelValue": E
          }, null, 8, ["model-value", "options"])
        ]),
        C("label", null, [
          S[5] || (S[5] = C("span", null, "Check", -1)),
          z(f(Nt), {
            "model-value": r.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": y
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? (x(), M("label", QR, [
          S[6] || (S[6] = C("span", null, "Value", -1)),
          h.value === "number" ? (x(), se(f(fo), {
            key: 0,
            "model-value": p.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": b
          }, null, 8, ["model-value", "disabled"])) : (x(), se(f(st), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": S[0] || (S[0] = (N) => r.value.value = N),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: m
          }, null, 8, ["modelValue", "disabled"]))
        ])) : J("", !0)
      ])) : (x(), M("p", eD, "Connect a step with declared output fields to build this visually.")),
      z(f(Ug), {
        collapsed: a.value,
        "onUpdate:collapsed": S[3] || (S[3] = (N) => a.value = N),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ie(() => [
          C("div", tD, [
            z(f(st), {
              modelValue: s.value,
              "onUpdate:modelValue": S[1] || (S[1] = (N) => s.value = N),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: S[2] || (S[2] = (N) => g(s.value.trim()))
            }, null, 8, ["modelValue"]),
            S[7] || (S[7] = C("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, ZR));
  }
}), nD = { class: "wf-panel-hint" }, oD = { class: "wf-panel-hint" }, iD = { class: "wf-panel-hint" }, rD = { class: "wf-panel-hint" }, aD = { class: "wf-panel-hint" }, sD = { class: "wf-panel-hint" }, lD = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, uD = /* @__PURE__ */ ye({
  __name: "LogicNodePanel",
  props: {
    workflowId: {},
    node: {},
    upstreamSchema: {},
    combineBranchConflict: {}
  },
  emits: ["update-node"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.node?.config || {}), r = j("");
    ke(() => n.node?.id, () => {
      n.node?.kind === "branch" && (r.value = OR(o.value));
    }, { immediate: !0 });
    function a() {
      i("update-node", { config: RR(o.value, r.value) });
    }
    function s($) {
      r.value = $, a();
    }
    function l($) {
      s(typeof $.predicate == "string" ? $.predicate : "");
    }
    const c = j(""), u = j(0);
    ke(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const $ = Number(o.value.max_iterations);
      u.value = Number.isFinite($) && $ > 0 ? $ : 0;
    }, { immediate: !0 });
    function d() {
      const $ = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? $.max_iterations = Math.round(u.value) : delete $.max_iterations, i("update-node", { config: $ });
    }
    function h($) {
      const k = Number($);
      u.value = Number.isFinite(k) ? k : 0, d();
    }
    function p($) {
      c.value = $, d();
    }
    const v = j(""), g = j(8), m = j(!1), b = W(() => zp(n.upstreamSchema, !0)), E = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    ke(() => n.node?.id, () => {
      if (!Ei(n.node?.kind)) return;
      const $ = xR(n.node?.kind, o.value);
      v.value = $.sourceKey, g.value = $.batchSize, m.value = $.continueOnError;
    }, { immediate: !0 });
    function y() {
      i("update-node", $R(o.value, {
        sourceKey: v.value,
        batchSize: g.value,
        continueOnError: m.value
      }));
    }
    function w($) {
      v.value = $ || "", y();
    }
    function S($) {
      m.value = $, y();
    }
    function N($) {
      const k = Number($);
      g.value = Math.max(1, Math.round(Number.isFinite(k) ? k : 1)), y();
    }
    const F = j("wait_all"), T = j("object"), O = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], P = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    ke(() => n.node?.id, () => {
      Yi(n.node?.kind) && (F.value = jC(n.node?.kind, o.value), T.value = XC(o.value));
    }, { immediate: !0 });
    const V = W(
      () => F.value === "wait_all" && n.combineBranchConflict ? JC(n.combineBranchConflict) : ""
    );
    function I() {
      i("update-node", KC(o.value, F.value, T.value));
    }
    function H($) {
      $ && (F.value = $, I());
    }
    function _($) {
      $ && (T.value = $, I());
    }
    return ($, k) => e.node.kind === "branch" ? (x(), M(fe, { key: 0 }, [
      k[1] || (k[1] = C("p", { class: "wf-panel-hint" }, [
        ue("Set the condition, then connect "),
        C("strong", null, "True"),
        ue(" and "),
        C("strong", null, "False"),
        ue(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      k[2] || (k[2] = C("div", { class: "wf-panel-label" }, "Condition", -1)),
      z(hd, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": s
      }, null, 8, ["model-value", "schema"]),
      z(Vp, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: r.value },
        "upstream-schema": e.upstreamSchema,
        onAccept: l,
        onUndo: l
      }, null, 8, ["workflow-id", "reset-key", "current-config", "upstream-schema"]),
      k[3] || (k[3] = C("div", {
        class: "wf-branch-outcomes",
        "aria-label": "Condition outcomes"
      }, [
        C("p", null, [
          C("strong", null, "True"),
          C("span", null, "runs when the condition matches")
        ]),
        C("p", null, [
          C("strong", null, "False"),
          C("span", null, "runs when it does not")
        ])
      ], -1))
    ], 64)) : e.node.kind === "cycle" ? (x(), M(fe, { key: 1 }, [
      k[4] || (k[4] = C("p", { class: "wf-panel-hint" }, [
        ue("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        C("strong", null, "each pass"),
        ue(" port; the "),
        C("strong", null, "when done"),
        ue(" port continues after the loop.")
      ], -1)),
      k[5] || (k[5] = C("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      z(hd, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value", "schema"]),
      C("p", nD, Z(f(SR)), 1),
      k[6] || (k[6] = C("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      z(f(fo), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value"]),
      C("p", oD, Z(f(CR)), 1)
    ], 64)) : f(Ei)(e.node.kind) ? (x(), M(fe, { key: 2 }, [
      C("p", iD, Z(f(NR)), 1),
      k[7] || (k[7] = C("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      b.value.length ? (x(), se(f(Nt), {
        key: 0,
        "model-value": v.value || null,
        options: b.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": w
      }, null, 8, ["model-value", "options"])) : (x(), se(f(st), {
        key: 1,
        modelValue: v.value,
        "onUpdate:modelValue": k[0] || (k[0] = (A) => v.value = A),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: y
      }, null, 8, ["modelValue"])),
      k[8] || (k[8] = C("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      k[9] || (k[9] = C("div", { class: "wf-panel-label" }, "Batch size", -1)),
      z(f(fo), {
        "model-value": g.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": N
      }, null, 8, ["model-value"]),
      C("p", rD, Z(f(IR)), 1),
      k[10] || (k[10] = C("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      z(f(Nt), {
        "model-value": m.value,
        options: E,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": S
      }, null, 8, ["model-value"]),
      C("p", aD, Z(m.value ? f(AR) : f(TR)), 1)
    ], 64)) : f(Yi)(e.node.kind) ? (x(), M(fe, { key: 3 }, [
      k[11] || (k[11] = C("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      k[12] || (k[12] = C("div", { class: "wf-panel-label" }, "When to continue", -1)),
      z(f(Nt), {
        "model-value": F.value,
        options: O,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": H
      }, null, 8, ["model-value"]),
      C("p", sD, Z(F.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      V.value ? (x(), M("p", lD, [
        z(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ue(" " + Z(V.value), 1)
      ])) : J("", !0),
      k[13] || (k[13] = C("div", { class: "wf-panel-label" }, "Combine as", -1)),
      z(f(Nt), {
        "model-value": T.value,
        options: P,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": _
      }, null, 8, ["model-value"]),
      k[14] || (k[14] = C("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : J("", !0);
  }
}), Kn = "data-kx-cut-title";
function cD(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Wa(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && cD(e))
    e.hasAttribute(Kn) || e.setAttribute(Kn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(Kn)) {
    const i = e.getAttribute(Kn) ?? "";
    i ? e.setAttribute("title", i) : e.removeAttribute("title"), e.removeAttribute(Kn);
  }
}
const Ya = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Wa(e, n.text)), n.observer.observe(e)), Wa(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Wa(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, dD = { class: "fm-top" }, fD = {
  key: 0,
  class: "fm-note"
}, hD = {
  key: 1,
  class: "fm-err"
}, pD = {
  key: 2,
  class: "fm-armbar"
}, vD = {
  key: 3,
  class: "fm-contract-missing"
}, mD = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, gD = {
  key: 5,
  class: "fm-cols"
}, yD = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, wD = { class: "fm-col-hd" }, bD = { class: "fm-pills" }, _D = ["aria-expanded", "aria-label", "onClick"], kD = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, ED = ["title", "onClick", "onDragstart"], xD = { class: "fm-pill-name kx-cut" }, $D = { class: "fm-pill-type" }, SD = {
  key: 0,
  class: "fm-empty"
}, CD = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, ND = { class: "fm-col-hd" }, ID = { class: "fm-raw" }, AD = ["value", "placeholder"], TD = {
  key: 1,
  class: "fm-rows"
}, MD = {
  key: 0,
  class: "fm-empty"
}, OD = ["data-test", "onDragover", "onDragleave", "onDrop"], RD = ["aria-label", "onClick"], DD = { class: "fm-row-name kx-cut" }, PD = {
  key: 0,
  class: "fm-req"
}, LD = { class: "fm-row-type" }, VD = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, zD = {
  key: 0,
  class: "fm-simple-row"
}, BD = ["value", "aria-label", "onChange"], FD = { value: "" }, HD = ["value"], qD = ["aria-label", "onClick"], UD = {
  key: 1,
  class: "fm-row-body"
}, WD = ["value", "aria-label", "onChange"], YD = {
  key: 0,
  value: "skip"
}, GD = ["onClick"], jD = ["value", "placeholder", "aria-label", "onInput"], XD = ["value", "placeholder", "aria-label", "onInput"], KD = ["aria-label", "onClick"], ZD = {
  key: 2,
  class: "fm-empty"
}, JD = /* @__PURE__ */ ye({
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
    const n = e, i = t, o = j([]), r = j(!1), a = j(""), s = j(null), l = j({}), c = j(null), u = j(!1), d = j(!1), h = W(() => n.sourceRoot || "output"), p = W(() => Th(n.sourceSchema, h.value)), v = W(() => nS(n.sourceSchema, h.value)), g = W(() => p.value.length ? p.value : v.value ? [v.value] : []), m = W(() => Do(n.targetSchema)), b = W(() => m.value.length > 0), E = W(() => !!s.value), y = W(() => {
      const L = /* @__PURE__ */ new Map(), R = (D) => D.forEach((Y) => {
        L.set(Y.expr, Y), Y.children.length && R(Y.children);
      });
      return R(g.value), L;
    }), w = W(() => {
      const L = [], R = (D) => {
        for (const Y of D)
          L.push(Y), Y.expandable && l.value[Y.path] && R(Y.children);
      };
      return R(g.value), L;
    }), S = W(() => {
      const L = [], R = (D) => D.forEach((Y) => {
        L.push(Y), R(Y.children);
      });
      return R(g.value), L;
    }), N = W(() => r.value ? a.value.trim() ? [] : m.value.filter((L) => L.required).map((L) => L.title || L.key) : ll(m.value, o.value)), F = W(() => r.value ? "" : rS(m.value, o.value)), T = W(() => Fn(n.targetSchema)), O = W(() => T.value ? !b.value && !r.value ? "No mapping needed" : b.value ? F.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), P = W(() => !!F.value || !T.value), V = W(() => d.value ? "" : r.value ? a.value.trim() : vs(o.value));
    function I() {
      if (s.value = null, d.value = !1, !b.value) {
        a.value = cl(n.modelValue), r.value = a.value !== "", o.value = [];
        return;
      }
      const L = ms(n.targetSchema, n.modelValue), R = (n.modelValue || "").trim() ? [] : Oh(n.sourceSchema, n.targetSchema, h.value), D = new Map(R.map((Y) => [Y.key, Y]));
      o.value = L.rows.map((Y) => D.get(Y.key) || Y), d.value = R.length > 0, a.value = L.raw, r.value = L.raw !== "";
    }
    ke(() => n.resetKey, I, { immediate: !0 }), ke(V, (L) => i("update:modelValue", L)), ke(N, (L) => i("update:missing", L), { immediate: !0 });
    function H(L) {
      return o.value.find((R) => R.key === L) || { key: L, mode: "skip", value: "" };
    }
    function _(L) {
      return (L.mode === "expr" || L.mode === "static") && (L.value ?? "") !== "";
    }
    function $(L) {
      const R = H(L.key);
      if (R.mode !== "expr" || !R.value) return "neutral";
      const D = y.value.get(R.value.trim());
      return D ? aS(D.type, L.type) : "neutral";
    }
    function k(L) {
      s.value = s.value === L ? null : L;
    }
    function A(L) {
      l.value = { ...l.value, [L]: !l.value[L] };
    }
    function B(L, R) {
      d.value = !1, o.value = o.value.map((D) => D.key === L ? { ...D, mode: "expr", value: R } : D);
    }
    function q(L) {
      s.value && (B(L, s.value), s.value = null);
    }
    function U(L, R) {
      R ? B(L, R) : G(L), s.value = null;
    }
    function ne(L, R) {
      d.value = !1, o.value = o.value.map((D) => D.key === L ? { ...D, mode: R } : D);
    }
    function ce(L, R) {
      d.value = !1, o.value = o.value.map((D) => D.key === L ? { ...D, value: R } : D);
    }
    function G(L) {
      d.value = !1;
      const R = m.value.find((D) => D.key === L);
      o.value = o.value.map((D) => D.key === L ? { key: L, mode: R?.required ? "static" : "skip", value: "", type: D.type } : D), s.value = null;
    }
    function Q(L, R) {
      L.dataTransfer && (L.dataTransfer.setData("text/plain", R), L.dataTransfer.effectAllowed = "copy"), s.value = R;
    }
    function K(L, R) {
      L.preventDefault(), c.value = R;
    }
    function X(L) {
      c.value === L && (c.value = null);
    }
    function oe(L, R) {
      L.preventDefault();
      const D = L.dataTransfer?.getData("text/plain") || s.value;
      D && (B(R, D), s.value = null), c.value = null;
    }
    function le() {
      d.value = !1, a.value = vs(o.value), r.value = !0, s.value = null;
    }
    function he() {
      const L = ms(n.targetSchema, a.value);
      o.value = L.rows, L.raw === "" && (r.value = !1);
    }
    function _e(L) {
      a.value = L.target.value;
    }
    function $e(L) {
      L.key === "Escape" && s.value && (s.value = null, L.stopPropagation());
    }
    function me(L) {
      if (L.mode === "static" && L.value) return `Fixed value: ${L.value}`;
      if (L.mode === "expr" && L.value) {
        const R = `${h.value}.`;
        return L.value.startsWith(R) ? `From ${L.value.slice(R.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const ge = W(() => `{ field: ${h.value}.value }`);
    return (L, R) => (x(), M("div", {
      class: Ie(["fm", { "fm--armed": E.value }]),
      onKeydown: $e
    }, [
      C("div", dD, [
        C("span", {
          class: Ie(["fm-status", P.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          z(f(ae), {
            icon: P.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          C("span", null, Z(O.value), 1)
        ], 2),
        e.showAssist && T.value ? (x(), M("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: R[0] || (R[0] = (D) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          z(f(ae), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          C("span", null, Z(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : J("", !0)
      ]),
      e.assistPending ? (x(), M("p", fD, "Drafting a field mapping…")) : e.assistError ? (x(), M("p", hD, [
        z(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        ue(" " + Z(e.assistError), 1)
      ])) : J("", !0),
      E.value ? (x(), M("div", pD, [
        z(f(ae), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        C("span", null, [
          R[2] || (R[2] = ue("Mapping ", -1)),
          C("code", null, Z(s.value), 1),
          R[3] || (R[3] = ue(" — pick a target field, or press Esc.", -1))
        ])
      ])) : J("", !0),
      e.simple && !T.value ? (x(), M("div", vD, [
        z(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        R[4] || (R[4] = C("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !b.value && !r.value ? (x(), M("p", mD, " This step takes no input fields, so the connection passes through without a mapping. ")) : (x(), M("div", gD, [
        C("section", yD, [
          C("div", wD, Z(e.sourceTitle || "From"), 1),
          C("div", bD, [
            (x(!0), M(fe, null, Oe(w.value, (D) => (x(), M("div", {
              key: D.expr,
              class: "fm-pill-row",
              style: Ue({ "--fm-depth": `${D.depth * 14}px` })
            }, [
              D.expandable ? (x(), M("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[D.path],
                "aria-label": `Expand ${D.name}`,
                onClick: (Y) => A(D.path)
              }, [
                z(f(ae), {
                  icon: l.value[D.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, _D)) : (x(), M("span", kD)),
              C("button", {
                type: "button",
                class: Ie(["fm-pill", { "is-sel": s.value === D.expr }]),
                draggable: "true",
                title: D.description || D.expr,
                onClick: (Y) => k(D.expr),
                onDragstart: (Y) => Q(Y, D.expr)
              }, [
                Be((x(), M("span", xD, [
                  ue(Z(D.name), 1)
                ])), [
                  [f(Ya)]
                ]),
                C("span", $D, Z(D.type), 1)
              ], 42, ED)
            ], 4))), 128)),
            w.value.length ? J("", !0) : (x(), M("p", SD, " No fields are available from the previous step yet. "))
          ])
        ]),
        C("section", CD, [
          C("div", ND, Z(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? (x(), M(fe, { key: 0 }, [
            C("label", ID, [
              R[5] || (R[5] = C("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              C("textarea", {
                class: "fm-raw-input",
                value: a.value,
                rows: "4",
                spellcheck: "false",
                placeholder: ge.value,
                "aria-label": "Mapping expression",
                onInput: _e
              }, null, 40, AD)
            ]),
            R[6] || (R[6] = C("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? (x(), M("p", ZD, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : (x(), M("div", TD, [
            m.value.length ? J("", !0) : (x(), M("p", MD, "This target takes no input — nothing to map.")),
            (x(!0), M(fe, null, Oe(m.value, (D) => (x(), M("div", {
              key: D.key,
              class: Ie(["fm-row", {
                "fm-row--needed": D.required && N.value.includes(D.title || D.key),
                "is-drop": c.value === D.key,
                "is-mapped": _(H(D.key))
              }]),
              "data-test": `fm-row-${D.key}`,
              onDragover: (Y) => K(Y, D.key),
              onDragleave: (Y) => X(D.key),
              onDrop: (Y) => oe(Y, D.key)
            }, [
              C("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": E.value ? `Map ${s.value} into ${D.title}` : D.title,
                onClick: (Y) => q(D.key)
              }, [
                Be((x(), M("span", DD, [
                  ue(Z(D.title), 1)
                ])), [
                  [f(Ya)]
                ]),
                D.required ? (x(), M("span", PD, "required")) : J("", !0),
                C("span", LD, Z(D.type || "any"), 1),
                $(D) === "mismatch" ? (x(), M("span", VD, "type?")) : J("", !0),
                E.value ? (x(), se(f(ae), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : J("", !0)
              ], 8, RD),
              e.simple && !u.value ? (x(), M("div", zD, [
                Be((x(), M("select", {
                  class: "fm-simple-value kx-cut",
                  value: H(D.key).mode === "expr" ? H(D.key).value : "",
                  "aria-label": `Choose a source field for ${D.title}`,
                  onChange: (Y) => U(D.key, Y.target.value)
                }, [
                  C("option", FD, Z(me(H(D.key))), 1),
                  (x(!0), M(fe, null, Oe(S.value, (Y) => (x(), M("option", {
                    key: Y.expr,
                    value: Y.expr
                  }, Z(Y.name), 9, HD))), 128))
                ], 40, BD)), [
                  [f(Ya)]
                ]),
                _(H(D.key)) ? (x(), M("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${D.title}`,
                  title: "Clear",
                  onClick: (Y) => G(D.key)
                }, [
                  z(f(ae), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, qD)) : J("", !0)
              ])) : (x(), M("div", UD, [
                C("select", {
                  class: "fm-mode",
                  value: H(D.key).mode,
                  "aria-label": `How to fill ${D.title}`,
                  onChange: (Y) => ne(D.key, Y.target.value)
                }, [
                  R[7] || (R[7] = C("option", { value: "expr" }, "Field / expression", -1)),
                  R[8] || (R[8] = C("option", { value: "static" }, "Fixed value", -1)),
                  D.required ? J("", !0) : (x(), M("option", YD, "Leave empty"))
                ], 40, WD),
                H(D.key).mode === "skip" ? (x(), M("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (Y) => q(D.key)
                }, Z(E.value ? "Drop it here" : "Left empty"), 9, GD)) : H(D.key).mode === "static" ? (x(), M("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: H(D.key).value,
                  placeholder: D.description || "value",
                  "aria-label": `${D.title} fixed value`,
                  onInput: (Y) => ce(D.key, Y.target.value)
                }, null, 40, jD)) : (x(), M("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: H(D.key).value,
                  placeholder: s.value || `${h.value}.field`,
                  "aria-label": `${D.title} expression`,
                  onInput: (Y) => ce(D.key, Y.target.value)
                }, null, 40, XD)),
                _(H(D.key)) ? (x(), M("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${D.title}`,
                  title: "Clear",
                  onClick: (Y) => G(D.key)
                }, [
                  z(f(ae), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, KD)) : J("", !0)
              ]))
            ], 42, OD))), 128))
          ]))
        ])
      ])),
      e.simple && (b.value || r.value) ? (x(), M("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: R[1] || (R[1] = (D) => u.value = !u.value)
      }, Z(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : b.value && !r.value ? (x(), M("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Write the whole expression myself ")) : b.value && r.value ? (x(), M("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: he
      }, " Back to fields ")) : J("", !0),
      e.simple && u.value && b.value && !r.value ? (x(), M("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Edit the complete expression ")) : J("", !0),
      e.simple && u.value && b.value && r.value ? (x(), M("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: he
      }, " Back to field mapping ")) : J("", !0)
    ], 34));
  }
}), Qi = "The assistant couldn’t generate a mapping.", Bp = 11e4;
function Fp(e) {
  if (zd(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? $n(t, e instanceof Error && e.message ? e.message : Qi) : e instanceof Error && e.message ? e.message : Qi;
}
async function QD(e, t, n, i, o = {}, r) {
  try {
    const a = {
      edge: {
        source_id: t.source_id,
        target_id: t.target_id,
        transform: t.transform || ""
      },
      upstream_schema: n ?? null,
      downstream_schema: i ?? null
    };
    o.upstreamSample !== void 0 && (a.upstream_sample = o.upstreamSample), o.downstreamSample !== void 0 && (a.downstream_sample = o.downstreamSample);
    const { data: s } = await Bn.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, a, { timeout: Bp, signal: r });
    return s && s.success === !1 ? { error: $n(s, Qi) } : s && typeof s.transform == "string" ? { transform: s.transform } : { error: "The assistant returned no mapping." };
  } catch (a) {
    return { error: Fp(a) };
  }
}
async function eP(e, t, n, i, o, r, a, s = {}, l) {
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
      available_steps: a
    };
    s.upstreamSample !== void 0 && (c.upstream_sample = s.upstreamSample), s.downstreamSample !== void 0 && (c.downstream_sample = s.downstreamSample);
    const { data: u } = await Bn.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: Bp, signal: l });
    return u && u.success === !1 ? { error: $n(u, Qi) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: Fp(c) };
  }
}
function tP(e) {
  return "transform" in e && typeof e.transform == "string";
}
function nP(e) {
  return "kind" in e;
}
const oP = { class: "wf-edge-route" }, iP = ["title"], rP = ["title"], aP = { class: "wf-panel-foot" }, sP = /* @__PURE__ */ ye({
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
    const n = e, i = t, o = j(""), r = j(null), a = j(0);
    let s = null;
    function l() {
      s?.abort(), s = null, r.value = null;
    }
    ke(() => n.edge?.id, () => {
      l(), o.value = n.edge?.transform || "", r.value = null;
    }, { immediate: !0 });
    const c = W(() => `${n.edge?.id || ""}:${a.value}`);
    function u(v) {
      o.value = v, i("update-edge", { transform: v });
    }
    async function d(v) {
      try {
        const g = await Dd(n.workflowId, 5);
        for (const m of g) {
          const b = await Vd(n.workflowId, m.run_id, v), E = Ag(b);
          if (E != null) return E;
        }
      } catch {
      }
      return null;
    }
    async function h() {
      if (!n.edge) return;
      l();
      const v = new AbortController(), g = n.edge.id;
      s = v, r.value = { kind: "loading" };
      const m = await d(n.edge.source_id);
      if (v.signal.aborted || s !== v || n.edge.id !== g) return;
      const b = await QD(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        m != null ? { upstreamSample: m } : {},
        v.signal
      );
      v.signal.aborted || s !== v || n.edge.id !== g || (s = null, tP(b) ? (o.value = b.transform, i("update-edge", { transform: b.transform }), r.value = null, a.value++) : r.value = { kind: "error", message: b.error });
    }
    function p() {
      l();
    }
    return tt(l), (v, g) => (x(), M(fe, null, [
      g[2] || (g[2] = C("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        C("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      C("h3", oP, [
        Be((x(), M("span", {
          class: "wf-edge-route-name kx-cut",
          title: e.sourceTitle || "Previous step"
        }, [
          ue(Z(e.sourceTitle || "Previous step"), 1)
        ], 8, iP)), [
          [f(He)]
        ]),
        z(f(ae), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        Be((x(), M("span", {
          class: "wf-edge-route-name kx-cut",
          title: e.targetTitle || "Next step"
        }, [
          ue(Z(e.targetTitle || "Next step"), 1)
        ], 8, rP)), [
          [f(He)]
        ])
      ]),
      g[3] || (g[3] = C("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      g[4] || (g[4] = C("div", { class: "wf-panel-label" }, "Data", -1)),
      z(JD, {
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
      g[5] || (g[5] = C("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      C("div", aP, [
        z(f(pe), {
          severity: "danger",
          onClick: g[0] || (g[0] = (m) => i("remove-edge"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            g[1] || (g[1] = C("span", null, "Delete connection", -1))
          ]),
          _: 1
        })
      ])
    ], 64));
  }
}), lP = { class: "wf-panel-hdr wf-panel-hdr--note" }, uP = { class: "wf-panel-hdr-kind" }, cP = { class: "wf-sr-only" }, dP = { class: "wf-panel-foot" }, fP = /* @__PURE__ */ ye({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.note?.kind === "frame"), r = [...rl], a = W({
      get: () => n.note?.color || "amber",
      set: (l) => i("update-note", { color: l })
    }), s = j("");
    return ke(() => n.note?.id, () => {
      s.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => (x(), M(fe, null, [
      C("div", lP, [
        C("span", uP, Z(o.value ? "Frame" : "Note"), 1)
      ]),
      z(f(zs), {
        modelValue: a.value,
        "onUpdate:modelValue": c[0] || (c[0] = (u) => a.value = u),
        class: "wf-note-colors",
        options: r,
        "option-label": "key",
        "option-value": "key",
        "aria-label": o.value ? "Frame color" : "Note color"
      }, {
        option: ie(({ option: u }) => [
          C("span", {
            class: Ie(["wf-note-color-dot", f(al)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          C("span", cP, Z(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? (x(), M(fe, { key: 0 }, [
        c[7] || (c[7] = C("div", { class: "wf-panel-label" }, "Title", -1)),
        z(f(st), {
          modelValue: s.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => s.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => i("update-note", { text: s.value })),
          onKeydown: c[3] || (c[3] = ot((u) => i("update-note", { text: s.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = C("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : (x(), M(fe, { key: 1 }, [
        z(f(Bs), {
          modelValue: s.value,
          "onUpdate:modelValue": c[4] || (c[4] = (u) => s.value = u),
          class: "wf-textarea",
          rows: "6",
          placeholder: "Write a note… markdown supported",
          "aria-label": "Note text",
          onChange: c[5] || (c[5] = (u) => i("update-note", { text: s.value }))
        }, null, 8, ["modelValue"]),
        c[9] || (c[9] = C("p", { class: "wf-panel-hint" }, "Markdown supported — headings, lists, links, and code.", -1))
      ], 64)),
      C("div", dP, [
        z(f(pe), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            C("span", null, "Delete " + Z(o.value ? "frame" : "note"), 1)
          ]),
          _: 1
        })
      ])
    ], 64));
  }
});
function hP(e) {
  const t = dg(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, a] of Object.entries(n)) {
    const s = a && typeof a == "object" ? { ...a } : {};
    i.has(r) && (s.required = !0), o[r] = s;
  }
  return Object.keys(o).length ? o : void 0;
}
function pP(e) {
  const t = hP(e);
  return t ? { config_schema: t } : null;
}
const vP = { class: "wf-panel" }, mP = { class: "wf-panel-hdr-kind" }, gP = { class: "wf-panel-how" }, yP = { class: "wf-boundary-tag" }, wP = { class: "wf-panel-hint" }, bP = {
  key: 0,
  class: "wf-panel-hint"
}, _P = { class: "wf-panel-label" }, kP = {
  key: 0,
  class: "wf-panel-hint"
}, EP = {
  key: 0,
  class: "wf-panel-label"
}, xP = {
  key: 1,
  class: "wf-panel-hint"
}, $P = { class: "wf-panel-hint" }, SP = {
  key: 5,
  class: "wf-panel-foot"
}, CP = { class: "wf-panel-hint wf-panel-pinned-note" }, NP = {
  key: 6,
  class: "wf-panel-foot"
}, IP = "wc-schema-form", pd = /* @__PURE__ */ ye({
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
    const n = e, i = t, o = W(() => n.node ? xi(n.node.kind, n.node.ref) : null), r = j({});
    ke(() => [n.node?.id, n.node?.config], () => {
      r.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function a(q) {
      r.value = q, i("update-node", { config: q });
    }
    const s = W(() => n.node?.kind === "block" && !!n.node.ref), l = W(() => n.node?.ref ? fg[n.node.ref]?.execution : void 0), c = W(() => s.value && ["function", "tool"].includes(l.value?.kind || "")), u = W(() => s.value && hg(n.node?.ref)), d = W(() => !n.node || !s.value ? null : pP(Hl(n.node.ref))), h = W(() => n.node?.ref === "kickside.inbox:block.review" && d.value?.config_schema.assignee?.readOnly === !0), p = W(() => h.value && typeof r.value.assignee == "string" && r.value.assignee !== ""), v = W(() => {
      const q = d.value;
      if (!q || !h.value) return q;
      const U = { ...q.config_schema };
      return delete U.assignee, { config_schema: U };
    });
    function g() {
      if (!p.value) return;
      const q = { ...r.value };
      delete q.assignee, a(q);
    }
    const m = W(() => n.node && s.value ? pg(n.node.ref) : void 0), b = W(() => vg(v.value, "workflow-extension-node")), E = W(() => mg(v.value, "workflow-extension-node")), y = W(() => {
      const q = E.value && typeof E.value == "object" ? E.value.properties : null;
      return q && typeof q == "object" && !Array.isArray(q) ? Object.keys(q) : [];
    }), w = W(() => Object.fromEntries(
      y.value.filter((q) => r.value[q] !== void 0).map((q) => [q, r.value[q]])
    )), S = W(() => !!n.node && Os(n.node.kind)), N = W(() => !!n.node && (S.value || n.node.pinned === !0 || !!n.node.boundary)), F = W(() => n.node && S.value ? gg[n.node.kind] : ""), T = W(() => {
      const q = r.value[F.value];
      return q && typeof q == "object" && !Array.isArray(q) ? q : { type: "object", properties: {} };
    }), O = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function P(q) {
      F.value && a({ ...r.value, [F.value]: q });
    }
    function V(q) {
      !n.node || !q || typeof q != "object" || Array.isArray(q) || a({ ...r.value, ...q });
    }
    function I(q) {
      if (!b.value || !q || typeof q != "object" || Array.isArray(q)) return;
      const U = b.value.key;
      U in q && a({ ...r.value, [U]: q[U] });
    }
    function H(q) {
      if (!n.node) return;
      const U = { ...r.value };
      for (const ne of y.value) delete U[ne];
      Object.assign(U, q), a(U);
    }
    const _ = W(() => {
      const q = r.value.flow_ref;
      return q && typeof q == "object" && !Array.isArray(q) ? String(q.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function $(q) {
      n.node && i("update-node", {
        title: q.title,
        config: {
          flow_ref: {
            kind: "flow",
            id: q.id,
            version: q.published_version
          }
        }
      });
    }
    const k = W(() => {
      const q = n.node?.kind;
      return q === "branch" || q === "cycle" || Ei(q) || Yi(q);
    }), A = j("");
    ke(() => n.node?.id, () => {
      A.value = et(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function B() {
      const q = A.value.trim();
      n.node && q && q !== n.node.title && i("update-node", { title: q });
    }
    return (q, U) => (x(), M("aside", vP, [
      z(f(pe), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close",
        "aria-label": "Close inspector",
        onClick: U[0] || (U[0] = (ne) => i("close"))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      e.node && o.value ? (x(), M(fe, { key: 0 }, [
        C("div", {
          class: Ie(["wf-panel-hdr", f(Md)(o.value.hueVar)])
        }, [
          U[9] || (U[9] = C("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          C("span", mP, Z(o.value.label), 1)
        ], 2),
        z(f(st), {
          modelValue: A.value,
          "onUpdate:modelValue": U[1] || (U[1] = (ne) => A.value = ne),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: B,
          onKeydown: ot(B, ["enter"])
        }, null, 8, ["modelValue"]),
        C("p", gP, Z(o.value.blurb), 1),
        S.value ? (x(), M(fe, { key: 0 }, [
          C("div", yP, [
            z(f(ae), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            U[10] || (U[10] = C("span", null, "Workflow boundary · can’t be removed", -1))
          ]),
          z(Fs, {
            mode: "schema",
            "model-value": T.value,
            "reset-key": e.node.id,
            surface: `workflow.boundary.${e.node.kind}`,
            label: O.value,
            onChange: P
          }, null, 8, ["model-value", "reset-key", "surface", "label"]),
          C("p", wP, Z(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
        ], 64)) : J("", !0),
        s.value ? (x(), M(fe, { key: 1 }, [
          h.value ? (x(), M(fe, { key: 0 }, [
            U[12] || (U[12] = C("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
            p.value ? (x(), M("p", bP, "This step has a saved assignee from an earlier version.")) : J("", !0),
            p.value ? (x(), se(f(pe), {
              key: 1,
              severity: "secondary",
              text: "",
              onClick: g
            }, {
              default: ie(() => [...U[11] || (U[11] = [
                ue("Use Flow runner", -1)
              ])]),
              _: 1
            })) : J("", !0)
          ], 64)) : J("", !0),
          m.value ? (x(), M(fe, { key: 1 }, [
            U[13] || (U[13] = C("div", { class: "wf-panel-label" }, "Configuration", -1)),
            z(ci, {
              tag: m.value,
              schema: f(Hl)(e.node.ref),
              config: r.value,
              onChange: V
            }, null, 8, ["tag", "schema", "config"])
          ], 64)) : b.value ? (x(), M(fe, { key: 2 }, [
            C("div", _P, Z(u.value ? "Fixed input overrides" : b.value.title || "Configuration"), 1),
            u.value ? (x(), M("p", kP, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : J("", !0),
            z(ci, {
              tag: b.value.tag,
              schema: b.value.schema,
              config: r.value,
              attrs: { value: r.value },
              onChange: I
            }, null, 8, ["tag", "schema", "config", "attrs"])
          ], 64)) : J("", !0),
          !m.value && E.value ? (x(), M(fe, { key: 3 }, [
            b.value ? J("", !0) : (x(), M("div", EP, Z(u.value ? "Fixed input overrides" : "Configuration"), 1)),
            u.value && !b.value ? (x(), M("p", xP, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : J("", !0),
            z(Vp, {
              "workflow-id": e.workflowId,
              "reset-key": e.node.id,
              "config-schema": E.value,
              "current-config": w.value,
              "upstream-schema": e.nodeUpstreamSchema,
              onAccept: H,
              onUndo: H
            }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
            z(ci, {
              tag: IP,
              schema: E.value,
              config: r.value,
              onChange: V
            }, null, 8, ["schema", "config"])
          ], 64)) : J("", !0)
        ], 64)) : J("", !0),
        e.node && c.value && l.value ? (x(), se(kR, {
          key: e.node.id,
          node: e.node,
          execution: l.value,
          onUpdateNode: U[2] || (U[2] = (ne) => i("update-node", ne))
        }, null, 8, ["node", "execution"])) : J("", !0),
        f(Od)(e.node.kind) ? (x(), M(fe, { key: 3 }, [
          U[14] || (U[14] = C("div", { class: "wf-panel-label" }, "Workflow", -1)),
          z(aR, {
            "workflow-id": n.workflowId,
            "selected-id": _.value,
            "upstream-schema": n.nodeUpstreamSchema,
            onSelect: $
          }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
          C("p", $P, Z(f(MR)), 1)
        ], 64)) : J("", !0),
        k.value ? (x(), se(uD, {
          key: 4,
          "workflow-id": e.workflowId,
          node: e.node,
          "upstream-schema": e.nodeUpstreamSchema,
          "combine-branch-conflict": e.combineBranchConflict,
          onUpdateNode: U[3] || (U[3] = (ne) => i("update-node", ne))
        }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : J("", !0),
        N.value ? (x(), M("div", SP, [
          C("p", CP, [
            z(f(ae), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            U[15] || (U[15] = C("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : (x(), M("div", NP, [
          z(f(pe), {
            severity: "danger",
            outlined: "",
            onClick: U[4] || (U[4] = (ne) => i("remove-node"))
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              U[16] || (U[16] = C("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? (x(), se(sP, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: U[5] || (U[5] = (ne) => i("update-edge", ne)),
        onRemoveEdge: U[6] || (U[6] = (ne) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? (x(), se(fP, {
        key: 2,
        note: e.note,
        onUpdateNote: U[7] || (U[7] = (ne) => i("update-note", ne)),
        onRemoveNote: U[8] || (U[8] = (ne) => i("remove-note"))
      }, null, 8, ["note"])) : J("", !0)
    ]));
  }
}), AP = {
  key: 0,
  class: "wf-sim-field"
}, TP = {
  key: 1,
  class: "wf-sim-note"
}, MP = /* @__PURE__ */ ye({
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
    return (o, r) => (x(), se(f(en), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Run with input",
      class: "wf-sim-pop",
      "onUpdate:visible": i
    }, {
      footer: ie(() => [
        z(f(pe), {
          label: "Cancel",
          severity: "secondary",
          text: "",
          onClick: r[2] || (r[2] = (a) => n("close"))
        }),
        z(f(pe), {
          disabled: !e.canRun,
          onClick: r[3] || (r[3] = (a) => n("run"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:player-play",
              "aria-hidden": "true"
            }),
            r[6] || (r[6] = C("span", null, "Run", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ie(() => [
        r[7] || (r[7] = C("p", { class: "wf-sim-hint" }, "Try this Workflow with the input below. It checks the expected input and does not publish your changes.", -1)),
        e.hasFields ? (x(), M("div", AP, [
          r[4] || (r[4] = C("span", { class: "wf-sim-label" }, "Input", -1)),
          z(Fs, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (a) => n("update:modelValue", a)),
            onValid: r[1] || (r[1] = (a) => n("valid", a))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : (x(), M("p", TP, "This Workflow needs no input.")),
        e.valid ? J("", !0) : (x(), se(f(Fe), {
          key: 2,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [...r[5] || (r[5] = [
            ue("Fix the JSON above before running.", -1)
          ])]),
          _: 1
        })),
        e.errorMessage ? (x(), se(f(Fe), {
          key: 3,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            ue(Z(e.errorMessage), 1)
          ]),
          _: 1
        })) : J("", !0)
      ]),
      _: 1
    }));
  }
});
function Hp(e) {
  const t = j(null);
  let n = null;
  function i() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return Ye(async () => {
    await Ve(), i(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(i), n.observe(t.value));
  }), tt(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const vd = "Mapped automatically", Ga = "Mapped automatically — view", OP = "Click to open the full mapper.";
function RP(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const DP = "What should flow here?", md = "e.g. use the first search result’s link", PP = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", LP = "Draft", VP = "Drafting from your description — this can take up to a minute.", zP = "Here’s the mapping I drafted", BP = "Apply", gd = "Open mapper", yd = "Redraft", wd = "Dismiss", bd = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", FP = "The connection stays — it needs a mapping before this Workflow can run.", HP = { class: "wf-intent-hd" }, qP = {
  key: 0,
  class: "wf-intent-needs"
}, UP = {
  key: 1,
  class: "wf-intent-note"
}, WP = {
  key: 2,
  class: "wf-intent-help"
}, YP = { class: "wf-intent-foot" }, GP = { class: "wf-intent-hd" }, jP = {
  key: 0,
  class: "wf-intent-summary"
}, XP = {
  key: 1,
  class: "wf-intent-rows"
}, KP = { class: "wf-intent-src" }, ZP = { class: "wf-intent-tgt" }, JP = {
  key: 1,
  class: "wf-intent-raw"
}, QP = {
  key: 2,
  class: "wf-intent-topology"
}, e3 = { class: "wf-intent-step" }, t3 = { class: "wf-intent-raw" }, n3 = {
  key: 3,
  class: "wf-intent-topology"
}, o3 = {
  key: 4,
  class: "wf-intent-topology"
}, i3 = { class: "wf-intent-step" }, r3 = { class: "wf-intent-foot" }, a3 = { class: "wf-intent-hd wf-intent-hd--err" }, s3 = { class: "wf-intent-help" }, l3 = { class: "wf-intent-foot" }, u3 = /* @__PURE__ */ ye({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Hp((S) => i("measure", S)), r = j("intent"), a = j(""), s = j(null), l = j(""), c = j(null);
    let u = null;
    function d() {
      const S = c.value?.$el;
      S instanceof HTMLInputElement && S.focus();
    }
    Ye(() => Ve(d));
    function h() {
      u?.abort(), u = null, r.value = "intent", a.value = "", s.value = null, l.value = "", Ve(d);
    }
    ke(() => n.edge.id, h), tt(() => u?.abort());
    const p = W(() => n.edge.unresolved.map((S) => S.title).filter(Boolean)), v = W(() => {
      const S = s.value?.kind === "mapping" ? s.value.transform : "", N = Rh(S);
      return N && N.length ? N : null;
    }), g = W(() => s.value?.kind === "condition" ? "Add a Condition?" : s.value?.kind === "failure_route" ? "Use the Failed route?" : s.value?.kind === "insert_node" ? "Suggested step" : zP), m = W(() => s.value?.kind === "condition" ? "tabler:arrows-split-2" : s.value?.kind === "failure_route" ? "tabler:route-x-2" : s.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), b = W(() => s.value?.kind === "condition" ? "Add Condition" : s.value?.kind === "failure_route" ? "Use Failed route" : s.value?.kind === "insert_node" ? "Show in palette" : BP);
    async function E() {
      const S = a.value.trim();
      if (!S || r.value === "drafting") return;
      u?.abort();
      const N = new AbortController(), F = n.edge.id;
      u = N, r.value = "drafting", l.value = "";
      const T = await eP(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        S,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        N.signal
      );
      N.signal.aborted || u !== N || n.edge.id !== F || (u = null, nP(T) ? (s.value = T, r.value = "preview") : (l.value = T.error || bd, r.value = "error"));
    }
    function y() {
      const S = s.value;
      S && (S.kind === "insert_node" ? i("suggest-node", S.block_id) : (S.kind !== "failure_route" || S.available) && i("accept", S));
    }
    function w() {
      r.value = "intent", Ve(d);
    }
    return (S, N) => (x(), M("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: N[6] || (N[6] = ot(qe((F) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: N[7] || (N[7] = qe(() => {
      }, ["stop"]))
    }, [
      z(f(pe), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(wd),
        onClick: N[0] || (N[0] = (F) => i("dismiss"))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? (x(), M(fe, { key: 0 }, [
        C("div", HP, [
          z(f(ae), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          C("span", null, Z(f(DP)), 1)
        ]),
        p.value.length ? (x(), M("p", qP, [
          N[8] || (N[8] = ue("Needs ", -1)),
          C("strong", null, Z(p.value.join(", ")), 1),
          N[9] || (N[9] = ue(".", -1))
        ])) : J("", !0),
        z(f(st), {
          ref_key: "inputEl",
          ref: c,
          modelValue: a.value,
          "onUpdate:modelValue": N[1] || (N[1] = (F) => a.value = F),
          class: "wf-intent-input",
          placeholder: f(md),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: ot(qe(E, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? (x(), M("p", UP, [
          z(f(bt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          ue(" " + Z(f(VP)), 1)
        ])) : (x(), M("p", WP, Z(f(PP)), 1)),
        C("div", YP, [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: N[2] || (N[2] = (F) => i("dismiss"))
          }, {
            default: ie(() => [
              ue(Z(f(wd)), 1)
            ]),
            _: 1
          }),
          z(f(pe), {
            class: "wf-intent-submit",
            disabled: !a.value.trim() || r.value === "drafting",
            loading: r.value === "drafting",
            onClick: E
          }, {
            default: ie(() => [
              r.value !== "drafting" ? (x(), se(f(ae), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : J("", !0),
              C("span", null, Z(f(LP)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? (x(), M(fe, { key: 1 }, [
        C("div", GP, [
          z(f(ae), {
            icon: m.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          C("span", null, Z(g.value), 1)
        ]),
        s.value?.summary ? (x(), M("p", jP, Z(s.value.summary), 1)) : J("", !0),
        s.value?.kind === "mapping" ? (x(), M("div", XP, [
          v.value && v.value.length ? (x(!0), M(fe, { key: 0 }, Oe(v.value, (F) => (x(), M("div", {
            key: F.key,
            class: "wf-intent-row"
          }, [
            C("code", KP, Z(F.rhs), 1),
            z(f(ae), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            C("code", ZP, Z(F.key), 1)
          ]))), 128)) : (x(), M("code", JP, Z(s.value.transform), 1))
        ])) : s.value?.kind === "condition" ? (x(), M("div", QP, [
          C("span", e3, [
            z(f(ae), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            N[10] || (N[10] = ue("Condition", -1))
          ]),
          C("code", t3, Z(s.value.predicate), 1),
          N[11] || (N[11] = C("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : s.value?.kind === "failure_route" ? (x(), M("div", n3, [
          C("span", {
            class: Ie(["wf-intent-step", !s.value.available && "is-unavailable"])
          }, [
            z(f(ae), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            N[12] || (N[12] = ue("Failed", -1))
          ], 2),
          s.value.available ? J("", !0) : (x(), se(f(Fe), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: ie(() => [...N[13] || (N[13] = [
              ue("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : s.value?.kind === "insert_node" ? (x(), M("div", o3, [
          C("span", i3, [
            z(f(ae), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            ue(Z(s.value.block_title), 1)
          ]),
          N[14] || (N[14] = C("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : J("", !0),
        C("div", r3, [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: w
          }, {
            default: ie(() => [
              ue(Z(f(yd)), 1)
            ]),
            _: 1
          }),
          s.value?.kind === "mapping" ? (x(), se(f(pe), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: N[3] || (N[3] = (F) => i("open-mapper"))
          }, {
            default: ie(() => [
              ue(Z(f(gd)), 1)
            ]),
            _: 1
          })) : J("", !0),
          z(f(pe), {
            class: "wf-intent-submit",
            disabled: s.value?.kind === "failure_route" && !s.value.available,
            onClick: y
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              C("span", null, Z(b.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : (x(), M(fe, { key: 2 }, [
        C("div", a3, [
          z(f(ae), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          N[15] || (N[15] = C("span", null, "Couldn’t draft that", -1))
        ]),
        z(f(Fe), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            ue(Z(l.value || f(bd)), 1)
          ]),
          _: 1
        }),
        z(f(st), {
          ref_key: "inputEl",
          ref: c,
          modelValue: a.value,
          "onUpdate:modelValue": N[4] || (N[4] = (F) => a.value = F),
          class: "wf-intent-input",
          placeholder: f(md),
          "aria-label": "What should flow across this connection",
          onKeydown: ot(qe(E, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        C("p", s3, Z(f(FP)), 1),
        C("div", l3, [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: N[5] || (N[5] = (F) => i("open-mapper"))
          }, {
            default: ie(() => [
              ue(Z(f(gd)), 1)
            ]),
            _: 1
          }),
          z(f(pe), {
            class: "wf-intent-submit",
            disabled: !a.value.trim(),
            onClick: E
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              C("span", null, Z(f(yd)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), c3 = { class: "wf-automap-hd" }, d3 = { class: "wf-automap-title" }, f3 = { class: "wf-automap-count" }, h3 = { class: "wf-automap-pairs" }, p3 = ["title"], v3 = { class: "wf-automap-src" }, m3 = { class: "wf-automap-tgt" }, g3 = { class: "wf-automap-hint" }, y3 = { class: "wf-automap-tracelbl" }, w3 = {
  key: 0,
  class: "wf-automap-why"
}, b3 = 2600, _3 = 1200, k3 = /* @__PURE__ */ ye({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Hp((p) => i("measure", p)), r = j("reveal"), a = j(!1);
    let s = null;
    const l = W(() => n.entry.result.fields), c = W(() => RP(l.value.length));
    function u(p) {
      s && clearTimeout(s), s = setTimeout(() => {
        r.value = "trace";
      }, p);
    }
    function d() {
      s && (clearTimeout(s), s = null);
    }
    function h() {
      r.value === "reveal" && u(_3);
    }
    return Ye(() => u(b3)), tt(() => {
      s && clearTimeout(s);
    }), (p, v) => (x(), M("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: v[7] || (v[7] = qe(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? (x(), se(f(pe), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(vd)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: h,
        onClick: v[0] || (v[0] = (g) => i("open", e.entry.id))
      }, {
        default: ie(() => [
          C("span", c3, [
            z(f(ae), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            C("span", d3, Z(f(vd)), 1),
            C("span", f3, Z(c.value), 1)
          ]),
          C("span", h3, [
            (x(!0), M(fe, null, Oe(l.value, (g) => (x(), M("span", {
              key: g.key,
              class: "wf-automap-pair",
              title: g.why
            }, [
              C("code", v3, Z(g.sourceName), 1),
              z(f(ae), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              C("code", m3, Z(g.title), 1)
            ], 8, p3))), 128))
          ]),
          C("span", g3, Z(f(OP)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : (x(), M("div", {
        key: 1,
        class: Ie(["wf-automap-trace", { "is-open": a.value }]),
        onMouseenter: v[3] || (v[3] = (g) => a.value = !0),
        onMouseleave: v[4] || (v[4] = (g) => a.value = !1),
        onFocusin: v[5] || (v[5] = (g) => a.value = !0),
        onFocusout: v[6] || (v[6] = (g) => a.value = !1)
      }, [
        z(f(pe), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Ga),
          title: f(Ga),
          onClick: v[1] || (v[1] = (g) => i("open", e.entry.id))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            C("span", y3, Z(f(Ga)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        z(f(pe), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: v[2] || (v[2] = (g) => i("dismiss", e.entry.id))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        a.value ? (x(), M("div", w3, [
          (x(!0), M(fe, null, Oe(l.value, (g) => (x(), M("p", {
            key: g.key,
            class: "wf-automap-whyline"
          }, Z(g.why), 1))), 128))
        ])) : J("", !0)
      ], 34))
    ], 544));
  }
}), E3 = { class: "wf-top" }, x3 = { class: "wf-top-count" }, $3 = { class: "wf-toolbar-menu-wrap" }, S3 = ["disabled"], C3 = ["aria-pressed"], N3 = { class: "wf-toolbar-menu-wrap" }, I3 = ["disabled"], A3 = /* @__PURE__ */ ye({
  __name: "CanvasToolbar",
  props: {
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
    const n = e, i = W(() => sp(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : bs), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${bs}.`), a = t;
    function s(E) {
      return E.currentTarget instanceof HTMLElement ? E.currentTarget : null;
    }
    function l() {
      const E = j(!1), y = j(null), w = j(null);
      async function S() {
        E.value = !E.value, E.value && (await Ve(), w.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function N(O = !1) {
        E.value && (E.value = !1, O && Ve(() => y.value?.focus()));
      }
      async function F(O) {
        E.value = !1, await Ve(), y.value?.focus(), O();
      }
      function T(O) {
        if (O.key === "Escape") {
          O.preventDefault(), N(!0);
          return;
        }
        if (O.key !== "ArrowDown" && O.key !== "ArrowUp" && O.key !== "Home" && O.key !== "End") return;
        const P = Array.from(w.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!P.length) return;
        O.preventDefault();
        const V = P.indexOf(document.activeElement), I = O.key === "Home" ? 0 : O.key === "End" ? P.length - 1 : O.key === "ArrowDown" ? (V + 1 + P.length) % P.length : (V - 1 + P.length) % P.length;
        P[I].focus();
      }
      return { open: E, button: y, menu: w, toggle: S, close: N, choose: F, onKeydown: T };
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
      const y = E?.$el;
      return y instanceof HTMLElement ? y : null;
    }
    function v(E) {
      c.button.value = p(E);
    }
    function g(E) {
      c.menu.value = p(E);
    }
    function m(E) {
      u.button.value = p(E);
    }
    function b(E) {
      u.menu.value = p(E);
    }
    return (E, y) => (x(), M("header", E3, [
      z(f(pe), {
        text: "",
        rounded: "",
        title: "Back to Workflows",
        "aria-label": "Back to Workflows",
        onClick: y[0] || (y[0] = (w) => a("back"))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      C("span", x3, Z(e.countLabel), 1),
      y[31] || (y[31] = C("div", { class: "wf-top-spacer" }, null, -1)),
      z(f(Wg), { class: "wf-edit-actions" }, {
        default: ie(() => [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: y[1] || (y[1] = (w) => a("undo"))
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canRedo || e.viewingRun,
            title: "Redo (⌘⇧Z)",
            "aria-label": "Redo",
            onClick: y[2] || (y[2] = (w) => a("redo"))
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"]),
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            disabled: e.viewingRun,
            title: "Edit connections",
            "aria-label": "Edit connections",
            onClick: y[3] || (y[3] = (w) => a("edit-connections", s(w)))
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:arrows-join-2",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      }),
      y[32] || (y[32] = C("span", { class: "wf-vsep" }, null, -1)),
      C("div", $3, [
        z(f(pe), {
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
            z(f(ae), {
              icon: "tabler:layout-grid",
              "aria-hidden": "true"
            }),
            y[20] || (y[20] = C("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(c).open.value ? (x(), M("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: y[4] || (y[4] = (w) => f(c).close())
        })) : J("", !0),
        f(c).open.value ? (x(), M("div", {
          key: 1,
          ref: g,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: y[9] || (y[9] = //@ts-ignore
          (...w) => f(c).onKeydown && f(c).onKeydown(...w))
        }, [
          C("button", {
            role: "menuitem",
            onClick: y[5] || (y[5] = (w) => f(c).choose(() => a("fit")))
          }, [
            z(f(ae), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            y[21] || (y[21] = ue("Fit view", -1))
          ]),
          C("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: y[6] || (y[6] = (w) => f(c).choose(() => a("auto-layout")))
          }, [
            z(f(ae), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            y[22] || (y[22] = ue("Auto layout", -1))
          ], 8, S3),
          C("button", {
            role: "menuitem",
            onClick: y[7] || (y[7] = (w) => f(c).choose(() => a("toggle-direction")))
          }, [
            z(f(ae), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ue("Lay out " + Z(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
          ]),
          y[23] || (y[23] = C("span", {
            class: "wf-toolbar-menu-sep",
            role: "separator"
          }, null, -1)),
          C("button", {
            role: "menuitem",
            "data-testid": "palette-toggle",
            "aria-pressed": e.paletteOpen,
            onClick: y[8] || (y[8] = (w) => f(c).choose(() => a("toggle-palette")))
          }, [
            z(f(ae), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ue(Z(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, C3)
        ], 544)) : J("", !0)
      ]),
      z(f(pe), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: y[10] || (y[10] = (w) => a("toggle-runs", s(w)))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          y[24] || (y[24] = C("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      z(f(pe), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: y[11] || (y[11] = (w) => a("toggle-history", s(w)))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          y[25] || (y[25] = C("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      y[33] || (y[33] = C("span", { class: "wf-vsep" }, null, -1)),
      z(f(pe), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: "",
        disabled: !i.value,
        title: o.value,
        "aria-label": r.value,
        onClick: y[12] || (y[12] = (w) => a("add-trigger", s(w)))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          y[26] || (y[26] = C("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      y[34] || (y[34] = C("div", { class: "wf-top-spacer" }, null, -1)),
      z(f(pe), {
        severity: e.runActive ? "danger" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Stop the running workflow" : "Run with an input",
        onClick: y[13] || (y[13] = (w) => a("run", s(w)))
      }, {
        default: ie(() => [
          e.simBusy ? J("", !0) : (x(), se(f(ae), {
            key: 0,
            icon: e.runActive ? "tabler:player-stop" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          C("span", null, Z(e.runActive ? "Stop" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"]),
      z(f(pe), {
        severity: "secondary",
        outlined: "",
        "aria-label": "Run published",
        disabled: !e.publishedVersion || e.viewingRun,
        title: "Run a published version with a selected account",
        onClick: y[14] || (y[14] = (w) => a("run-published", s(w)))
      }, {
        default: ie(() => [...y[27] || (y[27] = [
          ue("Run published", -1)
        ])]),
        _: 1
      }, 8, ["disabled"]),
      C("div", N3, [
        z(f(pe), {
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
            z(f(ae), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["severity", "aria-expanded"]),
        f(u).open.value ? (x(), M("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: y[15] || (y[15] = (w) => f(u).close())
        })) : J("", !0),
        f(u).open.value ? (x(), M("div", {
          key: 1,
          ref: b,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: y[18] || (y[18] = //@ts-ignore
          (...w) => f(u).onKeydown && f(u).onKeydown(...w))
        }, [
          C("button", {
            role: "menuitem",
            onClick: y[16] || (y[16] = (w) => f(u).choose(() => a("share", f(u).button.value)))
          }, [
            z(f(ae), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            y[28] || (y[28] = ue("Share", -1))
          ]),
          C("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: y[17] || (y[17] = (w) => f(u).choose(() => a("export")))
          }, [
            z(f(ae), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            y[29] || (y[29] = ue("Export", -1))
          ], 8, I3)
        ], 544)) : J("", !0)
      ]),
      z(f(pe), {
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: y[19] || (y[19] = (w) => a("publish"))
      }, {
        default: ie(() => [
          e.publishBusy ? J("", !0) : (x(), se(f(ae), {
            key: 0,
            icon: "tabler:rocket",
            "aria-hidden": "true"
          })),
          y[30] || (y[30] = C("span", null, "Publish", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])
    ]));
  }
}), T3 = { class: "kx-modal-head-icon" }, M3 = { class: "kx-modal-body" }, O3 = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, R3 = { class: "wf-connections-field" }, D3 = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, P3 = { class: "wf-connections-field" }, L3 = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, V3 = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, z3 = { key: 1 }, B3 = /* @__PURE__ */ ye({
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
    }, r = j(null), a = j(null), s = j(!1), l = W(() => n.sources.find((g) => g.key === r.value)), c = W(() => n.targets.filter((g) => g.nodeId !== l.value?.nodeId)), u = W(() => s.value && !l.value), d = W(() => s.value && !a.value);
    ke(r, () => {
      c.value.some((g) => g.nodeId === a.value) || (a.value = null);
    });
    function h(g) {
      g || i("close");
    }
    function p(g) {
      g.composedPath().find((b) => b instanceof HTMLElement && b.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && i("close");
    }
    function v() {
      s.value = !0;
      const g = l.value;
      !g || !a.value || (i("create", {
        source: g.nodeId,
        sourceHandle: g.handle,
        target: a.value,
        targetHandle: n.targetHandle
      }), i("close"));
    }
    return (g, m) => (x(), se(f(en), {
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
      header: ie(() => [
        C("span", T3, [
          z(f(ae), {
            icon: "tabler:arrows-join-2",
            "aria-hidden": "true"
          })
        ]),
        m[3] || (m[3] = C("div", { class: "kx-modal-head-text" }, [
          C("div", { class: "kx-modal-head-title" }, "Edit connections"),
          C("div", {
            id: "wf-connection-help",
            class: "kx-modal-head-sub"
          }, " Create a connection without dragging on the canvas, or remove an existing connection below. ")
        ], -1))
      ]),
      footer: ie(() => [
        z(f(pe), {
          severity: "secondary",
          text: "",
          onClick: m[2] || (m[2] = (b) => i("close"))
        }, {
          default: ie(() => [...m[8] || (m[8] = [
            ue("Close", -1)
          ])]),
          _: 1
        }),
        z(f(pe), {
          disabled: e.disabled,
          onClick: v
        }, {
          default: ie(() => [...m[9] || (m[9] = [
            ue("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ie(() => [
        C("div", M3, [
          C("div", O3, [
            C("div", R3, [
              m[4] || (m[4] = C("label", { for: "wf-connection-source" }, [
                ue("From "),
                C("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              z(f(Nt), {
                modelValue: r.value,
                "onUpdate:modelValue": m[0] || (m[0] = (b) => r.value = b),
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
              u.value ? (x(), M("small", D3, "Choose a source step and output.")) : J("", !0)
            ]),
            C("div", P3, [
              m[5] || (m[5] = C("label", { for: "wf-connection-target" }, [
                ue("To "),
                C("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              z(f(Nt), {
                modelValue: a.value,
                "onUpdate:modelValue": m[1] || (m[1] = (b) => a.value = b),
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
              d.value ? (x(), M("small", L3, "Choose a destination step.")) : J("", !0)
            ])
          ]),
          C("section", V3, [
            m[7] || (m[7] = C("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? (x(), M("ul", z3, [
              (x(!0), M(fe, null, Oe(e.edges, (b) => (x(), M("li", {
                key: b.id
              }, [
                C("span", null, Z(b.label), 1),
                z(f(pe), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${b.label}`,
                  title: "Delete connection",
                  onClick: (E) => i("remove", b.id)
                }, {
                  default: ie(() => [
                    z(f(ae), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]))), 128))
            ])) : (x(), se(f(Fe), {
              key: 0,
              severity: "info",
              closable: !1
            }, {
              default: ie(() => [...m[6] || (m[6] = [
                ue("There are no connections yet.", -1)
              ])]),
              _: 1
            }))
          ])
        ])
      ]),
      _: 1
    }));
  }
}), F3 = ["role"], H3 = /* @__PURE__ */ ye({
  __name: "KxNote",
  props: {
    tone: {}
  },
  setup(e) {
    return (t, n) => (x(), M("div", {
      class: Ie(["kx-note", e.tone]),
      role: e.tone === "error" ? "alert" : "status"
    }, [
      ze(t.$slots, "default")
    ], 10, F3));
  }
}), q3 = {
  class: "wf-drop-list",
  role: "listbox"
}, U3 = ["aria-selected", "onMouseenter", "onClick"], W3 = { class: "wf-drop-title kx-cut" }, Y3 = { class: "wf-drop-cat" }, G3 = { key: 0 }, j3 = /* @__PURE__ */ ye({
  __name: "ConnectDropPicker",
  props: {
    items: {},
    x: {},
    y: {}
  },
  emits: ["pick", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(""), r = j(0), a = j(null), s = W(() => {
      const d = o.value.trim().toLowerCase();
      return (d ? n.items.filter((p) => `${p.title} ${p.subtitle} ${p.category}`.toLowerCase().includes(d)) : n.items).slice(0, 12);
    });
    function l(d) {
      const h = s.value.length;
      h && (r.value = (r.value + d + h) % h);
    }
    function c() {
      const d = s.value[r.value];
      d && i("pick", d);
    }
    function u(d) {
      d.key === "ArrowDown" ? (d.preventDefault(), l(1)) : d.key === "ArrowUp" ? (d.preventDefault(), l(-1)) : d.key === "Enter" ? (d.preventDefault(), c()) : d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), i("close")) : r.value = 0;
    }
    return Ye(() => {
      Ve(() => a.value?.querySelector(".kx-search-input")?.focus());
    }), (d, h) => (x(), se(Kd, {
      open: !0,
      anchor: { x: e.x, y: e.y },
      width: 264,
      "max-height": 340,
      gap: 0,
      "onUpdate:open": h[1] || (h[1] = (p) => {
        p || i("close");
      })
    }, {
      default: ie(() => [
        C("div", {
          class: "wf-drop-picker",
          role: "dialog",
          "aria-label": "Add a connected step",
          ref_key: "root",
          ref: a
        }, [
          z(Xd, {
            modelValue: o.value,
            "onUpdate:modelValue": h[0] || (h[0] = (p) => o.value = p),
            placeholder: "Add a step…",
            class: "wf-drop-search",
            onKeydown: u
          }, null, 8, ["modelValue"]),
          C("ul", q3, [
            (x(!0), M(fe, null, Oe(s.value, (p, v) => (x(), M("li", {
              key: p.paletteId
            }, [
              C("button", {
                class: Ie(["wf-drop-item", { on: v === r.value }]),
                role: "option",
                "aria-selected": v === r.value,
                onMouseenter: (g) => r.value = v,
                onClick: (g) => i("pick", p)
              }, [
                z(f(ae), {
                  icon: p.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Be((x(), M("span", W3, [
                  ue(Z(p.title), 1)
                ])), [
                  [f(He)]
                ]),
                C("span", Y3, Z(p.category), 1)
              ], 42, U3)
            ]))), 128)),
            s.value.length ? J("", !0) : (x(), M("li", G3, [
              z(H3, null, {
                default: ie(() => [...h[2] || (h[2] = [
                  ue("No steps match.", -1)
                ])]),
                _: 1
              })
            ]))
          ])
        ], 512)
      ]),
      _: 1
    }, 8, ["anchor"]));
  }
}), X3 = { class: "wf-run-notice-text" }, K3 = {
  key: 0,
  class: "wf-err-code"
}, Z3 = { class: "wf-body" }, J3 = {
  key: 0,
  class: "wf-empty-canvas"
}, Q3 = {
  key: 1,
  class: "wf-run-fail-strip",
  role: "status"
}, e4 = { class: "wf-run-fail-strip-txt" }, t4 = { key: 0 }, n4 = {
  key: 4,
  class: "wf-canvas-loading"
}, o4 = /* @__PURE__ */ ye({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = Nd(n.model), r = Ne(o, "rootEl"), a = Ne(o, "canvasEl"), s = Ne(o, "shareHost"), l = t;
    return (c, u) => (x(), M("div", {
      ref_key: "rootEl",
      ref: r,
      class: Ie(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[21] || (u[21] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      z(f(qd), { group: "node-delete" }),
      z(A3, {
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
      }, null, 8, ["palette-open", "count-label", "can-undo", "can-redo", "viewing-run", "layout-dir", "runs-open", "run-active", "sim-busy", "published-version", "export-busy", "history-open", "publish-busy", "onTogglePalette", "onFit", "onToggleDirection", "onEditConnections", "onToggleRuns", "onAddTrigger", "onShare", "onRun", "onRunPublished", "onExport", "onToggleHistory", "onPublish"]),
      f(o).publishedRunOpen ? (x(), se(qO, {
        key: 0,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : J("", !0),
      f(o).connectionsOpen ? (x(), se(B3, {
        key: 1,
        sources: f(o).connectionSources,
        targets: f(o).connectionTargets,
        edges: f(o).connectionEdges,
        "target-handle": f(o).connectionTargetHandle,
        disabled: !!f(o).viewingRun,
        onClose: f(o).closeConnections,
        onCreate: f(o).createConnection,
        onRemove: f(o).removeEdge
      }, null, 8, ["sources", "targets", "edges", "target-handle", "disabled", "onClose", "onCreate", "onRemove"])) : J("", !0),
      f(o).runsOpen ? (x(), se(aO, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : J("", !0),
      f(o).simOpen ? (x(), se(MP, {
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
      }, null, 8, ["schema", "model-value", "reset-key", "has-fields", "valid", "error-message", "can-run", "onClose", "onRun", "onUpdate:modelValue", "onValid"])) : J("", !0),
      f(o).historyOpen ? (x(), se(VO, {
        key: 4,
        "workflow-id": f(i),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : J("", !0),
      f(o).addTriggerOpen ? (x(), se(GO, {
        key: 5,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : J("", !0),
      f(o).shareOpen ? (x(), M("div", {
        key: 6,
        ref_key: "shareHost",
        ref: s
      }, null, 512)) : J("", !0),
      f(o).dropPicker ? (x(), se(j3, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : J("", !0),
      f(o).paneMenu ? (x(), M(fe, { key: 8 }, [
        C("div", {
          class: "wf-ctx-backdrop",
          onClick: u[5] || (u[5] = //@ts-ignore
          (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d)),
          onContextmenu: u[6] || (u[6] = qe(
            //@ts-ignore
            (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d),
            ["prevent"]
          ))
        }, null, 32),
        C("div", {
          class: "wf-ctx",
          role: "menu",
          style: Ue({ left: f(o).paneMenu.x + "px", top: f(o).paneMenu.y + "px" })
        }, [
          C("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[7] || (u[7] = //@ts-ignore
            (...d) => f(o).menuAddStep && f(o).menuAddStep(...d))
          }, [
            z(f(ae), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            u[22] || (u[22] = ue(" Add step…", -1))
          ]),
          C("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[8] || (u[8] = //@ts-ignore
            (...d) => f(o).menuAddNote && f(o).menuAddNote(...d))
          }, [
            z(f(ae), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            u[23] || (u[23] = ue(" Add note", -1))
          ]),
          C("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[9] || (u[9] = //@ts-ignore
            (...d) => f(o).menuAddFrame && f(o).menuAddFrame(...d))
          }, [
            z(f(ae), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            u[24] || (u[24] = ue(" Add frame", -1))
          ])
        ], 4)
      ], 64)) : J("", !0),
      z(f(Vg), { position: "top-center" }),
      f(o).viewingRun ? (x(), se(f(Fe), {
        key: 9,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: ie(() => [
          z(f(wt), {
            class: "wf-run-version-tag",
            severity: f(oo)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(oo)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(oo)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          C("span", X3, "Viewing run " + Z(f(Vs)(f(o).viewingRun.run_id)) + " · " + Z(f(uo)(f(co)(f(o).viewingRun))) + " · started " + Z(f(tn)(f(o).viewingRun.started_at)) + " — read-only.", 1),
          z(f(pe), {
            class: "wf-run-notice-action",
            onClick: f(o).stopRun
          }, {
            default: ie(() => [...u[25] || (u[25] = [
              ue("Back to editing", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ]),
        _: 1
      })) : J("", !0),
      f(o).error ? (x(), se(f(Fe), {
        key: 10,
        class: "wf-banner wf-banner--error",
        severity: "error",
        onClose: u[10] || (u[10] = (d) => f(o).error = "")
      }, {
        default: ie(() => [
          C("span", null, Z(f(o).errorView.message), 1),
          f(o).errorView.code ? (x(), M("span", K3, Z(f(o).errorView.code), 1)) : J("", !0)
        ]),
        _: 1
      })) : J("", !0),
      C("div", Z3, [
        f(o).paletteOpen && !f(o).viewingRun ? (x(), se(vM, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: u[11] || (u[11] = () => f(o).placeNote()),
          onPlaceFrame: u[12] || (u[12] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : J("", !0),
        C("main", {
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
          z(f(ih), {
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
              z(f(cp), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.2
              }),
              z(f(p2), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              z(f(KT), {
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
          f(o).isEmpty ? (x(), M("div", J3, [...u[26] || (u[26] = [
            eg('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : J("", !0),
          f(o).viewingRun && f(o).failedNode ? (x(), M("div", Q3, [
            z(f(ae), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            C("span", e4, [
              C("strong", null, Z(f(o).failedNodeTitle), 1),
              u[27] || (u[27] = ue(" failed", -1)),
              f(o).failedReason ? (x(), M("span", t4, ": " + Z(f(o).failedReason), 1)) : J("", !0),
              u[28] || (u[28] = ue(".", -1))
            ]),
            z(f(pe), {
              severity: "secondary",
              outlined: "",
              onClick: f(o).openFailedDetails
            }, {
              default: ie(() => [
                z(f(ae), {
                  icon: "tabler:list-search",
                  "aria-hidden": "true"
                }),
                u[29] || (u[29] = C("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : J("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? (x(), M("div", {
            key: 2,
            class: Ie(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: Ue({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            z(f(ae), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            C("span", null, Z(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : J("", !0),
          (x(!0), M(fe, null, Oe(f(o).autoMapAnchored, (d) => (x(), se(k3, {
            key: d.id,
            entry: d.entry,
            style: Ue({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (h) => f(o).measureAuto(d.id, h),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? (x(), se(u3, {
            key: f(o).pendingEdge.id,
            "workflow-id": f(i),
            edge: f(o).pendingEdge,
            "available-steps": f(o).availableSteps,
            style: Ue({ left: f(o).pendingAnchor.left + "px", top: f(o).pendingAnchor.top + "px", visibility: f(o).pendingOverlaySize ? "visible" : "hidden", "--wf-overlay-max-height": f(o).pendingAnchor.maxHeight + "px" }),
            onMeasure: f(o).measurePending,
            onAccept: f(o).acceptPending,
            onSuggestNode: f(o).showSuggestedNode,
            onOpenMapper: f(o).openPendingMapper,
            onDismiss: f(o).dismissPending
          }, null, 8, ["workflow-id", "edge", "available-steps", "style", "onMeasure", "onAccept", "onSuggestNode", "onOpenMapper", "onDismiss"])) : J("", !0),
          f(o).loading ? (x(), M("div", n4, [
            z(f(bt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : J("", !0)
        ], 544),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? (x(), se(f(pe), {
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
            z(f(ae), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])) : J("", !0),
        f(o).narrowEditor ? (x(), se(f(Lg), {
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
            f(o).viewingRun ? (x(), se(dd, {
              key: 0,
              "workflow-id": f(i),
              run: f(o).viewingRun,
              node: f(o).selectedNode,
              "node-status": f(o).selectedRunStatus,
              "node-headers": f(o).viewingNodeHeaders,
              onClose: f(o).clearSelection,
              onExitRun: f(o).stopRun,
              onRerun: u[18] || (u[18] = (d) => f(o).rerunSameInput(f(o).viewingRun))
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "onClose", "onExitRun"])) : f(o).hasSelection ? (x(), se(pd, {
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
              onUpdateNode: f(o).updateNode,
              onRemoveNode: f(o).removeSelectedNode,
              onUpdateEdge: f(o).updateEdge,
              onRemoveEdge: f(o).removeSelectedEdge,
              onUpdateNote: f(o).updateNote,
              onRemoveNote: f(o).removeSelectedNote,
              onClose: f(o).clearSelection
            }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose"])) : J("", !0)
          ]),
          _: 1
        }, 8, ["visible"])) : (x(), M(fe, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? (x(), se(dd, {
            key: 0,
            "workflow-id": f(i),
            run: f(o).viewingRun,
            node: f(o).selectedNode,
            "node-status": f(o).selectedRunStatus,
            "node-headers": f(o).viewingNodeHeaders,
            onClose: f(o).clearSelection,
            onExitRun: f(o).stopRun,
            onRerun: u[20] || (u[20] = (d) => f(o).rerunSameInput(f(o).viewingRun))
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "onClose", "onExitRun"])) : f(o).panelOpen && f(o).hasSelection ? (x(), se(pd, {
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
            onUpdateNode: f(o).updateNode,
            onRemoveNode: f(o).removeSelectedNode,
            onUpdateEdge: f(o).updateEdge,
            onRemoveEdge: f(o).removeSelectedEdge,
            onUpdateNote: f(o).updateNote,
            onRemoveNote: f(o).removeSelectedNote,
            onClose: f(o).clearSelection
          }, null, 8, ["workflow-id", "node", "edge", "note", "catalog", "edge-upstream-schema", "edge-downstream-schema", "edge-source-title", "edge-target-title", "node-upstream-schema", "combine-branch-conflict", "onUpdateNode", "onRemoveNode", "onUpdateEdge", "onRemoveEdge", "onUpdateNote", "onRemoveNote", "onClose"])) : J("", !0)
        ], 64))
      ])
    ], 34));
  }
}), i4 = /* @__PURE__ */ ye({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = new hS(), r = j(0), a = j(!0), s = j(""), l = it(null), c = it(null);
    let u = 0;
    function d(xe = null) {
      u += 1;
      const Ce = _n.value?.getRootNode();
      l.value = Ce?.activeElement instanceof HTMLElement ? Ce.activeElement : null, c.value = xe ?? _n.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function h() {
      const xe = u, Ce = l.value, Le = c.value ?? _n.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await Ve();
      const Wt = _n.value?.getRootNode();
      await Yd({
        root: Wt ?? null,
        target: Ce,
        fallback: Le,
        isCurrent: () => xe === u
      }) && (u += 1, l.value = null, c.value = null);
    }
    const p = it([]), v = it([]), g = j(/* @__PURE__ */ new Map()), m = W(() => (r.value, o.doc.direction)), b = j([]), E = j([]), y = j(!0), w = W(() => {
      const xe = /* @__PURE__ */ new Map();
      for (const Ce of b.value) {
        const Le = String(Ce.kind);
        Ce.ref || Le === "start" || Le === "finish" || Le === "error" || xe.has(Le) || xe.set(Le, Ce.title);
      }
      return [...xe].map(([Ce, Le]) => ({ kind: Ce, title: Le }));
    }), S = j(Pd()), N = j(""), F = Mg(), T = Bd();
    ke(N, (xe) => {
      xe && (F.add({ severity: "success", summary: "Workflow updated", detail: xe, life: 5e3 }), N.value = "");
    });
    const O = j(null), P = j([]), {
      panelOpen: V,
      paletteOpen: I,
      historyOpen: H,
      addTriggerOpen: _,
      shareOpen: $,
      shareHost: k
    } = YC(), {
      selectedNode: A,
      selectedEdge: B,
      selectedNote: q,
      hasSelection: U,
      select: ne,
      clearSelection: ce,
      onNodeClick: G,
      onEdgeClick: Q,
      onPaneClick: K,
      updateNode: X,
      updateEdge: oe,
      updateNote: le,
      removeSelectedNode: he,
      removeSelectedEdge: _e,
      removeEdge: $e,
      removeSelectedNote: me,
      deleteSelection: ge
    } = WC({
      doc: () => o.doc,
      revision: r,
      readOnly: () => !!O.value,
      apply: (xe) => Bo(xe),
      openInspector: () => {
        V.value = !0;
      },
      reportError: (xe) => {
        s.value = xe;
      },
      confirmNodeRemoval: (xe, Ce) => {
        T.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${et(xe.title, xe.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: "Delete step",
          accept: Ce
        });
      }
    }), {
      publishBusy: L,
      publishedVersion: R,
      exportBusy: D,
      loadPublishedState: Y,
      exportDefinition: ee,
      definitionEditSeq: re,
      doPublish: te
    } = iN({
      engine: o,
      workflowId: n.workflowId,
      revision: r,
      error: s,
      notice: N,
      historyOpen: H,
      publishIssues: g,
      rebuild: yn,
      select: ne,
      published: (xe) => i("published", { kind: "flow", id: n.workflowId, version: xe })
    }), de = { wfNode: nt(lh), wfNote: nt(Sh), wfFrame: nt(Ch), wfContainer: nt(Nh) }, be = { "mapping-completeness": nt(Ih) }, Ee = `wf-${n.workflowId}`, { fitView: Se, screenToFlowCoordinate: Me, getViewport: pt, onNodesInitialized: ct, findNode: br, getSelectedNodes: _r } = De(Ee), Vo = j(0);
    function qp() {
      Vo.value++;
    }
    let $l = !1;
    ct(() => {
      $l || a.value || ($l = !0, Ve(() => Se(Ho())));
    });
    const Up = QC({
      engine: o,
      revision: r,
      selectedNode: A,
      selectedEdge: B,
      runState: S,
      viewingRun: O,
      error: s,
      loading: a,
      panelOpen: V,
      select: ne
    }), {
      selectedEdgeUpstream: Wp,
      selectedEdgeDownstream: Yp,
      selectedEdgeSourceTitle: Gp,
      selectedEdgeTargetTitle: jp,
      selectedNodeUpstream: Xp,
      selectedCombineConflict: Kp,
      selectedRunStatus: Zp,
      failedNode: Jp,
      failedNodeTitle: Qp,
      failedReason: ev,
      errorView: tv,
      openFailedDetails: nv,
      countLabel: ov,
      canUndo: iv,
      canRedo: rv,
      isEmpty: av
    } = Up;
    function yn(xe = !1) {
      bg(o.doc.nodes, b.value);
      const Ce = S.value.active || !!O.value, Le = tp(o.doc, Ce ? S.value : void 0, m.value, g.value, !!O.value);
      $v(new Set(Le.flowEdges.map((Wt) => String(Wt.id)))), Sv(Le.flowEdges), p.value = Le.flowNodes, v.value = Le.flowEdges, r.value++, xe && Ve(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Se(Ho());
        } catch {
        }
      })));
    }
    let Hn = null, wn = null, zo = "";
    async function kr(xe = !1) {
      if (Hn) return Hn;
      Hn = (async () => {
        a.value = !0;
        try {
          if (!wn) {
            const Le = await Id("/api/v1/user/me"), Wt = ki(Le.user), qo = String(Wt.id || Wt.email || "");
            if (!qo) throw new Error("Unable to identify the Workflow editor session.");
            zo = `${qo}:${n.workflowId}`, await yS(zo), wn = new gS(qo, n.workflowId, localStorage);
          }
          const Ce = await Rd(n.workflowId);
          if (o.reset(Ce), !Er) {
            const Le = wn.read(o.doc);
            wn.write(Le), Er = !0, wS(zo, bn);
            for (const Wt of Le) bn(Wt);
          }
          g.value = /* @__PURE__ */ new Map(), s.value = "", yn(xe);
        } catch (Ce) {
          s.value = We(Ce, "Couldn’t load this Workflow.");
        } finally {
          a.value = !1;
        }
      })();
      try {
        await Hn;
      } finally {
        Hn = null;
      }
    }
    let Er = !1;
    const bn = pS({
      checkpoint: (xe) => {
        if (!wn) throw new Error("Workflow edits are not ready to save.");
        wn.write(xe);
      },
      engine: o,
      request: async (xe) => {
        const Ce = await Td(n.workflowId, xe);
        return s.value = "", Ce;
      },
      rebuild: yn,
      recover: async (xe) => {
        const Ce = We(xe, "Couldn’t save the change.");
        await kr(), s.value = Ce;
      }
    });
    bS(bn, () => zo);
    async function Sl(xe) {
      await bn.flush() && xe();
    }
    async function Bo(xe, Ce = !1) {
      if (O.value) {
        s.value = "Exit run view to edit this Workflow.";
        return;
      }
      if (xe.length) {
        if (!Er || a.value) {
          s.value = "Wait for Workflow edits to finish loading.";
          return;
        }
        try {
          await bn(xe, Ce);
        } catch (Le) {
          s.value = We(Le, "Couldn’t preserve the pending change.");
        }
      }
    }
    async function Cl(xe) {
      if (!O.value && !(xe === "undo" && !o.doc.canUndo) && !(xe === "redo" && !o.doc.canRedo))
        try {
          if (!await bn.flush()) return;
          await (xe === "undo" ? yg : wg)(n.workflowId), await kr();
        } catch (Ce) {
          s.value = We(Ce, xe === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let Nl = async () => !1;
    const { canvasEl: Fo, placeItem: Il, placeNote: Al, placeFrame: Tl, onDrop: sv, onDragOver: lv } = zC({
      engine: o,
      layoutDir: m,
      apply: Bo,
      select: ne,
      catalog: b,
      getViewport: pt,
      screenToFlowCoordinate: Me
    }), { onNodeDragStop: uv, runAutoLayout: cv, toggleDir: dv, fit: Ml } = cN({
      engine: o,
      layoutDir: m,
      viewingRun: O,
      canvasEl: Fo,
      apply: Bo,
      prepareCanvasAction: () => Nl(),
      fitView: Se,
      canvasFitOptions: Ho
    });
    function Ho(xe = 250) {
      const Ce = Fo.value?.getBoundingClientRect().width || 0, Le = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return ap(xe, Ce > 0 && Ce <= 640 ? 0.02 : 0.2, Le);
    }
    const {
      connectStatus: fv,
      connectMessage: hv,
      connectXY: pv,
      connectLineStyle: vv,
      isValidConnection: mv,
      onConnect: Ol,
      onConnectEnd: gv,
      onCanvasMouseMove: yv,
      pendingEdge: Rl,
      autoMapped: wv,
      intentRev: bv,
      dismissPending: Dl,
      acceptPending: _v,
      openPendingMapper: kv,
      dismissAutoMapped: Ev,
      openAutoMapped: xv,
      clearIntentOverlays: xr,
      pruneIntent: $v,
      decorateEdges: Sv
    } = MC({
      engine: o,
      apply: Bo,
      select: ne,
      layoutDir: m,
      viewingRun: O
    }), {
      connectionsOpen: Cv,
      connectionSources: Nv,
      connectionTargets: Iv,
      connectionEdges: Av,
      connectionTargetHandle: Tv,
      openConnections: Mv,
      closeConnections: Ov,
      createConnection: Rv
    } = fN({
      engine: o,
      revision: r,
      layoutDir: m,
      clearIntentOverlays: xr,
      rememberOverlayInvoker: d,
      restoreOverlayFocusFallback: h,
      onConnect: Ol
    }), {
      pendingOverlaySize: Dv,
      pendingAnchor: Pv,
      autoMapAnchored: Lv,
      connectHintPosition: Vv,
      measurePending: zv,
      measureAuto: Bv
    } = yN({
      engine: o,
      flowNodes: p,
      canvasEl: Fo,
      findNode: br,
      getViewport: pt,
      revision: r,
      viewportRevision: Vo,
      intentRevision: bv,
      pendingEdge: Rl,
      autoMapped: wv,
      connectXY: pv,
      rebuild: yn
    }), {
      runsOpen: $r,
      runRows: Fv,
      runsLoading: Hv,
      runsError: qv,
      simOpen: Sr,
      simBusy: Uv,
      simInput: Wv,
      simInputKey: Yv,
      simError: Gv,
      simInputValid: jv,
      startInputSchema: Xv,
      startHasFields: Kv,
      canRunSimulate: Zv,
      stopRun: Jv,
      toggleRuns: Qv,
      viewRun: em,
      openSim: tm,
      closeSim: nm,
      rerunSameInput: om,
      onSimInput: im,
      onSimValid: rm,
      runSimulate: am
    } = qC({
      engine: o,
      workflowId: n.workflowId,
      rev: r,
      runState: S,
      viewingRun: O,
      viewingNodeHeaders: P,
      rebuild: yn,
      clearSelection: ce,
      error: s,
      panelOpen: V,
      historyOpen: H
    }), {
      openShare: sm,
      toggleHistory: lm,
      closeHistory: um,
      openAddTrigger: cm,
      closeAddTrigger: dm,
      openSim: fm,
      closeRunDialog: hm,
      toggleRuns: pm,
      closeRuns: vm
    } = uN({
      workflowId: n.workflowId,
      shareOpen: $,
      shareHost: k,
      historyOpen: H,
      addTriggerOpen: _,
      runsOpen: $r,
      simOpen: Sr,
      publishedVersion: R,
      error: s,
      clearIntentOverlays: xr,
      rememberOverlayInvoker: d,
      restoreOverlayFocusFallback: h,
      openRunDialog: tm,
      closeSim: nm,
      toggleRunsPanel: Qv
    }), Cr = j(!1);
    function mm(xe = null) {
      !R.value || O.value || (xr(), d(xe), Cr.value = !0, H.value = !1, $r.value = !1, Sr.value = !1, _.value = !1);
    }
    function gm() {
      Cr.value = !1, h();
    }
    const { rootEl: _n, onKeyDown: ym, focusPaletteSearch: wm } = HC({
      deleteSelection: ge,
      runHistory: Cl,
      paletteOpen: I,
      hasSelection: U,
      clearSelection: ce,
      fit: () => Ml(),
      zoomSelection: () => {
        const xe = _r.value.map((Ce) => Ce.id);
        xe.length && Se({ nodes: xe, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: bm,
      onPaneContextMenu: _m,
      onNodeContextMenu: km,
      closePaneMenu: Em,
      menuAddStep: xm,
      menuAddNote: $m,
      menuAddFrame: Sm,
      dropPicker: Cm,
      onConnectStart: Nm,
      onConnect: Im,
      onConnectEnd: Am,
      closeDropPicker: Tm,
      dropPickerPick: Mm
    } = hN({
      viewingRun: O,
      paletteOpen: I,
      screenToFlowCoordinate: Me,
      placeItem: Il,
      placeNote: Al,
      placeFrame: Tl,
      focusPaletteSearch: wm,
      onConnect: Ol,
      settleConnectHint: gv
    }), Pl = UC({
      rootEl: _n,
      panelOpen: V,
      paletteOpen: I,
      hasSelection: U,
      viewingRun: O,
      reframe: () => {
        try {
          Se(Ho(180));
        } catch {
        }
      }
    }), { narrow: Om, inspectorVisible: Rm, togglePalette: Dm, openInspector: Pm, closeInspector: Lm } = Pl;
    Nl = Pl.prepareCanvasAction;
    function Vm(xe) {
      const Ce = b.value.find((Le) => !Le.ref && String(Le.kind) === xe);
      Dl(), I.value = !0, N.value = Ce ? `Suggested step: ${Ce.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    TN({
      workflowId: n.workflowId,
      engine: o,
      catalog: b,
      catalogErrors: E,
      catalogLoading: y,
      load: kr,
      loadPublishedState: Y,
      rebuild: yn
    });
    const zm = Nd({
      rootEl: _n,
      canvasEl: Fo,
      shareHost: k,
      runState: S,
      viewingRun: O,
      onKeyDown: ym,
      paletteOpen: I,
      countLabel: ov,
      canUndo: iv,
      canRedo: rv,
      layoutDir: m,
      runsOpen: $r,
      simBusy: Uv,
      publishedVersion: R,
      exportBusy: D,
      historyOpen: H,
      publishBusy: L,
      publishedRunOpen: Cr,
      openPublishedRun: mm,
      closePublishedRun: gm,
      togglePalette: Dm,
      runHistory: Cl,
      fit: Ml,
      runAutoLayout: cv,
      toggleDir: dv,
      openConnections: Mv,
      toggleRuns: pm,
      openAddTrigger: cm,
      openShare: sm,
      openSim: fm,
      exportDefinition: ee,
      toggleHistory: lm,
      doPublish: te,
      connectionsOpen: Cv,
      connectionSources: Nv,
      connectionTargets: Iv,
      connectionEdges: Av,
      connectionTargetHandle: Tv,
      removeEdge: $e,
      closeConnections: Ov,
      createConnection: Rv,
      runRows: Fv,
      runsLoading: Hv,
      runsError: qv,
      viewRun: em,
      closeRuns: vm,
      simOpen: Sr,
      startInputSchema: Xv,
      simInput: Wv,
      simInputKey: Yv,
      startHasFields: Kv,
      simInputValid: jv,
      simError: Gv,
      canRunSimulate: Zv,
      closeRunDialog: hm,
      runSimulate: am,
      onSimInput: im,
      onSimValid: rm,
      definitionEditSeq: re,
      closeHistory: um,
      addTriggerOpen: _,
      closeAddTrigger: dm,
      shareOpen: $,
      dropPicker: Cm,
      catalog: b,
      dropPickerPick: Mm,
      closeDropPicker: Tm,
      paneMenu: bm,
      closePaneMenu: Em,
      menuAddStep: xm,
      menuAddNote: $m,
      menuAddFrame: Sm,
      stopRun: Jv,
      error: s,
      errorView: tv,
      catalogLoading: y,
      catalogErrors: E,
      placeItem: Il,
      placeNote: Al,
      placeFrame: Tl,
      onDrop: sv,
      onDragOver: lv,
      onCanvasMouseMove: yv,
      flowId: Ee,
      flowNodes: p,
      flowEdges: v,
      nodeTypes: de,
      edgeTypes: be,
      connectLineStyle: vv,
      isValidConnection: mv,
      onNodeClick: G,
      onEdgeClick: Q,
      onPaneClick: K,
      onPaneContextMenu: _m,
      onNodeContextMenu: km,
      onConnectStart: Nm,
      onConnect: Im,
      onConnectEnd: Am,
      onNodeDragStop: uv,
      onViewportMove: qp,
      isEmpty: av,
      failedNode: Jp,
      failedNodeTitle: Qp,
      failedReason: ev,
      openFailedDetails: nv,
      connectStatus: fv,
      connectHintPosition: Vv,
      connectMessage: hv,
      autoMapAnchored: Lv,
      measureAuto: Bv,
      openAutoMapped: xv,
      dismissAutoMapped: Ev,
      pendingEdge: Rl,
      pendingAnchor: Pv,
      availableSteps: w,
      pendingOverlaySize: Dv,
      measurePending: zv,
      acceptPending: _v,
      showSuggestedNode: Vm,
      openPendingMapper: kv,
      dismissPending: Dl,
      loading: a,
      panelOpen: V,
      hasSelection: U,
      openInspector: Pm,
      narrowEditor: Om,
      inspectorVisible: Rm,
      closeInspector: Lm,
      selectedNode: A,
      selectedRunStatus: Zp,
      viewingNodeHeaders: P,
      clearSelection: ce,
      rerunSameInput: om,
      selectedEdge: B,
      selectedNote: q,
      selectedEdgeUpstream: Wp,
      selectedEdgeDownstream: Yp,
      selectedEdgeSourceTitle: Gp,
      selectedEdgeTargetTitle: jp,
      selectedNodeUpstream: Xp,
      selectedCombineConflict: Kp,
      updateNode: X,
      removeSelectedNode: he,
      updateEdge: oe,
      removeSelectedEdge: _e,
      updateNote: le,
      removeSelectedNote: me
    });
    return (xe, Ce) => (x(), se(o4, {
      "workflow-id": n.workflowId,
      model: f(zm),
      onBack: Ce[0] || (Ce[0] = (Le) => Sl(() => i("back"))),
      onOpenWorkflow: Ce[1] || (Ce[1] = (Le) => Sl(() => i("open-workflow", Le)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), r4 = { class: "wfp" }, a4 = {
  key: 0,
  class: "wfp-state"
}, s4 = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, l4 = /* @__PURE__ */ ye({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: nt(lh), wfNote: nt(Sh), wfFrame: nt(Ch), wfContainer: nt(Nh) }, i = { "mapping-completeness": nt(Ih) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: a } = De(o);
    a(() => {
      r(ap(0));
    });
    const s = it([]), l = it([]), c = j(!0), u = j("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const h = Lh(await Rd(t.workflowId)), p = tp(h);
        s.value = p.flowNodes, l.value = p.flowEdges;
      } catch (h) {
        u.value = h instanceof Error ? h.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return ke(() => t.workflowId, d, { immediate: !0 }), (h, p) => (x(), M("div", r4, [
      c.value ? (x(), M("div", a4, [
        z(f(ae), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        p[0] || (p[0] = ue(" Loading workflow…", -1))
      ])) : u.value ? (x(), M("div", s4, Z(u.value), 1)) : (x(), se(f(ih), {
        key: 2,
        id: o,
        nodes: s.value,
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
        default: ie(() => [
          z(f(cp), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), u4 = /* @__PURE__ */ ye({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = _d(), n = Bm(), i = j(null);
    ke(
      () => t.value?.route,
      () => {
        i.value = null;
      }
    );
    const o = W(() => i.value ?? t.value?.route ?? ""), r = W(() => o.value.replace(/^\//, "").split("/")), a = W(() => r.value[1] === "return" ? decodeURIComponent(r.value[2] || "") : ""), s = W(() => {
      const p = /^\/?([^/]+)(?:\/return\/[^/]+)?\/?$/.exec(o.value.trim()), v = p ? p[1] : "";
      return v && v !== "/" ? v : "";
    });
    function l(p) {
      i.value = p, n("navigate", { route: p });
    }
    function c() {
      a.value ? n("navigate", { route: a.value }) : l("");
    }
    function u() {
      a.value && n("navigate", { route: a.value });
    }
    const d = j(null), h = W(() => t.value?.mode === "preview");
    return (p, v) => (x(), M("div", {
      ref_key: "rootEl",
      ref: d,
      class: "wf"
    }, [
      h.value && s.value ? (x(), se(l4, {
        key: 0,
        "workflow-id": s.value
      }, null, 8, ["workflow-id"])) : s.value ? (x(), se(i4, {
        key: 1,
        "workflow-id": s.value,
        onBack: c,
        onOpenWorkflow: l,
        onPublished: u
      }, null, 8, ["workflow-id"])) : (x(), se(kw, {
        key: 2,
        onOpen: v[0] || (v[0] = (g) => l(g))
      }))
    ], 512));
  }
}), c4 = {
  install(e) {
    e.use(Hm), e.use(qm);
  }
}, G4 = {
  rootComponent: u4,
  plugins: [Fm, c4]
};
export {
  G4 as mountConfig
};
