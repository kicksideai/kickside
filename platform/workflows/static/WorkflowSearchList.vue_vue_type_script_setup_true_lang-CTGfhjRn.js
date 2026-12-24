import { api as w } from "@wippy-fe/proxy";
import { defineComponent as M, ref as U, computed as z, openBlock as d, createElementBlock as b, normalizeClass as p, createVNode as y, unref as h, withCtx as v, renderSlot as O, createElementVNode as G, createBlock as R, createTextVNode as K, toDisplayString as F, Fragment as T, renderList as H, createCommentVNode as J } from "vue";
import Y from "primevue/button";
import Q from "primevue/iconfield";
import X from "primevue/inputicon";
import Z from "primevue/inputtext";
import ee from "primevue/message";
import te from "primevue/progressspinner";
import { Icon as re } from "@iconify/vue";
function W(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function m(e, t = "") {
  const r = W(e);
  if (!r) return t;
  if (typeof r.message == "string" && r.message.trim()) return r.message.trim();
  const o = W(r.error);
  return o && typeof o.message == "string" && o.message.trim() ? o.message.trim() : typeof r.error == "string" && r.error.trim() ? r.error.trim() : o && typeof o.code == "string" && o.code.trim() ? o.code.trim() : typeof r.code == "string" && r.code.trim() ? r.code.trim() : t;
}
function ne(e) {
  const t = e, r = m(t?.response?.data) || m(t?.data);
  return r || (e instanceof Error && e.message && e.message !== "[object Object]" && !/^request failed/i.test(e.message) && !/status code/i.test(e.message) ? e.message : "");
}
function Pe(e, t) {
  const r = ne(e);
  return r ? /nothing to undo/i.test(r) ? "Nothing to undo." : /nothing to redo/i.test(r) ? "Nothing to redo." : /boundary_node_remove_refused/i.test(r) ? "Start, Finish, and Error steps are locked and can’t be deleted." : r : t;
}
async function k(e, t) {
  const { data: r } = await w.post(e, t);
  if (r && r.success === !1) throw new Error(m(r, "request failed"));
  return r;
}
async function A(e) {
  const { data: t } = await w.get(e);
  if (t && t.success === !1) throw new Error(m(t, "request failed"));
  return t;
}
function g(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function L(e) {
  const t = g(e);
  return Object.keys(t).length ? {
    input_schema: t.input_schema,
    output_schema: t.output_schema,
    error_schema: t.error_schema,
    input_count: t.input_count != null ? Number(t.input_count) : void 0,
    output_count: t.output_count != null ? Number(t.output_count) : void 0,
    error_count: t.error_count != null ? Number(t.error_count) : void 0,
    input_keys: Array.isArray(t.input_keys) ? t.input_keys.map(String) : void 0,
    output_keys: Array.isArray(t.output_keys) ? t.output_keys.map(String) : void 0,
    error_keys: Array.isArray(t.error_keys) ? t.error_keys.map(String) : void 0
  } : null;
}
function oe(e, t) {
  return e.toLowerCase() === t.toLowerCase();
}
function se(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const r of e) {
    const o = String(r ?? "").trim();
    o && (t.some((i) => oe(i, o)) || t.push(o));
  }
  return t;
}
const ie = /* @__PURE__ */ new Set(["coral", "blue", "emerald", "amber", "violet", "slate"]);
function x(e) {
  const t = String(e ?? "slate").toLowerCase();
  return ie.has(t) ? t : "slate";
}
function N(e) {
  const t = g(e);
  return {
    id: String(t.id ?? ""),
    name: String(t.name ?? ""),
    color: x(t.color),
    sort_order: Number(t.sort_order ?? 0) || 0,
    workflow_count: Number(t.workflow_count ?? 0) || 0
  };
}
async function Ve() {
  const e = await A("/api/v1/workflow-groups");
  return {
    groups: (Array.isArray(e.groups) ? e.groups : []).map(N).filter((r) => r.id !== ""),
    ungrouped_count: Number(e.ungrouped_count ?? 0) || 0
  };
}
async function qe(e, t = "coral") {
  const r = await k("/api/v1/workflow-groups", { name: e.trim(), color: t });
  return N(r.group);
}
async function $e(e, t) {
  const { data: r } = await w.patch(`/api/v1/workflow-groups/${encodeURIComponent(e)}`, t), o = g(r);
  if (o.success === !1) throw new Error(m(o, "Could not update folder."));
  return N(o.group);
}
async function xe(e) {
  const { data: t } = await w.delete(`/api/v1/workflow-groups/${encodeURIComponent(e)}`), r = g(t);
  if (r.success === !1) throw new Error(m(r, "Could not delete folder."));
}
async function Be(e, t) {
  const r = await k(`/api/v1/workflows/${encodeURIComponent(e)}/group`, { group_id: t });
  return r.group_id == null || r.group_id === "" ? null : String(r.group_id);
}
const ae = /* @__PURE__ */ new Set([
  "trigger",
  "agent",
  "condition",
  "tool",
  "review",
  "action",
  "subflow",
  "end"
]);
function ue(e) {
  const t = g(e);
  if (!Array.isArray(t.nodes)) return null;
  const r = [];
  for (const i of t.nodes.slice(0, 12)) {
    const n = g(i), a = String(n.k ?? "action");
    r.push({
      id: String(n.id ?? `n${r.length + 1}`),
      k: ae.has(a) ? a : "action",
      l: String(n.l ?? "").slice(0, 40),
      x: Math.max(0, Math.min(100, Math.round(Number(n.x ?? 50) || 0))),
      y: Math.max(0, Math.min(100, Math.round(Number(n.y ?? 50) || 0)))
    });
  }
  const o = [];
  if (Array.isArray(t.edges))
    for (const i of t.edges.slice(0, 24)) {
      if (!Array.isArray(i) || i.length < 2) continue;
      const n = Number(i[0]), a = Number(i[1]);
      if (!Number.isInteger(n) || !Number.isInteger(a) || n < 0 || n >= r.length || a < 0 || a >= r.length) continue;
      const s = i[2];
      s === "true" || s === "false" || s === "error" ? o.push([n, a, s]) : o.push([n, a]);
    }
  return {
    n: Number(t.n ?? r.length) || r.length,
    e: Number(t.e ?? o.length) || o.length,
    nodes: r,
    edges: o
  };
}
async function P(e = {}) {
  const t = new URLSearchParams();
  e.filter === "published" && t.set("published", "true"), e.groupId && t.set("group_id", e.groupId);
  const r = ["labels", "head_seq"];
  e.includeInterfaces !== !1 && r.push("interface", "published_interface"), r.push(
    "published_def_seq",
    "has_draft_changes",
    "parent_id",
    "parent_name",
    "breadcrumb",
    "last_run",
    "node_count",
    "run_count"
  ), e.includePreviews && r.push("group_id", "group_name", "group_color", "description", "preview"), t.set("fields", r.join(",")), t.set("limit", String(e.limit ?? 100)), t.set("offset", String(e.offset ?? 0));
  const o = await A(`/api/v1/workflows?${t}`);
  if (!Array.isArray(o.workflows)) throw new Error("The server returns no workflow page.");
  const i = o.workflows.map((s) => {
    const u = g(s.last_run);
    return {
      id: String(s.id || ""),
      title: String(s.title || "Untitled Workflow"),
      deleting_at: s.deleting_at == null ? void 0 : String(s.deleting_at),
      deletion_job_id: s.deletion_job_id == null ? void 0 : String(s.deletion_job_id),
      status: s.status != null ? String(s.status) : void 0,
      labels: se(s.labels),
      group_id: s.group_id != null && s.group_id !== "" ? String(s.group_id) : null,
      group_name: s.group_name != null ? String(s.group_name) : void 0,
      group_color: s.group_color != null ? x(s.group_color) : void 0,
      description: s.description != null ? String(s.description) : void 0,
      preview: ue(s.preview),
      updated_at: s.updated_at != null ? String(s.updated_at) : void 0,
      node_count: s.node_count != null ? Number(s.node_count) : void 0,
      run_count: s.run_count != null ? Number(s.run_count) : void 0,
      head_seq: s.head_seq != null ? Number(s.head_seq) : void 0,
      interface: L(s.interface),
      published_version: s.published_version != null ? Number(s.published_version) : void 0,
      published_def_seq: s.published_def_seq != null ? Number(s.published_def_seq) : void 0,
      published_interface: L(s.published_interface),
      has_draft_changes: s.has_draft_changes === !0,
      parent_id: s.parent_id != null ? String(s.parent_id) : void 0,
      parent_name: s.parent_name != null ? String(s.parent_name) : void 0,
      breadcrumb: s.breadcrumb != null ? String(s.breadcrumb) : void 0,
      last_run: Object.keys(u).length ? {
        run_id: String(u.run_id || ""),
        status: String(u.status || ""),
        error: u.error != null ? String(u.error) : null,
        started_at: u.started_at != null ? String(u.started_at) : null,
        finished_at: u.finished_at != null ? String(u.finished_at) : null
      } : null
    };
  }), n = o.next_offset, a = e.offset ?? 0;
  if (n != null && (typeof n != "number" || !Number.isSafeInteger(n) || n <= a))
    throw new Error("The server returns an invalid workflow offset.");
  return { workflows: i, nextOffset: n ?? null };
}
async function De(e = {}) {
  if (e.singlePage)
    return (await P(e)).workflows;
  const t = [];
  let r = e.offset ?? 0;
  for (; r !== null; ) {
    const o = await P({ ...e, limit: e.limit ?? 100, offset: r });
    t.push(...o.workflows), r = o.nextOffset;
  }
  return t;
}
async function Me(e, t) {
  const r = await k("/api/v1/workflows", { title: e, parent_id: t || void 0 }), o = String(r.flow_id || "");
  if (!o) throw new Error("the server did not return a Workflow id");
  return o;
}
async function Ue(e) {
  if (!e) return;
  const { data: t } = await w.delete(`/api/v1/workflows/${encodeURIComponent(e)}`);
  if (t && t.success === !1) throw new Error(String(t.error || "delete failed"));
}
async function ze(e) {
  const t = await A(`/api/v1/workflows/${encodeURIComponent(e)}/state`), r = t.state;
  return r && typeof r == "object" ? r : t;
}
function j(e) {
  return {
    events: Array.isArray(e.events) ? e.events : [],
    head_seq: Number(e.head_seq || 0),
    can_undo: e.can_undo === !0,
    can_redo: e.can_redo === !0
  };
}
async function Ge(e, t) {
  const r = { commands: t }, o = new TextEncoder().encode(JSON.stringify(r)).byteLength < 60 * 1024, { data: i } = await w.post(`/api/v1/workflows/${encodeURIComponent(e)}/apply`, r, {
    adapter: "fetch",
    fetchOptions: { keepalive: o }
  });
  if (i && i.success === !1) throw new Error(m(i, "request failed"));
  return j(i);
}
async function Ke(e) {
  const t = await k(`/api/v1/workflows/${encodeURIComponent(e)}/undo`, {});
  return j(t);
}
async function Te(e) {
  const t = await k(`/api/v1/workflows/${encodeURIComponent(e)}/redo`, {});
  return j(t);
}
function He(e) {
  return e === "flow";
}
function Je(e) {
  return e === "for_each";
}
const ce = { id: "failed", label: "Failed" }, le = {
  type: "object",
  required: ["code", "message"],
  additionalProperties: !1,
  properties: {
    code: { type: "string" },
    message: { type: "string" }
  }
};
function fe(e) {
  return e === ce.id;
}
const V = {
  block: {
    kind: "block",
    label: "Block",
    hueVar: "--wf-violet",
    icon: "tabler:box",
    category: "Blocks",
    blurb: "Runs a typed reusable Block and continues with its result."
  },
  branch: {
    kind: "branch",
    label: "Condition",
    hueVar: "--wf-teal",
    icon: "tabler:arrows-split-2",
    category: "Logic",
    blurb: "Chooses between two paths: True runs when the condition holds, False otherwise.",
    // Compiler contract: the condition lives on the node (config.predicate) and the arms
    // leave the true/false ports (graph.lua rewrites them to the predicate and its negation).
    outPorts: [{ id: "true", label: "True" }, { id: "false", label: "False" }]
  },
  cycle: {
    kind: "cycle",
    label: "Loop",
    hueVar: "--wf-teal",
    icon: "tabler:rotate",
    category: "Logic",
    blurb: "Repeats the steps inside its body while its condition holds, then continues when it stops.",
    // Body wires the repeated subgraph (rendered as the loop container); done is the exit.
    // Directional labels so a first-timer sees which port is the loop and which is the exit.
    outPorts: [{ id: "body", label: "each pass →" }, { id: "done", label: "→ when done" }],
    continuation: "done"
  },
  // Combine is the one convergence kind, carrying both semantics through a mode toggle:
  // wait_all waits for every incoming path, first_wins continues on the first to arrive.
  combine: {
    kind: "combine",
    label: "Combine",
    hueVar: "--wf-teal",
    icon: "tabler:arrow-merge",
    category: "Logic",
    blurb: "Brings several incoming paths back into one — either waiting for every path or continuing on the first to arrive."
  },
  // For-each runs the body once per array item and continues with the collected results.
  for_each: {
    kind: "for_each",
    label: "For each",
    hueVar: "--wf-teal",
    icon: "tabler:arrows-split",
    category: "Logic",
    blurb: "Runs the steps inside its body once per array item, then continues with the collected results.",
    // Body wires the per-item subgraph (rendered as the container); the default continuation
    // carries the results array. Directional labels keep the per-item body apart from it.
    outPorts: [{ id: "body", label: "each item →" }, { id: "done", label: "→ all results" }],
    continuation: "done"
  },
  flow: {
    kind: "flow",
    label: "Workflow",
    hueVar: "--wf-violet",
    icon: "tabler:route",
    category: "Workflows",
    blurb: "Expands an exact published Workflow into this Workflow and continues with its result."
  },
  // Boundary nodes: the pinned workflow contract. Start declares the run input,
  // Finish the successful output, Error the failure output. These three — never
  // definition params — are the sole source of a workflow's interface.
  // Boundary nodes carry the "contract" palette (--wf-contract-*): a calm, desaturated
  // family set apart from the punchy per-kind data hues, so they read as the workflow's
  // interface, not another data step.
  start: {
    kind: "start",
    label: "Start",
    hueVar: "--wf-contract-in",
    icon: "tabler:player-play",
    category: "Structure",
    blurb: "Sets the input for each run. One Start step per Workflow."
  },
  finish: {
    kind: "finish",
    label: "Finish",
    hueVar: "--wf-contract-out",
    icon: "tabler:circle-check",
    category: "Structure",
    blurb: "Sets the result when a run succeeds."
  },
  error: {
    kind: "error",
    label: "Error",
    hueVar: "--wf-contract-err",
    icon: "tabler:circle-x",
    category: "Structure",
    blurb: "Sets the result when a run fails."
  }
}, de = {
  "--wf-amber": "wf-hue--amber",
  "--wf-violet": "wf-hue--violet",
  "--wf-blue": "wf-hue--blue",
  "--wf-teal": "wf-hue--teal",
  "--wf-rose": "wf-hue--rose",
  "--wf-muted": "wf-hue--slate",
  "--p-success-500": "wf-hue--ok",
  "--wf-danger": "wf-hue--danger",
  "--wf-contract-in": "wf-hue--contract-in",
  "--wf-contract-out": "wf-hue--contract-out",
  "--wf-contract-err": "wf-hue--contract-err"
};
function Ye(e) {
  return de[e] || "wf-hue--violet";
}
const Qe = {
  start: "input_schema",
  finish: "output_schema",
  error: "error_schema"
};
function Xe(e) {
  return e === "start" || e === "finish" || e === "error";
}
const Ze = ["Structure", "Blocks", "Workflows", "Logic", "Notes"], pe = {
  amber: "--wf-amber",
  violet: "--wf-violet",
  blue: "--wf-blue",
  teal: "--wf-teal",
  rose: "--wf-rose",
  emerald: "--p-success-500",
  green: "--p-success-500",
  red: "--wf-danger"
};
function he(e) {
  return e && pe[e] || "--wf-violet";
}
const _ = {}, f = {};
function et(e) {
  for (const t of Object.keys(f)) delete f[t];
  for (const t of Object.keys(_)) delete _[t];
  for (const t of e)
    !t || !t.id || (f[t.id] = t, _[t.id] = {
      kind: "block",
      label: t.label || t.id,
      hueVar: he(t.hue),
      icon: t.icon || "tabler:puzzle",
      category: t.category || "Blocks",
      waits: t.waits === !0,
      blurb: t.blurb || "",
      outPorts: t.ports?.length ? t.ports.map((r) => ({ id: r.id, label: r.label })) : void 0
    });
}
function tt(e) {
  return e ? f[e]?.config_schema : void 0;
}
function rt(e) {
  return e ? f[e]?.config_wc : void 0;
}
function nt(e) {
  const t = e ? f[e] : void 0;
  return t?.tool === !0 || t?.source_kind === "tool";
}
function me(e, t) {
  if (!(!e || !t))
    return f[e]?.ports?.find((r) => r.id === t)?.schema;
}
function B(e, t) {
  return e === "block" && t && _[t] ? _[t] : V[e] || V.block;
}
function ot(e, t) {
  return B(e, t).waits === !0;
}
function st(e, t) {
  const r = e === "block" && t ? f[t] : void 0;
  if (r?.ports?.length) {
    const o = r.ports.filter((i) => !i.direction || i.direction === "out");
    return o.length ? o.map(({ id: i, label: n }) => ({ id: i, label: n })) : [{ id: "", label: "" }];
  }
  return B(e, t).outPorts || [{ id: "", label: "" }];
}
function C(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function l(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return C(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return C(e);
}
function it(e, t) {
  if (e === t) return !0;
  const r = /* @__PURE__ */ new Set(["number", "integer"]);
  return r.has(e) && r.has(t) ? !0 : e === "any" || t === "any";
}
function ge(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && typeof t[0] == "string" ? t[0] : e.properties && typeof e.properties == "object" ? "object" : "schema";
}
function q(e) {
  const t = l(e);
  if (!t) return "No schema";
  const r = ge(t), o = C(t.properties) || {}, i = Object.keys(o);
  if (!i.length) return r;
  const n = i.slice(0, 3).join(", ");
  return `${r}: ${n}${i.length > 3 ? ` +${i.length - 3}` : ""}`;
}
function we(e) {
  if (e)
    return e.kind === "start" ? e.config?.input_schema ?? e.output_schema : e.output_schema;
}
function be(e, t) {
  if (e)
    return e.kind === "finish" ? e.config?.output_schema ?? e.input_schema : e.kind === "error" ? e.config?.error_schema ?? e.input_schema : e.input_schema;
}
function at(e, t) {
  return !e || t != null ? !1 : e.kind === "block" || e.kind === "flow";
}
function ye(e, t, r = /* @__PURE__ */ new Set()) {
  const o = e.nodes[t.source_id], i = me(o?.ref, t.source_port);
  if (i != null) return i;
  if (fe(t.source_port)) return le;
  if (o?.kind === "branch") {
    if (r.has(o.id)) return;
    r.add(o.id);
    const n = Object.values(e.edges).find((a) => a.target_id === o.id);
    return n ? ye(e, n, r) : void 0;
  }
  return we(o);
}
function ut(e, t) {
  if (!t || t.kind !== "finish") return null;
  const r = l(be(t)), o = r?.properties && typeof r.properties == "object" && !Array.isArray(r.properties) ? r.properties : {};
  if (!r || r.type !== "object" || Object.keys(o).length > 0) return null;
  const i = l(e);
  if (!i) return null;
  const n = i.properties && typeof i.properties == "object" && !Array.isArray(i.properties) ? i.properties : {};
  return i.type !== "object" || Object.keys(n).length > 0 ? i : null;
}
function ct(e, t) {
  const r = new Map(t.filter((n) => !!n.ref).map((n) => [`${n.kind}:${n.ref}`, n])), o = new Map(t.filter((n) => !n.ref).map((n) => [String(n.kind), n]));
  let i = 0;
  for (const n of Object.values(e)) {
    const a = (n.ref ? r.get(`${n.kind}:${n.ref}`) : void 0) || o.get(String(n.kind));
    if (!a) continue;
    let s = !1;
    for (const u of ["input_schema", "output_schema", "config_schema"])
      a[u] !== void 0 && n[u] !== a[u] && (n[u] = a[u], s = !0);
    a.icon && n.icon !== a.icon && (n.icon = a.icon, s = !0), s && i++;
  }
  return i;
}
function _e(e) {
  return !!(e && e.role !== "editor" && typeof e.picker == "string" && e.picker && e.picker !== "wc-schema-form");
}
function D(e) {
  return e?.config_schema;
}
function ke(e, t = "ports") {
  const r = D(e);
  if (!r) return null;
  const o = [];
  for (const [S, I] of Object.entries(r))
    _e(I) && o.push([S, I]);
  if (o.length === 0) return null;
  o.length > 1 && console.error(`${t}: port schema declares multiple picker fields`, o.map(([S]) => S));
  const [i, n] = o[0], a = typeof n.class == "string" ? n.class : "", s = typeof n.title == "string" ? n.title : "", u = typeof n.label == "string" ? n.label : void 0, c = typeof n.detail == "string" ? n.detail : "", E = typeof n.delete_endpoint == "string" ? n.delete_endpoint : "";
  return {
    key: i,
    tag: n.picker ?? "",
    threadClass: a,
    required: n.required !== !1,
    title: s,
    label: u,
    schema: { properties: { [i]: n } },
    detail: c,
    deleteEndpoint: E
  };
}
function lt(e, t = "ports", r = !1) {
  const o = D(e);
  if (!o) return null;
  const i = r ? void 0 : ke(e, t)?.key, n = {};
  for (const [a, s] of Object.entries(o))
    a !== i && (!r || s?.role === "editor") && (n[a] = s);
  return Object.keys(n).length ? { type: "object", properties: n } : null;
}
function ve(e) {
  if (!e) return null;
  if (typeof e == "string")
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  return e;
}
function ft(e) {
  const t = ve(e);
  return !!(t && t.properties && Object.keys(t.properties).length);
}
function $(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Se(e) {
  return [...e].sort((t, r) => r.version - t.version)[0] || null;
}
function Ce(e) {
  const t = $(e.params), r = $(t.interface), o = l(t.input_schema) || l(r.input_schema), i = l(t.output_schema) || l(r.output_schema);
  return o && i ? { input_schema: o, output_schema: i } : null;
}
function Ae(e) {
  const t = e.published_interface || e.interface;
  if (!t) return null;
  const r = l(t.input_schema), o = l(t.output_schema);
  return r && o ? { input_schema: r, output_schema: o } : null;
}
function dt(e, t, r, o) {
  const i = Se(r), n = Ae(e) || Ce(t), a = e.published_version || i?.version, s = !!n, u = e.has_draft_changes === !0;
  return {
    ...e,
    is_current: e.id === o,
    callable: s,
    published_version: a,
    has_draft_changes: u,
    input_schema: n?.input_schema,
    output_schema: n?.output_schema,
    input_summary: q(n?.input_schema),
    output_summary: q(n?.output_schema),
    trigger_label: "Declared input",
    leaf_count: n ? 1 : 0
  };
}
const pt = /* @__PURE__ */ M({
  __name: "WorkflowSearchList",
  props: {
    rows: {},
    loading: { type: Boolean },
    error: {},
    matches: { type: Function },
    placeholder: {},
    emptyMessage: {},
    rootClass: {},
    searchClass: {},
    noteClass: {},
    errorClass: {},
    listClass: {},
    rowClass: {},
    rowExtraClass: { type: Function },
    isDisabled: { type: Function },
    isEmphasized: { type: Function },
    quietRows: { type: Boolean },
    emptyClass: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const r = e, o = t, i = U(""), n = z(() => {
      const s = i.value.trim().toLowerCase();
      return s ? r.rows.filter((u) => r.matches(u, s)) : r.rows;
    });
    function a(s) {
      return r.isEmphasized?.(s) === !0;
    }
    return (s, u) => (d(), b("div", {
      class: p(e.rootClass)
    }, [
      y(h(Q), {
        class: p(["wf-search", e.searchClass])
      }, {
        default: v(() => [
          y(h(X), null, {
            default: v(() => [
              y(h(re), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          y(h(Z), {
            modelValue: i.value,
            "onUpdate:modelValue": u[0] || (u[0] = (c) => i.value = c),
            placeholder: e.placeholder,
            "aria-label": e.placeholder
          }, null, 8, ["modelValue", "placeholder", "aria-label"])
        ]),
        _: 1
      }, 8, ["class"]),
      O(s.$slots, "before-list"),
      e.loading ? (d(), b("div", {
        key: 0,
        class: p(e.noteClass)
      }, [
        y(h(te), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading Workflows"
        }),
        u[1] || (u[1] = G("span", null, "Loading Workflows…", -1))
      ], 2)) : e.error ? (d(), R(h(ee), {
        key: 1,
        class: p(e.errorClass),
        severity: "error",
        closable: !1
      }, {
        default: v(() => [
          K(F(e.error), 1)
        ]),
        _: 1
      }, 8, ["class"])) : (d(), b("div", {
        key: 2,
        class: p(e.listClass)
      }, [
        (d(!0), b(T, null, H(n.value, (c) => (d(), R(h(Y), {
          key: c.id,
          type: "button",
          class: p([e.rowClass, e.rowExtraClass?.(c)]),
          severity: a(c) ? void 0 : "secondary",
          text: e.quietRows === !0,
          outlined: e.quietRows !== !0 && !a(c),
          disabled: e.isDisabled?.(c),
          onClick: (E) => o("select", c)
        }, {
          default: v(() => [
            O(s.$slots, "row", { item: c })
          ]),
          _: 2
        }, 1032, ["class", "severity", "text", "outlined", "disabled", "onClick"]))), 128)),
        n.value.length ? J("", !0) : (d(), b("p", {
          key: 0,
          class: p(e.emptyClass)
        }, F(e.rows.length ? "No matching Workflows." : e.emptyMessage), 3))
      ], 2))
    ], 2));
  }
});
export {
  ye as A,
  be as B,
  at as C,
  ut as D,
  le as E,
  ce as F,
  we as G,
  et as H,
  Ze as I,
  dt as J,
  V as K,
  ve as L,
  f as M,
  nt as N,
  tt as O,
  rt as P,
  ke as Q,
  lt as R,
  Qe as S,
  ct as T,
  Ke as U,
  Te as V,
  ze as W,
  ft as X,
  ot as Y,
  L as Z,
  pt as _,
  g as a,
  oe as b,
  Be as c,
  qe as d,
  xe as e,
  Ve as f,
  A as g,
  Pe as h,
  Ue as i,
  Ge as j,
  Me as k,
  De as l,
  Je as m,
  se as n,
  q as o,
  k as p,
  Ye as q,
  fe as r,
  ne as s,
  l as t,
  $e as u,
  it as v,
  st as w,
  He as x,
  B as y,
  Xe as z
};
