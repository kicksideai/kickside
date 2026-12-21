import { api as l } from "@wippy-fe/proxy";
function c(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : null;
}
function a(t, e = "") {
  const r = c(t);
  if (!r) return e;
  if (typeof r.message == "string" && r.message.trim()) return r.message.trim();
  const o = c(r.error);
  return o && typeof o.message == "string" && o.message.trim() ? o.message.trim() : typeof r.error == "string" && r.error.trim() ? r.error.trim() : o && typeof o.code == "string" && o.code.trim() ? o.code.trim() : typeof r.code == "string" && r.code.trim() ? r.code.trim() : e;
}
function b(t) {
  const e = t, r = a(e?.response?.data) || a(e?.data);
  return r || (t instanceof Error && t.message && t.message !== "[object Object]" && !/^request failed/i.test(t.message) && !/status code/i.test(t.message) ? t.message : "");
}
function k(t, e) {
  const r = b(t);
  return r ? /nothing to undo/i.test(r) ? "Nothing to undo." : /nothing to redo/i.test(r) ? "Nothing to redo." : /boundary_node_remove_refused/i.test(r) ? "Start, Finish, and Error steps are locked and can’t be deleted." : r : e;
}
async function _(t, e) {
  const { data: r } = await l.post(t, e);
  if (r && r.success === !1) throw new Error(a(r, "request failed"));
  return r;
}
async function S(t) {
  const { data: e } = await l.get(t);
  if (e && e.success === !1) throw new Error(a(e, "request failed"));
  return e;
}
function h(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function v(t) {
  const e = h(t);
  return Object.keys(e).length ? {
    input_schema: e.input_schema,
    output_schema: e.output_schema,
    error_schema: e.error_schema,
    input_count: e.input_count != null ? Number(e.input_count) : void 0,
    output_count: e.output_count != null ? Number(e.output_count) : void 0,
    error_count: e.error_count != null ? Number(e.error_count) : void 0,
    input_keys: Array.isArray(e.input_keys) ? e.input_keys.map(String) : void 0,
    output_keys: Array.isArray(e.output_keys) ? e.output_keys.map(String) : void 0,
    error_keys: Array.isArray(e.error_keys) ? e.error_keys.map(String) : void 0
  } : null;
}
function A(t) {
  return t === "flow";
}
function E(t) {
  return t === "for_each";
}
const w = { id: "failed", label: "Failed" }, F = {
  type: "object",
  required: ["code", "message"],
  additionalProperties: !1,
  properties: {
    code: { type: "string" },
    message: { type: "string" }
  }
};
function B(t) {
  return t === w.id;
}
const u = {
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
}, p = {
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
function V(t) {
  return p[t] || "wf-hue--violet";
}
const P = {
  start: "input_schema",
  finish: "output_schema",
  error: "error_schema"
};
function C(t) {
  return t === "start" || t === "finish" || t === "error";
}
const L = ["Structure", "Blocks", "Workflows", "Logic", "Notes"], g = {
  amber: "--wf-amber",
  violet: "--wf-violet",
  blue: "--wf-blue",
  teal: "--wf-teal",
  rose: "--wf-rose",
  emerald: "--p-success-500",
  green: "--p-success-500",
  red: "--wf-danger"
};
function m(t) {
  return t && g[t] || "--wf-violet";
}
const s = {}, n = {};
function O(t) {
  for (const e of Object.keys(n)) delete n[e];
  for (const e of Object.keys(s)) delete s[e];
  for (const e of t)
    !e || !e.id || (n[e.id] = e, s[e.id] = {
      kind: "block",
      label: e.label || e.id,
      hueVar: m(e.hue),
      icon: e.icon || "tabler:puzzle",
      category: e.category || "Blocks",
      waits: e.waits === !0,
      blurb: e.blurb || "",
      outPorts: e.ports?.length ? e.ports.map((r) => ({ id: r.id, label: r.label })) : void 0
    });
}
function R(t) {
  return t ? n[t]?.config_schema : void 0;
}
function j(t) {
  return t ? n[t]?.config_wc : void 0;
}
function D(t) {
  const e = t ? n[t] : void 0;
  return e?.tool === !0 || e?.source_kind === "tool";
}
function N(t, e) {
  if (!(!t || !e))
    return n[t]?.ports?.find((r) => r.id === e)?.schema;
}
function f(t, e) {
  return t === "block" && e && s[e] ? s[e] : u[t] || u.block;
}
function W(t, e) {
  return f(t, e).waits === !0;
}
function K(t, e) {
  const r = t === "block" && e ? n[e] : void 0;
  if (r?.ports?.length) {
    const o = r.ports.filter((i) => !i.direction || i.direction === "out");
    return o.length ? o.map(({ id: i, label: d }) => ({ id: i, label: d })) : [{ id: "", label: "" }];
  }
  return f(t, e).outPorts || [{ id: "", label: "" }];
}
export {
  P as B,
  L as C,
  w as F,
  u as K,
  h as a,
  V as b,
  A as c,
  C as d,
  B as e,
  F as f,
  S as g,
  k as h,
  E as i,
  n as j,
  f as k,
  D as l,
  R as m,
  j as n,
  K as o,
  _ as p,
  W as q,
  O as r,
  b as s,
  v as t,
  a as u,
  N as v
};
