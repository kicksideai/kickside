import { u as vd, b as md, a as Rm, P as Dm } from "./wc-runtime-BGqR6wyP.js";
import Pm from "primevue/confirmationservice";
import Lm from "primevue/toastservice";
import { watch as ke, onBeforeUnmount as Qe, defineComponent as we, computed as W, openBlock as $, createElementBlock as O, createElementVNode as E, createVNode as z, unref as f, withCtx as ie, createCommentVNode as J, normalizeClass as Ie, toDisplayString as Z, withModifiers as Fe, Fragment as de, createTextVNode as he, ref as j, nextTick as Ve, normalizeStyle as qe, renderSlot as ze, renderList as Re, withKeys as tt, createBlock as se, createPropsRestProxy as Vm, toRef as Ne, onMounted as Ue, getCurrentScope as gd, inject as Ht, effectScope as yd, provide as Zt, getCurrentInstance as Ln, useAttrs as Es, mergeProps as oo, Teleport as zm, useSlots as wd, onUnmounted as Bm, reactive as xs, onScopeDispose as ri, resolveDynamicComponent as Xt, onBeforeMount as Fm, shallowRef as nt, isMemoSame as Hm, toValue as Ae, isRef as $s, toRefs as qm, customRef as Um, resolveComponent as bd, h as Le, markRaw as et, readonly as Wm, watchEffect as _d, normalizeProps as Ym, withDirectives as kd, vShow as Gm, vModelText as jm, proxyRefs as Ed, createStaticVNode as Xm } from "vue";
import { on as yi, api as Vn, loadByTagName as Zi } from "@wippy-fe/proxy";
import { l as Km } from "./latestRequest-CNHIcZBr.js";
import rt from "primevue/inputtext";
import pe from "primevue/button";
import Be from "primevue/message";
import Ml from "primevue/skeleton";
import { Icon as ae } from "@iconify/vue";
import Jt from "primevue/dialog";
import { p as Zm, a as wi, s as Jm, g as xd, h as He, b as $d, F as Nt, o as Ji, i as bi, c as Sd, k as _i, d as Ss, e as Fa, f as Qm, K as Ze, r as eg, C as tg, j as ng, l as og, m as Ol, n as ig, B as rg } from "./node-policy-DcdNhzA3.js";
import { n as io, s as Qi, l as Cd, d as Rl, a as Nd, c as ag, b as Dl, t as sg, e as Cs, f as er, g as Ns, h as Pl, i as lg, j as Ll, _ as ug, k as cg, p as dg, m as fg, o as hg, u as pg, r as vg, q as Id, v as mg } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-D8m5UovT.js";
import { r as Qt, a as Is, b as ro, c as As, i as gg, s as yg, d as wg, e as $r, f as Ad, p as Vl, n as bg, g as Td, h as Qn, j as ao, k as Ts, l as _g, m as kg, o as Md, q as Eg } from "./http-error-2m80zXHX.js";
import Od from "primevue/iconfield";
import Rd from "primevue/inputicon";
import St from "primevue/select";
import Ms from "primevue/selectbutton";
import yt from "primevue/progressspinner";
import gt from "primevue/tag";
import xg from "primevue/fileupload";
import Os from "primevue/textarea";
import { useConfirm as Dd } from "primevue/useconfirm";
import { useToast as $g } from "primevue/usetoast";
import { g as ai, s as Sg, l as Pd, a as Cg, _ as Fn, b as Ld, e as Ng } from "./RunPayload.vue_vue_type_script_setup_true_lang-C1nWmEfr.js";
import { p as Ig, P as Ag, l as Vd, g as zd, a as Tg, r as Mg } from "./versions-B_uku80U.js";
import Bd from "primevue/confirmdialog";
import Og from "primevue/drawer";
import Rg from "primevue/toast";
import zl from "primevue/tab";
import Dg from "primevue/tablist";
import Pg from "primevue/tabs";
import { _ as si } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { e as Lg } from "./errMsg-CxKGcp1F.js";
import { _ as Rs, h as En, A as Bl } from "./SchemaEditor.vue_vue_type_script_setup_true_lang-CLuC-P05.js";
import so from "primevue/inputnumber";
import Vg from "primevue/panel";
import zg from "primevue/buttongroup";
function Hn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Bg(e, t) {
  return e;
}
function Fg(e, t, n) {
  const i = Hn(e) ? e : {}, o = [
    i,
    Hn(i.data) ? i.data : null,
    Hn(i.payload) ? i.payload : null,
    Hn(i.detail) ? i.detail : null
  ].filter(Boolean);
  for (const r of o) {
    if (r.event !== "component.meta.changed" && r.event !== "component.deleting" && r.event !== "component.deleted") continue;
    const a = String(r.component_id || ""), s = String(i.topic || r.topic || "");
    if (!a && (!s.startsWith("component.") || s === "component.")) continue;
    const l = a || t || s.slice(10);
    return r.event === "component.deleting" && typeof r.deletion_job_id == "string" && r.deletion_job_id ? { event: r.event, component_id: l, deletion_job_id: r.deletion_job_id } : r.event !== "component.meta.changed" ? { event: r.event, component_id: l } : {
      event: "component.meta.changed",
      component_id: l,
      meta: Bg(Hn(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function Hg(e, t) {
  const n = Fg(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function qg(e, t, n, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function a(c, u) {
    const d = e.value.find((_) => t(_) === c), h = r.get(c), p = u?.job_id || h?.state.deletion_job_id || d?.deletion_job_id, v = h ? h.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((h || d?.deleting_at) && p === v || p && h?.superseded.has(p)) return;
    const y = {
      deleting_at: h?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: p
    }, g = new Set(h?.superseded);
    for (const _ of [h?.state.deletion_job_id, d?.deletion_job_id])
      _ && _ !== p && g.add(_);
    r.set(c, { state: y, superseded: g }), d && (Object.assign(d, y), d.deletion_job = void 0);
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
        const y = h.deletion_job_id;
        h.deleting_at && y && y !== p.state.deletion_job_id && !p.superseded.has(y) && (p.state.deletion_job_id && p.superseded.add(p.state.deletion_job_id), p.state.deletion_job_id = y), y !== p.state.deletion_job_id && (h.deletion_job = void 0), Object.assign(h, p.state);
      }
      const v = u.find((y) => t(y) === t(h));
      h.deletion_job === void 0 && v?.deletion_job_id === h.deletion_job_id && (h.deletion_job = v?.deletion_job);
    }
  }, { immediate: !0 }), l = yi("@message", (c) => {
    const u = Hg(c);
    if (!u) return;
    const d = e.value.find((h) => t(h) === u.component_id);
    u.event === "component.deleted" ? (d && !o.has(u.component_id) && i?.(u.component_id), o.add(u.component_id), r.delete(u.component_id), e.value = e.value.filter((h) => t(h) !== u.component_id)) : d && a(u.component_id, { job_id: u.deletion_job_id });
  });
  return Qe(() => {
    s(), typeof l == "function" && l();
  }), { acceptDeletion: a };
}
async function Fd(e, t) {
  const n = io(t), i = await Zm(`/api/v1/workflows/${encodeURIComponent(e)}/labels`, { labels: n }), o = wi(i.state), r = Array.isArray(o.labels) ? o.labels : Array.isArray(i.labels) ? i.labels : n;
  return io(r);
}
function Fl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ug(e) {
  const t = Fl(e), n = Fl(t.document);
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
async function Hd(e) {
  const t = await xd(`/api/v1/workflows/${encodeURIComponent(e)}/export`);
  return Ug(t.flow);
}
async function Wg(e) {
  let t;
  try {
    t = (await Vn.post("/api/v1/workflows/import", { flow: e, bindings: {} })).data;
  } catch (r) {
    const a = Jm(r);
    throw a ? new Error(a) : r;
  }
  const n = wi(t);
  if (n.success === !1) throw new Error(String(n.error || "import failed"));
  const i = wi(n.flow), o = String(i.flow_id || "");
  if (!o) throw new Error("the server did not return a flow id");
  return { flowId: o, title: String(i.title || "Imported Workflow") };
}
function Bo(e) {
  return e instanceof HTMLElement && e.isConnected && e.getClientRects().length > 0 && !e.closest(
    '[hidden], [inert], [aria-hidden="true"], [role="dialog"], [role="menu"], [role="menuitem"]'
  );
}
async function qd({
  root: e,
  target: t,
  fallback: n,
  isCurrent: i,
  delayMs: o = 500
}) {
  return await new Promise((r) => window.setTimeout(r, o)), i() ? (Bo(e?.activeElement ?? null) || (t && Bo(t) && t.focus(), !Bo(e?.activeElement ?? null) && n && Bo(n) && n.focus()), !0) : !1;
}
const Yg = {
  ok: "tabler:circle-check",
  error: "tabler:alert-triangle",
  pending: "tabler:loader-2"
};
function Gg(e, t) {
  const n = [];
  return e > 0 && n.push(`${e} step${e === 1 ? "" : "s"}`), t > 0 && n.push(`${t} run${t === 1 ? "" : "s"}`), n.join(" · ");
}
function jg(e) {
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
function Xg(e) {
  const t = (e.breadcrumb || e.parent_name || "").trim();
  return t ? { present: !0, label: t, title: `In ${t}` } : { present: !1, label: "", title: "" };
}
function Kg(e, t = Date.now()) {
  const n = e.last_run;
  if (!n || !n.status)
    return { present: !1, tone: "pending", icon: "tabler:minus", label: "No runs", status: "", cause: "", title: "No runs yet" };
  const i = Is(n.status), o = n.started_at || n.finished_at || null, r = Qt(o, t), a = ro(n.status), s = As(n);
  return {
    present: !0,
    tone: i,
    icon: Yg[i],
    label: o ? r : a,
    status: n.status,
    cause: s,
    title: [a, o ? r : "", s].filter(Boolean).join(" · ")
  };
}
function Zg(e, t = Date.now()) {
  const n = Number(e.node_count) || 0, i = Number(e.run_count) || 0;
  return {
    id: e.id,
    deleting_at: e.deleting_at,
    deletion_job_id: e.deletion_job_id,
    deletion_job: e.deletion_job,
    title: e.title,
    steps: n,
    runs: i,
    labels: io(e.labels),
    location: Xg(e),
    subline: Gg(n, i),
    status: jg(e),
    lastRun: Kg(e, t),
    updated: e.updated_at ? Qt(e.updated_at, t) : "No edits"
  };
}
function Jg(e, t = Date.now()) {
  return e.map((n) => Zg(n, t));
}
const tr = "", Qg = "No label";
function ey(e) {
  const t = [];
  for (const n of e)
    for (const i of n.labels)
      t.some((o) => Qi(o, i)) || t.push(i);
  return t.sort((n, i) => n.localeCompare(i, void 0, { sensitivity: "base" }));
}
function ty(e, t) {
  const n = t.trim();
  return !n || e.some((i) => Qi(i, n)) ? e : [...e, n];
}
function ny(e, t) {
  const n = t.trim();
  return n ? e.filter((i) => !Qi(i, n)) : e;
}
function oy(e, t) {
  return e.labels.some((n) => Qi(n, t));
}
function iy(e, t) {
  return t === tr ? e.filter((n) => n.labels.length === 0) : e.filter((n) => oy(n, t));
}
function ry(e) {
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
  return n.length && i.push({ key: tr, header: Qg, rows: n }), i;
}
class ay {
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
const De = {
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
}, Ud = {
  [De.NODE_ADD]: Te.NODE_ADDED,
  [De.NODE_UPDATE]: Te.NODE_UPDATED,
  [De.NODE_REMOVE]: Te.NODE_REMOVED,
  [De.EDGE_ADD]: Te.EDGE_ADDED,
  [De.EDGE_UPDATE]: Te.EDGE_UPDATED,
  [De.EDGE_REMOVE]: Te.EDGE_REMOVED,
  [De.NOTE_ADD]: Te.NOTE_ADDED,
  [De.NOTE_UPDATE]: Te.NOTE_UPDATED,
  [De.NOTE_REMOVE]: Te.NOTE_REMOVED,
  [De.LAYOUT_SET_POSITION]: Te.LAYOUT_POSITION_SET,
  [De.LAYOUT_CLEAR_POSITION]: Te.LAYOUT_POSITION_CLEARED,
  [De.LAYOUT_SET_VIEWPORT]: Te.LAYOUT_VIEWPORT_SET,
  [De.LAYOUT_SET_DIRECTION]: Te.LAYOUT_DIRECTION_SET,
  [De.PARAM_SET]: Te.PARAM_SET,
  [De.LABELS_SET]: Te.LABELS_SET
}, Ds = ["retry_policy", "start_to_close_timeout", "schedule_to_close_timeout"];
function mt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function ki(e) {
  const t = { id: e.id || mt(), kind: e.kind, title: e.title };
  e.ref && (t.ref = e.ref), e.config && (t.config = e.config);
  for (const n of Ds) e[n] !== void 0 && (t[n] = e[n]);
  return { type: De.NODE_ADD, body: t };
}
function Wd(e, t) {
  return { type: De.NODE_UPDATE, body: { id: e, ...t } };
}
function sy(e) {
  return { type: De.NODE_REMOVE, body: { id: e } };
}
function Ei(e) {
  const t = { id: e.id || mt(), source_id: e.source_id, target_id: e.target_id };
  return e.source_port && (t.source_port = e.source_port), e.target_port && (t.target_port = e.target_port), e.transform && (t.transform = e.transform), { type: De.EDGE_ADD, body: t };
}
function xi(e, t) {
  return { type: De.EDGE_UPDATE, body: { id: e, ...t } };
}
function $i(e) {
  return { type: De.EDGE_REMOVE, body: { id: e } };
}
function Hl(e) {
  const t = { id: e.id || mt(), body: e.text };
  return e.kind && (t.kind = e.kind), e.width && (t.width = e.width), e.height && (t.height = e.height), e.color && (t.color = e.color), { type: De.NOTE_ADD, body: t };
}
function ly(e, t) {
  const n = { id: e };
  return t.text !== void 0 && (n.body = t.text), t.kind !== void 0 && (n.kind = t.kind), t.width !== void 0 && (n.width = t.width), t.height !== void 0 && (n.height = t.height), t.color !== void 0 && (n.color = t.color), { type: De.NOTE_UPDATE, body: n };
}
function uy(e) {
  return { type: De.NOTE_REMOVE, body: { id: e } };
}
function Ct(e, t, n, i, o) {
  const r = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(i) && i && (r.width = Math.round(i)), Number.isFinite(o) && o && (r.height = Math.round(o)), { type: De.LAYOUT_SET_POSITION, body: r };
}
function cy(e) {
  return { type: De.LAYOUT_SET_DIRECTION, body: { direction: e } };
}
const ql = { type: "object", properties: {} };
function dy() {
  const e = mt(), t = mt();
  return [
    ki({ id: e, kind: "start", title: "Start", config: { input_schema: ql } }),
    Ct(e, 240, 80),
    ki({ id: t, kind: "finish", title: "Finish", config: { output_schema: ql } }),
    Ct(t, 240, 340)
  ];
}
const fy = { class: "kx-head" }, hy = { class: "kx-head-icon" }, py = { class: "kx-head-actions" }, vy = {
  key: 0,
  class: "wf-label-filter"
}, my = "Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.", Sr = "__all__", gy = /* @__PURE__ */ we({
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
      { label: "All labels", value: Sr },
      ...n.labelVocab.map((c) => ({ label: c, value: c })),
      { label: "No label", value: tr }
    ]);
    function a(c) {
      i("update:labelFilter", c === Sr || c === null ? null : c);
    }
    function s(c) {
      c && i("update:groupBy", c);
    }
    function l(c) {
      return c.currentTarget instanceof HTMLElement ? c.currentTarget : null;
    }
    return (c, u) => ($(), O("header", fy, [
      E("div", hy, [
        z(f(ae), {
          icon: "tabler:route",
          "aria-hidden": "true"
        })
      ]),
      E("div", { class: "kx-head-text" }, [
        E("h1", {
          class: "kx-title",
          title: my
        }, "Workflows")
      ]),
      E("div", py, [
        z(f(Od), { class: "kx-search" }, {
          default: ie(() => [
            z(f(Rd), null, {
              default: ie(() => [
                z(f(ae), {
                  icon: "tabler:search",
                  class: "kx-search-ico",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }),
            z(f(rt), {
              value: e.q,
              class: "kx-search-input",
              type: "text",
              placeholder: "Search Workflows…",
              "aria-label": "Search Workflows",
              onInput: u[0] || (u[0] = (d) => i("update:q", d.target.value))
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        e.labelVocab.length ? ($(), O("div", vy, [
          z(f(ae), {
            icon: "tabler:tag",
            class: "wf-label-filter-ico",
            "aria-hidden": "true"
          }),
          z(f(St), {
            class: "wf-label-select",
            "model-value": e.labelFilter === null ? Sr : e.labelFilter,
            options: r.value,
            "option-label": "label",
            "option-value": "value",
            "aria-label": "Filter by label",
            "onUpdate:modelValue": a
          }, null, 8, ["model-value", "options"])
        ])) : J("", !0),
        z(f(Ms), {
          class: "kx-seg",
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
            u[3] || (u[3] = E("span", null, "Import", -1))
          ]),
          _: 1
        }),
        E("span", {
          class: Ie(["kx-count", { "kx-count--pending": e.totalCount === null }])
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
            u[4] || (u[4] = E("span", null, "New Workflow", -1))
          ]),
          _: 1
        })
      ])
    ]));
  }
}), yy = { key: 0 }, wy = /* @__PURE__ */ we({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const t = e, n = W(() => t.state.deletion_job === null || ["dead", "cancelled"].includes(t.state.deletion_job?.status || ""));
    return (i, o) => e.state.deleting_at ? ($(), O("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: o[1] || (o[1] = Fe(() => {
      }, ["stop"])),
      onKeydown: o[2] || (o[2] = Fe(() => {
      }, ["stop"]))
    }, [
      n.value ? ($(), O(de, { key: 0 }, [
        E("span", null, [
          o[3] || (o[3] = he("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? ($(), O("span", yy, ": " + Z(e.state.deletion_job.last_error), 1)) : J("", !0)
        ]),
        z(f(pe), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: o[0] || (o[0] = Fe((r) => i.$emit("retry"), ["stop"]))
        })
      ], 64)) : ($(), O(de, { key: 1 }, [
        z(f(yt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        o[4] || (o[4] = E("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : J("", !0);
  }
}), by = 2e3;
function Ul(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, i = Math.max(0, e.viewportWidth), o = Math.max(0, e.viewportHeight), r = Math.max(0, i - t * 2), a = Math.min(Math.max(0, e.requestedWidth), r), s = e.align === "right" ? e.anchor.right - a : e.anchor.left, l = Math.max(t, Math.min(s, i - t - a)), c = Math.max(0, o - e.anchor.bottom - n - t), u = Math.max(0, e.anchor.top - n - t), d = c < e.requestedMaxHeight && u > c ? "above" : "below", h = d === "above" ? u : c, p = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), h)), v = Math.min(Math.max(0, e.panelHeight ?? p), p), y = d === "above" ? e.anchor.top - n - v : e.anchor.bottom + n, g = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(l - g.left),
    width: Math.round(a),
    maxHeight: p,
    side: d,
    top: Math.round(y - g.top)
  };
}
const _y = /* @__PURE__ */ we({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: by }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(null), r = j({ position: "fixed", visibility: "hidden" });
    function a() {
      const y = n.anchor, g = o.value;
      if (!y || !g) return;
      const _ = y.getBoundingClientRect(), k = n.width === "anchor" ? Math.max(n.minWidth, _.width) : Math.max(n.minWidth, n.width), w = {
        anchor: _,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: k,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, b = Ul(w);
      Object.assign(g.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${b.width}px`,
        maxHeight: `${b.maxHeight}px`,
        visibility: "hidden"
      });
      const S = g.getBoundingClientRect(), I = Ul({
        ...w,
        containingBlockOrigin: { left: S.left, top: S.top },
        panelHeight: S.height
      }), B = {
        position: "fixed",
        left: `${I.left}px`,
        top: `${I.top}px`,
        width: `${I.width}px`,
        maxHeight: `${I.maxHeight}px`,
        "--anchored-panel-available-height": `${I.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      r.value = B;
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
    ke(() => n.open, async (y) => {
      d(), y && (r.value = { position: "fixed", visibility: "hidden" }, await Ve(), a(), u());
    }, { immediate: !0 });
    function h(y) {
      if (!n.open) return;
      const g = y.composedPath();
      o.value && g.includes(o.value) || n.anchor && g.includes(n.anchor) || i("update:open", !1);
    }
    function p(y) {
      !n.open || y.key !== "Escape" || (y.preventDefault(), y.stopImmediatePropagation(), i("update:open", !1));
    }
    function v() {
      n.open && a();
    }
    return document.addEventListener("click", h), document.addEventListener("keydown", p, !0), window.addEventListener("resize", v), window.addEventListener("scroll", v, !0), Qe(() => {
      d(), document.removeEventListener("click", h), document.removeEventListener("keydown", p, !0), window.removeEventListener("resize", v), window.removeEventListener("scroll", v, !0);
    }), (y, g) => e.open ? ($(), O("div", {
      key: 0,
      ref_key: "panel",
      ref: o,
      class: "anchored-panel",
      style: qe(r.value)
    }, [
      ze(y.$slots, "default")
    ], 4)) : J("", !0);
  }
});
function Yd(e) {
  return `${(e || "").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "flow"}.flow.json`;
}
function Ps(e, t) {
  if (typeof document > "u") return;
  const n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = e, document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(i);
}
const ky = {
  class: "kx-list wf-table",
  role: "table",
  "aria-label": "Workflows"
}, Ey = {
  key: 0,
  class: "wf-group-head",
  role: "row"
}, xy = { class: "wf-group-title" }, $y = { class: "wf-group-count" }, Sy = ["onClick", "onKeydown"], Cy = {
  class: "wf-row-main",
  role: "cell"
}, Ny = { class: "wf-row-icon" }, Iy = { class: "wf-row-text" }, Ay = { class: "wf-row-name" }, Ty = {
  key: 0,
  class: "wf-row-sub"
}, My = { class: "wf-label-chip-text" }, Oy = { key: 1 }, Ry = ["title"], Dy = {
  class: "wf-status-cell",
  role: "cell",
  "data-label": "Status"
}, Py = {
  class: "wf-lastrun",
  role: "cell",
  "data-label": "Last run"
}, Ly = ["title"], Vy = {
  class: "wf-row-updated",
  role: "cell",
  "data-label": "Updated"
}, zy = {
  class: "wf-row-menu",
  role: "menu",
  "aria-label": "Workflow actions"
}, By = {
  key: 0,
  class: "wf-row-menu-sep",
  role: "separator"
}, Fy = ["title", "disabled", "aria-label", "onClick"], Hy = /* @__PURE__ */ we({
  __name: "WorkflowTable",
  props: {
    items: {}
  },
  emits: ["open", "labels-saved", "label-error", "export-error", "share", "ask-delete"],
  setup(e, { emit: t }) {
    function n(C) {
      return C === "published" ? "success" : "warn";
    }
    function i(C) {
      return C.lastRun.present ? C.lastRun.tone === "ok" ? "success" : C.lastRun.tone === "error" ? "danger" : "info" : "secondary";
    }
    const o = e, r = t, a = j(null), s = j(""), l = j(""), c = j(null), u = j(null), d = j(""), h = j(null), p = W({
      get: () => u.value !== null,
      set: (C) => {
        C || I();
      }
    }), v = W(() => {
      const C = u.value;
      if (!C) return null;
      const V = o.items.find((m) => m.kind === "row" && m.row.id === C);
      return V?.kind === "row" ? V.row : null;
    });
    function y(C, V) {
      V.stopPropagation();
      const m = a.value !== C;
      a.value = m ? C : null, s.value = "", r("label-error", ""), m && Ve(g);
    }
    function g() {
      const C = c.value?.$el;
      C instanceof HTMLInputElement && C.focus();
    }
    function _() {
      a.value = null, s.value = "";
    }
    async function k(C, V) {
      l.value = C, r("label-error", "");
      try {
        const m = await Fd(C, V);
        r("labels-saved", C, m);
      } catch (m) {
        r("label-error", He(m, "Couldn’t update labels."));
      } finally {
        l.value = "";
      }
    }
    async function w(C) {
      const V = io(C.labels), m = ty(V, s.value);
      s.value = "", m !== V && await k(C.id, m);
    }
    async function b(C, V, m) {
      m.stopPropagation(), await k(C.id, ny(io(C.labels), V));
    }
    function S(C, V) {
      if (V.stopPropagation(), u.value === C) {
        I();
        return;
      }
      u.value = C, h.value = V.currentTarget instanceof HTMLElement ? V.currentTarget : null;
    }
    function I() {
      u.value = null, h.value = null;
    }
    function B(C) {
      C.disabled || !C.command || C.command();
    }
    async function A(C) {
      if (!(!C.status.published || d.value)) {
        d.value = C.id, r("export-error", "");
        try {
          const V = await Hd(C.id);
          Ps(Yd(V.title), V), I();
        } catch (V) {
          r("export-error", He(V, "Couldn’t export this Workflow."));
        } finally {
          d.value = "";
        }
      }
    }
    function T(C) {
      const V = h.value;
      I(), r("ask-delete", C, V);
    }
    function D(C) {
      const V = h.value;
      I(), r("share", C, V);
    }
    const L = W(() => {
      const C = v.value;
      if (!C) return [];
      const V = C.status.published && d.value !== C.id, m = C.status.published ? "Export" : "Export unavailable. Publish this Workflow before exporting it.";
      return [
        {
          label: "Share",
          icon: "tabler:share",
          title: "Share this Workflow",
          command: () => D(C)
        },
        { separator: !0 },
        {
          label: m,
          visibleLabel: "Export",
          icon: "tabler:download",
          disabled: !V,
          title: C.status.published ? "Download this published Workflow as JSON" : "Publish this Workflow before exporting it",
          command: () => A(C)
        },
        { separator: !0 },
        {
          label: "Delete",
          icon: "tabler:trash",
          title: "Delete this Workflow",
          danger: !0,
          command: () => T(C)
        }
      ];
    });
    return (C, V) => ($(), O(de, null, [
      E("div", ky, [
        V[5] || (V[5] = E("div", {
          class: "wf-table-head",
          role: "row"
        }, [
          E("span", { role: "columnheader" }, "Name"),
          E("span", { role: "columnheader" }, "Labels"),
          E("span", { role: "columnheader" }, "Location"),
          E("span", { role: "columnheader" }, "Status"),
          E("span", { role: "columnheader" }, "Last run"),
          E("span", { role: "columnheader" }, "Updated"),
          E("span", {
            role: "columnheader",
            class: "wf-sr-only"
          }, "Actions")
        ], -1)),
        ($(!0), O(de, null, Re(e.items, (m) => ($(), O(de, {
          key: m.key
        }, [
          m.kind === "header" ? ($(), O("div", Ey, [
            z(f(ae), {
              icon: m.empty ? "tabler:tag-off" : "tabler:tag",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            E("span", xy, Z(m.header), 1),
            E("span", $y, Z(m.count), 1)
          ])) : ($(), O("div", {
            key: 1,
            class: "kx-row wf-row",
            role: "row",
            tabindex: "0",
            onClick: (N) => !m.row.deleting_at && r("open", m.row.id),
            onKeydown: [
              tt(Fe((N) => !m.row.deleting_at && r("open", m.row.id), ["self"]), ["enter"]),
              tt(Fe((N) => !m.row.deleting_at && r("open", m.row.id), ["self", "prevent"]), ["space"])
            ]
          }, [
            E("span", Cy, [
              E("span", Ny, [
                z(f(ae), {
                  icon: "tabler:route",
                  "aria-hidden": "true"
                })
              ]),
              E("span", Iy, [
                z(wy, {
                  state: m.row,
                  onRetry: (N) => T(m.row)
                }, null, 8, ["state", "onRetry"]),
                E("span", Ay, [
                  E("strong", null, Z(m.row.title), 1)
                ]),
                m.row.subline ? ($(), O("span", Ty, Z(m.row.subline), 1)) : J("", !0)
              ])
            ]),
            E("span", {
              class: "wf-labels-cell",
              role: "cell",
              "data-label": "Labels",
              onClick: V[2] || (V[2] = Fe(() => {
              }, ["stop"]))
            }, [
              ($(!0), O(de, null, Re(m.row.labels, (N) => ($(), O("span", {
                key: N,
                class: "wf-label-chip"
              }, [
                E("span", My, Z(N), 1),
                z(f(pe), {
                  class: "wf-label-x",
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": `Remove label ${N}`,
                  disabled: !!m.row.deleting_at || l.value === m.row.id,
                  onClick: Fe((x) => b(m.row, N, x), ["stop"])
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
              a.value === m.row.id ? ($(), O(de, { key: 0 }, [
                z(f(rt), {
                  ref_for: !0,
                  ref_key: "labelInputRef",
                  ref: c,
                  modelValue: s.value,
                  "onUpdate:modelValue": V[0] || (V[0] = (N) => s.value = N),
                  class: "wf-label-input",
                  type: "text",
                  placeholder: "Add label…",
                  "aria-label": `Add a label to ${m.row.title}`,
                  onClick: V[1] || (V[1] = Fe(() => {
                  }, ["stop"])),
                  onKeydown: [
                    tt(Fe((N) => w(m.row), ["stop", "prevent"]), ["enter"]),
                    tt(Fe(_, ["stop"]), ["escape"])
                  ]
                }, null, 8, ["modelValue", "aria-label", "onKeydown"]),
                z(f(pe), {
                  class: "wf-label-done",
                  text: "",
                  rounded: "",
                  severity: "secondary",
                  "aria-label": "Done editing labels",
                  onClick: Fe(_, ["stop"])
                }, {
                  default: ie(() => [
                    z(f(ae), {
                      icon: "tabler:check",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })
              ], 64)) : ($(), se(f(pe), {
                key: 1,
                class: "wf-label-add",
                text: "",
                severity: "secondary",
                "aria-label": `Add a label to ${m.row.title}`,
                disabled: !!m.row.deleting_at || l.value === m.row.id,
                loading: l.value === m.row.id,
                onClick: Fe((N) => y(m.row.id, N), ["stop"])
              }, {
                default: ie(() => [
                  l.value !== m.row.id ? ($(), se(f(ae), {
                    key: 0,
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  })) : J("", !0),
                  m.row.labels.length ? J("", !0) : ($(), O("span", Oy, "Label"))
                ]),
                _: 2
              }, 1032, ["aria-label", "disabled", "loading", "onClick"]))
            ]),
            E("span", {
              class: Ie(["wf-loc-cell", !m.row.location.present && "is-empty"]),
              role: "cell",
              "data-label": "Location"
            }, [
              m.row.location.present ? ($(), O(de, { key: 0 }, [
                z(f(ae), {
                  icon: "tabler:folder",
                  class: "wf-loc-ico",
                  "aria-hidden": "true"
                }),
                E("span", {
                  class: "wf-loc-name",
                  title: m.row.location.title
                }, Z(m.row.location.label), 9, Ry)
              ], 64)) : J("", !0)
            ], 2),
            E("span", Dy, [
              z(f(gt), {
                class: "wf-status-tag",
                severity: n(m.row.status.tone),
                title: m.row.status.hasDraft && m.row.status.published ? "Published, with unpublished draft edits" : m.row.status.published ? "Published" : "Not published yet"
              }, {
                default: ie(() => [
                  m.row.status.hasDraft && m.row.status.published ? ($(), se(f(ae), {
                    key: 0,
                    icon: "tabler:pencil",
                    class: "wf-pill-ico",
                    "aria-hidden": "true"
                  })) : J("", !0),
                  he(" " + Z(m.row.status.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"])
            ]),
            E("span", Py, [
              z(f(gt), {
                class: "wf-last-run-tag",
                severity: i(m.row),
                title: m.row.lastRun.title
              }, {
                default: ie(() => [
                  m.row.lastRun.present && m.row.lastRun.tone === "pending" ? ($(), se(f(yt), {
                    key: 0,
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": "Run in progress"
                  })) : ($(), se(f(ae), {
                    key: 1,
                    icon: m.row.lastRun.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])),
                  E("span", null, Z(m.row.lastRun.label), 1)
                ]),
                _: 2
              }, 1032, ["severity", "title"]),
              m.row.lastRun.cause ? ($(), O("span", {
                key: 0,
                class: "wf-last-run-cause",
                title: m.row.lastRun.cause
              }, Z(m.row.lastRun.cause), 9, Ly)) : J("", !0)
            ]),
            E("span", Vy, Z(m.row.updated), 1),
            E("span", {
              class: "wf-row-actions",
              role: "cell",
              onClick: V[3] || (V[3] = Fe(() => {
              }, ["stop"]))
            }, [
              z(f(pe), {
                class: Ie(["wf-row-menu-btn", u.value === m.row.id && "is-open"]),
                disabled: !!m.row.deleting_at,
                text: "",
                rounded: "",
                severity: "secondary",
                "aria-label": `Actions for ${m.row.title}`,
                "aria-expanded": u.value === m.row.id,
                onClick: Fe((N) => S(m.row.id, N), ["stop"])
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
          ], 40, Sy))
        ], 64))), 128))
      ]),
      z(_y, {
        open: p.value,
        "onUpdate:open": V[4] || (V[4] = (m) => p.value = m),
        anchor: h.value,
        align: "right",
        width: 190
      }, {
        default: ie(() => [
          E("div", zy, [
            ($(!0), O(de, null, Re(L.value, (m, N) => ($(), O(de, { key: N }, [
              m.separator ? ($(), O("div", By)) : ($(), O("button", {
                key: 1,
                type: "button",
                class: Ie(["wf-row-menu-item", m.danger && "wf-row-menu-item--danger"]),
                role: "menuitem",
                title: m.title,
                disabled: m.disabled,
                "aria-label": m.label,
                onClick: (x) => B(m)
              }, [
                m.icon ? ($(), se(f(ae), {
                  key: 0,
                  icon: m.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : J("", !0),
                E("span", null, Z(m.visibleLabel || m.label), 1)
              ], 10, Fy))
            ], 64))), 128))
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
}), qy = { class: "kx-modal-head-icon" }, Uy = { class: "kx-modal-body" }, Wy = { class: "kx-field" }, Yy = { class: "kx-field" }, Gy = /* @__PURE__ */ we({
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
        const { flowId: y } = await Wg(v);
        i("open", y);
      } catch (y) {
        a.value = He(y, "Couldn’t import this Workflow.");
      } finally {
        r.value = !1;
      }
    }
    return (p, v) => ($(), se(f(Jt), {
      visible: e.open,
      modal: !0,
      "dismissable-mask": !0,
      class: "kx-modal",
      pt: c,
      "aria-label": "Import Workflow",
      "onUpdate:visible": u
    }, {
      header: ie(() => [
        E("span", qy, [
          z(f(ae), {
            icon: "tabler:file-import",
            "aria-hidden": "true"
          })
        ]),
        v[2] || (v[2] = E("div", {
          class: "kx-modal-head-text",
          style: { flex: "1" }
        }, [
          E("div", { class: "kx-modal-head-title" }, "Import a Workflow"),
          E("div", { class: "kx-modal-head-sub" }, "Paste an exported Workflow or choose a file. We’ll create a draft copy.")
        ], -1))
      ]),
      footer: ie(() => [
        z(f(pe), {
          severity: "secondary",
          text: "",
          onClick: v[1] || (v[1] = (y) => i("close"))
        }, {
          default: ie(() => [...v[4] || (v[4] = [
            he("Cancel", -1)
          ])]),
          _: 1
        }),
        z(f(pe), {
          disabled: r.value,
          loading: r.value,
          onClick: h
        }, {
          default: ie(() => [
            r.value ? J("", !0) : ($(), se(f(ae), {
              key: 0,
              icon: "tabler:file-import",
              "aria-hidden": "true"
            })),
            v[5] || (v[5] = E("span", null, "Import", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: ie(() => [
        E("div", Uy, [
          E("div", Wy, [
            z(f(xg), {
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
          E("div", Yy, [
            v[3] || (v[3] = E("label", { class: "kx-field-lbl" }, "Exported Workflow JSON", -1)),
            z(f(Os), {
              modelValue: o.value,
              "onUpdate:modelValue": v[0] || (v[0] = (y) => o.value = y),
              class: "kx-input wf-import-text wf-mono",
              rows: "9",
              placeholder: '{ "title": "My Workflow", "spec": { … } }',
              "aria-label": "Exported Workflow JSON"
            }, null, 8, ["modelValue"])
          ]),
          a.value ? ($(), se(f(Be), {
            key: 0,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              he(Z(a.value), 1)
            ]),
            _: 1
          })) : J("", !0)
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Cr = "kickside-share";
function jy(e, t = "Workflow") {
  return {
    resource_id: e,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(e)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(e)}`,
    title: t.trim() || "Workflow"
  };
}
async function Gd(e, t, n, i) {
  if (e.innerHTML = "", !customElements.get(Cr))
    try {
      await Zi(Cr, { timeoutMs: 8e3 });
    } catch {
    }
  const o = document.createElement(Cr);
  o.setAttribute("config", JSON.stringify(jy(t, n))), o.style.display = "block";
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
const Xy = { class: "kx-modal-head-icon" }, Ky = { class: "kx-modal-body" }, Zy = { class: "kx-field" }, Jy = { class: "kx-field" }, Qy = {
  key: 0,
  class: "wf-create-place"
}, ew = { class: "kx-modal-head-icon wf-del-icon" }, tw = { class: "kx-modal-body" }, nw = { class: "wf-del-note" }, ow = {
  key: 1,
  role: "status",
  "aria-label": "Loading Workflows"
}, iw = {
  class: "wf-list-skeleton",
  "aria-hidden": "true"
}, rw = {
  key: 2,
  class: "kx-empty",
  role: "alert"
}, aw = { class: "kx-empty-sub" }, sw = {
  key: 3,
  class: "kx-empty"
}, lw = { class: "kx-empty-ico" }, uw = {
  key: 4,
  class: "kx-empty"
}, cw = { class: "kx-empty-ico" }, dw = { class: "kx-empty-title" }, fw = { class: "kx-empty-sub" }, hw = /* @__PURE__ */ we({
  __name: "WorkflowList",
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = t, i = vd(), o = W(() => {
      const re = i.value || {};
      return (typeof re.parentId == "string" ? re.parentId : "").trim();
    }), r = j([]), a = j(!0), s = j(""), l = j(!1), c = W(() => a.value && r.value.length === 0), u = j(""), d = j(""), h = j(""), p = j(""), v = j(!1), y = j(null), g = j("flat"), _ = j(""), k = j(!1), w = j(!1), b = j(null), S = j(null), I = j(null), B = j(null), A = j(null);
    let T = 0;
    function D(re = null) {
      T += 1;
      const te = I.value?.getRootNode();
      B.value = te?.activeElement instanceof HTMLElement ? te.activeElement : null, A.value = re;
    }
    async function L() {
      const re = T, te = B.value, ce = A.value;
      await Ve();
      const be = I.value?.getRootNode();
      await qd({
        root: be ?? null,
        target: te,
        fallback: ce,
        isCurrent: () => re === T
      }) && (T += 1, B.value = null, A.value = null);
    }
    const C = new ay({
      createWorkflow: (re, te) => ag(re, te),
      applyScaffold: (re) => Nd(re, dy()).then(() => {
      }),
      setLabels: (re, te) => Fd(re, te).then(() => {
      }),
      deleteWorkflow: (re) => Rl(re)
    }), V = W(() => Jg(r.value)), m = W(() => ey(V.value)), N = W(() => {
      const re = d.value.trim().toLowerCase();
      let te = V.value.filter((ce) => re ? `${ce.title} ${ce.id}`.toLowerCase().includes(re) : !0);
      return y.value !== null && (te = iy(te, y.value)), te;
    }), x = W(() => ry(N.value)), F = W(() => {
      if (g.value !== "label") return N.value.map((te) => ({ kind: "row", key: te.id, row: te }));
      const re = [];
      for (const te of x.value) {
        re.push({ kind: "header", key: `h:${te.key}`, header: te.header, empty: te.key === tr, count: te.rows.length });
        for (const ce of te.rows) re.push({ kind: "row", key: `${te.key}:${ce.id}`, row: ce });
      }
      return re;
    }), H = W(() => r.value.length);
    function q(re, te) {
      r.value = r.value.map((ce) => ce.id === re ? { ...ce, labels: te } : ce);
    }
    const U = Km();
    async function ne() {
      const re = U();
      a.value = !0, s.value = "";
      try {
        const te = await Cd();
        re() && (r.value = te, l.value = !0);
      } catch (te) {
        re() && (s.value = He(te, "Couldn’t load your Workflows."));
      } finally {
        re() && (a.value = !1);
      }
    }
    const ue = W(() => !!h.value.trim() && !v.value);
    function G() {
      D(), h.value = "", p.value = "", u.value = "", k.value = !0;
    }
    function Q() {
      k.value = !1, L(), C.pendingDraftId && C.abandon().then(ne);
    }
    async function K() {
      if (!k.value || v.value) return;
      const re = h.value.trim();
      if (!re) {
        u.value = "Name your Workflow first.";
        return;
      }
      v.value = !0, u.value = "";
      try {
        const te = await C.create(re, p.value, o.value || void 0);
        k.value = !1, n("open", te);
      } catch (te) {
        u.value = He(te, "Couldn’t create the Workflow.");
      } finally {
        v.value = !1;
      }
    }
    const X = j(null), oe = j(!1), le = j(!1), fe = {
      header: { class: "kx-modal-head" },
      content: { style: "padding: 0" },
      footer: { class: "kx-modal-foot" }
    };
    function _e() {
      D(), w.value = !0;
    }
    function Se() {
      w.value = !1, L();
    }
    function me(re) {
      const te = Array.from(I.value?.querySelectorAll("button[aria-label]") ?? []).find((ce) => ce.getAttribute("aria-label") === `Actions for ${re.title}`) ?? null;
      D(te), le.value = !1, X.value = re;
    }
    function ge() {
      le.value = !1, X.value = null, L();
    }
    async function P() {
      le.value && (le.value = !1, await Ve(), I.value?.querySelector('button[aria-label^="Actions for"]')?.focus(), T += 1, B.value = null, A.value = null);
    }
    async function M() {
      const re = X.value;
      if (!(!re || oe.value)) {
        oe.value = !0, u.value = "";
        try {
          await Rl(re.id), ee(re.id), await ne(), le.value = !0, X.value = null;
        } catch (te) {
          u.value = He(te, "Couldn’t delete this Workflow.");
        } finally {
          oe.value = !1;
        }
      }
    }
    async function R(re) {
      const te = Array.from(I.value?.querySelectorAll("button[aria-label]") ?? []).find((ce) => ce.getAttribute("aria-label") === `Actions for ${re.title}`) ?? null;
      D(te), b.value = re, await Ve(), S.value && await Gd(S.value, re.id, re.title, Y);
    }
    function Y() {
      b.value = null, L();
    }
    md(ne);
    const { acceptDeletion: ee } = qg(r, (re) => re.id, void 0, ne);
    return (re, te) => ($(), O("div", {
      ref_key: "rootEl",
      ref: I,
      class: "wf-list kx"
    }, [
      z(gy, {
        "total-count": l.value ? H.value : null,
        "label-vocab": m.value,
        q: d.value,
        "onUpdate:q": te[0] || (te[0] = (ce) => d.value = ce),
        "label-filter": y.value,
        "onUpdate:labelFilter": te[1] || (te[1] = (ce) => y.value = ce),
        "group-by": g.value,
        "onUpdate:groupBy": te[2] || (te[2] = (ce) => g.value = ce),
        onImport: _e,
        onCreate: G
      }, null, 8, ["total-count", "label-vocab", "q", "label-filter", "group-by"]),
      u.value ? ($(), se(f(Be), {
        key: 0,
        class: "wf-banner",
        severity: "error",
        onClose: te[3] || (te[3] = (ce) => u.value = "")
      }, {
        default: ie(() => [
          he(Z(u.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      _.value ? ($(), se(f(Be), {
        key: 1,
        class: "wf-banner",
        severity: "error",
        onClose: te[4] || (te[4] = (ce) => _.value = "")
      }, {
        default: ie(() => [
          he(Z(_.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      z(f(Jt), {
        visible: k.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal",
        pt: fe,
        "aria-label": "New Workflow",
        "onUpdate:visible": te[7] || (te[7] = (ce) => {
          ce || Q();
        })
      }, {
        header: ie(() => [
          E("span", Xy, [
            z(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          te[13] || (te[13] = E("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            E("div", { class: "kx-modal-head-title" }, "New Workflow"),
            E("div", { class: "kx-modal-head-sub" }, "Start with inputs and a result. Add an Error exit only when you need one.")
          ], -1))
        ]),
        footer: ie(() => [
          z(f(pe), {
            severity: "secondary",
            text: "",
            onClick: Q
          }, {
            default: ie(() => [...te[17] || (te[17] = [
              he("Cancel", -1)
            ])]),
            _: 1
          }),
          z(f(pe), {
            disabled: !ue.value,
            loading: v.value,
            onClick: K
          }, {
            default: ie(() => [
              v.value ? J("", !0) : ($(), se(f(ae), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })),
              te[18] || (te[18] = E("span", null, "Create", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ie(() => [
          E("div", Ky, [
            E("div", Zy, [
              te[14] || (te[14] = E("label", { class: "kx-field-lbl" }, "Name", -1)),
              z(f(rt), {
                modelValue: h.value,
                "onUpdate:modelValue": te[5] || (te[5] = (ce) => h.value = ce),
                class: "kx-input",
                type: "text",
                placeholder: "Name your Workflow",
                "aria-label": "Workflow name",
                autofocus: "",
                onKeydown: tt(K, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            E("div", Jy, [
              te[15] || (te[15] = E("label", { class: "kx-field-lbl" }, [
                he("Label "),
                E("span", { class: "kx-field-opt" }, "optional")
              ], -1)),
              z(f(rt), {
                modelValue: p.value,
                "onUpdate:modelValue": te[6] || (te[6] = (ce) => p.value = ce),
                class: "kx-input",
                type: "text",
                placeholder: "e.g. sales",
                "aria-label": "Workflow label",
                onKeydown: tt(K, ["enter"])
              }, null, 8, ["modelValue"])
            ]),
            o.value ? ($(), O("p", Qy, [
              z(f(ae), {
                icon: "tabler:folder",
                "aria-hidden": "true"
              }),
              te[16] || (te[16] = E("span", null, "Placed in the selected folder.", -1))
            ])) : J("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      z(Gy, {
        open: w.value,
        onClose: Se,
        onOpen: te[8] || (te[8] = (ce) => n("open", ce))
      }, null, 8, ["open"]),
      z(f(Jt), {
        visible: !!X.value,
        modal: !0,
        "dismissable-mask": !0,
        class: "kx-modal wf-del-modal",
        pt: fe,
        "aria-label": "Delete Workflow",
        "onUpdate:visible": te[9] || (te[9] = (ce) => {
          ce || ge();
        }),
        onAfterHide: P
      }, {
        header: ie(() => [
          E("span", ew, [
            z(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          te[19] || (te[19] = E("div", {
            class: "kx-modal-head-text",
            style: { flex: "1" }
          }, [
            E("div", { class: "kx-modal-head-title" }, "Delete Workflow"),
            E("div", { class: "kx-modal-head-sub" }, "This removes the Workflow and its history. It can’t be undone.")
          ], -1))
        ]),
        footer: ie(() => [
          z(f(pe), {
            severity: "secondary",
            text: "",
            onClick: ge
          }, {
            default: ie(() => [...te[22] || (te[22] = [
              he("Cancel", -1)
            ])]),
            _: 1
          }),
          z(f(pe), {
            severity: "danger",
            disabled: oe.value,
            loading: oe.value,
            onClick: M
          }, {
            default: ie(() => [
              oe.value ? J("", !0) : ($(), se(f(ae), {
                key: 0,
                icon: "tabler:trash",
                "aria-hidden": "true"
              })),
              te[23] || (te[23] = E("span", null, "Delete", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        default: ie(() => [
          E("div", tw, [
            E("p", nw, [
              te[20] || (te[20] = he("Delete ", -1)),
              E("strong", null, Z(X.value?.title), 1),
              te[21] || (te[21] = he("?", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      E("main", {
        class: Ie(["kx-body", { "kx-body--state": !c.value && !N.value.length }])
      }, [
        s.value && r.value.length ? ($(), se(f(Be), {
          key: 0,
          class: "wf-banner",
          severity: "error"
        }, {
          default: ie(() => [
            he(Z(s.value) + " ", 1),
            z(f(pe), {
              label: "Retry",
              size: "small",
              text: "",
              onClick: ne
            })
          ]),
          _: 1
        })) : J("", !0),
        c.value ? ($(), O("div", ow, [
          E("div", iw, [
            ($(), O(de, null, Re(3, (ce) => E("div", {
              key: ce,
              class: "wf-list-skeleton-row"
            }, [
              z(f(Ml), {
                width: "2rem",
                height: "2rem",
                animation: "none"
              }),
              z(f(Ml), {
                width: "min(12rem, 45%)",
                height: "0.875rem",
                animation: "none"
              })
            ])), 64))
          ])
        ])) : s.value && !r.value.length ? ($(), O("div", rw, [
          te[24] || (te[24] = E("p", { class: "kx-empty-title" }, "Couldn’t load Workflows", -1)),
          E("p", aw, Z(s.value), 1),
          z(f(pe), {
            label: "Retry",
            onClick: ne
          })
        ])) : !N.value.length && !d.value.trim() && y.value === null ? ($(), O("div", sw, [
          E("div", lw, [
            z(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          te[25] || (te[25] = E("p", { class: "kx-empty-title" }, "No Workflows yet", -1)),
          te[26] || (te[26] = E("p", { class: "kx-empty-sub" }, "Create a Workflow from typed Blocks, then publish it when it’s ready.", -1))
        ])) : N.value.length ? ($(), se(Hy, {
          key: 5,
          items: F.value,
          onOpen: te[10] || (te[10] = (ce) => n("open", ce)),
          onLabelsSaved: q,
          onLabelError: te[11] || (te[11] = (ce) => _.value = ce),
          onExportError: te[12] || (te[12] = (ce) => u.value = ce),
          onShare: R,
          onAskDelete: me
        }, null, 8, ["items"])) : ($(), O("div", uw, [
          E("div", cw, [
            z(f(ae), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          E("p", dw, Z(y.value !== null ? "No Workflows with this label" : "No matches"), 1),
          E("p", fw, Z(y.value !== null ? "No Workflows carry this label yet — add it to a Workflow from its row." : `Nothing matches "${d.value}".`), 1)
        ]))
      ], 2),
      b.value ? ($(), O("div", {
        key: 2,
        ref_key: "shareHost",
        ref: S
      }, null, 512)) : J("", !0)
    ], 512));
  }
});
function lo(e) {
  return gd() ? (ri(e), !0) : !1;
}
function Dt(e) {
  return typeof e == "function" ? e() : f(e);
}
const pw = typeof window < "u" && typeof document < "u", vw = (e) => typeof e < "u", mw = Object.prototype.toString, gw = (e) => mw.call(e) === "[object Object]", yw = () => {
};
function ww(e, t) {
  function n(...i) {
    return new Promise((o, r) => {
      Promise.resolve(e(() => t.apply(this, i), { fn: t, thisArg: this, args: i })).then(o).catch(r);
    });
  }
  return n;
}
const jd = (e) => e();
function bw(e = jd) {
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
  return { isActive: Wm(t), pause: n, resume: i, eventFilter: o };
}
function Wl(e, t = !1, n = "Timeout") {
  return new Promise((i, o) => {
    setTimeout(t ? () => o(n) : i, e);
  });
}
function _w(e, t, n = {}) {
  const {
    eventFilter: i = jd,
    ...o
  } = n;
  return ke(
    e,
    ww(
      i,
      t
    ),
    o
  );
}
function bn(e, t, n = {}) {
  const {
    eventFilter: i,
    ...o
  } = n, { eventFilter: r, pause: a, resume: s, isActive: l } = bw(i);
  return { stop: _w(
    e,
    t,
    {
      ...o,
      eventFilter: r
    }
  ), pause: a, resume: s, isActive: l };
}
function kw(e, t = {}) {
  if (!$s(e))
    return qm(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const i in e.value)
    n[i] = Um(() => ({
      get() {
        return e.value[i];
      },
      set(o) {
        var r;
        if ((r = Dt(t.replaceRef)) != null ? r : !0)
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
function Ha(e, t = !1) {
  function n(d, { flush: h = "sync", deep: p = !1, timeout: v, throwOnTimeout: y } = {}) {
    let g = null;
    const k = [new Promise((w) => {
      g = ke(
        e,
        (b) => {
          d(b) !== t && (g?.(), w(b));
        },
        {
          flush: h,
          deep: p,
          immediate: !0
        }
      );
    })];
    return v != null && k.push(
      Wl(v, y).then(() => Dt(e)).finally(() => g?.())
    ), Promise.race(k);
  }
  function i(d, h) {
    if (!$s(d))
      return n((b) => b === d, h);
    const { flush: p = "sync", deep: v = !1, timeout: y, throwOnTimeout: g } = h ?? {};
    let _ = null;
    const w = [new Promise((b) => {
      _ = ke(
        [e, d],
        ([S, I]) => {
          t !== (S === I) && (_?.(), b(S));
        },
        {
          flush: p,
          deep: v,
          immediate: !0
        }
      );
    })];
    return y != null && w.push(
      Wl(y, g).then(() => Dt(e)).finally(() => (_?.(), Dt(e)))
    ), Promise.race(w);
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
      return v.includes(d) || v.includes(Dt(d));
    }, h);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, h) {
    let p = -1;
    return n(() => (p += 1, p >= d), h);
  }
  return Array.isArray(Dt(e)) ? {
    toMatch: n,
    toContains: l,
    changed: c,
    changedTimes: u,
    get not() {
      return Ha(e, !t);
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
      return Ha(e, !t);
    }
  };
}
function qa(e) {
  return Ha(e);
}
function Ew(e) {
  var t;
  const n = Dt(e);
  return (t = n?.$el) != null ? t : n;
}
const Xd = pw ? window : void 0;
function Kd(...e) {
  let t, n, i, o;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, i, o] = e, t = Xd) : [t, n, i, o] = e, !t)
    return yw;
  Array.isArray(n) || (n = [n]), Array.isArray(i) || (i = [i]);
  const r = [], a = () => {
    r.forEach((u) => u()), r.length = 0;
  }, s = (u, d, h, p) => (u.addEventListener(d, h, p), () => u.removeEventListener(d, h, p)), l = ke(
    () => [Ew(t), Dt(o)],
    ([u, d]) => {
      if (a(), !u)
        return;
      const h = gw(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((p) => i.map((v) => s(u, p, v, h)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    l(), a();
  };
  return lo(c), c;
}
function xw(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Yl(...e) {
  let t, n, i = {};
  e.length === 3 ? (t = e[0], n = e[1], i = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], i = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: o = Xd,
    eventName: r = "keydown",
    passive: a = !1,
    dedupe: s = !1
  } = i, l = xw(t);
  return Kd(o, r, (u) => {
    u.repeat && Dt(s) || l(u) && n(u);
  }, a);
}
function $w(e) {
  return JSON.parse(JSON.stringify(e));
}
function Nr(e, t, n, i = {}) {
  var o, r, a;
  const {
    clone: s = !1,
    passive: l = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: h
  } = i, p = Ln(), v = n || p?.emit || ((o = p?.$emit) == null ? void 0 : o.bind(p)) || ((a = (r = p?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : a.bind(p?.proxy));
  let y = c;
  t || (t = "modelValue"), y = y || `update:${t.toString()}`;
  const g = (w) => s ? typeof s == "function" ? s(w) : $w(w) : w, _ = () => vw(e[t]) ? g(e[t]) : d, k = (w) => {
    h ? h(w) && v(y, w) : v(y, w);
  };
  if (l) {
    const w = _(), b = j(w);
    let S = !1;
    return ke(
      () => e[t],
      (I) => {
        S || (S = !0, b.value = g(I), Ve(() => S = !1));
      }
    ), ke(
      b,
      (I) => {
        !S && (I !== e[t] || u) && k(I);
      },
      { deep: u }
    ), b;
  } else
    return W({
      get() {
        return _();
      },
      set(w) {
        k(w);
      }
    });
}
var Sw = { value: () => {
} };
function nr() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i))
      throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new li(n);
}
function li(e) {
  this._ = e;
}
function Cw(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
li.prototype = nr.prototype = {
  constructor: li,
  on: function(e, t) {
    var n = this._, i = Cw(e + "", n), o, r = -1, a = i.length;
    if (arguments.length < 2) {
      for (; ++r < a; )
        if ((o = (e = i[r]).type) && (o = Nw(n[o], e.name)))
          return o;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < a; )
      if (o = (e = i[r]).type)
        n[o] = Gl(n[o], e.name, t);
      else if (t == null)
        for (o in n)
          n[o] = Gl(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new li(e);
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
function Nw(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Gl(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = Sw, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Ua = "http://www.w3.org/1999/xhtml";
const jl = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Ua,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function or(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), jl.hasOwnProperty(t) ? { space: jl[t], local: e } : e;
}
function Iw(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Ua && t.documentElement.namespaceURI === Ua ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Aw(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Zd(e) {
  var t = or(e);
  return (t.local ? Aw : Iw)(t);
}
function Tw() {
}
function Ls(e) {
  return e == null ? Tw : function() {
    return this.querySelector(e);
  };
}
function Mw(e) {
  typeof e != "function" && (e = Ls(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new at(i, this._parents);
}
function Ow(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Rw() {
  return [];
}
function Jd(e) {
  return e == null ? Rw : function() {
    return this.querySelectorAll(e);
  };
}
function Dw(e) {
  return function() {
    return Ow(e.apply(this, arguments));
  };
}
function Pw(e) {
  typeof e == "function" ? e = Dw(e) : e = Jd(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var a = t[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (i.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new at(i, o);
}
function Qd(e) {
  return function() {
    return this.matches(e);
  };
}
function ef(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Lw = Array.prototype.find;
function Vw(e) {
  return function() {
    return Lw.call(this.children, e);
  };
}
function zw() {
  return this.firstElementChild;
}
function Bw(e) {
  return this.select(e == null ? zw : Vw(typeof e == "function" ? e : ef(e)));
}
var Fw = Array.prototype.filter;
function Hw() {
  return Array.from(this.children);
}
function qw(e) {
  return function() {
    return Fw.call(this.children, e);
  };
}
function Uw(e) {
  return this.selectAll(e == null ? Hw : qw(typeof e == "function" ? e : ef(e)));
}
function Ww(e) {
  typeof e != "function" && (e = Qd(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new at(i, this._parents);
}
function tf(e) {
  return new Array(e.length);
}
function Yw() {
  return new at(this._enter || this._groups.map(tf), this._parents);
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
function Gw(e) {
  return function() {
    return e;
  };
}
function jw(e, t, n, i, o, r) {
  for (var a = 0, s, l = t.length, c = r.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = r[a], i[a] = s) : n[a] = new Si(e, r[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function Xw(e, t, n, i, o, r, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, r[s], s, r) + "", (l = c.get(p)) ? (i[s] = l, l.__data__ = r[s], c.delete(p)) : n[s] = new Si(e, r[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function Kw(e) {
  return e.__data__;
}
function Zw(e, t) {
  if (!arguments.length)
    return Array.from(this, Kw);
  var n = t ? Xw : jw, i = this._parents, o = this._groups;
  typeof e != "function" && (e = Gw(e));
  for (var r = o.length, a = new Array(r), s = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = Jw(e.call(u, u && u.__data__, c, i)), v = p.length, y = s[c] = new Array(v), g = a[c] = new Array(v), _ = l[c] = new Array(h);
    n(u, d, y, g, _, p, t);
    for (var k = 0, w = 0, b, S; k < v; ++k)
      if (b = y[k]) {
        for (k >= w && (w = k + 1); !(S = g[w]) && ++w < v; )
          ;
        b._next = S || null;
      }
  }
  return a = new at(a, i), a._enter = s, a._exit = l, a;
}
function Jw(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Qw() {
  return new at(this._exit || this._groups.map(tf), this._parents);
}
function eb(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function tb(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, a = Math.min(o, r), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new at(s, this._parents);
}
function nb() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], a; --o >= 0; )
      (a = i[o]) && (r && a.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(a, r), r = a);
  return this;
}
function ob(e) {
  e || (e = ib);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var a = n[r], s = a.length, l = o[r] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new at(o, this._parents).order();
}
function ib(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function rb() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function ab() {
  return Array.from(this);
}
function sb() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var a = i[o];
      if (a)
        return a;
    }
  return null;
}
function lb() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function ub() {
  return !this.node();
}
function cb(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, a = o.length, s; r < a; ++r)
      (s = o[r]) && e.call(s, s.__data__, r, o);
  return this;
}
function db(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function fb(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function hb(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function pb(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function vb(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function mb(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function gb(e, t) {
  var n = or(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? fb : db : typeof t == "function" ? n.local ? mb : vb : n.local ? pb : hb)(n, t));
}
function nf(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function yb(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function wb(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function bb(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function _b(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? yb : typeof t == "function" ? bb : wb)(e, t, n ?? "")) : An(this.node(), e);
}
function An(e, t) {
  return e.style.getPropertyValue(t) || nf(e).getComputedStyle(e, null).getPropertyValue(t);
}
function kb(e) {
  return function() {
    delete this[e];
  };
}
function Eb(e, t) {
  return function() {
    this[e] = t;
  };
}
function xb(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function $b(e, t) {
  return arguments.length > 1 ? this.each((t == null ? kb : typeof t == "function" ? xb : Eb)(e, t)) : this.node()[e];
}
function of(e) {
  return e.trim().split(/^|\s+/);
}
function Vs(e) {
  return e.classList || new rf(e);
}
function rf(e) {
  this._node = e, this._names = of(e.getAttribute("class") || "");
}
rf.prototype = {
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
function af(e, t) {
  for (var n = Vs(e), i = -1, o = t.length; ++i < o; )
    n.add(t[i]);
}
function sf(e, t) {
  for (var n = Vs(e), i = -1, o = t.length; ++i < o; )
    n.remove(t[i]);
}
function Sb(e) {
  return function() {
    af(this, e);
  };
}
function Cb(e) {
  return function() {
    sf(this, e);
  };
}
function Nb(e, t) {
  return function() {
    (t.apply(this, arguments) ? af : sf)(this, e);
  };
}
function Ib(e, t) {
  var n = of(e + "");
  if (arguments.length < 2) {
    for (var i = Vs(this.node()), o = -1, r = n.length; ++o < r; )
      if (!i.contains(n[o]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Nb : t ? Sb : Cb)(n, t));
}
function Ab() {
  this.textContent = "";
}
function Tb(e) {
  return function() {
    this.textContent = e;
  };
}
function Mb(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Ob(e) {
  return arguments.length ? this.each(e == null ? Ab : (typeof e == "function" ? Mb : Tb)(e)) : this.node().textContent;
}
function Rb() {
  this.innerHTML = "";
}
function Db(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Pb(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Lb(e) {
  return arguments.length ? this.each(e == null ? Rb : (typeof e == "function" ? Pb : Db)(e)) : this.node().innerHTML;
}
function Vb() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function zb() {
  return this.each(Vb);
}
function Bb() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Fb() {
  return this.each(Bb);
}
function Hb(e) {
  var t = typeof e == "function" ? e : Zd(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function qb() {
  return null;
}
function Ub(e, t) {
  var n = typeof e == "function" ? e : Zd(e), i = t == null ? qb : typeof t == "function" ? t : Ls(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function Wb() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function Yb() {
  return this.each(Wb);
}
function Gb() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function jb() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Xb(e) {
  return this.select(e ? jb : Gb);
}
function Kb(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Zb(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function Jb(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function Qb(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function e1(e, t, n) {
  return function() {
    var i = this.__on, o, r = Zb(t);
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
function t1(e, t, n) {
  var i = Jb(e + ""), o, r = i.length, a;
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
  for (s = t ? e1 : Qb, o = 0; o < r; ++o)
    this.each(s(i[o], t, n));
  return this;
}
function lf(e, t, n) {
  var i = nf(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function n1(e, t) {
  return function() {
    return lf(this, e, t);
  };
}
function o1(e, t) {
  return function() {
    return lf(this, e, t.apply(this, arguments));
  };
}
function i1(e, t) {
  return this.each((typeof t == "function" ? o1 : n1)(e, t));
}
function* r1() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, a; o < r; ++o)
      (a = i[o]) && (yield a);
}
var uf = [null];
function at(e, t) {
  this._groups = e, this._parents = t;
}
function So() {
  return new at([[document.documentElement]], uf);
}
function a1() {
  return this;
}
at.prototype = So.prototype = {
  constructor: at,
  select: Mw,
  selectAll: Pw,
  selectChild: Bw,
  selectChildren: Uw,
  filter: Ww,
  data: Zw,
  enter: Yw,
  exit: Qw,
  join: eb,
  merge: tb,
  selection: a1,
  order: nb,
  sort: ob,
  call: rb,
  nodes: ab,
  node: sb,
  size: lb,
  empty: ub,
  each: cb,
  attr: gb,
  style: _b,
  property: $b,
  classed: Ib,
  text: Ob,
  html: Lb,
  raise: zb,
  lower: Fb,
  append: Hb,
  insert: Ub,
  remove: Yb,
  clone: Xb,
  datum: Kb,
  on: t1,
  dispatch: i1,
  [Symbol.iterator]: r1
};
function ht(e) {
  return typeof e == "string" ? new at([[document.querySelector(e)]], [document.documentElement]) : new at([[e]], uf);
}
function s1(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function kt(e, t) {
  if (e = s1(e), t === void 0 && (t = e.currentTarget), t) {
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
const l1 = { passive: !1 }, uo = { capture: !0, passive: !1 };
function Ir(e) {
  e.stopImmediatePropagation();
}
function xn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function cf(e) {
  var t = e.document.documentElement, n = ht(e).on("dragstart.drag", xn, uo);
  "onselectstart" in t ? n.on("selectstart.drag", xn, uo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function df(e, t) {
  var n = e.document.documentElement, i = ht(e).on("dragstart.drag", null);
  t && (i.on("click.drag", xn, uo), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Fo = (e) => () => e;
function Wa(e, {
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
Wa.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function u1(e) {
  return !e.ctrlKey && !e.button;
}
function c1() {
  return this.parentNode;
}
function d1(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function f1() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function h1() {
  var e = u1, t = c1, n = d1, i = f1, o = {}, r = nr("start", "drag", "end"), a = 0, s, l, c, u, d = 0;
  function h(b) {
    b.on("mousedown.drag", p).filter(i).on("touchstart.drag", g).on("touchmove.drag", _, l1).on("touchend.drag touchcancel.drag", k).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(b, S) {
    if (!(u || !e.call(this, b, S))) {
      var I = w(this, t.call(this, b, S), b, S, "mouse");
      I && (ht(b.view).on("mousemove.drag", v, uo).on("mouseup.drag", y, uo), cf(b.view), Ir(b), c = !1, s = b.clientX, l = b.clientY, I("start", b));
    }
  }
  function v(b) {
    if (xn(b), !c) {
      var S = b.clientX - s, I = b.clientY - l;
      c = S * S + I * I > d;
    }
    o.mouse("drag", b);
  }
  function y(b) {
    ht(b.view).on("mousemove.drag mouseup.drag", null), df(b.view, c), xn(b), o.mouse("end", b);
  }
  function g(b, S) {
    if (e.call(this, b, S)) {
      var I = b.changedTouches, B = t.call(this, b, S), A = I.length, T, D;
      for (T = 0; T < A; ++T)
        (D = w(this, B, b, S, I[T].identifier, I[T])) && (Ir(b), D("start", b, I[T]));
    }
  }
  function _(b) {
    var S = b.changedTouches, I = S.length, B, A;
    for (B = 0; B < I; ++B)
      (A = o[S[B].identifier]) && (xn(b), A("drag", b, S[B]));
  }
  function k(b) {
    var S = b.changedTouches, I = S.length, B, A;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), B = 0; B < I; ++B)
      (A = o[S[B].identifier]) && (Ir(b), A("end", b, S[B]));
  }
  function w(b, S, I, B, A, T) {
    var D = r.copy(), L = kt(T || I, S), C, V, m;
    if ((m = n.call(b, new Wa("beforestart", {
      sourceEvent: I,
      target: h,
      identifier: A,
      active: a,
      x: L[0],
      y: L[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), B)) != null)
      return C = m.x - L[0] || 0, V = m.y - L[1] || 0, function N(x, F, H) {
        var q = L, U;
        switch (x) {
          case "start":
            o[A] = N, U = a++;
            break;
          case "end":
            delete o[A], --a;
          case "drag":
            L = kt(H || F, S), U = a;
            break;
        }
        D.call(
          x,
          b,
          new Wa(x, {
            sourceEvent: F,
            subject: m,
            target: h,
            identifier: A,
            active: U,
            x: L[0] + C,
            y: L[1] + V,
            dx: L[0] - q[0],
            dy: L[1] - q[1],
            dispatch: D
          }),
          B
        );
      };
  }
  return h.filter = function(b) {
    return arguments.length ? (e = typeof b == "function" ? b : Fo(!!b), h) : e;
  }, h.container = function(b) {
    return arguments.length ? (t = typeof b == "function" ? b : Fo(b), h) : t;
  }, h.subject = function(b) {
    return arguments.length ? (n = typeof b == "function" ? b : Fo(b), h) : n;
  }, h.touchable = function(b) {
    return arguments.length ? (i = typeof b == "function" ? b : Fo(!!b), h) : i;
  }, h.on = function() {
    var b = r.on.apply(r, arguments);
    return b === r ? h : b;
  }, h.clickDistance = function(b) {
    return arguments.length ? (d = (b = +b) * b, h) : Math.sqrt(d);
  }, h;
}
function zs(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function ff(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t)
    n[i] = t[i];
  return n;
}
function Co() {
}
var co = 0.7, Ci = 1 / co, $n = "\\s*([+-]?\\d+)\\s*", fo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", It = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", p1 = /^#([0-9a-f]{3,8})$/, v1 = new RegExp(`^rgb\\(${$n},${$n},${$n}\\)$`), m1 = new RegExp(`^rgb\\(${It},${It},${It}\\)$`), g1 = new RegExp(`^rgba\\(${$n},${$n},${$n},${fo}\\)$`), y1 = new RegExp(`^rgba\\(${It},${It},${It},${fo}\\)$`), w1 = new RegExp(`^hsl\\(${fo},${It},${It}\\)$`), b1 = new RegExp(`^hsla\\(${fo},${It},${It},${fo}\\)$`), Xl = {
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
zs(Co, dn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Kl,
  // Deprecated! Use color.formatHex.
  formatHex: Kl,
  formatHex8: _1,
  formatHsl: k1,
  formatRgb: Zl,
  toString: Zl
});
function Kl() {
  return this.rgb().formatHex();
}
function _1() {
  return this.rgb().formatHex8();
}
function k1() {
  return hf(this).formatHsl();
}
function Zl() {
  return this.rgb().formatRgb();
}
function dn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = p1.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Jl(t) : n === 3 ? new ot(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Ho(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Ho(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = v1.exec(e)) ? new ot(t[1], t[2], t[3], 1) : (t = m1.exec(e)) ? new ot(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = g1.exec(e)) ? Ho(t[1], t[2], t[3], t[4]) : (t = y1.exec(e)) ? Ho(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = w1.exec(e)) ? tu(t[1], t[2] / 100, t[3] / 100, 1) : (t = b1.exec(e)) ? tu(t[1], t[2] / 100, t[3] / 100, t[4]) : Xl.hasOwnProperty(e) ? Jl(Xl[e]) : e === "transparent" ? new ot(NaN, NaN, NaN, 0) : null;
}
function Jl(e) {
  return new ot(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Ho(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new ot(e, t, n, i);
}
function E1(e) {
  return e instanceof Co || (e = dn(e)), e ? (e = e.rgb(), new ot(e.r, e.g, e.b, e.opacity)) : new ot();
}
function Ya(e, t, n, i) {
  return arguments.length === 1 ? E1(e) : new ot(e, t, n, i ?? 1);
}
function ot(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
zs(ot, Ya, ff(Co, {
  brighter(e) {
    return e = e == null ? Ci : Math.pow(Ci, e), new ot(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? co : Math.pow(co, e), new ot(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new ot(ln(this.r), ln(this.g), ln(this.b), Ni(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Ql,
  // Deprecated! Use color.formatHex.
  formatHex: Ql,
  formatHex8: x1,
  formatRgb: eu,
  toString: eu
}));
function Ql() {
  return `#${an(this.r)}${an(this.g)}${an(this.b)}`;
}
function x1() {
  return `#${an(this.r)}${an(this.g)}${an(this.b)}${an((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function eu() {
  const e = Ni(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${ln(this.r)}, ${ln(this.g)}, ${ln(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Ni(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function ln(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function an(e) {
  return e = ln(e), (e < 16 ? "0" : "") + e.toString(16);
}
function tu(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new pt(e, t, n, i);
}
function hf(e) {
  if (e instanceof pt)
    return new pt(e.h, e.s, e.l, e.opacity);
  if (e instanceof Co || (e = dn(e)), !e)
    return new pt();
  if (e instanceof pt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), a = NaN, s = r - o, l = (r + o) / 2;
  return s ? (t === r ? a = (n - i) / s + (n < i) * 6 : n === r ? a = (i - t) / s + 2 : a = (t - n) / s + 4, s /= l < 0.5 ? r + o : 2 - r - o, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new pt(a, s, l, e.opacity);
}
function $1(e, t, n, i) {
  return arguments.length === 1 ? hf(e) : new pt(e, t, n, i ?? 1);
}
function pt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
zs(pt, $1, ff(Co, {
  brighter(e) {
    return e = e == null ? Ci : Math.pow(Ci, e), new pt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? co : Math.pow(co, e), new pt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new ot(
      Ar(e >= 240 ? e - 240 : e + 120, o, i),
      Ar(e, o, i),
      Ar(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new pt(nu(this.h), qo(this.s), qo(this.l), Ni(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Ni(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${nu(this.h)}, ${qo(this.s) * 100}%, ${qo(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function nu(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function qo(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ar(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Bs = (e) => () => e;
function S1(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function C1(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function N1(e) {
  return (e = +e) == 1 ? pf : function(t, n) {
    return n - t ? C1(t, n, e) : Bs(isNaN(t) ? n : t);
  };
}
function pf(e, t) {
  var n = t - e;
  return n ? S1(e, n) : Bs(isNaN(e) ? t : e);
}
const Ii = (function e(t) {
  var n = N1(t);
  function i(o, r) {
    var a = n((o = Ya(o)).r, (r = Ya(r)).r), s = n(o.g, r.g), l = n(o.b, r.b), c = pf(o.opacity, r.opacity);
    return function(u) {
      return o.r = a(u), o.g = s(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function I1(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, i = t.slice(), o;
  return function(r) {
    for (o = 0; o < n; ++o)
      i[o] = e[o] * (1 - r) + t[o] * r;
    return i;
  };
}
function A1(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function T1(e, t) {
  var n = t ? t.length : 0, i = e ? Math.min(n, e.length) : 0, o = new Array(i), r = new Array(n), a;
  for (a = 0; a < i; ++a)
    o[a] = eo(e[a], t[a]);
  for (; a < n; ++a)
    r[a] = t[a];
  return function(s) {
    for (a = 0; a < i; ++a)
      r[a] = o[a](s);
    return r;
  };
}
function M1(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return n.setTime(e * (1 - i) + t * i), n;
  };
}
function Et(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function O1(e, t) {
  var n = {}, i = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = eo(e[o], t[o]) : i[o] = t[o];
  return function(r) {
    for (o in n)
      i[o] = n[o](r);
    return i;
  };
}
var Ga = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Tr = new RegExp(Ga.source, "g");
function R1(e) {
  return function() {
    return e;
  };
}
function D1(e) {
  return function(t) {
    return e(t) + "";
  };
}
function vf(e, t) {
  var n = Ga.lastIndex = Tr.lastIndex = 0, i, o, r, a = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (i = Ga.exec(e)) && (o = Tr.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), s[a] ? s[a] += r : s[++a] = r), (i = i[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l.push({ i: a, x: Et(i, o) })), n = Tr.lastIndex;
  return n < t.length && (r = t.slice(n), s[a] ? s[a] += r : s[++a] = r), s.length < 2 ? l[0] ? D1(l[0].x) : R1(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      s[(d = l[u]).i] = d.x(c);
    return s.join("");
  });
}
function eo(e, t) {
  var n = typeof t, i;
  return t == null || n === "boolean" ? Bs(t) : (n === "number" ? Et : n === "string" ? (i = dn(t)) ? (t = i, Ii) : vf : t instanceof dn ? Ii : t instanceof Date ? M1 : A1(t) ? I1 : Array.isArray(t) ? T1 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? O1 : Et)(e, t);
}
var ou = 180 / Math.PI, ja = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function mf(e, t, n, i, o, r) {
  var a, s, l;
  return (a = Math.sqrt(e * e + t * t)) && (e /= a, t /= a), (l = e * n + t * i) && (n -= e * l, i -= t * l), (s = Math.sqrt(n * n + i * i)) && (n /= s, i /= s, l /= s), e * i < t * n && (e = -e, t = -t, l = -l, a = -a), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * ou,
    skewX: Math.atan(l) * ou,
    scaleX: a,
    scaleY: s
  };
}
var Uo;
function P1(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ja : mf(t.a, t.b, t.c, t.d, t.e, t.f);
}
function L1(e) {
  return e == null || (Uo || (Uo = document.createElementNS("http://www.w3.org/2000/svg", "g")), Uo.setAttribute("transform", e), !(e = Uo.transform.baseVal.consolidate())) ? ja : (e = e.matrix, mf(e.a, e.b, e.c, e.d, e.e, e.f));
}
function gf(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push("translate(", null, t, null, n);
      v.push({ i: y - 4, x: Et(c, d) }, { i: y - 2, x: Et(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function a(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: Et(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function s(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: Et(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push(o(p) + "scale(", null, ",", null, ")");
      v.push({ i: y - 4, x: Et(c, d) }, { i: y - 2, x: Et(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, h), a(c.rotate, u.rotate, d, h), s(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var v = -1, y = h.length, g; ++v < y; )
        d[(g = h[v]).i] = g.x(p);
      return d.join("");
    };
  };
}
var V1 = gf(P1, "px, ", "px)", "deg)"), z1 = gf(L1, ", ", ")", ")"), B1 = 1e-12;
function iu(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function F1(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function H1(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const ui = (function e(t, n, i) {
  function o(r, a) {
    var s = r[0], l = r[1], c = r[2], u = a[0], d = a[1], h = a[2], p = u - s, v = d - l, y = p * p + v * v, g, _;
    if (y < B1)
      _ = Math.log(h / c) / t, g = function(B) {
        return [
          s + B * p,
          l + B * v,
          c * Math.exp(t * B * _)
        ];
      };
    else {
      var k = Math.sqrt(y), w = (h * h - c * c + i * y) / (2 * c * n * k), b = (h * h - c * c - i * y) / (2 * h * n * k), S = Math.log(Math.sqrt(w * w + 1) - w), I = Math.log(Math.sqrt(b * b + 1) - b);
      _ = (I - S) / t, g = function(B) {
        var A = B * _, T = iu(S), D = c / (n * k) * (T * H1(t * A + S) - F1(S));
        return [
          s + D * p,
          l + D * v,
          c * T / iu(t * A + S)
        ];
      };
    }
    return g.duration = _ * 1e3 * t / Math.SQRT2, g;
  }
  return o.rho = function(r) {
    var a = Math.max(1e-3, +r), s = a * a, l = s * s;
    return e(a, s, l);
  }, o;
})(Math.SQRT2, 2, 4);
var Tn = 0, Gn = 0, qn = 0, yf = 1e3, Ai, jn, Ti = 0, fn = 0, ir = 0, ho = typeof performance == "object" && performance.now ? performance : Date, wf = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Fs() {
  return fn || (wf(q1), fn = ho.now() + ir);
}
function q1() {
  fn = 0;
}
function Mi() {
  this._call = this._time = this._next = null;
}
Mi.prototype = bf.prototype = {
  constructor: Mi,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Fs() : +n) + (t == null ? 0 : +t), !this._next && jn !== this && (jn ? jn._next = this : Ai = this, jn = this), this._call = e, this._time = n, Xa();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Xa());
  }
};
function bf(e, t, n) {
  var i = new Mi();
  return i.restart(e, t, n), i;
}
function U1() {
  Fs(), ++Tn;
  for (var e = Ai, t; e; )
    (t = fn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Tn;
}
function ru() {
  fn = (Ti = ho.now()) + ir, Tn = Gn = 0;
  try {
    U1();
  } finally {
    Tn = 0, Y1(), fn = 0;
  }
}
function W1() {
  var e = ho.now(), t = e - Ti;
  t > yf && (ir -= t, Ti = e);
}
function Y1() {
  for (var e, t = Ai, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Ai = n);
  jn = e, Xa(i);
}
function Xa(e) {
  if (!Tn) {
    Gn && (Gn = clearTimeout(Gn));
    var t = e - fn;
    t > 24 ? (e < 1 / 0 && (Gn = setTimeout(ru, e - ho.now() - ir)), qn && (qn = clearInterval(qn))) : (qn || (Ti = ho.now(), qn = setInterval(W1, yf)), Tn = 1, wf(ru));
  }
}
function au(e, t, n) {
  var i = new Mi();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var G1 = nr("start", "end", "cancel", "interrupt"), j1 = [], _f = 0, su = 1, Ka = 2, ci = 3, lu = 4, Za = 5, di = 6;
function rr(e, t, n, i, o, r) {
  var a = e.__transition;
  if (!a)
    e.__transition = {};
  else if (n in a)
    return;
  X1(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: G1,
    tween: j1,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: _f
  });
}
function Hs(e, t) {
  var n = bt(e, t);
  if (n.state > _f)
    throw new Error("too late; already scheduled");
  return n;
}
function Tt(e, t) {
  var n = bt(e, t);
  if (n.state > ci)
    throw new Error("too late; already running");
  return n;
}
function bt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function X1(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = bf(r, 0, n.time);
  function r(c) {
    n.state = su, n.timer.restart(a, n.delay, n.time), n.delay <= c && a(c - n.delay);
  }
  function a(c) {
    var u, d, h, p;
    if (n.state !== su)
      return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === ci)
          return au(a);
        p.state === lu ? (p.state = di, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = di, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (au(function() {
      n.state === ci && (n.state = lu, n.timer.restart(s, n.delay, n.time), s(c));
    }), n.state = Ka, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ka) {
      for (n.state = ci, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function s(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = Za, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === Za && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = di, n.timer.stop(), delete i[t];
    for (var c in i)
      return;
    delete e.__transition;
  }
}
function fi(e, t) {
  var n = e.__transition, i, o, r = !0, a;
  if (n) {
    t = t == null ? null : t + "";
    for (a in n) {
      if ((i = n[a]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > Ka && i.state < Za, i.state = di, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[a];
    }
    r && delete e.__transition;
  }
}
function K1(e) {
  return this.each(function() {
    fi(this, e);
  });
}
function Z1(e, t) {
  var n, i;
  return function() {
    var o = Tt(this, e), r = o.tween;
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
function J1(e, t, n) {
  var i, o;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var r = Tt(this, e), a = r.tween;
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
function Q1(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = bt(this.node(), n).tween, o = 0, r = i.length, a; o < r; ++o)
      if ((a = i[o]).name === e)
        return a.value;
    return null;
  }
  return this.each((t == null ? Z1 : J1)(n, e, t));
}
function qs(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Tt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return bt(o, i).value[t];
  };
}
function kf(e, t) {
  var n;
  return (typeof t == "number" ? Et : t instanceof dn ? Ii : (n = dn(t)) ? (t = n, Ii) : vf)(e, t);
}
function e0(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function t0(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function n0(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttribute(e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function o0(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttributeNS(e.space, e.local);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function i0(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttribute(e) : (a = this.getAttribute(e), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function r0(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttributeNS(e.space, e.local) : (a = this.getAttributeNS(e.space, e.local), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function a0(e, t) {
  var n = or(e), i = n === "transform" ? z1 : kf;
  return this.attrTween(e, typeof t == "function" ? (n.local ? r0 : i0)(n, i, qs(this, "attr." + e, t)) : t == null ? (n.local ? t0 : e0)(n) : (n.local ? o0 : n0)(n, i, t));
}
function s0(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function l0(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function u0(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && l0(e, r)), n;
  }
  return o._value = t, o;
}
function c0(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && s0(e, r)), n;
  }
  return o._value = t, o;
}
function d0(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var i = or(e);
  return this.tween(n, (i.local ? u0 : c0)(i, t));
}
function f0(e, t) {
  return function() {
    Hs(this, e).delay = +t.apply(this, arguments);
  };
}
function h0(e, t) {
  return t = +t, function() {
    Hs(this, e).delay = t;
  };
}
function p0(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? f0 : h0)(t, e)) : bt(this.node(), t).delay;
}
function v0(e, t) {
  return function() {
    Tt(this, e).duration = +t.apply(this, arguments);
  };
}
function m0(e, t) {
  return t = +t, function() {
    Tt(this, e).duration = t;
  };
}
function g0(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? v0 : m0)(t, e)) : bt(this.node(), t).duration;
}
function y0(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    Tt(this, e).ease = t;
  };
}
function w0(e) {
  var t = this._id;
  return arguments.length ? this.each(y0(t, e)) : bt(this.node(), t).ease;
}
function b0(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    Tt(this, e).ease = n;
  };
}
function _0(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(b0(this._id, e));
}
function k0(e) {
  typeof e != "function" && (e = Qd(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new zt(i, this._parents, this._name, this._id);
}
function E0(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), a = new Array(i), s = 0; s < r; ++s)
    for (var l = t[s], c = n[s], u = l.length, d = a[s] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; s < i; ++s)
    a[s] = t[s];
  return new zt(a, this._parents, this._name, this._id);
}
function x0(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function $0(e, t, n) {
  var i, o, r = x0(t) ? Hs : Tt;
  return function() {
    var a = r(this, e), s = a.on;
    s !== i && (o = (i = s).copy()).on(t, n), a.on = o;
  };
}
function S0(e, t) {
  var n = this._id;
  return arguments.length < 2 ? bt(this.node(), n).on.on(e) : this.each($0(n, e, t));
}
function C0(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function N0() {
  return this.on("end.remove", C0(this._id));
}
function I0(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ls(e));
  for (var i = this._groups, o = i.length, r = new Array(o), a = 0; a < o; ++a)
    for (var s = i[a], l = s.length, c = r[a] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = s[h]) && (d = e.call(u, u.__data__, h, s)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, rr(c[h], t, n, h, c, bt(u, n)));
  return new zt(r, this._parents, t, n);
}
function A0(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Jd(e));
  for (var i = this._groups, o = i.length, r = [], a = [], s = 0; s < o; ++s)
    for (var l = i[s], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, v = bt(u, n), y = 0, g = h.length; y < g; ++y)
          (p = h[y]) && rr(p, t, n, y, h, v);
        r.push(h), a.push(u);
      }
  return new zt(r, a, t, n);
}
var T0 = So.prototype.constructor;
function M0() {
  return new T0(this._groups, this._parents);
}
function O0(e, t) {
  var n, i, o;
  return function() {
    var r = An(this, e), a = (this.style.removeProperty(e), An(this, e));
    return r === a ? null : r === n && a === i ? o : o = t(n = r, i = a);
  };
}
function Ef(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function R0(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = An(this, e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function D0(e, t, n) {
  var i, o, r;
  return function() {
    var a = An(this, e), s = n(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(e), An(this, e))), a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s));
  };
}
function P0(e, t) {
  var n, i, o, r = "style." + t, a = "end." + r, s;
  return function() {
    var l = Tt(this, e), c = l.on, u = l.value[r] == null ? s || (s = Ef(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(a, o = u), l.on = i;
  };
}
function L0(e, t, n) {
  var i = (e += "") == "transform" ? V1 : kf;
  return t == null ? this.styleTween(e, O0(e, i)).on("end.style." + e, Ef(e)) : typeof t == "function" ? this.styleTween(e, D0(e, i, qs(this, "style." + e, t))).each(P0(this._id, e)) : this.styleTween(e, R0(e, i, t), n).on("end.style." + e, null);
}
function V0(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function z0(e, t, n) {
  var i, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (i = (o = a) && V0(e, a, n)), i;
  }
  return r._value = t, r;
}
function B0(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2)
    return (i = this.tween(i)) && i._value;
  if (t == null)
    return this.tween(i, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(i, z0(e, t, n ?? ""));
}
function F0(e) {
  return function() {
    this.textContent = e;
  };
}
function H0(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function q0(e) {
  return this.tween("text", typeof e == "function" ? H0(qs(this, "text", e)) : F0(e == null ? "" : e + ""));
}
function U0(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function W0(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && U0(o)), t;
  }
  return i._value = e, i;
}
function Y0(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, W0(e));
}
function G0() {
  for (var e = this._name, t = this._id, n = xf(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      if (l = a[c]) {
        var u = bt(l, t);
        rr(l, e, n, c, a, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new zt(i, this._parents, e, n);
}
function j0() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, a) {
    var s = { value: a }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Tt(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var X0 = 0;
function zt(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function xf() {
  return ++X0;
}
var Ot = So.prototype;
zt.prototype = {
  constructor: zt,
  select: I0,
  selectAll: A0,
  selectChild: Ot.selectChild,
  selectChildren: Ot.selectChildren,
  filter: k0,
  merge: E0,
  selection: M0,
  transition: G0,
  call: Ot.call,
  nodes: Ot.nodes,
  node: Ot.node,
  size: Ot.size,
  empty: Ot.empty,
  each: Ot.each,
  on: S0,
  attr: a0,
  attrTween: d0,
  style: L0,
  styleTween: B0,
  text: q0,
  textTween: Y0,
  remove: N0,
  tween: Q1,
  delay: p0,
  duration: g0,
  ease: w0,
  easeVarying: _0,
  end: j0,
  [Symbol.iterator]: Ot[Symbol.iterator]
};
function K0(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Z0 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: K0
};
function J0(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Q0(e) {
  var t, n;
  e instanceof zt ? (t = e._id, e = e._name) : (t = xf(), (n = Z0).time = Fs(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && rr(l, e, t, c, a, n || J0(l, t));
  return new zt(i, this._parents, e, t);
}
So.prototype.interrupt = K1;
So.prototype.transition = Q0;
const Wo = (e) => () => e;
function e_(e, {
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
function Pt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Pt.prototype = {
  constructor: Pt,
  scale: function(e) {
    return e === 1 ? this : new Pt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Pt(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Mn = new Pt(1, 0, 0);
Pt.prototype;
function Mr(e) {
  e.stopImmediatePropagation();
}
function Un(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function t_(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function n_() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function uu() {
  return this.__zoom || Mn;
}
function o_(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function i_() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function r_(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], a = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    a > r ? (r + a) / 2 : Math.min(0, r) || Math.max(0, a)
  );
}
function a_() {
  var e = t_, t = n_, n = r_, i = o_, o = i_, r = [0, 1 / 0], a = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], s = 250, l = ui, c = nr("start", "zoom", "end"), u, d, h, p = 500, v = 150, y = 0, g = 10;
  function _(m) {
    m.property("__zoom", uu).on("wheel.zoom", A, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", L).on("touchmove.zoom", C).on("touchend.zoom touchcancel.zoom", V).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  _.transform = function(m, N, x, F) {
    var H = m.selection ? m.selection() : m;
    H.property("__zoom", uu), m !== H ? S(m, N, x, F) : H.interrupt().each(function() {
      I(this, arguments).event(F).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, _.scaleBy = function(m, N, x, F) {
    _.scaleTo(m, function() {
      var H = this.__zoom.k, q = typeof N == "function" ? N.apply(this, arguments) : N;
      return H * q;
    }, x, F);
  }, _.scaleTo = function(m, N, x, F) {
    _.transform(m, function() {
      var H = t.apply(this, arguments), q = this.__zoom, U = x == null ? b(H) : typeof x == "function" ? x.apply(this, arguments) : x, ne = q.invert(U), ue = typeof N == "function" ? N.apply(this, arguments) : N;
      return n(w(k(q, ue), U, ne), H, a);
    }, x, F);
  }, _.translateBy = function(m, N, x, F) {
    _.transform(m, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), a);
    }, null, F);
  }, _.translateTo = function(m, N, x, F, H) {
    _.transform(m, function() {
      var q = t.apply(this, arguments), U = this.__zoom, ne = F == null ? b(q) : typeof F == "function" ? F.apply(this, arguments) : F;
      return n(Mn.translate(ne[0], ne[1]).scale(U.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), q, a);
    }, F, H);
  };
  function k(m, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === m.k ? m : new Pt(N, m.x, m.y);
  }
  function w(m, N, x) {
    var F = N[0] - x[0] * m.k, H = N[1] - x[1] * m.k;
    return F === m.x && H === m.y ? m : new Pt(m.k, F, H);
  }
  function b(m) {
    return [(+m[0][0] + +m[1][0]) / 2, (+m[0][1] + +m[1][1]) / 2];
  }
  function S(m, N, x, F) {
    m.on("start.zoom", function() {
      I(this, arguments).event(F).start();
    }).on("interrupt.zoom end.zoom", function() {
      I(this, arguments).event(F).end();
    }).tween("zoom", function() {
      var H = this, q = arguments, U = I(H, q).event(F), ne = t.apply(H, q), ue = x == null ? b(ne) : typeof x == "function" ? x.apply(H, q) : x, G = Math.max(ne[1][0] - ne[0][0], ne[1][1] - ne[0][1]), Q = H.__zoom, K = typeof N == "function" ? N.apply(H, q) : N, X = l(Q.invert(ue).concat(G / Q.k), K.invert(ue).concat(G / K.k));
      return function(oe) {
        if (oe === 1)
          oe = K;
        else {
          var le = X(oe), fe = G / le[2];
          oe = new Pt(fe, ue[0] - le[0] * fe, ue[1] - le[1] * fe);
        }
        U.zoom(null, oe);
      };
    });
  }
  function I(m, N, x) {
    return !x && m.__zooming || new B(m, N);
  }
  function B(m, N) {
    this.that = m, this.args = N, this.active = 0, this.sourceEvent = null, this.extent = t.apply(m, N), this.taps = 0;
  }
  B.prototype = {
    event: function(m) {
      return m && (this.sourceEvent = m), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(m, N) {
      return this.mouse && m !== "mouse" && (this.mouse[1] = N.invert(this.mouse[0])), this.touch0 && m !== "touch" && (this.touch0[1] = N.invert(this.touch0[0])), this.touch1 && m !== "touch" && (this.touch1[1] = N.invert(this.touch1[0])), this.that.__zoom = N, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(m) {
      var N = ht(this.that).datum();
      c.call(
        m,
        this.that,
        new e_(m, {
          sourceEvent: this.sourceEvent,
          target: _,
          transform: this.that.__zoom,
          dispatch: c
        }),
        N
      );
    }
  };
  function A(m, ...N) {
    if (!e.apply(this, arguments))
      return;
    var x = I(this, N).event(m), F = this.__zoom, H = Math.max(r[0], Math.min(r[1], F.k * Math.pow(2, i.apply(this, arguments)))), q = kt(m);
    if (x.wheel)
      (x.mouse[0][0] !== q[0] || x.mouse[0][1] !== q[1]) && (x.mouse[1] = F.invert(x.mouse[0] = q)), clearTimeout(x.wheel);
    else {
      if (F.k === H)
        return;
      x.mouse = [q, F.invert(q)], fi(this), x.start();
    }
    Un(m), x.wheel = setTimeout(U, v), x.zoom("mouse", n(w(k(F, H), x.mouse[0], x.mouse[1]), x.extent, a));
    function U() {
      x.wheel = null, x.end();
    }
  }
  function T(m, ...N) {
    if (h || !e.apply(this, arguments))
      return;
    var x = m.currentTarget, F = I(this, N, !0).event(m), H = ht(m.view).on("mousemove.zoom", ue, !0).on("mouseup.zoom", G, !0), q = kt(m, x), U = m.clientX, ne = m.clientY;
    cf(m.view), Mr(m), F.mouse = [q, this.__zoom.invert(q)], fi(this), F.start();
    function ue(Q) {
      if (Un(Q), !F.moved) {
        var K = Q.clientX - U, X = Q.clientY - ne;
        F.moved = K * K + X * X > y;
      }
      F.event(Q).zoom("mouse", n(w(F.that.__zoom, F.mouse[0] = kt(Q, x), F.mouse[1]), F.extent, a));
    }
    function G(Q) {
      H.on("mousemove.zoom mouseup.zoom", null), df(Q.view, F.moved), Un(Q), F.event(Q).end();
    }
  }
  function D(m, ...N) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, F = kt(m.changedTouches ? m.changedTouches[0] : m, this), H = x.invert(F), q = x.k * (m.shiftKey ? 0.5 : 2), U = n(w(k(x, q), F, H), t.apply(this, N), a);
      Un(m), s > 0 ? ht(this).transition().duration(s).call(S, U, F, m) : ht(this).call(_.transform, U, F, m);
    }
  }
  function L(m, ...N) {
    if (e.apply(this, arguments)) {
      var x = m.touches, F = x.length, H = I(this, N, m.changedTouches.length === F).event(m), q, U, ne, ue;
      for (Mr(m), U = 0; U < F; ++U)
        ne = x[U], ue = kt(ne, this), ue = [ue, this.__zoom.invert(ue), ne.identifier], H.touch0 ? !H.touch1 && H.touch0[2] !== ue[2] && (H.touch1 = ue, H.taps = 0) : (H.touch0 = ue, q = !0, H.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (H.taps < 2 && (d = ue[0], u = setTimeout(function() {
        u = null;
      }, p)), fi(this), H.start());
    }
  }
  function C(m, ...N) {
    if (this.__zooming) {
      var x = I(this, N).event(m), F = m.changedTouches, H = F.length, q, U, ne, ue;
      for (Un(m), q = 0; q < H; ++q)
        U = F[q], ne = kt(U, this), x.touch0 && x.touch0[2] === U.identifier ? x.touch0[0] = ne : x.touch1 && x.touch1[2] === U.identifier && (x.touch1[0] = ne);
      if (U = x.that.__zoom, x.touch1) {
        var G = x.touch0[0], Q = x.touch0[1], K = x.touch1[0], X = x.touch1[1], oe = (oe = K[0] - G[0]) * oe + (oe = K[1] - G[1]) * oe, le = (le = X[0] - Q[0]) * le + (le = X[1] - Q[1]) * le;
        U = k(U, Math.sqrt(oe / le)), ne = [(G[0] + K[0]) / 2, (G[1] + K[1]) / 2], ue = [(Q[0] + X[0]) / 2, (Q[1] + X[1]) / 2];
      } else if (x.touch0)
        ne = x.touch0[0], ue = x.touch0[1];
      else
        return;
      x.zoom("touch", n(w(U, ne, ue), x.extent, a));
    }
  }
  function V(m, ...N) {
    if (this.__zooming) {
      var x = I(this, N).event(m), F = m.changedTouches, H = F.length, q, U;
      for (Mr(m), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), q = 0; q < H; ++q)
        U = F[q], x.touch0 && x.touch0[2] === U.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === U.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0)
        x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (U = kt(U, this), Math.hypot(d[0] - U[0], d[1] - U[1]) < g)) {
        var ne = ht(this).on("dblclick.zoom");
        ne && ne.apply(this, arguments);
      }
    }
  }
  return _.wheelDelta = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : Wo(+m), _) : i;
  }, _.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Wo(!!m), _) : e;
  }, _.touchable = function(m) {
    return arguments.length ? (o = typeof m == "function" ? m : Wo(!!m), _) : o;
  }, _.extent = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Wo([[+m[0][0], +m[0][1]], [+m[1][0], +m[1][1]]]), _) : t;
  }, _.scaleExtent = function(m) {
    return arguments.length ? (r[0] = +m[0], r[1] = +m[1], _) : [r[0], r[1]];
  }, _.translateExtent = function(m) {
    return arguments.length ? (a[0][0] = +m[0][0], a[1][0] = +m[1][0], a[0][1] = +m[0][1], a[1][1] = +m[1][1], _) : [[a[0][0], a[0][1]], [a[1][0], a[1][1]]];
  }, _.constrain = function(m) {
    return arguments.length ? (n = m, _) : n;
  }, _.duration = function(m) {
    return arguments.length ? (s = +m, _) : s;
  }, _.interpolate = function(m) {
    return arguments.length ? (l = m, _) : l;
  }, _.on = function() {
    var m = c.on.apply(c, arguments);
    return m === c ? _ : m;
  }, _.clickDistance = function(m) {
    return arguments.length ? (y = (m = +m) * m, _) : Math.sqrt(y);
  }, _.tapDistance = function(m) {
    return arguments.length ? (g = +m, _) : g;
  }, _;
}
var ye = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ye || {}), Us = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Us || {}), nn = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(nn || {}), en = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(en || {}), Oi = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Oi || {}), to = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(to || {}), $f = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))($f || {});
const s_ = ["INPUT", "SELECT", "TEXTAREA"], l_ = typeof document < "u" ? document : null;
function Ja(e) {
  var t, n;
  const i = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, o = typeof i?.hasAttribute == "function" ? i.hasAttribute("contenteditable") : !1, r = typeof i?.closest == "function" ? i.closest(".nokey") : null;
  return s_.includes(i?.nodeName) || o || !!r;
}
function u_(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function cu(e, t, n, i) {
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
function c_(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const i = d_(n.code, e);
    return Array.isArray(e) ? e.some((o) => cu(n[i], o, t, n.type === "keyup")) : cu(n[i], e, t, n.type === "keyup");
  };
}
function d_(e, t) {
  return t.includes(e) ? "code" : "key";
}
function no(e, t) {
  const n = W(() => Ae(t?.target) ?? l_), i = nt(Ae(e) === !0);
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
  ), Kd(["blur", "contextmenu"], s), Yl(
    (...c) => a(...c),
    (c) => {
      var u, d;
      const h = Ae(t?.actInsideInputWithModifier) ?? !0, p = Ae(t?.preventDefault) ?? !1;
      if (o = u_(c), (!o || o && !h) && Ja(c))
        return;
      const y = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, g = y?.nodeName === "BUTTON" || y?.nodeName === "A";
      !p && (o || !g) && c.preventDefault(), i.value = !0;
    },
    { eventName: "keydown", target: n }
  ), Yl(
    (...c) => a(...c),
    (c) => {
      const u = Ae(t?.actInsideInputWithModifier) ?? !0;
      if (i.value) {
        if ((!o || o && !u) && Ja(c))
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
    return c === null ? (s(), () => !1) : typeof c == "boolean" ? (s(), i.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? c_(c, r) : c;
  }
  return i;
}
const Sf = "vue-flow__node-desc", Cf = "vue-flow__edge-desc", f_ = "vue-flow__aria-live", Nf = ["Enter", " ", "Escape"], Sn = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function Ri(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function Di(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), i = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * i);
}
function ar(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function Bt(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function If(e, t) {
  return {
    x: Bt(e.x, t[0][0], t[1][0]),
    y: Bt(e.y, t[0][1], t[1][1])
  };
}
function du(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function tn(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function un(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !tn(e);
}
function Xn(e) {
  return un(e) && "computedPosition" in e;
}
function Yo(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function h_(e) {
  return Yo(e.width) && Yo(e.height) && Yo(e.x) && Yo(e.y);
}
function p_(e, t, n) {
  const i = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: et({
      width: 0,
      height: 0
    }),
    computedPosition: et({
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
    data: We(e.data) ? e.data : {},
    events: et(We(e.events) ? e.events : {})
  };
  return Object.assign(t ?? i, e, { id: e.id.toString(), parentNode: n });
}
function Af(e, t, n) {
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
    data: We(e.data) ? e.data : {},
    events: et(We(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? r, e, { id: e.id.toString() });
}
function Tf(e, t, n, i) {
  const o = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), a = i === "source" ? "target" : "source";
  for (const s of n)
    s[a] === o && r.add(s[i]);
  return t.filter((s) => r.has(s.id));
}
function v_(...e) {
  if (e.length === 3) {
    const [r, a, s] = e;
    return Tf(r, a, s, "target");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => tn(r) && r.source === i).map((r) => n.find((a) => un(a) && a.id === r.target));
}
function m_(...e) {
  if (e.length === 3) {
    const [r, a, s] = e;
    return Tf(r, a, s, "source");
  }
  const [t, n] = e, i = typeof t == "string" ? t : t.id;
  return n.filter((r) => tn(r) && r.target === i).map((r) => n.find((a) => un(a) && a.id === r.source));
}
function Mf({ source: e, sourceHandle: t, target: n, targetHandle: i }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${i ?? ""}`;
}
function g_(e, t) {
  return t.some(
    (n) => tn(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function po({ x: e, y: t }, { x: n, y: i, zoom: o }) {
  return {
    x: e * o + n,
    y: t * o + i
  };
}
function vo({ x: e, y: t }, { x: n, y: i, zoom: o }, r = !1, a = [1, 1]) {
  const s = {
    x: (e - n) / o,
    y: (t - i) / o
  };
  return r ? sr(s, a) : s;
}
function Of(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function Pi({ x: e, y: t, width: n, height: i }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + i
  };
}
function Rf({ x: e, y: t, x2: n, y2: i }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function y_(e, t) {
  return Rf(Of(Pi(e), Pi(t)));
}
function Ws(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    t = Of(
      t,
      Pi({
        ...i.computedPosition,
        ...i.dimensions
      })
    );
  }
  return Rf(t);
}
function Df(e, t, n = { x: 0, y: 0, zoom: 1 }, i = !1, o = !1) {
  const r = {
    ...vo(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, a = [];
  for (const s of e) {
    const { dimensions: l, selectable: c = !0, hidden: u = !1 } = s, d = l.width ?? s.width ?? null, h = l.height ?? s.height ?? null;
    if (o && !c || u)
      continue;
    const p = Di(r, Ri(s)), v = d === null || h === null, y = i && p > 0, g = (d ?? 0) * (h ?? 0);
    (v || y || p >= g || s.dragging) && a.push(s);
  }
  return a;
}
function on(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const i of e)
      n.add(i.id);
  return t.filter((i) => n.has(i.source) || n.has(i.target));
}
function _n(e, t) {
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
  return No(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function w_(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const i = _n(e, n), o = _n(e, t);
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
    const i = _n(e.top ?? e.y ?? 0, n), o = _n(e.bottom ?? e.y ?? 0, n), r = _n(e.left ?? e.x ?? 0, t), a = _n(e.right ?? e.x ?? 0, t);
    return { top: i, right: a, bottom: o, left: r, x: r + a, y: i + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function b_(e, t, n, i, o, r) {
  const { x: a, y: s } = po(e, { x: t, y: n, zoom: i }), { x: l, y: c } = po(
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
function fu(e, t, n, i, o, r = 0.1) {
  const a = w_(r, t, n), s = (t - a.x) / e.width, l = (n - a.y) / e.height, c = Math.min(s, l), u = Bt(c, i, o), d = e.x + e.width / 2, h = e.y + e.height / 2, p = t / 2 - d * u, v = n / 2 - h * u, y = b_(e, p, v, u, t, n), g = {
    left: Math.min(y.left - a.left, 0),
    top: Math.min(y.top - a.top, 0),
    right: Math.min(y.right - a.right, 0),
    bottom: Math.min(y.bottom - a.bottom, 0)
  };
  return {
    x: p - g.left + g.right,
    y: v - g.top + g.bottom,
    zoom: u
  };
}
function __(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function Pf(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : Pf(n, t) : !1;
}
function mo(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}`;
}
function Qa(e) {
  const t = e.ctrlKey && go() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function hu(e, t, n) {
  return e < t ? Bt(Math.abs(e - t), 1, t) / t : e > n ? -Bt(Math.abs(e - n), 1, t) / t : 0;
}
function Lf(e, t, n = 15, i = 40) {
  const o = hu(e.x, i, t.width - i) * n, r = hu(e.y, i, t.height - i) * n;
  return [o, r];
}
function Or(e, t) {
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
function pu(e, t) {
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
            if (Xn(a) && (typeof s.position < "u" && (a.position = s.position), typeof s.dragging < "u" && (a.dragging = s.dragging), a.expandParent && a.parentNode)) {
              const l = t[r.indexOf(a.parentNode)];
              l && Xn(l) && Or(a, l);
            }
            break;
          case "dimensions":
            if (Xn(a) && (typeof s.dimensions < "u" && (a.dimensions = s.dimensions), typeof s.updateStyle < "u" && s.updateStyle && (a.style = {
              ...a.style || {},
              width: `${(n = s.dimensions) == null ? void 0 : n.width}px`,
              height: `${(i = s.dimensions) == null ? void 0 : i.height}px`
            }), typeof s.resizing < "u" && (a.resizing = s.resizing), a.expandParent && a.parentNode)) {
              const l = t[r.indexOf(a.parentNode)];
              l && Xn(l) && (!!l.dimensions.width && !!l.dimensions.height ? Or(a, l) : Ve(() => {
                Or(a, l);
              }));
            }
            break;
        }
  return t;
}
function Wt(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function vu(e) {
  return {
    item: e,
    type: "add"
  };
}
function mu(e) {
  return {
    id: e,
    type: "remove"
  };
}
function gu(e, t, n, i, o) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: i || null,
    targetHandle: o || null,
    type: "remove"
  };
}
function Gt(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const i = [];
  for (const [o, r] of e) {
    const a = t.has(o);
    !(r.selected === void 0 && !a) && r.selected !== a && (n && (r.selected = a), i.push(Wt(r.id, a)));
  }
  return i;
}
const yu = () => {
};
function ve(e) {
  const t = /* @__PURE__ */ new Set();
  let n = yu, i = () => !1;
  const o = () => t.size > 0 || i(), r = (h) => {
    n = h;
  }, a = () => {
    n = yu;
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
      return lo(p), { off: p };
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
function wu(e, t, n) {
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
function k_(e, t, n, i) {
  var o, r;
  const a = /* @__PURE__ */ new Map();
  for (const [s, l] of e)
    (l.selected || l.id === i) && (!l.parentNode || !Pf(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(s) && a.set(s, {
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
function Rr({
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
function Vf(e) {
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
function E_(e, t, n) {
  const [i, o, r, a] = typeof e != "string" ? Vf(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + a, n.computedPosition.y + i],
    [
      n.computedPosition.x + n.dimensions.width - o,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function x_(e, t, n, i) {
  let o = e.extent || n;
  if ((o === "parent" || !Array.isArray(o) && o?.range === "parent") && !e.expandParent)
    if (e.parentNode && i && e.dimensions.width && e.dimensions.height) {
      const r = E_(o, e, i);
      r && (o = r);
    } else
      t(new je(Ye.NODE_EXTENT_INVALID, e.id)), o = n;
  else if (Array.isArray(o)) {
    const r = i?.computedPosition.x || 0, a = i?.computedPosition.y || 0;
    o = [
      [o[0][0] + r, o[0][1] + a],
      [o[1][0] + r, o[1][1] + a]
    ];
  } else if (o !== "parent" && o?.range && Array.isArray(o.range)) {
    const [r, a, s, l] = Vf(o.padding), c = i?.computedPosition.x || 0, u = i?.computedPosition.y || 0;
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
function $_({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Ys(e, t, n, i, o) {
  const r = $_(e.dimensions, x_(e, n, i, o)), a = If(t, r);
  return {
    position: {
      x: a.x - (o?.computedPosition.x || 0),
      y: a.y - (o?.computedPosition.y || 0)
    },
    computedPosition: a
  };
}
function On(e, t, n = ye.Left, i = !1) {
  const o = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: a, height: s } = t ?? I_(e);
  if (i)
    return { x: o + a / 2, y: r + s / 2 };
  switch (t?.position ?? n) {
    case ye.Top:
      return { x: o + a / 2, y: r };
    case ye.Right:
      return { x: o + a, y: r + s / 2 };
    case ye.Bottom:
      return { x: o + a / 2, y: r + s };
    case ye.Left:
      return { x: o, y: r + s / 2 };
  }
}
function bu(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function S_({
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
  const u = Pi({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: a / l.zoom,
    height: s / l.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), h = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * h) > 0;
}
function C_(e, t, n = !1) {
  const i = typeof e.zIndex == "number";
  let o = i ? e.zIndex : 0;
  const r = t(e.source), a = t(e.target);
  return !r || !a ? 0 : (n && (o = i ? e.zIndex : Math.max(r.computedPosition.z || 0, a.computedPosition.z || 0)), o);
}
var Ye = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(Ye || {});
const _u = {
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
class je extends Error {
  constructor(t, ...n) {
    var i;
    super((i = _u[t]) == null ? void 0 : i.call(_u, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function Gs(e) {
  return "clientX" in e;
}
function N_(e) {
  return "sourceEvent" in e;
}
function $t(e, t) {
  const n = Gs(e);
  let i, o;
  return n ? (i = e.clientX, o = e.clientY) : "touches" in e && e.touches.length > 0 ? (i = e.touches[0].clientX, o = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (i = e.changedTouches[0].clientX, o = e.changedTouches[0].clientY) : (i = 0, o = 0), {
    x: i - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}
const go = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function I_(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function sr(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const A_ = () => !0;
function Dr(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function T_(e, t, n) {
  const i = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    Di(o, Ri(r)) > 0 && i.push(r);
  return i;
}
const M_ = 250;
function O_(e, t, n, i) {
  var o, r;
  let a = [], s = Number.POSITIVE_INFINITY;
  const l = T_(e, n, t + M_);
  for (const c of l) {
    const u = [...((o = c.handleBounds) == null ? void 0 : o.source) ?? [], ...((r = c.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of u) {
      if (i.nodeId === d.nodeId && i.type === d.type && i.id === d.id)
        continue;
      const { x: h, y: p } = On(c, d, d.position, !0), v = Math.sqrt((h - e.x) ** 2 + (p - e.y) ** 2);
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
function ku(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: i,
  fromHandleId: o,
  fromType: r,
  doc: a,
  lib: s,
  flowId: l,
  isValidConnection: c = A_
}, u, d, h, p) {
  const v = r === "target", y = t ? a.querySelector(`.${s}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: _ } = $t(e), k = a.elementFromPoint(g, _), w = k?.classList.contains(`${s}-flow__handle`) ? k : y, b = {
    handleDomNode: w,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (w) {
    const S = zf(void 0, w), I = w.getAttribute("data-nodeid"), B = w.getAttribute("data-handleid"), A = w.classList.contains("connectable"), T = w.classList.contains("connectableend");
    if (!I || !S)
      return b;
    const D = {
      source: v ? I : i,
      sourceHandle: v ? B : o,
      target: v ? i : I,
      targetHandle: v ? o : B
    };
    b.connection = D;
    const C = A && T && (n === en.Strict ? v && S === "source" || !v && S === "target" : I !== i || B !== o);
    b.isValid = C && c(D, {
      nodes: d,
      edges: u,
      sourceNode: h(D.source),
      targetNode: h(D.target)
    }), b.toHandle = Bf(I, S, B, p, n, !0);
  }
  return b;
}
function zf(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function R_(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function D_(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function Bf(e, t, n, i, o, r = !1) {
  var a, s, l;
  const c = i.get(e);
  if (!c)
    return null;
  const u = o === en.Strict ? (a = c.handleBounds) == null ? void 0 : a[t] : [...((s = c.handleBounds) == null ? void 0 : s.source) ?? [], ...((l = c.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? u?.find((h) => h.id === n) : u?.[0]) ?? null;
  return d && r ? { ...d, ...On(c, d, d.position, !0) } : d;
}
const es = {
  [ye.Left]: ye.Right,
  [ye.Right]: ye.Left,
  [ye.Top]: ye.Bottom,
  [ye.Bottom]: ye.Top
}, P_ = ["production", "prod"];
function No(e, ...t) {
  Ff() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function Ff() {
  return !P_.includes("production");
}
function Eu(e, t, n, i, o) {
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
      ...ar(a)
    };
  }) : null;
}
function ts(e, t, n, i, o, r = !1, a) {
  o.value = !1, e.selected ? (r || e.selected && t) && (i([e]), Ve(() => {
    a.blur();
  })) : n([e]);
}
function We(e) {
  return typeof f(e) < "u";
}
function L_(e, t, n, i) {
  if (!e || !e.source || !e.target)
    return n(new je(Ye.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let o;
  return tn(e) ? o = e : o = {
    ...e,
    id: Mf(e)
  }, o = Af(o, void 0, i), g_(o, t) ? !1 : o;
}
function V_(e, t, n, i, o) {
  if (!t.source || !t.target)
    return o(new je(Ye.EDGE_INVALID, e.id)), !1;
  if (!n)
    return o(new je(Ye.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...a } = e;
  return {
    ...a,
    id: i ? Mf(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function xu(e, t, n) {
  const i = {}, o = [];
  for (let r = 0; r < e.length; ++r) {
    const a = e[r];
    if (!un(a)) {
      n(
        new je(Ye.NODE_INVALID, a?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const s = p_(a, t(a.id), a.parentNode);
    a.parentNode && (i[a.parentNode] = !0), o[r] = s;
  }
  for (const r of o) {
    const a = t(r.parentNode) || o.find((s) => s.id === r.parentNode);
    r.parentNode && !a && n(new je(Ye.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || i[r.id]) && (i[r.id] && (r.isParent = !0), a && (a.isParent = !0));
  }
  return o;
}
function $u(e, t, n, i, o, r) {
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
function Pr(e, t, n) {
  e.clear();
  for (const i of n) {
    const { source: o, target: r, sourceHandle: a = null, targetHandle: s = null } = i, l = { edgeId: i.id, source: o, target: r, sourceHandle: a, targetHandle: s }, c = `${o}-${a}--${r}-${s}`, u = `${r}-${s}--${o}-${a}`;
    $u("source", l, u, e, o, a), $u("target", l, c, e, r, s);
  }
}
function Su(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function Lr(e, t, n, i, o, r, a, s) {
  const l = [];
  for (const c of e) {
    const u = tn(c) ? c : L_(c, s, o, r);
    if (!u)
      continue;
    const d = n(u.source), h = n(u.target);
    if (!d || !h) {
      o(new je(Ye.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      o(new je(Ye.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!h) {
      o(new je(Ye.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: s,
      nodes: a,
      sourceNode: d,
      targetNode: h
    })) {
      o(new je(Ye.EDGE_INVALID, u.id));
      continue;
    }
    const p = i(u.id);
    l.push({
      ...Af(u, p, r),
      sourceNode: d,
      targetNode: h
    });
  }
  return l;
}
const Cu = Symbol("vueFlow"), js = Symbol("nodeId"), Hf = Symbol("nodeRef"), z_ = Symbol("edgeId"), B_ = Symbol("edgeRef"), lr = Symbol("slots");
function qf(e) {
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
    nodesSelectionActive: y,
    selectNodesOnDrag: g,
    removeSelectedElements: _,
    addSelectedNodes: k,
    updateNodePositions: w,
    emits: b
  } = Pe(), { onStart: S, onDrag: I, onStop: B, onClick: A, el: T, disabled: D, id: L, selectable: C, dragHandle: V } = e, m = nt(!1);
  let N = [], x, F = null, H = { x: void 0, y: void 0 }, q = { x: 0, y: 0 }, U = null, ne = !1, ue = !1, G = 0, Q = !1;
  const K = Uf(), X = ({ x: me, y: ge }) => {
    H = { x: me, y: ge };
    let P = !1;
    if (N = N.map((M) => {
      const R = { x: me - M.distance.x, y: ge - M.distance.y }, { computedPosition: Y } = Ys(
        M,
        n.value ? sr(R, i.value) : R,
        b.error,
        a.value,
        M.parentNode ? p(M.parentNode) : void 0
      );
      return P = P || M.position.x !== Y.x || M.position.y !== Y.y, M.position = Y, M;
    }), ue = ue || P, !!P && (w(N, !0, !0), m.value = !0, U)) {
      const [M, R] = Rr({
        id: L,
        dragItems: N,
        findNode: p
      });
      I({ event: U, node: M, nodes: R });
    }
  }, oe = () => {
    if (!F)
      return;
    const [me, ge] = Lf(q, F, u.value);
    if (me !== 0 || ge !== 0) {
      const P = {
        x: (H.x ?? 0) - me / l.value.zoom,
        y: (H.y ?? 0) - ge / l.value.zoom
      };
      h({ x: me, y: ge }) && X(P);
    }
    G = requestAnimationFrame(oe);
  }, le = (me, ge) => {
    ne = !0;
    const P = p(L);
    !g.value && !v.value && P && (P.selected || _()), P && Ae(C) && g.value && ts(
      P,
      v.value,
      k,
      _,
      y,
      !1,
      ge
    );
    const M = K(me.sourceEvent);
    if (H = M, N = k_(r.value, d.value, M, L), N.length) {
      const [R, Y] = Rr({
        id: L,
        dragItems: N,
        findNode: p
      });
      S({ event: me.sourceEvent, node: R, nodes: Y });
    }
  }, fe = (me, ge) => {
    var P;
    me.sourceEvent.type === "touchmove" && me.sourceEvent.touches.length > 1 || (ue = !1, s.value === 0 && le(me, ge), H = K(me.sourceEvent), F = ((P = t.value) == null ? void 0 : P.getBoundingClientRect()) || null, q = $t(me.sourceEvent, F));
  }, _e = (me, ge) => {
    const P = K(me.sourceEvent);
    if (!Q && ne && c.value && (Q = !0, oe()), !ne) {
      const M = P.xSnapped - (H.x ?? 0), R = P.ySnapped - (H.y ?? 0);
      Math.sqrt(M * M + R * R) > s.value && le(me, ge);
    }
    (H.x !== P.xSnapped || H.y !== P.ySnapped) && N.length && ne && (U = me.sourceEvent, q = $t(me.sourceEvent, F), X(P));
  }, Se = (me) => {
    let ge = !1;
    if (!ne && !m.value && !v.value) {
      const P = me.sourceEvent, M = K(P), R = M.xSnapped - (H.x ?? 0), Y = M.ySnapped - (H.y ?? 0), ee = Math.sqrt(R * R + Y * Y);
      ee !== 0 && ee <= s.value && (A?.(P), ge = !0);
    }
    if (N.length && !ge) {
      ue && (w(N, !1, !1), ue = !1);
      const [P, M] = Rr({
        id: L,
        dragItems: N,
        findNode: p
      });
      B({ event: me.sourceEvent, node: P, nodes: M });
    }
    N = [], m.value = !1, Q = !1, ne = !1, H = { x: void 0, y: void 0 }, cancelAnimationFrame(G);
  };
  return ke([() => Ae(D), T], ([me, ge], P, M) => {
    if (ge) {
      const R = ht(ge);
      me || (x = h1().on("start", (Y) => fe(Y, ge)).on("drag", (Y) => _e(Y, ge)).on("end", (Y) => Se(Y)).filter((Y) => {
        const ee = Y.target, re = Ae(V);
        return !Y.button && (!o.value || !wu(ee, `.${o.value}`, ge) && (!re || wu(ee, re, ge)));
      }), R.call(x)), M(() => {
        R.on(".drag", null), x && (x.on("start", null), x.on("drag", null), x.on("end", null));
      });
    }
  }), m;
}
function F_() {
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
function H_(e, t) {
  const n = F_();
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
function Uf() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: i } = Pe();
  return (o) => {
    var r;
    const a = ((r = i.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, s = N_(o) ? o.sourceEvent : o, { x: l, y: c } = $t(s, a), u = vo({ x: l, y: c }, e.value), { x: d, y: h } = n.value ? sr(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: h,
      ...u
    };
  };
}
function Go() {
  return !0;
}
function Wf({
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
    autoPanSpeed: y,
    findNode: g,
    panBy: _,
    startConnection: k,
    updateConnection: w,
    endConnection: b,
    emits: S,
    viewport: I,
    edges: B,
    nodes: A,
    isValidConnection: T,
    nodeLookup: D
  } = Pe();
  let L = null, C = !1, V = null;
  function m(x) {
    var F;
    const H = Ae(n) === "target", q = Gs(x), U = du(x.target), ne = x.currentTarget;
    if (ne && (q && x.button === 0 || !q)) {
      let ue = function(be) {
        P = $t(be, Se), X = O_(
          vo(P, I.value, !1, [1, 1]),
          u.value,
          D.value,
          Y
        ), M || (R(), M = !0);
        const Ee = ku(
          be,
          {
            handle: X,
            connectionMode: c.value,
            fromNodeId: Ae(t),
            fromHandleId: Ae(e),
            fromType: H ? "target" : "source",
            isValidConnection: K,
            doc: U,
            lib: "vue",
            flowId: s,
            nodeLookup: D.value
          },
          B.value,
          A.value,
          g,
          D.value
        );
        V = Ee.handleDomNode, L = Ee.connection, C = D_(!!X, Ee.isValid);
        const Ce = {
          // from stays the same
          ...ce,
          isValid: C,
          to: Ee.toHandle && C ? po({ x: Ee.toHandle.x, y: Ee.toHandle.y }, I.value) : P,
          toHandle: Ee.toHandle,
          toPosition: C && Ee.toHandle ? Ee.toHandle.position : es[Y.position],
          toNode: Ee.toHandle ? D.value.get(Ee.toHandle.nodeId) : null
        };
        if (C && X && ce?.toHandle && Ce.toHandle && ce.toHandle.type === Ce.toHandle.type && ce.toHandle.nodeId === Ce.toHandle.nodeId && ce.toHandle.id === Ce.toHandle.id && ce.to.x === Ce.to.x && ce.to.y === Ce.to.y)
          return;
        const Me = X ?? Ee.toHandle;
        if (w(
          Me && C ? po(
            {
              x: Me.x,
              y: Me.y
            },
            I.value
          ) : P,
          Me,
          R_(!!Me, C)
        ), ce = Ce, !X && !C && !V)
          return Dr(ge);
        L && L.source !== L.target && V && (Dr(ge), ge = V, V.classList.add("connecting", "vue-flow__handle-connecting"), V.classList.toggle("valid", !!C), V.classList.toggle("vue-flow__handle-valid", !!C));
      }, G = function(be) {
        "touches" in be && be.touches.length > 0 || ((X || V) && L && C && (r ? r(be, L) : S.connect(L)), S.connectEnd(be), o && a?.(be), Dr(ge), cancelAnimationFrame(oe), b(be), M = !1, C = !1, L = null, V = null, U.removeEventListener("mousemove", ue), U.removeEventListener("mouseup", G), U.removeEventListener("touchmove", ue), U.removeEventListener("touchend", G));
      };
      const Q = g(Ae(t));
      let K = Ae(i) || T.value || Go;
      !K && Q && (K = (H ? Q.isValidSourcePos : Q.isValidTargetPos) || Go);
      let X, oe = 0;
      const { x: le, y: fe } = $t(x), _e = zf(Ae(o), ne), Se = (F = l.value) == null ? void 0 : F.getBoundingClientRect();
      if (!Se || !_e)
        return;
      const me = Bf(Ae(t), _e, Ae(e), D.value, c.value);
      if (!me)
        return;
      let ge, P = $t(x, Se), M = !1;
      const R = () => {
        if (!v.value)
          return;
        const [be, Ee] = Lf(P, Se, y.value);
        _({ x: be, y: Ee }), oe = requestAnimationFrame(R);
      }, Y = {
        ...me,
        nodeId: Ae(t),
        type: _e,
        position: me.position
      }, ee = D.value.get(Ae(t)), te = {
        inProgress: !0,
        isValid: null,
        from: On(ee, Y, ye.Left, !0),
        fromHandle: Y,
        fromPosition: Y.position,
        fromNode: ee,
        to: P,
        toHandle: null,
        toPosition: es[Y.position],
        toNode: null
      };
      k(
        {
          nodeId: Ae(t),
          id: Ae(e),
          type: _e,
          position: ne?.getAttribute("data-handlepos") || ye.Top,
          ...P
        },
        {
          x: le - Se.left,
          y: fe - Se.top
        }
      ), S.connectStart({ event: x, nodeId: Ae(t), handleId: Ae(e), handleType: _e });
      let ce = te;
      U.addEventListener("mousemove", ue), U.addEventListener("mouseup", G), U.addEventListener("touchmove", ue), U.addEventListener("touchend", G);
    }
  }
  function N(x) {
    var F, H;
    if (!d.value)
      return;
    const q = Ae(n) === "target";
    if (!h.value) {
      S.clickConnectStart({ event: x, nodeId: Ae(t), handleId: Ae(e) }), k(
        {
          nodeId: Ae(t),
          type: Ae(n),
          id: Ae(e),
          position: ye.Top,
          ...$t(x)
        },
        void 0,
        !0
      );
      return;
    }
    let U = Ae(i) || T.value || Go;
    const ne = g(Ae(t));
    if (!U && ne && (U = (q ? ne.isValidSourcePos : ne.isValidTargetPos) || Go), ne && (typeof ne.connectable > "u" ? p.value : ne.connectable) === !1)
      return;
    const ue = du(x.target), G = ku(
      x,
      {
        handle: {
          nodeId: Ae(t),
          id: Ae(e),
          type: Ae(n),
          position: ye.Top,
          ...$t(x)
        },
        connectionMode: c.value,
        fromNodeId: h.value.nodeId,
        fromHandleId: h.value.id ?? null,
        fromType: h.value.type,
        isValidConnection: U,
        doc: ue,
        lib: "vue",
        flowId: s,
        nodeLookup: D.value
      },
      B.value,
      A.value,
      g,
      D.value
    ), Q = ((F = G.connection) == null ? void 0 : F.source) === ((H = G.connection) == null ? void 0 : H.target);
    G.isValid && G.connection && !Q && S.connect(G.connection), S.clickConnectEnd(x), b(x, !0);
  }
  return {
    handlePointerDown: m,
    handleClick: N
  };
}
function q_() {
  return Ht(js, "");
}
function Yf(e) {
  const t = e ?? q_() ?? "", n = Ht(Hf, j(null)), { findNode: i, edges: o, emits: r } = Pe(), a = i(t);
  return a || r.error(new je(Ye.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: a,
    parentNode: W(() => i(a.parentNode)),
    connectedEdges: W(() => on([a], o.value))
  };
}
function U_() {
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
function W_(e, t) {
  const n = U_();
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
function Gf() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: i, snapGrid: o, snapToGrid: r, nodesDraggable: a, emits: s } = Pe();
  return (l, c = !1) => {
    const u = r.value ? o.value[0] : 5, d = r.value ? o.value[1] : 5, h = c ? 4 : 1, p = l.x * u * h, v = l.y * d * h, y = [];
    for (const g of e.value)
      if (g.draggable || a && typeof g.draggable > "u") {
        const _ = { x: g.computedPosition.x + p, y: g.computedPosition.y + v }, { position: k } = Ys(
          g,
          _,
          s.error,
          t.value,
          g.parentNode ? i(g.parentNode) : void 0
        );
        y.push({
          id: g.id,
          position: k,
          from: g.position,
          distance: { x: l.x, y: l.y },
          dimensions: g.dimensions
        });
      }
    n(y, !0, !1);
  };
}
const jo = 0.1, Y_ = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function Ut() {
  return No("Viewport not initialized yet."), Promise.resolve(!1);
}
const G_ = {
  zoomIn: Ut,
  zoomOut: Ut,
  zoomTo: Ut,
  fitView: Ut,
  setCenter: Ut,
  fitBounds: Ut,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: Ut,
  setTransform: Ut,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function j_(e) {
  function t(i, o) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(o?.interpolate === "linear" ? eo : ui).scaleBy(
        Vr(e.d3Selection, o?.duration, o?.ease, () => {
          r(!0);
        }),
        i
      ) : r(!1);
    });
  }
  function n(i, o, r, a) {
    return new Promise((s) => {
      var l;
      const { x: c, y: u } = If({ x: -i, y: -o }, e.translateExtent), d = Mn.translate(-c, -u).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(a?.interpolate === "linear" ? eo : ui).transform(
        Vr(e.d3Selection, a?.duration, a?.ease, () => {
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? eo : ui).scaleTo(
        Vr(e.d3Selection, r?.duration, r?.ease, () => {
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
      padding: jo,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, a;
      const s = [];
      for (const h of e.nodes)
        h.dimensions.width && h.dimensions.height && (o?.includeHiddenNodes || !h.hidden) && (!((r = o.nodes) != null && r.length) || (a = o.nodes) != null && a.length && o.nodes.includes(h.id)) && s.push(h);
      if (!s.length)
        return Promise.resolve(!1);
      const l = Ws(s), { x: c, y: u, zoom: d } = fu(
        l,
        e.dimensions.width,
        e.dimensions.height,
        o.minZoom ?? e.minZoom,
        o.maxZoom ?? e.maxZoom,
        o.padding ?? jo
      );
      return n(c, u, d, o);
    },
    setCenter: (o, r, a) => {
      const s = typeof a?.zoom < "u" ? a.zoom : e.maxZoom, l = e.dimensions.width / 2 - o * s, c = e.dimensions.height / 2 - r * s;
      return n(l, c, s, a);
    },
    fitBounds: (o, r = { padding: jo }) => {
      const { x: a, y: s, zoom: l } = fu(
        o,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? jo
      );
      return n(a, s, l, r);
    },
    project: (o) => vo(o, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: a } = e.vueFlowRef.getBoundingClientRect(), s = {
          x: o.x - r,
          y: o.y - a
        };
        return vo(s, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (o) => {
      if (e.vueFlowRef) {
        const { x: r, y: a } = e.vueFlowRef.getBoundingClientRect(), s = {
          x: o.x + r,
          y: o.y + a
        };
        return po(s, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : G_);
}
function Vr(e, t = 0, n = Y_, i = () => {
}) {
  const o = typeof t == "number" && t > 0;
  return o || i(), o ? e.transition().duration(t).ease(n).on("end", i) : e;
}
function X_(e, t, n) {
  const i = yd(!0);
  return i.run(() => {
    const o = () => {
      i.run(() => {
        let y, g, _ = !!(n.nodes.value.length || n.edges.value.length);
        y = bn([e.modelValue, () => {
          var k, w;
          return (w = (k = e.modelValue) == null ? void 0 : k.value) == null ? void 0 : w.length;
        }], ([k]) => {
          k && Array.isArray(k) && (g?.pause(), n.setElements(k), !g && !_ && k.length ? _ = !0 : g?.resume());
        }), g = bn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([k, w]) => {
            var b;
            (b = e.modelValue) != null && b.value && Array.isArray(e.modelValue.value) && (y?.pause(), e.modelValue.value = [...k, ...w], Ve(() => {
              y?.resume();
            }));
          },
          { immediate: _ }
        ), ri(() => {
          y?.stop(), g?.stop();
        });
      });
    }, r = () => {
      i.run(() => {
        let y, g, _ = !!n.nodes.value.length;
        y = bn([e.nodes, () => {
          var k, w;
          return (w = (k = e.nodes) == null ? void 0 : k.value) == null ? void 0 : w.length;
        }], ([k]) => {
          k && Array.isArray(k) && (g?.pause(), n.setNodes(k), !g && !_ && k.length ? _ = !0 : g?.resume());
        }), g = bn(
          [n.nodes, () => n.nodes.value.length],
          ([k]) => {
            var w;
            (w = e.nodes) != null && w.value && Array.isArray(e.nodes.value) && (y?.pause(), e.nodes.value = [...k], Ve(() => {
              y?.resume();
            }));
          },
          { immediate: _ }
        ), ri(() => {
          y?.stop(), g?.stop();
        });
      });
    }, a = () => {
      i.run(() => {
        let y, g, _ = !!n.edges.value.length;
        y = bn([e.edges, () => {
          var k, w;
          return (w = (k = e.edges) == null ? void 0 : k.value) == null ? void 0 : w.length;
        }], ([k]) => {
          k && Array.isArray(k) && (g?.pause(), n.setEdges(k), !g && !_ && k.length ? _ = !0 : g?.resume());
        }), g = bn(
          [n.edges, () => n.edges.value.length],
          ([k]) => {
            var w;
            (w = e.edges) != null && w.value && Array.isArray(e.edges.value) && (y?.pause(), e.edges.value = [...k], Ve(() => {
              y?.resume();
            }));
          },
          { immediate: _ }
        ), ri(() => {
          y?.stop(), g?.stop();
        });
      });
    }, s = () => {
      i.run(() => {
        ke(
          () => t.maxZoom,
          () => {
            t.maxZoom && We(t.maxZoom) && n.setMaxZoom(t.maxZoom);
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
            t.minZoom && We(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      i.run(() => {
        ke(
          () => t.translateExtent,
          () => {
            t.translateExtent && We(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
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
            t.nodeExtent && We(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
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
            We(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, h = () => {
      i.run(() => {
        const y = async (g) => {
          let _ = g;
          typeof t.autoConnect == "function" && (_ = await t.autoConnect(g)), _ !== !1 && n.addEdges([_]);
        };
        ke(
          () => t.autoConnect,
          () => {
            We(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), ke(
          n.autoConnect,
          (g, _, k) => {
            g ? n.onConnect(y) : n.hooks.value.connect.off(y), k(() => {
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
      for (const g of Object.keys(t)) {
        const _ = g;
        if (!y.includes(_)) {
          const k = Ne(() => t[_]), w = n[_];
          $s(w) && i.run(() => {
            ke(
              k,
              (b) => {
                We(b) && (w.value = b);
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
function K_() {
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
    error: ve((e) => No(e.message))
  };
}
function Z_(e, t) {
  const n = Ln();
  Fm(() => {
    for (const [o, r] of Object.entries(t.value)) {
      const a = (s) => {
        e(o, s);
      };
      r.setEmitter(a), lo(r.removeEmitter), r.setHasEmitListeners(() => i(o)), lo(r.removeHasEmitListeners);
    }
  });
  function i(o) {
    var r;
    const a = J_(o);
    return !!((r = n?.vnode.props) == null ? void 0 : r[a]);
  }
}
function J_(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (o, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function jf() {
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
    selectionMode: Us.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: to.Free,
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
      type: nn.Bezier,
      style: {}
    },
    connectionMode: en.Loose,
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
    multiSelectionKeyCode: go() ? "Meta" : "Control",
    zoomActivationKeyCode: go() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: K_(),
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
const Q_ = [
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
function ek(e, t, n) {
  const i = j_(e), o = (P) => {
    const M = P ?? [];
    e.hooks.updateNodeInternals.trigger(M);
  }, r = (P) => m_(P, e.nodes, e.edges), a = (P) => v_(P, e.nodes, e.edges), s = (P) => on(P, e.edges), l = ({ id: P, type: M, nodeId: R }) => {
    var Y;
    const ee = P ? `-${M}-${P}` : `-${M}`;
    return Array.from(((Y = e.connectionLookup.get(`${R}${ee}`)) == null ? void 0 : Y.values()) ?? []);
  }, c = (P) => {
    if (P)
      return t.value.get(P);
  }, u = (P) => {
    if (P)
      return n.value.get(P);
  }, d = (P, M, R) => {
    var Y, ee;
    const re = [];
    for (const te of P) {
      const ce = {
        id: te.id,
        type: "position",
        dragging: R,
        from: te.from
      };
      if (M && (ce.position = te.position, te.parentNode)) {
        const be = c(te.parentNode);
        ce.position = {
          x: ce.position.x - (((Y = be?.computedPosition) == null ? void 0 : Y.x) ?? 0),
          y: ce.position.y - (((ee = be?.computedPosition) == null ? void 0 : ee.y) ?? 0)
        };
      }
      re.push(ce);
    }
    re?.length && e.hooks.nodesChange.trigger(re);
  }, h = (P) => {
    if (!e.vueFlowRef)
      return;
    const M = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!M)
      return;
    const R = window.getComputedStyle(M), { m22: Y } = new window.DOMMatrixReadOnly(R.transform), ee = [];
    for (const re of P) {
      const te = re, ce = c(te.id);
      if (ce) {
        const be = ar(te.nodeElement);
        if (!!(be.width && be.height && (ce.dimensions.width !== be.width || ce.dimensions.height !== be.height || te.forceUpdate))) {
          const Ce = te.nodeElement.getBoundingClientRect();
          ce.dimensions = be, ce.handleBounds.source = Eu("source", te.nodeElement, Ce, Y, ce.id), ce.handleBounds.target = Eu("target", te.nodeElement, Ce, Y, ce.id), ee.push({
            id: ce.id,
            type: "dimensions",
            dimensions: be
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && i.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), ee.length && e.hooks.nodesChange.trigger(ee);
  }, p = (P, M) => {
    const R = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Set();
    for (const te of P)
      un(te) ? R.add(te.id) : tn(te) && Y.add(te.id);
    const ee = Gt(t.value, R, !0), re = Gt(n.value, Y);
    if (e.multiSelectionActive) {
      for (const te of R)
        ee.push(Wt(te, M));
      for (const te of Y)
        re.push(Wt(te, M));
    }
    ee.length && e.hooks.nodesChange.trigger(ee), re.length && e.hooks.edgesChange.trigger(re);
  }, v = (P) => {
    if (e.multiSelectionActive) {
      const M = P.map((R) => Wt(R.id, !0));
      e.hooks.nodesChange.trigger(M);
      return;
    }
    e.hooks.nodesChange.trigger(Gt(t.value, new Set(P.map((M) => M.id)), !0)), e.hooks.edgesChange.trigger(Gt(n.value));
  }, y = (P) => {
    if (e.multiSelectionActive) {
      const M = P.map((R) => Wt(R.id, !0));
      e.hooks.edgesChange.trigger(M);
      return;
    }
    e.hooks.edgesChange.trigger(Gt(n.value, new Set(P.map((M) => M.id)))), e.hooks.nodesChange.trigger(Gt(t.value, /* @__PURE__ */ new Set(), !0));
  }, g = (P) => {
    p(P, !0);
  }, _ = (P) => {
    const R = (P || e.nodes).map((Y) => (Y.selected = !1, Wt(Y.id, !1)));
    e.hooks.nodesChange.trigger(R);
  }, k = (P) => {
    const R = (P || e.edges).map((Y) => (Y.selected = !1, Wt(Y.id, !1)));
    e.hooks.edgesChange.trigger(R);
  }, w = (P) => {
    if (!P || !P.length)
      return p([], !1);
    const M = P.reduce(
      (R, Y) => {
        const ee = Wt(Y.id, !1);
        return un(Y) ? R.nodes.push(ee) : R.edges.push(ee), R;
      },
      { nodes: [], edges: [] }
    );
    M.nodes.length && e.hooks.nodesChange.trigger(M.nodes), M.edges.length && e.hooks.edgesChange.trigger(M.edges);
  }, b = (P) => {
    var M;
    (M = e.d3Zoom) == null || M.scaleExtent([P, e.maxZoom]), e.minZoom = P;
  }, S = (P) => {
    var M;
    (M = e.d3Zoom) == null || M.scaleExtent([e.minZoom, P]), e.maxZoom = P;
  }, I = (P) => {
    var M;
    (M = e.d3Zoom) == null || M.translateExtent(P), e.translateExtent = P;
  }, B = (P) => {
    e.nodeExtent = P, o();
  }, A = (P) => {
    var M;
    (M = e.d3Zoom) == null || M.clickDistance(P);
  }, T = (P) => {
    e.nodesDraggable = P, e.nodesConnectable = P, e.elementsSelectable = P;
  }, D = (P) => {
    const M = P instanceof Function ? P(e.nodes) : P;
    !e.initialized && !M.length || (e.nodes = xu(M, c, e.hooks.error.trigger));
  }, L = (P) => {
    const M = P instanceof Function ? P(e.edges) : P;
    if (!e.initialized && !M.length)
      return;
    const R = Lr(
      M,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Pr(e.connectionLookup, n.value, R), e.edges = R;
  }, C = (P) => {
    const M = P instanceof Function ? P([...e.nodes, ...e.edges]) : P;
    !e.initialized && !M.length || (D(M.filter(un)), L(M.filter(tn)));
  }, V = (P) => {
    let M = P instanceof Function ? P(e.nodes) : P;
    M = Array.isArray(M) ? M : [M];
    const R = xu(M, c, e.hooks.error.trigger), Y = [];
    for (const ee of R)
      Y.push(vu(ee));
    Y.length && e.hooks.nodesChange.trigger(Y);
  }, m = (P) => {
    let M = P instanceof Function ? P(e.edges) : P;
    M = Array.isArray(M) ? M : [M];
    const R = Lr(
      M,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), Y = [];
    for (const ee of R)
      Y.push(vu(ee));
    Y.length && e.hooks.edgesChange.trigger(Y);
  }, N = (P, M = !0, R = !1) => {
    const Y = P instanceof Function ? P(e.nodes) : P, ee = Array.isArray(Y) ? Y : [Y], re = [], te = [];
    function ce(Ee) {
      const Ce = s(Ee);
      for (const Me of Ce)
        (!We(Me.deletable) || Me.deletable) && te.push(gu(Me.id, Me.source, Me.target, Me.sourceHandle, Me.targetHandle));
    }
    function be(Ee) {
      const Ce = [];
      for (const Me of e.nodes)
        Me.parentNode === Ee && Ce.push(Me);
      if (Ce.length) {
        for (const Me of Ce)
          re.push(mu(Me.id));
        M && ce(Ce);
        for (const Me of Ce)
          be(Me.id);
      }
    }
    for (const Ee of ee) {
      const Ce = typeof Ee == "string" ? c(Ee) : Ee;
      Ce && (We(Ce.deletable) && !Ce.deletable || (re.push(mu(Ce.id)), M && ce([Ce]), R && be(Ce.id)));
    }
    te.length && e.hooks.edgesChange.trigger(te), re.length && e.hooks.nodesChange.trigger(re);
  }, x = (P) => {
    const M = P instanceof Function ? P(e.edges) : P, R = Array.isArray(M) ? M : [M], Y = [];
    for (const ee of R) {
      const re = typeof ee == "string" ? u(ee) : ee;
      re && (We(re.deletable) && !re.deletable || Y.push(
        gu(
          typeof ee == "string" ? ee : ee.id,
          re.source,
          re.target,
          re.sourceHandle,
          re.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(Y);
  }, F = (P, M, R = !0) => {
    const Y = u(P.id);
    if (!Y)
      return !1;
    const ee = e.edges.indexOf(Y), re = V_(P, M, Y, R, e.hooks.error.trigger);
    if (re) {
      const [te] = Lr(
        [re],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((ce, be) => be === ee ? te : ce), Pr(e.connectionLookup, n.value, [te]), te;
    }
    return !1;
  }, H = (P, M, R = { replace: !1 }) => {
    const Y = u(P);
    if (!Y)
      return;
    const ee = typeof M == "function" ? M(Y) : M;
    Y.data = R.replace ? ee : { ...Y.data, ...ee };
  }, q = (P) => pu(P, e.nodes), U = (P) => {
    const M = pu(P, e.edges);
    return Pr(e.connectionLookup, n.value, M), M;
  }, ne = (P, M, R = { replace: !1 }) => {
    const Y = c(P);
    if (!Y)
      return;
    const ee = typeof M == "function" ? M(Y) : M;
    R.replace ? e.nodes.splice(e.nodes.indexOf(Y), 1, ee) : Object.assign(Y, ee);
  }, ue = (P, M, R = { replace: !1 }) => {
    const Y = c(P);
    if (!Y)
      return;
    const ee = typeof M == "function" ? M(Y) : M;
    Y.data = R.replace ? ee : { ...Y.data, ...ee };
  }, G = (P, M, R = !1) => {
    R ? e.connectionClickStartHandle = P : e.connectionStartHandle = P, e.connectionEndHandle = null, e.connectionStatus = null, M && (e.connectionPosition = M);
  }, Q = (P, M = null, R = null) => {
    e.connectionStartHandle && (e.connectionPosition = P, e.connectionEndHandle = M, e.connectionStatus = R);
  }, K = (P, M) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, M ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, X = (P) => {
    const M = h_(P), R = M ? null : Xn(P) ? P : c(P.id);
    return !M && !R ? [null, null, M] : [M ? P : Ri(R), R, M];
  }, oe = (P, M = !0, R = e.nodes) => {
    const [Y, ee, re] = X(P);
    if (!Y)
      return [];
    const te = [];
    for (const ce of R || e.nodes) {
      if (!re && (ce.id === ee.id || !ce.computedPosition))
        continue;
      const be = Ri(ce), Ee = Di(be, Y);
      (M && Ee > 0 || Ee >= be.width * be.height || Ee >= Number(Y.width) * Number(Y.height)) && te.push(ce);
    }
    return te;
  }, le = (P, M, R = !0) => {
    const [Y] = X(P);
    if (!Y)
      return !1;
    const ee = Di(Y, M);
    return R && ee > 0 || ee >= Number(Y.width) * Number(Y.height);
  }, fe = (P) => {
    const { viewport: M, dimensions: R, d3Zoom: Y, d3Selection: ee, translateExtent: re } = e;
    if (!Y || !ee || !P.x && !P.y)
      return !1;
    const te = Mn.translate(M.x + P.x, M.y + P.y).scale(M.zoom), ce = [
      [0, 0],
      [R.width, R.height]
    ], be = Y.constrain()(te, ce, re), Ee = e.viewport.x !== be.x || e.viewport.y !== be.y || e.viewport.zoom !== be.k;
    return Y.transform(ee, be), Ee;
  }, _e = (P) => {
    const M = P instanceof Function ? P(e) : P, R = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    We(M.defaultEdgeOptions) && (e.defaultEdgeOptions = M.defaultEdgeOptions);
    const Y = M.modelValue || M.nodes || M.edges ? [] : void 0;
    Y && (M.modelValue && Y.push(...M.modelValue), M.nodes && Y.push(...M.nodes), M.edges && Y.push(...M.edges), C(Y));
    const ee = () => {
      We(M.maxZoom) && S(M.maxZoom), We(M.minZoom) && b(M.minZoom), We(M.translateExtent) && I(M.translateExtent);
    };
    for (const re of Object.keys(M)) {
      const te = re, ce = M[te];
      ![...Q_, ...R].includes(te) && We(ce) && (e[te] = ce);
    }
    qa(() => e.d3Zoom).not.toBeNull().then(ee), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: h,
    setElements: C,
    setNodes: D,
    setEdges: L,
    addNodes: V,
    addEdges: m,
    removeNodes: N,
    removeEdges: x,
    findNode: c,
    findEdge: u,
    updateEdge: F,
    updateEdgeData: H,
    updateNode: ne,
    updateNodeData: ue,
    applyEdgeChanges: U,
    applyNodeChanges: q,
    addSelectedElements: g,
    addSelectedNodes: v,
    addSelectedEdges: y,
    setMinZoom: b,
    setMaxZoom: S,
    setTranslateExtent: I,
    setNodeExtent: B,
    setPaneClickDistance: A,
    removeSelectedElements: w,
    removeSelectedNodes: _,
    removeSelectedEdges: k,
    startConnection: G,
    updateConnection: Q,
    endConnection: K,
    setInteractive: T,
    setState: _e,
    getIntersectingNodes: oe,
    getIncomers: r,
    getOutgoers: a,
    getConnectedEdges: s,
    getHandleConnections: l,
    isNodeIntersecting: le,
    panBy: fe,
    fitView: (P) => i.value.fitView(P),
    zoomIn: (P) => i.value.zoomIn(P),
    zoomOut: (P) => i.value.zoomOut(P),
    zoomTo: (P, M) => i.value.zoomTo(P, M),
    setViewport: (P, M) => i.value.setViewport(P, M),
    setTransform: (P, M) => i.value.setTransform(P, M),
    getViewport: () => i.value.getViewport(),
    getTransform: () => i.value.getTransform(),
    setCenter: (P, M, R) => i.value.setCenter(P, M, R),
    fitBounds: (P, M) => i.value.fitBounds(P, M),
    project: (P) => i.value.project(P),
    screenToFlowCoordinate: (P) => i.value.screenToFlowCoordinate(P),
    flowToScreenCoordinate: (P) => i.value.flowToScreenCoordinate(P),
    toObject: () => {
      const P = [], M = [];
      for (const R of e.nodes) {
        const {
          computedPosition: Y,
          handleBounds: ee,
          selected: re,
          dimensions: te,
          isParent: ce,
          resizing: be,
          dragging: Ee,
          events: Ce,
          ...Me
        } = R;
        P.push(Me);
      }
      for (const R of e.edges) {
        const { selected: Y, sourceNode: ee, targetNode: re, events: te, ...ce } = R;
        M.push(ce);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: P,
          edges: M,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (P) => new Promise((M) => {
      const { nodes: R, edges: Y, position: ee, zoom: re, viewport: te } = P;
      R && D(R), Y && L(Y);
      const [ce, be] = te?.x && te?.y ? [te.x, te.y] : ee ?? [null, null];
      if (ce && be) {
        const Ee = te?.zoom || re || e.viewport.zoom;
        return qa(() => i.value.viewportInitialized).toBe(!0).then(() => {
          i.value.setViewport({
            x: ce,
            y: be,
            zoom: Ee
          }).then(() => {
            M(!0);
          });
        });
      } else
        M(!0);
    }),
    updateNodeInternals: o,
    viewportHelper: i,
    $reset: () => {
      const P = jf();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const M = Mn.translate(P.defaultViewport.x ?? 0, P.defaultViewport.y ?? 0).scale(Bt(P.defaultViewport.zoom ?? 1, P.minZoom, P.maxZoom)), R = e.viewportRef.getBoundingClientRect(), Y = [
          [0, 0],
          [R.width, R.height]
        ], ee = e.d3Zoom.constrain()(M, Y, P.translateExtent);
        e.d3Zoom.transform(e.d3Selection, ee);
      }
      _e(P);
    },
    $destroy: () => {
    }
  };
}
const tk = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], nk = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, xt = /* @__PURE__ */ we({
  ...nk,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => ye.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = Vm(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), i = Ne(() => n.type ?? "source"), o = Ne(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: a,
      connectionClickStartHandle: s,
      connectionEndHandle: l,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: h
    } = Pe(), { id: p, node: v, nodeEl: y, connectedEdges: g } = Yf(), _ = j(), k = Ne(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), w = Ne(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), b = Ne(
      () => {
        var L, C, V, m, N, x;
        return ((L = a.value) == null ? void 0 : L.nodeId) === p && ((C = a.value) == null ? void 0 : C.id) === e.id && ((V = a.value) == null ? void 0 : V.type) === i.value || ((m = l.value) == null ? void 0 : m.nodeId) === p && ((N = l.value) == null ? void 0 : N.id) === e.id && ((x = l.value) == null ? void 0 : x.type) === i.value;
      }
    ), S = Ne(
      () => {
        var L, C, V;
        return ((L = s.value) == null ? void 0 : L.nodeId) === p && ((C = s.value) == null ? void 0 : C.id) === e.id && ((V = s.value) == null ? void 0 : V.type) === i.value;
      }
    ), { handlePointerDown: I, handleClick: B } = Wf({
      nodeId: p,
      handleId: e.id,
      isValidConnection: o,
      type: i
    }), A = W(() => typeof e.connectable == "string" && e.connectable === "single" ? !g.value.some((L) => {
      const C = L[`${i.value}Handle`];
      return L[i.value] !== p ? !1 : C ? C === e.id : !0;
    }) : typeof e.connectable == "number" ? g.value.filter((L) => {
      const C = L[`${i.value}Handle`];
      return L[i.value] !== p ? !1 : C ? C === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(v, g.value) : We(e.connectable) ? e.connectable : u.value);
    Ue(() => {
      var L;
      if (!v.dimensions.width || !v.dimensions.height)
        return;
      const C = (L = v.handleBounds[i.value]) == null ? void 0 : L.find((q) => q.id === e.id);
      if (!c.value || C)
        return;
      const V = c.value.querySelector(".vue-flow__transformationpane");
      if (!y.value || !_.value || !V || !e.id)
        return;
      const m = y.value.getBoundingClientRect(), N = _.value.getBoundingClientRect(), x = window.getComputedStyle(V), { m22: F } = new window.DOMMatrixReadOnly(x.transform), H = {
        id: e.id,
        position: e.position,
        x: (N.left - m.left) / F,
        y: (N.top - m.top) / F,
        type: i.value,
        nodeId: p,
        ...ar(_.value)
      };
      v.handleBounds[i.value] = [...v.handleBounds[i.value] ?? [], H];
    });
    function T(L) {
      const C = Gs(L);
      A.value && k.value && (C && L.button === 0 || !C) && I(L);
    }
    function D(L) {
      !p || !s.value && !k.value || A.value && B(L);
    }
    return t({
      handleClick: B,
      handlePointerDown: I,
      onClick: D,
      onPointerDown: T
    }), (L, C) => ($(), O("div", {
      ref_key: "handle",
      ref: _,
      "data-id": `${f(r)}-${f(p)}-${e.id}-${i.value}`,
      "data-handleid": e.id,
      "data-nodeid": f(p),
      "data-handlepos": L.position,
      class: Ie(["vue-flow__handle", [
        `vue-flow__handle-${L.position}`,
        `vue-flow__handle-${e.id}`,
        f(d),
        f(h),
        i.value,
        {
          connectable: A.value,
          connecting: S.value,
          connectablestart: k.value,
          connectableend: w.value,
          connectionindicator: A.value && (k.value && !b.value || w.value && b.value)
        }
      ]]),
      onMousedown: T,
      onTouchstartPassive: T,
      onClick: D
    }, [
      ze(L.$slots, "default", { id: L.id })
    ], 42, tk));
  }
}), ur = function({
  sourcePosition: e = ye.Bottom,
  targetPosition: t = ye.Top,
  label: n,
  connectable: i = !0,
  isValidTargetPos: o,
  isValidSourcePos: r,
  data: a
}) {
  const s = a.label ?? n;
  return [
    Le(xt, { type: "target", position: t, connectable: i, isValidConnection: o }),
    typeof s != "string" && s ? Le(s) : Le(de, [s]),
    Le(xt, { type: "source", position: e, connectable: i, isValidConnection: r })
  ];
};
ur.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
ur.inheritAttrs = !1;
ur.compatConfig = { MODE: 3 };
const ok = ur, cr = function({
  targetPosition: e = ye.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    Le(xt, { type: "target", position: e, connectable: n, isValidConnection: i }),
    typeof r != "string" && r ? Le(r) : Le(de, [r])
  ];
};
cr.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
cr.inheritAttrs = !1;
cr.compatConfig = { MODE: 3 };
const ik = cr, dr = function({
  sourcePosition: e = ye.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: i,
  data: o
}) {
  const r = o.label ?? t;
  return [
    typeof r != "string" && r ? Le(r) : Le(de, [r]),
    Le(xt, { type: "source", position: e, connectable: n, isValidConnection: i })
  ];
};
dr.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
dr.inheritAttrs = !1;
dr.compatConfig = { MODE: 3 };
const rk = dr, ak = ["transform"], sk = ["width", "height", "x", "y", "rx", "ry"], lk = ["y"], uk = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, ck = /* @__PURE__ */ we({
  ...uk,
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
    Ue(o), ke([() => e.x, () => e.y, n, () => e.label], o);
    function o() {
      if (!n.value)
        return;
      const r = n.value.getBBox();
      (r.width !== t.value.width || r.height !== t.value.height) && (t.value = r);
    }
    return (r, a) => ($(), O("g", {
      transform: i.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      r.labelShowBg ? ($(), O("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * r.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * r.labelBgPadding[1]}px`,
        x: -r.labelBgPadding[0],
        y: -r.labelBgPadding[1],
        style: qe(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, sk)) : J("", !0),
      E("text", oo(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        ze(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? ($(), se(Xt(r.label), { key: 0 })) : ($(), O(de, { key: 1 }, [
            he(Z(r.label), 1)
          ], 64))
        ])
      ], 16, lk)
    ], 8, ak));
  }
}), dk = ["id", "d", "marker-end", "marker-start"], fk = ["d", "stroke-width"], hk = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Io = /* @__PURE__ */ we({
  ...hk,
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
    const n = j(null), i = j(null), o = j(null), r = Es();
    return t({
      pathEl: n,
      interactionEl: i,
      labelEl: o
    }), (a, s) => ($(), O(de, null, [
      E("path", oo(f(r), {
        id: a.id,
        ref_key: "pathEl",
        ref: n,
        d: a.path,
        class: "vue-flow__edge-path",
        "marker-end": a.markerEnd,
        "marker-start": a.markerStart
      }), null, 16, dk),
      a.interactionWidth ? ($(), O("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: i,
        fill: "none",
        d: a.path,
        "stroke-width": a.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, fk)) : J("", !0),
      a.label && a.labelX && a.labelY ? ($(), se(ck, {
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
function Xf({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: i
}) {
  const o = Math.abs(n - e) / 2, r = n < e ? n + o : n - o, a = Math.abs(i - t) / 2, s = i < t ? i + a : i - a;
  return [r, s, o, a];
}
function Kf({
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
function Xo(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Nu({ pos: e, x1: t, y1: n, x2: i, y2: o, c: r }) {
  let a, s;
  switch (e) {
    case ye.Left:
      a = t - Xo(t - i, r), s = n;
      break;
    case ye.Right:
      a = t + Xo(i - t, r), s = n;
      break;
    case ye.Top:
      a = t, s = n - Xo(n - o, r);
      break;
    case ye.Bottom:
      a = t, s = n + Xo(o - n, r);
      break;
  }
  return [a, s];
}
function Xs(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = ye.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: a = ye.Top,
    curvature: s = 0.25
  } = e, [l, c] = Nu({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r,
    c: s
  }), [u, d] = Nu({
    pos: a,
    x1: o,
    y1: r,
    x2: t,
    y2: n,
    c: s
  }), [h, p, v, y] = Kf({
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
    y
  ];
}
function Iu({ pos: e, x1: t, y1: n, x2: i, y2: o }) {
  let r, a;
  switch (e) {
    case ye.Left:
    case ye.Right:
      r = 0.5 * (t + i), a = n;
      break;
    case ye.Top:
    case ye.Bottom:
      r = t, a = 0.5 * (n + o);
      break;
  }
  return [r, a];
}
function Zf(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = ye.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: a = ye.Top
  } = e, [s, l] = Iu({
    pos: i,
    x1: t,
    y1: n,
    x2: o,
    y2: r
  }), [c, u] = Iu({
    pos: a,
    x1: o,
    y1: r,
    x2: t,
    y2: n
  }), [d, h, p, v] = Kf({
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
const Au = {
  [ye.Left]: { x: -1, y: 0 },
  [ye.Right]: { x: 1, y: 0 },
  [ye.Top]: { x: 0, y: -1 },
  [ye.Bottom]: { x: 0, y: 1 }
};
function pk({
  source: e,
  sourcePosition: t = ye.Bottom,
  target: n
}) {
  return t === ye.Left || t === ye.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Tu(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function vk({
  source: e,
  sourcePosition: t = ye.Bottom,
  target: n,
  targetPosition: i = ye.Top,
  center: o,
  offset: r
}) {
  const a = Au[t], s = Au[i], l = { x: e.x + a.x * r, y: e.y + a.y * r }, c = { x: n.x + s.x * r, y: n.y + s.y * r }, u = pk({
    source: l,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", h = u[d];
  let p, v, y;
  const g = { x: 0, y: 0 }, _ = { x: 0, y: 0 }, [k, w, b, S] = Xf({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (a[d] * s[d] === -1) {
    v = o.x ?? k, y = o.y ?? w;
    const B = [
      { x: v, y: l.y },
      { x: v, y: c.y }
    ], A = [
      { x: l.x, y },
      { x: c.x, y }
    ];
    a[d] === h ? p = d === "x" ? B : A : p = d === "x" ? A : B;
  } else {
    const B = [{ x: l.x, y: c.y }], A = [{ x: c.x, y: l.y }];
    if (d === "x" ? p = a.x === h ? A : B : p = a.y === h ? B : A, t === i) {
      const V = Math.abs(e[d] - n[d]);
      if (V <= r) {
        const m = Math.min(r - 1, r - V);
        a[d] === h ? g[d] = (l[d] > e[d] ? -1 : 1) * m : _[d] = (c[d] > n[d] ? -1 : 1) * m;
      }
    }
    if (t !== i) {
      const V = d === "x" ? "y" : "x", m = a[d] === s[V], N = l[V] > c[V], x = l[V] < c[V];
      (a[d] === 1 && (!m && N || m && x) || a[d] !== 1 && (!m && x || m && N)) && (p = d === "x" ? B : A);
    }
    const T = { x: l.x + g.x, y: l.y + g.y }, D = { x: c.x + _.x, y: c.y + _.y }, L = Math.max(Math.abs(T.x - p[0].x), Math.abs(D.x - p[0].x)), C = Math.max(Math.abs(T.y - p[0].y), Math.abs(D.y - p[0].y));
    L >= C ? (v = (T.x + D.x) / 2, y = p[0].y) : (v = p[0].x, y = (T.y + D.y) / 2);
  }
  return [[
    e,
    { x: l.x + g.x, y: l.y + g.y },
    ...p,
    { x: c.x + _.x, y: c.y + _.y },
    n
  ], v, y, b, S];
}
function mk(e, t, n, i) {
  const o = Math.min(Tu(e, t) / 2, Tu(t, n) / 2, i), { x: r, y: a } = t;
  if (e.x === r && r === n.x || e.y === a && a === n.y)
    return `L${r} ${a}`;
  if (e.y === a) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${r + o * c},${a}Q ${r},${a} ${r},${a + o * u}`;
  }
  const s = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${r},${a + o * l}Q ${r},${a} ${r + o * s},${a}`;
}
function ns(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: i = ye.Bottom,
    targetX: o,
    targetY: r,
    targetPosition: a = ye.Top,
    borderRadius: s = 5,
    centerX: l,
    centerY: c,
    offset: u = 20
  } = e, [d, h, p, v, y] = vk({
    source: { x: t, y: n },
    sourcePosition: i,
    target: { x: o, y: r },
    targetPosition: a,
    center: { x: l, y: c },
    offset: u
  });
  return [d.reduce((_, k, w) => {
    let b;
    return w > 0 && w < d.length - 1 ? b = mk(d[w - 1], k, d[w + 1], s) : b = `${w === 0 ? "M" : "L"}${k.x} ${k.y}`, _ += b, _;
  }, ""), h, p, v, y];
}
function gk(e) {
  const { sourceX: t, sourceY: n, targetX: i, targetY: o } = e, [r, a, s, l] = Xf({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: o
  });
  return [`M ${t},${n}L ${i},${o}`, r, a, s, l];
}
const yk = we({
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
      const [n, i, o] = gk(e);
      return Le(Io, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), wk = yk, bk = we({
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
      const [n, i, o] = ns({
        ...e,
        sourcePosition: e.sourcePosition ?? ye.Bottom,
        targetPosition: e.targetPosition ?? ye.Top
      });
      return Le(Io, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Jf = bk, _k = we({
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
    return () => Le(Jf, { ...e, ...t, borderRadius: 0 });
  }
}), kk = _k, Ek = we({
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
      const [n, i, o] = Xs({
        ...e,
        sourcePosition: e.sourcePosition ?? ye.Bottom,
        targetPosition: e.targetPosition ?? ye.Top
      });
      return Le(Io, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), xk = Ek, $k = we({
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
      const [n, i, o] = Zf({
        ...e,
        sourcePosition: e.sourcePosition ?? ye.Bottom,
        targetPosition: e.targetPosition ?? ye.Top
      });
      return Le(Io, {
        path: n,
        labelX: i,
        labelY: o,
        ...t,
        ...e
      });
    };
  }
}), Sk = $k, Ck = {
  input: rk,
  default: ok,
  output: ik
}, Nk = {
  default: xk,
  straight: wk,
  step: kk,
  smoothstep: Jf,
  simplebezier: Sk
};
function Ik(e, t, n) {
  const i = W(() => (y) => t.value.get(y)), o = W(() => (y) => n.value.get(y)), r = W(() => {
    const y = {
      ...Nk,
      ...e.edgeTypes
    }, g = Object.keys(y);
    for (const _ of e.edges)
      _.type && !g.includes(_.type) && (y[_.type] = _.type);
    return y;
  }), a = W(() => {
    const y = {
      ...Ck,
      ...e.nodeTypes
    }, g = Object.keys(y);
    for (const _ of e.nodes)
      _.type && !g.includes(_.type) && (y[_.type] = _.type);
    return y;
  }), s = W(() => e.onlyRenderVisibleElements ? Df(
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
      const y = [];
      for (const g of e.edges) {
        const _ = t.value.get(g.source), k = t.value.get(g.target);
        S_({
          sourcePos: _.computedPosition || { x: 0, y: 0 },
          targetPos: k.computedPosition || { x: 0, y: 0 },
          sourceWidth: _.dimensions.width,
          sourceHeight: _.dimensions.height,
          targetWidth: k.dimensions.width,
          targetHeight: k.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && y.push(g);
      }
      return y;
    }
    return e.edges;
  }), c = W(() => [...s.value, ...l.value]), u = W(() => {
    const y = [];
    for (const g of e.nodes)
      g.selected && y.push(g);
    return y;
  }), d = W(() => {
    const y = [];
    for (const g of e.edges)
      g.selected && y.push(g);
    return y;
  }), h = W(() => [
    ...u.value,
    ...d.value
  ]), p = W(() => {
    const y = [];
    for (const g of e.nodes)
      g.dimensions.width && g.dimensions.height && g.handleBounds !== void 0 && y.push(g);
    return y;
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
class rn {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = Ln()) == null ? void 0 : t.appContext.app, i = n?.config.globalProperties.$vueFlowStorage ?? rn.instance;
    return rn.instance = i ?? new rn(), n && (n.config.globalProperties.$vueFlowStorage = rn.instance), rn.instance;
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
    const i = jf(), o = xs(i), r = {};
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
    }), c = Ik(o, s, l), u = ek(o, s, l);
    u.setState({ ...o, ...n });
    const d = {
      ...r,
      ...c,
      ...u,
      ...kw(o),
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
function Pe(e) {
  const t = rn.getInstance(), n = gd(), i = typeof e == "object", o = i ? e : { id: e }, r = o.id, a = r ?? n?.vueFlowId;
  let s;
  if (n) {
    const l = Ht(Cu, null);
    typeof l < "u" && l !== null && (!a || l.id === a) && (s = l);
  }
  if (s || a && (s = t.get(a)), !s || a && s.id !== a) {
    const l = r ?? t.getId(), c = t.create(l, o);
    s = c, (n ?? yd(!0)).run(() => {
      ke(
        c.applyDefault,
        (d, h, p) => {
          const v = (g) => {
            c.applyNodeChanges(g);
          }, y = (g) => {
            c.applyEdgeChanges(g);
          };
          d ? (c.onNodesChange(v), c.onEdgesChange(y)) : (c.hooks.value.nodesChange.off(v), c.hooks.value.edgesChange.off(y)), p(() => {
            c.hooks.value.nodesChange.off(v), c.hooks.value.edgesChange.off(y);
          });
        },
        { immediate: !0 }
      ), lo(() => {
        if (s) {
          const d = t.get(s.id);
          d ? d.$destroy() : No(`No store instance found for id ${s.id} in storage.`);
        }
      });
    });
  } else
    i && s.setState(o);
  if (n && (Zt(Cu, s), n.vueFlowId = s.id), i) {
    const l = Ln();
    l?.type.name !== "VueFlow" && s.emits.error(new je(Ye.USEVUEFLOW_OPTIONS));
  }
  return s;
}
function Ak(e) {
  const { emits: t, dimensions: n } = Pe();
  let i;
  Ue(() => {
    const o = () => {
      var r, a;
      if (!e.value || !(((a = (r = e.value).checkVisibility) == null ? void 0 : a.call(r)) ?? !0))
        return;
      const s = ar(e.value);
      (s.width === 0 || s.height === 0) && t.error(new je(Ye.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: s.width || 500, height: s.height || 500 };
    };
    o(), window.addEventListener("resize", o), e.value && (i = new ResizeObserver(() => o()), i.observe(e.value)), Qe(() => {
      window.removeEventListener("resize", o), i && e.value && i.unobserve(e.value);
    });
  });
}
const Tk = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, Mk = /* @__PURE__ */ we({
  ...Tk,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => ($(), O("div", {
      class: "vue-flow__selection vue-flow__container",
      style: qe({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), Ok = ["tabIndex"], Rk = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, Dk = /* @__PURE__ */ we({
  ...Rk,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: i, noPanClassName: o, disableKeyboardA11y: r, userSelectionActive: a } = Pe(), s = Gf(), l = j(null), c = qf({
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
    Ue(() => {
      var v;
      r.value || (v = l.value) == null || v.focus({ preventScroll: !0 });
    });
    const u = W(() => Ws(i.value)), d = W(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function h(v) {
      t.selectionContextMenu({ event: v, nodes: i.value });
    }
    function p(v) {
      r.value || Sn[v.key] && (v.preventDefault(), s(
        {
          x: Sn[v.key].x,
          y: Sn[v.key].y
        },
        v.shiftKey
      ));
    }
    return (v, y) => !f(a) && u.value.width && u.value.height ? ($(), O("div", {
      key: 0,
      class: Ie(["vue-flow__nodesselection vue-flow__container", f(o)]),
      style: qe({ transform: `translate(${f(n).x}px,${f(n).y}px) scale(${f(n).zoom})` })
    }, [
      E("div", {
        ref_key: "el",
        ref: l,
        class: Ie([{ dragging: f(c) }, "vue-flow__nodesselection-rect"]),
        style: qe(d.value),
        tabIndex: f(r) ? void 0 : -1,
        onContextmenu: h,
        onKeydown: p
      }, null, 46, Ok)
    ], 6)) : J("", !0);
  }
});
function Pk(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const Lk = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, Vk = /* @__PURE__ */ we({
  ...Lk,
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
      deleteKeyCode: y,
      multiSelectionKeyCode: g,
      multiSelectionActive: _,
      edgeLookup: k,
      nodeLookup: w,
      connectionLookup: b,
      defaultEdgeOptions: S,
      connectionStartHandle: I,
      panOnDrag: B
    } = Pe(), A = nt(null), T = nt(/* @__PURE__ */ new Set()), D = nt(/* @__PURE__ */ new Set()), L = nt(null), C = Ne(() => l.value && (e.isSelecting || r.value)), V = Ne(() => I.value !== null);
    let m = !1, N = !1;
    const x = no(y, { actInsideInputWithModifier: !1 }), F = no(g);
    ke(x, (K) => {
      K && (h(d.value), p(u.value), c.value = !1);
    }), ke(F, (K) => {
      _.value = K;
    });
    function H(K, X) {
      return (oe) => {
        oe.target === X && K?.(oe);
      };
    }
    function q(K) {
      if (m || V.value) {
        m = !1;
        return;
      }
      o.paneClick(K), a(), c.value = !1;
    }
    function U(K) {
      var X;
      if (Array.isArray(B.value) && ((X = B.value) != null && X.includes(2))) {
        K.preventDefault();
        return;
      }
      o.paneContextMenu(K);
    }
    function ne(K) {
      o.paneScroll(K);
    }
    function ue(K) {
      var X, oe, le;
      if (L.value = ((X = t.value) == null ? void 0 : X.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || K.button !== 0 || K.target !== A.value || !L.value)
        return;
      (le = (oe = K.target) == null ? void 0 : oe.setPointerCapture) == null || le.call(oe, K.pointerId);
      const { x: fe, y: _e } = Pk(K, L.value);
      N = !0, m = !1, a(), s.value = {
        width: 0,
        height: 0,
        startX: fe,
        startY: _e,
        x: fe,
        y: _e
      }, o.selectionStart(K);
    }
    function G(K) {
      var X;
      if (!L.value || !s.value)
        return;
      m = !0;
      const { x: oe, y: le } = $t(K, L.value), { startX: fe = 0, startY: _e = 0 } = s.value, Se = {
        startX: fe,
        startY: _e,
        x: oe < fe ? oe : fe,
        y: le < _e ? le : _e,
        width: Math.abs(oe - fe),
        height: Math.abs(le - _e)
      }, me = T.value, ge = D.value;
      T.value = new Set(
        Df(n.value, Se, i.value, v.value === Us.Partial, !0).map(
          (M) => M.id
        )
      ), D.value = /* @__PURE__ */ new Set();
      const P = ((X = S.value) == null ? void 0 : X.selectable) ?? !0;
      for (const M of T.value) {
        const R = b.value.get(M);
        if (R)
          for (const { edgeId: Y } of R.values()) {
            const ee = k.value.get(Y);
            ee && (ee.selectable ?? P) && D.value.add(Y);
          }
      }
      if (!Su(me, T.value)) {
        const M = Gt(w.value, T.value, !0);
        o.nodesChange(M);
      }
      if (!Su(ge, D.value)) {
        const M = Gt(k.value, D.value);
        o.edgesChange(M);
      }
      s.value = Se, r.value = !0, c.value = !1;
    }
    function Q(K) {
      var X;
      K.button !== 0 || !N || ((X = K.target) == null || X.releasePointerCapture(K.pointerId), !r.value && s.value && K.target === A.value && q(K), r.value = !1, s.value = null, c.value = T.value.size > 0, o.selectionEnd(K), e.selectionKeyPressed && (m = !1), N = !1);
    }
    return (K, X) => ($(), O("div", {
      ref_key: "container",
      ref: A,
      class: Ie(["vue-flow__pane vue-flow__container", { selection: K.isSelecting }]),
      onClick: X[0] || (X[0] = (oe) => C.value ? void 0 : H(q, A.value)(oe)),
      onContextmenu: X[1] || (X[1] = (oe) => H(U, A.value)(oe)),
      onWheelPassive: X[2] || (X[2] = (oe) => H(ne, A.value)(oe)),
      onPointerenter: X[3] || (X[3] = (oe) => C.value ? void 0 : f(o).paneMouseEnter(oe)),
      onPointerdown: X[4] || (X[4] = (oe) => C.value ? ue(oe) : f(o).paneMouseMove(oe)),
      onPointermove: X[5] || (X[5] = (oe) => C.value ? G(oe) : f(o).paneMouseMove(oe)),
      onPointerup: X[6] || (X[6] = (oe) => C.value ? Q(oe) : void 0),
      onPointerleave: X[7] || (X[7] = (oe) => f(o).paneMouseLeave(oe))
    }, [
      ze(K.$slots, "default"),
      f(r) && f(s) ? ($(), se(Mk, {
        key: 0,
        "user-selection-rect": f(s)
      }, null, 8, ["user-selection-rect"])) : J("", !0),
      f(c) && f(d).length ? ($(), se(Dk, { key: 1 })) : J("", !0)
    ], 34));
  }
}), zk = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, Bk = /* @__PURE__ */ we({
  ...zk,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: i } = Pe(), o = W(() => n.value ? !i.value : !1), r = W(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (a, s) => ($(), O("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: qe({ transform: r.value, opacity: o.value ? 0 : void 0 })
    }, [
      ze(a.$slots, "default")
    ], 4));
  }
}), Fk = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, Hk = /* @__PURE__ */ we({
  ...Fk,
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
      preventScrolling: y,
      noWheelClassName: g,
      noPanClassName: _,
      emits: k,
      connectionStartHandle: w,
      userSelectionActive: b,
      paneDragging: S,
      d3Zoom: I,
      d3Selection: B,
      d3ZoomHandler: A,
      viewport: T,
      viewportRef: D,
      paneClickDistance: L
    } = Pe();
    Ak(D);
    const C = nt(!1), V = nt(!1);
    let m = null, N = !1, x = 0, F = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const H = no(s), q = no(a), U = no(r), ne = Ne(
      () => (!q.value || q.value && a.value === !0) && (H.value || d.value)
    ), ue = Ne(() => H.value || l.value), G = Ne(() => a.value === !0 && ne.value !== !0), Q = Ne(
      () => q.value && a.value !== !0 || b.value || G.value
    ), K = Ne(() => w.value !== null);
    Ue(() => {
      if (!D.value) {
        No("Viewport element is missing");
        return;
      }
      const _e = D.value, Se = _e.getBoundingClientRect(), me = a_().clickDistance(L.value).scaleExtent([t.value, n.value]).translateExtent(o.value), ge = ht(_e).call(me), P = ge.on("wheel.zoom"), M = Mn.translate(i.value.x ?? 0, i.value.y ?? 0).scale(Bt(i.value.zoom ?? 1, t.value, n.value)), R = [
        [0, 0],
        [Se.width, Se.height]
      ], Y = me.constrain()(M, R, o.value);
      me.transform(ge, Y), me.wheelDelta(Qa), I.value = me, B.value = ge, A.value = P, T.value = { x: Y.x, y: Y.y, zoom: Y.k }, me.on("start", (ee) => {
        var re;
        if (!ee.sourceEvent)
          return null;
        x = ee.sourceEvent.button, C.value = !0;
        const te = le(ee.transform);
        ((re = ee.sourceEvent) == null ? void 0 : re.type) === "mousedown" && (S.value = !0), F = te, k.viewportChangeStart(te), k.moveStart({ event: ee, flowTransform: te });
      }), me.on("end", (ee) => {
        if (!ee.sourceEvent)
          return null;
        if (C.value = !1, S.value = !1, X(ne.value, x ?? 0) && !N && k.paneContextMenu(ee.sourceEvent), N = !1, oe(F, ee.transform)) {
          const re = le(ee.transform);
          F = re, k.viewportChangeEnd(re), k.moveEnd({ event: ee, flowTransform: re });
        }
      }), me.filter((ee) => {
        var re;
        const te = U.value || v.value, ce = p.value && ee.ctrlKey, be = ee.button, Ee = ee.type === "wheel";
        if (be === 1 && ee.type === "mousedown" && (fe(ee, "vue-flow__node") || fe(ee, "vue-flow__edge")))
          return !0;
        if (!ne.value && !te && !ue.value && !h.value && !p.value || b.value || K.value && !Ee || !h.value && ee.type === "dblclick" || fe(ee, g.value) && Ee || fe(ee, _.value) && (!Ee || ue.value && Ee && !U.value) || !p.value && ee.ctrlKey && Ee || !te && !ue.value && !ce && Ee)
          return !1;
        if (!p && ee.type === "touchstart" && ((re = ee.touches) == null ? void 0 : re.length) > 1)
          return ee.preventDefault(), !1;
        if (!ne.value && (ee.type === "mousedown" || ee.type === "touchstart") || G.value && Array.isArray(d.value) && d.value.includes(0) && be === 0 || Array.isArray(d.value) && !d.value.includes(be) && (ee.type === "mousedown" || ee.type === "touchstart"))
          return !1;
        const Ce = Array.isArray(d.value) && d.value.includes(be) || a.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !be || be <= 1;
        return (!ee.ctrlKey || H.value || Ee) && Ce;
      }), ke(
        [b, ne],
        () => {
          b.value && !C.value ? me.on("zoom", null) : b.value || me.on("zoom", (ee) => {
            T.value = { x: ee.transform.x, y: ee.transform.y, zoom: ee.transform.k };
            const re = le(ee.transform);
            N = X(ne.value, x ?? 0), k.viewportChange(re), k.move({ event: ee, flowTransform: re });
          });
        },
        { immediate: !0 }
      ), ke(
        [b, ue, c, U, p, y, g],
        () => {
          ue.value && !U.value && !b.value ? ge.on(
            "wheel.zoom",
            (ee) => {
              if (fe(ee, g.value))
                return !1;
              const re = U.value || v.value, te = p.value && ee.ctrlKey;
              if (!(!y.value || ue.value || re || te))
                return !1;
              ee.preventDefault(), ee.stopImmediatePropagation();
              const be = ge.property("__zoom").k || 1, Ee = go();
              if (!H.value && ee.ctrlKey && p.value && Ee) {
                const gr = kt(ee), yr = Qa(ee), Ro = be * 2 ** yr;
                me.scaleTo(ge, Ro, gr, ee);
                return;
              }
              const Ce = ee.deltaMode === 1 ? 20 : 1;
              let Me = c.value === to.Vertical ? 0 : ee.deltaX * Ce, ft = c.value === to.Horizontal ? 0 : ee.deltaY * Ce;
              !Ee && ee.shiftKey && c.value !== to.Vertical && !Me && ft && (Me = ft, ft = 0), me.translateBy(
                ge,
                -(Me / be) * u.value,
                -(ft / be) * u.value
              );
              const lt = le(ge.property("__zoom"));
              m && clearTimeout(m), V.value ? (k.move({ event: ee, flowTransform: lt }), k.viewportChange(lt), m = setTimeout(() => {
                k.moveEnd({ event: ee, flowTransform: lt }), k.viewportChangeEnd(lt), V.value = !1;
              }, 150)) : (V.value = !0, k.moveStart({ event: ee, flowTransform: lt }), k.viewportChangeStart(lt));
            },
            { passive: !1 }
          ) : typeof P < "u" && ge.on(
            "wheel.zoom",
            function(ee, re) {
              const te = !y.value && ee.type === "wheel" && !ee.ctrlKey, ce = U.value || v.value, be = p.value && ee.ctrlKey;
              if (!ce && !l.value && !be && ee.type === "wheel" || te || fe(ee, g.value))
                return null;
              ee.preventDefault(), P.call(this, ee, re);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function X(_e, Se) {
      return Se === 2 && Array.isArray(_e) && _e.includes(2);
    }
    function oe(_e, Se) {
      return _e.x !== Se.x && !Number.isNaN(Se.x) || _e.y !== Se.y && !Number.isNaN(Se.y) || _e.zoom !== Se.k && !Number.isNaN(Se.k);
    }
    function le(_e) {
      return {
        x: _e.x,
        y: _e.y,
        zoom: _e.k
      };
    }
    function fe(_e, Se) {
      return _e.target.closest(`.${Se}`);
    }
    return (_e, Se) => ($(), O("div", {
      ref_key: "viewportRef",
      ref: D,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      z(Vk, {
        "is-selecting": Q.value,
        "selection-key-pressed": f(q),
        class: Ie({
          connecting: K.value,
          dragging: f(S),
          draggable: f(d) === !0 || Array.isArray(f(d)) && f(d).includes(0)
        })
      }, {
        default: ie(() => [
          z(Bk, null, {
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
}), qk = ["id"], Uk = ["id"], Wk = ["id"], Yk = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, Gk = /* @__PURE__ */ we({
  ...Yk,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: i } = Pe();
    return (o, r) => ($(), O(de, null, [
      E("div", {
        id: `${f(Sf)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + Z(f(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, qk),
      E("div", {
        id: `${f(Cf)}-${f(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, Uk),
      f(n) ? J("", !0) : ($(), O("div", {
        key: 0,
        id: `${f(f_)}-${f(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, Z(f(i)), 9, Wk))
    ], 64));
  }
});
function jk() {
  const e = Pe();
  ke(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function Xk(e, t, n) {
  return n === ye.Left ? e - t : n === ye.Right ? e + t : e;
}
function Kk(e, t, n) {
  return n === ye.Top ? e - t : n === ye.Bottom ? e + t : e;
}
const Ks = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: i = ye.Top,
  type: o
}) {
  return Le("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${o}`,
    cx: Xk(t, e, i),
    cy: Kk(n, e, i),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
Ks.props = ["radius", "centerX", "centerY", "position", "type"];
Ks.compatConfig = { MODE: 3 };
const Mu = Ks, Zk = we({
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
      elementsSelectable: y,
      edgesUpdatable: g,
      edgesFocusable: _,
      hooks: k
    } = Pe(), w = W(() => u(e.id)), { emit: b, on: S } = H_(w.value, r), I = Ht(lr), B = Ln(), A = j(!1), T = j(!1), D = j(""), L = j(null), C = j("source"), V = j(null), m = Ne(
      () => typeof w.value.selectable > "u" ? y.value : w.value.selectable
    ), N = Ne(() => typeof w.value.updatable > "u" ? g.value : w.value.updatable), x = Ne(() => typeof w.value.focusable > "u" ? _.value : w.value.focusable);
    Zt(z_, e.id), Zt(B_, V);
    const F = W(() => w.value.class instanceof Function ? w.value.class(w.value) : w.value.class), H = W(() => w.value.style instanceof Function ? w.value.style(w.value) : w.value.style), q = W(() => {
      const M = w.value.type || "default", R = I?.[`edge-${M}`];
      if (R)
        return R;
      let Y = w.value.template ?? l.value[M];
      if (typeof Y == "string" && B) {
        const ee = Object.keys(B.appContext.components);
        ee && ee.includes(M) && (Y = bd(M, !1));
      }
      return Y && typeof Y != "string" ? Y : (r.error(new je(Ye.EDGE_TYPE_MISSING, Y)), !1);
    }), { handlePointerDown: U } = Wf({
      nodeId: D,
      handleId: L,
      type: C,
      isValidConnection: h,
      edgeUpdaterType: C,
      onEdgeUpdate: G,
      onEdgeUpdateEnd: Q
    });
    return () => {
      const M = d(w.value.source), R = d(w.value.target), Y = "pathOptions" in w.value ? w.value.pathOptions : {};
      if (!M && !R)
        return r.error(new je(Ye.EDGE_SOURCE_TARGET_MISSING, w.value.id, w.value.source, w.value.target)), null;
      if (!M)
        return r.error(new je(Ye.EDGE_SOURCE_MISSING, w.value.id, w.value.source)), null;
      if (!R)
        return r.error(new je(Ye.EDGE_TARGET_MISSING, w.value.id, w.value.target)), null;
      if (!w.value || w.value.hidden || M.hidden || R.hidden)
        return null;
      let ee;
      i.value === en.Strict ? ee = M.handleBounds.source : ee = [...M.handleBounds.source || [], ...M.handleBounds.target || []];
      const re = bu(ee, w.value.sourceHandle);
      let te;
      i.value === en.Strict ? te = R.handleBounds.target : te = [...R.handleBounds.target || [], ...R.handleBounds.source || []];
      const ce = bu(te, w.value.targetHandle), be = re?.position || ye.Bottom, Ee = ce?.position || ye.Top, { x: Ce, y: Me } = On(M, re, be), { x: ft, y: lt } = On(R, ce, Ee);
      return w.value.sourceX = Ce, w.value.sourceY = Me, w.value.targetX = ft, w.value.targetY = lt, Le(
        "g",
        {
          ref: V,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${q.value === !1 ? "default" : w.value.type || "default"}`,
            s.value,
            F.value,
            {
              updating: A.value,
              selected: w.value.selected,
              animated: w.value.animated,
              inactive: !m.value && !k.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: x.value ? 0 : void 0,
          "aria-label": w.value.ariaLabel === null ? void 0 : w.value.ariaLabel ?? `Edge from ${w.value.source} to ${w.value.target}`,
          "aria-describedby": x.value ? `${Cf}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: x.value ? "group" : "img",
          ...w.value.domAttributes,
          onClick: X,
          onContextmenu: oe,
          onDblclick: le,
          onMouseenter: fe,
          onMousemove: _e,
          onMouseleave: Se,
          onKeyDown: x.value ? P : void 0
        },
        [
          T.value ? null : Le(q.value === !1 ? l.value.default : q.value, {
            id: e.id,
            sourceNode: M,
            targetNode: R,
            source: w.value.source,
            target: w.value.target,
            type: w.value.type,
            updatable: N.value,
            selected: w.value.selected,
            animated: w.value.animated,
            label: w.value.label,
            labelStyle: w.value.labelStyle,
            labelShowBg: w.value.labelShowBg,
            labelBgStyle: w.value.labelBgStyle,
            labelBgPadding: w.value.labelBgPadding,
            labelBgBorderRadius: w.value.labelBgBorderRadius,
            data: w.value.data,
            events: { ...w.value.events, ...S },
            style: H.value,
            markerStart: `url('#${mo(w.value.markerStart, t)}')`,
            markerEnd: `url('#${mo(w.value.markerEnd, t)}')`,
            sourcePosition: be,
            targetPosition: Ee,
            sourceX: Ce,
            sourceY: Me,
            targetX: ft,
            targetY: lt,
            sourceHandleId: w.value.sourceHandle,
            targetHandleId: w.value.targetHandle,
            interactionWidth: w.value.interactionWidth,
            ...Y
          }),
          [
            N.value === "source" || N.value === !0 ? [
              Le(
                "g",
                {
                  onMousedown: me,
                  onMouseenter: ne,
                  onMouseout: ue
                },
                Le(Mu, {
                  position: be,
                  centerX: Ce,
                  centerY: Me,
                  radius: o.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            N.value === "target" || N.value === !0 ? [
              Le(
                "g",
                {
                  onMousedown: ge,
                  onMouseenter: ne,
                  onMouseout: ue
                },
                Le(Mu, {
                  position: Ee,
                  centerX: ft,
                  centerY: lt,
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
      A.value = !0;
    }
    function ue() {
      A.value = !1;
    }
    function G(M, R) {
      b.update({ event: M, edge: w.value, connection: R });
    }
    function Q(M) {
      b.updateEnd({ event: M, edge: w.value }), T.value = !1;
    }
    function K(M, R) {
      M.button === 0 && (T.value = !0, D.value = R ? w.value.target : w.value.source, L.value = (R ? w.value.targetHandle : w.value.sourceHandle) ?? null, C.value = R ? "target" : "source", b.updateStart({ event: M, edge: w.value }), U(M));
    }
    function X(M) {
      var R;
      const Y = { event: M, edge: w.value };
      m.value && (a.value = !1, w.value.selected && p.value ? (c([w.value]), (R = V.value) == null || R.blur()) : n([w.value])), b.click(Y);
    }
    function oe(M) {
      b.contextMenu({ event: M, edge: w.value });
    }
    function le(M) {
      b.doubleClick({ event: M, edge: w.value });
    }
    function fe(M) {
      b.mouseEnter({ event: M, edge: w.value });
    }
    function _e(M) {
      b.mouseMove({ event: M, edge: w.value });
    }
    function Se(M) {
      b.mouseLeave({ event: M, edge: w.value });
    }
    function me(M) {
      K(M, !0);
    }
    function ge(M) {
      K(M, !1);
    }
    function P(M) {
      var R;
      !v.value && Nf.includes(M.key) && m.value && (M.key === "Escape" ? ((R = V.value) == null || R.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), Jk = Zk, Qk = we({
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
    } = Pe(), h = (e = Ht(lr)) == null ? void 0 : e["connection-line"], p = W(() => {
      var k;
      return d((k = i.value) == null ? void 0 : k.nodeId);
    }), v = W(() => {
      var k;
      return d((k = o.value) == null ? void 0 : k.nodeId) ?? null;
    }), y = W(() => ({
      x: (r.value.x - u.value.x) / u.value.zoom,
      y: (r.value.y - u.value.y) / u.value.zoom
    })), g = W(
      () => l.value.markerStart ? `url(#${mo(l.value.markerStart, t)})` : ""
    ), _ = W(
      () => l.value.markerEnd ? `url(#${mo(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var k, w, b;
      if (!p.value || !i.value)
        return null;
      const S = i.value.id, I = i.value.type, B = p.value.handleBounds;
      let A = B?.[I] ?? [];
      if (n.value === en.Loose) {
        const H = B?.[I === "source" ? "target" : "source"] ?? [];
        A = [...A, ...H];
      }
      if (!A)
        return null;
      const T = (S ? A.find((H) => H.id === S) : A[0]) ?? null, D = T?.position ?? ye.Top, { x: L, y: C } = On(p.value, T, D);
      let V = null;
      v.value && (n.value === en.Strict ? V = ((k = v.value.handleBounds[I === "source" ? "target" : "source"]) == null ? void 0 : k.find(
        (H) => {
          var q;
          return H.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null : V = ((w = [...v.value.handleBounds.source ?? [], ...v.value.handleBounds.target ?? []]) == null ? void 0 : w.find(
        (H) => {
          var q;
          return H.id === ((q = o.value) == null ? void 0 : q.id);
        }
      )) || null);
      const m = ((b = o.value) == null ? void 0 : b.position) ?? (D ? es[D] : null);
      if (!D || !m)
        return null;
      const N = a.value ?? l.value.type ?? nn.Bezier;
      let x = "";
      const F = {
        sourceX: L,
        sourceY: C,
        sourcePosition: D,
        targetX: y.value.x,
        targetY: y.value.y,
        targetPosition: m
      };
      return N === nn.Bezier ? [x] = Xs(F) : N === nn.Step ? [x] = ns({
        ...F,
        borderRadius: 0
      }) : N === nn.SmoothStep ? [x] = ns(F) : N === nn.SimpleBezier ? [x] = Zf(F) : x = `M${L},${C} ${y.value.x},${y.value.y}`, Le(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Le(
          "g",
          { class: "vue-flow__connection" },
          h ? Le(h, {
            sourceX: L,
            sourceY: C,
            sourcePosition: D,
            targetX: y.value.x,
            targetY: y.value.y,
            targetPosition: m,
            sourceNode: p.value,
            sourceHandle: T,
            targetNode: v.value,
            targetHandle: V,
            markerEnd: _.value,
            markerStart: g.value,
            connectionStatus: c.value
          }) : Le("path", {
            d: x,
            class: [l.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...s.value,
              ...l.value.style
            },
            "marker-end": _.value,
            "marker-start": g.value
          })
        )
      );
    };
  }
}), eE = Qk, tE = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], nE = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, oE = /* @__PURE__ */ we({
  ...nE,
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
    return (t, n) => ($(), O("marker", {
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
      t.type === f(Oi).ArrowClosed ? ($(), O("polyline", {
        key: 0,
        style: qe({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : J("", !0),
      t.type === f(Oi).Arrow ? ($(), O("polyline", {
        key: 1,
        style: qe({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : J("", !0)
    ], 8, tE));
  }
}), iE = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, rE = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, aE = /* @__PURE__ */ we({
  ...rE,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: i, defaultMarkerColor: o } = Pe(), r = W(() => {
      const a = /* @__PURE__ */ new Set(), s = [], l = (c) => {
        if (c) {
          const u = mo(c, t);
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
    return (a, s) => ($(), O("svg", iE, [
      E("defs", null, [
        ($(!0), O(de, null, Re(r.value, (l) => ($(), se(oE, {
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
}), sE = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, lE = /* @__PURE__ */ we({
  ...sE,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: i } = Pe();
    return (o, r) => ($(), O(de, null, [
      z(aE),
      ($(!0), O(de, null, Re(f(n), (a) => ($(), O("svg", {
        key: a.id,
        class: "vue-flow__edges vue-flow__container",
        style: qe({ zIndex: f(C_)(a, f(t), f(i)) })
      }, [
        z(f(Jk), {
          id: a.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      z(f(eE))
    ], 64));
  }
}), uE = we({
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
      ariaLiveMessage: y,
      snapToGrid: g,
      snapGrid: _,
      nodeDragThreshold: k,
      nodesDraggable: w,
      elementsSelectable: b,
      nodesConnectable: S,
      nodesFocusable: I,
      hooks: B
    } = Pe(), A = j(null);
    Zt(Hf, A), Zt(js, e.id);
    const T = Ht(lr), D = Ln(), L = Gf(), { node: C, parentNode: V } = Yf(e.id), { emit: m, on: N } = W_(C, a), x = Ne(() => typeof C.draggable > "u" ? w.value : C.draggable), F = Ne(() => typeof C.selectable > "u" ? b.value : C.selectable), H = Ne(() => typeof C.connectable > "u" ? S.value : C.connectable), q = Ne(() => typeof C.focusable > "u" ? I.value : C.focusable), U = W(
      () => F.value || x.value || B.value.nodeClick.hasListeners() || B.value.nodeDoubleClick.hasListeners() || B.value.nodeMouseEnter.hasListeners() || B.value.nodeMouseMove.hasListeners() || B.value.nodeMouseLeave.hasListeners()
    ), ne = Ne(() => !!C.dimensions.width && !!C.dimensions.height), ue = W(() => {
      const R = C.type || "default", Y = T?.[`node-${R}`];
      if (Y)
        return Y;
      let ee = C.template || d.value[R];
      if (typeof ee == "string" && D) {
        const re = Object.keys(D.appContext.components);
        re && re.includes(R) && (ee = bd(R, !1));
      }
      return ee && typeof ee != "string" ? ee : (a.error(new je(Ye.NODE_TYPE_MISSING, ee)), !1);
    }), G = qf({
      id: e.id,
      el: A,
      disabled: () => !x.value,
      selectable: F,
      dragHandle: () => C.dragHandle,
      onStart(R) {
        m.dragStart(R);
      },
      onDrag(R) {
        m.drag(R);
      },
      onStop(R) {
        m.dragStop(R);
      },
      onClick(R) {
        P(R);
      }
    }), Q = W(() => C.class instanceof Function ? C.class(C) : C.class), K = W(() => {
      const R = (C.style instanceof Function ? C.style(C) : C.style) || {}, Y = C.width instanceof Function ? C.width(C) : C.width, ee = C.height instanceof Function ? C.height(C) : C.height;
      return !R.width && Y && (R.width = typeof Y == "string" ? Y : `${Y}px`), !R.height && ee && (R.height = typeof ee == "string" ? ee : `${ee}px`), R;
    }), X = Ne(() => Number(C.zIndex ?? K.value.zIndex ?? 0));
    return u((R) => {
      (R.includes(e.id) || !R.length) && le();
    }), Ue(() => {
      ke(
        () => C.hidden,
        (R = !1, Y, ee) => {
          !R && A.value && (e.resizeObserver.observe(A.value), ee(() => {
            A.value && e.resizeObserver.unobserve(A.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), ke([() => C.type, () => C.sourcePosition, () => C.targetPosition], () => {
      Ve(() => {
        c([{ id: e.id, nodeElement: A.value, forceUpdate: !0 }]);
      });
    }), ke(
      [
        () => C.position.x,
        () => C.position.y,
        () => {
          var R;
          return (R = V.value) == null ? void 0 : R.computedPosition.x;
        },
        () => {
          var R;
          return (R = V.value) == null ? void 0 : R.computedPosition.y;
        },
        () => {
          var R;
          return (R = V.value) == null ? void 0 : R.computedPosition.z;
        },
        X,
        () => C.selected,
        () => C.dimensions.height,
        () => C.dimensions.width,
        () => {
          var R;
          return (R = V.value) == null ? void 0 : R.dimensions.height;
        },
        () => {
          var R;
          return (R = V.value) == null ? void 0 : R.dimensions.width;
        }
      ],
      ([R, Y, ee, re, te, ce]) => {
        const be = {
          x: R,
          y: Y,
          z: ce + (p.value && C.selected ? 1e3 : 0)
        };
        typeof ee < "u" && typeof re < "u" ? C.computedPosition = __({ x: ee, y: re, z: te }, be) : C.computedPosition = be;
      },
      { flush: "post", immediate: !0 }
    ), ke([() => C.extent, h], ([R, Y], [ee, re]) => {
      (R !== ee || Y !== re) && oe();
    }), C.extent === "parent" || typeof C.extent == "object" && "range" in C.extent && C.extent.range === "parent" ? qa(() => ne).toBe(!0).then(oe) : oe(), () => C.hidden ? null : Le(
      "div",
      {
        ref: A,
        "data-id": C.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${ue.value === !1 ? "default" : C.type || "default"}`,
          {
            [n.value]: x.value,
            dragging: G?.value,
            draggable: x.value,
            selected: C.selected,
            selectable: F.value,
            parent: C.isParent
          },
          Q.value
        ],
        style: {
          visibility: ne.value ? "visible" : "hidden",
          zIndex: C.computedPosition.z ?? X.value,
          transform: `translate(${C.computedPosition.x}px,${C.computedPosition.y}px)`,
          pointerEvents: U.value ? "all" : "none",
          ...K.value
        },
        tabIndex: q.value ? 0 : void 0,
        role: q.value ? "group" : void 0,
        "aria-describedby": v.value ? void 0 : `${Sf}-${t}`,
        "aria-label": C.ariaLabel,
        "aria-roledescription": "node",
        ...C.domAttributes,
        onMouseenter: fe,
        onMousemove: _e,
        onMouseleave: Se,
        onContextmenu: me,
        onClick: P,
        onDblclick: ge,
        onKeydown: M
      },
      [
        Le(ue.value === !1 ? d.value.default : ue.value, {
          id: C.id,
          type: C.type,
          data: C.data,
          events: { ...C.events, ...N },
          selected: C.selected,
          resizing: C.resizing,
          dragging: G.value,
          connectable: H.value,
          position: C.computedPosition,
          dimensions: C.dimensions,
          isValidTargetPos: C.isValidTargetPos,
          isValidSourcePos: C.isValidSourcePos,
          parent: C.parentNode,
          parentNodeId: C.parentNode,
          zIndex: C.computedPosition.z ?? X.value,
          targetPosition: C.targetPosition,
          sourcePosition: C.sourcePosition,
          label: C.label,
          dragHandle: C.dragHandle,
          onUpdateNodeInternals: le
        })
      ]
    );
    function oe() {
      const R = C.computedPosition, { computedPosition: Y, position: ee } = Ys(
        C,
        g.value ? sr(R, _.value) : R,
        a.error,
        h.value,
        V.value
      );
      (C.computedPosition.x !== Y.x || C.computedPosition.y !== Y.y) && (C.computedPosition = { ...C.computedPosition, ...Y }), (C.position.x !== ee.x || C.position.y !== ee.y) && (C.position = ee);
    }
    function le() {
      A.value && c([{ id: e.id, nodeElement: A.value, forceUpdate: !0 }]);
    }
    function fe(R) {
      G?.value || m.mouseEnter({ event: R, node: C });
    }
    function _e(R) {
      G?.value || m.mouseMove({ event: R, node: C });
    }
    function Se(R) {
      G?.value || m.mouseLeave({ event: R, node: C });
    }
    function me(R) {
      return m.contextMenu({ event: R, node: C });
    }
    function ge(R) {
      return m.doubleClick({ event: R, node: C });
    }
    function P(R) {
      F.value && (!i.value || !x.value || k.value > 0) && ts(
        C,
        r.value,
        l,
        s,
        o,
        !1,
        A.value
      ), m.click({ event: R, node: C });
    }
    function M(R) {
      if (!(Ja(R) || v.value))
        if (Nf.includes(R.key) && F.value) {
          const Y = R.key === "Escape";
          ts(
            C,
            r.value,
            l,
            s,
            o,
            Y,
            A.value
          );
        } else x.value && C.selected && Sn[R.key] && (R.preventDefault(), y.value = `Moved selected node ${R.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~C.position.x}, y: ${~~C.position.y}`, L(
          {
            x: Sn[R.key].x,
            y: Sn[R.key].y
          },
          R.shiftKey
        ));
    }
  }
}), cE = uE, dE = {
  height: "0",
  width: "0"
}, fE = {
  name: "EdgeLabelRenderer",
  compatConfig: { MODE: 3 }
}, hE = /* @__PURE__ */ we({
  ...fE,
  setup(e) {
    const { viewportRef: t } = Pe(), n = Ne(() => {
      var i;
      return (i = t.value) == null ? void 0 : i.getElementsByClassName("vue-flow__edge-labels")[0];
    });
    return (i, o) => ($(), O("svg", null, [
      ($(), O("foreignObject", dE, [
        ($(), se(zm, {
          to: n.value,
          disabled: !n.value
        }, [
          ze(i.$slots, "default")
        ], 8, ["to", "disabled"]))
      ]))
    ]));
  }
});
function pE(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = Pe();
  return W(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const vE = { class: "vue-flow__nodes vue-flow__container" }, mE = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, gE = /* @__PURE__ */ we({
  ...mE,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: i } = Pe(), o = pE(), r = j();
    return ke(
      o,
      (a) => {
        a && Ve(() => {
          i.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), Ue(() => {
      r.value = new ResizeObserver((a) => {
        const s = a.map((l) => ({
          id: l.target.getAttribute("data-id"),
          nodeElement: l.target,
          forceUpdate: !0
        }));
        Ve(() => n(s));
      });
    }), Qe(() => {
      var a;
      return (a = r.value) == null ? void 0 : a.disconnect();
    }), (a, s) => ($(), O("div", vE, [
      r.value ? ($(!0), O(de, { key: 0 }, Re(f(t), (l, c, u, d) => {
        const h = [l.id];
        if (d && d.key === l.id && Hm(d, h))
          return d;
        const p = ($(), se(f(cE), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return p.memo = h, p;
      }, s, 0), 128)) : J("", !0)
    ]));
  }
});
function yE() {
  const { emits: e } = Pe();
  Ue(() => {
    if (Ff()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new je(Ye.MISSING_STYLES));
    }
  });
}
const wE = /* @__PURE__ */ E("div", { class: "vue-flow__edge-labels" }, null, -1), bE = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Qf = /* @__PURE__ */ we({
  ...bE,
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
    const i = e, o = wd(), r = Nr(i, "modelValue", n), a = Nr(i, "nodes", n), s = Nr(i, "edges", n), l = Pe(i), c = X_({ modelValue: r, nodes: a, edges: s }, i, l);
    return Z_(n, l.hooks), jk(), yE(), Zt(lr, o), Bm(c), t(l), (u, d) => ($(), O("div", {
      ref: f(l).vueFlowRef,
      class: "vue-flow"
    }, [
      z(Hk, null, {
        default: ie(() => [
          z(lE),
          wE,
          z(gE),
          ze(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      ze(u.$slots, "default"),
      z(Gk)
    ], 512));
  }
}), _E = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, eh = /* @__PURE__ */ we({
  ..._E,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Pe(), i = W(() => `${t.position}`.split("-"));
    return (o, r) => ($(), O("div", {
      class: Ie(["vue-flow__panel", i.value]),
      style: qe({ pointerEvents: f(n) ? "none" : "all" })
    }, [
      ze(o.$slots, "default")
    ], 6));
  }
}), yo = 216, Ao = 76, os = 64, Kn = 6, is = 10, zr = is * 2, th = 34, kE = 4, rs = 26, Li = 304, EE = 20;
function nh(e, t = !1) {
  const i = e.length > 1 || (e[0]?.id ?? "") !== "" ? Math.max(e.length, 1) : 0, o = t ? th : 0, r = Math.max(1, Math.floor((Li - zr - o + Kn) / (os + Kn))), a = i ? Math.min(i, kE, r) : 0, s = i ? Math.ceil(i / a) : 0, l = i <= 2 ? yo : zr + o + a * os + (a - 1) * Kn, c = Math.min(Li, Math.max(yo, l)), u = a ? Math.floor((c - zr - o - (a - 1) * Kn) / a) : 0;
  return {
    width: c,
    height: Ao + Math.max(0, s - 1) * rs,
    columns: a,
    rows: s,
    cellWidth: u
  };
}
const xE = ["title", "aria-label"], $E = ["title"], SE = {
  key: 2,
  class: "wfn-lock",
  title: "Workflow input/output step — locked and can’t be deleted"
}, CE = { class: "wfn-well" }, NE = {
  key: 0,
  class: "wfn-status wfn-status--ok",
  "aria-hidden": "true"
}, IE = {
  key: 1,
  class: "wfn-status wfn-status--fail",
  "aria-hidden": "true"
}, AE = { class: "wfn-body" }, TE = { class: "wfn-kind" }, ME = { class: "wfn-title" }, OE = {
  key: 0,
  class: "wfn-sub"
}, RE = {
  key: 3,
  class: "wfn-await"
}, DE = {
  key: 0,
  class: "wfn-portrow",
  role: "group",
  "aria-label": "Outputs"
}, PE = ["title"], LE = {
  key: 2,
  class: "wfn-failport"
}, VE = {
  key: 0,
  class: "wfn-faillabel"
}, oh = /* @__PURE__ */ we({
  __name: "WorkflowNode",
  props: {
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = W(() => t.data.outPorts.length > 1 || (t.data.outPorts[0]?.id ?? "") !== ""), i = W(() => t.data.boundaryRole), o = W(() => i.value !== "start"), r = W(() => i.value !== "finish" && i.value !== "error"), a = { position: "relative", transform: "none", left: "auto", top: "auto" }, s = { position: "relative", transform: "none", left: "auto", top: "auto", width: "9px", height: "9px" }, l = W(() => nh(t.data.outPorts, t.data.failedPort)), c = W(() => ({
      width: `${l.value.width}px`,
      minHeight: `${l.value.height}px`,
      "--wfn-port-columns": String(l.value.columns),
      "--wfn-port-rows": String(l.value.rows),
      "--wfn-port-cell-width": `${l.value.cellWidth}px`,
      "--wfn-port-row-height": `${rs}px`,
      "--wfn-port-left": `${is}px`,
      "--wfn-port-right": `${is + (t.data.failedPort ? th : 0)}px`,
      "--wfn-port-gap": `${Kn}px`,
      "--wfn-port-min-width": `${os}px`,
      ...n.value ? {
        paddingBottom: `${EE + Math.max(0, l.value.rows - 1) * rs}px`
      } : {}
    }));
    return (u, d) => ($(), O("div", {
      class: Ie(["wfn", [
        `wfn--${e.data.kind}`,
        f($d)(e.data.hueVar),
        e.selected && "wfn--selected",
        `is-${e.data.runStatus}`,
        n.value && "wfn--ports",
        e.data.failedPort && "wfn--has-failport",
        e.data.pinned && "wfn--pinned",
        e.data.failedWired && "wfn--failwired",
        e.data.issue && "wfn--issue",
        i.value && `wfn--boundary wfn--boundary-${i.value}`
      ]]),
      style: qe(c.value),
      title: e.data.issue || e.data.ref || e.data.title,
      role: "group",
      "aria-label": `${e.data.kindLabel}: ${e.data.title}${e.data.runStatus !== "idle" ? `, ${e.data.runStatus}` : ""}`
    }, [
      e.data.issue ? ($(), O("span", {
        key: 0,
        class: "wfn-issue",
        title: e.data.issue,
        "aria-hidden": "true"
      }, [
        z(f(ae), { icon: "tabler:alert-triangle" })
      ], 8, $E)) : J("", !0),
      o.value ? ($(), O(de, { key: 1 }, [
        z(f(xt), {
          id: "in-top",
          type: "target",
          position: f(ye).Top,
          class: "wfn-port",
          "aria-label": "Connect into step",
          title: "Connect into step"
        }, null, 8, ["position"]),
        z(f(xt), {
          id: "in-left",
          type: "target",
          position: f(ye).Left,
          class: "wfn-port",
          "aria-label": "Connect into step",
          title: "Connect into step"
        }, null, 8, ["position"])
      ], 64)) : J("", !0),
      d[1] || (d[1] = E("span", {
        class: "wfn-ring",
        "aria-hidden": "true"
      }, null, -1)),
      e.data.pinned ? ($(), O("span", SE, [
        z(f(ae), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        })
      ])) : J("", !0),
      E("div", CE, [
        z(f(ae), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        e.data.runStatus === "completed" ? ($(), O("span", NE, [
          z(f(ae), { icon: "tabler:check" })
        ])) : e.data.runStatus === "failed" ? ($(), O("span", IE, [
          z(f(ae), { icon: "tabler:x" })
        ])) : J("", !0)
      ]),
      E("div", AE, [
        E("div", TE, Z(e.data.kindLabel), 1),
        E("div", ME, Z(e.data.title), 1),
        e.data.sub ? ($(), O("div", OE, Z(e.data.sub), 1)) : J("", !0)
      ]),
      e.data.runStatus === "awaiting" ? ($(), O("span", RE, [
        d[0] || (d[0] = E("span", {
          class: "wfn-await-pulse",
          "aria-hidden": "true"
        }, null, -1)),
        E("span", null, Z(e.data.awaitingLabel || "Waiting for review"), 1)
      ])) : J("", !0),
      r.value ? ($(), O(de, { key: 4 }, [
        n.value ? ($(), O("span", DE, [
          ($(!0), O(de, null, Re(e.data.outPorts, (h) => ($(), O("span", {
            key: h.id,
            class: "wfn-portslot"
          }, [
            z(f(xt), {
              id: h.id,
              type: "source",
              position: f(ye).Bottom,
              class: Ie(["wfn-port wfn-port--named", `wfn-port--${h.id}`]),
              style: a,
              "aria-label": `Connect from ${h.label}`,
              title: `Connect from ${h.label}`
            }, null, 8, ["id", "position", "class", "aria-label", "title"]),
            E("span", {
              class: "wfn-portlabel",
              title: h.label
            }, Z(h.label), 9, PE)
          ]))), 128))
        ])) : ($(), O(de, { key: 1 }, [
          z(f(xt), {
            id: "out-bottom",
            type: "source",
            position: f(ye).Bottom,
            class: "wfn-port",
            "aria-label": "Connect from output",
            title: "Connect from output"
          }, null, 8, ["position"]),
          z(f(xt), {
            id: "out-right",
            type: "source",
            position: f(ye).Right,
            class: "wfn-port",
            "aria-label": "Connect from output",
            title: "Connect from output"
          }, null, 8, ["position"])
        ], 64)),
        e.data.failedPort ? ($(), O("span", LE, [
          z(f(xt), {
            id: "failed",
            type: "source",
            position: f(ye).Right,
            class: "wfn-port wfn-port--failed wfn-port--failaff",
            style: s,
            "aria-label": "Connect from Failed",
            title: "Connect from Failed"
          }, null, 8, ["position"]),
          e.data.failedWired ? ($(), O("span", VE, "Failed")) : J("", !0)
        ])) : J("", !0)
      ], 64)) : J("", !0)
    ], 14, xE));
  }
});
var as = "http://www.w3.org/1999/xhtml";
const Ou = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: as,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ih(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Ou.hasOwnProperty(t) ? { space: Ou[t], local: e } : e;
}
function zE(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === as && t.documentElement.namespaceURI === as ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function BE(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function rh(e) {
  var t = ih(e);
  return (t.local ? BE : zE)(t);
}
function FE() {
}
function ah(e) {
  return e == null ? FE : function() {
    return this.querySelector(e);
  };
}
function HE(e) {
  typeof e != "function" && (e = ah(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new dt(i, this._parents);
}
function qE(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function UE() {
  return [];
}
function WE(e) {
  return e == null ? UE : function() {
    return this.querySelectorAll(e);
  };
}
function YE(e) {
  return function() {
    return qE(e.apply(this, arguments));
  };
}
function GE(e) {
  typeof e == "function" ? e = YE(e) : e = WE(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var a = t[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (i.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new dt(i, o);
}
function jE(e) {
  return function() {
    return this.matches(e);
  };
}
function sh(e) {
  return function(t) {
    return t.matches(e);
  };
}
var XE = Array.prototype.find;
function KE(e) {
  return function() {
    return XE.call(this.children, e);
  };
}
function ZE() {
  return this.firstElementChild;
}
function JE(e) {
  return this.select(e == null ? ZE : KE(typeof e == "function" ? e : sh(e)));
}
var QE = Array.prototype.filter;
function ex() {
  return Array.from(this.children);
}
function tx(e) {
  return function() {
    return QE.call(this.children, e);
  };
}
function nx(e) {
  return this.selectAll(e == null ? ex : tx(typeof e == "function" ? e : sh(e)));
}
function ox(e) {
  typeof e != "function" && (e = jE(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new dt(i, this._parents);
}
function lh(e) {
  return new Array(e.length);
}
function ix() {
  return new dt(this._enter || this._groups.map(lh), this._parents);
}
function Vi(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Vi.prototype = {
  constructor: Vi,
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
function rx(e) {
  return function() {
    return e;
  };
}
function ax(e, t, n, i, o, r) {
  for (var a = 0, s, l = t.length, c = r.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = r[a], i[a] = s) : n[a] = new Vi(e, r[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function sx(e, t, n, i, o, r, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, r[s], s, r) + "", (l = c.get(p)) ? (i[s] = l, l.__data__ = r[s], c.delete(p)) : n[s] = new Vi(e, r[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function lx(e) {
  return e.__data__;
}
function ux(e, t) {
  if (!arguments.length) return Array.from(this, lx);
  var n = t ? sx : ax, i = this._parents, o = this._groups;
  typeof e != "function" && (e = rx(e));
  for (var r = o.length, a = new Array(r), s = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = cx(e.call(u, u && u.__data__, c, i)), v = p.length, y = s[c] = new Array(v), g = a[c] = new Array(v), _ = l[c] = new Array(h);
    n(u, d, y, g, _, p, t);
    for (var k = 0, w = 0, b, S; k < v; ++k)
      if (b = y[k]) {
        for (k >= w && (w = k + 1); !(S = g[w]) && ++w < v; ) ;
        b._next = S || null;
      }
  }
  return a = new dt(a, i), a._enter = s, a._exit = l, a;
}
function cx(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function dx() {
  return new dt(this._exit || this._groups.map(lh), this._parents);
}
function fx(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function hx(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, a = Math.min(o, r), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new dt(s, this._parents);
}
function px() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], a; --o >= 0; )
      (a = i[o]) && (r && a.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(a, r), r = a);
  return this;
}
function vx(e) {
  e || (e = mx);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var a = n[r], s = a.length, l = o[r] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new dt(o, this._parents).order();
}
function mx(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function gx() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function yx() {
  return Array.from(this);
}
function wx() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var a = i[o];
      if (a) return a;
    }
  return null;
}
function bx() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function _x() {
  return !this.node();
}
function kx(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, a = o.length, s; r < a; ++r)
      (s = o[r]) && e.call(s, s.__data__, r, o);
  return this;
}
function Ex(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function xx(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function $x(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Sx(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Cx(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Nx(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Ix(e, t) {
  var n = ih(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? xx : Ex : typeof t == "function" ? n.local ? Nx : Cx : n.local ? Sx : $x)(n, t));
}
function uh(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Ax(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Tx(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Mx(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function Ox(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Ax : typeof t == "function" ? Mx : Tx)(e, t, n ?? "")) : Rx(this.node(), e);
}
function Rx(e, t) {
  return e.style.getPropertyValue(t) || uh(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Dx(e) {
  return function() {
    delete this[e];
  };
}
function Px(e, t) {
  return function() {
    this[e] = t;
  };
}
function Lx(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Vx(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Dx : typeof t == "function" ? Lx : Px)(e, t)) : this.node()[e];
}
function ch(e) {
  return e.trim().split(/^|\s+/);
}
function Zs(e) {
  return e.classList || new dh(e);
}
function dh(e) {
  this._node = e, this._names = ch(e.getAttribute("class") || "");
}
dh.prototype = {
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
function fh(e, t) {
  for (var n = Zs(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function hh(e, t) {
  for (var n = Zs(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function zx(e) {
  return function() {
    fh(this, e);
  };
}
function Bx(e) {
  return function() {
    hh(this, e);
  };
}
function Fx(e, t) {
  return function() {
    (t.apply(this, arguments) ? fh : hh)(this, e);
  };
}
function Hx(e, t) {
  var n = ch(e + "");
  if (arguments.length < 2) {
    for (var i = Zs(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Fx : t ? zx : Bx)(n, t));
}
function qx() {
  this.textContent = "";
}
function Ux(e) {
  return function() {
    this.textContent = e;
  };
}
function Wx(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Yx(e) {
  return arguments.length ? this.each(e == null ? qx : (typeof e == "function" ? Wx : Ux)(e)) : this.node().textContent;
}
function Gx() {
  this.innerHTML = "";
}
function jx(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Xx(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Kx(e) {
  return arguments.length ? this.each(e == null ? Gx : (typeof e == "function" ? Xx : jx)(e)) : this.node().innerHTML;
}
function Zx() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Jx() {
  return this.each(Zx);
}
function Qx() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function e$() {
  return this.each(Qx);
}
function t$(e) {
  var t = typeof e == "function" ? e : rh(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function n$() {
  return null;
}
function o$(e, t) {
  var n = typeof e == "function" ? e : rh(e), i = t == null ? n$ : typeof t == "function" ? t : ah(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function i$() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function r$() {
  return this.each(i$);
}
function a$() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function s$() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function l$(e) {
  return this.select(e ? s$ : a$);
}
function u$(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function c$(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function d$(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function f$(e) {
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
    var i = this.__on, o, r = c$(t);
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
function p$(e, t, n) {
  var i = d$(e + ""), o, r = i.length, a;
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
  for (s = t ? h$ : f$, o = 0; o < r; ++o) this.each(s(i[o], t, n));
  return this;
}
function ph(e, t, n) {
  var i = uh(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function v$(e, t) {
  return function() {
    return ph(this, e, t);
  };
}
function m$(e, t) {
  return function() {
    return ph(this, e, t.apply(this, arguments));
  };
}
function g$(e, t) {
  return this.each((typeof t == "function" ? m$ : v$)(e, t));
}
function* y$() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, a; o < r; ++o)
      (a = i[o]) && (yield a);
}
var w$ = [null];
function dt(e, t) {
  this._groups = e, this._parents = t;
}
function b$() {
  return this;
}
dt.prototype = {
  constructor: dt,
  select: HE,
  selectAll: GE,
  selectChild: JE,
  selectChildren: nx,
  filter: ox,
  data: ux,
  enter: ix,
  exit: dx,
  join: fx,
  merge: hx,
  selection: b$,
  order: px,
  sort: vx,
  call: gx,
  nodes: yx,
  node: wx,
  size: bx,
  empty: _x,
  each: kx,
  attr: Ix,
  style: Ox,
  property: Vx,
  classed: Hx,
  text: Yx,
  html: Kx,
  raise: Jx,
  lower: e$,
  append: t$,
  insert: o$,
  remove: r$,
  clone: l$,
  datum: u$,
  on: p$,
  dispatch: g$,
  [Symbol.iterator]: y$
};
function wo(e) {
  return typeof e == "string" ? new dt([[document.querySelector(e)]], [document.documentElement]) : new dt([[e]], w$);
}
function _$(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Ru(e, t) {
  if (e = _$(e), t === void 0 && (t = e.currentTarget), t) {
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
var k$ = { value: () => {
} };
function vh() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new hi(n);
}
function hi(e) {
  this._ = e;
}
function E$(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
hi.prototype = vh.prototype = {
  constructor: hi,
  on: function(e, t) {
    var n = this._, i = E$(e + "", n), o, r = -1, a = i.length;
    if (arguments.length < 2) {
      for (; ++r < a; ) if ((o = (e = i[r]).type) && (o = x$(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < a; )
      if (o = (e = i[r]).type) n[o] = Du(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Du(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new hi(e);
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
function x$(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Du(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = k$, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
const $$ = { passive: !1 }, bo = { capture: !0, passive: !1 };
function Br(e) {
  e.stopImmediatePropagation();
}
function Cn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function S$(e) {
  var t = e.document.documentElement, n = wo(e).on("dragstart.drag", Cn, bo);
  "onselectstart" in t ? n.on("selectstart.drag", Cn, bo) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function C$(e, t) {
  var n = e.document.documentElement, i = wo(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Cn, bo), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ko = (e) => () => e;
function ss(e, {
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
ss.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function N$(e) {
  return !e.ctrlKey && !e.button;
}
function I$() {
  return this.parentNode;
}
function A$(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function T$() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function M$() {
  var e = N$, t = I$, n = A$, i = T$, o = {}, r = vh("start", "drag", "end"), a = 0, s, l, c, u, d = 0;
  function h(b) {
    b.on("mousedown.drag", p).filter(i).on("touchstart.drag", g).on("touchmove.drag", _, $$).on("touchend.drag touchcancel.drag", k).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(b, S) {
    if (!(u || !e.call(this, b, S))) {
      var I = w(this, t.call(this, b, S), b, S, "mouse");
      I && (wo(b.view).on("mousemove.drag", v, bo).on("mouseup.drag", y, bo), S$(b.view), Br(b), c = !1, s = b.clientX, l = b.clientY, I("start", b));
    }
  }
  function v(b) {
    if (Cn(b), !c) {
      var S = b.clientX - s, I = b.clientY - l;
      c = S * S + I * I > d;
    }
    o.mouse("drag", b);
  }
  function y(b) {
    wo(b.view).on("mousemove.drag mouseup.drag", null), C$(b.view, c), Cn(b), o.mouse("end", b);
  }
  function g(b, S) {
    if (e.call(this, b, S)) {
      var I = b.changedTouches, B = t.call(this, b, S), A = I.length, T, D;
      for (T = 0; T < A; ++T)
        (D = w(this, B, b, S, I[T].identifier, I[T])) && (Br(b), D("start", b, I[T]));
    }
  }
  function _(b) {
    var S = b.changedTouches, I = S.length, B, A;
    for (B = 0; B < I; ++B)
      (A = o[S[B].identifier]) && (Cn(b), A("drag", b, S[B]));
  }
  function k(b) {
    var S = b.changedTouches, I = S.length, B, A;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), B = 0; B < I; ++B)
      (A = o[S[B].identifier]) && (Br(b), A("end", b, S[B]));
  }
  function w(b, S, I, B, A, T) {
    var D = r.copy(), L = Ru(T || I, S), C, V, m;
    if ((m = n.call(b, new ss("beforestart", {
      sourceEvent: I,
      target: h,
      identifier: A,
      active: a,
      x: L[0],
      y: L[1],
      dx: 0,
      dy: 0,
      dispatch: D
    }), B)) != null)
      return C = m.x - L[0] || 0, V = m.y - L[1] || 0, function N(x, F, H) {
        var q = L, U;
        switch (x) {
          case "start":
            o[A] = N, U = a++;
            break;
          case "end":
            delete o[A], --a;
          case "drag":
            L = Ru(H || F, S), U = a;
            break;
        }
        D.call(
          x,
          b,
          new ss(x, {
            sourceEvent: F,
            subject: m,
            target: h,
            identifier: A,
            active: U,
            x: L[0] + C,
            y: L[1] + V,
            dx: L[0] - q[0],
            dy: L[1] - q[1],
            dispatch: D
          }),
          B
        );
      };
  }
  return h.filter = function(b) {
    return arguments.length ? (e = typeof b == "function" ? b : Ko(!!b), h) : e;
  }, h.container = function(b) {
    return arguments.length ? (t = typeof b == "function" ? b : Ko(b), h) : t;
  }, h.subject = function(b) {
    return arguments.length ? (n = typeof b == "function" ? b : Ko(b), h) : n;
  }, h.touchable = function(b) {
    return arguments.length ? (i = typeof b == "function" ? b : Ko(!!b), h) : i;
  }, h.on = function() {
    var b = r.on.apply(r, arguments);
    return b === r ? h : b;
  }, h.clickDistance = function(b) {
    return arguments.length ? (d = (b = +b) * b, h) : Math.sqrt(d);
  }, h;
}
var hn = /* @__PURE__ */ ((e) => (e.Line = "line", e.Handle = "handle", e))(hn || {});
function O$({ width: e, prevWidth: t, height: n, prevHeight: i, invertX: o, invertY: r }) {
  const a = e - t, s = n - i, l = [a > 0 ? 1 : a < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
  return a && o && (l[0] = l[0] * -1), s && r && (l[1] = l[1] * -1), l;
}
const R$ = {
  [hn.Line]: "right",
  [hn.Handle]: "bottom-right"
}, D$ = {
  [hn.Line]: "borderColor",
  [hn.Handle]: "backgroundColor"
}, P$ = {
  name: "ResizeControl",
  compatConfig: { MODE: 3 }
}, Pu = /* @__PURE__ */ we({
  ...P$,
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
    }, { findNode: r, emits: a, viewport: s, noDragClassName: l } = Pe(), c = Uf(), u = j();
    let d = o, h = i;
    const p = Ne(() => n.position ?? R$[n.variant]), v = W(() => p.value.split("-")), y = Ne(() => n.color ? { [D$[n.variant]]: n.color } : {}), g = Ne(() => n.variant === hn.Handle), _ = W(() => g.value && n.autoScale ? `${Math.max(1 / s.value.zoom, 1)}` : void 0);
    return _d((k) => {
      if (!u.value || !n.nodeId)
        return;
      const w = wo(u.value), b = p.value.includes("right") || p.value.includes("left"), S = p.value.includes("bottom") || p.value.includes("top"), I = p.value.includes("left"), B = p.value.includes("top"), A = M$().on("start", (T) => {
        const D = r(n.nodeId), { xSnapped: L, ySnapped: C } = c(T);
        h = {
          width: D?.dimensions.width ?? 0,
          height: D?.dimensions.height ?? 0,
          x: D?.position.x ?? 0,
          y: D?.position.y ?? 0
        }, d = {
          ...h,
          pointerX: L,
          pointerY: C,
          aspectRatio: h.width / h.height
        }, t("resizeStart", { event: T, params: h });
      }).on("drag", (T) => {
        var D;
        const { xSnapped: L, ySnapped: C } = c(T), V = r(n.nodeId);
        if (V) {
          const m = [], {
            pointerX: N,
            pointerY: x,
            width: F,
            height: H,
            x: q,
            y: U,
            aspectRatio: ne
          } = d, { x: ue, y: G, width: Q, height: K } = h, X = Math.floor(b ? L - N : 0), oe = Math.floor(S ? C - x : 0);
          let le = Bt(F + (I ? -X : X), n.minWidth, n.maxWidth), fe = Bt(H + (B ? -oe : oe), n.minHeight, n.maxHeight);
          if (n.keepAspectRatio) {
            const M = le / fe;
            let R = ne;
            typeof n.keepAspectRatio == "number" && M !== n.keepAspectRatio && (R = n.keepAspectRatio);
            const Y = b && S, ee = b && !S, re = S && !b;
            le = M <= R && Y || re ? fe * R : le, fe = M > R && Y || ee ? le / R : fe, le >= n.maxWidth ? (le = n.maxWidth, fe = n.maxWidth / R) : le <= n.minWidth && (le = n.minWidth, fe = n.minWidth / R), fe >= n.maxHeight ? (fe = n.maxHeight, le = n.maxHeight * R) : fe <= n.minHeight && (fe = n.minHeight, le = n.minHeight * R);
          }
          const _e = le !== Q, Se = fe !== K;
          if (I || B) {
            const M = I ? q - (le - F) : q, R = B ? U - (fe - H) : U, Y = M !== ue && _e, ee = R !== G && Se;
            if (Y || ee) {
              const re = {
                id: V.id,
                type: "position",
                from: V.position,
                position: {
                  x: Y ? M : ue,
                  y: ee ? R : G
                }
              };
              m.push(re), h.x = re.position.x, h.y = re.position.y;
            }
          }
          if (n.nodeId && (_e || Se)) {
            const M = {
              id: n.nodeId,
              type: "dimensions",
              updateStyle: !0,
              resizing: !0,
              dimensions: {
                width: le,
                height: fe
              }
            };
            m.push(M), h.width = le, h.height = fe;
          }
          if (m.length === 0)
            return;
          const me = O$({
            width: h.width,
            prevWidth: Q,
            height: h.height,
            prevHeight: K,
            invertX: I,
            invertY: B
          }), ge = { ...h, direction: me };
          if (((D = n.shouldResize) == null ? void 0 : D.call(n, T, ge)) === !1)
            return;
          t("resize", { event: T, params: ge }), a.nodesChange(m);
        }
      }).on("end", (T) => {
        if (n.nodeId) {
          const D = {
            id: n.nodeId,
            type: "dimensions",
            resizing: !1
          };
          t("resizeEnd", { event: T, params: h }), a.nodesChange([D]);
        }
      });
      w.call(A), k(() => {
        w.on(".drag", null);
      });
    }), (k, w) => ($(), O("div", {
      ref_key: "resizeControlRef",
      ref: u,
      class: Ie(["vue-flow__resize-control", [...v.value, k.variant, f(l)]]),
      style: qe({
        ...y.value,
        scale: _.value
      })
    }, [
      ze(k.$slots, "default")
    ], 6));
  }
}), L$ = {
  name: "NodeResizer",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, mh = /* @__PURE__ */ we({
  ...L$,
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
    const n = e, { findNode: i, emits: o } = Pe(), r = ["top-left", "top-right", "bottom-left", "bottom-right"], a = ["top", "right", "bottom", "left"], s = Ht(js, null), l = Ne(() => typeof n.nodeId == "string" ? n.nodeId : s), c = W(() => i(l.value));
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
        const y = c.value;
        if (y && v) {
          const g = {
            id: y.id,
            type: "dimensions",
            updateStyle: !0,
            dimensions: {
              width: y.dimensions.width,
              height: y.dimensions.height
            }
          };
          u && y.dimensions.width < u && (g.dimensions.width = u), d && y.dimensions.height < d && (g.dimensions.height = d), h && y.dimensions.width > h && (g.dimensions.width = h), p && y.dimensions.height > p && (g.dimensions.height = p), (g.dimensions.width !== y.dimensions.width || g.dimensions.height !== y.dimensions.height) && o.nodesChange([g]);
        }
      },
      { flush: "post", immediate: !0 }
    ), (u, d) => u.isVisible ? ($(), O(de, { key: 0 }, [
      ($(), O(de, null, Re(a, (h) => z(Pu, {
        key: h,
        class: Ie(u.lineClassName),
        style: qe(u.lineStyle),
        "node-id": l.value,
        position: h,
        variant: f(hn).Line,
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
      ($(), O(de, null, Re(r, (h) => z(Pu, {
        key: h,
        class: Ie(u.handleClassName),
        style: qe(u.handleStyle),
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
}), Js = [
  { key: "amber", hue: "var(--wf-amber)" },
  { key: "teal", hue: "var(--wf-teal)" },
  { key: "blue", hue: "var(--wf-blue)" },
  { key: "violet", hue: "var(--wf-violet)" },
  { key: "rose", hue: "var(--wf-rose)" },
  { key: "slate", hue: "var(--wf-muted)" }
];
function V$(e) {
  return Js.find((t) => t.key === e)?.hue || "var(--wf-amber)";
}
function Qs(e) {
  return `wf-note--${Js.find((n) => n.key === e)?.key || "amber"}`;
}
const gh = 200, yh = 120, wh = "wfPersistNoteSize";
function bh(e, t) {
  const n = W(() => V$(t().color)), i = Ht(wh, null);
  function o(r) {
    const a = r.params;
    i?.(e, a.x, a.y, a.width, a.height);
  }
  return { hue: n, onResizeEnd: o };
}
const z$ = ["source"], B$ = {
  key: 1,
  class: "wf-note-empty"
}, _h = /* @__PURE__ */ we({
  __name: "NoteNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = bh(t.id, () => t.data);
    return Ue(() => {
      Zi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (o, r) => ($(), O(de, null, [
      z(f(mh), {
        "min-width": f(gh),
        "min-height": f(yh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      E("div", {
        class: Ie(["wf-note", [e.selected && "wf-note--selected", f(Qs)(e.data.color)]])
      }, [
        t.data.text ? ($(), O("wc-render-markdown", {
          key: 0,
          class: "wf-note-md",
          source: t.data.text
        }, null, 8, z$)) : ($(), O("div", B$, "Empty note — write markdown in the panel"))
      ], 2)
    ], 64));
  }
}), F$ = { class: "wf-frame-title" }, kh = /* @__PURE__ */ we({
  __name: "FrameNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, { hue: n, onResizeEnd: i } = bh(t.id, () => t.data), o = W(() => (t.data.text || "").split(`
`)[0]?.trim() || "");
    return (r, a) => ($(), O(de, null, [
      z(f(mh), {
        "min-width": f(gh),
        "min-height": f(yh),
        "is-visible": !!e.selected,
        color: f(n),
        onResizeEnd: f(i)
      }, null, 8, ["min-width", "min-height", "is-visible", "color", "onResizeEnd"]),
      E("div", {
        class: Ie(["wf-frame", [e.selected && "wf-frame--selected", f(Qs)(e.data.color)]])
      }, [
        E("div", F$, Z(o.value || "Frame"), 1)
      ], 2)
    ], 64));
  }
}), H$ = { class: "wf-container-head" }, q$ = { class: "wf-container-kind" }, U$ = {
  key: 0,
  class: "wf-container-label"
}, Eh = /* @__PURE__ */ we({
  __name: "ContainerNode",
  props: {
    data: {}
  },
  setup(e) {
    return (t, n) => ($(), O("div", {
      class: Ie(["wf-container", `wf-container--${e.data.kind}`])
    }, [
      E("div", H$, [
        z(f(ae), {
          icon: e.data.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        E("span", q$, Z(e.data.kind === "cycle" ? "Loop" : "For each"), 1),
        e.data.label ? ($(), O("span", U$, Z(e.data.label), 1)) : J("", !0)
      ])
    ], 2));
  }
});
function W$(e, t, n, i, o, r, a = 1) {
  const s = n - e, l = i - t, c = Math.max(Math.hypot(s, l), 1);
  let u = -l / c, d = s / c;
  d > 0 && (u = -u, d = -d);
  const h = 48 / Math.max(a, 0.1);
  return {
    x: e + s * 0.35 + u * h,
    y: t + l * 0.35 + d * h
  };
}
const Y$ = ["title"], xh = /* @__PURE__ */ we({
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
    const t = e, { getViewport: n } = Pe(), i = W(() => Xs({
      sourceX: t.sourceX,
      sourceY: t.sourceY,
      sourcePosition: t.sourcePosition || ye.Bottom,
      targetX: t.targetX,
      targetY: t.targetY,
      targetPosition: t.targetPosition || ye.Top,
      curvature: t.curvature
    })), o = W(() => t.data?.unmappedRequired?.length || 0), r = W(() => t.data?.contractUnavailable === !0), a = W(() => W$(
      t.sourceX,
      t.sourceY,
      t.targetX,
      t.targetY,
      i.value[1],
      i.value[2],
      n().zoom
    ));
    return (s, l) => ($(), O(de, null, [
      z(f(Io), {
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
      o.value || r.value ? ($(), se(f(hE), { key: 0 }, {
        default: ie(() => [
          E("span", {
            class: Ie(["wf-edge-completeness-badge", r.value && "is-contract-unavailable"]),
            title: r.value ? "This step’s input fields are unavailable" : `${o.value} required field${o.value === 1 ? "" : "s"} need mapping`,
            style: qe({ transform: `translate(-50%, -50%) translate(${a.value.x}px, ${a.value.y}px)` })
          }, Z(r.value ? "!" : o.value), 15, Y$)
        ]),
        _: 1
      })) : J("", !0)
    ], 64));
  }
});
function ct(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function zn(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return ct(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return ct(e);
}
function el(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && t.length && typeof t[0] == "string" ? t[0] : ct(e.properties) ? "object" : "any";
}
function $h(e, t, n, i, o) {
  const r = ct(e.properties);
  if (!r) return [];
  const a = [];
  for (const [s, l] of Object.entries(r)) {
    const c = ct(l) || {}, u = n ? `${n}.${s}` : s, d = el(c), h = d === "object" && ct(c.properties) && i + 1 < o ? $h(c, t, u, i + 1, o) : [];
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
function Sh(e, t = "output", n = 4) {
  const i = zn(e);
  return i ? $h(i, t, "", 0, n) : [];
}
function G$(e, t = "output") {
  const n = zn(e);
  if (!n || ct(n.properties)) return null;
  const i = el(n);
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
function To(e) {
  const t = zn(e);
  if (!t) return [];
  const n = ct(t.properties);
  if (!n) return [];
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = [];
  for (const [r, a] of Object.entries(n)) {
    const s = ct(a) || {};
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
function j$(e, t) {
  const n = e ?? "";
  if (t === "number" || t === "integer") {
    const i = Number(n);
    return Number.isFinite(i) && n.trim() !== "" ? String(i) : "0";
  }
  return t === "boolean" ? n === "true" || n === "1" ? "true" : "false" : JSON.stringify(String(n));
}
function Ch(e) {
  return e.mode === "skip" ? null : e.mode === "expr" ? (e.value || "").trim() || null : (e.value ?? "") === "" ? null : j$(e.value, e.type);
}
function ls(e) {
  const t = [];
  for (const n of e) {
    if (!n.key) continue;
    const i = Ch(n);
    i !== null && t.push(`${n.key}: ${i}`);
  }
  return t.length ? `{ ${t.join(", ")} }` : "";
}
function X$(e) {
  return e.map((t) => ({ key: t.key, mode: t.required ? "static" : "skip", value: "", type: t.type }));
}
function tl(e, t) {
  const n = new Map(t.map((o) => [o.key, o])), i = [];
  for (const o of e) {
    if (!o.required) continue;
    const r = n.get(o.key);
    (!r || Ch(r) === null) && i.push(o.title || o.key);
  }
  return i;
}
function K$(e, t) {
  const n = tl(e, t);
  return n.length ? `${n.length} required field${n.length === 1 ? "" : "s"} unmapped` : "";
}
function Nh(e, t, n = "output") {
  const i = zn(e), o = i ? ct(i.properties) : null;
  if (!o) return [];
  const r = [];
  for (const a of To(t)) {
    const s = ct(o[a.key]);
    if (!s) continue;
    const l = el(s), c = a.type || "any";
    nl(l, c) && r.push({ key: a.key, mode: "expr", value: `${n}.${a.key}`, type: a.type });
  }
  return r;
}
function nl(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return !!(n.has(e) && n.has(t) || e === "any" || t === "any");
}
function Z$(e, t) {
  return !e || !t || e === "any" || t === "any" ? "neutral" : nl(e, t) ? "ok" : "mismatch";
}
function ol(e) {
  const t = (i) => {
    const o = i.trim();
    return !o || o === "input" || o === "output" ? "" : o;
  };
  if (typeof e == "string") return t(e);
  const n = ct(e);
  return n && typeof n.expr == "string" ? t(n.expr) : "";
}
function J$(e, t, n) {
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
function Q$(e, t) {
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
function eS(e) {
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
function Ih(e) {
  const t = (e || "").trim();
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const n = t.slice(1, -1).trim();
  if (!n) return [];
  const i = Q$(n, ",");
  if (i === null) return null;
  const o = [];
  for (const r of i) {
    const a = r.trim();
    if (!a) continue;
    const s = eS(a);
    if (s < 0) return null;
    let l = a.slice(0, s).trim();
    const c = a.slice(s + 1).trim();
    if (!c || ((l.startsWith('"') && l.endsWith('"') || l.startsWith("'") && l.endsWith("'")) && (l = l.slice(1, -1)), !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(l))) return null;
    o.push({ key: l, rhs: c });
  }
  return o;
}
function us(e, t) {
  const n = To(e), i = X$(n), o = (t || "").trim();
  if (!o) return { rows: i, raw: "" };
  const r = Ih(o);
  if (!r) return { rows: i, raw: o };
  if (n.length) {
    const a = new Set(n.map((c) => c.key));
    if (r.some((c) => !a.has(c.key))) return { rows: i, raw: o };
    const s = new Map(r.map((c) => [c.key, c.rhs]));
    return { rows: i.map((c) => s.has(c.key) ? { key: c.key, mode: "expr", value: s.get(c.key), type: c.type } : c), raw: "" };
  }
  return { rows: r.map((a) => ({ key: a.key, mode: "expr", value: a.rhs })), raw: "" };
}
const Lu = 500, tS = new Set(Object.values(Ud));
function Ah(e) {
  const t = ol(e);
  return t ? J$(t, "input", "output") : "";
}
function Th() {
  return { nodes: {}, edges: {}, notes: {}, positions: {}, viewport: null, direction: "TB", params: {}, labels: [], headSeq: 0, definitionEditSeq: 0, canUndo: !1, canRedo: !1 };
}
function ut(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Xe(e, t = 0) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
const nS = /* @__PURE__ */ new Set([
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
function oS(e) {
  return typeof e == "string" && nS.has(e) ? e : null;
}
function Mh(e) {
  const t = ut(e), n = Th();
  for (const a of Array.isArray(t.nodes) ? t.nodes : []) {
    const s = Oh(ut(a));
    s && (n.nodes[s.id] = s);
  }
  for (const a of Array.isArray(t.edges) ? t.edges : []) {
    const s = Rh(ut(a));
    s && (n.edges[s.id] = s);
  }
  for (const a of Array.isArray(t.notes) ? t.notes : []) {
    const s = Dh(ut(a));
    s && (n.notes[s.id] = s);
  }
  const i = ut(t.layout), o = ut(i.positions ?? t.layout);
  for (const [a, s] of Object.entries(o)) {
    const l = ut(s);
    "x" in l && "y" in l && (n.positions[a] = Ph(l));
  }
  const r = ut(t.viewport ?? i.viewport);
  return ("zoom" in r || "x" in r && "y" in r) && (n.viewport = { x: Xe(r.x), y: Xe(r.y), zoom: Xe(r.zoom, 1) }), n.direction = i.direction === "LR" ? "LR" : "TB", n.params = ut(t.params), n.labels = Array.isArray(t.labels) ? t.labels.filter((a) => typeof a == "string") : [], n.headSeq = Xe(t.head_seq), n.definitionEditSeq = Xe(t.definition_edit_seq), n.canUndo = t.can_undo === !0, n.canRedo = t.can_redo === !0, n;
}
function Oh(e) {
  const t = String(e.id || ""), n = oS(e.kind);
  if (!t || !n) return null;
  const i = { id: t, kind: n, title: String(e.title ?? "Step") };
  e.ref != null && (i.ref = String(e.ref)), e.ref_label != null && (i.ref_label = String(e.ref_label)), e.config != null && (i.config = ut(e.config));
  for (const o of Ds)
    e[o] !== void 0 && e[o] !== !1 && (i[o] = e[o]);
  return e.input_schema !== void 0 && (i.input_schema = e.input_schema), e.output_schema !== void 0 && (i.output_schema = e.output_schema), e.config_schema !== void 0 && (i.config_schema = e.config_schema), e.icon != null && (i.icon = String(e.icon)), e.pinned != null && (i.pinned = e.pinned === !0), e.deletable != null && (i.deletable = e.deletable === !0), e.boundary != null && typeof e.boundary == "object" && (i.boundary = e.boundary), e.child_interface != null && typeof e.child_interface == "object" && (i.child_interface = e.child_interface), Array.isArray(e.ports) && (i.ports = e.ports), i;
}
function Rh(e) {
  const t = String(e.id || ""), n = String(e.source_id || ""), i = String(e.target_id || "");
  if (!t || !n || !i) return null;
  const o = { id: t, source_id: n, target_id: i };
  return e.source_port != null && (o.source_port = String(e.source_port)), e.target_port != null && (o.target_port = String(e.target_port)), e.transform != null && (o.transform = Ah(e.transform)), o;
}
function Dh(e) {
  const t = String(e.id || "");
  if (!t) return null;
  const n = { id: t, text: String(e.body ?? "") };
  return e.kind === "frame" ? n.kind = "frame" : e.kind === "note" && (n.kind = "note"), e.width != null && (n.width = Xe(e.width)), e.height != null && (n.height = Xe(e.height)), e.color != null && e.color !== "" && (n.color = String(e.color)), n;
}
function Ph(e) {
  const t = { x: Xe(e.x), y: Xe(e.y) };
  return e.width != null && (t.width = Xe(e.width)), e.height != null && (t.height = Xe(e.height)), t;
}
function cs(e, t) {
  const n = ut(t.body);
  switch (t.type) {
    case Te.NODE_ADDED: {
      const i = Oh(n);
      return i ? (e.nodes = { ...e.nodes, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Te.NODE_UPDATED: {
      const i = String(n.id || ""), o = e.nodes[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const a of ["kind", "title", "ref", "ref_label", "config", "input_schema", "output_schema", "config_schema", "icon", "pinned", "deletable", "boundary", "child_interface", "ports"])
        a in n && (r[a] = n[a]);
      for (const a of Ds)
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
      const i = Rh(n);
      return i ? (e.edges = { ...e.edges, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Te.EDGE_UPDATED: {
      const i = String(n.id || ""), o = e.edges[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      for (const a of ["source_id", "target_id", "source_port", "target_port"])
        a in n && (r[a] = n[a]);
      return "transform" in n && (r.transform = Ah(n.transform)), e.edges = { ...e.edges, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
    }
    case Te.EDGE_REMOVED: {
      const i = String(n.id || "");
      if (!e.edges[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.edges };
      return delete o[i], e.edges = o, { changed: !0, unknown: !1 };
    }
    case Te.NOTE_ADDED: {
      const i = Dh(n);
      return i ? (e.notes = { ...e.notes, [i.id]: i }, { changed: !0, unknown: !1 }) : { changed: !1, unknown: !1 };
    }
    case Te.NOTE_UPDATED: {
      const i = String(n.id || ""), o = e.notes[i];
      if (!o) return { changed: !1, unknown: !1 };
      const r = {};
      return "body" in n ? r.text = String(n.body ?? "") : "text" in n && (r.text = String(n.text ?? "")), (n.kind === "frame" || n.kind === "note") && (r.kind = n.kind), "width" in n && (r.width = Xe(n.width)), "height" in n && (r.height = Xe(n.height)), "color" in n && (r.color = String(n.color ?? "")), e.notes = { ...e.notes, [i]: { ...o, ...r } }, { changed: !0, unknown: !1 };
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
      const o = e.positions[i], r = Ph(n);
      return o && (r.width == null && o.width != null && (r.width = o.width), r.height == null && o.height != null && (r.height = o.height)), e.positions = { ...e.positions, [i]: r }, { changed: !0, unknown: !1 };
    }
    case Te.LAYOUT_POSITION_CLEARED: {
      const i = String(n.node_id || "");
      if (!e.positions[i]) return { changed: !1, unknown: !1 };
      const o = { ...e.positions };
      return delete o[i], e.positions = o, { changed: !0, unknown: !1 };
    }
    case Te.LAYOUT_VIEWPORT_SET:
      return e.viewport = { x: Xe(n.x), y: Xe(n.y), zoom: Xe(n.zoom, 1) }, { changed: !0, unknown: !1 };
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
function zi(e, t) {
  for (const n of t) cs(e, { type: Ud[n.type], body: n.body });
}
class iS {
  doc = Th();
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
      for (const t of this.pending.values()) zi(this.doc, t);
      this.pending.size || (this.confirmed = null);
    }
  }
  // Reset to a freshly fetched /state snapshot. Everything at or below head_seq is,
  // by definition, already reflected.
  reset(t) {
    this.doc = Mh(t), this.lastAppliedSeq = this.doc.headSeq, this.echoes = [], this.historySeq = this.doc.headSeq, this.confirmed = this.pending.size ? this.doc : null, this.projectPending();
  }
  // Record that the local user just committed a node to (x, y), so the matching
  // broadcast echo is suppressed. Coordinates are rounded to match the command.
  recordLayoutEcho(t, n, i, o = Date.now()) {
    this.echoes.push({ nodeId: t, x: Math.round(n), y: Math.round(i), ts: o });
  }
  pruneEchoes(t) {
    this.echoes.length && (this.echoes = this.echoes.filter((n) => t - n.ts <= Lu));
  }
  matchEcho(t, n, i, o) {
    const r = this.echoes.findIndex(
      (a) => a.nodeId === t && a.x === Math.round(n) && a.y === Math.round(i) && o - a.ts <= Lu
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
        const u = ut(l.body), d = String(u.node_id || "");
        if (d && this.matchEcho(d, Xe(u.x), Xe(u.y), i)) {
          this.confirmed && cs(this.doc, l), this.lastAppliedSeq = l.seq, l.seq > this.doc.headSeq && (this.doc.headSeq = l.seq), l.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = l.seq);
          continue;
        }
      }
      const c = cs(this.doc, l);
      this.lastAppliedSeq = l.seq, l.seq > this.doc.headSeq && (this.doc.headSeq = l.seq), tS.has(l.type) && l.seq > this.doc.definitionEditSeq && (this.doc.definitionEditSeq = l.seq), c.unknown || l.type === Te.VERSION_PUBLISHED || l.type === Te.VERSION_RESTORED ? a = !0 : c.changed && (r.push(l), s = !0);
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
function _o(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((r, a) => _o(r, t[a]));
  const n = e, i = t, o = Object.keys(n);
  return o.length === Object.keys(i).length && o.every((r) => Object.hasOwn(i, r) && _o(n[r], i[r]));
}
function Vu(e) {
  const t = e.length === 1 ? e[0] : null;
  return t?.type === "node.update" && typeof t.body.id == "string" ? t.body.id : null;
}
function rS({ engine: e, request: t, rebuild: n, recover: i, checkpoint: o }) {
  const r = [];
  let a = null, s = null, l = !1;
  const c = () => o?.([...a ? [a.commands] : [], ...r.map((y) => y.commands)]);
  async function u() {
    for (; r.length; ) {
      const y = r.shift();
      a = y;
      try {
        c(), e.applyResponse(await t(y.commands), Date.now(), y.stage), y.resolve(), a = null, c(), n();
      } catch (g) {
        l = !0, r.unshift(y), a = null, await i(g);
        for (const _ of r) _.resolve();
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
  const v = Object.assign((y, g = !1) => {
    if (!y.length) return Promise.resolve();
    const _ = Vu(y);
    let k;
    if (_) {
      for (let w = r.length - 1; w >= 0; w--) {
        const b = Vu(r[w].commands);
        if (!b) break;
        if (b === _) {
          k = r[w];
          break;
        }
      }
      if (!k && !r.length && a && _o(a.commands, y)) return a.done;
    }
    if (k) {
      const w = [{ ...y[0], body: { ...k.commands[0].body, ...y[0].body } }];
      if (_o(k.commands, w)) return k.done;
      e.rejectCommands(k.stage), k.commands = w, k.stage = e.stageCommands(w);
    } else {
      let w;
      const b = new Promise((S) => {
        w = S;
      });
      k = { commands: y, stage: e.stageCommands(y), done: b, resolve: w }, r.push(k);
    }
    try {
      c();
    } catch (w) {
      return l = !0, i(w).then(() => {
        for (const b of r) b.resolve();
      }), k.done;
    }
    return n(g), l ? k.resolve() : d(), k.done;
  }, { flush: async () => {
    do
      if (!await d()) return !1;
    while (a || r.length);
    return !0;
  }, pending: !1 });
  return Object.defineProperty(v, "pending", { get: () => !!a || r.length > 0 }), v;
}
function zu(e) {
  const t = [];
  for (const n of e) {
    const i = n.length === 1 ? n[0] : null;
    let o = !1;
    if (i?.type === De.NODE_UPDATE)
      for (let r = t.length - 1; r >= 0; r--) {
        const a = t[r].length === 1 ? t[r][0] : null;
        if (a?.type !== De.NODE_UPDATE) break;
        if (a.body.id === i.body.id) {
          t[r] = [{ ...i, body: { ...a.body, ...i.body } }], o = !0;
          break;
        }
      }
    o || t.push(n);
  }
  return t;
}
const aS = new Set(Object.values(De));
function sS(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.type == "string" && aS.has(t.type) && !!t.body && typeof t.body == "object" && !Array.isArray(t.body);
}
class lS {
  constructor(t, n, i) {
    this.storage = i, this.key = `kickside.workflow-edits.v1:${encodeURIComponent(t)}:${encodeURIComponent(n)}`;
  }
  key;
  write(t) {
    t.length ? this.storage.setItem(this.key, JSON.stringify(zu(t))) : this.storage.removeItem(this.key);
  }
  read(t) {
    const n = JSON.parse(this.storage.getItem(this.key) ?? "[]");
    if (!Array.isArray(n) || !n.every((o) => Array.isArray(o) && o.every(sS)))
      throw new Error("Invalid pending Workflow edits. The recovery record has been retained.");
    const i = JSON.parse(JSON.stringify(t));
    return zu(n).flatMap((o) => {
      const r = o.filter((s) => {
        const l = String(s.body.id || "");
        return s.type === De.NODE_ADD ? !i.nodes[l] : s.type === De.EDGE_ADD ? !i.edges[l] : s.type === De.NOTE_ADD ? !i.notes[l] : !0;
      }), a = JSON.parse(JSON.stringify(i));
      return zi(i, r), _o(a, i) ? [] : [r];
    });
  }
}
const Bi = /* @__PURE__ */ new Map();
async function uS(e) {
  const t = Bi.get(e);
  t && await t.flush();
}
function cS(e, t) {
  Bi.set(e, t);
}
function dS(e, t) {
  const n = () => {
    e.flush();
  }, i = () => {
    document.visibilityState === "hidden" && n();
  };
  Ue(() => {
    window.addEventListener("pagehide", n), document.addEventListener("visibilitychange", i);
  }), Qe(() => {
    window.removeEventListener("pagehide", n), document.removeEventListener("visibilitychange", i), e.flush().then(() => {
      Bi.get(t()) === e && Bi.delete(t());
    });
  });
}
function Lh(e) {
  const t = e.trim();
  return !t || /\s/.test(t) ? !1 : t.includes(":") ? !0 : /^[a-z0-9_-]+(\.[a-z0-9_-]+){2,}$/i.test(t);
}
function fS(e) {
  const t = e.split(":").pop() || e, n = t.split(".").pop() || t;
  return n.split("/").pop() || n;
}
function il(e) {
  return e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().split(" ").map((t) => t && t[0].toUpperCase() + t.slice(1)).join(" ");
}
function Je(e, t) {
  const n = (e || "").trim();
  if (n && !Lh(n)) return n;
  const i = n || (t || "").trim();
  return i ? il(fS(i)) || i : "";
}
function Bu(e) {
  return !!e && (typeof e.type == "string" || !!e.properties && typeof e.properties == "object");
}
function rl(e, t) {
  const n = Dl(e), i = Dl(t);
  if (!Bu(n) || !Bu(i)) return { status: "neutral" };
  const o = n.type, r = i.type;
  if (o && r && !sg(o, r))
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
function hS(e, t) {
  return rl(e, t).status === "error" ? "needs-mapping" : "ok";
}
const Vh = /* @__PURE__ */ new Set(["out-bottom", "out-right", "in-top", "in-left"]);
function Fu(e) {
  return !!e && Vh.has(e);
}
function kn(e) {
  const t = e || void 0;
  return t && !Vh.has(t) ? t : void 0;
}
function zh(e, t) {
  if (!e.source || !e.target || e.source === e.target) return !1;
  const n = kn(e.sourceHandle), i = kn(e.targetHandle);
  return !t.some((o) => !(e.id != null && o.id === e.id) && o.source_id === e.source && o.target_id === e.target && kn(o.source_port) === n && kn(o.target_port) === i);
}
function pS(e, t, n) {
  const i = To(t), o = i.filter((u) => u.required).map((u) => u.title || u.key);
  if (!o.length) return { required: o, unmappedRequired: [] };
  const r = ol(e.transform), a = us(t, r), s = r.trim() ? [] : Nh(n, t), l = new Map(s.map((u) => [u.key, u])), c = a.rows.map((u) => l.get(u.key) || u);
  return {
    required: o,
    unmappedRequired: a.raw ? [] : tl(i, c)
  };
}
function vS(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Fr, Hu;
function al() {
  if (Hu) return Fr;
  Hu = 1;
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
      Object.entries(this._nodes).forEach(function([y, g]) {
        u(y) && d.setNode(y, g);
      }), Object.values(this._edgeObjs).forEach(function(y) {
        d.hasNode(y.v) && d.hasNode(y.w) && d.setEdge(y, h.edge(y));
      });
      var p = {};
      function v(y) {
        var g = h.parent(y);
        return g === void 0 || d.hasNode(g) ? (p[y] = g, g) : g in p ? p[g] : v(g);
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
      var g = a(this._isDirected, u, d, h);
      if (Object.hasOwn(this._edgeLabels, g))
        return v && (this._edgeLabels[g] = p), this;
      if (h !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[g] = v ? p : this._defaultEdgeLabelFn(u, d, h);
      var _ = s(this._isDirected, u, d, h);
      return u = _.v, d = _.w, Object.freeze(_), this._edgeObjs[g] = _, o(this._preds[d], u), o(this._sucs[u], d), this._in[d][g] = _, this._out[u][g] = _, this._edgeCount++, this;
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
    var g = { v: p, w: v };
    return h && (g.name = h), g;
  }
  function l(c, u) {
    return a(c, u.v, u.w, u.name);
  }
  return Fr = i, Fr;
}
var Hr, qu;
function mS() {
  return qu || (qu = 1, Hr = "2.2.4"), Hr;
}
var qr, Uu;
function gS() {
  return Uu || (Uu = 1, qr = {
    Graph: al(),
    version: mS()
  }), qr;
}
var Ur, Wu;
function yS() {
  if (Wu) return Ur;
  Wu = 1;
  var e = al();
  Ur = {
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
  return Ur;
}
var Wr, Yu;
function wS() {
  if (Yu) return Wr;
  Yu = 1, Wr = e;
  function e(t) {
    var n = {}, i = [], o;
    function r(a) {
      Object.hasOwn(n, a) || (n[a] = !0, o.push(a), t.successors(a).forEach(r), t.predecessors(a).forEach(r));
    }
    return t.nodes().forEach(function(a) {
      o = [], r(a), o.length && i.push(o);
    }), i;
  }
  return Wr;
}
var Yr, Gu;
function Bh() {
  if (Gu) return Yr;
  Gu = 1;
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
  return Yr = e, Yr;
}
var Gr, ju;
function Fh() {
  if (ju) return Gr;
  ju = 1;
  var e = Bh();
  Gr = n;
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
      var v = p.v !== u ? p.v : p.w, y = l[v], g = a(p), _ = d.distance + g;
      if (g < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + p + " Weight: " + g);
      _ < y.distance && (y.distance = _, y.predecessor = u, c.decrease(v, _));
    };
    for (o.nodes().forEach(function(p) {
      var v = p === r ? 0 : Number.POSITIVE_INFINITY;
      l[p] = { distance: v }, c.add(p, v);
    }); c.size() > 0 && (u = c.removeMin(), d = l[u], d.distance !== Number.POSITIVE_INFINITY); )
      s(u).forEach(h);
    return l;
  }
  return Gr;
}
var jr, Xu;
function bS() {
  if (Xu) return jr;
  Xu = 1;
  var e = Fh();
  jr = t;
  function t(n, i, o) {
    return n.nodes().reduce(function(r, a) {
      return r[a] = e(n, a, i, o), r;
    }, {});
  }
  return jr;
}
var Xr, Ku;
function Hh() {
  if (Ku) return Xr;
  Ku = 1, Xr = e;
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
  return Xr;
}
var Kr, Zu;
function _S() {
  if (Zu) return Kr;
  Zu = 1;
  var e = Hh();
  Kr = t;
  function t(n) {
    return e(n).filter(function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return Kr;
}
var Zr, Ju;
function kS() {
  if (Ju) return Zr;
  Ju = 1, Zr = t;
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
          var p = d[l], v = c[h], y = d[h], g = p.distance + v.distance;
          g < y.distance && (y.distance = g, y.predecessor = v.predecessor);
        });
      });
    }), a;
  }
  return Zr;
}
var Jr, Qu;
function qh() {
  if (Qu) return Jr;
  Qu = 1;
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
  return Jr = e, e.CycleException = t, Jr;
}
var Qr, ec;
function ES() {
  if (ec) return Qr;
  ec = 1;
  var e = qh();
  Qr = t;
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
  return Qr;
}
var ea, tc;
function Uh() {
  if (tc) return ea;
  tc = 1, ea = e;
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
  return ea;
}
var ta, nc;
function xS() {
  if (nc) return ta;
  nc = 1;
  var e = Uh();
  ta = t;
  function t(n, i) {
    return e(n, i, "post");
  }
  return ta;
}
var na, oc;
function $S() {
  if (oc) return na;
  oc = 1;
  var e = Uh();
  na = t;
  function t(n, i) {
    return e(n, i, "pre");
  }
  return na;
}
var oa, ic;
function SS() {
  if (ic) return oa;
  ic = 1;
  var e = al(), t = Bh();
  oa = n;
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
  return oa;
}
var ia, rc;
function CS() {
  return rc || (rc = 1, ia = {
    components: wS(),
    dijkstra: Fh(),
    dijkstraAll: bS(),
    findCycles: _S(),
    floydWarshall: kS(),
    isAcyclic: ES(),
    postorder: xS(),
    preorder: $S(),
    prim: SS(),
    tarjan: Hh(),
    topsort: qh()
  }), ia;
}
var ra, ac;
function wt() {
  if (ac) return ra;
  ac = 1;
  var e = gS();
  return ra = {
    Graph: e.Graph,
    json: yS(),
    alg: CS(),
    version: e.version
  }, ra;
}
var aa, sc;
function NS() {
  if (sc) return aa;
  sc = 1;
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
  return aa = e, aa;
}
var sa, lc;
function IS() {
  if (lc) return sa;
  lc = 1;
  let e = wt().Graph, t = NS();
  sa = i;
  let n = () => 1;
  function i(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = a(c, u || n);
    return o(d.graph, d.buckets, d.zeroIdx).flatMap((p) => c.outEdges(p.v, p.w));
  }
  function o(c, u, d) {
    let h = [], p = u[u.length - 1], v = u[0], y;
    for (; c.nodeCount(); ) {
      for (; y = v.dequeue(); )
        r(c, u, d, y);
      for (; y = p.dequeue(); )
        r(c, u, d, y);
      if (c.nodeCount()) {
        for (let g = u.length - 2; g > 0; --g)
          if (y = u[g].dequeue(), y) {
            h = h.concat(r(c, u, d, y, !0));
            break;
          }
      }
    }
    return h;
  }
  function r(c, u, d, h, p) {
    let v = p ? [] : void 0;
    return c.inEdges(h.v).forEach((y) => {
      let g = c.edge(y), _ = c.node(y.v);
      p && v.push({ v: y.v, w: y.w }), _.out -= g, s(u, d, _);
    }), c.outEdges(h.v).forEach((y) => {
      let g = c.edge(y), _ = y.w, k = c.node(_);
      k.in -= g, s(u, d, k);
    }), c.removeNode(h.v), v;
  }
  function a(c, u) {
    let d = new e(), h = 0, p = 0;
    c.nodes().forEach((g) => {
      d.setNode(g, { v: g, in: 0, out: 0 });
    }), c.edges().forEach((g) => {
      let _ = d.edge(g.v, g.w) || 0, k = u(g), w = _ + k;
      d.setEdge(g.v, g.w, w), p = Math.max(p, d.node(g.v).out += k), h = Math.max(h, d.node(g.w).in += k);
    });
    let v = l(p + h + 3).map(() => new t()), y = h + 1;
    return d.nodes().forEach((g) => {
      s(v, y, d.node(g));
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
  return sa;
}
var la, uc;
function Ge() {
  if (uc) return la;
  uc = 1;
  let e = wt().Graph;
  la = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: p,
    asNonCompoundGraph: i,
    buildLayerMatrix: s,
    intersectRect: a,
    mapValues: I,
    maxRank: v,
    normalizeRanks: l,
    notime: _,
    partition: y,
    pick: S,
    predecessorWeights: r,
    range: b,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: o,
    time: g,
    uniqueId: w,
    zipObject: B
  };
  function t(A, T, D, L) {
    for (var C = L; A.hasNode(C); )
      C = w(L);
    return D.dummy = T, A.setNode(C, D), C;
  }
  function n(A) {
    let T = new e().setGraph(A.graph());
    return A.nodes().forEach((D) => T.setNode(D, A.node(D))), A.edges().forEach((D) => {
      let L = T.edge(D.v, D.w) || { weight: 0, minlen: 1 }, C = A.edge(D);
      T.setEdge(D.v, D.w, {
        weight: L.weight + C.weight,
        minlen: Math.max(L.minlen, C.minlen)
      });
    }), T;
  }
  function i(A) {
    let T = new e({ multigraph: A.isMultigraph() }).setGraph(A.graph());
    return A.nodes().forEach((D) => {
      A.children(D).length || T.setNode(D, A.node(D));
    }), A.edges().forEach((D) => {
      T.setEdge(D, A.edge(D));
    }), T;
  }
  function o(A) {
    let T = A.nodes().map((D) => {
      let L = {};
      return A.outEdges(D).forEach((C) => {
        L[C.w] = (L[C.w] || 0) + A.edge(C).weight;
      }), L;
    });
    return B(A.nodes(), T);
  }
  function r(A) {
    let T = A.nodes().map((D) => {
      let L = {};
      return A.inEdges(D).forEach((C) => {
        L[C.v] = (L[C.v] || 0) + A.edge(C).weight;
      }), L;
    });
    return B(A.nodes(), T);
  }
  function a(A, T) {
    let D = A.x, L = A.y, C = T.x - D, V = T.y - L, m = A.width / 2, N = A.height / 2;
    if (!C && !V)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let x, F;
    return Math.abs(V) * m > Math.abs(C) * N ? (V < 0 && (N = -N), x = N * C / V, F = N) : (C < 0 && (m = -m), x = m, F = m * V / C), { x: D + x, y: L + F };
  }
  function s(A) {
    let T = b(v(A) + 1).map(() => []);
    return A.nodes().forEach((D) => {
      let L = A.node(D), C = L.rank;
      C !== void 0 && (T[C][L.order] = D);
    }), T;
  }
  function l(A) {
    let T = A.nodes().map((L) => {
      let C = A.node(L).rank;
      return C === void 0 ? Number.MAX_VALUE : C;
    }), D = p(Math.min, T);
    A.nodes().forEach((L) => {
      let C = A.node(L);
      Object.hasOwn(C, "rank") && (C.rank -= D);
    });
  }
  function c(A) {
    let T = A.nodes().map((m) => A.node(m).rank), D = p(Math.min, T), L = [];
    A.nodes().forEach((m) => {
      let N = A.node(m).rank - D;
      L[N] || (L[N] = []), L[N].push(m);
    });
    let C = 0, V = A.graph().nodeRankFactor;
    Array.from(L).forEach((m, N) => {
      m === void 0 && N % V !== 0 ? --C : m !== void 0 && C && m.forEach((x) => A.node(x).rank += C);
    });
  }
  function u(A, T, D, L) {
    let C = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (C.rank = D, C.order = L), t(A, "border", C, T);
  }
  function d(A, T = h) {
    const D = [];
    for (let L = 0; L < A.length; L += T) {
      const C = A.slice(L, L + T);
      D.push(C);
    }
    return D;
  }
  const h = 65535;
  function p(A, T) {
    if (T.length > h) {
      const D = d(T);
      return A.apply(null, D.map((L) => A.apply(null, L)));
    } else
      return A.apply(null, T);
  }
  function v(A) {
    const D = A.nodes().map((L) => {
      let C = A.node(L).rank;
      return C === void 0 ? Number.MIN_VALUE : C;
    });
    return p(Math.max, D);
  }
  function y(A, T) {
    let D = { lhs: [], rhs: [] };
    return A.forEach((L) => {
      T(L) ? D.lhs.push(L) : D.rhs.push(L);
    }), D;
  }
  function g(A, T) {
    let D = Date.now();
    try {
      return T();
    } finally {
      console.log(A + " time: " + (Date.now() - D) + "ms");
    }
  }
  function _(A, T) {
    return T();
  }
  let k = 0;
  function w(A) {
    var T = ++k;
    return A + ("" + T);
  }
  function b(A, T, D = 1) {
    T == null && (T = A, A = 0);
    let L = (V) => V < T;
    D < 0 && (L = (V) => T < V);
    const C = [];
    for (let V = A; L(V); V += D)
      C.push(V);
    return C;
  }
  function S(A, T) {
    const D = {};
    for (const L of T)
      A[L] !== void 0 && (D[L] = A[L]);
    return D;
  }
  function I(A, T) {
    let D = T;
    return typeof T == "string" && (D = (L) => L[T]), Object.entries(A).reduce((L, [C, V]) => (L[C] = D(V, C), L), {});
  }
  function B(A, T) {
    return A.reduce((D, L, C) => (D[L] = T[C], D), {});
  }
  return la;
}
var ua, cc;
function AS() {
  if (cc) return ua;
  cc = 1;
  let e = IS(), t = Ge().uniqueId;
  ua = {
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
  return ua;
}
var ca, dc;
function TS() {
  if (dc) return ca;
  dc = 1;
  let e = Ge();
  ca = {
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
    let p, v, y;
    for (y = 0, ++s; s < c; ++y, ++s)
      d.points = [], v = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: r,
        rank: s
      }, p = e.addDummyNode(o, "edge", v, "_d"), s === h && (v.width = d.width, v.height = d.height, v.dummy = "edge-label", v.labelpos = d.labelpos), o.setEdge(a, p, { weight: d.weight }, u), y === 0 && o.graph().dummyChains.push(p), a = p;
    o.setEdge(a, l, { weight: d.weight }, u);
  }
  function i(o) {
    o.graph().dummyChains.forEach((r) => {
      let a = o.node(r), s = a.edgeLabel, l;
      for (o.setEdge(a.edgeObj, s); a.dummy; )
        l = o.successors(r)[0], o.removeNode(r), s.points.push({ x: a.x, y: a.y }), a.dummy === "edge-label" && (s.x = a.x, s.y = a.y, s.width = a.width, s.height = a.height), r = l, a = o.node(r);
    });
  }
  return ca;
}
var da, fc;
function Fi() {
  if (fc) return da;
  fc = 1;
  const { applyWithChunking: e } = Ge();
  da = {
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
  return da;
}
var fa, hc;
function Wh() {
  if (hc) return fa;
  hc = 1;
  var e = wt().Graph, t = Fi().slack;
  fa = n;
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
  return fa;
}
var ha, pc;
function MS() {
  if (pc) return ha;
  pc = 1;
  var e = Wh(), t = Fi().slack, n = Fi().longestPath, i = wt().alg.preorder, o = wt().alg.postorder, r = Ge().simplify;
  ha = a, a.initLowLimValues = u, a.initCutValues = s, a.calcCutValue = c, a.leaveEdge = h, a.enterEdge = p, a.exchangeEdges = v;
  function a(k) {
    k = r(k), n(k);
    var w = e(k);
    u(w), s(w, k);
    for (var b, S; b = h(w); )
      S = p(w, k, b), v(w, k, b, S);
  }
  function s(k, w) {
    var b = o(k, k.nodes());
    b = b.slice(0, b.length - 1), b.forEach((S) => l(k, w, S));
  }
  function l(k, w, b) {
    var S = k.node(b), I = S.parent;
    k.edge(b, I).cutvalue = c(k, w, b);
  }
  function c(k, w, b) {
    var S = k.node(b), I = S.parent, B = !0, A = w.edge(b, I), T = 0;
    return A || (B = !1, A = w.edge(I, b)), T = A.weight, w.nodeEdges(b).forEach((D) => {
      var L = D.v === b, C = L ? D.w : D.v;
      if (C !== I) {
        var V = L === B, m = w.edge(D).weight;
        if (T += V ? m : -m, g(k, b, C)) {
          var N = k.edge(b, C).cutvalue;
          T += V ? -N : N;
        }
      }
    }), T;
  }
  function u(k, w) {
    arguments.length < 2 && (w = k.nodes()[0]), d(k, {}, 1, w);
  }
  function d(k, w, b, S, I) {
    var B = b, A = k.node(S);
    return w[S] = !0, k.neighbors(S).forEach((T) => {
      Object.hasOwn(w, T) || (b = d(k, w, b, T, S));
    }), A.low = B, A.lim = b++, I ? A.parent = I : delete A.parent, b;
  }
  function h(k) {
    return k.edges().find((w) => k.edge(w).cutvalue < 0);
  }
  function p(k, w, b) {
    var S = b.v, I = b.w;
    w.hasEdge(S, I) || (S = b.w, I = b.v);
    var B = k.node(S), A = k.node(I), T = B, D = !1;
    B.lim > A.lim && (T = A, D = !0);
    var L = w.edges().filter((C) => D === _(k, k.node(C.v), T) && D !== _(k, k.node(C.w), T));
    return L.reduce((C, V) => t(w, V) < t(w, C) ? V : C);
  }
  function v(k, w, b, S) {
    var I = b.v, B = b.w;
    k.removeEdge(I, B), k.setEdge(S.v, S.w, {}), u(k), s(k, w), y(k, w);
  }
  function y(k, w) {
    var b = k.nodes().find((I) => !w.node(I).parent), S = i(k, b);
    S = S.slice(1), S.forEach((I) => {
      var B = k.node(I).parent, A = w.edge(I, B), T = !1;
      A || (A = w.edge(B, I), T = !0), w.node(I).rank = w.node(B).rank + (T ? A.minlen : -A.minlen);
    });
  }
  function g(k, w, b) {
    return k.hasEdge(w, b);
  }
  function _(k, w, b) {
    return b.low <= w.lim && w.lim <= b.lim;
  }
  return ha;
}
var pa, vc;
function OS() {
  if (vc) return pa;
  vc = 1;
  var e = Fi(), t = e.longestPath, n = Wh(), i = MS();
  pa = o;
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
  return pa;
}
var va, mc;
function RS() {
  if (mc) return va;
  mc = 1, va = e;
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
  return va;
}
var ma, gc;
function DS() {
  if (gc) return ma;
  gc = 1;
  let e = Ge();
  ma = {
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
    let v = e.addBorderNode(a, "_bt"), y = e.addBorderNode(a, "_bb"), g = a.node(h);
    a.setParent(v, h), g.borderTop = v, a.setParent(y, h), g.borderBottom = y, p.forEach((_) => {
      n(a, s, l, c, u, d, _);
      let k = a.node(_), w = k.borderTop ? k.borderTop : _, b = k.borderBottom ? k.borderBottom : _, S = k.borderTop ? c : 2 * c, I = w !== b ? 1 : u - d[h] + 1;
      a.setEdge(v, w, {
        weight: S,
        minlen: I,
        nestingEdge: !0
      }), a.setEdge(b, y, {
        weight: S,
        minlen: I,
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
  return ma;
}
var ga, yc;
function PS() {
  if (yc) return ga;
  yc = 1;
  let e = Ge();
  ga = t;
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
  return ga;
}
var ya, wc;
function LS() {
  if (wc) return ya;
  wc = 1, ya = {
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
  return ya;
}
var wa, bc;
function VS() {
  if (bc) return wa;
  bc = 1;
  let e = Ge();
  wa = t;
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
  return wa;
}
var ba, _c;
function zS() {
  if (_c) return ba;
  _c = 1;
  let e = Ge().zipObject;
  ba = t;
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
  return ba;
}
var _a, kc;
function BS() {
  if (kc) return _a;
  kc = 1, _a = e;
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
  return _a;
}
var ka, Ec;
function FS() {
  if (Ec) return ka;
  Ec = 1;
  let e = Ge();
  ka = t;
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
  return ka;
}
var Ea, xc;
function HS() {
  if (xc) return Ea;
  xc = 1;
  let e = Ge();
  Ea = t;
  function t(o, r) {
    let a = e.partition(o, (v) => Object.hasOwn(v, "barycenter")), s = a.lhs, l = a.rhs.sort((v, y) => y.i - v.i), c = [], u = 0, d = 0, h = 0;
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
  return Ea;
}
var xa, $c;
function qS() {
  if ($c) return xa;
  $c = 1;
  let e = BS(), t = FS(), n = HS();
  xa = i;
  function i(a, s, l, c) {
    let u = a.children(s), d = a.node(s), h = d ? d.borderLeft : void 0, p = d ? d.borderRight : void 0, v = {};
    h && (u = u.filter((k) => k !== h && k !== p));
    let y = e(a, u);
    y.forEach((k) => {
      if (a.children(k.v).length) {
        let w = i(a, k.v, l, c);
        v[k.v] = w, Object.hasOwn(w, "barycenter") && r(k, w);
      }
    });
    let g = t(y, l);
    o(g, v);
    let _ = n(g, c);
    if (h && (_.vs = [h, _.vs, p].flat(!0), a.predecessors(h).length)) {
      let k = a.node(a.predecessors(h)[0]), w = a.node(a.predecessors(p)[0]);
      Object.hasOwn(_, "barycenter") || (_.barycenter = 0, _.weight = 0), _.barycenter = (_.barycenter * _.weight + k.order + w.order) / (_.weight + 2), _.weight += 2;
    }
    return _;
  }
  function o(a, s) {
    a.forEach((l) => {
      l.vs = l.vs.flatMap((c) => s[c] ? s[c].vs : c);
    });
  }
  function r(a, s) {
    a.barycenter !== void 0 ? (a.barycenter = (a.barycenter * a.weight + s.barycenter * s.weight) / (a.weight + s.weight), a.weight += s.weight) : (a.barycenter = s.barycenter, a.weight = s.weight);
  }
  return xa;
}
var $a, Sc;
function US() {
  if (Sc) return $a;
  Sc = 1;
  let e = wt().Graph, t = Ge();
  $a = n;
  function n(o, r, a, s) {
    s || (s = o.nodes());
    let l = i(o), c = new e({ compound: !0 }).setGraph({ root: l }).setDefaultNodeLabel((u) => o.node(u));
    return s.forEach((u) => {
      let d = o.node(u), h = o.parent(u);
      (d.rank === r || d.minRank <= r && r <= d.maxRank) && (c.setNode(u), c.setParent(u, h || l), o[a](u).forEach((p) => {
        let v = p.v === u ? p.w : p.v, y = c.edge(v, u), g = y !== void 0 ? y.weight : 0;
        c.setEdge(v, u, { weight: o.edge(p).weight + g });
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
  return $a;
}
var Sa, Cc;
function WS() {
  if (Cc) return Sa;
  Cc = 1, Sa = e;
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
  return Sa;
}
var Ca, Nc;
function YS() {
  if (Nc) return Ca;
  Nc = 1;
  let e = VS(), t = zS(), n = qS(), i = US(), o = WS(), r = wt().Graph, a = Ge();
  Ca = s;
  function s(d, h) {
    if (h && typeof h.customOrder == "function") {
      h.customOrder(d, s);
      return;
    }
    let p = a.maxRank(d), v = l(d, a.range(1, p + 1), "inEdges"), y = l(d, a.range(p - 1, -1, -1), "outEdges"), g = e(d);
    if (u(d, g), h && h.disableOptimalOrderHeuristic)
      return;
    let _ = Number.POSITIVE_INFINITY, k;
    for (let w = 0, b = 0; b < 4; ++w, ++b) {
      c(w % 2 ? v : y, w % 4 >= 2), g = a.buildLayerMatrix(d);
      let S = t(d, g);
      S < _ && (b = 0, k = Object.assign({}, g), _ = S);
    }
    u(d, k);
  }
  function l(d, h, p) {
    const v = /* @__PURE__ */ new Map(), y = (g, _) => {
      v.has(g) || v.set(g, []), v.get(g).push(_);
    };
    for (const g of d.nodes()) {
      const _ = d.node(g);
      if (typeof _.rank == "number" && y(_.rank, g), typeof _.minRank == "number" && typeof _.maxRank == "number")
        for (let k = _.minRank; k <= _.maxRank; k++)
          k !== _.rank && y(k, g);
    }
    return h.map(function(g) {
      return i(d, g, p, v.get(g) || []);
    });
  }
  function c(d, h) {
    let p = new r();
    d.forEach(function(v) {
      let y = v.graph().root, g = n(v, y, p, h);
      g.vs.forEach((_, k) => v.node(_).order = k), o(v, p, g.vs);
    });
  }
  function u(d, h) {
    Object.values(h).forEach((p) => p.forEach((v, y) => d.node(v).order = y));
  }
  return Ca;
}
var Na, Ic;
function GS() {
  if (Ic) return Na;
  Ic = 1;
  let e = wt().Graph, t = Ge();
  Na = {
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
  function n(g, _) {
    let k = {};
    function w(b, S) {
      let I = 0, B = 0, A = b.length, T = S[S.length - 1];
      return S.forEach((D, L) => {
        let C = o(g, D), V = C ? g.node(C).order : A;
        (C || D === T) && (S.slice(B, L + 1).forEach((m) => {
          g.predecessors(m).forEach((N) => {
            let x = g.node(N), F = x.order;
            (F < I || V < F) && !(x.dummy && g.node(m).dummy) && r(k, N, m);
          });
        }), B = L + 1, I = V);
      }), S;
    }
    return _.length && _.reduce(w), k;
  }
  function i(g, _) {
    let k = {};
    function w(S, I, B, A, T) {
      let D;
      t.range(I, B).forEach((L) => {
        D = S[L], g.node(D).dummy && g.predecessors(D).forEach((C) => {
          let V = g.node(C);
          V.dummy && (V.order < A || V.order > T) && r(k, C, D);
        });
      });
    }
    function b(S, I) {
      let B = -1, A, T = 0;
      return I.forEach((D, L) => {
        if (g.node(D).dummy === "border") {
          let C = g.predecessors(D);
          C.length && (A = g.node(C[0]).order, w(I, T, L, B, A), T = L, B = A);
        }
        w(I, T, I.length, A, S.length);
      }), I;
    }
    return _.length && _.reduce(b), k;
  }
  function o(g, _) {
    if (g.node(_).dummy)
      return g.predecessors(_).find((k) => g.node(k).dummy);
  }
  function r(g, _, k) {
    if (_ > k) {
      let b = _;
      _ = k, k = b;
    }
    let w = g[_];
    w || (g[_] = w = {}), w[k] = !0;
  }
  function a(g, _, k) {
    if (_ > k) {
      let w = _;
      _ = k, k = w;
    }
    return !!g[_] && Object.hasOwn(g[_], k);
  }
  function s(g, _, k, w) {
    let b = {}, S = {}, I = {};
    return _.forEach((B) => {
      B.forEach((A, T) => {
        b[A] = A, S[A] = A, I[A] = T;
      });
    }), _.forEach((B) => {
      let A = -1;
      B.forEach((T) => {
        let D = w(T);
        if (D.length) {
          D = D.sort((C, V) => I[C] - I[V]);
          let L = (D.length - 1) / 2;
          for (let C = Math.floor(L), V = Math.ceil(L); C <= V; ++C) {
            let m = D[C];
            S[T] === T && A < I[m] && !a(k, T, m) && (S[m] = T, S[T] = b[T] = b[m], A = I[m]);
          }
        }
      });
    }), { root: b, align: S };
  }
  function l(g, _, k, w, b) {
    let S = {}, I = c(g, _, k, b), B = b ? "borderLeft" : "borderRight";
    function A(L, C) {
      let V = I.nodes(), m = V.pop(), N = {};
      for (; m; )
        N[m] ? L(m) : (N[m] = !0, V.push(m), V = V.concat(C(m))), m = V.pop();
    }
    function T(L) {
      S[L] = I.inEdges(L).reduce((C, V) => Math.max(C, S[V.v] + I.edge(V)), 0);
    }
    function D(L) {
      let C = I.outEdges(L).reduce((m, N) => Math.min(m, S[N.w] - I.edge(N)), Number.POSITIVE_INFINITY), V = g.node(L);
      C !== Number.POSITIVE_INFINITY && V.borderType !== B && (S[L] = Math.max(S[L], C));
    }
    return A(T, I.predecessors.bind(I)), A(D, I.successors.bind(I)), Object.keys(w).forEach((L) => S[L] = S[k[L]]), S;
  }
  function c(g, _, k, w) {
    let b = new e(), S = g.graph(), I = v(S.nodesep, S.edgesep, w);
    return _.forEach((B) => {
      let A;
      B.forEach((T) => {
        let D = k[T];
        if (b.setNode(D), A) {
          var L = k[A], C = b.edge(L, D);
          b.setEdge(L, D, Math.max(I(g, T, A), C || 0));
        }
        A = T;
      });
    }), b;
  }
  function u(g, _) {
    return Object.values(_).reduce((k, w) => {
      let b = Number.NEGATIVE_INFINITY, S = Number.POSITIVE_INFINITY;
      Object.entries(w).forEach(([B, A]) => {
        let T = y(g, B) / 2;
        b = Math.max(A + T, b), S = Math.min(A - T, S);
      });
      const I = b - S;
      return I < k[0] && (k = [I, w]), k;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(g, _) {
    let k = Object.values(_), w = t.applyWithChunking(Math.min, k), b = t.applyWithChunking(Math.max, k);
    ["u", "d"].forEach((S) => {
      ["l", "r"].forEach((I) => {
        let B = S + I, A = g[B];
        if (A === _) return;
        let T = Object.values(A), D = w - t.applyWithChunking(Math.min, T);
        I !== "l" && (D = b - t.applyWithChunking(Math.max, T)), D && (g[B] = t.mapValues(A, (L) => L + D));
      });
    });
  }
  function h(g, _) {
    return t.mapValues(g.ul, (k, w) => {
      if (_)
        return g[_.toLowerCase()][w];
      {
        let b = Object.values(g).map((S) => S[w]).sort((S, I) => S - I);
        return (b[1] + b[2]) / 2;
      }
    });
  }
  function p(g) {
    let _ = t.buildLayerMatrix(g), k = Object.assign(
      n(g, _),
      i(g, _)
    ), w = {}, b;
    ["u", "d"].forEach((I) => {
      b = I === "u" ? _ : Object.values(_).reverse(), ["l", "r"].forEach((B) => {
        B === "r" && (b = b.map((L) => Object.values(L).reverse()));
        let A = (I === "u" ? g.predecessors : g.successors).bind(g), T = s(g, b, k, A), D = l(
          g,
          b,
          T.root,
          T.align,
          B === "r"
        );
        B === "r" && (D = t.mapValues(D, (L) => -L)), w[I + B] = D;
      });
    });
    let S = u(g, w);
    return d(w, S), h(w, g.graph().align);
  }
  function v(g, _, k) {
    return (w, b, S) => {
      let I = w.node(b), B = w.node(S), A = 0, T;
      if (A += I.width / 2, Object.hasOwn(I, "labelpos"))
        switch (I.labelpos.toLowerCase()) {
          case "l":
            T = -I.width / 2;
            break;
          case "r":
            T = I.width / 2;
            break;
        }
      if (T && (A += k ? T : -T), T = 0, A += (I.dummy ? _ : g) / 2, A += (B.dummy ? _ : g) / 2, A += B.width / 2, Object.hasOwn(B, "labelpos"))
        switch (B.labelpos.toLowerCase()) {
          case "l":
            T = B.width / 2;
            break;
          case "r":
            T = -B.width / 2;
            break;
        }
      return T && (A += k ? T : -T), T = 0, A;
    };
  }
  function y(g, _) {
    return g.node(_).width;
  }
  return Na;
}
var Ia, Ac;
function jS() {
  if (Ac) return Ia;
  Ac = 1;
  let e = Ge(), t = GS().positionX;
  Ia = n;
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
  return Ia;
}
var Aa, Tc;
function XS() {
  if (Tc) return Aa;
  Tc = 1;
  let e = AS(), t = TS(), n = OS(), i = Ge().normalizeRanks, o = RS(), r = Ge().removeEmptyRanks, a = DS(), s = PS(), l = LS(), c = YS(), u = jS(), d = Ge(), h = wt().Graph;
  Aa = p;
  function p(G, Q) {
    let K = Q && Q.debugTiming ? d.time : d.notime;
    K("layout", () => {
      let X = K("  buildLayoutGraph", () => A(G));
      K("  runLayout", () => v(X, K, Q)), K("  updateInputGraph", () => y(G, X));
    });
  }
  function v(G, Q, K) {
    Q("    makeSpaceForEdgeLabels", () => T(G)), Q("    removeSelfEdges", () => H(G)), Q("    acyclic", () => e.run(G)), Q("    nestingGraph.run", () => a.run(G)), Q("    rank", () => n(d.asNonCompoundGraph(G))), Q("    injectEdgeLabelProxies", () => D(G)), Q("    removeEmptyRanks", () => r(G)), Q("    nestingGraph.cleanup", () => a.cleanup(G)), Q("    normalizeRanks", () => i(G)), Q("    assignRankMinMax", () => L(G)), Q("    removeEdgeLabelProxies", () => C(G)), Q("    normalize.run", () => t.run(G)), Q("    parentDummyChains", () => o(G)), Q("    addBorderSegments", () => s(G)), Q("    order", () => c(G, K)), Q("    insertSelfEdges", () => q(G)), Q("    adjustCoordinateSystem", () => l.adjust(G)), Q("    position", () => u(G)), Q("    positionSelfEdges", () => U(G)), Q("    removeBorderNodes", () => F(G)), Q("    normalize.undo", () => t.undo(G)), Q("    fixupEdgeLabelCoords", () => N(G)), Q("    undoCoordinateSystem", () => l.undo(G)), Q("    translateGraph", () => V(G)), Q("    assignNodeIntersects", () => m(G)), Q("    reversePoints", () => x(G)), Q("    acyclic.undo", () => e.undo(G));
  }
  function y(G, Q) {
    G.nodes().forEach((K) => {
      let X = G.node(K), oe = Q.node(K);
      X && (X.x = oe.x, X.y = oe.y, X.rank = oe.rank, Q.children(K).length && (X.width = oe.width, X.height = oe.height));
    }), G.edges().forEach((K) => {
      let X = G.edge(K), oe = Q.edge(K);
      X.points = oe.points, Object.hasOwn(oe, "x") && (X.x = oe.x, X.y = oe.y);
    }), G.graph().width = Q.graph().width, G.graph().height = Q.graph().height;
  }
  let g = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], _ = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, k = ["acyclicer", "ranker", "rankdir", "align"], w = ["width", "height", "rank"], b = { width: 0, height: 0 }, S = ["minlen", "weight", "width", "height", "labeloffset"], I = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, B = ["labelpos"];
  function A(G) {
    let Q = new h({ multigraph: !0, compound: !0 }), K = ue(G.graph());
    return Q.setGraph(Object.assign(
      {},
      _,
      ne(K, g),
      d.pick(K, k)
    )), G.nodes().forEach((X) => {
      let oe = ue(G.node(X));
      const le = ne(oe, w);
      Object.keys(b).forEach((fe) => {
        le[fe] === void 0 && (le[fe] = b[fe]);
      }), Q.setNode(X, le), Q.setParent(X, G.parent(X));
    }), G.edges().forEach((X) => {
      let oe = ue(G.edge(X));
      Q.setEdge(X, Object.assign(
        {},
        I,
        ne(oe, S),
        d.pick(oe, B)
      ));
    }), Q;
  }
  function T(G) {
    let Q = G.graph();
    Q.ranksep /= 2, G.edges().forEach((K) => {
      let X = G.edge(K);
      X.minlen *= 2, X.labelpos.toLowerCase() !== "c" && (Q.rankdir === "TB" || Q.rankdir === "BT" ? X.width += X.labeloffset : X.height += X.labeloffset);
    });
  }
  function D(G) {
    G.edges().forEach((Q) => {
      let K = G.edge(Q);
      if (K.width && K.height) {
        let X = G.node(Q.v), le = { rank: (G.node(Q.w).rank - X.rank) / 2 + X.rank, e: Q };
        d.addDummyNode(G, "edge-proxy", le, "_ep");
      }
    });
  }
  function L(G) {
    let Q = 0;
    G.nodes().forEach((K) => {
      let X = G.node(K);
      X.borderTop && (X.minRank = G.node(X.borderTop).rank, X.maxRank = G.node(X.borderBottom).rank, Q = Math.max(Q, X.maxRank));
    }), G.graph().maxRank = Q;
  }
  function C(G) {
    G.nodes().forEach((Q) => {
      let K = G.node(Q);
      K.dummy === "edge-proxy" && (G.edge(K.e).labelRank = K.rank, G.removeNode(Q));
    });
  }
  function V(G) {
    let Q = Number.POSITIVE_INFINITY, K = 0, X = Number.POSITIVE_INFINITY, oe = 0, le = G.graph(), fe = le.marginx || 0, _e = le.marginy || 0;
    function Se(me) {
      let ge = me.x, P = me.y, M = me.width, R = me.height;
      Q = Math.min(Q, ge - M / 2), K = Math.max(K, ge + M / 2), X = Math.min(X, P - R / 2), oe = Math.max(oe, P + R / 2);
    }
    G.nodes().forEach((me) => Se(G.node(me))), G.edges().forEach((me) => {
      let ge = G.edge(me);
      Object.hasOwn(ge, "x") && Se(ge);
    }), Q -= fe, X -= _e, G.nodes().forEach((me) => {
      let ge = G.node(me);
      ge.x -= Q, ge.y -= X;
    }), G.edges().forEach((me) => {
      let ge = G.edge(me);
      ge.points.forEach((P) => {
        P.x -= Q, P.y -= X;
      }), Object.hasOwn(ge, "x") && (ge.x -= Q), Object.hasOwn(ge, "y") && (ge.y -= X);
    }), le.width = K - Q + fe, le.height = oe - X + _e;
  }
  function m(G) {
    G.edges().forEach((Q) => {
      let K = G.edge(Q), X = G.node(Q.v), oe = G.node(Q.w), le, fe;
      K.points ? (le = K.points[0], fe = K.points[K.points.length - 1]) : (K.points = [], le = oe, fe = X), K.points.unshift(d.intersectRect(X, le)), K.points.push(d.intersectRect(oe, fe));
    });
  }
  function N(G) {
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
  function x(G) {
    G.edges().forEach((Q) => {
      let K = G.edge(Q);
      K.reversed && K.points.reverse();
    });
  }
  function F(G) {
    G.nodes().forEach((Q) => {
      if (G.children(Q).length) {
        let K = G.node(Q), X = G.node(K.borderTop), oe = G.node(K.borderBottom), le = G.node(K.borderLeft[K.borderLeft.length - 1]), fe = G.node(K.borderRight[K.borderRight.length - 1]);
        K.width = Math.abs(fe.x - le.x), K.height = Math.abs(oe.y - X.y), K.x = le.x + K.width / 2, K.y = X.y + K.height / 2;
      }
    }), G.nodes().forEach((Q) => {
      G.node(Q).dummy === "border" && G.removeNode(Q);
    });
  }
  function H(G) {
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
        var fe = G.node(oe);
        fe.order = le + X, (fe.selfEdges || []).forEach((_e) => {
          d.addDummyNode(G, "selfedge", {
            width: _e.label.width,
            height: _e.label.height,
            rank: fe.rank,
            order: le + ++X,
            e: _e.e,
            label: _e.label
          }, "_se");
        }), delete fe.selfEdges;
      });
    });
  }
  function U(G) {
    G.nodes().forEach((Q) => {
      var K = G.node(Q);
      if (K.dummy === "selfedge") {
        var X = G.node(K.e.v), oe = X.x + X.width / 2, le = X.y, fe = K.x - oe, _e = X.height / 2;
        G.setEdge(K.e, K.label), G.removeNode(Q), K.label.points = [
          { x: oe + 2 * fe / 3, y: le - _e },
          { x: oe + 5 * fe / 6, y: le - _e },
          { x: oe + fe, y: le },
          { x: oe + 5 * fe / 6, y: le + _e },
          { x: oe + 2 * fe / 3, y: le + _e }
        ], K.label.x = K.x, K.label.y = K.y;
      }
    });
  }
  function ne(G, Q) {
    return d.mapValues(d.pick(G, Q), Number);
  }
  function ue(G) {
    var Q = {};
    return G && Object.entries(G).forEach(([K, X]) => {
      typeof K == "string" && (K = K.toLowerCase()), Q[K] = X;
    }), Q;
  }
  return Aa;
}
var Ta, Mc;
function KS() {
  if (Mc) return Ta;
  Mc = 1;
  let e = Ge(), t = wt().Graph;
  Ta = {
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
  return Ta;
}
var Ma, Oc;
function ZS() {
  return Oc || (Oc = 1, Ma = "1.1.8"), Ma;
}
var Oa, Rc;
function JS() {
  return Rc || (Rc = 1, Oa = {
    graphlib: wt(),
    layout: XS(),
    debug: KS(),
    util: {
      time: Ge().time,
      notime: Ge().notime
    },
    version: ZS()
  }), Oa;
}
var QS = JS();
const Dc = /* @__PURE__ */ vS(QS), Zo = 26, Pc = 26, eC = 120;
function Yh(e) {
  const t = [{ id: "result", label: "Finished" }];
  return (e.child_interface?.error_schema != null || e.error_schema != null) && t.push({ id: "failed", label: "Failed" }), t;
}
function fr(e) {
  if (!Sd(e.kind)) return !1;
  const n = (e.config || {}).flow_ref;
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const i = n;
  return i.kind === "flow" && typeof i.id == "string" && i.id.length > 0 && typeof i.version == "number" && Number.isInteger(i.version) && i.version > 0;
}
function Rn(e) {
  return fr(e) ? Yh(e).filter((t) => t.id !== Nt.id) : Ji(e.kind, e.ref).filter((t) => t.id !== Nt.id);
}
function tC(e) {
  return (fr(e) ? void 0 : _i(e.kind, e.ref).continuation) || Rn(e)[0]?.id || void 0;
}
function sl(e) {
  return fr(e) ? Yh(e).some((t) => t.id === Nt.id) : Ji(e.kind, e.ref).some((t) => t.id === Nt.id);
}
function pn(e) {
  const t = Rn(e);
  return nh(t, sl(e));
}
function Gh(e) {
  return !!e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function ds(e, t, n, i) {
  const o = e.positions[t];
  return Gh(o) ? o : i[t] ? i[t] : { x: 60 + n % 4 * 280, y: 60 + Math.floor(n / 4) * 170 };
}
function Nn(e, t = "TB") {
  const i = Object.keys(e.nodes).some((r) => !Gh(e.positions[r])) ? Xh(e, t) : {}, o = {};
  return Object.values(e.nodes).forEach((r, a) => {
    o[r.id] = ds(e, r.id, a, i);
  }), o;
}
function nC(e) {
  const t = {};
  for (const n of Object.values(e.edges)) (t[n.source_id] ||= []).push(n);
  return t;
}
function oC(e, t, n) {
  let i = 1 / 0, o = 1 / 0, r = -1 / 0, a = -1 / 0;
  for (const s of t) {
    const l = n[s];
    if (!l) continue;
    i = Math.min(i, l.x), o = Math.min(o, l.y);
    const c = pn(e.nodes[s]);
    r = Math.max(r, l.x + c.width), a = Math.max(a, l.y + c.height);
  }
  return Number.isFinite(i) || (i = 0, o = 0, r = yo, a = Ao), {
    x: i - Zo,
    y: o - Zo - Pc,
    width: r - i + Zo * 2,
    height: a - o + Zo * 2 + Pc
  };
}
function hr(e, t, n) {
  const i = n || nC(e), o = {}, r = [], a = Object.values(e.nodes).filter((s) => bi(s.kind) || s.kind === "cycle").map((s) => s.id).sort();
  for (const s of a) {
    const l = [], c = /* @__PURE__ */ new Set(), u = (i[s] || []).filter((d) => d.source_port === "body").map((d) => d.target_id);
    for (; u.length; ) {
      const d = u.pop();
      if (!(d === s || c.has(d) || !e.nodes[d]) && (c.add(d), !o[d])) {
        o[d] = s, l.push(d);
        for (const h of i[d] || []) u.push(h.target_id);
      }
    }
    l.length && r.push({ id: s, kind: e.nodes[s].kind, members: l, box: oC(e, l, t) });
  }
  return { containers: r, parentOf: o };
}
function iC(e, t, n, i, o, r = eC) {
  let a = 1 / 0, s = 1 / 0, l = -1 / 0, c = -1 / 0;
  const u = i[t], d = (p, v, y) => {
    const g = pn(e.nodes[p]);
    a = Math.min(a, v), s = Math.min(s, y), l = Math.max(l, v + g.width), c = Math.max(c, y + g.height);
  };
  u && d(t, u.x, u.y);
  for (const p of n) {
    if (p === o) continue;
    const v = i[p];
    v && d(p, v.x, v.y);
  }
  Number.isFinite(a) || (a = 0, s = 0, l = yo, c = Ao);
  const h = o && e.nodes[o] ? pn(e.nodes[o]) : null;
  return {
    x: a - r,
    y: s - r,
    width: Math.max(l - a + r * 2, h?.width || 0),
    height: Math.max(c - s + r * 2, h?.height || 0)
  };
}
function rC(e, t, n, i = { width: yo, height: Ao }) {
  const o = Math.max(n.x, n.x + n.width - i.width), r = Math.max(n.y, n.y + n.height - i.height);
  return {
    x: Math.min(Math.max(e, n.x), o),
    y: Math.min(Math.max(t, n.y), r)
  };
}
function jh(e, t, n, i) {
  const { containers: o } = hr(e, n, i);
  let r = null;
  for (const a of o) {
    const s = a.box;
    t.x < s.x || t.x > s.x + s.width || t.y < s.y || t.y > s.y + s.height || (!r || s.width * s.height < r.box.width * r.box.height) && (r = a);
  }
  return r?.id ?? null;
}
function aC(e, t) {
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
function Xh(e, t, n) {
  const i = Object.keys(e.nodes);
  if (!i.length) return {};
  const o = {}, r = aC(e, i).map((p) => {
    const v = new Set(p), y = new Dc.graphlib.Graph();
    y.setGraph({ rankdir: t, nodesep: 48, ranksep: 84, marginx: 0, marginy: 0 }), y.setDefaultEdgeLabel(() => ({}));
    for (const I of p) y.setNode(I, pn(e.nodes[I]));
    const g = /* @__PURE__ */ new Set();
    for (const I of Object.values(e.edges)) {
      if (!v.has(I.source_id) || !v.has(I.target_id)) continue;
      const B = `${I.source_id}->${I.target_id}`;
      g.has(B) || (g.add(B), y.setEdge(I.source_id, I.target_id));
    }
    Dc.layout(y);
    let _ = 1 / 0, k = 1 / 0, w = -1 / 0, b = -1 / 0;
    const S = {};
    for (const I of p) {
      const B = y.node(I);
      if (!B) continue;
      const A = B.x - B.width / 2, T = B.y - B.height / 2;
      S[I] = { x: A, y: T }, _ = Math.min(_, A), k = Math.min(k, T), w = Math.max(w, A + B.width), b = Math.max(b, T + B.height);
    }
    for (const I of Object.values(S))
      I.x -= _, I.y -= k;
    return { ids: p, local: S, width: w - _, height: b - k };
  }), a = Math.max(0.01, n?.minZoom || 1), s = Math.max(Li, (n?.width || 1200) / a - 80), l = Math.max(Ao, (n?.height || 800) / a - 80), c = s <= Li + 8 ? 6 : Math.max(12, Math.min(48, Math.floor(Math.min(s, l) * 0.04)));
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
const sC = 200, lC = 120, uC = 420, cC = 280;
function dC(e) {
  const t = e.child_interface, n = t?.input_schema ?? e.input_schema, i = t?.output_schema ?? e.output_schema;
  if (!(n == null && i == null))
    return `${Pl(n)} → ${Pl(i)}`;
}
function Kh(e, t, n = "TB", i, o = !1) {
  const r = [], a = Object.values(e.nodes), s = Nn(e, n), l = {};
  for (const v of Object.values(e.edges)) (l[v.source_id] ||= []).push(v);
  const c = Object.values(e.notes);
  c.forEach((v, y) => {
    if (v.kind !== "frame") return;
    const g = ds(e, v.id, y, {}), _ = g.width || v.width || uC, k = g.height || v.height || cC;
    r.push({
      id: v.id,
      type: "wfFrame",
      ariaLabel: `Frame: ${v.text || "Untitled frame"}`,
      focusable: !0,
      position: { x: g.x, y: g.y },
      data: { text: v.text, kind: "frame", width: _, height: k, color: v.color },
      zIndex: 0,
      style: { width: `${_}px`, height: `${k}px` }
    });
  });
  const { containers: u } = hr(e, s, l);
  for (const v of u) {
    const y = e.nodes[v.id];
    r.push({
      id: `__box_${v.id}`,
      type: "wfContainer",
      position: { x: v.box.x, y: v.box.y },
      class: "wf-container-node",
      data: {
        kind: v.kind,
        label: Je(y.title, y.ref),
        icon: _i(v.kind).icon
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
    const g = ds(e, v.id, y, {}), _ = g.width || v.width || sC, k = g.height || v.height || lC;
    r.push({
      id: v.id,
      type: "wfNote",
      ariaLabel: `Note: ${v.text || "Empty note"}`,
      focusable: !0,
      position: { x: g.x, y: g.y },
      data: { text: v.text, kind: "note", width: _, height: k, color: v.color },
      zIndex: 0,
      style: { width: `${_}px`, height: `${k}px` }
    });
  });
  const d = {};
  a.forEach((v) => {
    const y = _i(v.kind, v.ref), g = s[v.id], _ = Ss(v.kind) ? v.kind : void 0, k = !!_ || v.pinned === !0 || !!v.boundary, w = fr(v), b = Rn(v), S = sl(v), I = S && (l[v.id] || []).some((T) => Fa(T.source_port)), B = Je(v.title, v.ref), A = t?.node[v.id] || "idle";
    d[v.id] = fC(b, _, S), r.push({
      id: v.id,
      type: "wfNode",
      ariaLabel: `${y.label} step: ${B}${A === "idle" ? "" : `, status ${A}`}`,
      focusable: !0,
      position: { x: g.x, y: g.y },
      zIndex: 1,
      data: {
        kind: v.kind,
        kindLabel: y.label,
        title: B,
        ref: v.ref_label || v.ref || "",
        icon: v.icon || y.icon,
        hueVar: y.hueVar,
        runStatus: A,
        outPorts: b,
        failedPort: S,
        failedWired: I,
        pinned: k,
        boundaryRole: _,
        awaitingLabel: "Waiting",
        awaitingIcon: "tabler:hourglass",
        sub: w ? dC(v) : void 0,
        issue: i?.get(v.id)
      }
    });
  });
  const h = new Set(a.map((v) => v.id)), p = [];
  for (const v of Object.values(e.edges)) {
    if (!h.has(v.source_id) || !h.has(v.target_id)) continue;
    const y = e.nodes[v.source_id], g = e.nodes[v.target_id], _ = Cs(e, v), k = er(g), w = Ns(g, k), b = !v.transform && hS(_, k) === "needs-mapping", S = pS(v, k, _), I = Je(y.title, y.ref), B = Je(g.title, g.ref), A = Fa(v.source_port) ? "Failed" : Rn(y).find((D) => D.id === (v.source_port || ""))?.label, T = `Connection from ${I}${A ? `, ${A} output` : ""} to ${B}`;
    p.push(hC(
      v,
      t,
      !o && b,
      o ? [] : S.unmappedRequired,
      n,
      {
        sources: d[v.source_id]?.sources,
        targets: d[v.target_id]?.targets
      },
      !o && w,
      T
    ));
  }
  return { flowNodes: r, flowEdges: p };
}
function fC(e, t, n = !1) {
  const i = t === "start" ? [] : ["in-top", "in-left"], o = e.length > 1 || (e[0]?.id ?? "") !== "", r = t !== "finish" && t !== "error", a = r ? o ? e.map((s) => s.id) : ["out-bottom", "out-right"] : [];
  return r && n && a.push(Nt.id), { sources: a, targets: i };
}
function Lc(e, t, n) {
  const i = e || n;
  return !t || t.includes(i) ? i : t.includes(n) ? n : t[0] ?? n;
}
function hC(e, t, n = !1, i = [], o = "TB", r, a = !1, s) {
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
    markerEnd: { type: Oi.ArrowClosed, width: 14, height: 12 },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4
  };
  return d.sourceHandle = Lc(
    e.source_port,
    r?.sources,
    o === "LR" ? "out-right" : "out-bottom"
  ), d.targetHandle = Lc(
    e.target_port,
    r?.targets,
    o === "LR" ? "in-left" : "in-top"
  ), d;
}
function Hi(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function pC(e) {
  const t = e.match === "exact" ? "the names match" : `“${e.sourceName}” is the same field name`, n = e.typed ? "the types are compatible" : "the upstream type isn’t declared, so type wasn’t checked";
  return `${e.title} ← ${e.expr} · ${t} and ${n}.`;
}
function vC(e, t) {
  return Sh(e, t).map((i) => ({ name: i.name, expr: i.expr, type: i.type || "any" }));
}
function Vc(e, t) {
  const n = Hi(e.key), i = e.type || "any";
  return t.filter((o) => Hi(o.name) === n && nl(o.type, i));
}
function mC(e, t) {
  const n = Hi(e.key);
  return t.some((o) => Hi(o.name) === n) ? "type" : "none";
}
function gC(e, t) {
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
    why: pC({ title: e.title || e.key, expr: t.expr, sourceName: t.name, match: n, typed: i })
  };
}
function yC(e, t, n = "output") {
  const i = To(t);
  if (!i.length || !zn(t))
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const o = vC(e, n), r = [], a = [];
  for (const l of i) {
    const c = Vc(l, o);
    if (c.length === 1) {
      a.push(gC(l, c[0]));
      continue;
    }
    if (l.required) {
      const u = c.length > 1 ? "multiple" : mC(l, o);
      r.push({
        key: l.key,
        title: l.title || l.key,
        reason: u,
        candidates: (c.length > 1 ? c : Vc(l, o)).map((d) => d.expr)
      });
    }
  }
  if (r.length)
    return { status: "ambiguous", fields: [], transform: "", unresolved: r };
  if (!a.length)
    return { status: "skip", fields: [], transform: "", unresolved: [] };
  const s = a.map((l) => ({ key: l.key, mode: "expr", value: l.expr }));
  return { status: "auto", fields: a, transform: ls(s), unresolved: [] };
}
function wC(e, t) {
  const n = e.nodes[t];
  return n ? Ji(n.kind, n.ref).some((o) => o.id === "failed") : !1;
}
function bC(e, t, n, i = mt) {
  const o = e.edges[t.id];
  if (!o) return null;
  if (n.kind === "mapping")
    return {
      commands: [xi(o.id, { transform: n.transform })],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  if (n.kind === "failure_route") {
    const r = e.nodes[o.source_id];
    return !n.available || !r || !wC(e, r.id) ? null : {
      commands: [
        // A success-path transform is not valid for the stable {code,message} failure
        // envelope. Clear it and let the normal mapper loudness guide any recovery input.
        xi(o.id, { source_port: "failed", transform: "" })
      ],
      select: { kind: "edge", id: o.id },
      refit: !1
    };
  }
  if (n.kind === "condition") {
    const r = i(), a = i(), s = i(), l = [
      $i(o.id),
      ki({
        id: r,
        kind: "branch",
        title: "Condition",
        config: { predicate: n.predicate }
      }),
      Ei({
        id: a,
        source_id: o.source_id,
        target_id: r,
        source_port: o.source_port
      }),
      Ei({
        id: s,
        source_id: r,
        target_id: o.target_id,
        source_port: "true",
        target_port: o.target_port,
        transform: o.transform
      })
    ], c = e.positions[o.source_id], u = e.positions[o.target_id];
    return c && u && l.push(Ct(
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
function _C(e, t, n) {
  const i = t.source, o = t.target;
  if (!i || !o) return null;
  const r = Nn(e, n), { parentOf: a } = hr(e, r), s = t.sourceHandle === "body" ? i : a[i];
  if (!s || a[o] === s || jh(e, r[o], r) === s) return null;
  const l = r[i];
  return l ? { x: l.x, y: l.y + 120 } : null;
}
function fs(e, t, n) {
  const i = e.nodes[t.source], o = e.nodes[t.target], r = Fu(t.sourceHandle) && i?.kind === "start" ? "out" : kn(t.sourceHandle), a = Fu(t.targetHandle) && (o?.kind === "finish" || o?.kind === "error") ? "in" : kn(t.targetHandle), s = {
    source: t.source,
    target: t.target,
    sourceHandle: r,
    targetHandle: a
  };
  if (!zh(s, Object.values(e.edges))) return null;
  const l = mt(), c = [Ei({
    id: l,
    source_id: t.source,
    target_id: t.target,
    source_port: r,
    target_port: a
  })], u = _C(e, t, n);
  u && c.push(Ct(t.target, u.x, u.y));
  const d = e.nodes[t.source], h = e.nodes[t.target], p = Cs(e, { source_id: t.source, source_port: t.sourceHandle || void 0 });
  let v = er(h);
  const y = lg(p, h);
  y && h && (c.push(Wd(h.id, { config: { ...h.config || {}, output_schema: y } })), v = y);
  const g = yC(p, v, "output"), _ = d ? Ji(d.kind, d.ref) : [], k = !!d && _.some((b) => b.id === "failed");
  let w = y ? "adopt-finish" : Ns(h, v) ? "contract-unavailable" : "plain";
  return !y && w !== "contract-unavailable" && g.status === "auto" ? (c.push(xi(l, { transform: g.transform })), w = "auto") : !y && w !== "contract-unavailable" && g.status === "ambiguous" && (w = "ambiguous"), { edgeId: l, cmds: c, action: w, result: g, sourceId: t.source, targetId: t.target, sourceSchema: p, targetSchema: v, sourceFailureAvailable: k };
}
function kC(e, t, n, i, o) {
  const r = e.edges[t];
  if (!r) return null;
  const a = { ...e }, s = [...i, $i(t)];
  zi(a, s);
  const l = a.nodes[n];
  if (!l || Ss(l.kind)) return null;
  const c = fs(a, {
    source: r.source_id,
    sourceHandle: r.source_port ?? null,
    target: n,
    targetHandle: null
  }, o);
  if (!c) return null;
  zi(a, c.cmds);
  const u = fs(a, {
    source: n,
    sourceHandle: tC(l) ?? null,
    target: r.target_id,
    targetHandle: r.target_port ?? null
  }, o);
  return u ? [...s, ...c.cmds, ...u.cmds] : null;
}
function EC(e) {
  const { engine: t, apply: n, select: i, layoutDir: o, viewingRun: r } = e, a = j(null), s = j(""), l = j(null), c = j(null), u = xs(/* @__PURE__ */ new Map()), d = j(0);
  function h() {
    d.value++;
  }
  function p() {
    return { stroke: a.value === "error" ? "var(--wf-danger)" : a.value === "warn" ? "var(--wf-amber)" : a.value === "ok" ? "var(--p-success-500)" : "var(--wf-line-strong)", strokeWidth: 2, strokeDasharray: "4 3" };
  }
  function v(C) {
    if (!zh(C, Object.values(t.doc.edges)))
      return a.value = "error", s.value = C.source && C.source === C.target ? "A step can’t connect to itself." : "These steps are already connected.", "error";
    const V = t.doc.nodes[C.target || ""], m = Cs(t.doc, { source_id: C.source || "", source_port: C.sourceHandle || void 0 }), N = er(V);
    if (Ns(V, N))
      return a.value = "warn", s.value = "Input fields are still loading — connect to keep the route visible.", "warn";
    const x = rl(m, N);
    return x.status === "error" ? (a.value = "warn", s.value = "Needs a mapping — connect, then describe what flows here.", "warn") : (a.value = x.status, s.value = "", x.status);
  }
  function y(C) {
    return "id" in C ? !0 : r.value ? !1 : v(C) !== "error";
  }
  function g() {
    a.value = null, s.value = "", l.value = null;
  }
  function _(C) {
    if (g(), r.value) return;
    const V = fs(t.doc, C, o.value);
    V && (u.clear(), c.value = null, n(V.cmds), V.action === "auto" ? (u.set(V.edgeId, { id: V.edgeId, sourceId: V.sourceId, targetId: V.targetId, result: V.result }), c.value = null, h()) : V.action === "ambiguous" ? (c.value = {
      id: V.edgeId,
      sourceId: V.sourceId,
      targetId: V.targetId,
      sourceSchema: V.sourceSchema,
      targetSchema: V.targetSchema,
      sourceRoot: "output",
      sourceFailureAvailable: V.sourceFailureAvailable,
      unresolved: V.result.unresolved
    }, h()) : (V.action === "plain" || V.action === "contract-unavailable") && i("edge", V.edgeId));
  }
  function k() {
    c.value = null, h();
  }
  function w() {
    const C = !!c.value || u.size > 0;
    c.value = null, u.clear(), C && h();
  }
  function b(C) {
    const V = c.value;
    if (!V) return;
    const m = bC(t.doc, V, C);
    m && (m.commands.length && n(m.commands, m.refit), m.select && i(m.select.kind, m.select.id), c.value = null, h());
  }
  function S() {
    const C = c.value;
    C && (i("edge", C.id), c.value = null, h());
  }
  function I(C) {
    u.delete(C) && h();
  }
  function B(C) {
    i("edge", C), u.delete(C) && h();
  }
  function A(C) {
    for (const V of [...u.keys()])
      C.has(V) || u.delete(V);
    c.value && !C.has(c.value.id) && (c.value = null);
  }
  function T(C) {
    for (const V of C) {
      const m = String(V.id), N = c.value?.id === m ? "wf-edge--pending" : u.has(m) ? "wf-edge--auto" : "";
      if (!N) continue;
      const x = typeof V.class == "string" ? V.class : "";
      V.class = x ? `${x} ${N}` : N;
    }
  }
  function D() {
    g();
  }
  function L(C) {
    a.value && (l.value = { x: C.clientX, y: C.clientY });
  }
  return Ue(() => window.addEventListener("pointerup", g)), Qe(() => window.removeEventListener("pointerup", g)), {
    connectStatus: a,
    connectMessage: s,
    connectXY: l,
    connectLineStyle: p,
    isValidConnection: y,
    resetConnectHint: g,
    onConnect: _,
    onConnectEnd: D,
    onCanvasMouseMove: L,
    // intent-edge
    pendingEdge: c,
    autoMapped: u,
    intentRev: d,
    dismissPending: k,
    clearIntentOverlays: w,
    acceptPending: b,
    openPendingMapper: S,
    dismissAutoMapped: I,
    openAutoMapped: B,
    pruneIntent: A,
    decorateEdges: T
  };
}
const ll = 28, Zh = 8;
function xC(e, t = ll, n = Zh) {
  const i = (e % n + n) % n;
  return { dx: i * t, dy: i * t };
}
const Jh = 64;
function $C(e, t, n = Jh) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function SC(e, t, n = ll, i = Jh, o = 40) {
  let r = { x: e.x, y: e.y }, a = 0;
  for (; a < o && t.some((s) => $C(r, s, i)); )
    r = { x: r.x + n, y: r.y + n }, a++;
  return r;
}
function CC(e, t, n = 20) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function NC(e, t, n, i = ll, o = 20, r = 24) {
  const a = (s) => !n.some((l) => CC({ ...s, ...t }, l, o));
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
function IC(e) {
  return (e instanceof Element ? e.closest(".vue-flow__edge") : null)?.getAttribute("data-id") || null;
}
function AC(e) {
  const { engine: t, layoutDir: n, apply: i, select: o, catalog: r, getViewport: a, screenToFlowCoordinate: s } = e, l = j(null);
  function c() {
    try {
      const b = a(), S = l.value?.getBoundingClientRect(), I = S ? S.width / 2 : 400, B = S ? S.height / 2 : 260;
      return { x: Math.round((I - b.x) / b.zoom), y: Math.round((B - b.y) / b.zoom) };
    } catch {
      return { x: 200, y: 160 };
    }
  }
  const u = j(0);
  function d() {
    return Object.values(Nn(t.doc, n.value));
  }
  function h(b = Nn(t.doc, n.value)) {
    return Object.entries(b).flatMap(([S, I]) => {
      const B = t.doc.nodes[S];
      if (!B) return [];
      const A = pn(B);
      return [{ x: I.x, y: I.y, width: A.width, height: A.height }];
    });
  }
  function p() {
    const b = c(), { dx: S, dy: I } = xC(u.value);
    return u.value = (u.value + 1) % Zh, SC({ x: b.x + S, y: b.y + I }, d());
  }
  function v(b, S, I = {}) {
    const B = S ? (u.value = 0, S) : p(), A = mt(), T = [
      ki({
        id: A,
        kind: b.kind,
        title: b.title,
        ref: b.ref
      }),
      Ct(A, B.x, B.y)
    ], L = (I.edge ? kC(t.doc, I.edge, A, T, n.value) : null) ?? (I.bodyParent ? [...T, Ei({ id: mt(), source_id: I.bodyParent, target_id: A, source_port: "body" })] : T);
    return i(L), o("node", A), A;
  }
  function y(b) {
    const S = b ? (u.value = 0, b) : p(), I = mt();
    i([Hl({ id: I, text: "" }), Ct(I, S.x, S.y)]), o("note", I);
  }
  function g(b) {
    const S = b ? (u.value = 0, b) : p(), I = mt();
    i([
      Hl({ id: I, text: "Frame", kind: "frame", color: "slate" }),
      Ct(I, S.x, S.y, 420, 280)
    ]), o("note", I);
  }
  Zt(wh, (b, S, I, B, A) => {
    t.recordLayoutEcho(b, S, I), i([Ct(b, S, I, B, A)]);
  });
  function k(b) {
    b.preventDefault();
    const S = b.dataTransfer?.getData("application/wf-item");
    if (!S) return;
    let I = { x: 200, y: 160 };
    try {
      I = s({ x: b.clientX, y: b.clientY });
    } catch {
    }
    if (S === "note:new") {
      y(I);
      return;
    }
    if (S === "frame:new") {
      g(I);
      return;
    }
    const B = r.value.find((C) => C.paletteId === S);
    if (!B) return;
    const A = Nn(t.doc, n.value), T = jh(t.doc, I, A), D = pn({ kind: B.kind, title: B.title }), L = T ? I : NC(I, D, h(A));
    v(B, L, { edge: IC(b.target) ?? void 0, bodyParent: T || void 0 });
  }
  function w(b) {
    b.preventDefault(), b.dataTransfer && (b.dataTransfer.dropEffect = "copy");
  }
  return { canvasEl: l, placeItem: v, placeNote: y, placeFrame: g, onDrop: k, onDragOver: w };
}
const TC = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Qh(e) {
  const t = e;
  if (!t) return !1;
  if (t.isContentEditable) return !0;
  const n = t.tagName;
  return typeof n == "string" && TC.has(n.toUpperCase());
}
function MC(e) {
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "k" || e.key === "K") ? "palette" : Qh(e.target) ? null : t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : e.shiftKey && !t && (e.key === "1" || e.key === "!") ? "fit" : e.shiftKey && !t && (e.key === "2" || e.key === "@") ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function OC(e) {
  const { deleteSelection: t, runHistory: n, paletteOpen: i, hasSelection: o, clearSelection: r, fit: a, zoomSelection: s } = e, l = j(null);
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
    Ve(() => {
      l.value?.querySelector(".wf-palette-search input")?.focus();
    });
  }
  function h(p) {
    if (u(p)) return;
    if (Qh(p.target)) {
      p.key === "Escape" && (p.target.blur?.(), c(p));
      return;
    }
    const v = MC({ key: p.key, ctrlKey: p.ctrlKey, metaKey: p.metaKey, shiftKey: p.shiftKey, target: p.target });
    v === "delete" ? (c(p), t()) : v === "undo" ? (c(p), n("undo")) : v === "redo" ? (c(p), n("redo")) : v === "palette" ? (c(p), i.value = !0, d()) : v === "fit" ? a && (c(p), a()) : v === "zoom-selection" ? s && o.value && (c(p), s()) : v === "escape" && o.value && (c(p), r());
  }
  return { rootEl: l, onKeyDown: h, focusPaletteSearch: d };
}
function RC(e) {
  const { engine: t, workflowId: n, rev: i, runState: o, viewingRun: r, viewingNodeHeaders: a, rebuild: s, clearSelection: l, error: c, panelOpen: u, historyOpen: d } = e, h = j(null);
  let p = !1;
  function v() {
    h.value = null, r.value = null, a.value = [], o.value = Ad(), l(), s();
  }
  async function y() {
    const X = h.value;
    if (!(!X || p)) {
      p = !0;
      try {
        const { run: oe, nodes: le, errorRouted: fe } = await ai(n, X);
        if (h.value !== X) return;
        const _e = wg(oe.status);
        o.value = $r(t.doc, le, oe.status, fe), s(), !_e && oe.status !== "completed" && (c.value = oe.error || `Run ${oe.status}.`);
      } catch (oe) {
        c.value = He(oe, "Couldn’t refresh this run.");
      } finally {
        p = !1;
      }
    }
  }
  const g = [];
  try {
    const X = yi(`kickside.thread.${n}`, (le) => {
      gg(le, n) && y();
    });
    typeof X == "function" && g.push(X);
    const oe = yi("@visibility", (le) => {
      le === !0 && y();
    });
    typeof oe == "function" && g.push(oe);
  } catch {
  }
  const _ = j(!1), k = j([]), w = j(!1), b = j("");
  async function S() {
    w.value = !0, b.value = "";
    try {
      k.value = await Pd(n, 20);
    } catch (X) {
      b.value = He(X, "Couldn’t load runs.");
    } finally {
      w.value = !1;
    }
  }
  function I() {
    _.value = !_.value, _.value && (A.value = !1, d.value = !1, S());
  }
  async function B(X) {
    _.value = !1, v(), r.value = X, u.value = !0;
    try {
      const { run: oe, nodes: le, errorRouted: fe } = await ai(n, X.run_id);
      if (r.value?.run_id !== X.run_id) return;
      r.value = oe, a.value = le, o.value = $r(t.doc, le, oe.status, fe), s();
    } catch (oe) {
      c.value = He(oe, "Couldn’t load this run.");
    }
  }
  const A = j(!1), T = j(!1), D = j({}), L = j(0), C = j(""), V = j(!0), m = W(() => {
    i.value;
    const X = yg(t.doc);
    return X && t.doc.nodes[X] || null;
  }), N = W(() => {
    const X = m.value;
    return X ? (X.config || {}).input_schema ?? X.input_schema : void 0;
  });
  function x(X) {
    if (!X || typeof X != "object") return !1;
    const oe = X.properties;
    return !!oe && typeof oe == "object" && Object.keys(oe).length > 0;
  }
  const F = W(() => x(N.value)), H = W(() => !T.value && V.value);
  function q(X) {
    r.value && v(), _.value = !1, d.value = !1, c.value = "", C.value = "", D.value = X, V.value = !0, L.value++, A.value = !0;
  }
  function U() {
    if (o.value.active) {
      v();
      return;
    }
    q({});
  }
  function ne() {
    A.value = !1;
  }
  async function ue(X) {
    let oe = {};
    try {
      const le = await ai(n, X.run_id);
      le.input && (oe = le.input);
    } catch {
    }
    q(oe);
  }
  function G(X) {
    D.value = X || {};
  }
  function Q(X) {
    V.value = X;
  }
  async function K() {
    const X = {};
    X.input = D.value || {}, C.value = "", T.value = !0;
    try {
      h.value = await Sg(n, X), o.value = $r(t.doc, [], "running"), A.value = !1, s(), await y();
    } catch (oe) {
      C.value = He(oe, "Couldn’t start the run.");
    } finally {
      T.value = !1;
    }
  }
  return Qe(() => {
    for (const X of g) X();
  }), {
    runId: h,
    runsOpen: _,
    runRows: k,
    runsLoading: w,
    runsError: b,
    simOpen: A,
    simBusy: T,
    simInput: D,
    simInputKey: L,
    simError: C,
    simInputValid: V,
    startInputSchema: N,
    startHasFields: F,
    canRunSimulate: H,
    stopRun: v,
    loadRuns: S,
    toggleRuns: I,
    viewRun: B,
    openSim: U,
    closeSim: ne,
    rerunSameInput: ue,
    onSimInput: G,
    onSimValid: Q,
    runSimulate: K
  };
}
function DC(e) {
  const { rootEl: t, panelOpen: n, paletteOpen: i, hasSelection: o, viewingRun: r, reframe: a } = e, s = j(!1), l = j(!1), c = W(() => n.value && (o.value || !!r.value));
  let u = null, d = 0, h = !1;
  function p() {
    const k = ++d;
    Ve(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      k === d && a();
    })));
  }
  function v() {
    const k = !i.value;
    k && s.value && c.value && (n.value = !1), i.value = k;
  }
  function y() {
    s.value && (i.value = !1), n.value = !0;
  }
  function g() {
    n.value = !1;
  }
  async function _() {
    return !s.value || !i.value ? !1 : (h = !0, i.value = !1, await Ve(), await new Promise((k) => requestAnimationFrame(() => requestAnimationFrame(() => k()))), h = !1, !0);
  }
  return ke([s, c], ([k, w], b) => {
    k && w && i.value && (i.value = !1), b && b[1] !== w && p();
  }), ke(i, (k, w) => {
    k && s.value && c.value && (n.value = !1), k !== w && !h && p();
  }), Ue(() => {
    const k = t.value;
    if (!k || typeof ResizeObserver > "u") return;
    const w = (b) => {
      b <= 0 || (s.value = b <= 1180, l.value = b <= 640);
    };
    w(k.getBoundingClientRect().width), u = new ResizeObserver((b) => w(b[0]?.contentRect.width || 0)), u.observe(k);
  }), Qe(() => {
    u?.disconnect(), u = null;
  }), { compact: s, narrow: l, inspectorVisible: c, togglePalette: v, openInspector: y, closeInspector: g, prepareCanvasAction: _ };
}
const ep = 0.7;
function tp(e = 250, t = 0.2, n = 1) {
  const i = Number.isFinite(n) ? Math.max(1, n) : 1;
  return { padding: t, minZoom: ep / i, maxZoom: 1 / i, duration: e };
}
function PC(e) {
  const t = j(null), n = j(null), i = j(null), o = W(() => (e.revision.value, t.value && e.doc().nodes[t.value] || null)), r = W(() => (e.revision.value, n.value && e.doc().edges[n.value] || null)), a = W(() => (e.revision.value, i.value && e.doc().notes[i.value] || null)), s = W(() => !!(o.value || r.value || a.value));
  function l(S, I) {
    t.value = S === "node" ? I : null, n.value = S === "edge" ? I : null, i.value = S === "note" ? I : null, e.openInspector();
  }
  function c() {
    t.value = null, n.value = null, i.value = null;
  }
  function u(S) {
    if (S.node.type === "wfContainer") return;
    const I = S.node.type === "wfNote" || S.node.type === "wfFrame";
    if (e.readOnly()) {
      I || l("node", S.node.id);
      return;
    }
    l(I ? "note" : "node", S.node.id);
  }
  function d(S) {
    e.readOnly() || l("edge", S.edge.id);
  }
  function h(S) {
    o.value && e.apply([Wd(o.value.id, S)]);
  }
  function p(S) {
    r.value && e.apply([xi(r.value.id, S)]);
  }
  function v(S) {
    a.value && e.apply([ly(a.value.id, S)]);
  }
  function y(S) {
    return S ? S.kind === "start" || S.kind === "finish" || S.kind === "error" || S.pinned === !0 || !!S.boundary : !1;
  }
  function g() {
    const S = o.value;
    if (S) {
      if (y(S)) {
        e.reportError("Start, Finish, and Error steps are locked and can’t be deleted.");
        return;
      }
      e.confirmNodeRemoval(S, () => {
        e.readOnly() || !e.doc().nodes[S.id] || (t.value === S.id && c(), e.apply([sy(S.id)]));
      });
    }
  }
  function _() {
    const S = r.value;
    S && (c(), e.apply([$i(S.id)]));
  }
  function k(S) {
    e.readOnly() || !e.doc().edges[S] || (n.value === S && c(), e.apply([$i(S)]));
  }
  function w() {
    const S = a.value;
    S && (c(), e.apply([uy(S.id)]));
  }
  function b() {
    e.readOnly() || (r.value ? _() : a.value ? w() : o.value && g());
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
    removeSelectedNode: g,
    removeSelectedEdge: _,
    removeEdge: k,
    removeSelectedNote: w,
    deleteSelection: b
  };
}
function LC() {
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
function qi(e) {
  return e === "combine";
}
function ul(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function VC(e) {
  return ul(e).mode === "first_wins" ? "first_wins" : "wait_all";
}
function zC(e, t) {
  return VC(t);
}
function BC(e) {
  return ul(e).output_mode === "array" ? "array" : "object";
}
function FC(e, t, n) {
  return { kind: "combine", config: { ...ul(e), mode: t, output_mode: n } };
}
function HC(e, t) {
  const n = e.nodes[t];
  if (!n || !qi(n.kind)) return null;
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
function qC(e) {
  return `These are the True and False arms of “${e}” — only one ever runs, so wait-all would wait forever for the other. Use first-wins here.`;
}
function UC(e) {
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
    const m = o.value;
    if (m)
      return Fa(m.source_port) ? Qm : Ll(t.doc.nodes[m.source_id]);
  }), h = W(() => {
    n.value;
    const m = o.value;
    return m ? er(t.doc.nodes[m.target_id], d.value) : void 0;
  }), p = W(() => {
    n.value;
    const m = o.value, N = m ? t.doc.nodes[m.source_id] : null;
    return N ? Je(N.title, N.ref) : "";
  }), v = W(() => {
    n.value;
    const m = o.value, N = m ? t.doc.nodes[m.target_id] : null;
    return N ? Je(N.title, N.ref) : "";
  }), y = W(() => {
    n.value;
    const m = i.value;
    if (!m) return;
    const N = Object.values(t.doc.edges).filter((x) => x.target_id === m.id);
    if (N.length === 1)
      return Ll(t.doc.nodes[N[0].source_id]);
  }), g = W(() => {
    n.value;
    const m = i.value;
    if (!m) return null;
    const N = HC(t.doc, m.id);
    if (!N) return null;
    const x = t.doc.nodes[N];
    return Je(x?.title, x?.ref) || "a Condition";
  }), _ = W(() => (n.value, i.value ? r.value.node[i.value.id] : void 0)), k = W(() => {
    n.value;
    const m = r.value.node;
    for (const N of Object.keys(t.doc.nodes))
      if (m[N] === "failed") return t.doc.nodes[N] || null;
    return null;
  }), w = W(() => {
    const m = k.value;
    return m ? Je(m.title, m.ref) || "A step" : "";
  }), b = W(() => Vl(a.value?.error)), S = W(() => b.value.generic ? "" : b.value.message), I = W(() => Vl(s.value));
  function B() {
    const m = k.value;
    m && (u("node", m.id), c.value = !0);
  }
  const A = W(() => (n.value, { nodes: Object.keys(t.doc.nodes).length, edges: Object.keys(t.doc.edges).length }));
  function T(m, N) {
    return `${m} ${N}${m === 1 ? "" : "s"}`;
  }
  const D = W(() => `${T(A.value.nodes, "step")} · ${T(A.value.edges, "connection")}`), L = W(() => (n.value, t.doc.canUndo)), C = W(() => (n.value, t.doc.canRedo)), V = W(() => (n.value, !l.value && A.value.nodes === 0 && Object.keys(t.doc.notes).length === 0));
  return {
    selectedEdgeUpstream: d,
    selectedEdgeDownstream: h,
    selectedEdgeSourceTitle: p,
    selectedEdgeTargetTitle: v,
    selectedNodeUpstream: y,
    selectedCombineConflict: g,
    selectedRunStatus: _,
    failedNode: k,
    failedNodeTitle: w,
    failedReason: S,
    runErrorView: b,
    errorView: I,
    openFailedDetails: B,
    counts: A,
    countLabel: D,
    canUndo: L,
    canRedo: C,
    isEmpty: V
  };
}
const WC = "Set a value or make it an input.", zc = {
  node_config_missing: `This step is missing required configuration. ${WC}`,
  branch_predicate_missing: "Set the condition."
};
function YC(e) {
  if (e.code === "branch_predicate_missing") return zc.branch_predicate_missing;
  const t = (e.message || "").trim();
  return t ? t.replace(/^node\s+\S+\s+/i, "").trim() || t : zc[e.code] || "This step isn’t ready to publish yet.";
}
function GC(e) {
  return e.find((t) => !!t.nodeId)?.nodeId || "";
}
function jC(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.nodeId) continue;
    const i = t.get(n.nodeId);
    i ? i.push(n) : t.set(n.nodeId, [n]);
  }
  return t;
}
function XC(e) {
  const { engine: t, workflowId: n, revision: i, error: o, notice: r, historyOpen: a, publishIssues: s, rebuild: l, select: c } = e, u = j(!1), d = j(0), h = j(!1);
  async function p() {
    try {
      const _ = await Vd(n);
      d.value = _.reduce((k, w) => Math.max(k, w.version), 0);
    } catch {
    }
  }
  async function v() {
    if (!(!d.value || h.value)) {
      h.value = !0, o.value = "";
      try {
        const _ = await Hd(n);
        Ps(Yd(_.title), _);
      } catch (_) {
        o.value = He(_, "Couldn’t export this Workflow.");
      } finally {
        h.value = !1;
      }
    }
  }
  const y = W(() => (i.value, t.doc.definitionEditSeq));
  async function g() {
    a.value = !1, u.value = !0, o.value = "", r.value = "";
    try {
      const _ = await Ig(n);
      s.value.size && (s.value = /* @__PURE__ */ new Map(), l()), _.version && (d.value = Math.max(d.value, _.version)), r.value = _.version ? `Published version ${_.version}. You can now use it in an Automation, another Workflow, or an agent.` : "Published. You can now use it in an Automation, another Workflow, or an agent.", _.version && e.published?.(_.version);
    } catch (_) {
      o.value = He(_, "Couldn’t publish this Workflow.");
      const k = /* @__PURE__ */ new Map();
      if (_ instanceof Ag) {
        for (const [b, S] of jC(_.issues)) k.set(b, YC(S[0]));
        const w = GC(_.issues);
        w && t.doc.nodes[w] && c("node", w);
      }
      s.value = k, l();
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
    doPublish: g
  };
}
const KC = "kickside-automation-manager", ZC = "Triggers", JC = "Automations that run this Workflow. Add one, or pause and edit the ones already here.", hs = "Publish this Workflow before adding a trigger";
function np(e) {
  return Number.isFinite(e) && e > 0;
}
function QC(e, t) {
  return {
    tag: KC,
    attrs: {
      "component-id": e,
      mode: "component",
      input: JSON.stringify({ sink_port: "kickside.workflows:run_sink", sink_config: { flow_ref: { kind: "flow", id: e, version: t } } })
    }
  };
}
function eN(e) {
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
    toggleRunsPanel: y
  } = e;
  async function g(D = null) {
    u(), d(D), n.value = !0, await Ve(), i.value && await Gd(i.value, t, "Workflow", _);
  }
  function _() {
    n.value = !1, h();
  }
  function k(D = null) {
    u(), o.value || d(D), o.value = !o.value, o.value && (a.value = !1, s.value = !1);
  }
  function w() {
    o.value = !1, h();
  }
  function b(D = null) {
    if (!np(l.value)) {
      c.value = `${hs}.`;
      return;
    }
    u(), d(D), r.value = !0, o.value = !1, a.value = !1, s.value = !1;
  }
  function S() {
    r.value = !1, h();
  }
  function I(D = null) {
    u(), d(D), p();
  }
  function B() {
    v(), h();
  }
  function A(D = null) {
    u(), a.value || d(D), y();
  }
  function T() {
    a.value = !1, h();
  }
  return {
    openShare: g,
    closeShare: _,
    toggleHistory: k,
    closeHistory: w,
    openAddTrigger: b,
    closeAddTrigger: S,
    openSim: I,
    closeRunDialog: B,
    toggleRuns: A,
    closeRuns: T
  };
}
function tN(e) {
  const { engine: t, layoutDir: n, viewingRun: i, canvasEl: o, apply: r, prepareCanvasAction: a, fitView: s, canvasFitOptions: l } = e;
  function c(p) {
    const v = p.nodes?.length ? p.nodes : [p.node], y = Nn(t.doc, n.value), { parentOf: g, containers: _ } = hr(t.doc, y), k = [];
    for (const w of v) {
      if (!w) continue;
      let { x: b, y: S } = w.position;
      const I = g[String(w.id)];
      if (I) {
        const B = _.find((A) => A.id === I);
        if (B) {
          const A = iC(t.doc, I, B.members, y, String(w.id)), T = t.doc.nodes[String(w.id)];
          ({ x: b, y: S } = rC(b, S, A, T ? pn(T) : void 0));
        }
      }
      t.recordLayoutEcho(String(w.id), b, S), k.push(Ct(String(w.id), b, S));
    }
    r(k);
  }
  async function u(p = t.doc.direction) {
    if (i.value) return;
    await a();
    const v = o.value?.getBoundingClientRect(), y = Xh(t.doc, p, v ? {
      width: v.width,
      height: v.height,
      minZoom: ep
    } : void 0), g = Object.entries(y).map(([_, k]) => Ct(_, k.x, k.y));
    p !== t.doc.direction && g.unshift(cy(p)), g.length && await r(g, !0);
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
function nN(e) {
  return Object.values(e.edges).map((t) => {
    const n = e.nodes[t.source_id], i = e.nodes[t.target_id], o = n ? Je(n.title, n.ref) : "Missing source step", r = i ? Je(i.title, i.ref) : "Missing destination step", a = t.source_port ? t.source_port === Nt.id ? Nt.label : (n ? Rn(n).find((s) => s.id === t.source_port)?.label : void 0) || t.source_port : "Output";
    return {
      id: t.id,
      label: `${o} — ${a} to ${r}`
    };
  });
}
function oN(e) {
  const { engine: t, revision: n, layoutDir: i, clearIntentOverlays: o, rememberOverlayInvoker: r, restoreOverlayFocusFallback: a, onConnect: s } = e, l = j(!1), c = W(() => {
    n.value;
    const g = [];
    for (const _ of Object.values(t.doc.nodes)) {
      if (_.kind === "finish" || _.kind === "error") continue;
      const k = Je(_.title, _.ref), w = Rn(_), b = w.length > 1 || (w[0]?.id ?? "") !== "";
      for (const S of w) {
        const I = b ? S.id : i.value === "LR" ? "out-right" : "out-bottom";
        g.push({
          key: JSON.stringify([_.id, I]),
          nodeId: _.id,
          handle: I,
          label: `${k} — ${S.label || "Output"}`
        });
      }
      sl(_) && g.push({
        key: JSON.stringify([_.id, Nt.id]),
        nodeId: _.id,
        handle: Nt.id,
        label: `${k} — ${Nt.label}`
      });
    }
    return g;
  }), u = W(() => (n.value, Object.values(t.doc.nodes).filter((g) => g.kind !== "start").map((g) => ({ nodeId: g.id, label: Je(g.title, g.ref) })))), d = W(() => (n.value, nN(t.doc))), h = W(() => i.value === "LR" ? "in-left" : "in-top");
  function p(g = null) {
    o(), r(g), l.value = !0;
  }
  function v() {
    l.value = !1, a();
  }
  function y(g) {
    s(g);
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
function iN(e) {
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
  function v(L) {
    t.value || (L.preventDefault(), L.stopPropagation(), u.value = { x: L.clientX, y: L.clientY });
  }
  function y(L) {
    v(L);
  }
  function g(L) {
    L.event instanceof MouseEvent && (L.node.type === "wfFrame" || L.node.type === "wfNote") && v(L.event);
  }
  function _() {
    u.value = null;
  }
  function k() {
    const L = u.value;
    if (!L) return { x: 0, y: 0 };
    const C = i({ x: L.x, y: L.y });
    return { x: Math.round(C.x), y: Math.round(C.y) };
  }
  function w() {
    _(), n.value = !0, s();
  }
  function b() {
    const L = k();
    _(), r(L);
  }
  function S() {
    const L = k();
    _(), a(L);
  }
  function I(L) {
    p = !1, h = L?.nodeId && L?.handleType === "source" ? { node: L.nodeId, handle: L.handleId ?? void 0 } : null;
  }
  function B(L) {
    p = !0, l(L);
  }
  function A(L) {
    c();
    const C = h;
    if (h = null, p || !C || t.value || !(L instanceof MouseEvent)) return;
    const V = L.target;
    !V || !V.classList.contains("vue-flow__pane") || (d.value = { x: L.clientX, y: L.clientY, source: C.node, sourceHandle: C.handle });
  }
  function T() {
    d.value = null;
  }
  function D(L) {
    const C = d.value;
    if (!C) return;
    T();
    const V = i({ x: C.x, y: C.y }), m = o(L, { x: Math.round(V.x), y: Math.round(V.y) });
    l({ source: C.source, sourceHandle: C.sourceHandle ?? null, target: m, targetHandle: null });
  }
  return {
    paneMenu: u,
    openPaneMenu: v,
    onPaneContextMenu: y,
    onNodeContextMenu: g,
    closePaneMenu: _,
    menuAddStep: w,
    menuAddNote: b,
    menuAddFrame: S,
    dropPicker: d,
    onConnectStart: I,
    onConnect: B,
    onConnectEnd: A,
    closeDropPicker: T,
    dropPickerPick: D
  };
}
function Bc(e, t, n, i, o = 12, r = 14) {
  const a = t.left + n / 2 + o, s = t.right - n / 2 - o, l = a <= s ? Math.min(Math.max(e.left, a), s) : (t.left + t.right) / 2, c = t.top + i + r + o, u = t.bottom - o, d = c <= u ? Math.min(Math.max(e.top, c), u) : Math.max(t.top + o, u);
  return { left: l, top: d };
}
function rN(e, t, n, i) {
  return {
    left: e.left - t / 2,
    right: e.left + t / 2,
    top: e.top - i - n,
    bottom: e.top - i
  };
}
function aN(e, t) {
  const n = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), i = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
  return n * i;
}
function sN(e, t, n, i, o, r = 12, a = 14) {
  const s = [e];
  for (const u of o)
    s.push(
      { left: e.left, top: u.top - r },
      { left: e.left, top: u.bottom + i + a + r },
      { left: u.left - n / 2 - r, top: e.top },
      { left: u.right + n / 2 + r, top: e.top }
    );
  let l = Bc(s[0], t, n, i, r, a), c = Number.POSITIVE_INFINITY;
  for (const u of s) {
    const d = Bc(u, t, n, i, r, a), h = rN(d, n, i, a), p = o.reduce((g, _) => g + aN(h, _), 0), v = (d.left - e.left) ** 2 + (d.top - e.top) ** 2, y = p * 1e6 + v;
    y < c && (l = d, c = y);
  }
  return l;
}
function lN(e, t, n) {
  return {
    left: Math.min(Math.max(e.left + 14, 8), Math.max(8, t - 190)),
    top: Math.min(Math.max(e.top + 14, 8), Math.max(8, n - 44))
  };
}
function uN(e) {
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
  } = e, p = j(null), v = xs(/* @__PURE__ */ new Map()), y = j(0);
  ke(l, () => {
    for (const T of [...v.keys()]) u.has(T) || v.delete(T);
    c.value || (p.value = null), h();
  }), ke(() => c.value?.id, () => {
    p.value = null;
  });
  function g(T, D) {
    return !!T && Math.abs(T.width - D.width) < 0.5 && Math.abs(T.height - D.height) < 0.5;
  }
  function _(T) {
    g(p.value, T) || (p.value = T, y.value++);
  }
  function k(T, D) {
    g(v.get(T), D) || (v.set(T, D), y.value++);
  }
  function w(T) {
    const D = o(T);
    if (!D) return null;
    const L = D.computedPosition || D.position, C = D.dimensions || { width: 180, height: 64 };
    return L ? { x: L.x + (C.width || 180) / 2, y: L.y + (C.height || 64) / 2 } : null;
  }
  function b(T) {
    const D = r();
    return n.value.flatMap((L) => {
      const C = o(L.id);
      if (!C) return [];
      const V = C.computedPosition || C.position, m = C.dimensions || { width: 180, height: 64 };
      if (!V) return [];
      const N = T.left + D.x + V.x * D.zoom, x = T.top + D.y + V.y * D.zoom;
      return [{
        left: N,
        top: x,
        right: N + (m.width || 180) * D.zoom,
        bottom: x + (m.height || 64) * D.zoom
      }];
    });
  }
  function S(T, D, L) {
    const C = w(T), V = w(D);
    if (!C || !V) return null;
    const m = i.value?.getBoundingClientRect(), N = r(), x = (C.x + V.x) / 2, F = (C.y + V.y) / 2, H = { left: (m?.left || 0) + N.x + x * N.zoom, top: (m?.top || 0) + N.y + F * N.zoom };
    return m ? {
      ...sN(H, m, L.width, L.height, b(m)),
      maxHeight: Math.max(80, m.height - 24)
    } : { ...H, maxHeight: Math.max(80, window.innerHeight - 24) };
  }
  const I = W(() => {
    a.value, s.value, l.value, y.value;
    const T = c.value;
    return T ? S(T.sourceId, T.targetId, p.value || { width: 300, height: 1 }) : null;
  }), B = W(() => {
    a.value, s.value, l.value, y.value;
    const T = [];
    for (const D of u.values()) {
      if (!t.doc.edges[D.id]) continue;
      const L = v.get(D.id), C = S(D.sourceId, D.targetId, L || { width: 300, height: 1 });
      C && T.push({ id: D.id, entry: D, left: C.left, top: C.top, maxHeight: C.maxHeight, placed: !!L });
    }
    return T;
  }), A = W(() => d.value ? lN(
    { left: d.value.x, top: d.value.y },
    window.innerWidth,
    window.innerHeight
  ) : null);
  return {
    pendingOverlaySize: p,
    autoOverlaySizes: v,
    pendingAnchor: I,
    autoMapAnchored: B,
    connectHintPosition: A,
    measurePending: _,
    measureAuto: k
  };
}
function cN(e) {
  return Array.isArray(e) ? e : [];
}
function Ke(e) {
  if (e == null) return "";
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e;
    return Ke(t.message ?? t.error ?? t.code);
  }
  return "";
}
async function dN(e, t) {
  try {
    const n = [];
    let i = 0;
    do {
      const o = e.includes("?") ? "&" : "?", a = (await Vn.get(`${e}${o}limit=100&offset=${i}`)).data;
      if (a && a.success === !1) return { rows: [], error: Ke(a.error) || `${e} failed` };
      n.push(...cN(a?.[t]));
      const s = a?.next_offset;
      if (s != null && (typeof s != "number" || !Number.isSafeInteger(s) || s <= i)) return { rows: [], error: `${e} returns an invalid offset` };
      i = s ?? void 0;
    } while (i !== void 0);
    return { rows: n };
  } catch (n) {
    return { rows: [], error: n instanceof Error ? n.message : `couldn’t load ${e}` };
  }
}
function fN(e) {
  return {
    id: Ke(e.id),
    label: Ke(e.label) || Ke(e.id),
    category: e.category ? Ke(e.category) : void 0,
    icon: e.icon ? Ke(e.icon) : void 0,
    hue: e.hue ? Ke(e.hue) : void 0,
    blurb: Ke(e.blurb),
    waits: e.waits === !0,
    ports: Array.isArray(e.ports) ? e.ports.map((t) => ({
      id: Ke(t.id),
      label: Ke(t.label) || il(Ke(t.id)) || "Output",
      condition: t.condition != null ? Ke(t.condition) : void 0,
      direction: t.direction != null ? Ke(t.direction) : void 0,
      schema: t.schema
    })) : void 0,
    input_schema: e.input_schema,
    config_schema: e.config_schema,
    config_wc: e.config_wc ? Ke(e.config_wc) : void 0,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    source_kind: Ke(e.source_kind) === "tool" ? "tool" : "block",
    tool: e.tool === !0 || Ke(e.source_kind) === "tool",
    public: e.public === !0,
    execution: e.execution
  };
}
function hN(e) {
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
const pN = [
  { paletteId: "logic:branch", kind: "branch", category: "Logic", title: Ze.branch.label, subtitle: "Choose a path from a condition", icon: Ze.branch.icon },
  { paletteId: "logic:combine", kind: "combine", category: "Logic", title: Ze.combine.label, subtitle: "Bring several paths back into one", icon: Ze.combine.icon },
  { paletteId: "logic:for-each", kind: "for_each", category: "Logic", title: Ze.for_each.label, subtitle: "Run the same steps once per array item", icon: Ze.for_each.icon },
  { paletteId: "logic:cycle", kind: "cycle", category: "Logic", title: Ze.cycle.label, subtitle: "Repeat while a condition holds", icon: Ze.cycle.icon },
  {
    paletteId: "flow:published",
    kind: "flow",
    category: "Workflows",
    title: Ze.flow.label,
    subtitle: "Compose an exact published Workflow",
    icon: Ze.flow.icon
  }
], vN = [
  { paletteId: "boundary:start", kind: "start", category: "Structure", title: Ze.start.label, subtitle: "Declares the run input", icon: Ze.start.icon },
  { paletteId: "boundary:finish", kind: "finish", category: "Structure", title: Ze.finish.label, subtitle: "Declares the successful output", icon: Ze.finish.icon },
  { paletteId: "boundary:error", kind: "error", category: "Structure", title: Ze.error.label, subtitle: "Declares the failed output", icon: Ze.error.icon }
], mN = 12;
function gN(e) {
  const n = (e || "").split(":")[0].split(".").filter(Boolean), i = n.length >= 2 ? n[1] : n[0];
  return i ? il(i) : "Other";
}
function yN(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = gN(n.ref);
    t.has(i) || t.set(i, []), t.get(i).push(n);
  }
  return [...t.entries()].sort((n, i) => n[0].localeCompare(i[0])).map(([n, i]) => ({ module: n, items: [...i].sort((o, r) => o.title.localeCompare(r.title)) }));
}
const wN = "Notes";
function bN(e, t, n) {
  const i = t.trim().toLowerCase(), o = /* @__PURE__ */ new Map(), r = [...n];
  for (const a of n) o.set(a, []);
  for (const a of e)
    i && !`${a.title} ${a.subtitle} ${a.ref || ""} ${a.kind} ${a.category}`.toLowerCase().includes(i) || (o.has(a.category) || (o.set(a.category, []), r.push(a.category)), o.get(a.category).push(a));
  return r.filter((a) => a === wN || (o.get(a)?.length ?? 0) > 0).map((a) => ({ cat: a, items: o.get(a) || [] }));
}
async function _N() {
  const e = await dN("/api/v1/workflows/blocks?fields=blurb,input_schema,config_schema,config_wc,output_schema,error_schema,ports,execution", "blocks"), t = e.rows.map(fN).filter((i) => i.id && i.public === !0);
  return eg(t), { items: [
    ...vN,
    ...t.map(hN),
    ...pN
  ], errors: e.error ? [e.error] : [] };
}
function kN(e) {
  const { workflowId: t, engine: n, catalog: i, catalogErrors: o, catalogLoading: r, load: a, loadPublishedState: s, rebuild: l } = e;
  async function c() {
    try {
      const d = await _N();
      i.value = d.items, o.value = d.errors;
    } catch (d) {
      i.value = [], o.value = [He(d, "Couldn’t load Workflow steps.")];
    } finally {
      r.value = !1;
    }
    await a(!0), s();
  }
  md(c);
  let u = [];
  Ue(() => {
    try {
      u.push(
        yi(`workflow.${t}`, (d) => {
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
  }), Qe(() => {
    for (const d of u)
      try {
        d();
      } catch {
      }
    u = [];
  });
}
var Lt = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(Lt || {});
const op = function({ dimensions: e, size: t, color: n }) {
  return Le("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, ip = function({ radius: e, color: t }) {
  return Le("circle", { cx: e, cy: e, r: e, fill: t });
};
Lt.Lines + "", Lt.Dots + "";
const EN = {
  [Lt.Dots]: "#81818a",
  [Lt.Lines]: "#eee"
}, xN = ["id", "x", "y", "width", "height", "patternTransform"], $N = {
  key: 2,
  height: "100",
  width: "100"
}, SN = ["fill"], CN = ["x", "y", "fill"], NN = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, rp = /* @__PURE__ */ we({
  ...NN,
  props: {
    id: {},
    variant: { default: () => Lt.Dots },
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
    const { id: t, viewport: n } = Pe(), i = W(() => {
      const a = n.value.zoom, [s, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [s * a || 1, l * a || 1], u = e.size * a, [d, h] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], p = [d * a || 1 + c[0] / 2, h * a || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: p,
        size: u
      };
    }), o = Ne(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = Ne(() => e.color || e.patternColor || EN[e.variant || Lt.Dots]);
    return (a, s) => ($(), O("svg", {
      class: "vue-flow__background vue-flow__container",
      style: qe({
        height: `${a.height > 100 ? 100 : a.height}%`,
        width: `${a.width > 100 ? 100 : a.width}%`
      })
    }, [
      ze(a.$slots, "pattern-container", { id: o.value }, () => [
        E("pattern", {
          id: o.value,
          x: f(n).x % i.value.scaledGap[0],
          y: f(n).y % i.value.scaledGap[1],
          width: i.value.scaledGap[0],
          height: i.value.scaledGap[1],
          patternTransform: `translate(-${i.value.offset[0]},-${i.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          ze(a.$slots, "pattern", {}, () => [
            a.variant === f(Lt).Lines ? ($(), se(f(op), {
              key: 0,
              size: a.lineWidth,
              color: r.value,
              dimensions: i.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : a.variant === f(Lt).Dots ? ($(), se(f(ip), {
              key: 1,
              color: r.value,
              radius: i.value.size / 2
            }, null, 8, ["color", "radius"])) : J("", !0),
            a.bgColor ? ($(), O("svg", $N, [
              E("rect", {
                width: "100%",
                height: "100%",
                fill: a.bgColor
              }, null, 8, SN)
            ])) : J("", !0)
          ])
        ], 8, xN)
      ]),
      E("rect", {
        x: a.x,
        y: a.y,
        width: "100%",
        height: "100%",
        fill: `url(#${o.value})`
      }, null, 8, CN),
      ze(a.$slots, "default", { id: o.value })
    ], 4));
  }
}), IN = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, AN = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, TN = {
  type: "button",
  class: "vue-flow__controls-button"
};
function MN(e, t, n, i, o, r) {
  return $(), O("button", TN, [
    ze(e.$slots, "default")
  ]);
}
const Jo = /* @__PURE__ */ AN(IN, [["render", MN]]), ON = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, RN = /* @__PURE__ */ E("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), DN = [
  RN
];
function PN(e, t) {
  return $(), O("svg", ON, DN);
}
const LN = { render: PN }, VN = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, zN = /* @__PURE__ */ E("path", { d: "M0 0h32v4.2H0z" }, null, -1), BN = [
  zN
];
function FN(e, t) {
  return $(), O("svg", VN, BN);
}
const HN = { render: FN }, qN = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, UN = /* @__PURE__ */ E("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), WN = [
  UN
];
function YN(e, t) {
  return $(), O("svg", qN, WN);
}
const GN = { render: YN }, jN = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, XN = /* @__PURE__ */ E("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), KN = [
  XN
];
function ZN(e, t) {
  return $(), O("svg", jN, KN);
}
const JN = { render: ZN }, QN = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, e2 = /* @__PURE__ */ E("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), t2 = [
  e2
];
function n2(e, t) {
  return $(), O("svg", QN, t2);
}
const o2 = { render: n2 }, i2 = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, r2 = /* @__PURE__ */ we({
  ...i2,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => $f.BottomLeft }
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
    } = Pe(), h = Ne(() => n.value || i.value || o.value), p = Ne(() => c.value.zoom <= u.value), v = Ne(() => c.value.zoom >= d.value);
    function y() {
      a(), t("zoomIn");
    }
    function g() {
      s(), t("zoomOut");
    }
    function _() {
      l(e.fitViewParams), t("fitView");
    }
    function k() {
      r(!h.value), t("interactionChange", !h.value);
    }
    return (w, b) => ($(), se(f(eh), {
      class: "vue-flow__controls",
      position: w.position
    }, {
      default: ie(() => [
        ze(w.$slots, "top"),
        w.showZoom ? ($(), O(de, { key: 0 }, [
          ze(w.$slots, "control-zoom-in", {}, () => [
            z(Jo, {
              class: "vue-flow__controls-zoomin",
              disabled: v.value,
              onClick: y
            }, {
              default: ie(() => [
                ze(w.$slots, "icon-zoom-in", {}, () => [
                  ($(), se(Xt(f(LN))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          ze(w.$slots, "control-zoom-out", {}, () => [
            z(Jo, {
              class: "vue-flow__controls-zoomout",
              disabled: p.value,
              onClick: g
            }, {
              default: ie(() => [
                ze(w.$slots, "icon-zoom-out", {}, () => [
                  ($(), se(Xt(f(HN))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : J("", !0),
        w.showFitView ? ze(w.$slots, "control-fit-view", { key: 1 }, () => [
          z(Jo, {
            class: "vue-flow__controls-fitview",
            onClick: _
          }, {
            default: ie(() => [
              ze(w.$slots, "icon-fit-view", {}, () => [
                ($(), se(Xt(f(GN))))
              ])
            ]),
            _: 3
          })
        ]) : J("", !0),
        w.showInteractive ? ze(w.$slots, "control-interactive", { key: 2 }, () => [
          w.showInteractive ? ($(), se(Jo, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: k
          }, {
            default: ie(() => [
              h.value ? ze(w.$slots, "icon-unlock", { key: 0 }, () => [
                ($(), se(Xt(f(o2))))
              ]) : J("", !0),
              h.value ? J("", !0) : ze(w.$slots, "icon-lock", { key: 1 }, () => [
                ($(), se(Xt(f(JN))))
              ])
            ]),
            _: 3
          })) : J("", !0)
        ]) : J("", !0),
        ze(w.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var a2 = { value: () => {
} };
function cl() {
  for (var e = 0, t = arguments.length, n = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in n || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    n[i] = [];
  }
  return new pi(n);
}
function pi(e) {
  this._ = e;
}
function s2(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var i = "", o = n.indexOf(".");
    if (o >= 0 && (i = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: i };
  });
}
pi.prototype = cl.prototype = {
  constructor: pi,
  on: function(e, t) {
    var n = this._, i = s2(e + "", n), o, r = -1, a = i.length;
    if (arguments.length < 2) {
      for (; ++r < a; ) if ((o = (e = i[r]).type) && (o = l2(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < a; )
      if (o = (e = i[r]).type) n[o] = Fc(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = Fc(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new pi(e);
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
function l2(e, t) {
  for (var n = 0, i = e.length, o; n < i; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function Fc(e, t, n) {
  for (var i = 0, o = e.length; i < o; ++i)
    if (e[i].name === t) {
      e[i] = a2, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var ps = "http://www.w3.org/1999/xhtml";
const Hc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ps,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function pr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Hc.hasOwnProperty(t) ? { space: Hc[t], local: e } : e;
}
function u2(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === ps && t.documentElement.namespaceURI === ps ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function c2(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function ap(e) {
  var t = pr(e);
  return (t.local ? c2 : u2)(t);
}
function d2() {
}
function dl(e) {
  return e == null ? d2 : function() {
    return this.querySelector(e);
  };
}
function f2(e) {
  typeof e != "function" && (e = dl(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = new Array(a), l, c, u = 0; u < a; ++u)
      (l = r[u]) && (c = e.call(l, l.__data__, u, r)) && ("__data__" in l && (c.__data__ = l.__data__), s[u] = c);
  return new st(i, this._parents);
}
function h2(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function p2() {
  return [];
}
function sp(e) {
  return e == null ? p2 : function() {
    return this.querySelectorAll(e);
  };
}
function v2(e) {
  return function() {
    return h2(e.apply(this, arguments));
  };
}
function m2(e) {
  typeof e == "function" ? e = v2(e) : e = sp(e);
  for (var t = this._groups, n = t.length, i = [], o = [], r = 0; r < n; ++r)
    for (var a = t[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && (i.push(e.call(l, l.__data__, c, a)), o.push(l));
  return new st(i, o);
}
function lp(e) {
  return function() {
    return this.matches(e);
  };
}
function up(e) {
  return function(t) {
    return t.matches(e);
  };
}
var g2 = Array.prototype.find;
function y2(e) {
  return function() {
    return g2.call(this.children, e);
  };
}
function w2() {
  return this.firstElementChild;
}
function b2(e) {
  return this.select(e == null ? w2 : y2(typeof e == "function" ? e : up(e)));
}
var _2 = Array.prototype.filter;
function k2() {
  return Array.from(this.children);
}
function E2(e) {
  return function() {
    return _2.call(this.children, e);
  };
}
function x2(e) {
  return this.selectAll(e == null ? k2 : E2(typeof e == "function" ? e : up(e)));
}
function $2(e) {
  typeof e != "function" && (e = lp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new st(i, this._parents);
}
function cp(e) {
  return new Array(e.length);
}
function S2() {
  return new st(this._enter || this._groups.map(cp), this._parents);
}
function Ui(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Ui.prototype = {
  constructor: Ui,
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
function C2(e) {
  return function() {
    return e;
  };
}
function N2(e, t, n, i, o, r) {
  for (var a = 0, s, l = t.length, c = r.length; a < c; ++a)
    (s = t[a]) ? (s.__data__ = r[a], i[a] = s) : n[a] = new Ui(e, r[a]);
  for (; a < l; ++a)
    (s = t[a]) && (o[a] = s);
}
function I2(e, t, n, i, o, r, a) {
  var s, l, c = /* @__PURE__ */ new Map(), u = t.length, d = r.length, h = new Array(u), p;
  for (s = 0; s < u; ++s)
    (l = t[s]) && (h[s] = p = a.call(l, l.__data__, s, t) + "", c.has(p) ? o[s] = l : c.set(p, l));
  for (s = 0; s < d; ++s)
    p = a.call(e, r[s], s, r) + "", (l = c.get(p)) ? (i[s] = l, l.__data__ = r[s], c.delete(p)) : n[s] = new Ui(e, r[s]);
  for (s = 0; s < u; ++s)
    (l = t[s]) && c.get(h[s]) === l && (o[s] = l);
}
function A2(e) {
  return e.__data__;
}
function T2(e, t) {
  if (!arguments.length) return Array.from(this, A2);
  var n = t ? I2 : N2, i = this._parents, o = this._groups;
  typeof e != "function" && (e = C2(e));
  for (var r = o.length, a = new Array(r), s = new Array(r), l = new Array(r), c = 0; c < r; ++c) {
    var u = i[c], d = o[c], h = d.length, p = M2(e.call(u, u && u.__data__, c, i)), v = p.length, y = s[c] = new Array(v), g = a[c] = new Array(v), _ = l[c] = new Array(h);
    n(u, d, y, g, _, p, t);
    for (var k = 0, w = 0, b, S; k < v; ++k)
      if (b = y[k]) {
        for (k >= w && (w = k + 1); !(S = g[w]) && ++w < v; ) ;
        b._next = S || null;
      }
  }
  return a = new st(a, i), a._enter = s, a._exit = l, a;
}
function M2(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function O2() {
  return new st(this._exit || this._groups.map(cp), this._parents);
}
function R2(e, t, n) {
  var i = this.enter(), o = this, r = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? r.remove() : n(r), i && o ? i.merge(o).order() : o;
}
function D2(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, i = t._groups, o = n.length, r = i.length, a = Math.min(o, r), s = new Array(o), l = 0; l < a; ++l)
    for (var c = n[l], u = i[l], d = c.length, h = s[l] = new Array(d), p, v = 0; v < d; ++v)
      (p = c[v] || u[v]) && (h[v] = p);
  for (; l < o; ++l)
    s[l] = n[l];
  return new st(s, this._parents);
}
function P2() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var i = e[t], o = i.length - 1, r = i[o], a; --o >= 0; )
      (a = i[o]) && (r && a.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(a, r), r = a);
  return this;
}
function L2(e) {
  e || (e = V2);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, i = n.length, o = new Array(i), r = 0; r < i; ++r) {
    for (var a = n[r], s = a.length, l = o[r] = new Array(s), c, u = 0; u < s; ++u)
      (c = a[u]) && (l[u] = c);
    l.sort(t);
  }
  return new st(o, this._parents).order();
}
function V2(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function z2() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function B2() {
  return Array.from(this);
}
function F2() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length; o < r; ++o) {
      var a = i[o];
      if (a) return a;
    }
  return null;
}
function H2() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function q2() {
  return !this.node();
}
function U2(e) {
  for (var t = this._groups, n = 0, i = t.length; n < i; ++n)
    for (var o = t[n], r = 0, a = o.length, s; r < a; ++r)
      (s = o[r]) && e.call(s, s.__data__, r, o);
  return this;
}
function W2(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Y2(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function G2(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function j2(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function X2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function K2(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Z2(e, t) {
  var n = pr(e);
  if (arguments.length < 2) {
    var i = this.node();
    return n.local ? i.getAttributeNS(n.space, n.local) : i.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Y2 : W2 : typeof t == "function" ? n.local ? K2 : X2 : n.local ? j2 : G2)(n, t));
}
function dp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function J2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Q2(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function eI(e, t, n) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, n);
  };
}
function tI(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? J2 : typeof t == "function" ? eI : Q2)(e, t, n ?? "")) : Dn(this.node(), e);
}
function Dn(e, t) {
  return e.style.getPropertyValue(t) || dp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function nI(e) {
  return function() {
    delete this[e];
  };
}
function oI(e, t) {
  return function() {
    this[e] = t;
  };
}
function iI(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function rI(e, t) {
  return arguments.length > 1 ? this.each((t == null ? nI : typeof t == "function" ? iI : oI)(e, t)) : this.node()[e];
}
function fp(e) {
  return e.trim().split(/^|\s+/);
}
function fl(e) {
  return e.classList || new hp(e);
}
function hp(e) {
  this._node = e, this._names = fp(e.getAttribute("class") || "");
}
hp.prototype = {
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
function pp(e, t) {
  for (var n = fl(e), i = -1, o = t.length; ++i < o; ) n.add(t[i]);
}
function vp(e, t) {
  for (var n = fl(e), i = -1, o = t.length; ++i < o; ) n.remove(t[i]);
}
function aI(e) {
  return function() {
    pp(this, e);
  };
}
function sI(e) {
  return function() {
    vp(this, e);
  };
}
function lI(e, t) {
  return function() {
    (t.apply(this, arguments) ? pp : vp)(this, e);
  };
}
function uI(e, t) {
  var n = fp(e + "");
  if (arguments.length < 2) {
    for (var i = fl(this.node()), o = -1, r = n.length; ++o < r; ) if (!i.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? lI : t ? aI : sI)(n, t));
}
function cI() {
  this.textContent = "";
}
function dI(e) {
  return function() {
    this.textContent = e;
  };
}
function fI(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function hI(e) {
  return arguments.length ? this.each(e == null ? cI : (typeof e == "function" ? fI : dI)(e)) : this.node().textContent;
}
function pI() {
  this.innerHTML = "";
}
function vI(e) {
  return function() {
    this.innerHTML = e;
  };
}
function mI(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function gI(e) {
  return arguments.length ? this.each(e == null ? pI : (typeof e == "function" ? mI : vI)(e)) : this.node().innerHTML;
}
function yI() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function wI() {
  return this.each(yI);
}
function bI() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function _I() {
  return this.each(bI);
}
function kI(e) {
  var t = typeof e == "function" ? e : ap(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function EI() {
  return null;
}
function xI(e, t) {
  var n = typeof e == "function" ? e : ap(e), i = t == null ? EI : typeof t == "function" ? t : dl(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function $I() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function SI() {
  return this.each($I);
}
function CI() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function NI() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function II(e) {
  return this.select(e ? NI : CI);
}
function AI(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function TI(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function MI(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", i = t.indexOf(".");
    return i >= 0 && (n = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: n };
  });
}
function OI(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, i = -1, o = t.length, r; n < o; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++i] = r;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function RI(e, t, n) {
  return function() {
    var i = this.__on, o, r = TI(t);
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
function DI(e, t, n) {
  var i = MI(e + ""), o, r = i.length, a;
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
  for (s = t ? RI : OI, o = 0; o < r; ++o) this.each(s(i[o], t, n));
  return this;
}
function mp(e, t, n) {
  var i = dp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = i.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function PI(e, t) {
  return function() {
    return mp(this, e, t);
  };
}
function LI(e, t) {
  return function() {
    return mp(this, e, t.apply(this, arguments));
  };
}
function VI(e, t) {
  return this.each((typeof t == "function" ? LI : PI)(e, t));
}
function* zI() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var i = e[t], o = 0, r = i.length, a; o < r; ++o)
      (a = i[o]) && (yield a);
}
var gp = [null];
function st(e, t) {
  this._groups = e, this._parents = t;
}
function Mo() {
  return new st([[document.documentElement]], gp);
}
function BI() {
  return this;
}
st.prototype = Mo.prototype = {
  constructor: st,
  select: f2,
  selectAll: m2,
  selectChild: b2,
  selectChildren: x2,
  filter: $2,
  data: T2,
  enter: S2,
  exit: O2,
  join: R2,
  merge: D2,
  selection: BI,
  order: P2,
  sort: L2,
  call: z2,
  nodes: B2,
  node: F2,
  size: H2,
  empty: q2,
  each: U2,
  attr: Z2,
  style: tI,
  property: rI,
  classed: uI,
  text: hI,
  html: gI,
  raise: wI,
  lower: _I,
  append: kI,
  insert: xI,
  remove: SI,
  clone: II,
  datum: AI,
  on: DI,
  dispatch: VI,
  [Symbol.iterator]: zI
};
function Kt(e) {
  return typeof e == "string" ? new st([[document.querySelector(e)]], [document.documentElement]) : new st([[e]], gp);
}
function FI(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Yt(e, t) {
  if (e = FI(e), t === void 0 && (t = e.currentTarget), t) {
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
const vs = { capture: !0, passive: !1 };
function ms(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function HI(e) {
  var t = e.document.documentElement, n = Kt(e).on("dragstart.drag", ms, vs);
  "onselectstart" in t ? n.on("selectstart.drag", ms, vs) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function qI(e, t) {
  var n = e.document.documentElement, i = Kt(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ms, vs), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in n ? i.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function hl(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function yp(e, t) {
  var n = Object.create(e.prototype);
  for (var i in t) n[i] = t[i];
  return n;
}
function Oo() {
}
var ko = 0.7, Wi = 1 / ko, In = "\\s*([+-]?\\d+)\\s*", Eo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", At = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", UI = /^#([0-9a-f]{3,8})$/, WI = new RegExp(`^rgb\\(${In},${In},${In}\\)$`), YI = new RegExp(`^rgb\\(${At},${At},${At}\\)$`), GI = new RegExp(`^rgba\\(${In},${In},${In},${Eo}\\)$`), jI = new RegExp(`^rgba\\(${At},${At},${At},${Eo}\\)$`), XI = new RegExp(`^hsl\\(${Eo},${At},${At}\\)$`), KI = new RegExp(`^hsla\\(${Eo},${At},${At},${Eo}\\)$`), qc = {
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
hl(Oo, xo, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Uc,
  // Deprecated! Use color.formatHex.
  formatHex: Uc,
  formatHex8: ZI,
  formatHsl: JI,
  formatRgb: Wc,
  toString: Wc
});
function Uc() {
  return this.rgb().formatHex();
}
function ZI() {
  return this.rgb().formatHex8();
}
function JI() {
  return wp(this).formatHsl();
}
function Wc() {
  return this.rgb().formatRgb();
}
function xo(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = UI.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Yc(t) : n === 3 ? new it(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Qo(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Qo(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = WI.exec(e)) ? new it(t[1], t[2], t[3], 1) : (t = YI.exec(e)) ? new it(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = GI.exec(e)) ? Qo(t[1], t[2], t[3], t[4]) : (t = jI.exec(e)) ? Qo(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = XI.exec(e)) ? Xc(t[1], t[2] / 100, t[3] / 100, 1) : (t = KI.exec(e)) ? Xc(t[1], t[2] / 100, t[3] / 100, t[4]) : qc.hasOwnProperty(e) ? Yc(qc[e]) : e === "transparent" ? new it(NaN, NaN, NaN, 0) : null;
}
function Yc(e) {
  return new it(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Qo(e, t, n, i) {
  return i <= 0 && (e = t = n = NaN), new it(e, t, n, i);
}
function QI(e) {
  return e instanceof Oo || (e = xo(e)), e ? (e = e.rgb(), new it(e.r, e.g, e.b, e.opacity)) : new it();
}
function gs(e, t, n, i) {
  return arguments.length === 1 ? QI(e) : new it(e, t, n, i ?? 1);
}
function it(e, t, n, i) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +i;
}
hl(it, gs, yp(Oo, {
  brighter(e) {
    return e = e == null ? Wi : Math.pow(Wi, e), new it(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ko : Math.pow(ko, e), new it(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new it(cn(this.r), cn(this.g), cn(this.b), Yi(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Gc,
  // Deprecated! Use color.formatHex.
  formatHex: Gc,
  formatHex8: eA,
  formatRgb: jc,
  toString: jc
}));
function Gc() {
  return `#${sn(this.r)}${sn(this.g)}${sn(this.b)}`;
}
function eA() {
  return `#${sn(this.r)}${sn(this.g)}${sn(this.b)}${sn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function jc() {
  const e = Yi(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${cn(this.r)}, ${cn(this.g)}, ${cn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Yi(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function cn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function sn(e) {
  return e = cn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Xc(e, t, n, i) {
  return i <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new vt(e, t, n, i);
}
function wp(e) {
  if (e instanceof vt) return new vt(e.h, e.s, e.l, e.opacity);
  if (e instanceof Oo || (e = xo(e)), !e) return new vt();
  if (e instanceof vt) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, i = e.b / 255, o = Math.min(t, n, i), r = Math.max(t, n, i), a = NaN, s = r - o, l = (r + o) / 2;
  return s ? (t === r ? a = (n - i) / s + (n < i) * 6 : n === r ? a = (i - t) / s + 2 : a = (t - n) / s + 4, s /= l < 0.5 ? r + o : 2 - r - o, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new vt(a, s, l, e.opacity);
}
function tA(e, t, n, i) {
  return arguments.length === 1 ? wp(e) : new vt(e, t, n, i ?? 1);
}
function vt(e, t, n, i) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +i;
}
hl(vt, tA, yp(Oo, {
  brighter(e) {
    return e = e == null ? Wi : Math.pow(Wi, e), new vt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ko : Math.pow(ko, e), new vt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, i = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - i;
    return new it(
      Ra(e >= 240 ? e - 240 : e + 120, o, i),
      Ra(e, o, i),
      Ra(e < 120 ? e + 240 : e - 120, o, i),
      this.opacity
    );
  },
  clamp() {
    return new vt(Kc(this.h), ei(this.s), ei(this.l), Yi(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Yi(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Kc(this.h)}, ${ei(this.s) * 100}%, ${ei(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Kc(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ei(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ra(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const bp = (e) => () => e;
function nA(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function oA(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(i) {
    return Math.pow(e + i * t, n);
  };
}
function iA(e) {
  return (e = +e) == 1 ? _p : function(t, n) {
    return n - t ? oA(t, n, e) : bp(isNaN(t) ? n : t);
  };
}
function _p(e, t) {
  var n = t - e;
  return n ? nA(e, n) : bp(isNaN(e) ? t : e);
}
const Zc = (function e(t) {
  var n = iA(t);
  function i(o, r) {
    var a = n((o = gs(o)).r, (r = gs(r)).r), s = n(o.g, r.g), l = n(o.b, r.b), c = _p(o.opacity, r.opacity);
    return function(u) {
      return o.r = a(u), o.g = s(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function jt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var ys = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Da = new RegExp(ys.source, "g");
function rA(e) {
  return function() {
    return e;
  };
}
function aA(e) {
  return function(t) {
    return e(t) + "";
  };
}
function sA(e, t) {
  var n = ys.lastIndex = Da.lastIndex = 0, i, o, r, a = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (i = ys.exec(e)) && (o = Da.exec(t)); )
    (r = o.index) > n && (r = t.slice(n, r), s[a] ? s[a] += r : s[++a] = r), (i = i[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l.push({ i: a, x: jt(i, o) })), n = Da.lastIndex;
  return n < t.length && (r = t.slice(n), s[a] ? s[a] += r : s[++a] = r), s.length < 2 ? l[0] ? aA(l[0].x) : rA(t) : (t = l.length, function(c) {
    for (var u = 0, d; u < t; ++u) s[(d = l[u]).i] = d.x(c);
    return s.join("");
  });
}
var Jc = 180 / Math.PI, ws = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function kp(e, t, n, i, o, r) {
  var a, s, l;
  return (a = Math.sqrt(e * e + t * t)) && (e /= a, t /= a), (l = e * n + t * i) && (n -= e * l, i -= t * l), (s = Math.sqrt(n * n + i * i)) && (n /= s, i /= s, l /= s), e * i < t * n && (e = -e, t = -t, l = -l, a = -a), {
    translateX: o,
    translateY: r,
    rotate: Math.atan2(t, e) * Jc,
    skewX: Math.atan(l) * Jc,
    scaleX: a,
    scaleY: s
  };
}
var ti;
function lA(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ws : kp(t.a, t.b, t.c, t.d, t.e, t.f);
}
function uA(e) {
  return e == null || (ti || (ti = document.createElementNS("http://www.w3.org/2000/svg", "g")), ti.setAttribute("transform", e), !(e = ti.transform.baseVal.consolidate())) ? ws : (e = e.matrix, kp(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Ep(e, t, n, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function r(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push("translate(", null, t, null, n);
      v.push({ i: y - 4, x: jt(c, d) }, { i: y - 2, x: jt(u, h) });
    } else (d || h) && p.push("translate(" + d + t + h + n);
  }
  function a(c, u, d, h) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), h.push({ i: d.push(o(d) + "rotate(", null, i) - 2, x: jt(c, u) })) : u && d.push(o(d) + "rotate(" + u + i);
  }
  function s(c, u, d, h) {
    c !== u ? h.push({ i: d.push(o(d) + "skewX(", null, i) - 2, x: jt(c, u) }) : u && d.push(o(d) + "skewX(" + u + i);
  }
  function l(c, u, d, h, p, v) {
    if (c !== d || u !== h) {
      var y = p.push(o(p) + "scale(", null, ",", null, ")");
      v.push({ i: y - 4, x: jt(c, d) }, { i: y - 2, x: jt(u, h) });
    } else (d !== 1 || h !== 1) && p.push(o(p) + "scale(" + d + "," + h + ")");
  }
  return function(c, u) {
    var d = [], h = [];
    return c = e(c), u = e(u), r(c.translateX, c.translateY, u.translateX, u.translateY, d, h), a(c.rotate, u.rotate, d, h), s(c.skewX, u.skewX, d, h), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, h), c = u = null, function(p) {
      for (var v = -1, y = h.length, g; ++v < y; ) d[(g = h[v]).i] = g.x(p);
      return d.join("");
    };
  };
}
var cA = Ep(lA, "px, ", "px)", "deg)"), dA = Ep(uA, ", ", ")", ")"), fA = 1e-12;
function Qc(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function hA(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function pA(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const vA = (function e(t, n, i) {
  function o(r, a) {
    var s = r[0], l = r[1], c = r[2], u = a[0], d = a[1], h = a[2], p = u - s, v = d - l, y = p * p + v * v, g, _;
    if (y < fA)
      _ = Math.log(h / c) / t, g = function(B) {
        return [
          s + B * p,
          l + B * v,
          c * Math.exp(t * B * _)
        ];
      };
    else {
      var k = Math.sqrt(y), w = (h * h - c * c + i * y) / (2 * c * n * k), b = (h * h - c * c - i * y) / (2 * h * n * k), S = Math.log(Math.sqrt(w * w + 1) - w), I = Math.log(Math.sqrt(b * b + 1) - b);
      _ = (I - S) / t, g = function(B) {
        var A = B * _, T = Qc(S), D = c / (n * k) * (T * pA(t * A + S) - hA(S));
        return [
          s + D * p,
          l + D * v,
          c * T / Qc(t * A + S)
        ];
      };
    }
    return g.duration = _ * 1e3 * t / Math.SQRT2, g;
  }
  return o.rho = function(r) {
    var a = Math.max(1e-3, +r), s = a * a, l = s * s;
    return e(a, s, l);
  }, o;
})(Math.SQRT2, 2, 4);
var Pn = 0, Zn = 0, Wn = 0, xp = 1e3, Gi, Jn, ji = 0, vn = 0, vr = 0, $o = typeof performance == "object" && performance.now ? performance : Date, $p = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function pl() {
  return vn || ($p(mA), vn = $o.now() + vr);
}
function mA() {
  vn = 0;
}
function Xi() {
  this._call = this._time = this._next = null;
}
Xi.prototype = Sp.prototype = {
  constructor: Xi,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? pl() : +n) + (t == null ? 0 : +t), !this._next && Jn !== this && (Jn ? Jn._next = this : Gi = this, Jn = this), this._call = e, this._time = n, bs();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, bs());
  }
};
function Sp(e, t, n) {
  var i = new Xi();
  return i.restart(e, t, n), i;
}
function gA() {
  pl(), ++Pn;
  for (var e = Gi, t; e; )
    (t = vn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Pn;
}
function ed() {
  vn = (ji = $o.now()) + vr, Pn = Zn = 0;
  try {
    gA();
  } finally {
    Pn = 0, wA(), vn = 0;
  }
}
function yA() {
  var e = $o.now(), t = e - ji;
  t > xp && (vr -= t, ji = e);
}
function wA() {
  for (var e, t = Gi, n, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Gi = n);
  Jn = e, bs(i);
}
function bs(e) {
  if (!Pn) {
    Zn && (Zn = clearTimeout(Zn));
    var t = e - vn;
    t > 24 ? (e < 1 / 0 && (Zn = setTimeout(ed, e - $o.now() - vr)), Wn && (Wn = clearInterval(Wn))) : (Wn || (ji = $o.now(), Wn = setInterval(yA, xp)), Pn = 1, $p(ed));
  }
}
function td(e, t, n) {
  var i = new Xi();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, n), i;
}
var bA = cl("start", "end", "cancel", "interrupt"), _A = [], Cp = 0, nd = 1, _s = 2, vi = 3, od = 4, ks = 5, mi = 6;
function mr(e, t, n, i, o, r) {
  var a = e.__transition;
  if (!a) e.__transition = {};
  else if (n in a) return;
  kA(e, n, {
    name: t,
    index: i,
    // For context during callback.
    group: o,
    // For context during callback.
    on: bA,
    tween: _A,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Cp
  });
}
function vl(e, t) {
  var n = _t(e, t);
  if (n.state > Cp) throw new Error("too late; already scheduled");
  return n;
}
function Mt(e, t) {
  var n = _t(e, t);
  if (n.state > vi) throw new Error("too late; already running");
  return n;
}
function _t(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function kA(e, t, n) {
  var i = e.__transition, o;
  i[t] = n, n.timer = Sp(r, 0, n.time);
  function r(c) {
    n.state = nd, n.timer.restart(a, n.delay, n.time), n.delay <= c && a(c - n.delay);
  }
  function a(c) {
    var u, d, h, p;
    if (n.state !== nd) return l();
    for (u in i)
      if (p = i[u], p.name === n.name) {
        if (p.state === vi) return td(a);
        p.state === od ? (p.state = mi, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[u]) : +u < t && (p.state = mi, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[u]);
      }
    if (td(function() {
      n.state === vi && (n.state = od, n.timer.restart(s, n.delay, n.time), s(c));
    }), n.state = _s, n.on.call("start", e, e.__data__, n.index, n.group), n.state === _s) {
      for (n.state = vi, o = new Array(h = n.tween.length), u = 0, d = -1; u < h; ++u)
        (p = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++d] = p);
      o.length = d + 1;
    }
  }
  function s(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ks, 1), d = -1, h = o.length; ++d < h; )
      o[d].call(e, u);
    n.state === ks && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = mi, n.timer.stop(), delete i[t];
    for (var c in i) return;
    delete e.__transition;
  }
}
function gi(e, t) {
  var n = e.__transition, i, o, r = !0, a;
  if (n) {
    t = t == null ? null : t + "";
    for (a in n) {
      if ((i = n[a]).name !== t) {
        r = !1;
        continue;
      }
      o = i.state > _s && i.state < ks, i.state = mi, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete n[a];
    }
    r && delete e.__transition;
  }
}
function EA(e) {
  return this.each(function() {
    gi(this, e);
  });
}
function xA(e, t) {
  var n, i;
  return function() {
    var o = Mt(this, e), r = o.tween;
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
function $A(e, t, n) {
  var i, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var r = Mt(this, e), a = r.tween;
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
function SA(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = _t(this.node(), n).tween, o = 0, r = i.length, a; o < r; ++o)
      if ((a = i[o]).name === e)
        return a.value;
    return null;
  }
  return this.each((t == null ? xA : $A)(n, e, t));
}
function ml(e, t, n) {
  var i = e._id;
  return e.each(function() {
    var o = Mt(this, i);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return _t(o, i).value[t];
  };
}
function Np(e, t) {
  var n;
  return (typeof t == "number" ? jt : t instanceof xo ? Zc : (n = xo(t)) ? (t = n, Zc) : sA)(e, t);
}
function CA(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function NA(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function IA(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttribute(e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function AA(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = this.getAttributeNS(e.space, e.local);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function TA(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttribute(e) : (a = this.getAttribute(e), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function MA(e, t, n) {
  var i, o, r;
  return function() {
    var a, s = n(this), l;
    return s == null ? void this.removeAttributeNS(e.space, e.local) : (a = this.getAttributeNS(e.space, e.local), l = s + "", a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s)));
  };
}
function OA(e, t) {
  var n = pr(e), i = n === "transform" ? dA : Np;
  return this.attrTween(e, typeof t == "function" ? (n.local ? MA : TA)(n, i, ml(this, "attr." + e, t)) : t == null ? (n.local ? NA : CA)(n) : (n.local ? AA : IA)(n, i, t));
}
function RA(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function DA(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function PA(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && DA(e, r)), n;
  }
  return o._value = t, o;
}
function LA(e, t) {
  var n, i;
  function o() {
    var r = t.apply(this, arguments);
    return r !== i && (n = (i = r) && RA(e, r)), n;
  }
  return o._value = t, o;
}
function VA(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var i = pr(e);
  return this.tween(n, (i.local ? PA : LA)(i, t));
}
function zA(e, t) {
  return function() {
    vl(this, e).delay = +t.apply(this, arguments);
  };
}
function BA(e, t) {
  return t = +t, function() {
    vl(this, e).delay = t;
  };
}
function FA(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? zA : BA)(t, e)) : _t(this.node(), t).delay;
}
function HA(e, t) {
  return function() {
    Mt(this, e).duration = +t.apply(this, arguments);
  };
}
function qA(e, t) {
  return t = +t, function() {
    Mt(this, e).duration = t;
  };
}
function UA(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? HA : qA)(t, e)) : _t(this.node(), t).duration;
}
function WA(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Mt(this, e).ease = t;
  };
}
function YA(e) {
  var t = this._id;
  return arguments.length ? this.each(WA(t, e)) : _t(this.node(), t).ease;
}
function GA(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Mt(this, e).ease = n;
  };
}
function jA(e) {
  if (typeof e != "function") throw new Error();
  return this.each(GA(this._id, e));
}
function XA(e) {
  typeof e != "function" && (e = lp(e));
  for (var t = this._groups, n = t.length, i = new Array(n), o = 0; o < n; ++o)
    for (var r = t[o], a = r.length, s = i[o] = [], l, c = 0; c < a; ++c)
      (l = r[c]) && e.call(l, l.__data__, c, r) && s.push(l);
  return new Ft(i, this._parents, this._name, this._id);
}
function KA(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, i = t.length, o = n.length, r = Math.min(i, o), a = new Array(i), s = 0; s < r; ++s)
    for (var l = t[s], c = n[s], u = l.length, d = a[s] = new Array(u), h, p = 0; p < u; ++p)
      (h = l[p] || c[p]) && (d[p] = h);
  for (; s < i; ++s)
    a[s] = t[s];
  return new Ft(a, this._parents, this._name, this._id);
}
function ZA(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function JA(e, t, n) {
  var i, o, r = ZA(t) ? vl : Mt;
  return function() {
    var a = r(this, e), s = a.on;
    s !== i && (o = (i = s).copy()).on(t, n), a.on = o;
  };
}
function QA(e, t) {
  var n = this._id;
  return arguments.length < 2 ? _t(this.node(), n).on.on(e) : this.each(JA(n, e, t));
}
function eT(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function tT() {
  return this.on("end.remove", eT(this._id));
}
function nT(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = dl(e));
  for (var i = this._groups, o = i.length, r = new Array(o), a = 0; a < o; ++a)
    for (var s = i[a], l = s.length, c = r[a] = new Array(l), u, d, h = 0; h < l; ++h)
      (u = s[h]) && (d = e.call(u, u.__data__, h, s)) && ("__data__" in u && (d.__data__ = u.__data__), c[h] = d, mr(c[h], t, n, h, c, _t(u, n)));
  return new Ft(r, this._parents, t, n);
}
function oT(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = sp(e));
  for (var i = this._groups, o = i.length, r = [], a = [], s = 0; s < o; ++s)
    for (var l = i[s], c = l.length, u, d = 0; d < c; ++d)
      if (u = l[d]) {
        for (var h = e.call(u, u.__data__, d, l), p, v = _t(u, n), y = 0, g = h.length; y < g; ++y)
          (p = h[y]) && mr(p, t, n, y, h, v);
        r.push(h), a.push(u);
      }
  return new Ft(r, a, t, n);
}
var iT = Mo.prototype.constructor;
function rT() {
  return new iT(this._groups, this._parents);
}
function aT(e, t) {
  var n, i, o;
  return function() {
    var r = Dn(this, e), a = (this.style.removeProperty(e), Dn(this, e));
    return r === a ? null : r === n && a === i ? o : o = t(n = r, i = a);
  };
}
function Ip(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function sT(e, t, n) {
  var i, o = n + "", r;
  return function() {
    var a = Dn(this, e);
    return a === o ? null : a === i ? r : r = t(i = a, n);
  };
}
function lT(e, t, n) {
  var i, o, r;
  return function() {
    var a = Dn(this, e), s = n(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(e), Dn(this, e))), a === l ? null : a === i && l === o ? r : (o = l, r = t(i = a, s));
  };
}
function uT(e, t) {
  var n, i, o, r = "style." + t, a = "end." + r, s;
  return function() {
    var l = Mt(this, e), c = l.on, u = l.value[r] == null ? s || (s = Ip(t)) : void 0;
    (c !== n || o !== u) && (i = (n = c).copy()).on(a, o = u), l.on = i;
  };
}
function cT(e, t, n) {
  var i = (e += "") == "transform" ? cA : Np;
  return t == null ? this.styleTween(e, aT(e, i)).on("end.style." + e, Ip(e)) : typeof t == "function" ? this.styleTween(e, lT(e, i, ml(this, "style." + e, t))).each(uT(this._id, e)) : this.styleTween(e, sT(e, i, t), n).on("end.style." + e, null);
}
function dT(e, t, n) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), n);
  };
}
function fT(e, t, n) {
  var i, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (i = (o = a) && dT(e, a, n)), i;
  }
  return r._value = t, r;
}
function hT(e, t, n) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, fT(e, t, n ?? ""));
}
function pT(e) {
  return function() {
    this.textContent = e;
  };
}
function vT(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function mT(e) {
  return this.tween("text", typeof e == "function" ? vT(ml(this, "text", e)) : pT(e == null ? "" : e + ""));
}
function gT(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function yT(e) {
  var t, n;
  function i() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && gT(o)), t;
  }
  return i._value = e, i;
}
function wT(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, yT(e));
}
function bT() {
  for (var e = this._name, t = this._id, n = Ap(), i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      if (l = a[c]) {
        var u = _t(l, t);
        mr(l, e, n, c, a, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Ft(i, this._parents, e, n);
}
function _T() {
  var e, t, n = this, i = n._id, o = n.size();
  return new Promise(function(r, a) {
    var s = { value: a }, l = { value: function() {
      --o === 0 && r();
    } };
    n.each(function() {
      var c = Mt(this, i), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(l)), c.on = t;
    }), o === 0 && r();
  });
}
var kT = 0;
function Ft(e, t, n, i) {
  this._groups = e, this._parents = t, this._name = n, this._id = i;
}
function Ap() {
  return ++kT;
}
var Rt = Mo.prototype;
Ft.prototype = {
  constructor: Ft,
  select: nT,
  selectAll: oT,
  selectChild: Rt.selectChild,
  selectChildren: Rt.selectChildren,
  filter: XA,
  merge: KA,
  selection: rT,
  transition: bT,
  call: Rt.call,
  nodes: Rt.nodes,
  node: Rt.node,
  size: Rt.size,
  empty: Rt.empty,
  each: Rt.each,
  on: QA,
  attr: OA,
  attrTween: VA,
  style: cT,
  styleTween: hT,
  text: mT,
  textTween: wT,
  remove: tT,
  tween: SA,
  delay: FA,
  duration: UA,
  ease: YA,
  easeVarying: jA,
  end: _T,
  [Symbol.iterator]: Rt[Symbol.iterator]
};
function ET(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var xT = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: ET
};
function $T(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function ST(e) {
  var t, n;
  e instanceof Ft ? (t = e._id, e = e._name) : (t = Ap(), (n = xT).time = pl(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, r = 0; r < o; ++r)
    for (var a = i[r], s = a.length, l, c = 0; c < s; ++c)
      (l = a[c]) && mr(l, e, t, c, a, n || $T(l, t));
  return new Ft(i, this._parents, e, t);
}
Mo.prototype.interrupt = EA;
Mo.prototype.transition = ST;
const ni = (e) => () => e;
function CT(e, {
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
var gl = new Vt(1, 0, 0);
Vt.prototype;
function Pa(e) {
  e.stopImmediatePropagation();
}
function Yn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function NT(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function IT() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function id() {
  return this.__zoom || gl;
}
function AT(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function TT() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function MT(e, t, n) {
  var i = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], a = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > i ? (i + o) / 2 : Math.min(0, i) || Math.max(0, o),
    a > r ? (r + a) / 2 : Math.min(0, r) || Math.max(0, a)
  );
}
function OT() {
  var e = NT, t = IT, n = MT, i = AT, o = TT, r = [0, 1 / 0], a = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], s = 250, l = vA, c = cl("start", "zoom", "end"), u, d, h, p = 500, v = 150, y = 0, g = 10;
  function _(m) {
    m.property("__zoom", id).on("wheel.zoom", A, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", D).filter(o).on("touchstart.zoom", L).on("touchmove.zoom", C).on("touchend.zoom touchcancel.zoom", V).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  _.transform = function(m, N, x, F) {
    var H = m.selection ? m.selection() : m;
    H.property("__zoom", id), m !== H ? S(m, N, x, F) : H.interrupt().each(function() {
      I(this, arguments).event(F).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, _.scaleBy = function(m, N, x, F) {
    _.scaleTo(m, function() {
      var H = this.__zoom.k, q = typeof N == "function" ? N.apply(this, arguments) : N;
      return H * q;
    }, x, F);
  }, _.scaleTo = function(m, N, x, F) {
    _.transform(m, function() {
      var H = t.apply(this, arguments), q = this.__zoom, U = x == null ? b(H) : typeof x == "function" ? x.apply(this, arguments) : x, ne = q.invert(U), ue = typeof N == "function" ? N.apply(this, arguments) : N;
      return n(w(k(q, ue), U, ne), H, a);
    }, x, F);
  }, _.translateBy = function(m, N, x, F) {
    _.transform(m, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof x == "function" ? x.apply(this, arguments) : x
      ), t.apply(this, arguments), a);
    }, null, F);
  }, _.translateTo = function(m, N, x, F, H) {
    _.transform(m, function() {
      var q = t.apply(this, arguments), U = this.__zoom, ne = F == null ? b(q) : typeof F == "function" ? F.apply(this, arguments) : F;
      return n(gl.translate(ne[0], ne[1]).scale(U.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof x == "function" ? -x.apply(this, arguments) : -x
      ), q, a);
    }, F, H);
  };
  function k(m, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === m.k ? m : new Vt(N, m.x, m.y);
  }
  function w(m, N, x) {
    var F = N[0] - x[0] * m.k, H = N[1] - x[1] * m.k;
    return F === m.x && H === m.y ? m : new Vt(m.k, F, H);
  }
  function b(m) {
    return [(+m[0][0] + +m[1][0]) / 2, (+m[0][1] + +m[1][1]) / 2];
  }
  function S(m, N, x, F) {
    m.on("start.zoom", function() {
      I(this, arguments).event(F).start();
    }).on("interrupt.zoom end.zoom", function() {
      I(this, arguments).event(F).end();
    }).tween("zoom", function() {
      var H = this, q = arguments, U = I(H, q).event(F), ne = t.apply(H, q), ue = x == null ? b(ne) : typeof x == "function" ? x.apply(H, q) : x, G = Math.max(ne[1][0] - ne[0][0], ne[1][1] - ne[0][1]), Q = H.__zoom, K = typeof N == "function" ? N.apply(H, q) : N, X = l(Q.invert(ue).concat(G / Q.k), K.invert(ue).concat(G / K.k));
      return function(oe) {
        if (oe === 1) oe = K;
        else {
          var le = X(oe), fe = G / le[2];
          oe = new Vt(fe, ue[0] - le[0] * fe, ue[1] - le[1] * fe);
        }
        U.zoom(null, oe);
      };
    });
  }
  function I(m, N, x) {
    return !x && m.__zooming || new B(m, N);
  }
  function B(m, N) {
    this.that = m, this.args = N, this.active = 0, this.sourceEvent = null, this.extent = t.apply(m, N), this.taps = 0;
  }
  B.prototype = {
    event: function(m) {
      return m && (this.sourceEvent = m), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(m, N) {
      return this.mouse && m !== "mouse" && (this.mouse[1] = N.invert(this.mouse[0])), this.touch0 && m !== "touch" && (this.touch0[1] = N.invert(this.touch0[0])), this.touch1 && m !== "touch" && (this.touch1[1] = N.invert(this.touch1[0])), this.that.__zoom = N, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(m) {
      var N = Kt(this.that).datum();
      c.call(
        m,
        this.that,
        new CT(m, {
          sourceEvent: this.sourceEvent,
          target: _,
          transform: this.that.__zoom,
          dispatch: c
        }),
        N
      );
    }
  };
  function A(m, ...N) {
    if (!e.apply(this, arguments)) return;
    var x = I(this, N).event(m), F = this.__zoom, H = Math.max(r[0], Math.min(r[1], F.k * Math.pow(2, i.apply(this, arguments)))), q = Yt(m);
    if (x.wheel)
      (x.mouse[0][0] !== q[0] || x.mouse[0][1] !== q[1]) && (x.mouse[1] = F.invert(x.mouse[0] = q)), clearTimeout(x.wheel);
    else {
      if (F.k === H) return;
      x.mouse = [q, F.invert(q)], gi(this), x.start();
    }
    Yn(m), x.wheel = setTimeout(U, v), x.zoom("mouse", n(w(k(F, H), x.mouse[0], x.mouse[1]), x.extent, a));
    function U() {
      x.wheel = null, x.end();
    }
  }
  function T(m, ...N) {
    if (h || !e.apply(this, arguments)) return;
    var x = m.currentTarget, F = I(this, N, !0).event(m), H = Kt(m.view).on("mousemove.zoom", ue, !0).on("mouseup.zoom", G, !0), q = Yt(m, x), U = m.clientX, ne = m.clientY;
    HI(m.view), Pa(m), F.mouse = [q, this.__zoom.invert(q)], gi(this), F.start();
    function ue(Q) {
      if (Yn(Q), !F.moved) {
        var K = Q.clientX - U, X = Q.clientY - ne;
        F.moved = K * K + X * X > y;
      }
      F.event(Q).zoom("mouse", n(w(F.that.__zoom, F.mouse[0] = Yt(Q, x), F.mouse[1]), F.extent, a));
    }
    function G(Q) {
      H.on("mousemove.zoom mouseup.zoom", null), qI(Q.view, F.moved), Yn(Q), F.event(Q).end();
    }
  }
  function D(m, ...N) {
    if (e.apply(this, arguments)) {
      var x = this.__zoom, F = Yt(m.changedTouches ? m.changedTouches[0] : m, this), H = x.invert(F), q = x.k * (m.shiftKey ? 0.5 : 2), U = n(w(k(x, q), F, H), t.apply(this, N), a);
      Yn(m), s > 0 ? Kt(this).transition().duration(s).call(S, U, F, m) : Kt(this).call(_.transform, U, F, m);
    }
  }
  function L(m, ...N) {
    if (e.apply(this, arguments)) {
      var x = m.touches, F = x.length, H = I(this, N, m.changedTouches.length === F).event(m), q, U, ne, ue;
      for (Pa(m), U = 0; U < F; ++U)
        ne = x[U], ue = Yt(ne, this), ue = [ue, this.__zoom.invert(ue), ne.identifier], H.touch0 ? !H.touch1 && H.touch0[2] !== ue[2] && (H.touch1 = ue, H.taps = 0) : (H.touch0 = ue, q = !0, H.taps = 1 + !!u);
      u && (u = clearTimeout(u)), q && (H.taps < 2 && (d = ue[0], u = setTimeout(function() {
        u = null;
      }, p)), gi(this), H.start());
    }
  }
  function C(m, ...N) {
    if (this.__zooming) {
      var x = I(this, N).event(m), F = m.changedTouches, H = F.length, q, U, ne, ue;
      for (Yn(m), q = 0; q < H; ++q)
        U = F[q], ne = Yt(U, this), x.touch0 && x.touch0[2] === U.identifier ? x.touch0[0] = ne : x.touch1 && x.touch1[2] === U.identifier && (x.touch1[0] = ne);
      if (U = x.that.__zoom, x.touch1) {
        var G = x.touch0[0], Q = x.touch0[1], K = x.touch1[0], X = x.touch1[1], oe = (oe = K[0] - G[0]) * oe + (oe = K[1] - G[1]) * oe, le = (le = X[0] - Q[0]) * le + (le = X[1] - Q[1]) * le;
        U = k(U, Math.sqrt(oe / le)), ne = [(G[0] + K[0]) / 2, (G[1] + K[1]) / 2], ue = [(Q[0] + X[0]) / 2, (Q[1] + X[1]) / 2];
      } else if (x.touch0) ne = x.touch0[0], ue = x.touch0[1];
      else return;
      x.zoom("touch", n(w(U, ne, ue), x.extent, a));
    }
  }
  function V(m, ...N) {
    if (this.__zooming) {
      var x = I(this, N).event(m), F = m.changedTouches, H = F.length, q, U;
      for (Pa(m), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, p), q = 0; q < H; ++q)
        U = F[q], x.touch0 && x.touch0[2] === U.identifier ? delete x.touch0 : x.touch1 && x.touch1[2] === U.identifier && delete x.touch1;
      if (x.touch1 && !x.touch0 && (x.touch0 = x.touch1, delete x.touch1), x.touch0) x.touch0[1] = this.__zoom.invert(x.touch0[0]);
      else if (x.end(), x.taps === 2 && (U = Yt(U, this), Math.hypot(d[0] - U[0], d[1] - U[1]) < g)) {
        var ne = Kt(this).on("dblclick.zoom");
        ne && ne.apply(this, arguments);
      }
    }
  }
  return _.wheelDelta = function(m) {
    return arguments.length ? (i = typeof m == "function" ? m : ni(+m), _) : i;
  }, _.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : ni(!!m), _) : e;
  }, _.touchable = function(m) {
    return arguments.length ? (o = typeof m == "function" ? m : ni(!!m), _) : o;
  }, _.extent = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : ni([[+m[0][0], +m[0][1]], [+m[1][0], +m[1][1]]]), _) : t;
  }, _.scaleExtent = function(m) {
    return arguments.length ? (r[0] = +m[0], r[1] = +m[1], _) : [r[0], r[1]];
  }, _.translateExtent = function(m) {
    return arguments.length ? (a[0][0] = +m[0][0], a[1][0] = +m[1][0], a[0][1] = +m[0][1], a[1][1] = +m[1][1], _) : [[a[0][0], a[0][1]], [a[1][0], a[1][1]]];
  }, _.constrain = function(m) {
    return arguments.length ? (n = m, _) : n;
  }, _.duration = function(m) {
    return arguments.length ? (s = +m, _) : s;
  }, _.interpolate = function(m) {
    return arguments.length ? (l = m, _) : l;
  }, _.on = function() {
    var m = c.on.apply(c, arguments);
    return m === c ? _ : m;
  }, _.clickDistance = function(m) {
    return arguments.length ? (y = (m = +m) * m, _) : Math.sqrt(y);
  }, _.tapDistance = function(m) {
    return arguments.length ? (g = +m, _) : g;
  }, _;
}
const Tp = Symbol("MiniMapSlots"), RT = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], DT = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, PT = /* @__PURE__ */ we({
  ...DT,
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
    const n = e, i = Ht(Tp), o = Es(), r = Ne(() => o.style ?? {});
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
    return (d, h) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? ($(), O(de, { key: 0 }, [
      f(i)[`node-${n.type}`] ? ($(), se(Xt(f(i)[`node-${n.type}`]), Ym(oo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : ($(), O("rect", oo({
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
      }), null, 16, RT))
    ], 64)) : J("", !0);
  }
}), LT = ["width", "height", "viewBox", "aria-labelledby"], VT = ["id"], zT = ["d", "fill", "stroke", "stroke-width"], BT = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, FT = /* @__PURE__ */ we({
  ...BT,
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
    const n = wd(), i = Es(), o = 200, r = 150, { id: a, edges: s, viewport: l, translateExtent: c, dimensions: u, emits: d, d3Selection: h, d3Zoom: p, getNodesInitialized: v } = Pe(), y = j();
    Zt(Tp, n);
    const g = Ne(() => {
      var H;
      return e.width ?? ((H = i.style) == null ? void 0 : H.width) ?? o;
    }), _ = Ne(() => {
      var H;
      return e.height ?? ((H = i.style) == null ? void 0 : H.height) ?? r;
    }), k = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", w = W(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), b = W(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), S = W(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), I = W(() => Ws(v.value.filter((H) => !H.hidden))), B = W(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: u.value.width / l.value.zoom,
      height: u.value.height / l.value.zoom
    })), A = W(
      () => v.value && v.value.length ? y_(I.value, B.value) : B.value
    ), T = W(() => {
      const H = A.value.width / g.value, q = A.value.height / _.value;
      return Math.max(H, q);
    }), D = W(() => {
      const H = T.value * g.value, q = T.value * _.value, U = e.offsetScale * T.value;
      return {
        offset: U,
        x: A.value.x - (H - A.value.width) / 2 - U,
        y: A.value.y - (q - A.value.height) / 2 - U,
        width: H + U * 2,
        height: q + U * 2
      };
    }), L = W(() => !D.value.x || !D.value.y ? "" : `
    M${D.value.x - D.value.offset},${D.value.y - D.value.offset}
    h${D.value.width + D.value.offset * 2}
    v${D.value.height + D.value.offset * 2}
    h${-D.value.width - D.value.offset * 2}z
    M${B.value.x + e.maskBorderRadius},${B.value.y}
    h${B.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${B.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(B.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(B.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    _d(
      (H) => {
        if (y.value) {
          const q = Kt(y.value), U = (G) => {
            if (G.sourceEvent.type !== "wheel" || !h.value || !p.value)
              return;
            const Q = G.sourceEvent.ctrlKey && go() ? 10 : 1, K = -G.sourceEvent.deltaY * (G.sourceEvent.deltaMode === 1 ? 0.05 : G.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, X = l.value.zoom * 2 ** (K * Q);
            p.value.scaleTo(h.value, X);
          }, ne = (G) => {
            if (G.sourceEvent.type !== "mousemove" || !h.value || !p.value)
              return;
            const Q = T.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), K = {
              x: l.value.x - G.sourceEvent.movementX * Q,
              y: l.value.y - G.sourceEvent.movementY * Q
            }, X = [
              [0, 0],
              [u.value.width, u.value.height]
            ], oe = gl.translate(K.x, K.y).scale(l.value.zoom), le = p.value.constrain()(oe, X, c.value);
            p.value.transform(h.value, le);
          }, ue = OT().wheelDelta((G) => Qa(G) * (e.zoomStep / 10)).on("zoom", e.pannable ? ne : () => {
          }).on("zoom.wheel", e.zoomable ? U : () => {
          });
          q.call(ue), H(() => {
            q.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function C(H) {
      const [q, U] = Yt(H);
      t("click", { event: H, position: { x: q, y: U } });
    }
    function V(H, q) {
      const U = { event: H, node: q, connectedEdges: on([q], s.value) };
      d.miniMapNodeClick(U), t("nodeClick", U);
    }
    function m(H, q) {
      const U = { event: H, node: q, connectedEdges: on([q], s.value) };
      d.miniMapNodeDoubleClick(U), t("nodeDblclick", U);
    }
    function N(H, q) {
      const U = { event: H, node: q, connectedEdges: on([q], s.value) };
      d.miniMapNodeMouseEnter(U), t("nodeMouseenter", U);
    }
    function x(H, q) {
      const U = { event: H, node: q, connectedEdges: on([q], s.value) };
      d.miniMapNodeMouseMove(U), t("nodeMousemove", U);
    }
    function F(H, q) {
      const U = { event: H, node: q, connectedEdges: on([q], s.value) };
      d.miniMapNodeMouseLeave(U), t("nodeMouseleave", U);
    }
    return (H, q) => ($(), se(f(eh), {
      position: H.position,
      class: Ie(["vue-flow__minimap", { pannable: H.pannable, zoomable: H.zoomable }])
    }, {
      default: ie(() => [
        ($(), O("svg", {
          ref_key: "el",
          ref: y,
          width: g.value,
          height: _.value,
          viewBox: [D.value.x, D.value.y, D.value.width, D.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${f(a)}`,
          onClick: C
        }, [
          H.ariaLabel ? ($(), O("title", {
            key: 0,
            id: `vue-flow__minimap-${f(a)}`
          }, Z(H.ariaLabel), 9, VT)) : J("", !0),
          ($(!0), O(de, null, Re(f(v), (U) => ($(), se(PT, {
            id: U.id,
            key: U.id,
            f: "",
            position: U.computedPosition,
            dimensions: U.dimensions,
            selected: U.selected,
            dragging: U.dragging,
            style: qe(U.style),
            class: Ie(S.value(U)),
            color: w.value(U),
            "border-radius": H.nodeBorderRadius,
            "stroke-color": b.value(U),
            "stroke-width": H.nodeStrokeWidth,
            "shape-rendering": f(k),
            type: U.type,
            hidden: U.hidden,
            onClick: (ne) => V(ne, U),
            onDblclick: (ne) => m(ne, U),
            onMouseenter: (ne) => N(ne, U),
            onMousemove: (ne) => x(ne, U),
            onMouseleave: (ne) => F(ne, U)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          E("path", {
            class: "vue-flow__minimap-mask",
            d: L.value,
            fill: H.maskColor,
            stroke: H.maskStrokeColor,
            "stroke-width": H.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, zT)
        ], 8, LT))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), HT = {
  id: "workflow-step-palette",
  class: "wf-palette"
}, qT = { class: "wf-palette-scroll" }, UT = {
  key: 0,
  class: "wf-palette-loading"
}, WT = ["id"], YT = { class: "wf-palette-ico wf-palette-ico--note" }, GT = { class: "wf-palette-ico wf-palette-ico--note" }, jT = { class: "wf-palette-count" }, XT = ["id"], KT = { class: "wf-palette-count" }, ZT = { class: "wf-palette-item-body" }, JT = { class: "wf-palette-item-t" }, QT = {
  key: 0,
  class: "wf-palette-item-s"
}, eM = /* @__PURE__ */ we({
  __name: "Palette",
  props: {
    items: {},
    loading: { type: Boolean },
    errors: {}
  },
  emits: ["place", "place-note", "place-frame"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(""), r = j(/* @__PURE__ */ new Set(["Tools", "Destinations", "Notes"])), a = W(() => o.value.trim().length > 0);
    function s(w) {
      return a.value || !r.value.has(w);
    }
    const l = W(() => bN(n.items, o.value, tg));
    function c(w) {
      const b = new Set(r.value);
      b.has(w) ? b.delete(w) : b.add(w), r.value = b;
    }
    function u(w) {
      return `palette-group-${w.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    const d = j(/* @__PURE__ */ new Set());
    function h(w, b) {
      return `${w}::${b}`;
    }
    function p(w, b) {
      return a.value || d.value.has(h(w, b));
    }
    function v(w, b) {
      const S = h(w, b), I = new Set(d.value);
      I.has(S) ? I.delete(S) : I.add(S), d.value = I;
    }
    function y(w) {
      if (w.items.length < mN)
        return w.items.map((S) => ({ kind: "item", key: S.paletteId, item: S }));
      const b = [];
      for (const S of yN(w.items)) {
        const I = p(w.cat, S.module);
        if (b.push({ kind: "sub", key: `s:${S.module}`, module: S.module, count: S.items.length, open: I }), I) for (const B of S.items) b.push({ kind: "item", key: `${S.module}:${B.paletteId}`, item: B });
      }
      return b;
    }
    function g(w, b) {
      w.dataTransfer && (w.dataTransfer.setData("application/wf-item", b.paletteId), w.dataTransfer.effectAllowed = "copy");
    }
    function _(w) {
      w.dataTransfer && (w.dataTransfer.setData("application/wf-item", "note:new"), w.dataTransfer.effectAllowed = "copy");
    }
    function k(w) {
      w.dataTransfer && (w.dataTransfer.setData("application/wf-item", "frame:new"), w.dataTransfer.effectAllowed = "copy");
    }
    return (w, b) => ($(), O("div", HT, [
      z(f(Od), { class: "wf-palette-search" }, {
        default: ie(() => [
          z(f(Rd), null, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          z(f(rt), {
            modelValue: o.value,
            "onUpdate:modelValue": b[0] || (b[0] = (S) => o.value = S),
            type: "text",
            placeholder: "Search steps  (⌘K)",
            "aria-label": "Search steps"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      E("div", qT, [
        e.loading ? ($(), O("div", UT, [
          z(f(yt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading catalog"
          }),
          b[3] || (b[3] = E("span", null, "Loading the catalog…", -1))
        ])) : J("", !0),
        ($(!0), O(de, null, Re(l.value, (S) => ($(), O("div", {
          key: S.cat,
          class: "wf-palette-group"
        }, [
          S.cat === "Notes" ? ($(), O(de, { key: 0 }, [
            z(f(pe), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": s(S.cat),
              "aria-controls": u(S.cat),
              onClick: (I) => c(S.cat)
            }, {
              default: ie(() => [
                z(f(ae), {
                  icon: s(S.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                b[4] || (b[4] = E("span", null, "Notes", -1))
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            s(S.cat) ? ($(), O("div", {
              key: 0,
              id: u(S.cat)
            }, [
              z(f(pe), {
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: b[1] || (b[1] = (I) => i("place-note")),
                onDragstart: _
              }, {
                default: ie(() => [
                  E("span", YT, [
                    z(f(ae), {
                      icon: "tabler:note",
                      "aria-hidden": "true"
                    })
                  ]),
                  b[5] || (b[5] = E("span", { class: "wf-palette-item-body" }, [
                    E("span", { class: "wf-palette-item-t" }, "Sticky Note"),
                    E("span", { class: "wf-palette-item-s" }, "Annotate the canvas")
                  ], -1))
                ]),
                _: 1
              }),
              s(S.cat) ? ($(), se(f(pe), {
                key: 0,
                class: "wf-palette-item",
                severity: "secondary",
                text: "",
                draggable: "true",
                onClick: b[2] || (b[2] = (I) => i("place-frame")),
                onDragstart: k
              }, {
                default: ie(() => [
                  E("span", GT, [
                    z(f(ae), {
                      icon: "tabler:box",
                      "aria-hidden": "true"
                    })
                  ]),
                  b[6] || (b[6] = E("span", { class: "wf-palette-item-body" }, [
                    E("span", { class: "wf-palette-item-t" }, "Frame"),
                    E("span", { class: "wf-palette-item-s" }, "Group nodes in a colored region")
                  ], -1))
                ]),
                _: 1
              })) : J("", !0)
            ], 8, WT)) : J("", !0)
          ], 64)) : ($(), O(de, { key: 1 }, [
            z(f(pe), {
              class: "wf-palette-cat",
              severity: "secondary",
              text: "",
              "aria-expanded": s(S.cat),
              "aria-controls": u(S.cat),
              onClick: (I) => c(S.cat)
            }, {
              default: ie(() => [
                z(f(ae), {
                  icon: s(S.cat) ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                E("span", null, Z(S.cat), 1),
                E("span", jT, Z(S.items.length), 1)
              ]),
              _: 2
            }, 1032, ["aria-expanded", "aria-controls", "onClick"]),
            s(S.cat) ? ($(), O("div", {
              key: 0,
              id: u(S.cat)
            }, [
              ($(!0), O(de, null, Re(y(S), (I) => ($(), O(de, {
                key: I.key
              }, [
                I.kind === "sub" ? ($(), se(f(pe), {
                  key: 0,
                  class: "wf-palette-subcat",
                  severity: "secondary",
                  text: "",
                  "aria-expanded": I.open,
                  onClick: (B) => v(S.cat, I.module)
                }, {
                  default: ie(() => [
                    z(f(ae), {
                      icon: I.open ? "tabler:chevron-down" : "tabler:chevron-right",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    E("span", null, Z(I.module), 1),
                    E("span", KT, Z(I.count), 1)
                  ]),
                  _: 2
                }, 1032, ["aria-expanded", "onClick"])) : ($(), se(f(pe), {
                  key: 1,
                  class: "wf-palette-item",
                  severity: "secondary",
                  text: "",
                  draggable: "true",
                  onClick: (B) => i("place", I.item),
                  onDragstart: (B) => g(B, I.item)
                }, {
                  default: ie(() => [
                    E("span", {
                      class: Ie(["wf-palette-ico", `wf-palette-ico--${I.item.kind}`])
                    }, [
                      z(f(ae), {
                        icon: I.item.icon,
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ], 2),
                    E("span", ZT, [
                      E("span", JT, Z(I.item.title), 1),
                      I.item.subtitle ? ($(), O("span", QT, Z(I.item.subtitle), 1)) : J("", !0)
                    ])
                  ]),
                  _: 2
                }, 1032, ["onClick", "onDragstart"]))
              ], 64))), 128))
            ], 8, XT)) : J("", !0)
          ], 64))
        ]))), 128)),
        e.errors.length ? ($(), se(f(Be), {
          key: 1,
          class: "wf-palette-errors",
          severity: "warn",
          closable: !1
        }, {
          default: ie(() => [
            he(" Some catalogs couldn’t load. " + Z(e.errors[0]), 1)
          ]),
          _: 1
        })) : J("", !0)
      ])
    ]));
  }
});
function tM(e) {
  return `flow-run-${(e || "run").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "") || "run"}.redacted.json`;
}
const nM = {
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
function oM(e, t = []) {
  const n = new Map(t.map((o) => [o.engine_node_id, o]));
  function i(o) {
    const r = /* @__PURE__ */ new Set();
    let a = n.get(o);
    for (; a && !r.has(a.engine_node_id); ) {
      r.add(a.engine_node_id);
      const s = a.title.trim();
      if (s && !Lh(s)) return s;
      a = n.get(a.parent_engine_node_id || "");
    }
    return "Step";
  }
  return e.map((o, r) => {
    const a = o.raw && typeof o.raw == "object" && !Array.isArray(o.raw) ? o.raw : {};
    let s = nM[o.type] || "Activity recorded";
    if (o.type === "node.updated") {
      const l = typeof a.status == "string" ? a.status : "", c = bg(l);
      s = l === "waiting" ? "Waiting" : c === "idle" ? "Updated" : c.charAt(0).toUpperCase() + c.slice(1);
    }
    if (o.type === "flow.failed") {
      const l = As({ status: "failed", error: typeof a.error == "string" ? a.error : void 0 });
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
const iM = {
  class: "wf-run-timeline",
  "aria-label": "Run timeline"
}, rM = { class: "wf-run-section-h" }, aM = {
  key: 0,
  class: "wf-panel-note"
}, sM = {
  key: 2,
  class: "wf-panel-hint"
}, lM = {
  key: 3,
  class: "wf-timeline-list"
}, uM = { class: "wf-timeline-head" }, cM = { class: "wf-timeline-type" }, dM = { class: "wf-timeline-when" }, fM = { class: "wf-timeline-outcome" }, hM = /* @__PURE__ */ we({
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
        const l = s ? 0 : r.value?.next_offset ?? 0, c = await Cg(t.workflowId, t.runId, 100, l);
        !s && r.value && (c.events = [...r.value.events, ...c.events]), r.value = c;
      } catch (l) {
        o.value = He(l, "Couldn’t load this run’s timeline. Try again.");
      } finally {
        n.value = !1, i.value = !1;
      }
    }
    return ke(() => [t.workflowId, t.runId], () => {
      a();
    }), Ue(() => {
      a();
    }), (s, l) => ($(), O("section", iM, [
      E("div", rM, [
        z(f(ae), {
          icon: "tabler:timeline-event",
          "aria-hidden": "true"
        }),
        l[2] || (l[2] = E("span", null, "Timeline", -1))
      ]),
      l[5] || (l[5] = E("p", { class: "wf-panel-hint" }, "Steps and outcomes recorded for this run.", -1)),
      n.value ? ($(), O("div", aM, [
        z(f(yt), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading timeline"
        }),
        l[3] || (l[3] = E("span", null, "Loading timeline…", -1))
      ])) : o.value ? ($(), se(f(Be), {
        key: 1,
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          he(Z(o.value) + " ", 1),
          z(f(pe), {
            label: "Try again",
            link: "",
            size: "small",
            onClick: l[0] || (l[0] = (c) => a())
          })
        ]),
        _: 1
      })) : r.value?.events.length ? ($(), O("ol", lM, [
        ($(!0), O(de, null, Re(f(oM)(r.value.events, e.nodeHeaders), (c) => ($(), O("li", {
          key: c.key,
          class: "wf-timeline-event"
        }, [
          E("div", uM, [
            E("span", cM, Z(c.title), 1)
          ]),
          E("span", dM, Z(f(Qt)(c.occurredAt)), 1),
          E("p", fM, Z(c.outcome), 1)
        ]))), 128))
      ])) : ($(), O("p", sM, "No activity was recorded for this run.")),
      r.value?.next_offset != null ? ($(), se(f(pe), {
        key: 4,
        severity: "secondary",
        outlined: "",
        disabled: i.value,
        loading: i.value,
        onClick: l[1] || (l[1] = (c) => a(!1))
      }, {
        default: ie(() => [
          i.value ? J("", !0) : ($(), se(f(ae), {
            key: 0,
            icon: "tabler:plus",
            "aria-hidden": "true"
          })),
          l[4] || (l[4] = E("span", null, "Load more activity", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])) : J("", !0)
    ]));
  }
}), pM = { class: "wf-panel wf-panel--run" }, vM = { class: "wf-panel-hdr wf-panel-hdr--run" }, mM = { class: "wf-panel-how" }, gM = { key: 0 }, yM = { class: "wf-run-actions" }, wM = { class: "wf-run-actions" }, bM = {
  key: 2,
  class: "wf-panel-hint wf-run-select-hint"
}, _M = { class: "wf-panel-label" }, kM = {
  key: 0,
  class: "wf-run-status"
}, EM = {
  key: 0,
  class: "wf-run-timing"
}, xM = {
  key: 1,
  class: "wf-panel-note"
}, $M = {
  key: 0,
  class: "wf-run-fail"
}, SM = { class: "wf-run-fail-h" }, CM = {
  key: 0,
  class: "wf-run-fail-code"
}, NM = {
  key: 1,
  class: "wf-run-fail-note"
}, IM = { key: 0 }, AM = {
  key: 4,
  class: "wf-run-trace"
}, TM = { class: "wf-run-section-h" }, MM = { class: "wf-panel-hint" }, OM = {
  class: "wf-run-tool-list",
  "aria-label": "Tools called"
}, RM = { key: 0 }, DM = {
  key: 1,
  class: "wf-run-tool-id"
}, PM = {
  key: 5,
  class: "wf-panel-hint"
}, rd = /* @__PURE__ */ we({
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
    function c(V) {
      return V && typeof V == "object" && !Array.isArray(V) ? V : {};
    }
    function u(V) {
      return typeof V == "string" ? V.trim() : "";
    }
    function d(V) {
      return u(c(V).registry_id);
    }
    function h(V) {
      const m = c(V);
      return s.value[d(V)] || u(m.title) || u(m.name) || "Tool";
    }
    function p(V) {
      return u(c(V).name);
    }
    async function v(V, m) {
      const N = [...new Set(V.flatMap((x) => x.toolCalls.map(d).filter(Boolean)))];
      if (N.length)
        try {
          const { data: x } = await Vn.get(`/api/v1/agents/tools?ids=${encodeURIComponent(N.join(","))}`);
          if (m !== l) return;
          const F = {}, H = Array.isArray(x?.tools) ? x.tools : [];
          for (const q of H) {
            const U = u(q?.id), ne = u(q?.title);
            U && ne && (F[U] = ne);
          }
          s.value = F;
        } catch {
        }
    }
    async function y() {
      const V = ++l;
      r.value = null, s.value = {}, a.value = "";
      const m = n.node;
      if (m) {
        o.value = !0;
        try {
          const N = await Ld(n.workflowId, n.run.run_id, m.id), x = _g(N, {
            failed: n.nodeStatus === "failed",
            runError: n.run.error
          });
          if (V !== l) return;
          r.value = x, v(x.agentActions, V);
        } catch {
          a.value = "Couldn’t load this step’s data.";
        } finally {
          o.value = !1;
        }
      }
    }
    ke(() => [n.run.run_id, n.node?.id, n.nodeStatus], y, { immediate: !0 }), Ue(() => {
      Zi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    const g = W(() => Je(n.node?.title, n.node?.ref) || "Step"), _ = W(() => {
      const V = r.value?.timing.durationMs;
      return V != null ? Td(V) : "";
    }), k = W(() => {
      const V = r.value?.output;
      return V ?? (n.node?.kind === "finish" ? n.run.output ?? null : null);
    }), w = W(() => {
      const V = r.value;
      return !!V && (V.input != null || k.value != null || V.error != null || V.agentActions.length > 0);
    }), b = W(() => {
      const V = n.run.step_data_retention_days, m = Date.parse(n.run.finished_at ?? "");
      return V != null && Number.isFinite(m) && Date.now() - m > V * 864e5;
    }), S = W(() => {
      const V = r.value;
      return V ? V.dataUnavailable || b.value && !w.value : !1;
    }), I = W(() => k.value != null), B = W(() => Qn(n.run.flow_ref?.version ?? 0)), A = j("overview"), T = j(!1), D = j("");
    function L(V) {
      const m = Is(V);
      return m === "ok" ? "success" : m === "error" ? "danger" : "info";
    }
    async function C() {
      if (!T.value) {
        T.value = !0, D.value = "";
        try {
          Ps(tM(n.run.run_id), await Ng(n.workflowId, n.run.run_id));
        } catch {
          D.value = "Couldn’t download the run details. Try again.";
        } finally {
          T.value = !1;
        }
      }
    }
    return (V, m) => ($(), O("aside", pM, [
      z(f(pe), {
        class: "wf-panel-close",
        text: "",
        rounded: "",
        severity: "secondary",
        title: "Close inspector",
        "aria-label": "Close inspector",
        onClick: m[0] || (m[0] = (N) => i("close"))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      E("div", vM, [
        z(f(ae), {
          icon: "tabler:history",
          "aria-hidden": "true"
        }),
        m[4] || (m[4] = E("span", { class: "wf-panel-hdr-kind" }, "Viewing run", -1))
      ]),
      E("p", mM, [
        z(f(gt), {
          class: "wf-run-status-tag",
          severity: L(f(ao)(e.run)),
          value: f(ro)(f(ao)(e.run))
        }, null, 8, ["severity", "value"]),
        z(f(gt), {
          class: "wf-run-version-tag",
          severity: B.value.kind === "published" ? "secondary" : "warn",
          value: B.value.label,
          title: B.value.title
        }, null, 8, ["severity", "value", "title"]),
        E("span", null, [
          he(" Run " + Z(f(Ts)(e.run.run_id)) + " · started " + Z(f(Qt)(e.run.started_at)), 1),
          e.run.finished_at ? ($(), O("span", gM, " · finished " + Z(f(Qt)(e.run.finished_at)), 1)) : J("", !0),
          m[5] || (m[5] = he(". Read-only — nothing here can be edited.", -1))
        ])
      ]),
      E("div", yM, [
        z(f(pe), {
          severity: "secondary",
          outlined: "",
          onClick: m[1] || (m[1] = (N) => i("rerun"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            m[6] || (m[6] = E("span", null, "Re-run with same input", -1))
          ]),
          _: 1
        }),
        z(f(pe), {
          severity: "secondary",
          outlined: "",
          onClick: m[2] || (m[2] = (N) => i("exit-run"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = E("span", null, "Back to editing", -1))
          ]),
          _: 1
        })
      ]),
      E("div", wM, [
        z(f(pe), {
          severity: "secondary",
          outlined: "",
          disabled: T.value,
          loading: T.value,
          onClick: C
        }, {
          default: ie(() => [
            T.value ? J("", !0) : ($(), se(f(ae), {
              key: 0,
              icon: "tabler:download",
              "aria-hidden": "true"
            })),
            m[8] || (m[8] = E("span", null, "Download run details", -1))
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      D.value ? ($(), se(f(Be), {
        key: 0,
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          he(Z(D.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      z(f(Pg), {
        value: A.value,
        "onUpdate:value": m[3] || (m[3] = (N) => A.value = N),
        class: "wf-run-tabs"
      }, {
        default: ie(() => [
          z(f(Dg), { "aria-label": "Run inspector sections" }, {
            default: ie(() => [
              z(f(zl), { value: "overview" }, {
                default: ie(() => [...m[9] || (m[9] = [
                  he("Overview", -1)
                ])]),
                _: 1
              }),
              z(f(zl), { value: "timeline" }, {
                default: ie(() => [...m[10] || (m[10] = [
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
      A.value === "timeline" ? ($(), se(hM, {
        key: 1,
        "workflow-id": e.workflowId,
        "run-id": e.run.run_id,
        "node-headers": e.nodeHeaders
      }, null, 8, ["workflow-id", "run-id", "node-headers"])) : e.node ? ($(), O(de, { key: 3 }, [
        E("div", _M, Z(g.value), 1),
        e.nodeStatus ? ($(), O("p", kM, [
          z(f(gt), {
            class: "wf-run-status-tag",
            severity: L(e.nodeStatus),
            value: f(ro)(e.nodeStatus)
          }, null, 8, ["severity", "value"]),
          _.value ? ($(), O("span", EM, [
            z(f(ae), {
              icon: "tabler:clock",
              "aria-hidden": "true"
            }),
            he(Z(_.value), 1)
          ])) : J("", !0)
        ])) : J("", !0),
        o.value ? ($(), O("div", xM, [
          z(f(yt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading step data"
          }),
          m[11] || (m[11] = E("span", null, "Loading this step’s data…", -1))
        ])) : a.value ? ($(), se(f(Be), {
          key: 2,
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(Z(a.value), 1)
          ]),
          _: 1
        })) : r.value ? ($(), O(de, { key: 3 }, [
          r.value.error ? ($(), O("div", $M, [
            E("div", SM, [
              z(f(ae), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              E("span", null, Z(r.value.error.message), 1)
            ]),
            r.value.error.code ? ($(), O("span", CM, Z(r.value.error.code), 1)) : J("", !0),
            r.value.error.hasDetail ? r.value.error.detail != null ? ($(), se(Fn, {
              key: 2,
              value: r.value.error.detail,
              label: "Error detail",
              icon: "tabler:alert-triangle",
              open: !1
            }, null, 8, ["value"])) : J("", !0) : ($(), O("p", NM, "No further detail was recorded for this failure. Re-run with the same input to try again, or open the step to adjust it."))
          ])) : J("", !0),
          S.value ? ($(), se(f(Be), {
            key: 1,
            severity: "info",
            closable: !1
          }, {
            default: ie(() => [
              m[12] || (m[12] = he("Step data is no longer available", -1)),
              e.run.step_data_retention_days != null ? ($(), O("span", IM, ". Step data is kept for " + Z(e.run.step_data_retention_days) + " days.", 1)) : J("", !0)
            ]),
            _: 1
          })) : J("", !0),
          r.value.input != null ? ($(), se(Fn, {
            key: 2,
            value: r.value.input,
            label: "Input",
            icon: "tabler:login-2"
          }, null, 8, ["value"])) : J("", !0),
          I.value ? ($(), se(Fn, {
            key: 3,
            value: k.value,
            label: "Output",
            icon: "tabler:logout-2"
          }, null, 8, ["value"])) : J("", !0),
          r.value.agentActions.length ? ($(), O("section", AM, [
            E("div", TM, [
              z(f(ae), {
                icon: "tabler:robot",
                "aria-hidden": "true"
              }),
              m[13] || (m[13] = E("span", null, "Agent trace", -1))
            ]),
            ($(!0), O(de, null, Re(r.value.agentActions, (N, x) => ($(), O("div", {
              key: x,
              class: "wf-run-trace-item"
            }, [
              E("p", MM, Z(N.toolCalls.length ? `Called ${N.toolCalls.length} tool${N.toolCalls.length === 1 ? "" : "s"}` : "No tools were called — the model answered directly."), 1),
              N.toolCalls.length ? ($(), O(de, { key: 0 }, [
                E("ul", OM, [
                  ($(!0), O(de, null, Re(N.toolCalls, (F, H) => ($(), O("li", { key: H }, [
                    E("strong", null, Z(h(F)), 1),
                    p(F) && p(F) !== h(F) ? ($(), O("span", RM, " · " + Z(p(F)), 1)) : J("", !0),
                    d(F) ? ($(), O("code", DM, Z(d(F)), 1)) : J("", !0)
                  ]))), 128))
                ]),
                z(Fn, {
                  value: N.toolCalls,
                  label: "Tool call details",
                  icon: "tabler:tool",
                  open: !1
                }, null, 8, ["value"])
              ], 64)) : J("", !0),
              z(Fn, {
                value: N.raw,
                label: "Generation",
                icon: "tabler:sparkles",
                open: !1
              }, null, 8, ["value"])
            ]))), 128))
          ])) : J("", !0),
          !w.value && !S.value ? ($(), O("p", PM, "This step recorded no input or output in this run.")) : J("", !0)
        ], 64)) : J("", !0)
      ], 64)) : ($(), O("p", bM, "Click a step on the canvas to see what it received and produced in this run."))
    ]));
  }
}), LM = {
  key: 0,
  class: "wf-runs-loading"
}, VM = {
  key: 2,
  class: "wf-sim-note"
}, zM = {
  key: 3,
  class: "wf-runs-list"
}, BM = { class: "wf-runs-meta" }, FM = { class: "wf-runs-time" }, HM = { class: "wf-runs-id" }, qM = ["title"], UM = {
  class: "wf-runs-duration",
  title: "Duration"
}, WM = /* @__PURE__ */ we({
  __name: "RunsPanel",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["select", "close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => kg(n.rows).map((s) => ({
      row: s,
      ver: Qn(s.flow_ref?.version ?? 0),
      cause: As(s),
      duration: s.started_at && s.finished_at ? Td(Date.parse(s.finished_at) - Date.parse(s.started_at)) : "—"
    })));
    function r(s) {
      const l = Is(s);
      return l === "ok" ? "success" : l === "error" ? "danger" : "info";
    }
    function a(s) {
      s || i("close");
    }
    return (s, l) => ($(), se(f(Jt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: "Runs",
      class: "wf-sim-pop wf-runs-pop",
      "onUpdate:visible": a
    }, {
      default: ie(() => [
        e.loading ? ($(), O("div", LM, [
          z(f(yt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Loading runs"
          }),
          l[0] || (l[0] = E("span", null, "Loading runs…", -1))
        ])) : e.error ? ($(), se(f(Be), {
          key: 1,
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(Z(e.error), 1)
          ]),
          _: 1
        })) : o.value.length ? ($(), O("div", zM, [
          ($(!0), O(de, null, Re(o.value, ({ row: c, ver: u, cause: d, duration: h }) => ($(), se(f(pe), {
            key: c.run_id,
            class: "wf-runs-row",
            text: "",
            severity: "secondary",
            onClick: (p) => i("select", c)
          }, {
            default: ie(() => [
              z(f(gt), {
                class: "wf-run-status-tag",
                severity: r(f(ao)(c)),
                value: f(ro)(f(ao)(c))
              }, null, 8, ["severity", "value"]),
              E("span", BM, [
                E("span", FM, "Started " + Z(f(Qt)(c.started_at || c.finished_at)), 1),
                E("span", HM, Z(f(Ts)(c.run_id)), 1),
                d ? ($(), O("span", {
                  key: 0,
                  class: "wf-runs-cause",
                  title: d
                }, Z(d), 9, qM)) : J("", !0)
              ]),
              E("span", UM, Z(h), 1),
              z(f(gt), {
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
        ])) : ($(), O("p", VM, "No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here."))
      ]),
      _: 1
    }));
  }
});
function YM(e, t) {
  return t == null ? !1 : e > t;
}
function La(e, t) {
  return t ?? e.length;
}
function GM(e) {
  const t = e?.input_keys ?? [], n = e?.output_keys ?? [], i = e?.error_keys ?? [], o = La(t, e?.input_count), r = La(n, e?.output_count), a = La(i, e?.error_count);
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
function Va(e, t) {
  return e.length ? e.join(", ") : t > 0 ? `${t} field${t === 1 ? "" : "s"}` : "none";
}
function jM(e) {
  return `Restore v${e} as a new unpublished draft. This never changes version history.`;
}
function XM(e, t) {
  if (!e) return t;
  for (const o of ["title", "name", "label"])
    if (typeof e[o] == "string" && e[o]) return e[o];
  const n = typeof e.source_id == "string" ? e.source_id : "", i = typeof e.target_id == "string" ? e.target_id : "";
  return n && i ? `${n} → ${i}` : t;
}
function KM(e) {
  return e.map((t) => ({ id: t.id, name: XM(t.after || t.before, t.id) }));
}
function ZM(e) {
  if (typeof e == "string" && e) return e;
  if (!e || typeof e != "object" || Array.isArray(e)) return "Input or result changed.";
  const t = e, n = typeof t.field == "string" ? t.field : typeof t.key == "string" ? t.key : "Input or result", i = typeof t.type == "string" ? t.type : typeof t.kind == "string" ? t.kind : "changed";
  return `${n}: ${i}`;
}
function JM(e) {
  const t = e.graph;
  return e.interface.changes.length > 0 || Object.values(t.nodes).some((n) => n.length > 0) || Object.values(t.edges).some((n) => n.length > 0);
}
const QM = {
  key: 0,
  class: "wf-runs-loading"
}, eO = {
  key: 0,
  class: "wf-sim-note"
}, tO = { key: 0 }, nO = { key: 1 }, oO = { class: "wf-vers-list" }, iO = { class: "wf-vers-meta" }, rO = { class: "wf-vers-when" }, aO = {
  key: 0,
  class: "wf-vers-current"
}, sO = { class: "wf-vers-who" }, lO = {
  key: 0,
  class: "wf-vers-detail"
}, uO = {
  key: 0,
  class: "wf-runs-loading"
}, cO = { class: "wf-vers-detail-h" }, dO = { class: "wf-vers-detail-title" }, fO = {
  key: 0,
  class: "wf-sim-note"
}, hO = {
  key: 1,
  class: "wf-vers-io"
}, pO = { class: "wf-vers-io-row" }, vO = { class: "wf-vers-io-row" }, mO = { class: "wf-vers-io-row" }, gO = { class: "wf-vers-actions" }, yO = {
  key: 0,
  class: "wf-vers-compare"
}, wO = {
  key: 3,
  class: "wf-vers-diff",
  "aria-label": "Changes between versions"
}, bO = { class: "wf-vers-detail-h" }, _O = { class: "wf-vers-detail-title" }, kO = {
  key: 0,
  class: "wf-panel-hint"
}, EO = /* @__PURE__ */ we({
  __name: "VersionHistoryPanel",
  props: {
    workflowId: {},
    definitionEditSeq: {}
  },
  emits: ["close", "restore"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = j(!1), r = j(""), a = j([]), s = j(null), l = j(null), c = j(!1), u = j(""), d = j(null), h = j(null), p = j(!1), v = j(""), y = j(!1), g = j(""), _ = Dd();
    async function k() {
      o.value = !0, r.value = "";
      try {
        a.value = await Vd(n.workflowId), a.value.length && w(a.value[0].version);
      } catch (N) {
        r.value = He(N, "Couldn’t load version history.");
      } finally {
        o.value = !1;
      }
    }
    async function w(N) {
      s.value = N, l.value = null, u.value = "", h.value = null, v.value = "", c.value = !0;
      try {
        const x = await zd(n.workflowId, N);
        if (s.value !== N) return;
        l.value = x;
      } catch (x) {
        u.value = He(x, "Couldn’t load this version.");
      } finally {
        s.value === N && (c.value = !1);
      }
    }
    Ue(k), ke(() => n.workflowId, () => {
      s.value = null, l.value = null, k();
    });
    const b = W(() => a.value[0] ?? null), S = W(() => YM(n.definitionEditSeq, b.value?.def_seq)), I = W(() => l.value ? GM(l.value.interface) : null), B = W(() => {
      const N = a.value.findIndex((x) => x.version === s.value);
      return N >= 0 ? a.value[N + 1]?.version ?? null : null;
    }), A = W(() => d.value || B.value), T = W(() => a.value.filter((N) => N.version !== s.value)), D = W(() => [
      { label: "previous version", value: null },
      ...T.value.map((N) => ({ label: `v${N.version}`, value: N.version }))
    ]);
    async function L() {
      if (!(s.value == null || A.value == null || p.value)) {
        p.value = !0, v.value = "", h.value = null;
        try {
          const N = Math.min(s.value, A.value), x = Math.max(s.value, A.value);
          h.value = await Tg(n.workflowId, N, x);
        } catch (N) {
          v.value = He(N, "Couldn’t load this version diff.");
        } finally {
          p.value = !1;
        }
      }
    }
    async function C() {
      if (!(s.value == null || y.value)) {
        y.value = !0, g.value = "";
        try {
          i("restore", await Mg(n.workflowId, s.value));
        } catch (N) {
          g.value = He(N, "Couldn’t restore this version as a new draft.");
        } finally {
          y.value = !1;
        }
      }
    }
    function V() {
      if (s.value == null || y.value) return;
      const N = {
        group: "version-restore",
        header: "Restore as new draft",
        message: jM(s.value),
        rejectLabel: "Cancel",
        acceptLabel: "Create new draft",
        accept: () => {
          C();
        }
      };
      _.require(N);
    }
    function m(N) {
      N || i("close");
    }
    return (N, x) => ($(), O(de, null, [
      z(f(Bd), { group: "version-restore" }),
      z(f(Jt), {
        visible: !0,
        modal: "",
        "dismissable-mask": "",
        header: "Version history",
        class: "wf-sim-pop wf-vers-pop",
        "onUpdate:visible": m
      }, {
        default: ie(() => [
          o.value ? ($(), O("div", QM, [
            z(f(yt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading versions"
            }),
            x[1] || (x[1] = E("span", null, "Loading versions…", -1))
          ])) : r.value ? ($(), se(f(Be), {
            key: 1,
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              he(Z(r.value), 1)
            ]),
            _: 1
          })) : ($(), O(de, { key: 2 }, [
            a.value.length ? ($(), O(de, { key: 1 }, [
              E("p", {
                class: Ie(["wf-vers-draft", S.value ? "is-pending" : "is-clean"]),
                role: "status"
              }, [
                z(f(ae), {
                  icon: S.value ? "tabler:pencil" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                S.value ? ($(), O("span", tO, "Draft has unpublished edits since v" + Z(b.value?.version) + ".", 1)) : ($(), O("span", nO, "Draft matches v" + Z(b.value?.version) + " — nothing to publish.", 1))
              ], 2),
              E("div", oO, [
                ($(!0), O(de, null, Re(a.value, (F, H) => ($(), se(f(pe), {
                  key: F.version,
                  class: Ie(["wf-vers-row", F.version === s.value && "is-selected"]),
                  text: "",
                  severity: "secondary",
                  onClick: (q) => w(F.version)
                }, {
                  default: ie(() => [
                    z(f(gt), {
                      class: "wf-version-tag",
                      severity: "secondary",
                      value: `v${F.version}`
                    }, null, 8, ["value"]),
                    E("span", iO, [
                      E("span", rO, [
                        he(Z(f(Qt)(F.created_at)), 1),
                        H === 0 ? ($(), O("span", aO, "Current")) : J("", !0)
                      ]),
                      E("span", sO, Z(F.created_by || "Unknown"), 1)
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
              s.value != null ? ($(), O("section", lO, [
                c.value ? ($(), O("div", uO, [
                  z(f(yt), {
                    class: "wf-status-spinner",
                    "stroke-width": "4",
                    "aria-label": `Loading version ${s.value}`
                  }, null, 8, ["aria-label"]),
                  E("span", null, "Loading v" + Z(s.value) + "…", 1)
                ])) : u.value ? ($(), se(f(Be), {
                  key: 1,
                  severity: "error",
                  closable: !1
                }, {
                  default: ie(() => [
                    he(Z(u.value), 1)
                  ]),
                  _: 1
                })) : l.value && I.value ? ($(), O(de, { key: 2 }, [
                  E("div", cO, [
                    E("span", dO, "v" + Z(l.value.version) + " inputs and results", 1),
                    x[2] || (x[2] = E("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                  ]),
                  I.value.empty ? ($(), O("p", fO, "This version does not define expected input, a result, or error details.")) : ($(), O("dl", hO, [
                    E("div", pO, [
                      x[3] || (x[3] = E("dt", null, "In", -1)),
                      E("dd", null, Z(f(Va)(I.value.input, I.value.inputCount)), 1)
                    ]),
                    E("div", vO, [
                      x[4] || (x[4] = E("dt", null, "Out", -1)),
                      E("dd", null, Z(f(Va)(I.value.output, I.value.outputCount)), 1)
                    ]),
                    E("div", mO, [
                      x[5] || (x[5] = E("dt", null, "Error", -1)),
                      E("dd", null, Z(f(Va)(I.value.error, I.value.errorCount)), 1)
                    ])
                  ])),
                  E("div", gO, [
                    T.value.length ? ($(), O("label", yO, [
                      x[6] || (x[6] = he("Compare with ", -1)),
                      z(f(St), {
                        modelValue: d.value,
                        "onUpdate:modelValue": x[0] || (x[0] = (F) => d.value = F),
                        options: D.value,
                        "option-label": "label",
                        "option-value": "value",
                        "aria-label": "Compare with version"
                      }, null, 8, ["modelValue", "options"])
                    ])) : J("", !0),
                    z(f(pe), {
                      severity: "secondary",
                      outlined: "",
                      disabled: !A.value || p.value,
                      loading: p.value,
                      onClick: L
                    }, {
                      default: ie(() => [
                        p.value ? J("", !0) : ($(), se(f(ae), {
                          key: 0,
                          icon: "tabler:git-compare",
                          "aria-hidden": "true"
                        })),
                        x[7] || (x[7] = E("span", null, "Compare", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    z(f(pe), {
                      disabled: y.value,
                      loading: y.value,
                      onClick: V
                    }, {
                      default: ie(() => [
                        y.value ? J("", !0) : ($(), se(f(ae), {
                          key: 0,
                          icon: "tabler:history-up",
                          "aria-hidden": "true"
                        })),
                        x[8] || (x[8] = E("span", null, "Restore as new draft", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"])
                  ]),
                  g.value ? ($(), se(f(Be), {
                    key: 2,
                    severity: "error",
                    closable: !1
                  }, {
                    default: ie(() => [
                      he(Z(g.value), 1)
                    ]),
                    _: 1
                  })) : J("", !0),
                  h.value ? ($(), O("section", wO, [
                    E("div", bO, [
                      E("span", _O, "Changes from v" + Z(h.value.from_version) + " to v" + Z(h.value.to_version), 1),
                      x[9] || (x[9] = E("span", { class: "wf-vers-detail-note" }, "Read-only", -1))
                    ]),
                    f(JM)(h.value) ? ($(), O(de, { key: 1 }, [
                      h.value.interface.changes.length ? ($(), se(f(Be), {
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
                          E("div", null, [
                            x[10] || (x[10] = E("strong", null, "Expected input or result changed", -1)),
                            ($(!0), O(de, null, Re(h.value.interface.changes, (F, H) => ($(), O("span", { key: H }, Z(f(ZM)(F)), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })) : J("", !0),
                      ($(!0), O(de, null, Re([{ label: "Steps added", rows: h.value.graph.nodes.added }, { label: "Steps removed", rows: h.value.graph.nodes.removed }, { label: "Steps changed", rows: h.value.graph.nodes.changed }, { label: "Connections added", rows: h.value.graph.edges.added }, { label: "Connections removed", rows: h.value.graph.edges.removed }, { label: "Connections changed", rows: h.value.graph.edges.changed }], (F) => kd(($(), O("div", {
                        key: F.label,
                        class: "wf-vers-diff-group"
                      }, [
                        E("strong", null, Z(F.label), 1),
                        ($(!0), O(de, null, Re(f(KM)(F.rows), (H) => ($(), O("span", {
                          key: H.id
                        }, Z(H.name), 1))), 128))
                      ])), [
                        [Gm, F.rows.length]
                      ])), 128))
                    ], 64)) : ($(), O("p", kO, "No input, result, step, or connection changes were recorded."))
                  ])) : J("", !0)
                ], 64)) : J("", !0)
              ])) : J("", !0)
            ], 64)) : ($(), O("p", eO, " No versions published yet. Publish to save the current Workflow as v1; you can keep editing it as a draft. "))
          ], 64))
        ]),
        _: 1
      })
    ], 64));
  }
}), xO = {
  "aria-label": "Run published Workflow",
  class: "wf-published-run"
}, $O = {
  key: 0,
  role: "alert"
}, SO = {
  key: 1,
  role: "status"
}, CO = {
  key: 0,
  role: "alert"
}, NO = /* @__PURE__ */ we({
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
        const p = await zd(n.workflowId, n.publishedVersion);
        if (h !== c) return;
        if (p.version !== n.publishedVersion) throw new Error("Published version does not match the request");
        o.value = p.input_schema, s.value = !0;
      } catch (p) {
        h === c && (l.value = Lg(p, "Could not read the published Workflow"));
      }
    }
    return ke(() => [n.workflowId, n.publishedVersion], () => {
      d();
    }, { immediate: !0 }), Qe(() => {
      c += 1;
    }), (h, p) => ($(), O("section", xO, [
      E("header", null, [
        p[3] || (p[3] = E("h2", null, "Run published Workflow", -1)),
        E("button", {
          type: "button",
          class: "p-button p-button-secondary",
          onClick: p[0] || (p[0] = (v) => i("close"))
        }, "Close published run")
      ]),
      E("p", null, "Run published version " + Z(e.publishedVersion) + " with the selected account. Follow its progress in Past runs.", 1),
      l.value ? ($(), O("p", $O, Z(l.value), 1)) : s.value ? ($(), O(de, { key: 2 }, [
        z(Rs, {
          mode: "value",
          schema: o.value,
          "model-value": r.value,
          "reset-key": f(c),
          rows: 5,
          "onUpdate:modelValue": p[1] || (p[1] = (v) => r.value = v),
          onValid: p[2] || (p[2] = (v) => a.value = v)
        }, null, 8, ["schema", "model-value", "reset-key"]),
        a.value ? J("", !0) : ($(), O("p", CO, "Fix the input before queuing a run.")),
        a.value ? ($(), se(si, {
          key: 1,
          tag: "wc-manual-task-launcher",
          attrs: { target: u.value, parent: e.workflowId, title: "Published Workflow run" }
        }, null, 8, ["attrs"])) : J("", !0)
      ], 64)) : ($(), O("p", SO, "Loading published input…"))
    ]));
  }
}), IO = { class: "wf-trigger-description" }, AO = { class: "wf-trigger-body" }, TO = {
  key: 2,
  class: "wf-trigger-loading"
}, MO = /* @__PURE__ */ we({
  __name: "AddTriggerPanel",
  props: {
    workflowId: {},
    publishedVersion: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => QC(n.workflowId, n.publishedVersion)), r = j(!1), a = j("");
    Ue(async () => {
      try {
        await Zi(o.value.tag, { timeoutMs: 8e3 }), r.value = !0;
      } catch {
        a.value = "Couldn’t load the triggers. Try again from Automations.";
      }
    });
    function s(l) {
      l || i("close");
    }
    return (l, c) => ($(), se(f(Jt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      header: f(ZC),
      class: "wf-trigger-modal",
      "onUpdate:visible": s
    }, {
      default: ie(() => [
        E("p", IO, Z(f(JC)), 1),
        E("div", AO, [
          r.value ? ($(), se(Xt(o.value.tag), oo({ key: 0 }, o.value.attrs, {
            onClose: c[0] || (c[0] = (u) => i("close"))
          }), null, 16)) : a.value ? ($(), se(f(Be), {
            key: 1,
            class: "wf-setup-error",
            severity: "error",
            closable: !1
          }, {
            default: ie(() => [
              he(Z(a.value), 1)
            ]),
            _: 1
          })) : ($(), O("div", TO, [
            z(f(yt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading triggers"
            }),
            c[1] || (c[1] = E("span", null, "Loading triggers…", -1))
          ]))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
}), OO = {
  key: 0,
  class: "wf-callpick-selected"
}, RO = { class: "wf-callpick-selected-top" }, DO = { class: "wf-callpick-badges" }, PO = { class: "wf-callpick-io" }, LO = { class: "wf-callpick-ico" }, VO = { class: "wf-callpick-main" }, zO = { class: "wf-callpick-title" }, BO = { class: "wf-callpick-meta" }, FO = { key: 0 }, HO = { key: 1 }, qO = { class: "wf-callpick-schema" }, UO = ["title"], WO = /* @__PURE__ */ we({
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
        const g = await Cd({ filter: "published" });
        a.value = g.map((_) => cg(_, {}, [], n.workflowId)).filter((_) => _.callable && !!_.published_version);
      } catch (g) {
        r.value = g instanceof Error ? g.message : "Could not load Workflows.";
      } finally {
        o.value = !1;
      }
    }
    Ue(s), ke(() => n.workflowId, s);
    function l(g, _) {
      return g.title.toLowerCase().includes(_) || g.trigger_label.toLowerCase().includes(_) || g.id.toLowerCase().includes(_);
    }
    const c = W(() => a.value.find((g) => g.id === n.selectedId) || null);
    function u(g) {
      return rl(n.upstreamSchema, g.input_schema);
    }
    function d(g) {
      const _ = u(g).status;
      return _ === "error" ? "tabler:alert-triangle" : _ === "ok" ? "tabler:circle-check" : "tabler:circle-dashed";
    }
    function h(g) {
      const _ = u(g);
      return _.status === "error" ? _.message || "Needs mapping" : _.status === "ok" ? "Input matches" : "Input unknown";
    }
    function p(g) {
      return [g.id === n.selectedId && "is-selected", g.is_current && "is-current"];
    }
    function v(g) {
      return g.is_current;
    }
    function y(g) {
      return g.id === n.selectedId;
    }
    return (g, _) => ($(), se(ug, {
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
      "is-emphasized": y,
      "empty-class": "wf-palette-empty",
      onSelect: _[0] || (_[0] = (k) => i("select", k))
    }, {
      "before-list": ie(() => [
        c.value ? ($(), O("div", OO, [
          E("div", RO, [
            z(f(ae), {
              icon: "tabler:route",
              "aria-hidden": "true"
            }),
            E("span", null, Z(c.value.title), 1)
          ]),
          E("div", DO, [
            z(f(gt), {
              class: "wf-callpick-badge",
              severity: "success",
              value: `Published v${c.value.published_version}`
            }, null, 8, ["value"]),
            c.value.has_draft_changes ? ($(), se(f(gt), {
              key: 0,
              class: "wf-callpick-badge",
              severity: "warn",
              value: "Draft changes"
            })) : J("", !0)
          ]),
          E("div", PO, [
            E("span", null, [
              _[1] || (_[1] = E("strong", null, "In", -1)),
              he(Z(c.value.input_summary), 1)
            ]),
            E("span", null, [
              _[2] || (_[2] = E("strong", null, "Child out", -1)),
              he(Z(c.value.output_summary), 1)
            ]),
            _[3] || (_[3] = E("span", null, [
              E("strong", null, "Step out"),
              he("Run details")
            ], -1))
          ])
        ])) : J("", !0)
      ]),
      row: ie(({ item: k }) => [
        E("span", LO, [
          z(f(ae), {
            icon: "tabler:route",
            "aria-hidden": "true"
          })
        ]),
        E("span", VO, [
          E("span", zO, Z(k.title), 1),
          E("span", BO, [
            k.is_current ? ($(), O("span", FO, "Current")) : J("", !0),
            E("span", null, "v" + Z(k.published_version), 1),
            k.has_draft_changes ? ($(), O("span", HO, "Draft")) : J("", !0)
          ]),
          E("span", qO, [
            E("span", null, [
              _[4] || (_[4] = E("strong", null, "In", -1)),
              he(Z(k.input_summary), 1)
            ]),
            E("span", null, [
              _[5] || (_[5] = E("strong", null, "Out", -1)),
              he(Z(k.output_summary), 1)
            ])
          ])
        ]),
        E("span", {
          class: Ie(["wf-callpick-compat", `is-${u(k).status}`]),
          title: h(k)
        }, [
          z(f(ae), {
            icon: d(k),
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 10, UO)
      ]),
      _: 1
    }, 8, ["rows", "loading", "error"]));
  }
}), YO = {
  class: "wf-retries",
  "aria-label": "Retries"
}, GO = { class: "wf-retry-heading" }, jO = { class: "wf-panel-hint" }, XO = { class: "wf-retry-field" }, KO = { class: "wf-panel-hint" }, ZO = ["for"], JO = { class: "wf-panel-hint" }, QO = { class: "wf-retry-field" }, eR = { class: "wf-panel-hint" }, tR = { class: "wf-retry-field" }, nR = { class: "wf-panel-hint" }, oR = { class: "wf-retry-heading" }, iR = ["for"], rR = {
  key: 0,
  class: "wf-panel-hint",
  role: "alert"
}, aR = { class: "wf-panel-hint" }, sR = /* @__PURE__ */ we({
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
    function d(v, y) {
      const g = { ...o.value, [v]: y };
      y === void 0 && delete g[v], i("update-node", { retry_policy: g });
    }
    function h(v) {
      return typeof v == "number" ? `${v}ms` : String(v ?? "");
    }
    function p(v) {
      return v.target.value.trim();
    }
    return (v, y) => ($(), O("section", YO, [
      E("div", GO, [
        y[5] || (y[5] = E("h3", { class: "wf-panel-label" }, "Retries", -1)),
        e.node.retry_policy ? ($(), se(f(pe), {
          key: 1,
          label: "Reset",
          "aria-label": "Reset retry policy",
          size: "small",
          text: "",
          onClick: y[1] || (y[1] = (g) => i("update-node", { retry_policy: !1 }))
        })) : ($(), se(f(pe), {
          key: 0,
          label: "Override",
          "aria-label": "Override retry policy",
          size: "small",
          text: "",
          onClick: y[0] || (y[0] = (g) => i("update-node", { retry_policy: { ...r.value } }))
        }))
      ]),
      E("p", jO, Z(o.value ? "Maximum attempts includes the first attempt and defaults to 3. A zero attempt limit requires a total window." : "One attempt. Override the retry policy to retry failed attempts."), 1),
      o.value ? ($(), O(de, { key: 0 }, [
        E("div", XO, [
          y[6] || (y[6] = E("label", {
            class: "wf-retry-label",
            for: "wf-retry-attempts"
          }, "Maximum attempts", -1)),
          z(f(so), {
            "input-id": "wf-retry-attempts",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.maximum_attempts ?? 3,
            "aria-label": "Maximum attempts",
            "use-grouping": !1,
            min: 0,
            max: Number.MAX_SAFE_INTEGER,
            "max-fraction-digits": 0,
            "onUpdate:modelValue": y[2] || (y[2] = (g) => d("maximum_attempts", g ?? void 0))
          }, null, 8, ["model-value", "max"]),
          E("p", KO, "Block default: " + Z(r.value ? r.value.maximum_attempts ?? 3 : "one attempt"), 1)
        ]),
        ($(), O(de, null, Re(c, (g) => E("div", {
          key: g.field,
          class: "wf-retry-field"
        }, [
          E("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, Z(g.label), 9, ZO),
          z(f(rt), {
            id: `wf-retry-${g.field}`,
            class: "wf-input",
            "model-value": h(o.value[g.field]),
            "aria-label": g.label,
            placeholder: g.default,
            onChange: (_) => d(g.field, p(_) || void 0)
          }, null, 8, ["id", "model-value", "aria-label", "placeholder", "onChange"]),
          E("p", JO, "Block default: " + Z(h(r.value?.[g.field]) || (r.value ? g.default : "no policy")), 1)
        ])), 64)),
        E("div", QO, [
          y[7] || (y[7] = E("label", {
            class: "wf-retry-label",
            for: "wf-retry-backoff"
          }, "Backoff coefficient", -1)),
          z(f(so), {
            "input-id": "wf-retry-backoff",
            class: "wf-input",
            "input-class": "wf-input",
            "model-value": o.value.backoff_coefficient ?? 2,
            "aria-label": "Backoff coefficient",
            min: 1,
            "max-fraction-digits": 6,
            "use-grouping": !1,
            "onUpdate:modelValue": y[3] || (y[3] = (g) => d("backoff_coefficient", g ?? void 0))
          }, null, 8, ["model-value"]),
          E("p", eR, "Block default: " + Z(r.value ? r.value.backoff_coefficient ?? 2 : "no policy"), 1)
        ]),
        E("div", tR, [
          y[8] || (y[8] = E("span", {
            id: "wf-retry-kinds-label",
            class: "wf-retry-label"
          }, "Non-retryable error kinds", -1)),
          z(f(Ms), {
            class: "wf-retry-kinds",
            "model-value": o.value.non_retryable_error_types || [],
            options: l,
            multiple: "",
            "aria-labelledby": "wf-retry-kinds-label",
            "onUpdate:modelValue": y[4] || (y[4] = (g) => d("non_retryable_error_types", g ?? []))
          }, null, 8, ["model-value"]),
          E("p", nR, "Block default: " + Z(r.value?.non_retryable_error_types?.join(", ") || "none"), 1)
        ])
      ], 64)) : J("", !0),
      ($(), O(de, null, Re(u, (g) => E("div", {
        key: g.field,
        class: "wf-retry-field"
      }, [
        E("div", oR, [
          E("label", {
            class: "wf-retry-label",
            for: `wf-retry-${g.field}`
          }, Z(g.label), 9, iR),
          e.node[g.field] !== void 0 && e.node[g.field] !== !1 ? ($(), se(f(pe), {
            key: 0,
            label: "Reset",
            "aria-label": `Reset ${g.label.toLowerCase()}`,
            text: "",
            size: "small",
            onClick: (_) => i("update-node", { [g.field]: !1 })
          }, null, 8, ["aria-label", "onClick"])) : J("", !0)
        ]),
        z(f(rt), {
          id: `wf-retry-${g.field}`,
          class: "wf-input",
          "model-value": h(e.node[g.field] || e.execution[g.field]),
          "aria-label": g.label,
          "aria-required": g.field === "schedule_to_close_timeout" && a.value,
          invalid: g.field === "schedule_to_close_timeout" && s.value,
          placeholder: "No timeout",
          onChange: (_) => i("update-node", { [g.field]: p(_) || !1 })
        }, null, 8, ["id", "model-value", "aria-label", "aria-required", "invalid", "onChange"]),
        g.field === "schedule_to_close_timeout" && s.value ? ($(), O("p", rR, "A zero attempt limit requires a positive total window.")) : J("", !0),
        E("p", aR, "Block default: " + Z(h(e.execution[g.field]) || "no timeout") + ". Use durations such as 500ms or 30s.", 1)
      ])), 64))
    ]));
  }
});
function Mp(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const lR = 8;
function uR(e, t) {
  const n = Mp(t), i = Number(n.batch_size), o = Number.isFinite(i) && i > 0 ? i : lR, r = n.continue_on_error === !0;
  return { sourceKey: String(n.source_array_key || ""), batchSize: o, continueOnError: r };
}
function cR(e, t) {
  return { kind: "for_each", config: {
    ...Mp(e),
    source_array_key: t.sourceKey.trim(),
    batch_size: Math.max(1, Math.round(t.batchSize) || 1),
    continue_on_error: t.continueOnError
  } };
}
const dR = "Checked after every pass. Reference result (the last pass’s output), state or iteration — a bare name reads from state.", fR = "Safety cap. If the condition still holds after this many passes, the step fails with MAX_ITERATIONS_EXCEEDED — wire its Failed port to recover instead of ending the run. 0 uses the default (8).", hR = "Runs the same steps once per item of a list. Wire those steps from the “each item” port; the collected results continue from “all results”. How many run at the same time is the batch size below.", pR = "How many items run at the same time. Default 8.", vR = "Attempts every item and keeps going when one fails. The output is one entry per item, each carrying its result or its error { code, message }.", mR = "Stops at the first item that fails — that failure becomes this step’s failure (route it with the Failed port). The output is the results array in source order.", gR = "Runs the selected Workflow and waits for it to finish. Its result continues from the Finished port; if it fails, the Failed port carries { code, message }.";
function yR(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {};
  return typeof t.predicate == "string" ? t.predicate : "";
}
function wR(e, t) {
  return { ...e && typeof e == "object" && !Array.isArray(e) ? e : {}, predicate: t.trim() };
}
function bR(e) {
  return "config" in e;
}
const oi = "The assistant couldn’t draft these settings.";
async function _R(e) {
  let t;
  try {
    t = (await Vn.post(`/api/v1/workflows/${encodeURIComponent(e.workflowId)}/assist/config`, {
      intent: e.intent,
      node_id: e.nodeId,
      ...e.upstreamSchema ? { upstream_schema: e.upstreamSchema } : {}
    }, { timeout: 105e3 })).data;
  } catch (i) {
    const o = i?.response?.data;
    return o && typeof o == "object" && (typeof o.message == "string" || typeof o.code == "string") ? { error: En(o, oi) } : Md(i) === 404 ? { error: Bl, unavailable: !0 } : o ? { error: En(o, oi) } : { error: i instanceof Error && i.message ? i.message : oi };
  }
  if (!t || typeof t != "object") return { error: Bl, unavailable: !0 };
  const n = t;
  return n.success === !1 ? { error: En(n, oi) } : !n.config || typeof n.config != "object" || Array.isArray(n.config) ? { error: "The assistant returned no settings." } : {
    config: n.config,
    notes: typeof n.notes == "string" && n.notes.trim() ? n.notes.trim() : void 0,
    ...n.config_schema && typeof n.config_schema == "object" && !Array.isArray(n.config_schema) ? { configSchema: n.config_schema } : {}
  };
}
const kR = {
  class: "wf-config-assist",
  "aria-label": "Describe this step"
}, ER = ["for"], xR = { class: "wf-config-assist__compose" }, $R = {
  key: 1,
  class: "wf-config-assist__preview",
  role: "region",
  "aria-label": "Drafted settings"
}, SR = { class: "wf-config-assist__preview-head" }, CR = {
  key: 0,
  class: "wf-config-assist__notes"
}, NR = { class: "wf-config-assist__changes" }, IR = {
  key: 0,
  class: "wf-config-assist__before"
}, AR = { class: "wf-config-assist__after" }, TR = { class: "wf-config-assist__actions" }, za = "This step changed while the draft was being prepared. Review the current settings and draft again.", Op = /* @__PURE__ */ we({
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
    function v(N) {
      const x = /* @__PURE__ */ new WeakSet();
      function F(H, q) {
        if (q > 20) return "[max-depth]";
        if (!H || typeof H != "object") return H;
        if (x.has(H)) return "[cycle]";
        if (x.add(H), Array.isArray(H)) {
          const ne = H.map((ue) => F(ue, q + 1));
          return x.delete(H), ne;
        }
        const U = {};
        for (const ne of Object.keys(H).sort())
          U[ne] = F(H[ne], q + 1);
        return x.delete(H), U;
      }
      try {
        return JSON.stringify(F(N, 0));
      } catch {
        return "[unserializable]";
      }
    }
    const y = W(() => v([
      n.workflowId,
      n.resetKey,
      n.configSchema || {}
    ])), g = W(() => c.value || n.configSchema || {}), _ = W(() => v(n.currentConfig)), k = W(() => v([
      n.workflowId,
      n.resetKey,
      n.configSchema,
      n.currentConfig
    ]));
    function w() {
      const N = r.value || l.value !== null;
      h += 1, p = "", o.value = "", r.value = !1, a.value = N ? za : "", s.value = "", l.value = null, c.value = null, u.value = null, d.value = !1;
    }
    ke(y, w, { flush: "sync" }), ke(_, (N) => {
      if (p && N === p) {
        p = "";
        return;
      }
      const x = r.value || l.value !== null;
      h += 1, r.value = !1, l.value = null, s.value = "", u.value = null, d.value = !1, x && (a.value = za);
    }, { flush: "sync" }), Qe(() => {
      h += 1;
    });
    function b(N, x) {
      return v(N) === v(x);
    }
    function S(N) {
      const x = g.value.properties;
      if (x && typeof x == "object" && !Array.isArray(x)) {
        const F = x[N];
        if (F && typeof F == "object" && !Array.isArray(F)) {
          const H = F.title;
          if (typeof H == "string" && H.trim()) return H.trim();
        }
      }
      return N.replace(/_/g, " ").replace(/^./, (F) => F.toUpperCase());
    }
    function I(N) {
      if (N === void 0) return "Not set";
      if (typeof N == "string") return N || "Empty";
      if (Array.isArray(N)) return `${N.length} item${N.length === 1 ? "" : "s"}`;
      if (N && typeof N == "object") {
        const x = N, F = x.properties && typeof x.properties == "object" && !Array.isArray(x.properties) ? Object.keys(x.properties) : [];
        if (x.type === "object" || F.length) {
          const H = Array.isArray(x.required) ? x.required.length : 0;
          return `${F.length} field${F.length === 1 ? "" : "s"}${H ? ` · ${H} required` : ""}`;
        }
        try {
          return JSON.stringify(x, null, 2);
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
    const B = W(() => Array.from(/* @__PURE__ */ new Set([
      ...Object.keys(n.currentConfig),
      ...Object.keys(l.value || {})
    ])).sort().map((N) => ({
      key: N,
      label: S(N),
      before: n.currentConfig[N],
      after: l.value?.[N],
      changed: !b(n.currentConfig[N], l.value?.[N])
    })));
    function A(N, x = 0) {
      if (!N || typeof N != "object" || Array.isArray(N) || x > 12) return x > 12;
      const F = N;
      if (F.picker != null || F.class != null) return !0;
      const H = F.properties;
      return H && typeof H == "object" && !Array.isArray(H) && Object.values(H).some((q) => A(q, x + 1)) || A(F.items, x + 1) ? !0 : A(F.additionalProperties, x + 1);
    }
    function T(N, x, F) {
      const H = F && typeof F == "object" && !Array.isArray(F) ? F : {};
      if (!(H.type === "object" || !!H.properties && typeof H.properties == "object" && !Array.isArray(H.properties)) || !N || typeof N != "object" || Array.isArray(N) || !x || typeof x != "object" || Array.isArray(x)) return x;
      const U = H.properties && typeof H.properties == "object" && !Array.isArray(H.properties) ? H.properties : {}, ne = { ...N };
      for (const [ue, G] of Object.entries(x)) {
        const Q = U[ue] ?? (H.additionalProperties && typeof H.additionalProperties == "object" ? H.additionalProperties : void 0);
        ne[ue] = T(ne[ue], G, Q);
      }
      return ne;
    }
    function D(N) {
      const x = g.value.properties, F = x && typeof x == "object" && !Array.isArray(x) ? x : {};
      if (!Object.keys(F).length) return { ...n.currentConfig, ...N };
      const H = {};
      for (const [q, U] of Object.entries(N)) {
        const ne = F[q], ue = ne && typeof ne == "object" && !Array.isArray(ne) ? ne : {};
        A(ue) || (H[q] = U);
      }
      return T(n.currentConfig, H, g.value);
    }
    async function L() {
      const N = o.value.trim();
      if (!N || r.value) return;
      r.value = !0;
      const x = ++h, F = k.value;
      a.value = "", d.value = !1;
      const H = await _R({
        workflowId: n.workflowId,
        nodeId: n.resetKey,
        intent: N,
        ...n.upstreamSchema ? { upstreamSchema: n.upstreamSchema } : {}
      });
      if (x === h) {
        if (F !== k.value) {
          r.value = !1, l.value = null, s.value = "", a.value = za;
          return;
        }
        if (r.value = !1, !bR(H)) {
          a.value = H.error, l.value = null, s.value = "";
          return;
        }
        H.configSchema && (c.value = H.configSchema), l.value = D(H.config), s.value = H.notes || "";
      }
    }
    function C() {
      l.value = null, s.value = "", a.value = "";
    }
    function V() {
      if (!l.value) return;
      u.value = { ...n.currentConfig };
      const N = { ...l.value };
      p = v(N), i("accept", N), l.value = null, s.value = "", d.value = !0;
    }
    function m() {
      if (!u.value) return;
      const N = { ...u.value };
      p = v(N), i("undo", N), u.value = null, d.value = !1;
    }
    return (N, x) => ($(), O("section", kR, [
      E("label", {
        class: "wf-config-assist__label",
        for: `wf-config-intent-${e.resetKey}`
      }, "Describe this step", 8, ER),
      E("div", xR, [
        z(f(Os), {
          id: `wf-config-intent-${e.resetKey}`,
          modelValue: o.value,
          "onUpdate:modelValue": x[0] || (x[0] = (F) => o.value = F),
          class: "wf-textarea",
          rows: "2",
          placeholder: "Explain how this step should behave…",
          onKeydown: [
            tt(Fe(L, ["meta", "prevent"]), ["enter"]),
            tt(Fe(L, ["ctrl", "prevent"]), ["enter"])
          ]
        }, null, 8, ["id", "modelValue", "onKeydown"]),
        z(f(pe), {
          class: "wf-config-assist__draft",
          disabled: !o.value.trim() || r.value,
          loading: r.value,
          onClick: L
        }, {
          default: ie(() => [
            r.value ? J("", !0) : ($(), se(f(ae), {
              key: 0,
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })),
            E("span", null, Z(r.value ? "Drafting…" : "Draft with AI"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      a.value ? ($(), se(f(Be), {
        key: 0,
        class: "wf-config-assist__error",
        severity: "error",
        closable: !1
      }, {
        default: ie(() => [
          he(Z(a.value), 1)
        ]),
        _: 1
      })) : J("", !0),
      l.value ? ($(), O("div", $R, [
        E("div", SR, [
          x[1] || (x[1] = E("strong", null, "Review drafted settings", -1)),
          E("span", null, Z(B.value.filter((F) => F.changed).length) + " changed", 1)
        ]),
        s.value ? ($(), O("p", CR, Z(s.value), 1)) : J("", !0),
        E("dl", NR, [
          ($(!0), O(de, null, Re(B.value, (F) => ($(), O("div", {
            key: F.key,
            class: Ie({ "is-unchanged": !F.changed })
          }, [
            E("dt", null, Z(F.label), 1),
            E("dd", null, [
              F.changed ? ($(), O("span", IR, Z(I(F.before)), 1)) : J("", !0),
              E("span", AR, Z(I(F.after)), 1)
            ])
          ], 2))), 128))
        ]),
        E("div", TR, [
          z(f(pe), {
            class: "wf-config-assist__accept",
            onClick: V
          }, {
            default: ie(() => [...x[2] || (x[2] = [
              he("Accept", -1)
            ])]),
            _: 1
          }),
          z(f(pe), {
            severity: "secondary",
            text: "",
            onClick: C
          }, {
            default: ie(() => [...x[3] || (x[3] = [
              he("Cancel", -1)
            ])]),
            _: 1
          })
        ])
      ])) : d.value ? ($(), se(f(Be), {
        key: 2,
        class: "wf-config-assist__applied",
        severity: "success",
        closable: !1
      }, {
        default: ie(() => [
          x[5] || (x[5] = E("span", null, "Draft applied. You can edit every field below.", -1)),
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: m
          }, {
            default: ie(() => [...x[4] || (x[4] = [
              he("Undo", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })) : J("", !0)
    ]));
  }
});
function ii(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function MR(e) {
  const t = Array.isArray(e.type) ? e.type.find((n) => n !== "null") : e.type;
  return t === "string" || t === "number" || t === "integer" || t === "boolean" || t === "array" ? t === "integer" ? "number" : t : "unknown";
}
function Rp(e, t = !1) {
  const n = [];
  function i(o, r = "", a = 0) {
    if (a > 10) return;
    const s = ii(o), l = ii(s.properties);
    for (const [c, u] of Object.entries(l)) {
      const d = ii(u), h = r ? `${r}.${c}` : c, p = MR(d), v = typeof d.title == "string" && d.title.trim() ? d.title.trim() : c.replace(/_/g, " ");
      p === "array" ? t && n.push({ path: h, label: v, type: p }) : p === "unknown" && Object.keys(ii(d.properties)).length ? i(d, h, a + 1) : t || n.push({ path: h, label: v, type: p });
    }
  }
  return i(e), n;
}
function ad(e) {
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
function OR(e) {
  return `'${e.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}
function RR(e, t, n = "output") {
  const i = e.field.trim();
  if (!i) return "";
  const o = `${n}.${i}`;
  if (e.operator === "truthy") return `${o} == true`;
  if (e.operator === "falsy") return `${o} == false`;
  const r = { eq: "==", neq: "!=", gt: ">", gte: ">=", lt: "<", lte: "<=" }[e.operator];
  if (!r) return "";
  const a = e.value.trim();
  if (!a) return "";
  const s = t === "number" && Number.isFinite(Number(a)) ? String(Number(a)) : OR(a);
  return `${o} ${r} ${s}`;
}
function DR(e, t = "output") {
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
const PR = ["aria-label"], LR = {
  key: 0,
  class: "wf-predicate-row"
}, VR = { key: 0 }, zR = {
  key: 1,
  class: "wf-panel-hint wf-panel-hint--warn"
}, BR = { class: "wf-predicate-advanced" }, sd = /* @__PURE__ */ we({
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
    const n = e, i = t, o = W(() => Rp(n.schema)), r = j({ field: "", operator: "eq", value: "" }), a = j(!0), s = j("");
    let l = !1;
    const c = W(() => o.value.find((b) => b.path === r.value.field)), u = W(() => ad(c.value?.type || "unknown")), d = W(() => r.value.operator !== "truthy" && r.value.operator !== "falsy"), h = W(() => c.value?.type === "number" ? "number" : "text"), p = W(() => {
      const b = Number(r.value.value);
      return r.value.value.trim() !== "" && Number.isFinite(b) ? b : null;
    });
    function v(b) {
      s.value = b || "";
      const S = DR(b || "", n.root);
      S && o.value.some((I) => I.path === S.field) ? (r.value = S, a.value = !0) : (r.value = { field: "", operator: "eq", value: "" }, a.value = !b);
    }
    ke(() => [n.modelValue, n.root, n.schema], () => {
      if (l) {
        l = !1;
        return;
      }
      v(n.modelValue);
    }, { immediate: !0, deep: !0 });
    function y(b) {
      l = !0, s.value = b, i("update:modelValue", b);
    }
    function g() {
      const b = RR(r.value, c.value?.type || "unknown", n.root);
      y(b);
    }
    function _(b) {
      r.value.value = b == null ? "" : String(b), g();
    }
    function k(b) {
      r.value.field = b || "";
      const S = ad(c.value?.type || "unknown").map((I) => I.value);
      S.includes(r.value.operator) || (r.value.operator = S[0] || "eq"), r.value.value = "", g();
    }
    function w(b) {
      b && (r.value.operator = b, g());
    }
    return (b, S) => ($(), O("section", {
      class: Ie(["wf-predicate", { "is-compact": e.compact }]),
      "aria-label": e.label
    }, [
      o.value.length ? ($(), O("div", LR, [
        E("label", null, [
          S[4] || (S[4] = E("span", null, "Field", -1)),
          z(f(St), {
            "model-value": r.value.field || null,
            options: o.value,
            "option-label": "label",
            "option-value": "path",
            placeholder: "Choose a field…",
            "aria-label": "Condition field",
            "onUpdate:modelValue": k
          }, null, 8, ["model-value", "options"])
        ]),
        E("label", null, [
          S[5] || (S[5] = E("span", null, "Check", -1)),
          z(f(St), {
            "model-value": r.value.operator,
            options: u.value,
            "option-label": "label",
            "option-value": "value",
            disabled: !r.value.field,
            "aria-label": "Condition operator",
            "onUpdate:modelValue": w
          }, null, 8, ["model-value", "options", "disabled"])
        ]),
        d.value ? ($(), O("label", VR, [
          S[6] || (S[6] = E("span", null, "Value", -1)),
          h.value === "number" ? ($(), se(f(so), {
            key: 0,
            "model-value": p.value,
            disabled: !r.value.field,
            "use-grouping": !1,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            "onUpdate:modelValue": _
          }, null, 8, ["model-value", "disabled"])) : ($(), se(f(rt), {
            key: 1,
            modelValue: r.value.value,
            "onUpdate:modelValue": S[0] || (S[0] = (I) => r.value.value = I),
            disabled: !r.value.field,
            "aria-label": "Condition value",
            placeholder: "Enter a value",
            onChange: g
          }, null, 8, ["modelValue", "disabled"]))
        ])) : J("", !0)
      ])) : ($(), O("p", zR, "Connect a step with declared output fields to build this visually.")),
      z(f(Vg), {
        collapsed: a.value,
        "onUpdate:collapsed": S[3] || (S[3] = (I) => a.value = I),
        class: "wf-predicate-disclosure",
        header: "Advanced expression",
        toggleable: ""
      }, {
        default: ie(() => [
          E("div", BR, [
            z(f(rt), {
              modelValue: s.value,
              "onUpdate:modelValue": S[1] || (S[1] = (I) => s.value = I),
              class: "wf-input wf-mono",
              "aria-label": "Condition expression",
              placeholder: "output.status == 'ready'",
              onChange: S[2] || (S[2] = (I) => y(s.value.trim()))
            }, null, 8, ["modelValue"]),
            S[7] || (S[7] = E("p", { class: "wf-panel-hint" }, "Use expr-lang only when the visual controls cannot express the rule.", -1))
          ])
        ]),
        _: 1
      }, 8, ["collapsed"])
    ], 10, PR));
  }
}), FR = { class: "wf-panel-hint" }, HR = { class: "wf-panel-hint" }, qR = { class: "wf-panel-hint" }, UR = { class: "wf-panel-hint" }, WR = { class: "wf-panel-hint" }, YR = { class: "wf-panel-hint" }, GR = {
  key: 0,
  class: "wf-panel-hint wf-panel-hint--warn"
}, jR = /* @__PURE__ */ we({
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
      n.node?.kind === "branch" && (r.value = yR(o.value));
    }, { immediate: !0 });
    function a() {
      i("update-node", { config: wR(o.value, r.value) });
    }
    function s(N) {
      r.value = N, a();
    }
    function l(N) {
      s(typeof N.predicate == "string" ? N.predicate : "");
    }
    const c = j(""), u = j(0);
    ke(() => n.node?.id, () => {
      c.value = String(o.value.continue_condition || "");
      const N = Number(o.value.max_iterations);
      u.value = Number.isFinite(N) && N > 0 ? N : 0;
    }, { immediate: !0 });
    function d() {
      const N = { ...o.value, continue_condition: c.value.trim() };
      u.value > 0 ? N.max_iterations = Math.round(u.value) : delete N.max_iterations, i("update-node", { config: N });
    }
    function h(N) {
      const x = Number(N);
      u.value = Number.isFinite(x) ? x : 0, d();
    }
    function p(N) {
      c.value = N, d();
    }
    const v = j(""), y = j(8), g = j(!1), _ = W(() => Rp(n.upstreamSchema, !0)), k = [
      { label: "Stop — fail this step at the first failed item", value: !1 },
      { label: "Continue — attempt every item, collect each result or error", value: !0 }
    ];
    ke(() => n.node?.id, () => {
      if (!bi(n.node?.kind)) return;
      const N = uR(n.node?.kind, o.value);
      v.value = N.sourceKey, y.value = N.batchSize, g.value = N.continueOnError;
    }, { immediate: !0 });
    function w() {
      i("update-node", cR(o.value, {
        sourceKey: v.value,
        batchSize: y.value,
        continueOnError: g.value
      }));
    }
    function b(N) {
      v.value = N || "", w();
    }
    function S(N) {
      g.value = N, w();
    }
    function I(N) {
      const x = Number(N);
      y.value = Math.max(1, Math.round(Number.isFinite(x) ? x : 1)), w();
    }
    const B = j("wait_all"), A = j("object"), T = [
      { label: "Wait for all — every incoming path must finish first", value: "wait_all" },
      { label: "First wins — continue as soon as one path arrives", value: "first_wins" }
    ], D = [
      { label: "Object — merge each path’s output by key", value: "object" },
      { label: "Array — collect each path’s output as a list", value: "array" }
    ];
    ke(() => n.node?.id, () => {
      qi(n.node?.kind) && (B.value = zC(n.node?.kind, o.value), A.value = BC(o.value));
    }, { immediate: !0 });
    const L = W(
      () => B.value === "wait_all" && n.combineBranchConflict ? qC(n.combineBranchConflict) : ""
    );
    function C() {
      i("update-node", FC(o.value, B.value, A.value));
    }
    function V(N) {
      N && (B.value = N, C());
    }
    function m(N) {
      N && (A.value = N, C());
    }
    return (N, x) => e.node.kind === "branch" ? ($(), O(de, { key: 0 }, [
      x[1] || (x[1] = E("p", { class: "wf-panel-hint" }, [
        he("Set the condition, then connect "),
        E("strong", null, "True"),
        he(" and "),
        E("strong", null, "False"),
        he(" to the steps that should run. Exactly one path runs.")
      ], -1)),
      x[2] || (x[2] = E("div", { class: "wf-panel-label" }, "Condition", -1)),
      z(sd, {
        "model-value": r.value,
        schema: e.upstreamSchema,
        "onUpdate:modelValue": s
      }, null, 8, ["model-value", "schema"]),
      z(Op, {
        "workflow-id": e.workflowId,
        "reset-key": e.node.id,
        "current-config": { predicate: r.value },
        "upstream-schema": e.upstreamSchema,
        onAccept: l,
        onUndo: l
      }, null, 8, ["workflow-id", "reset-key", "current-config", "upstream-schema"]),
      x[3] || (x[3] = E("div", {
        class: "wf-branch-outcomes",
        "aria-label": "Condition outcomes"
      }, [
        E("p", null, [
          E("strong", null, "True"),
          E("span", null, "runs when the condition matches")
        ]),
        E("p", null, [
          E("strong", null, "False"),
          E("span", null, "runs when it does not")
        ])
      ], -1))
    ], 64)) : e.node.kind === "cycle" ? ($(), O(de, { key: 1 }, [
      x[4] || (x[4] = E("p", { class: "wf-panel-hint" }, [
        he("Use it when one step needs to run more than once — retrying a bounded operation or working through repeated passes — until the condition below stops holding. Wire the repeated steps from the "),
        E("strong", null, "each pass"),
        he(" port; the "),
        E("strong", null, "when done"),
        he(" port continues after the loop.")
      ], -1)),
      x[5] || (x[5] = E("div", { class: "wf-panel-label" }, "Repeat while", -1)),
      z(sd, {
        "model-value": c.value,
        schema: e.upstreamSchema,
        root: "input",
        label: "Repeat while",
        "onUpdate:modelValue": p
      }, null, 8, ["model-value", "schema"]),
      E("p", FR, Z(f(dR)), 1),
      x[6] || (x[6] = E("div", { class: "wf-panel-label" }, "Max iterations", -1)),
      z(f(so), {
        "model-value": u.value,
        min: 0,
        "use-grouping": !1,
        class: "wf-input",
        placeholder: "8",
        "aria-label": "Max iterations",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value"]),
      E("p", HR, Z(f(fR)), 1)
    ], 64)) : f(bi)(e.node.kind) ? ($(), O(de, { key: 2 }, [
      E("p", qR, Z(f(hR)), 1),
      x[7] || (x[7] = E("div", { class: "wf-panel-label" }, "Items to iterate", -1)),
      _.value.length ? ($(), se(f(St), {
        key: 0,
        "model-value": v.value || null,
        options: _.value,
        "option-label": "label",
        "option-value": "path",
        class: "wf-input",
        placeholder: "Choose an array field…",
        "aria-label": "Items to iterate",
        "onUpdate:modelValue": b
      }, null, 8, ["model-value", "options"])) : ($(), se(f(rt), {
        key: 1,
        modelValue: v.value,
        "onUpdate:modelValue": x[0] || (x[0] = (F) => v.value = F),
        class: "wf-input wf-mono",
        placeholder: "items",
        "aria-label": "Source array key",
        onChange: w
      }, null, 8, ["modelValue"])),
      x[8] || (x[8] = E("p", { class: "wf-panel-hint" }, "The upstream field holding the array to fan out over — one run of the body per item.", -1)),
      x[9] || (x[9] = E("div", { class: "wf-panel-label" }, "Batch size", -1)),
      z(f(so), {
        "model-value": y.value,
        min: 1,
        "use-grouping": !1,
        class: "wf-input",
        "aria-label": "Batch size",
        "onUpdate:modelValue": I
      }, null, 8, ["model-value"]),
      E("p", UR, Z(f(pR)), 1),
      x[10] || (x[10] = E("div", { class: "wf-panel-label" }, "If an item fails", -1)),
      z(f(St), {
        "model-value": g.value,
        options: k,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "If an item fails",
        "onUpdate:modelValue": S
      }, null, 8, ["model-value"]),
      E("p", WR, Z(g.value ? f(vR) : f(mR)), 1)
    ], 64)) : f(qi)(e.node.kind) ? ($(), O(de, { key: 3 }, [
      x[11] || (x[11] = E("p", { class: "wf-panel-hint" }, "Use it to bring several paths back into one. Choose below whether it waits for every path to finish or continues on the first to arrive.", -1)),
      x[12] || (x[12] = E("div", { class: "wf-panel-label" }, "When to continue", -1)),
      z(f(St), {
        "model-value": B.value,
        options: T,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "When to continue",
        "onUpdate:modelValue": V
      }, null, 8, ["model-value"]),
      E("p", YR, Z(B.value === "wait_all" ? "Waits for every incoming path to finish, then continues once. Use it when parallel work must all complete before the next step." : "Continues the moment the first path arrives, without waiting for the rest. Use it to bring Condition paths back together, where only one ever runs."), 1),
      L.value ? ($(), O("p", GR, [
        z(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        he(" " + Z(L.value), 1)
      ])) : J("", !0),
      x[13] || (x[13] = E("div", { class: "wf-panel-label" }, "Combine as", -1)),
      z(f(St), {
        "model-value": A.value,
        options: D,
        "option-label": "label",
        "option-value": "value",
        class: "wf-input",
        "aria-label": "Combine as",
        "onUpdate:modelValue": m
      }, null, 8, ["model-value"]),
      x[14] || (x[14] = E("p", { class: "wf-panel-hint" }, "How the arriving outputs are shaped before they continue.", -1))
    ], 64)) : J("", !0);
  }
}), XR = { class: "fm-top" }, KR = {
  key: 0,
  class: "fm-note"
}, ZR = {
  key: 1,
  class: "fm-err"
}, JR = {
  key: 2,
  class: "fm-armbar"
}, QR = {
  key: 3,
  class: "fm-contract-missing"
}, eD = {
  key: 4,
  class: "fm-empty fm-no-mapping"
}, tD = {
  key: 5,
  class: "fm-cols"
}, nD = {
  class: "fm-col fm-col--src",
  "aria-label": "Source fields"
}, oD = { class: "fm-col-hd" }, iD = { class: "fm-pills" }, rD = ["aria-expanded", "aria-label", "onClick"], aD = {
  key: 1,
  class: "fm-twist-sp",
  "aria-hidden": "true"
}, sD = ["title", "onClick", "onDragstart"], lD = { class: "fm-pill-name" }, uD = { class: "fm-pill-type" }, cD = {
  key: 0,
  class: "fm-empty"
}, dD = {
  class: "fm-col fm-col--tgt",
  "aria-label": "Target fields"
}, fD = { class: "fm-col-hd" }, hD = { class: "fm-raw" }, pD = ["value", "placeholder"], vD = {
  key: 1,
  class: "fm-rows"
}, mD = {
  key: 0,
  class: "fm-empty"
}, gD = ["data-test", "onDragover", "onDragleave", "onDrop"], yD = ["aria-label", "onClick"], wD = { class: "fm-row-name" }, bD = {
  key: 0,
  class: "fm-req"
}, _D = { class: "fm-row-type" }, kD = {
  key: 1,
  class: "fm-compat fm-compat--warn",
  title: "This field's type may not match the target"
}, ED = {
  key: 0,
  class: "fm-simple-row"
}, xD = ["value", "aria-label", "onChange"], $D = { value: "" }, SD = ["value"], CD = ["aria-label", "onClick"], ND = {
  key: 1,
  class: "fm-row-body"
}, ID = ["value", "aria-label", "onChange"], AD = {
  key: 0,
  value: "skip"
}, TD = ["onClick"], MD = ["value", "placeholder", "aria-label", "onInput"], OD = ["value", "placeholder", "aria-label", "onInput"], RD = ["aria-label", "onClick"], DD = {
  key: 2,
  class: "fm-empty"
}, PD = /* @__PURE__ */ we({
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
    const n = e, i = t, o = j([]), r = j(!1), a = j(""), s = j(null), l = j({}), c = j(null), u = j(!1), d = j(!1), h = W(() => n.sourceRoot || "output"), p = W(() => Sh(n.sourceSchema, h.value)), v = W(() => G$(n.sourceSchema, h.value)), y = W(() => p.value.length ? p.value : v.value ? [v.value] : []), g = W(() => To(n.targetSchema)), _ = W(() => g.value.length > 0), k = W(() => !!s.value), w = W(() => {
      const P = /* @__PURE__ */ new Map(), M = (R) => R.forEach((Y) => {
        P.set(Y.expr, Y), Y.children.length && M(Y.children);
      });
      return M(y.value), P;
    }), b = W(() => {
      const P = [], M = (R) => {
        for (const Y of R)
          P.push(Y), Y.expandable && l.value[Y.path] && M(Y.children);
      };
      return M(y.value), P;
    }), S = W(() => {
      const P = [], M = (R) => R.forEach((Y) => {
        P.push(Y), M(Y.children);
      });
      return M(y.value), P;
    }), I = W(() => r.value ? a.value.trim() ? [] : g.value.filter((P) => P.required).map((P) => P.title || P.key) : tl(g.value, o.value)), B = W(() => r.value ? "" : K$(g.value, o.value)), A = W(() => zn(n.targetSchema)), T = W(() => A.value ? !_.value && !r.value ? "No mapping needed" : _.value ? B.value || (d.value ? "Required fields pass through unchanged" : "All required fields mapped") : "Custom mapping" : "Input fields unavailable"), D = W(() => !!B.value || !A.value), L = W(() => d.value ? "" : r.value ? a.value.trim() : ls(o.value));
    function C() {
      if (s.value = null, d.value = !1, !_.value) {
        a.value = ol(n.modelValue), r.value = a.value !== "", o.value = [];
        return;
      }
      const P = us(n.targetSchema, n.modelValue), M = (n.modelValue || "").trim() ? [] : Nh(n.sourceSchema, n.targetSchema, h.value), R = new Map(M.map((Y) => [Y.key, Y]));
      o.value = P.rows.map((Y) => R.get(Y.key) || Y), d.value = M.length > 0, a.value = P.raw, r.value = P.raw !== "";
    }
    ke(() => n.resetKey, C, { immediate: !0 }), ke(L, (P) => i("update:modelValue", P)), ke(I, (P) => i("update:missing", P), { immediate: !0 });
    function V(P) {
      return o.value.find((M) => M.key === P) || { key: P, mode: "skip", value: "" };
    }
    function m(P) {
      return (P.mode === "expr" || P.mode === "static") && (P.value ?? "") !== "";
    }
    function N(P) {
      const M = V(P.key);
      if (M.mode !== "expr" || !M.value) return "neutral";
      const R = w.value.get(M.value.trim());
      return R ? Z$(R.type, P.type) : "neutral";
    }
    function x(P) {
      s.value = s.value === P ? null : P;
    }
    function F(P) {
      l.value = { ...l.value, [P]: !l.value[P] };
    }
    function H(P, M) {
      d.value = !1, o.value = o.value.map((R) => R.key === P ? { ...R, mode: "expr", value: M } : R);
    }
    function q(P) {
      s.value && (H(P, s.value), s.value = null);
    }
    function U(P, M) {
      M ? H(P, M) : G(P), s.value = null;
    }
    function ne(P, M) {
      d.value = !1, o.value = o.value.map((R) => R.key === P ? { ...R, mode: M } : R);
    }
    function ue(P, M) {
      d.value = !1, o.value = o.value.map((R) => R.key === P ? { ...R, value: M } : R);
    }
    function G(P) {
      d.value = !1;
      const M = g.value.find((R) => R.key === P);
      o.value = o.value.map((R) => R.key === P ? { key: P, mode: M?.required ? "static" : "skip", value: "", type: R.type } : R), s.value = null;
    }
    function Q(P, M) {
      P.dataTransfer && (P.dataTransfer.setData("text/plain", M), P.dataTransfer.effectAllowed = "copy"), s.value = M;
    }
    function K(P, M) {
      P.preventDefault(), c.value = M;
    }
    function X(P) {
      c.value === P && (c.value = null);
    }
    function oe(P, M) {
      P.preventDefault();
      const R = P.dataTransfer?.getData("text/plain") || s.value;
      R && (H(M, R), s.value = null), c.value = null;
    }
    function le() {
      d.value = !1, a.value = ls(o.value), r.value = !0, s.value = null;
    }
    function fe() {
      const P = us(n.targetSchema, a.value);
      o.value = P.rows, P.raw === "" && (r.value = !1);
    }
    function _e(P) {
      a.value = P.target.value;
    }
    function Se(P) {
      P.key === "Escape" && s.value && (s.value = null, P.stopPropagation());
    }
    function me(P) {
      if (P.mode === "static" && P.value) return `Fixed value: ${P.value}`;
      if (P.mode === "expr" && P.value) {
        const M = `${h.value}.`;
        return P.value.startsWith(M) ? `From ${P.value.slice(M.length)}` : "Custom mapping";
      }
      return "Choose a field";
    }
    const ge = W(() => `{ field: ${h.value}.value }`);
    return (P, M) => ($(), O("div", {
      class: Ie(["fm", { "fm--armed": k.value }]),
      onKeydown: Se
    }, [
      E("div", XR, [
        E("span", {
          class: Ie(["fm-status", D.value ? "fm-status--warn" : "fm-status--ok"])
        }, [
          z(f(ae), {
            icon: D.value ? "tabler:alert-triangle" : "tabler:circle-check",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          E("span", null, Z(T.value), 1)
        ], 2),
        e.showAssist && A.value ? ($(), O("button", {
          key: 0,
          type: "button",
          class: "fm-ai",
          onClick: M[0] || (M[0] = (R) => e.assistPending ? i("cancel-assist") : i("assist"))
        }, [
          z(f(ae), {
            icon: e.assistPending ? "tabler:x" : "tabler:wand",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          E("span", null, Z(e.assistPending ? "Cancel" : "Draft with AI"), 1)
        ])) : J("", !0)
      ]),
      e.assistPending ? ($(), O("p", KR, "Drafting a field mapping…")) : e.assistError ? ($(), O("p", ZR, [
        z(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        he(" " + Z(e.assistError), 1)
      ])) : J("", !0),
      k.value ? ($(), O("div", JR, [
        z(f(ae), {
          icon: "tabler:pointer",
          "aria-hidden": "true"
        }),
        E("span", null, [
          M[2] || (M[2] = he("Mapping ", -1)),
          E("code", null, Z(s.value), 1),
          M[3] || (M[3] = he(" — pick a target field, or press Esc.", -1))
        ])
      ])) : J("", !0),
      e.simple && !A.value ? ($(), O("div", QR, [
        z(f(ae), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        M[4] || (M[4] = E("span", null, "This step’s input fields didn’t load. Refresh the step before mapping it.", -1))
      ])) : !_.value && !r.value ? ($(), O("p", eD, " This step takes no input fields, so the connection passes through without a mapping. ")) : ($(), O("div", tD, [
        E("section", nD, [
          E("div", oD, Z(e.sourceTitle || "From"), 1),
          E("div", iD, [
            ($(!0), O(de, null, Re(b.value, (R) => ($(), O("div", {
              key: R.expr,
              class: "fm-pill-row",
              style: qe({ "--fm-depth": `${R.depth * 14}px` })
            }, [
              R.expandable ? ($(), O("button", {
                key: 0,
                type: "button",
                class: "fm-twist",
                "aria-expanded": !!l.value[R.path],
                "aria-label": `Expand ${R.name}`,
                onClick: (Y) => F(R.path)
              }, [
                z(f(ae), {
                  icon: l.value[R.path] ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, rD)) : ($(), O("span", aD)),
              E("button", {
                type: "button",
                class: Ie(["fm-pill", { "is-sel": s.value === R.expr }]),
                draggable: "true",
                title: R.description || R.expr,
                onClick: (Y) => x(R.expr),
                onDragstart: (Y) => Q(Y, R.expr)
              }, [
                E("span", lD, Z(R.name), 1),
                E("span", uD, Z(R.type), 1)
              ], 42, sD)
            ], 4))), 128)),
            b.value.length ? J("", !0) : ($(), O("p", cD, " No fields are available from the previous step yet. "))
          ])
        ]),
        E("section", dD, [
          E("div", fD, Z(e.targetTitle || "To"), 1),
          r.value && (!e.simple || u.value) ? ($(), O(de, { key: 0 }, [
            E("label", hD, [
              M[5] || (M[5] = E("span", { class: "fm-raw-lbl" }, "Expression", -1)),
              E("textarea", {
                class: "fm-raw-input",
                value: a.value,
                rows: "4",
                spellcheck: "false",
                placeholder: ge.value,
                "aria-label": "Mapping expression",
                onInput: _e
              }, null, 40, pD)
            ]),
            M[6] || (M[6] = E("p", { class: "fm-hint" }, "Build the complete input with one expression.", -1))
          ], 64)) : r.value ? ($(), O("p", DD, "A custom mapping is configured. Open Advanced mapping to inspect it.")) : ($(), O("div", vD, [
            g.value.length ? J("", !0) : ($(), O("p", mD, "This target takes no input — nothing to map.")),
            ($(!0), O(de, null, Re(g.value, (R) => ($(), O("div", {
              key: R.key,
              class: Ie(["fm-row", {
                "fm-row--needed": R.required && I.value.includes(R.title || R.key),
                "is-drop": c.value === R.key,
                "is-mapped": m(V(R.key))
              }]),
              "data-test": `fm-row-${R.key}`,
              onDragover: (Y) => K(Y, R.key),
              onDragleave: (Y) => X(R.key),
              onDrop: (Y) => oe(Y, R.key)
            }, [
              E("button", {
                type: "button",
                class: "fm-row-hd",
                "aria-label": k.value ? `Map ${s.value} into ${R.title}` : R.title,
                onClick: (Y) => q(R.key)
              }, [
                E("span", wD, Z(R.title), 1),
                R.required ? ($(), O("span", bD, "required")) : J("", !0),
                E("span", _D, Z(R.type || "any"), 1),
                N(R) === "mismatch" ? ($(), O("span", kD, "type?")) : J("", !0),
                k.value ? ($(), se(f(ae), {
                  key: 2,
                  class: "fm-row-drop",
                  icon: "tabler:arrow-bar-to-down",
                  "aria-hidden": "true"
                })) : J("", !0)
              ], 8, yD),
              e.simple && !u.value ? ($(), O("div", ED, [
                E("select", {
                  class: "fm-simple-value",
                  value: V(R.key).mode === "expr" ? V(R.key).value : "",
                  "aria-label": `Choose a source field for ${R.title}`,
                  onChange: (Y) => U(R.key, Y.target.value)
                }, [
                  E("option", $D, Z(me(V(R.key))), 1),
                  ($(!0), O(de, null, Re(S.value, (Y) => ($(), O("option", {
                    key: Y.expr,
                    value: Y.expr
                  }, Z(Y.name), 9, SD))), 128))
                ], 40, xD),
                m(V(R.key)) ? ($(), O("button", {
                  key: 0,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${R.title}`,
                  title: "Clear",
                  onClick: (Y) => G(R.key)
                }, [
                  z(f(ae), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, CD)) : J("", !0)
              ])) : ($(), O("div", ND, [
                E("select", {
                  class: "fm-mode",
                  value: V(R.key).mode,
                  "aria-label": `How to fill ${R.title}`,
                  onChange: (Y) => ne(R.key, Y.target.value)
                }, [
                  M[7] || (M[7] = E("option", { value: "expr" }, "Field / expression", -1)),
                  M[8] || (M[8] = E("option", { value: "static" }, "Fixed value", -1)),
                  R.required ? J("", !0) : ($(), O("option", AD, "Leave empty"))
                ], 40, ID),
                V(R.key).mode === "skip" ? ($(), O("button", {
                  key: 0,
                  type: "button",
                  class: "fm-cell fm-cell--empty",
                  onClick: (Y) => q(R.key)
                }, Z(k.value ? "Drop it here" : "Left empty"), 9, TD)) : V(R.key).mode === "static" ? ($(), O("input", {
                  key: 1,
                  class: "fm-cell fm-input",
                  value: V(R.key).value,
                  placeholder: R.description || "value",
                  "aria-label": `${R.title} fixed value`,
                  onInput: (Y) => ue(R.key, Y.target.value)
                }, null, 40, MD)) : ($(), O("input", {
                  key: 2,
                  class: "fm-cell fm-input fm-mono",
                  value: V(R.key).value,
                  placeholder: s.value || `${h.value}.field`,
                  "aria-label": `${R.title} expression`,
                  onInput: (Y) => ue(R.key, Y.target.value)
                }, null, 40, OD)),
                m(V(R.key)) ? ($(), O("button", {
                  key: 3,
                  type: "button",
                  class: "fm-clear",
                  "aria-label": `Clear ${R.title}`,
                  title: "Clear",
                  onClick: (Y) => G(R.key)
                }, [
                  z(f(ae), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, RD)) : J("", !0)
              ]))
            ], 42, gD))), 128))
          ]))
        ])
      ])),
      e.simple && (_.value || r.value) ? ($(), O("button", {
        key: 6,
        type: "button",
        class: "fm-linkbtn",
        onClick: M[1] || (M[1] = (R) => u.value = !u.value)
      }, Z(u.value ? "Hide advanced mapping" : "Advanced mapping"), 1)) : _.value && !r.value ? ($(), O("button", {
        key: 7,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Write the whole expression myself ")) : _.value && r.value ? ($(), O("button", {
        key: 8,
        type: "button",
        class: "fm-linkbtn",
        onClick: fe
      }, " Back to fields ")) : J("", !0),
      e.simple && u.value && _.value && !r.value ? ($(), O("button", {
        key: 9,
        type: "button",
        class: "fm-linkbtn",
        onClick: le
      }, " Edit the complete expression ")) : J("", !0),
      e.simple && u.value && _.value && r.value ? ($(), O("button", {
        key: 10,
        type: "button",
        class: "fm-linkbtn",
        onClick: fe
      }, " Back to field mapping ")) : J("", !0)
    ], 34));
  }
}), Ki = "The assistant couldn’t generate a mapping.", Dp = 11e4;
function Pp(e) {
  if (Md(e) === 404) return "The mapping assistant isn’t available yet.";
  const t = e?.response?.data;
  return t ? En(t, e instanceof Error && e.message ? e.message : Ki) : e instanceof Error && e.message ? e.message : Ki;
}
async function LD(e, t, n, i, o = {}, r) {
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
    const { data: s } = await Vn.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, a, { timeout: Dp, signal: r });
    return s && s.success === !1 ? { error: En(s, Ki) } : s && typeof s.transform == "string" ? { transform: s.transform } : { error: "The assistant returned no mapping." };
  } catch (a) {
    return { error: Pp(a) };
  }
}
async function VD(e, t, n, i, o, r, a, s = {}, l) {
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
    const { data: u } = await Vn.post(`/api/v1/workflows/${encodeURIComponent(e)}/assist/edge`, c, { timeout: Dp, signal: l });
    return u && u.success === !1 ? { error: En(u, Ki) } : u?.kind === "mapping" && typeof u.transform == "string" ? { kind: "mapping", transform: u.transform, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "condition" && typeof u.predicate == "string" ? { kind: "condition", predicate: u.predicate, summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "failure_route" && typeof u.available == "boolean" && u.source_port === "failed" ? { kind: "failure_route", available: u.available, source_port: "failed", summary: typeof u.summary == "string" ? u.summary : "" } : u?.kind === "insert_node" && typeof u.block_id == "string" && typeof u.block_title == "string" ? { kind: "insert_node", block_id: u.block_id, block_title: u.block_title, summary: typeof u.summary == "string" ? u.summary : "" } : { error: "The assistant returned no usable connection preview." };
  } catch (c) {
    return { error: Pp(c) };
  }
}
function zD(e) {
  return "transform" in e && typeof e.transform == "string";
}
function BD(e) {
  return "kind" in e;
}
const FD = { class: "wf-edge-route" }, HD = ["title"], qD = ["title"], UD = { class: "wf-panel-foot" }, WD = /* @__PURE__ */ we({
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
        const y = await Pd(n.workflowId, 5);
        for (const g of y) {
          const _ = await Ld(n.workflowId, g.run_id, v), k = Eg(_);
          if (k != null) return k;
        }
      } catch {
      }
      return null;
    }
    async function h() {
      if (!n.edge) return;
      l();
      const v = new AbortController(), y = n.edge.id;
      s = v, r.value = { kind: "loading" };
      const g = await d(n.edge.source_id);
      if (v.signal.aborted || s !== v || n.edge.id !== y) return;
      const _ = await LD(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.source_id, target_id: n.edge.target_id, transform: o.value },
        n.edgeUpstreamSchema,
        n.edgeDownstreamSchema,
        g != null ? { upstreamSample: g } : {},
        v.signal
      );
      v.signal.aborted || s !== v || n.edge.id !== y || (s = null, zD(_) ? (o.value = _.transform, i("update-edge", { transform: _.transform }), r.value = null, a.value++) : r.value = { kind: "error", message: _.error });
    }
    function p() {
      l();
    }
    return Qe(l), (v, y) => ($(), O(de, null, [
      y[2] || (y[2] = E("div", { class: "wf-panel-hdr wf-panel-hdr--edge" }, [
        E("span", { class: "wf-panel-hdr-kind" }, "Connection")
      ], -1)),
      E("h3", FD, [
        E("span", {
          class: "wf-edge-route-name",
          title: e.sourceTitle || "Previous step"
        }, Z(e.sourceTitle || "Previous step"), 9, HD),
        z(f(ae), {
          icon: "tabler:arrow-right",
          "aria-hidden": "true"
        }),
        E("span", {
          class: "wf-edge-route-name",
          title: e.targetTitle || "Next step"
        }, Z(e.targetTitle || "Next step"), 9, qD)
      ]),
      y[3] || (y[3] = E("p", { class: "wf-panel-how" }, "Choose what the next step receives. Matching fields are connected automatically.", -1)),
      y[4] || (y[4] = E("div", { class: "wf-panel-label" }, "Data", -1)),
      z(PD, {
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
      y[5] || (y[5] = E("p", { class: "wf-panel-hint" }, "Select a field on the left, then the field it should fill on the right. Matching names need no setup.", -1)),
      E("div", UD, [
        z(f(pe), {
          severity: "danger",
          onClick: y[0] || (y[0] = (g) => i("remove-edge"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            y[1] || (y[1] = E("span", null, "Delete connection", -1))
          ]),
          _: 1
        })
      ])
    ], 64));
  }
}), YD = { class: "wf-panel-hdr wf-panel-hdr--note" }, GD = { class: "wf-panel-hdr-kind" }, jD = { class: "wf-sr-only" }, XD = { class: "wf-panel-foot" }, KD = /* @__PURE__ */ we({
  __name: "NotePanel",
  props: {
    note: {}
  },
  emits: ["update-note", "remove-note"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = W(() => n.note?.kind === "frame"), r = [...Js], a = W({
      get: () => n.note?.color || "amber",
      set: (l) => i("update-note", { color: l })
    }), s = j("");
    return ke(() => n.note?.id, () => {
      s.value = n.note?.text || "";
    }, { immediate: !0 }), (l, c) => ($(), O(de, null, [
      E("div", YD, [
        E("span", GD, Z(o.value ? "Frame" : "Note"), 1)
      ]),
      z(f(Ms), {
        modelValue: a.value,
        "onUpdate:modelValue": c[0] || (c[0] = (u) => a.value = u),
        class: "wf-note-colors",
        options: r,
        "option-label": "key",
        "option-value": "key",
        "aria-label": o.value ? "Frame color" : "Note color"
      }, {
        option: ie(({ option: u }) => [
          E("span", {
            class: Ie(["wf-note-color-dot", f(Qs)(u.key).replace("wf-note--", "wf-swatch--")]),
            "aria-hidden": "true"
          }, null, 2),
          E("span", jD, Z(u.key), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "aria-label"]),
      o.value ? ($(), O(de, { key: 0 }, [
        c[7] || (c[7] = E("div", { class: "wf-panel-label" }, "Title", -1)),
        z(f(rt), {
          modelValue: s.value,
          "onUpdate:modelValue": c[1] || (c[1] = (u) => s.value = u),
          class: "wf-input",
          placeholder: "Frame title",
          "aria-label": "Frame title",
          onChange: c[2] || (c[2] = (u) => i("update-note", { text: s.value })),
          onKeydown: c[3] || (c[3] = tt((u) => i("update-note", { text: s.value }), ["enter"]))
        }, null, 8, ["modelValue"]),
        c[8] || (c[8] = E("p", { class: "wf-panel-hint" }, "A colored background region — drag steps onto it to group them, and resize it from its corners.", -1))
      ], 64)) : ($(), O(de, { key: 1 }, [
        z(f(Os), {
          modelValue: s.value,
          "onUpdate:modelValue": c[4] || (c[4] = (u) => s.value = u),
          class: "wf-textarea",
          rows: "6",
          placeholder: "Write a note… markdown supported",
          "aria-label": "Note text",
          onChange: c[5] || (c[5] = (u) => i("update-note", { text: s.value }))
        }, null, 8, ["modelValue"]),
        c[9] || (c[9] = E("p", { class: "wf-panel-hint" }, "Markdown supported — headings, lists, links, and code.", -1))
      ], 64)),
      E("div", XD, [
        z(f(pe), {
          severity: "danger",
          onClick: c[6] || (c[6] = (u) => i("remove-note"))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            E("span", null, "Delete " + Z(o.value ? "frame" : "note"), 1)
          ]),
          _: 1
        })
      ])
    ], 64));
  }
});
function ZD(e) {
  const t = dg(e), n = t?.properties;
  if (!n || typeof n != "object") return;
  const i = new Set(Array.isArray(t.required) ? t.required.map(String) : []), o = {};
  for (const [r, a] of Object.entries(n)) {
    const s = a && typeof a == "object" ? { ...a } : {};
    i.has(r) && (s.required = !0), o[r] = s;
  }
  return Object.keys(o).length ? o : void 0;
}
function JD(e) {
  const t = ZD(e);
  return t ? { config_schema: t } : null;
}
const QD = { class: "wf-panel" }, eP = { class: "wf-panel-hdr-kind" }, tP = { class: "wf-panel-how" }, nP = { class: "wf-boundary-tag" }, oP = { class: "wf-panel-hint" }, iP = {
  key: 0,
  class: "wf-panel-hint"
}, rP = { class: "wf-panel-label" }, aP = {
  key: 0,
  class: "wf-panel-hint"
}, sP = {
  key: 0,
  class: "wf-panel-label"
}, lP = {
  key: 1,
  class: "wf-panel-hint"
}, uP = { class: "wf-panel-hint" }, cP = {
  key: 5,
  class: "wf-panel-foot"
}, dP = { class: "wf-panel-hint wf-panel-pinned-note" }, fP = {
  key: 6,
  class: "wf-panel-foot"
}, hP = "wc-schema-form", ld = /* @__PURE__ */ we({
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
    const n = e, i = t, o = W(() => n.node ? _i(n.node.kind, n.node.ref) : null), r = j({});
    ke(() => [n.node?.id, n.node?.config], () => {
      r.value = { ...n.node?.config };
    }, { immediate: !0, flush: "sync" });
    function a(q) {
      r.value = q, i("update-node", { config: q });
    }
    const s = W(() => n.node?.kind === "block" && !!n.node.ref), l = W(() => n.node?.ref ? ng[n.node.ref]?.execution : void 0), c = W(() => s.value && ["function", "tool"].includes(l.value?.kind || "")), u = W(() => s.value && og(n.node?.ref)), d = W(() => !n.node || !s.value ? null : JD(Ol(n.node.ref))), h = W(() => n.node?.ref === "kickside.inbox:block.review" && d.value?.config_schema.assignee?.readOnly === !0), p = W(() => h.value && typeof r.value.assignee == "string" && r.value.assignee !== ""), v = W(() => {
      const q = d.value;
      if (!q || !h.value) return q;
      const U = { ...q.config_schema };
      return delete U.assignee, { config_schema: U };
    });
    function y() {
      if (!p.value) return;
      const q = { ...r.value };
      delete q.assignee, a(q);
    }
    const g = W(() => n.node && s.value ? ig(n.node.ref) : void 0), _ = W(() => fg(v.value, "workflow-extension-node")), k = W(() => hg(v.value, "workflow-extension-node")), w = W(() => {
      const q = k.value && typeof k.value == "object" ? k.value.properties : null;
      return q && typeof q == "object" && !Array.isArray(q) ? Object.keys(q) : [];
    }), b = W(() => Object.fromEntries(
      w.value.filter((q) => r.value[q] !== void 0).map((q) => [q, r.value[q]])
    )), S = W(() => !!n.node && Ss(n.node.kind)), I = W(() => !!n.node && (S.value || n.node.pinned === !0 || !!n.node.boundary)), B = W(() => n.node && S.value ? rg[n.node.kind] : ""), A = W(() => {
      const q = r.value[B.value];
      return q && typeof q == "object" && !Array.isArray(q) ? q : { type: "object", properties: {} };
    }), T = W(() => n.node?.kind === "start" ? "Expected input" : n.node?.kind === "finish" ? "Result" : "Error details");
    function D(q) {
      B.value && a({ ...r.value, [B.value]: q });
    }
    function L(q) {
      !n.node || !q || typeof q != "object" || Array.isArray(q) || a({ ...r.value, ...q });
    }
    function C(q) {
      if (!_.value || !q || typeof q != "object" || Array.isArray(q)) return;
      const U = _.value.key;
      U in q && a({ ...r.value, [U]: q[U] });
    }
    function V(q) {
      if (!n.node) return;
      const U = { ...r.value };
      for (const ne of w.value) delete U[ne];
      Object.assign(U, q), a(U);
    }
    const m = W(() => {
      const q = r.value.flow_ref;
      return q && typeof q == "object" && !Array.isArray(q) ? String(q.id || n.node?.ref || "") : String(n.node?.ref || "");
    });
    function N(q) {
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
    const x = W(() => {
      const q = n.node?.kind;
      return q === "branch" || q === "cycle" || bi(q) || qi(q);
    }), F = j("");
    ke(() => n.node?.id, () => {
      F.value = Je(n.node?.title, n.node?.ref);
    }, { immediate: !0 });
    function H() {
      const q = F.value.trim();
      n.node && q && q !== n.node.title && i("update-node", { title: q });
    }
    return (q, U) => ($(), O("aside", QD, [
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
      e.node && o.value ? ($(), O(de, { key: 0 }, [
        E("div", {
          class: Ie(["wf-panel-hdr", f($d)(o.value.hueVar)])
        }, [
          U[9] || (U[9] = E("span", { class: "wf-panel-hdr-dot" }, null, -1)),
          E("span", eP, Z(o.value.label), 1)
        ], 2),
        z(f(rt), {
          modelValue: F.value,
          "onUpdate:modelValue": U[1] || (U[1] = (ne) => F.value = ne),
          class: "wf-panel-title-input",
          "aria-label": "Step title",
          onChange: H,
          onKeydown: tt(H, ["enter"])
        }, null, 8, ["modelValue"]),
        E("p", tP, Z(o.value.blurb), 1),
        S.value ? ($(), O(de, { key: 0 }, [
          E("div", nP, [
            z(f(ae), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            U[10] || (U[10] = E("span", null, "Workflow boundary · can’t be removed", -1))
          ]),
          z(Rs, {
            mode: "schema",
            "model-value": A.value,
            "reset-key": e.node.id,
            surface: `workflow.boundary.${e.node.kind}`,
            label: T.value,
            onChange: D
          }, null, 8, ["model-value", "reset-key", "surface", "label"]),
          E("p", oP, Z(e.node.kind === "start" ? "Describe what someone provides when this Workflow starts." : e.node.kind === "finish" ? "Describe what a successful run returns." : "Describe what a failed run returns."), 1)
        ], 64)) : J("", !0),
        s.value ? ($(), O(de, { key: 1 }, [
          h.value ? ($(), O(de, { key: 0 }, [
            U[12] || (U[12] = E("p", { class: "wf-panel-hint" }, "Review goes to the person running this Flow.", -1)),
            p.value ? ($(), O("p", iP, "This step has a saved assignee from an earlier version.")) : J("", !0),
            p.value ? ($(), se(f(pe), {
              key: 1,
              severity: "secondary",
              text: "",
              onClick: y
            }, {
              default: ie(() => [...U[11] || (U[11] = [
                he("Use Flow runner", -1)
              ])]),
              _: 1
            })) : J("", !0)
          ], 64)) : J("", !0),
          g.value ? ($(), O(de, { key: 1 }, [
            U[13] || (U[13] = E("div", { class: "wf-panel-label" }, "Configuration", -1)),
            z(si, {
              tag: g.value,
              schema: f(Ol)(e.node.ref),
              config: r.value,
              onChange: L
            }, null, 8, ["tag", "schema", "config"])
          ], 64)) : _.value ? ($(), O(de, { key: 2 }, [
            E("div", rP, Z(u.value ? "Fixed input overrides" : _.value.title || "Configuration"), 1),
            u.value ? ($(), O("p", aP, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : J("", !0),
            z(si, {
              tag: _.value.tag,
              schema: _.value.schema,
              config: r.value,
              attrs: { value: r.value },
              onChange: C
            }, null, 8, ["tag", "schema", "config", "attrs"])
          ], 64)) : J("", !0),
          !g.value && k.value ? ($(), O(de, { key: 3 }, [
            _.value ? J("", !0) : ($(), O("div", sP, Z(u.value ? "Fixed input overrides" : "Configuration"), 1)),
            u.value && !_.value ? ($(), O("p", lP, " Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data. ")) : J("", !0),
            z(Op, {
              "workflow-id": e.workflowId,
              "reset-key": e.node.id,
              "config-schema": k.value,
              "current-config": b.value,
              "upstream-schema": e.nodeUpstreamSchema,
              onAccept: V,
              onUndo: V
            }, null, 8, ["workflow-id", "reset-key", "config-schema", "current-config", "upstream-schema"]),
            z(si, {
              tag: hP,
              schema: k.value,
              config: r.value,
              onChange: L
            }, null, 8, ["schema", "config"])
          ], 64)) : J("", !0)
        ], 64)) : J("", !0),
        e.node && c.value && l.value ? ($(), se(sR, {
          key: e.node.id,
          node: e.node,
          execution: l.value,
          onUpdateNode: U[2] || (U[2] = (ne) => i("update-node", ne))
        }, null, 8, ["node", "execution"])) : J("", !0),
        f(Sd)(e.node.kind) ? ($(), O(de, { key: 3 }, [
          U[14] || (U[14] = E("div", { class: "wf-panel-label" }, "Workflow", -1)),
          z(WO, {
            "workflow-id": n.workflowId,
            "selected-id": m.value,
            "upstream-schema": n.nodeUpstreamSchema,
            onSelect: N
          }, null, 8, ["workflow-id", "selected-id", "upstream-schema"]),
          E("p", uP, Z(f(gR)), 1)
        ], 64)) : J("", !0),
        x.value ? ($(), se(jR, {
          key: 4,
          "workflow-id": e.workflowId,
          node: e.node,
          "upstream-schema": e.nodeUpstreamSchema,
          "combine-branch-conflict": e.combineBranchConflict,
          onUpdateNode: U[3] || (U[3] = (ne) => i("update-node", ne))
        }, null, 8, ["workflow-id", "node", "upstream-schema", "combine-branch-conflict"])) : J("", !0),
        I.value ? ($(), O("div", cP, [
          E("p", dP, [
            z(f(ae), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            U[15] || (U[15] = E("span", null, "This step is required and can’t be deleted.", -1))
          ])
        ])) : ($(), O("div", fP, [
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
              U[16] || (U[16] = E("span", null, "Delete step", -1))
            ]),
            _: 1
          })
        ]))
      ], 64)) : e.edge ? ($(), se(WD, {
        key: 1,
        "workflow-id": n.workflowId,
        edge: e.edge,
        "edge-upstream-schema": e.edgeUpstreamSchema,
        "edge-downstream-schema": e.edgeDownstreamSchema,
        "source-title": e.edgeSourceTitle,
        "target-title": e.edgeTargetTitle,
        onUpdateEdge: U[5] || (U[5] = (ne) => i("update-edge", ne)),
        onRemoveEdge: U[6] || (U[6] = (ne) => i("remove-edge"))
      }, null, 8, ["workflow-id", "edge", "edge-upstream-schema", "edge-downstream-schema", "source-title", "target-title"])) : e.note ? ($(), se(KD, {
        key: 2,
        note: e.note,
        onUpdateNote: U[7] || (U[7] = (ne) => i("update-note", ne)),
        onRemoveNote: U[8] || (U[8] = (ne) => i("remove-note"))
      }, null, 8, ["note"])) : J("", !0)
    ]));
  }
}), pP = {
  key: 0,
  class: "wf-sim-field"
}, vP = {
  key: 1,
  class: "wf-sim-note"
}, mP = /* @__PURE__ */ we({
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
    return (o, r) => ($(), se(f(Jt), {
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
            r[6] || (r[6] = E("span", null, "Run", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ie(() => [
        r[7] || (r[7] = E("p", { class: "wf-sim-hint" }, "Try this Workflow with the input below. It checks the expected input and does not publish your changes.", -1)),
        e.hasFields ? ($(), O("div", pP, [
          r[4] || (r[4] = E("span", { class: "wf-sim-label" }, "Input", -1)),
          z(Rs, {
            mode: "value",
            schema: e.schema,
            "model-value": e.modelValue,
            "reset-key": e.resetKey,
            rows: 7,
            placeholder: '{ "key": "value" }',
            "onUpdate:modelValue": r[0] || (r[0] = (a) => n("update:modelValue", a)),
            onValid: r[1] || (r[1] = (a) => n("valid", a))
          }, null, 8, ["schema", "model-value", "reset-key"])
        ])) : ($(), O("p", vP, "This Workflow needs no input.")),
        e.valid ? J("", !0) : ($(), se(f(Be), {
          key: 2,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [...r[5] || (r[5] = [
            he("Fix the JSON above before running.", -1)
          ])]),
          _: 1
        })),
        e.errorMessage ? ($(), se(f(Be), {
          key: 3,
          class: "wf-sim-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(Z(e.errorMessage), 1)
          ]),
          _: 1
        })) : J("", !0)
      ]),
      _: 1
    }));
  }
});
function Lp(e) {
  const t = j(null);
  let n = null;
  function i() {
    const o = t.value?.getBoundingClientRect();
    !o || o.width <= 0 || o.height <= 0 || e({ width: o.width, height: o.height });
  }
  return Ue(async () => {
    await Ve(), i(), !(typeof ResizeObserver > "u" || !t.value) && (n = new ResizeObserver(i), n.observe(t.value));
  }), Qe(() => {
    n?.disconnect(), n = null;
  }), { overlayEl: t };
}
const ud = "Mapped automatically", Ba = "Mapped automatically — view", gP = "Click to open the full mapper.";
function yP(e) {
  return `Mapped ${e} field${e === 1 ? "" : "s"} by name and type.`;
}
const wP = "What should flow here?", cd = "e.g. use the first search result’s link", bP = "Describe what should happen — mapping, branching and failure routes are previewed before anything changes.", _P = "Draft", kP = "Drafting from your description — this can take up to a minute.", EP = "Here’s the mapping I drafted", xP = "Apply", dd = "Open mapper", fd = "Redraft", hd = "Dismiss", pd = "I couldn’t draft that connection — edit your description and try again, or open the mapper to continue by hand.", $P = "The connection stays — it needs a mapping before this Workflow can run.", SP = { class: "wf-intent-hd" }, CP = {
  key: 0,
  class: "wf-intent-needs"
}, NP = {
  key: 1,
  class: "wf-intent-note"
}, IP = {
  key: 2,
  class: "wf-intent-help"
}, AP = { class: "wf-intent-foot" }, TP = { class: "wf-intent-hd" }, MP = {
  key: 0,
  class: "wf-intent-summary"
}, OP = {
  key: 1,
  class: "wf-intent-rows"
}, RP = { class: "wf-intent-src" }, DP = { class: "wf-intent-tgt" }, PP = {
  key: 1,
  class: "wf-intent-raw"
}, LP = {
  key: 2,
  class: "wf-intent-topology"
}, VP = { class: "wf-intent-step" }, zP = { class: "wf-intent-raw" }, BP = {
  key: 3,
  class: "wf-intent-topology"
}, FP = {
  key: 4,
  class: "wf-intent-topology"
}, HP = { class: "wf-intent-step" }, qP = { class: "wf-intent-foot" }, UP = { class: "wf-intent-hd wf-intent-hd--err" }, WP = { class: "wf-intent-help" }, YP = { class: "wf-intent-foot" }, GP = /* @__PURE__ */ we({
  __name: "EdgeIntentPopover",
  props: {
    workflowId: {},
    edge: {},
    availableSteps: {}
  },
  emits: ["accept", "suggest-node", "open-mapper", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Lp((S) => i("measure", S)), r = j("intent"), a = j(""), s = j(null), l = j(""), c = j(null);
    let u = null;
    function d() {
      const S = c.value?.$el;
      S instanceof HTMLInputElement && S.focus();
    }
    Ue(() => Ve(d));
    function h() {
      u?.abort(), u = null, r.value = "intent", a.value = "", s.value = null, l.value = "", Ve(d);
    }
    ke(() => n.edge.id, h), Qe(() => u?.abort());
    const p = W(() => n.edge.unresolved.map((S) => S.title).filter(Boolean)), v = W(() => {
      const S = s.value?.kind === "mapping" ? s.value.transform : "", I = Ih(S);
      return I && I.length ? I : null;
    }), y = W(() => s.value?.kind === "condition" ? "Add a Condition?" : s.value?.kind === "failure_route" ? "Use the Failed route?" : s.value?.kind === "insert_node" ? "Suggested step" : EP), g = W(() => s.value?.kind === "condition" ? "tabler:arrows-split-2" : s.value?.kind === "failure_route" ? "tabler:route-x-2" : s.value?.kind === "insert_node" ? "tabler:box-padding" : "tabler:sparkles"), _ = W(() => s.value?.kind === "condition" ? "Add Condition" : s.value?.kind === "failure_route" ? "Use Failed route" : s.value?.kind === "insert_node" ? "Show in palette" : xP);
    async function k() {
      const S = a.value.trim();
      if (!S || r.value === "drafting") return;
      u?.abort();
      const I = new AbortController(), B = n.edge.id;
      u = I, r.value = "drafting", l.value = "";
      const A = await VD(
        n.workflowId,
        { id: n.edge.id, source_id: n.edge.sourceId, target_id: n.edge.targetId },
        n.edge.sourceSchema,
        n.edge.targetSchema,
        S,
        n.edge.sourceFailureAvailable,
        n.availableSteps,
        {},
        I.signal
      );
      I.signal.aborted || u !== I || n.edge.id !== B || (u = null, BD(A) ? (s.value = A, r.value = "preview") : (l.value = A.error || pd, r.value = "error"));
    }
    function w() {
      const S = s.value;
      S && (S.kind === "insert_node" ? i("suggest-node", S.block_id) : (S.kind !== "failure_route" || S.available) && i("accept", S));
    }
    function b() {
      r.value = "intent", Ve(d);
    }
    return (S, I) => ($(), O("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-intent",
      role: "region",
      "aria-label": "Describe this connection",
      onKeydown: I[6] || (I[6] = tt(Fe((B) => i("dismiss"), ["stop", "prevent"]), ["esc"])),
      onPointerdown: I[7] || (I[7] = Fe(() => {
      }, ["stop"]))
    }, [
      z(f(pe), {
        class: "wf-intent-x",
        text: "",
        rounded: "",
        severity: "secondary",
        "aria-label": "Dismiss",
        title: f(hd),
        onClick: I[0] || (I[0] = (B) => i("dismiss"))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["title"]),
      r.value === "intent" || r.value === "drafting" ? ($(), O(de, { key: 0 }, [
        E("div", SP, [
          z(f(ae), {
            icon: "tabler:wand",
            "aria-hidden": "true"
          }),
          E("span", null, Z(f(wP)), 1)
        ]),
        p.value.length ? ($(), O("p", CP, [
          I[8] || (I[8] = he("Needs ", -1)),
          E("strong", null, Z(p.value.join(", ")), 1),
          I[9] || (I[9] = he(".", -1))
        ])) : J("", !0),
        z(f(rt), {
          ref_key: "inputEl",
          ref: c,
          modelValue: a.value,
          "onUpdate:modelValue": I[1] || (I[1] = (B) => a.value = B),
          class: "wf-intent-input",
          placeholder: f(cd),
          disabled: r.value === "drafting",
          "aria-label": "What should flow across this connection",
          onKeydown: tt(Fe(k, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "disabled", "onKeydown"]),
        r.value === "drafting" ? ($(), O("p", NP, [
          z(f(yt), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Drafting connection"
          }),
          he(" " + Z(f(kP)), 1)
        ])) : ($(), O("p", IP, Z(f(bP)), 1)),
        E("div", AP, [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: I[2] || (I[2] = (B) => i("dismiss"))
          }, {
            default: ie(() => [
              he(Z(f(hd)), 1)
            ]),
            _: 1
          }),
          z(f(pe), {
            class: "wf-intent-submit",
            disabled: !a.value.trim() || r.value === "drafting",
            loading: r.value === "drafting",
            onClick: k
          }, {
            default: ie(() => [
              r.value !== "drafting" ? ($(), se(f(ae), {
                key: 0,
                icon: "tabler:sparkles",
                "aria-hidden": "true"
              })) : J("", !0),
              E("span", null, Z(f(_P)), 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ], 64)) : r.value === "preview" ? ($(), O(de, { key: 1 }, [
        E("div", TP, [
          z(f(ae), {
            icon: g.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          E("span", null, Z(y.value), 1)
        ]),
        s.value?.summary ? ($(), O("p", MP, Z(s.value.summary), 1)) : J("", !0),
        s.value?.kind === "mapping" ? ($(), O("div", OP, [
          v.value && v.value.length ? ($(!0), O(de, { key: 0 }, Re(v.value, (B) => ($(), O("div", {
            key: B.key,
            class: "wf-intent-row"
          }, [
            E("code", RP, Z(B.rhs), 1),
            z(f(ae), {
              icon: "tabler:arrow-right",
              "aria-hidden": "true"
            }),
            E("code", DP, Z(B.key), 1)
          ]))), 128)) : ($(), O("code", PP, Z(s.value.transform), 1))
        ])) : s.value?.kind === "condition" ? ($(), O("div", LP, [
          E("span", VP, [
            z(f(ae), {
              icon: "tabler:arrows-split-2",
              "aria-hidden": "true"
            }),
            I[10] || (I[10] = he("Condition", -1))
          ]),
          E("code", zP, Z(s.value.predicate), 1),
          I[11] || (I[11] = E("p", { class: "wf-intent-help" }, "The current connection becomes the True path. The False path stays visible for you to connect.", -1))
        ])) : s.value?.kind === "failure_route" ? ($(), O("div", BP, [
          E("span", {
            class: Ie(["wf-intent-step", !s.value.available && "is-unavailable"])
          }, [
            z(f(ae), {
              icon: "tabler:route-x-2",
              "aria-hidden": "true"
            }),
            I[12] || (I[12] = he("Failed", -1))
          ], 2),
          s.value.available ? J("", !0) : ($(), se(f(Be), {
            key: 0,
            class: "wf-intent-err",
            severity: "warn",
            closable: !1
          }, {
            default: ie(() => [...I[13] || (I[13] = [
              he("This step has no Failed output to connect.", -1)
            ])]),
            _: 1
          }))
        ])) : s.value?.kind === "insert_node" ? ($(), O("div", FP, [
          E("span", HP, [
            z(f(ae), {
              icon: "tabler:box-padding",
              "aria-hidden": "true"
            }),
            he(Z(s.value.block_title), 1)
          ]),
          I[14] || (I[14] = E("p", { class: "wf-intent-help" }, "This is an existing Workflow step. Choose it from the palette before the graph changes.", -1))
        ])) : J("", !0),
        E("div", qP, [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: b
          }, {
            default: ie(() => [
              he(Z(f(fd)), 1)
            ]),
            _: 1
          }),
          s.value?.kind === "mapping" ? ($(), se(f(pe), {
            key: 0,
            severity: "secondary",
            outlined: "",
            onClick: I[3] || (I[3] = (B) => i("open-mapper"))
          }, {
            default: ie(() => [
              he(Z(f(dd)), 1)
            ]),
            _: 1
          })) : J("", !0),
          z(f(pe), {
            class: "wf-intent-submit",
            disabled: s.value?.kind === "failure_route" && !s.value.available,
            onClick: w
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:check",
                "aria-hidden": "true"
              }),
              E("span", null, Z(_.value), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64)) : ($(), O(de, { key: 2 }, [
        E("div", UP, [
          z(f(ae), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          I[15] || (I[15] = E("span", null, "Couldn’t draft that", -1))
        ]),
        z(f(Be), {
          class: "wf-intent-err",
          severity: "error",
          closable: !1
        }, {
          default: ie(() => [
            he(Z(l.value || f(pd)), 1)
          ]),
          _: 1
        }),
        z(f(rt), {
          ref_key: "inputEl",
          ref: c,
          modelValue: a.value,
          "onUpdate:modelValue": I[4] || (I[4] = (B) => a.value = B),
          class: "wf-intent-input",
          placeholder: f(cd),
          "aria-label": "What should flow across this connection",
          onKeydown: tt(Fe(k, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "onKeydown"]),
        E("p", WP, Z(f($P)), 1),
        E("div", YP, [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            onClick: I[5] || (I[5] = (B) => i("open-mapper"))
          }, {
            default: ie(() => [
              he(Z(f(dd)), 1)
            ]),
            _: 1
          }),
          z(f(pe), {
            class: "wf-intent-submit",
            disabled: !a.value.trim(),
            onClick: k
          }, {
            default: ie(() => [
              z(f(ae), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              E("span", null, Z(f(fd)), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 64))
    ], 544));
  }
}), jP = { class: "wf-automap-hd" }, XP = { class: "wf-automap-title" }, KP = { class: "wf-automap-count" }, ZP = { class: "wf-automap-pairs" }, JP = ["title"], QP = { class: "wf-automap-src" }, e3 = { class: "wf-automap-tgt" }, t3 = { class: "wf-automap-hint" }, n3 = { class: "wf-automap-tracelbl" }, o3 = {
  key: 0,
  class: "wf-automap-why"
}, i3 = 2600, r3 = 1200, a3 = /* @__PURE__ */ we({
  __name: "AutoMapReveal",
  props: {
    entry: {}
  },
  emits: ["open", "dismiss", "measure"],
  setup(e, { emit: t }) {
    const n = e, i = t, { overlayEl: o } = Lp((p) => i("measure", p)), r = j("reveal"), a = j(!1);
    let s = null;
    const l = W(() => n.entry.result.fields), c = W(() => yP(l.value.length));
    function u(p) {
      s && clearTimeout(s), s = setTimeout(() => {
        r.value = "trace";
      }, p);
    }
    function d() {
      s && (clearTimeout(s), s = null);
    }
    function h() {
      r.value === "reveal" && u(r3);
    }
    return Ue(() => u(i3)), Qe(() => {
      s && clearTimeout(s);
    }), (p, v) => ($(), O("div", {
      ref_key: "overlayEl",
      ref: o,
      class: "wf-automap",
      onPointerdown: v[7] || (v[7] = Fe(() => {
      }, ["stop"]))
    }, [
      r.value === "reveal" ? ($(), se(f(pe), {
        key: 0,
        class: "wf-automap-card",
        severity: "secondary",
        outlined: "",
        "aria-label": `${f(ud)}. ${c.value}. Open mapping`,
        onMouseenter: d,
        onMouseleave: h,
        onClick: v[0] || (v[0] = (y) => i("open", e.entry.id))
      }, {
        default: ie(() => [
          E("span", jP, [
            z(f(ae), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            E("span", XP, Z(f(ud)), 1),
            E("span", KP, Z(c.value), 1)
          ]),
          E("span", ZP, [
            ($(!0), O(de, null, Re(l.value, (y) => ($(), O("span", {
              key: y.key,
              class: "wf-automap-pair",
              title: y.why
            }, [
              E("code", QP, Z(y.sourceName), 1),
              z(f(ae), {
                icon: "tabler:arrow-right",
                "aria-hidden": "true"
              }),
              E("code", e3, Z(y.title), 1)
            ], 8, JP))), 128))
          ]),
          E("span", t3, Z(f(gP)), 1)
        ]),
        _: 1
      }, 8, ["aria-label"])) : ($(), O("div", {
        key: 1,
        class: Ie(["wf-automap-trace", { "is-open": a.value }]),
        onMouseenter: v[3] || (v[3] = (y) => a.value = !0),
        onMouseleave: v[4] || (v[4] = (y) => a.value = !1),
        onFocusin: v[5] || (v[5] = (y) => a.value = !0),
        onFocusout: v[6] || (v[6] = (y) => a.value = !1)
      }, [
        z(f(pe), {
          class: "wf-automap-tracebtn",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": f(Ba),
          title: f(Ba),
          onClick: v[1] || (v[1] = (y) => i("open", e.entry.id))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:wand",
              "aria-hidden": "true"
            }),
            E("span", n3, Z(f(Ba)), 1)
          ]),
          _: 1
        }, 8, ["aria-label", "title"]),
        z(f(pe), {
          class: "wf-automap-tracex",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Dismiss automatic mapping explanation",
          onClick: v[2] || (v[2] = (y) => i("dismiss", e.entry.id))
        }, {
          default: ie(() => [
            z(f(ae), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        a.value ? ($(), O("div", o3, [
          ($(!0), O(de, null, Re(l.value, (y) => ($(), O("p", {
            key: y.key,
            class: "wf-automap-whyline"
          }, Z(y.why), 1))), 128))
        ])) : J("", !0)
      ], 34))
    ], 544));
  }
}), s3 = { class: "wf-top" }, l3 = { class: "wf-top-count" }, u3 = { class: "wf-toolbar-menu-wrap" }, c3 = ["disabled"], d3 = ["aria-pressed"], f3 = { class: "wf-toolbar-menu-wrap" }, h3 = ["disabled"], p3 = /* @__PURE__ */ we({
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
    const n = e, i = W(() => np(n.publishedVersion)), o = W(() => i.value ? "Choose when this Workflow runs" : hs), r = W(() => i.value ? "Add trigger" : `Add trigger unavailable. ${hs}.`), a = t;
    function s(k) {
      return k.currentTarget instanceof HTMLElement ? k.currentTarget : null;
    }
    function l() {
      const k = j(!1), w = j(null), b = j(null);
      async function S() {
        k.value = !k.value, k.value && (await Ve(), b.value?.querySelector("button:not(:disabled)")?.focus());
      }
      function I(T = !1) {
        k.value && (k.value = !1, T && Ve(() => w.value?.focus()));
      }
      async function B(T) {
        k.value = !1, await Ve(), w.value?.focus(), T();
      }
      function A(T) {
        if (T.key === "Escape") {
          T.preventDefault(), I(!0);
          return;
        }
        if (T.key !== "ArrowDown" && T.key !== "ArrowUp" && T.key !== "Home" && T.key !== "End") return;
        const D = Array.from(b.value?.querySelectorAll("button:not(:disabled)") || []);
        if (!D.length) return;
        T.preventDefault();
        const L = D.indexOf(document.activeElement), C = T.key === "Home" ? 0 : T.key === "End" ? D.length - 1 : T.key === "ArrowDown" ? (L + 1 + D.length) % D.length : (L - 1 + D.length) % D.length;
        D[C].focus();
      }
      return { open: k, button: w, menu: b, toggle: S, close: I, choose: B, onKeydown: A };
    }
    const c = l(), u = l();
    async function d() {
      u.close(), await c.toggle();
    }
    async function h() {
      c.close(), await u.toggle();
    }
    function p(k) {
      if (k instanceof HTMLElement) return k;
      const w = k?.$el;
      return w instanceof HTMLElement ? w : null;
    }
    function v(k) {
      c.button.value = p(k);
    }
    function y(k) {
      c.menu.value = p(k);
    }
    function g(k) {
      u.button.value = p(k);
    }
    function _(k) {
      u.menu.value = p(k);
    }
    return (k, w) => ($(), O("header", s3, [
      z(f(pe), {
        text: "",
        rounded: "",
        title: "Back to Workflows",
        "aria-label": "Back to Workflows",
        onClick: w[0] || (w[0] = (b) => a("back"))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }),
      E("span", l3, Z(e.countLabel), 1),
      w[31] || (w[31] = E("div", { class: "wf-top-spacer" }, null, -1)),
      z(f(zg), { class: "wf-edit-actions" }, {
        default: ie(() => [
          z(f(pe), {
            severity: "secondary",
            outlined: "",
            disabled: !e.canUndo || e.viewingRun,
            title: "Undo (⌘Z)",
            "aria-label": "Undo",
            onClick: w[1] || (w[1] = (b) => a("undo"))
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
            onClick: w[2] || (w[2] = (b) => a("redo"))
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
            onClick: w[3] || (w[3] = (b) => a("edit-connections", s(b)))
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
      w[32] || (w[32] = E("span", { class: "wf-vsep" }, null, -1)),
      E("div", u3, [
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
            w[20] || (w[20] = E("span", null, "View", -1))
          ]),
          _: 1
        }, 8, ["outlined", "aria-expanded"]),
        f(c).open.value ? ($(), O("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: w[4] || (w[4] = (b) => f(c).close())
        })) : J("", !0),
        f(c).open.value ? ($(), O("div", {
          key: 1,
          ref: y,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "View controls",
          onKeydown: w[9] || (w[9] = //@ts-ignore
          (...b) => f(c).onKeydown && f(c).onKeydown(...b))
        }, [
          E("button", {
            role: "menuitem",
            onClick: w[5] || (w[5] = (b) => f(c).choose(() => a("fit")))
          }, [
            z(f(ae), {
              icon: "tabler:maximize",
              "aria-hidden": "true"
            }),
            w[21] || (w[21] = he("Fit view", -1))
          ]),
          E("button", {
            role: "menuitem",
            disabled: e.viewingRun,
            onClick: w[6] || (w[6] = (b) => f(c).choose(() => a("auto-layout")))
          }, [
            z(f(ae), {
              icon: "tabler:layout-distribute-vertical",
              "aria-hidden": "true"
            }),
            w[22] || (w[22] = he("Auto layout", -1))
          ], 8, c3),
          E("button", {
            role: "menuitem",
            onClick: w[7] || (w[7] = (b) => f(c).choose(() => a("toggle-direction")))
          }, [
            z(f(ae), {
              icon: e.layoutDir === "TB" ? "tabler:arrow-right" : "tabler:arrow-down",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            he("Lay out " + Z(e.layoutDir === "TB" ? "left to right" : "top to bottom"), 1)
          ]),
          w[23] || (w[23] = E("span", {
            class: "wf-toolbar-menu-sep",
            role: "separator"
          }, null, -1)),
          E("button", {
            role: "menuitem",
            "data-testid": "palette-toggle",
            "aria-pressed": e.paletteOpen,
            onClick: w[8] || (w[8] = (b) => f(c).choose(() => a("toggle-palette")))
          }, [
            z(f(ae), {
              icon: e.paletteOpen ? "tabler:layout-sidebar-left-collapse" : "tabler:layout-sidebar-left-expand",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            he(Z(e.paletteOpen ? "Hide steps" : "Show steps"), 1)
          ], 8, d3)
        ], 544)) : J("", !0)
      ]),
      z(f(pe), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !(e.runsOpen || e.viewingRun),
        title: "Past runs",
        "aria-label": "Past runs",
        onClick: w[10] || (w[10] = (b) => a("toggle-runs", s(b)))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:history",
            "aria-hidden": "true"
          }),
          w[24] || (w[24] = E("span", null, "Past runs", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      z(f(pe), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: !e.historyOpen,
        title: "Version history",
        "aria-label": "Versions",
        onClick: w[11] || (w[11] = (b) => a("toggle-history", s(b)))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:versions",
            "aria-hidden": "true"
          }),
          w[25] || (w[25] = E("span", null, "Versions", -1))
        ]),
        _: 1
      }, 8, ["outlined"]),
      w[33] || (w[33] = E("span", { class: "wf-vsep" }, null, -1)),
      z(f(pe), {
        class: "wf-toolbar-compactable",
        severity: "secondary",
        outlined: "",
        disabled: !i.value,
        title: o.value,
        "aria-label": r.value,
        onClick: w[12] || (w[12] = (b) => a("add-trigger", s(b)))
      }, {
        default: ie(() => [
          z(f(ae), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          }),
          w[26] || (w[26] = E("span", null, "Add trigger", -1))
        ]),
        _: 1
      }, 8, ["disabled", "title", "aria-label"]),
      w[34] || (w[34] = E("div", { class: "wf-top-spacer" }, null, -1)),
      e.viewingRun && e.runActive ? J("", !0) : ($(), se(f(pe), {
        key: 0,
        severity: e.runActive ? "secondary" : void 0,
        disabled: e.simBusy,
        loading: e.simBusy,
        title: e.runActive ? "Close the run view. The run itself keeps going." : "Run with an input",
        onClick: w[13] || (w[13] = (b) => a("run", s(b)))
      }, {
        default: ie(() => [
          e.simBusy ? J("", !0) : ($(), se(f(ae), {
            key: 0,
            icon: e.runActive ? "tabler:x" : "tabler:player-play",
            "aria-hidden": "true"
          }, null, 8, ["icon"])),
          E("span", null, Z(e.runActive ? "Close run" : "Run"), 1)
        ]),
        _: 1
      }, 8, ["severity", "disabled", "loading", "title"])),
      z(f(pe), {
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
      E("div", f3, [
        z(f(pe), {
          ref: g,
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
        f(u).open.value ? ($(), O("div", {
          key: 0,
          class: "wf-toolbar-menu-backdrop",
          onClick: w[15] || (w[15] = (b) => f(u).close())
        })) : J("", !0),
        f(u).open.value ? ($(), O("div", {
          key: 1,
          ref: _,
          class: "wf-toolbar-menu",
          role: "menu",
          "aria-label": "More workflow actions",
          onKeydown: w[18] || (w[18] = //@ts-ignore
          (...b) => f(u).onKeydown && f(u).onKeydown(...b))
        }, [
          E("button", {
            role: "menuitem",
            onClick: w[16] || (w[16] = (b) => f(u).choose(() => a("share", f(u).button.value)))
          }, [
            z(f(ae), {
              icon: "tabler:share",
              "aria-hidden": "true"
            }),
            w[28] || (w[28] = he("Share", -1))
          ]),
          E("button", {
            role: "menuitem",
            disabled: !e.publishedVersion || e.exportBusy,
            onClick: w[17] || (w[17] = (b) => f(u).choose(() => a("export")))
          }, [
            z(f(ae), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            w[29] || (w[29] = he("Export", -1))
          ], 8, h3)
        ], 544)) : J("", !0)
      ]),
      z(f(pe), {
        severity: "secondary",
        outlined: "",
        disabled: e.publishBusy,
        loading: e.publishBusy,
        title: "Publish this workflow",
        onClick: w[19] || (w[19] = (b) => a("publish"))
      }, {
        default: ie(() => [
          e.publishBusy ? J("", !0) : ($(), se(f(ae), {
            key: 0,
            icon: "tabler:rocket",
            "aria-hidden": "true"
          })),
          w[30] || (w[30] = E("span", null, "Publish", -1))
        ]),
        _: 1
      }, 8, ["disabled", "loading"])
    ]));
  }
}), v3 = { class: "kx-modal-head-icon" }, m3 = { class: "kx-modal-body" }, g3 = {
  class: "wf-connections-form",
  "aria-describedby": "wf-connection-help"
}, y3 = { class: "wf-connections-field" }, w3 = {
  key: 0,
  id: "wf-connection-source-error",
  role: "alert"
}, b3 = { class: "wf-connections-field" }, _3 = {
  key: 0,
  id: "wf-connection-target-error",
  role: "alert"
}, k3 = {
  class: "wf-connections-existing",
  "aria-labelledby": "wf-connections-existing-title"
}, E3 = { key: 1 }, x3 = /* @__PURE__ */ we({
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
    }, r = j(null), a = j(null), s = j(!1), l = W(() => n.sources.find((y) => y.key === r.value)), c = W(() => n.targets.filter((y) => y.nodeId !== l.value?.nodeId)), u = W(() => s.value && !l.value), d = W(() => s.value && !a.value);
    ke(r, () => {
      c.value.some((y) => y.nodeId === a.value) || (a.value = null);
    });
    function h(y) {
      y || i("close");
    }
    function p(y) {
      y.composedPath().find((_) => _ instanceof HTMLElement && _.getAttribute("role") === "combobox")?.getAttribute("aria-expanded") !== "true" && i("close");
    }
    function v() {
      s.value = !0;
      const y = l.value;
      !y || !a.value || (i("create", {
        source: y.nodeId,
        sourceHandle: y.handle,
        target: a.value,
        targetHandle: n.targetHandle
      }), i("close"));
    }
    return (y, g) => ($(), se(f(Jt), {
      visible: !0,
      modal: "",
      "dismissable-mask": "",
      class: "kx-modal wf-connections-modal",
      pt: o,
      "aria-label": "Edit connections",
      "aria-labelledby": null,
      "onUpdate:visible": h,
      onKeydownCapture: tt(p, ["esc"])
    }, {
      header: ie(() => [
        E("span", v3, [
          z(f(ae), {
            icon: "tabler:arrows-join-2",
            "aria-hidden": "true"
          })
        ]),
        g[3] || (g[3] = E("div", { class: "kx-modal-head-text" }, [
          E("div", { class: "kx-modal-head-title" }, "Edit connections"),
          E("div", {
            id: "wf-connection-help",
            class: "kx-modal-head-sub"
          }, " Create a connection without dragging on the canvas, or remove an existing connection below. ")
        ], -1))
      ]),
      footer: ie(() => [
        z(f(pe), {
          severity: "secondary",
          text: "",
          onClick: g[2] || (g[2] = (_) => i("close"))
        }, {
          default: ie(() => [...g[8] || (g[8] = [
            he("Close", -1)
          ])]),
          _: 1
        }),
        z(f(pe), {
          disabled: e.disabled,
          onClick: v
        }, {
          default: ie(() => [...g[9] || (g[9] = [
            he("Create connection", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: ie(() => [
        E("div", m3, [
          E("div", g3, [
            E("div", y3, [
              g[4] || (g[4] = E("label", { for: "wf-connection-source" }, [
                he("From "),
                E("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              z(f(St), {
                modelValue: r.value,
                "onUpdate:modelValue": g[0] || (g[0] = (_) => r.value = _),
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
              u.value ? ($(), O("small", w3, "Choose a source step and output.")) : J("", !0)
            ]),
            E("div", b3, [
              g[5] || (g[5] = E("label", { for: "wf-connection-target" }, [
                he("To "),
                E("span", { "aria-hidden": "true" }, "*")
              ], -1)),
              z(f(St), {
                modelValue: a.value,
                "onUpdate:modelValue": g[1] || (g[1] = (_) => a.value = _),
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
              d.value ? ($(), O("small", _3, "Choose a destination step.")) : J("", !0)
            ])
          ]),
          E("section", k3, [
            g[7] || (g[7] = E("h3", { id: "wf-connections-existing-title" }, "Existing connections", -1)),
            e.edges.length ? ($(), O("ul", E3, [
              ($(!0), O(de, null, Re(e.edges, (_) => ($(), O("li", {
                key: _.id
              }, [
                E("span", null, Z(_.label), 1),
                z(f(pe), {
                  text: "",
                  rounded: "",
                  severity: "danger",
                  disabled: e.disabled,
                  "aria-label": `Delete ${_.label}`,
                  title: "Delete connection",
                  onClick: (k) => i("remove", _.id)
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
            ])) : ($(), se(f(Be), {
              key: 0,
              severity: "info",
              closable: !1
            }, {
              default: ie(() => [...g[6] || (g[6] = [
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
}), $3 = { class: "wf-drop-search" }, S3 = {
  class: "wf-drop-list",
  role: "listbox"
}, C3 = ["aria-selected", "onMouseenter", "onClick"], N3 = { class: "wf-drop-title" }, I3 = { class: "wf-drop-cat" }, A3 = {
  key: 0,
  class: "wf-drop-empty"
}, T3 = /* @__PURE__ */ we({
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
    return Ue(() => {
      Ve(() => a.value?.focus());
    }), (d, h) => ($(), O(de, null, [
      E("div", {
        class: "wf-ctx-backdrop",
        onClick: h[0] || (h[0] = (p) => i("close")),
        onContextmenu: h[1] || (h[1] = Fe((p) => i("close"), ["prevent"]))
      }, null, 32),
      E("div", {
        class: "wf-drop-picker",
        role: "dialog",
        "aria-label": "Add a connected step",
        style: qe({ left: e.x + "px", top: e.y + "px" })
      }, [
        E("div", $3, [
          z(f(ae), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          kd(E("input", {
            ref_key: "inputEl",
            ref: a,
            "onUpdate:modelValue": h[2] || (h[2] = (p) => o.value = p),
            placeholder: "Add a step…",
            onKeydown: u
          }, null, 544), [
            [jm, o.value]
          ])
        ]),
        E("ul", S3, [
          ($(!0), O(de, null, Re(s.value, (p, v) => ($(), O("li", {
            key: p.paletteId
          }, [
            E("button", {
              class: Ie(["wf-drop-item", { on: v === r.value }]),
              role: "option",
              "aria-selected": v === r.value,
              onMouseenter: (y) => r.value = v,
              onClick: (y) => i("pick", p)
            }, [
              z(f(ae), {
                icon: p.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              E("span", N3, Z(p.title), 1),
              E("span", I3, Z(p.category), 1)
            ], 42, C3)
          ]))), 128)),
          s.value.length ? J("", !0) : ($(), O("li", A3, "No steps match."))
        ])
      ], 4)
    ], 64));
  }
}), M3 = { class: "wf-run-notice-text" }, O3 = {
  key: 0,
  class: "wf-err-code"
}, R3 = { class: "wf-body" }, D3 = {
  key: 0,
  class: "wf-empty-canvas"
}, P3 = {
  key: 1,
  class: "wf-run-fail-strip",
  role: "status"
}, L3 = { class: "wf-run-fail-strip-txt" }, V3 = { key: 0 }, z3 = {
  key: 4,
  class: "wf-canvas-loading"
}, B3 = /* @__PURE__ */ we({
  __name: "WorkflowCanvasView",
  props: {
    workflowId: {},
    model: {}
  },
  emits: ["back", "open-workflow"],
  setup(e, { emit: t }) {
    const n = e, i = n.workflowId, o = Ed(n.model), r = Ne(o, "rootEl"), a = Ne(o, "canvasEl"), s = Ne(o, "shareHost"), l = t;
    return (c, u) => ($(), O("div", {
      ref_key: "rootEl",
      ref: r,
      class: Ie(["wf-canvas-root", { "wf--run": f(o).runState.active || !!f(o).viewingRun }]),
      tabindex: "0",
      onKeydown: u[21] || (u[21] = //@ts-ignore
      (...d) => f(o).onKeyDown && f(o).onKeyDown(...d))
    }, [
      z(f(Bd), { group: "node-delete" }),
      z(p3, {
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
      f(o).publishedRunOpen ? ($(), se(NO, {
        key: 0,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closePublishedRun
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : J("", !0),
      f(o).connectionsOpen ? ($(), se(x3, {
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
      f(o).runsOpen ? ($(), se(WM, {
        key: 2,
        rows: f(o).runRows,
        loading: f(o).runsLoading,
        error: f(o).runsError,
        onSelect: f(o).viewRun,
        onClose: f(o).closeRuns
      }, null, 8, ["rows", "loading", "error", "onSelect", "onClose"])) : J("", !0),
      f(o).simOpen ? ($(), se(mP, {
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
      f(o).historyOpen ? ($(), se(EO, {
        key: 4,
        "workflow-id": f(i),
        "definition-edit-seq": f(o).definitionEditSeq,
        onClose: f(o).closeHistory,
        onRestore: u[4] || (u[4] = (d) => l("open-workflow", d))
      }, null, 8, ["workflow-id", "definition-edit-seq", "onClose"])) : J("", !0),
      f(o).addTriggerOpen ? ($(), se(MO, {
        key: 5,
        "workflow-id": f(i),
        "published-version": f(o).publishedVersion,
        onClose: f(o).closeAddTrigger
      }, null, 8, ["workflow-id", "published-version", "onClose"])) : J("", !0),
      f(o).shareOpen ? ($(), O("div", {
        key: 6,
        ref_key: "shareHost",
        ref: s
      }, null, 512)) : J("", !0),
      f(o).dropPicker ? ($(), se(T3, {
        key: 7,
        items: f(o).catalog,
        x: f(o).dropPicker.x,
        y: f(o).dropPicker.y,
        onPick: f(o).dropPickerPick,
        onClose: f(o).closeDropPicker
      }, null, 8, ["items", "x", "y", "onPick", "onClose"])) : J("", !0),
      f(o).paneMenu ? ($(), O(de, { key: 8 }, [
        E("div", {
          class: "wf-ctx-backdrop",
          onClick: u[5] || (u[5] = //@ts-ignore
          (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d)),
          onContextmenu: u[6] || (u[6] = Fe(
            //@ts-ignore
            (...d) => f(o).closePaneMenu && f(o).closePaneMenu(...d),
            ["prevent"]
          ))
        }, null, 32),
        E("div", {
          class: "wf-ctx",
          role: "menu",
          style: qe({ left: f(o).paneMenu.x + "px", top: f(o).paneMenu.y + "px" })
        }, [
          E("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[7] || (u[7] = //@ts-ignore
            (...d) => f(o).menuAddStep && f(o).menuAddStep(...d))
          }, [
            z(f(ae), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            u[22] || (u[22] = he(" Add step…", -1))
          ]),
          E("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[8] || (u[8] = //@ts-ignore
            (...d) => f(o).menuAddNote && f(o).menuAddNote(...d))
          }, [
            z(f(ae), {
              icon: "tabler:note",
              "aria-hidden": "true"
            }),
            u[23] || (u[23] = he(" Add note", -1))
          ]),
          E("button", {
            class: "wf-ctx-item",
            role: "menuitem",
            onClick: u[9] || (u[9] = //@ts-ignore
            (...d) => f(o).menuAddFrame && f(o).menuAddFrame(...d))
          }, [
            z(f(ae), {
              icon: "tabler:frame",
              "aria-hidden": "true"
            }),
            u[24] || (u[24] = he(" Add frame", -1))
          ])
        ], 4)
      ], 64)) : J("", !0),
      z(f(Rg), { position: "top-center" }),
      f(o).viewingRun ? ($(), se(f(Be), {
        key: 9,
        class: "wf-banner wf-banner--run",
        pt: { content: { class: "wf-run-notice-content" }, text: { class: "wf-run-notice-body" } },
        severity: "info",
        closable: !1
      }, {
        default: ie(() => [
          z(f(gt), {
            class: "wf-run-version-tag",
            severity: f(Qn)(f(o).viewingRun.flow_ref?.version ?? 0).kind === "published" ? "secondary" : "warn",
            value: f(Qn)(f(o).viewingRun.flow_ref?.version ?? 0).label,
            title: f(Qn)(f(o).viewingRun.flow_ref?.version ?? 0).title
          }, null, 8, ["severity", "value", "title"]),
          E("span", M3, "Viewing run " + Z(f(Ts)(f(o).viewingRun.run_id)) + " · " + Z(f(ro)(f(ao)(f(o).viewingRun))) + " · started " + Z(f(Qt)(f(o).viewingRun.started_at)) + " — read-only.", 1),
          z(f(pe), {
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
      })) : J("", !0),
      f(o).error ? ($(), se(f(Be), {
        key: 10,
        class: "wf-banner wf-banner--error",
        severity: "error",
        onClose: u[10] || (u[10] = (d) => f(o).error = "")
      }, {
        default: ie(() => [
          E("span", null, Z(f(o).errorView.message), 1),
          f(o).errorView.code ? ($(), O("span", O3, Z(f(o).errorView.code), 1)) : J("", !0)
        ]),
        _: 1
      })) : J("", !0),
      E("div", R3, [
        f(o).paletteOpen && !f(o).viewingRun ? ($(), se(eM, {
          key: 0,
          items: f(o).catalog,
          loading: f(o).catalogLoading,
          errors: f(o).catalogErrors,
          onPlace: f(o).placeItem,
          onPlaceNote: u[11] || (u[11] = () => f(o).placeNote()),
          onPlaceFrame: u[12] || (u[12] = () => f(o).placeFrame())
        }, null, 8, ["items", "loading", "errors", "onPlace"])) : J("", !0),
        E("main", {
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
          z(f(Qf), {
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
              z(f(rp), {
                "pattern-color": "var(--wf-dot)",
                gap: 20,
                size: 1.2
              }),
              z(f(r2), {
                position: "bottom-left",
                "show-interactive": !1
              }),
              z(f(FT), {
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
          f(o).isEmpty ? ($(), O("div", D3, [...u[26] || (u[26] = [
            Xm('<div class="wf-empty-flow" aria-hidden="true"><span class="wf-gnode wf-gnode--start"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span><span class="wf-gwire"></span><span class="wf-gnode wf-gnode--block"></span></div><p class="wf-empty-title">Add your first step</p><p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>', 3)
          ])])) : J("", !0),
          f(o).viewingRun && f(o).failedNode ? ($(), O("div", P3, [
            z(f(ae), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            E("span", L3, [
              E("strong", null, Z(f(o).failedNodeTitle), 1),
              u[27] || (u[27] = he(" failed", -1)),
              f(o).failedReason ? ($(), O("span", V3, ": " + Z(f(o).failedReason), 1)) : J("", !0),
              u[28] || (u[28] = he(".", -1))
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
                u[29] || (u[29] = E("span", null, "View details", -1))
              ]),
              _: 1
            }, 8, ["onClick"])
          ])) : J("", !0),
          f(o).connectStatus && f(o).connectStatus !== "neutral" && f(o).connectHintPosition ? ($(), O("div", {
            key: 2,
            class: Ie(["wf-connect-hint", `is-${f(o).connectStatus}`]),
            style: qe({ left: f(o).connectHintPosition.left + "px", top: f(o).connectHintPosition.top + "px" })
          }, [
            z(f(ae), {
              icon: f(o).connectStatus === "ok" ? "tabler:plug-connected" : f(o).connectStatus === "warn" ? "tabler:wand" : "tabler:plug-connected-x",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            E("span", null, Z(f(o).connectStatus === "ok" ? "Compatible" : f(o).connectStatus === "warn" ? f(o).connectMessage || "Needs a mapping" : f(o).connectMessage || "Incompatible"), 1)
          ], 6)) : J("", !0),
          ($(!0), O(de, null, Re(f(o).autoMapAnchored, (d) => ($(), se(a3, {
            key: d.id,
            entry: d.entry,
            style: qe({ left: d.left + "px", top: d.top + "px", visibility: d.placed ? "visible" : "hidden", "--wf-overlay-max-height": d.maxHeight + "px" }),
            onMeasure: (h) => f(o).measureAuto(d.id, h),
            onOpen: f(o).openAutoMapped,
            onDismiss: f(o).dismissAutoMapped
          }, null, 8, ["entry", "style", "onMeasure", "onOpen", "onDismiss"]))), 128)),
          f(o).pendingEdge && f(o).pendingAnchor ? ($(), se(GP, {
            key: f(o).pendingEdge.id,
            "workflow-id": f(i),
            edge: f(o).pendingEdge,
            "available-steps": f(o).availableSteps,
            style: qe({ left: f(o).pendingAnchor.left + "px", top: f(o).pendingAnchor.top + "px", visibility: f(o).pendingOverlaySize ? "visible" : "hidden", "--wf-overlay-max-height": f(o).pendingAnchor.maxHeight + "px" }),
            onMeasure: f(o).measurePending,
            onAccept: f(o).acceptPending,
            onSuggestNode: f(o).showSuggestedNode,
            onOpenMapper: f(o).openPendingMapper,
            onDismiss: f(o).dismissPending
          }, null, 8, ["workflow-id", "edge", "available-steps", "style", "onMeasure", "onAccept", "onSuggestNode", "onOpenMapper", "onDismiss"])) : J("", !0),
          f(o).loading ? ($(), O("div", z3, [
            z(f(yt), {
              class: "wf-status-spinner",
              "stroke-width": "4",
              "aria-label": "Loading workflow canvas"
            })
          ])) : J("", !0)
        ], 544),
        !f(o).panelOpen && (f(o).hasSelection || f(o).viewingRun) ? ($(), se(f(pe), {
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
        f(o).narrowEditor ? ($(), se(f(Og), {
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
            f(o).viewingRun ? ($(), se(rd, {
              key: 0,
              "workflow-id": f(i),
              run: f(o).viewingRun,
              node: f(o).selectedNode,
              "node-status": f(o).selectedRunStatus,
              "node-headers": f(o).viewingNodeHeaders,
              onClose: f(o).clearSelection,
              onExitRun: f(o).stopRun,
              onRerun: u[18] || (u[18] = (d) => f(o).rerunSameInput(f(o).viewingRun))
            }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "onClose", "onExitRun"])) : f(o).hasSelection ? ($(), se(ld, {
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
        }, 8, ["visible"])) : ($(), O(de, { key: 3 }, [
          f(o).panelOpen && f(o).viewingRun ? ($(), se(rd, {
            key: 0,
            "workflow-id": f(i),
            run: f(o).viewingRun,
            node: f(o).selectedNode,
            "node-status": f(o).selectedRunStatus,
            "node-headers": f(o).viewingNodeHeaders,
            onClose: f(o).clearSelection,
            onExitRun: f(o).stopRun,
            onRerun: u[20] || (u[20] = (d) => f(o).rerunSameInput(f(o).viewingRun))
          }, null, 8, ["workflow-id", "run", "node", "node-status", "node-headers", "onClose", "onExitRun"])) : f(o).panelOpen && f(o).hasSelection ? ($(), se(ld, {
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
}), F3 = /* @__PURE__ */ we({
  __name: "WorkflowCanvas",
  props: {
    workflowId: {},
    runId: {}
  },
  emits: ["back", "open-workflow", "published"],
  setup(e, { emit: t }) {
    const n = e, i = t, o = new iS(), r = j(0), a = j(!0), s = j(""), l = nt(null), c = nt(null);
    let u = 0;
    function d(xe = null) {
      u += 1;
      const $e = wn.value?.getRootNode();
      l.value = $e?.activeElement instanceof HTMLElement ? $e.activeElement : null, c.value = xe ?? wn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
    }
    async function h() {
      const xe = u, $e = l.value, Oe = c.value ?? wn.value?.querySelector(
        'button[aria-label="More workflow actions"]'
      ) ?? null;
      await Ve();
      const qt = wn.value?.getRootNode();
      await qd({
        root: qt ?? null,
        target: $e,
        fallback: Oe,
        isCurrent: () => xe === u
      }) && (u += 1, l.value = null, c.value = null);
    }
    const p = nt([]), v = nt([]), y = j(/* @__PURE__ */ new Map()), g = W(() => (r.value, o.doc.direction)), _ = j([]), k = j([]), w = j(!0), b = W(() => {
      const xe = /* @__PURE__ */ new Map();
      for (const $e of _.value) {
        const Oe = String($e.kind);
        $e.ref || Oe === "start" || Oe === "finish" || Oe === "error" || xe.has(Oe) || xe.set(Oe, $e.title);
      }
      return [...xe].map(([$e, Oe]) => ({ kind: $e, title: Oe }));
    }), S = j(Ad()), I = j(""), B = $g(), A = Dd();
    ke(I, (xe) => {
      xe && (B.add({ severity: "success", summary: "Workflow updated", detail: xe, life: 5e3 }), I.value = "");
    });
    const T = j(null), D = j([]), {
      panelOpen: L,
      paletteOpen: C,
      historyOpen: V,
      addTriggerOpen: m,
      shareOpen: N,
      shareHost: x
    } = LC(), {
      selectedNode: F,
      selectedEdge: H,
      selectedNote: q,
      hasSelection: U,
      select: ne,
      clearSelection: ue,
      onNodeClick: G,
      onEdgeClick: Q,
      onPaneClick: K,
      updateNode: X,
      updateEdge: oe,
      updateNote: le,
      removeSelectedNode: fe,
      removeSelectedEdge: _e,
      removeEdge: Se,
      removeSelectedNote: me,
      deleteSelection: ge
    } = PC({
      doc: () => o.doc,
      revision: r,
      readOnly: () => !!T.value,
      apply: (xe) => Po(xe),
      openInspector: () => {
        L.value = !0;
      },
      reportError: (xe) => {
        s.value = xe;
      },
      confirmNodeRemoval: (xe, $e) => {
        A.require({
          group: "node-delete",
          header: "Delete step?",
          message: `Delete “${Je(xe.title, xe.ref)}” and its connections? You can undo this change.`,
          rejectLabel: "Cancel",
          acceptLabel: "Delete step",
          accept: $e
        });
      }
    }), {
      publishBusy: P,
      publishedVersion: M,
      exportBusy: R,
      loadPublishedState: Y,
      exportDefinition: ee,
      definitionEditSeq: re,
      doPublish: te
    } = XC({
      engine: o,
      workflowId: n.workflowId,
      revision: r,
      error: s,
      notice: I,
      historyOpen: V,
      publishIssues: y,
      rebuild: mn,
      select: ne,
      published: (xe) => i("published", { kind: "flow", id: n.workflowId, version: xe })
    }), ce = { wfNode: et(oh), wfNote: et(_h), wfFrame: et(kh), wfContainer: et(Eh) }, be = { "mapping-completeness": et(xh) }, Ee = `wf-${n.workflowId}`, { fitView: Ce, screenToFlowCoordinate: Me, getViewport: ft, onNodesInitialized: lt, findNode: gr, getSelectedNodes: yr } = Pe(Ee), Ro = j(0);
    function Vp() {
      Ro.value++;
    }
    let yl = !1;
    lt(() => {
      yl || a.value || (yl = !0, Ve(() => Ce(Vo())));
    });
    const zp = UC({
      engine: o,
      revision: r,
      selectedNode: F,
      selectedEdge: H,
      runState: S,
      viewingRun: T,
      error: s,
      loading: a,
      panelOpen: L,
      select: ne
    }), {
      selectedEdgeUpstream: Bp,
      selectedEdgeDownstream: Fp,
      selectedEdgeSourceTitle: Hp,
      selectedEdgeTargetTitle: qp,
      selectedNodeUpstream: Up,
      selectedCombineConflict: Wp,
      selectedRunStatus: Yp,
      failedNode: Gp,
      failedNodeTitle: jp,
      failedReason: Xp,
      errorView: Kp,
      openFailedDetails: Zp,
      countLabel: Jp,
      canUndo: Qp,
      canRedo: ev,
      isEmpty: tv
    } = zp;
    function mn(xe = !1) {
      mg(o.doc.nodes, _.value);
      const $e = S.value.active || !!T.value, Oe = Kh(o.doc, $e ? S.value : void 0, g.value, y.value, !!T.value);
      bv(new Set(Oe.flowEdges.map((qt) => String(qt.id)))), _v(Oe.flowEdges), p.value = Oe.flowNodes, v.value = Oe.flowEdges, r.value++, xe && Ve(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        try {
          Ce(Vo());
        } catch {
        }
      })));
    }
    let Bn = null, gn = null, Do = "";
    async function wr(xe = !1) {
      if (Bn) return Bn;
      Bn = (async () => {
        a.value = !0;
        try {
          if (!gn) {
            const Oe = await xd("/api/v1/user/me"), qt = wi(Oe.user), zo = String(qt.id || qt.email || "");
            if (!zo) throw new Error("Unable to identify the Workflow editor session.");
            Do = `${zo}:${n.workflowId}`, await uS(Do), gn = new lS(zo, n.workflowId, localStorage);
          }
          const $e = await Id(n.workflowId);
          if (o.reset($e), !br) {
            const Oe = gn.read(o.doc);
            gn.write(Oe), br = !0, cS(Do, yn);
            for (const qt of Oe) yn(qt);
          }
          y.value = /* @__PURE__ */ new Map(), s.value = "", mn(xe);
        } catch ($e) {
          s.value = He($e, "Couldn’t load this Workflow.");
        } finally {
          a.value = !1;
        }
      })();
      try {
        await Bn;
      } finally {
        Bn = null;
      }
    }
    let br = !1;
    const yn = rS({
      checkpoint: (xe) => {
        if (!gn) throw new Error("Workflow edits are not ready to save.");
        gn.write(xe);
      },
      engine: o,
      request: async (xe) => {
        const $e = await Nd(n.workflowId, xe);
        return s.value = "", $e;
      },
      rebuild: mn,
      recover: async (xe) => {
        const $e = He(xe, "Couldn’t save the change.");
        await wr(), s.value = $e;
      }
    });
    dS(yn, () => Do);
    async function wl(xe) {
      await yn.flush() && xe();
    }
    async function Po(xe, $e = !1) {
      if (T.value) {
        s.value = "Exit run view to edit this Workflow.";
        return;
      }
      if (xe.length) {
        if (!br || a.value) {
          s.value = "Wait for Workflow edits to finish loading.";
          return;
        }
        try {
          await yn(xe, $e);
        } catch (Oe) {
          s.value = He(Oe, "Couldn’t preserve the pending change.");
        }
      }
    }
    async function bl(xe) {
      if (!T.value && !(xe === "undo" && !o.doc.canUndo) && !(xe === "redo" && !o.doc.canRedo))
        try {
          if (!await yn.flush()) return;
          await (xe === "undo" ? pg : vg)(n.workflowId), await wr();
        } catch ($e) {
          s.value = He($e, xe === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    let _l = async () => !1;
    const { canvasEl: Lo, placeItem: kl, placeNote: El, placeFrame: xl, onDrop: nv, onDragOver: ov } = AC({
      engine: o,
      layoutDir: g,
      apply: Po,
      select: ne,
      catalog: _,
      getViewport: ft,
      screenToFlowCoordinate: Me
    }), { onNodeDragStop: iv, runAutoLayout: rv, toggleDir: av, fit: $l } = tN({
      engine: o,
      layoutDir: g,
      viewingRun: T,
      canvasEl: Lo,
      apply: Po,
      prepareCanvasAction: () => _l(),
      fitView: Ce,
      canvasFitOptions: Vo
    });
    function Vo(xe = 250) {
      const $e = Lo.value?.getBoundingClientRect().width || 0, Oe = typeof document > "u" ? 1 : Number.parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      return tp(xe, $e > 0 && $e <= 640 ? 0.02 : 0.2, Oe);
    }
    const {
      connectStatus: sv,
      connectMessage: lv,
      connectXY: uv,
      connectLineStyle: cv,
      isValidConnection: dv,
      onConnect: Sl,
      onConnectEnd: fv,
      onCanvasMouseMove: hv,
      pendingEdge: Cl,
      autoMapped: pv,
      intentRev: vv,
      dismissPending: Nl,
      acceptPending: mv,
      openPendingMapper: gv,
      dismissAutoMapped: yv,
      openAutoMapped: wv,
      clearIntentOverlays: _r,
      pruneIntent: bv,
      decorateEdges: _v
    } = EC({
      engine: o,
      apply: Po,
      select: ne,
      layoutDir: g,
      viewingRun: T
    }), {
      connectionsOpen: kv,
      connectionSources: Ev,
      connectionTargets: xv,
      connectionEdges: $v,
      connectionTargetHandle: Sv,
      openConnections: Cv,
      closeConnections: Nv,
      createConnection: Iv
    } = oN({
      engine: o,
      revision: r,
      layoutDir: g,
      clearIntentOverlays: _r,
      rememberOverlayInvoker: d,
      restoreOverlayFocusFallback: h,
      onConnect: Sl
    }), {
      pendingOverlaySize: Av,
      pendingAnchor: Tv,
      autoMapAnchored: Mv,
      connectHintPosition: Ov,
      measurePending: Rv,
      measureAuto: Dv
    } = uN({
      engine: o,
      flowNodes: p,
      canvasEl: Lo,
      findNode: gr,
      getViewport: ft,
      revision: r,
      viewportRevision: Ro,
      intentRevision: vv,
      pendingEdge: Cl,
      autoMapped: pv,
      connectXY: uv,
      rebuild: mn
    }), {
      runsOpen: kr,
      runRows: Pv,
      runsLoading: Lv,
      runsError: Vv,
      simOpen: Er,
      simBusy: zv,
      simInput: Bv,
      simInputKey: Fv,
      simError: Hv,
      simInputValid: qv,
      startInputSchema: Uv,
      startHasFields: Wv,
      canRunSimulate: Yv,
      stopRun: Gv,
      toggleRuns: jv,
      viewRun: Il,
      openSim: Xv,
      closeSim: Kv,
      rerunSameInput: Zv,
      onSimInput: Jv,
      onSimValid: Qv,
      runSimulate: em
    } = RC({
      engine: o,
      workflowId: n.workflowId,
      rev: r,
      runState: S,
      viewingRun: T,
      viewingNodeHeaders: D,
      rebuild: mn,
      clearSelection: ue,
      error: s,
      panelOpen: L,
      historyOpen: V
    }), {
      openShare: tm,
      toggleHistory: nm,
      closeHistory: om,
      openAddTrigger: im,
      closeAddTrigger: rm,
      openSim: am,
      closeRunDialog: sm,
      toggleRuns: lm,
      closeRuns: um
    } = eN({
      workflowId: n.workflowId,
      shareOpen: N,
      shareHost: x,
      historyOpen: V,
      addTriggerOpen: m,
      runsOpen: kr,
      simOpen: Er,
      publishedVersion: M,
      error: s,
      clearIntentOverlays: _r,
      rememberOverlayInvoker: d,
      restoreOverlayFocusFallback: h,
      openRunDialog: Xv,
      closeSim: Kv,
      toggleRunsPanel: jv
    }), xr = j(!1);
    function cm(xe = null) {
      !M.value || T.value || (_r(), d(xe), xr.value = !0, V.value = !1, kr.value = !1, Er.value = !1, m.value = !1);
    }
    function dm() {
      xr.value = !1, h();
    }
    const { rootEl: wn, onKeyDown: fm, focusPaletteSearch: hm } = OC({
      deleteSelection: ge,
      runHistory: bl,
      paletteOpen: C,
      hasSelection: U,
      clearSelection: ue,
      fit: () => $l(),
      zoomSelection: () => {
        const xe = yr.value.map(($e) => $e.id);
        xe.length && Ce({ nodes: xe, padding: 0.4, duration: 200, maxZoom: 1.2 });
      }
    }), {
      paneMenu: pm,
      onPaneContextMenu: vm,
      onNodeContextMenu: mm,
      closePaneMenu: gm,
      menuAddStep: ym,
      menuAddNote: wm,
      menuAddFrame: bm,
      dropPicker: _m,
      onConnectStart: km,
      onConnect: Em,
      onConnectEnd: xm,
      closeDropPicker: $m,
      dropPickerPick: Sm
    } = iN({
      viewingRun: T,
      paletteOpen: C,
      screenToFlowCoordinate: Me,
      placeItem: kl,
      placeNote: El,
      placeFrame: xl,
      focusPaletteSearch: hm,
      onConnect: Sl,
      settleConnectHint: fv
    }), Al = DC({
      rootEl: wn,
      panelOpen: L,
      paletteOpen: C,
      hasSelection: U,
      viewingRun: T,
      reframe: () => {
        try {
          Ce(Vo(180));
        } catch {
        }
      }
    }), { narrow: Cm, inspectorVisible: Nm, togglePalette: Im, openInspector: Am, closeInspector: Tm } = Al;
    _l = Al.prepareCanvasAction;
    function Mm(xe) {
      const $e = _.value.find((Oe) => !Oe.ref && String(Oe.kind) === xe);
      Nl(), C.value = !0, I.value = $e ? `Suggested step: ${$e.title}. Choose it from the palette.` : "Choose the suggested step from the palette.";
    }
    let Tl = "";
    ke(a, async (xe) => {
      const $e = n.runId || "";
      if (!(xe || !$e || $e === Tl || s.value)) {
        Tl = $e;
        try {
          const { run: Oe } = await ai(n.workflowId, $e);
          Il(Oe);
        } catch (Oe) {
          s.value = He(Oe, "Couldn’t load this run.");
        }
      }
    }), kN({
      workflowId: n.workflowId,
      engine: o,
      catalog: _,
      catalogErrors: k,
      catalogLoading: w,
      load: wr,
      loadPublishedState: Y,
      rebuild: mn
    });
    const Om = Ed({
      rootEl: wn,
      canvasEl: Lo,
      shareHost: x,
      runState: S,
      viewingRun: T,
      onKeyDown: fm,
      paletteOpen: C,
      countLabel: Jp,
      canUndo: Qp,
      canRedo: ev,
      layoutDir: g,
      runsOpen: kr,
      simBusy: zv,
      publishedVersion: M,
      exportBusy: R,
      historyOpen: V,
      publishBusy: P,
      publishedRunOpen: xr,
      openPublishedRun: cm,
      closePublishedRun: dm,
      togglePalette: Im,
      runHistory: bl,
      fit: $l,
      runAutoLayout: rv,
      toggleDir: av,
      openConnections: Cv,
      toggleRuns: lm,
      openAddTrigger: im,
      openShare: tm,
      openSim: am,
      exportDefinition: ee,
      toggleHistory: nm,
      doPublish: te,
      connectionsOpen: kv,
      connectionSources: Ev,
      connectionTargets: xv,
      connectionEdges: $v,
      connectionTargetHandle: Sv,
      removeEdge: Se,
      closeConnections: Nv,
      createConnection: Iv,
      runRows: Pv,
      runsLoading: Lv,
      runsError: Vv,
      viewRun: Il,
      closeRuns: um,
      simOpen: Er,
      startInputSchema: Uv,
      simInput: Bv,
      simInputKey: Fv,
      startHasFields: Wv,
      simInputValid: qv,
      simError: Hv,
      canRunSimulate: Yv,
      closeRunDialog: sm,
      runSimulate: em,
      onSimInput: Jv,
      onSimValid: Qv,
      definitionEditSeq: re,
      closeHistory: om,
      addTriggerOpen: m,
      closeAddTrigger: rm,
      shareOpen: N,
      dropPicker: _m,
      catalog: _,
      dropPickerPick: Sm,
      closeDropPicker: $m,
      paneMenu: pm,
      closePaneMenu: gm,
      menuAddStep: ym,
      menuAddNote: wm,
      menuAddFrame: bm,
      stopRun: Gv,
      error: s,
      errorView: Kp,
      catalogLoading: w,
      catalogErrors: k,
      placeItem: kl,
      placeNote: El,
      placeFrame: xl,
      onDrop: nv,
      onDragOver: ov,
      onCanvasMouseMove: hv,
      flowId: Ee,
      flowNodes: p,
      flowEdges: v,
      nodeTypes: ce,
      edgeTypes: be,
      connectLineStyle: cv,
      isValidConnection: dv,
      onNodeClick: G,
      onEdgeClick: Q,
      onPaneClick: K,
      onPaneContextMenu: vm,
      onNodeContextMenu: mm,
      onConnectStart: km,
      onConnect: Em,
      onConnectEnd: xm,
      onNodeDragStop: iv,
      onViewportMove: Vp,
      isEmpty: tv,
      failedNode: Gp,
      failedNodeTitle: jp,
      failedReason: Xp,
      openFailedDetails: Zp,
      connectStatus: sv,
      connectHintPosition: Ov,
      connectMessage: lv,
      autoMapAnchored: Mv,
      measureAuto: Dv,
      openAutoMapped: wv,
      dismissAutoMapped: yv,
      pendingEdge: Cl,
      pendingAnchor: Tv,
      availableSteps: b,
      pendingOverlaySize: Av,
      measurePending: Rv,
      acceptPending: mv,
      showSuggestedNode: Mm,
      openPendingMapper: gv,
      dismissPending: Nl,
      loading: a,
      panelOpen: L,
      hasSelection: U,
      openInspector: Am,
      narrowEditor: Cm,
      inspectorVisible: Nm,
      closeInspector: Tm,
      selectedNode: F,
      selectedRunStatus: Yp,
      viewingNodeHeaders: D,
      clearSelection: ue,
      rerunSameInput: Zv,
      selectedEdge: H,
      selectedNote: q,
      selectedEdgeUpstream: Bp,
      selectedEdgeDownstream: Fp,
      selectedEdgeSourceTitle: Hp,
      selectedEdgeTargetTitle: qp,
      selectedNodeUpstream: Up,
      selectedCombineConflict: Wp,
      updateNode: X,
      removeSelectedNode: fe,
      updateEdge: oe,
      removeSelectedEdge: _e,
      updateNote: le,
      removeSelectedNote: me
    });
    return (xe, $e) => ($(), se(B3, {
      "workflow-id": n.workflowId,
      model: f(Om),
      onBack: $e[0] || ($e[0] = (Oe) => wl(() => i("back"))),
      onOpenWorkflow: $e[1] || ($e[1] = (Oe) => wl(() => i("open-workflow", Oe)))
    }, null, 8, ["workflow-id", "model"]));
  }
}), H3 = { class: "wfp" }, q3 = {
  key: 0,
  class: "wfp-state"
}, U3 = {
  key: 1,
  class: "wfp-state wfp-error",
  role: "alert"
}, W3 = /* @__PURE__ */ we({
  __name: "WorkflowPreview",
  props: {
    workflowId: {}
  },
  setup(e) {
    const t = e, n = { wfNode: et(oh), wfNote: et(_h), wfFrame: et(kh), wfContainer: et(Eh) }, i = { "mapping-completeness": et(xh) }, o = `wf-preview-${t.workflowId}`, { fitView: r, onNodesInitialized: a } = Pe(o);
    a(() => {
      r(tp(0));
    });
    const s = nt([]), l = nt([]), c = j(!0), u = j("");
    async function d() {
      c.value = !0, u.value = "";
      try {
        const h = Mh(await Id(t.workflowId)), p = Kh(h);
        s.value = p.flowNodes, l.value = p.flowEdges;
      } catch (h) {
        u.value = h instanceof Error ? h.message : "The workflow could not load.";
      } finally {
        c.value = !1;
      }
    }
    return ke(() => t.workflowId, d, { immediate: !0 }), (h, p) => ($(), O("div", H3, [
      c.value ? ($(), O("div", q3, [
        z(f(ae), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        p[0] || (p[0] = he(" Loading workflow…", -1))
      ])) : u.value ? ($(), O("div", U3, Z(u.value), 1)) : ($(), se(f(Qf), {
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
          z(f(rp), {
            "pattern-color": "var(--wf-dot)",
            gap: 20,
            size: 1.2
          })
        ]),
        _: 1
      }, 8, ["nodes", "edges"]))
    ]));
  }
}), Y3 = /* @__PURE__ */ we({
  __name: "WorkflowBuilder",
  setup(e) {
    const t = vd(), n = Rm(), i = j(null);
    ke(
      () => t.value?.route,
      () => {
        i.value = null;
      }
    );
    const o = W(() => i.value ?? t.value?.route ?? ""), r = W(() => o.value.replace(/^\//, "").split("/")), a = W(() => r.value[1] === "return" ? decodeURIComponent(r.value[2] || "") : ""), s = W(() => {
      const v = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(o.value.trim()), y = v ? v[1] : "";
      return y && y !== "/" ? y : "";
    }), l = W(() => r.value[1] === "runs" ? decodeURIComponent(r.value[2] || "") : "");
    function c(v) {
      i.value = v, n("navigate", { route: v });
    }
    function u() {
      a.value ? n("navigate", { route: a.value }) : c("");
    }
    function d() {
      a.value && n("navigate", { route: a.value });
    }
    const h = j(null), p = W(() => t.value?.mode === "preview");
    return (v, y) => ($(), O("div", {
      ref_key: "rootEl",
      ref: h,
      class: "wf"
    }, [
      p.value && s.value ? ($(), se(W3, {
        key: 0,
        "workflow-id": s.value
      }, null, 8, ["workflow-id"])) : s.value ? ($(), se(F3, {
        key: 1,
        "workflow-id": s.value,
        "run-id": l.value,
        onBack: u,
        onOpenWorkflow: c,
        onPublished: d
      }, null, 8, ["workflow-id", "run-id"])) : ($(), se(hw, {
        key: 2,
        onOpen: y[0] || (y[0] = (g) => c(g))
      }))
    ], 512));
  }
}), G3 = {
  install(e) {
    e.use(Pm), e.use(Lm);
  }
}, O4 = {
  rootComponent: Y3,
  plugins: [Dm, G3]
};
export {
  O4 as mountConfig
};
