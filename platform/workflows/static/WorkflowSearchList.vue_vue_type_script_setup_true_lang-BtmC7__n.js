import { api as _ } from "@wippy-fe/proxy";
import { defineComponent as W, ref as x, computed as D, openBlock as d, createElementBlock as m, normalizeClass as p, createVNode as b, unref as h, withCtx as g, renderSlot as E, createElementVNode as U, createBlock as N, createTextVNode as T, toDisplayString as F, Fragment as z, renderList as K, createCommentVNode as M } from "vue";
import H from "primevue/button";
import J from "primevue/iconfield";
import Y from "primevue/inputicon";
import G from "primevue/inputtext";
import Q from "primevue/message";
import X from "primevue/progressspinner";
import { Icon as Z } from "@iconify/vue";
function O(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function w(e, t = "") {
  const n = O(e);
  if (!n) return t;
  if (typeof n.message == "string" && n.message.trim()) return n.message.trim();
  const r = O(n.error);
  return r && typeof r.message == "string" && r.message.trim() ? r.message.trim() : typeof n.error == "string" && n.error.trim() ? n.error.trim() : r && typeof r.code == "string" && r.code.trim() ? r.code.trim() : typeof n.code == "string" && n.code.trim() ? n.code.trim() : t;
}
function ee(e) {
  const t = e, n = w(t?.response?.data) || w(t?.data);
  return n || (e instanceof Error && e.message && e.message !== "[object Object]" && !/^request failed/i.test(e.message) && !/status code/i.test(e.message) ? e.message : "");
}
function Fe(e, t) {
  const n = ee(e);
  return n ? /nothing to undo/i.test(n) ? "Nothing to undo." : /nothing to redo/i.test(n) ? "Nothing to redo." : /boundary_node_remove_refused/i.test(n) ? "Start, Finish, and Error steps are locked and can’t be deleted." : n : t;
}
async function S(e, t) {
  const { data: n } = await _.post(e, t);
  if (n && n.success === !1) throw new Error(w(n, "request failed"));
  return n;
}
async function I(e) {
  const { data: t } = await _.get(e);
  if (t && t.success === !1) throw new Error(w(t, "request failed"));
  return t;
}
function P(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function R(e) {
  const t = P(e);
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
function te(e, t) {
  return e.toLowerCase() === t.toLowerCase();
}
function re(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    const r = String(n ?? "").trim();
    r && (t.some((s) => te(s, r)) || t.push(r));
  }
  return t;
}
async function Oe(e = {}) {
  const t = [];
  let n = 0;
  do {
    const r = new URLSearchParams();
    e.filter === "published" && r.set("published", "true"), r.set("fields", "labels,head_seq,interface,published_interface,published_def_seq,has_draft_changes,parent_id,parent_name,breadcrumb,last_run,node_count,run_count"), r.set("limit", "100"), r.set("offset", String(n));
    const s = await I(`/api/v1/workflows?${r}`);
    if (!Array.isArray(s.workflows)) throw new Error("The server returns no workflow page.");
    t.push(...s.workflows);
    const o = s.next_offset;
    if (o != null && (typeof o != "number" || !Number.isSafeInteger(o) || o <= n))
      throw new Error("The server returns an invalid workflow offset.");
    n = o ?? void 0;
  } while (n !== void 0);
  return t.map((r) => {
    const s = P(r.last_run);
    return {
      id: String(r.id || ""),
      title: String(r.title || "Untitled Workflow"),
      deleting_at: r.deleting_at == null ? void 0 : String(r.deleting_at),
      deletion_job_id: r.deletion_job_id == null ? void 0 : String(r.deletion_job_id),
      status: r.status != null ? String(r.status) : void 0,
      labels: re(r.labels),
      updated_at: r.updated_at != null ? String(r.updated_at) : void 0,
      node_count: r.node_count != null ? Number(r.node_count) : void 0,
      run_count: r.run_count != null ? Number(r.run_count) : void 0,
      head_seq: r.head_seq != null ? Number(r.head_seq) : void 0,
      interface: R(r.interface),
      published_version: r.published_version != null ? Number(r.published_version) : void 0,
      published_def_seq: r.published_def_seq != null ? Number(r.published_def_seq) : void 0,
      published_interface: R(r.published_interface),
      has_draft_changes: r.has_draft_changes === !0,
      // Placement is present only on placed, actor-readable rows; a root or access-filtered
      // parent leaves all three absent (never a fabricated location).
      parent_id: r.parent_id != null ? String(r.parent_id) : void 0,
      parent_name: r.parent_name != null ? String(r.parent_name) : void 0,
      breadcrumb: r.breadcrumb != null ? String(r.breadcrumb) : void 0,
      last_run: Object.keys(s).length ? {
        run_id: String(s.run_id || ""),
        status: String(s.status || ""),
        error: s.error != null ? String(s.error) : null,
        started_at: s.started_at != null ? String(s.started_at) : null,
        finished_at: s.finished_at != null ? String(s.finished_at) : null
      } : null
    };
  });
}
async function Re(e, t) {
  const n = await S("/api/v1/workflows", { title: e, parent_id: t || void 0 }), r = String(n.flow_id || "");
  if (!r) throw new Error("the server did not return a Workflow id");
  return r;
}
async function qe(e) {
  if (!e) return;
  const { data: t } = await _.delete(`/api/v1/workflows/${encodeURIComponent(e)}`);
  if (t && t.success === !1) throw new Error(String(t.error || "delete failed"));
}
async function Le(e) {
  const t = await I(`/api/v1/workflows/${encodeURIComponent(e)}/state`), n = t.state;
  return n && typeof n == "object" ? n : t;
}
function C(e) {
  return {
    events: Array.isArray(e.events) ? e.events : [],
    head_seq: Number(e.head_seq || 0),
    can_undo: e.can_undo === !0,
    can_redo: e.can_redo === !0
  };
}
async function Ve(e, t) {
  const n = { commands: t }, r = new TextEncoder().encode(JSON.stringify(n)).byteLength < 60 * 1024, { data: s } = await _.post(`/api/v1/workflows/${encodeURIComponent(e)}/apply`, n, {
    adapter: "fetch",
    fetchOptions: { keepalive: r }
  });
  if (s && s.success === !1) throw new Error(w(s, "request failed"));
  return C(s);
}
async function Ie(e) {
  const t = await S(`/api/v1/workflows/${encodeURIComponent(e)}/undo`, {});
  return C(t);
}
async function Pe(e) {
  const t = await S(`/api/v1/workflows/${encodeURIComponent(e)}/redo`, {});
  return C(t);
}
function $e(e) {
  return e === "flow";
}
function Be(e) {
  return e === "for_each";
}
const ne = { id: "failed", label: "Failed" }, oe = {
  type: "object",
  required: ["code", "message"],
  additionalProperties: !1,
  properties: {
    code: { type: "string" },
    message: { type: "string" }
  }
};
function se(e) {
  return e === ne.id;
}
const q = {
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
}, ie = {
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
function We(e) {
  return ie[e] || "wf-hue--violet";
}
const xe = {
  start: "input_schema",
  finish: "output_schema",
  error: "error_schema"
};
function De(e) {
  return e === "start" || e === "finish" || e === "error";
}
const Ue = ["Structure", "Blocks", "Workflows", "Logic", "Notes"], ae = {
  amber: "--wf-amber",
  violet: "--wf-violet",
  blue: "--wf-blue",
  teal: "--wf-teal",
  rose: "--wf-rose",
  emerald: "--p-success-500",
  green: "--p-success-500",
  red: "--wf-danger"
};
function ce(e) {
  return e && ae[e] || "--wf-violet";
}
const y = {}, f = {};
function Te(e) {
  for (const t of Object.keys(f)) delete f[t];
  for (const t of Object.keys(y)) delete y[t];
  for (const t of e)
    !t || !t.id || (f[t.id] = t, y[t.id] = {
      kind: "block",
      label: t.label || t.id,
      hueVar: ce(t.hue),
      icon: t.icon || "tabler:puzzle",
      category: t.category || "Blocks",
      waits: t.waits === !0,
      blurb: t.blurb || "",
      outPorts: t.ports?.length ? t.ports.map((n) => ({ id: n.id, label: n.label })) : void 0
    });
}
function ze(e) {
  return e ? f[e]?.config_schema : void 0;
}
function Ke(e) {
  return e ? f[e]?.config_wc : void 0;
}
function Me(e) {
  const t = e ? f[e] : void 0;
  return t?.tool === !0 || t?.source_kind === "tool";
}
function ue(e, t) {
  if (!(!e || !t))
    return f[e]?.ports?.find((n) => n.id === t)?.schema;
}
function $(e, t) {
  return e === "block" && t && y[t] ? y[t] : q[e] || q.block;
}
function He(e, t) {
  return $(e, t).waits === !0;
}
function Je(e, t) {
  const n = e === "block" && t ? f[t] : void 0;
  if (n?.ports?.length) {
    const r = n.ports.filter((s) => !s.direction || s.direction === "out");
    return r.length ? r.map(({ id: s, label: o }) => ({ id: s, label: o })) : [{ id: "", label: "" }];
  }
  return $(e, t).outPorts || [{ id: "", label: "" }];
}
function v(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function l(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return v(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return v(e);
}
function Ye(e, t) {
  if (e === t) return !0;
  const n = /* @__PURE__ */ new Set(["number", "integer"]);
  return n.has(e) && n.has(t) ? !0 : e === "any" || t === "any";
}
function le(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && typeof t[0] == "string" ? t[0] : e.properties && typeof e.properties == "object" ? "object" : "schema";
}
function L(e) {
  const t = l(e);
  if (!t) return "No schema";
  const n = le(t), r = v(t.properties) || {}, s = Object.keys(r);
  if (!s.length) return n;
  const o = s.slice(0, 3).join(", ");
  return `${n}: ${o}${s.length > 3 ? ` +${s.length - 3}` : ""}`;
}
function fe(e) {
  if (e)
    return e.kind === "start" ? e.config?.input_schema ?? e.output_schema : e.output_schema;
}
function de(e, t) {
  if (e)
    return e.kind === "finish" ? e.config?.output_schema ?? e.input_schema : e.kind === "error" ? e.config?.error_schema ?? e.input_schema : e.input_schema;
}
function Ge(e, t) {
  return !e || t != null ? !1 : e.kind === "block" || e.kind === "flow";
}
function pe(e, t, n = /* @__PURE__ */ new Set()) {
  const r = e.nodes[t.source_id], s = ue(r?.ref, t.source_port);
  if (s != null) return s;
  if (se(t.source_port)) return oe;
  if (r?.kind === "branch") {
    if (n.has(r.id)) return;
    n.add(r.id);
    const o = Object.values(e.edges).find((i) => i.target_id === r.id);
    return o ? pe(e, o, n) : void 0;
  }
  return fe(r);
}
function Qe(e, t) {
  if (!t || t.kind !== "finish") return null;
  const n = l(de(t)), r = n?.properties && typeof n.properties == "object" && !Array.isArray(n.properties) ? n.properties : {};
  if (!n || n.type !== "object" || Object.keys(r).length > 0) return null;
  const s = l(e);
  if (!s) return null;
  const o = s.properties && typeof s.properties == "object" && !Array.isArray(s.properties) ? s.properties : {};
  return s.type !== "object" || Object.keys(o).length > 0 ? s : null;
}
function Xe(e, t) {
  const n = new Map(t.filter((o) => !!o.ref).map((o) => [`${o.kind}:${o.ref}`, o])), r = new Map(t.filter((o) => !o.ref).map((o) => [String(o.kind), o]));
  let s = 0;
  for (const o of Object.values(e)) {
    const i = (o.ref ? n.get(`${o.kind}:${o.ref}`) : void 0) || r.get(String(o.kind));
    if (!i) continue;
    let a = !1;
    for (const c of ["input_schema", "output_schema", "config_schema"])
      i[c] !== void 0 && o[c] !== i[c] && (o[c] = i[c], a = !0);
    i.icon && o.icon !== i.icon && (o.icon = i.icon, a = !0), a && s++;
  }
  return s;
}
function he(e) {
  return !!(e && e.role !== "editor" && typeof e.picker == "string" && e.picker && e.picker !== "wc-schema-form");
}
function B(e) {
  return e?.config_schema;
}
function me(e, t = "ports") {
  const n = B(e);
  if (!n) return null;
  const r = [];
  for (const [k, j] of Object.entries(n))
    he(j) && r.push([k, j]);
  if (r.length === 0) return null;
  r.length > 1 && console.error(`${t}: port schema declares multiple picker fields`, r.map(([k]) => k));
  const [s, o] = r[0], i = typeof o.class == "string" ? o.class : "", a = typeof o.title == "string" ? o.title : "", c = typeof o.label == "string" ? o.label : void 0, u = typeof o.detail == "string" ? o.detail : "", A = typeof o.delete_endpoint == "string" ? o.delete_endpoint : "";
  return {
    key: s,
    tag: o.picker ?? "",
    threadClass: i,
    required: o.required !== !1,
    title: a,
    label: c,
    schema: { properties: { [s]: o } },
    detail: u,
    deleteEndpoint: A
  };
}
function Ze(e, t = "ports", n = !1) {
  const r = B(e);
  if (!r) return null;
  const s = n ? void 0 : me(e, t)?.key, o = {};
  for (const [i, a] of Object.entries(r))
    i !== s && (!n || a?.role === "editor") && (o[i] = a);
  return Object.keys(o).length ? { type: "object", properties: o } : null;
}
function be(e) {
  if (!e) return null;
  if (typeof e == "string")
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  return e;
}
function et(e) {
  const t = be(e);
  return !!(t && t.properties && Object.keys(t.properties).length);
}
function V(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function ye(e) {
  return [...e].sort((t, n) => n.version - t.version)[0] || null;
}
function we(e) {
  const t = V(e.params), n = V(t.interface), r = l(t.input_schema) || l(n.input_schema), s = l(t.output_schema) || l(n.output_schema);
  return r && s ? { input_schema: r, output_schema: s } : null;
}
function ge(e) {
  const t = e.published_interface || e.interface;
  if (!t) return null;
  const n = l(t.input_schema), r = l(t.output_schema);
  return n && r ? { input_schema: n, output_schema: r } : null;
}
function tt(e, t, n, r) {
  const s = ye(n), o = ge(e) || we(t), i = e.published_version || s?.version, a = !!o, c = e.has_draft_changes === !0;
  return {
    ...e,
    is_current: e.id === r,
    callable: a,
    published_version: i,
    has_draft_changes: c,
    input_schema: o?.input_schema,
    output_schema: o?.output_schema,
    input_summary: L(o?.input_schema),
    output_summary: L(o?.output_schema),
    trigger_label: "Declared input",
    leaf_count: o ? 1 : 0
  };
}
const rt = /* @__PURE__ */ W({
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
    const n = e, r = t, s = x(""), o = D(() => {
      const a = s.value.trim().toLowerCase();
      return a ? n.rows.filter((c) => n.matches(c, a)) : n.rows;
    });
    function i(a) {
      return n.isEmphasized?.(a) === !0;
    }
    return (a, c) => (d(), m("div", {
      class: p(e.rootClass)
    }, [
      b(h(J), {
        class: p(["wf-search", e.searchClass])
      }, {
        default: g(() => [
          b(h(Y), null, {
            default: g(() => [
              b(h(Z), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          b(h(G), {
            modelValue: s.value,
            "onUpdate:modelValue": c[0] || (c[0] = (u) => s.value = u),
            placeholder: e.placeholder,
            "aria-label": e.placeholder
          }, null, 8, ["modelValue", "placeholder", "aria-label"])
        ]),
        _: 1
      }, 8, ["class"]),
      E(a.$slots, "before-list"),
      e.loading ? (d(), m("div", {
        key: 0,
        class: p(e.noteClass)
      }, [
        b(h(X), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading Workflows"
        }),
        c[1] || (c[1] = U("span", null, "Loading Workflows…", -1))
      ], 2)) : e.error ? (d(), N(h(Q), {
        key: 1,
        class: p(e.errorClass),
        severity: "error",
        closable: !1
      }, {
        default: g(() => [
          T(F(e.error), 1)
        ]),
        _: 1
      }, 8, ["class"])) : (d(), m("div", {
        key: 2,
        class: p(e.listClass)
      }, [
        (d(!0), m(z, null, K(o.value, (u) => (d(), N(h(H), {
          key: u.id,
          type: "button",
          class: p([e.rowClass, e.rowExtraClass?.(u)]),
          severity: i(u) ? void 0 : "secondary",
          text: e.quietRows === !0,
          outlined: e.quietRows !== !0 && !i(u),
          disabled: e.isDisabled?.(u),
          onClick: (A) => r("select", u)
        }, {
          default: g(() => [
            E(a.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1032, ["class", "severity", "text", "outlined", "disabled", "onClick"]))), 128)),
        o.value.length ? M("", !0) : (d(), m("p", {
          key: 0,
          class: p(e.emptyClass)
        }, F(e.rows.length ? "No matching Workflows." : e.emptyMessage), 3))
      ], 2))
    ], 2));
  }
});
export {
  fe as A,
  Te as B,
  Ue as C,
  tt as D,
  be as E,
  ne as F,
  f as G,
  Me as H,
  ze as I,
  Ke as J,
  q as K,
  me as L,
  Ze as M,
  xe as N,
  Ie as O,
  Pe as P,
  Le as Q,
  Xe as R,
  et as S,
  He as T,
  R as U,
  rt as _,
  P as a,
  te as b,
  Ve as c,
  qe as d,
  Re as e,
  We as f,
  I as g,
  Fe as h,
  l as i,
  Be as j,
  $e as k,
  Oe as l,
  $ as m,
  re as n,
  Je as o,
  S as p,
  De as q,
  se as r,
  ee as s,
  Ye as t,
  pe as u,
  de as v,
  Ge as w,
  L as x,
  Qe as y,
  oe as z
};
