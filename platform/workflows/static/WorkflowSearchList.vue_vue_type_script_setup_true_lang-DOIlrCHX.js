import { api as y } from "@wippy-fe/proxy";
import { p as w, u as v, g as S, a as h, t as I, v as F, c as P, f as M } from "./node-policy-DPNYAcJ6.js";
import { defineComponent as U, ref as V, computed as D, openBlock as f, createElementBlock as m, normalizeClass as d, createVNode as g, unref as p, withCtx as _, renderSlot as $, createElementVNode as z, createBlock as E, createTextVNode as G, toDisplayString as O, Fragment as B, renderList as T, createCommentVNode as K } from "vue";
import J from "primevue/button";
import H from "primevue/iconfield";
import Y from "primevue/inputicon";
import Q from "primevue/inputtext";
import X from "primevue/message";
import Z from "primevue/progressspinner";
import { Icon as ee } from "@iconify/vue";
function te(e, t) {
  return e.toLowerCase() === t.toLowerCase();
}
function re(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const r of e) {
    const s = String(r ?? "").trim();
    s && (t.some((i) => te(i, s)) || t.push(s));
  }
  return t;
}
const ne = /* @__PURE__ */ new Set(["coral", "blue", "emerald", "amber", "violet", "slate"]);
function W(e) {
  const t = String(e ?? "slate").toLowerCase();
  return ne.has(t) ? t : "slate";
}
function C(e) {
  const t = h(e);
  return {
    id: String(t.id ?? ""),
    name: String(t.name ?? ""),
    color: W(t.color),
    sort_order: Number(t.sort_order ?? 0) || 0,
    workflow_count: Number(t.workflow_count ?? 0) || 0
  };
}
async function Ne() {
  const e = await S("/api/v1/workflow-groups");
  return {
    groups: (Array.isArray(e.groups) ? e.groups : []).map(C).filter((r) => r.id !== ""),
    ungrouped_count: Number(e.ungrouped_count ?? 0) || 0
  };
}
async function je(e, t = "coral") {
  const r = await w("/api/v1/workflow-groups", { name: e.trim(), color: t });
  return C(r.group);
}
async function Ie(e, t) {
  const { data: r } = await y.patch(`/api/v1/workflow-groups/${encodeURIComponent(e)}`, t), s = h(r);
  if (s.success === !1) throw new Error(v(s, "Could not update folder."));
  return C(s.group);
}
async function $e(e) {
  const { data: t } = await y.delete(`/api/v1/workflow-groups/${encodeURIComponent(e)}`), r = h(t);
  if (r.success === !1) throw new Error(v(r, "Could not delete folder."));
}
async function Ee(e, t) {
  const r = await w(`/api/v1/workflows/${encodeURIComponent(e)}/group`, { group_id: t });
  return r.group_id == null || r.group_id === "" ? null : String(r.group_id);
}
const oe = /* @__PURE__ */ new Set([
  "trigger",
  "agent",
  "condition",
  "tool",
  "review",
  "action",
  "subflow",
  "end"
]);
function se(e) {
  const t = h(e);
  if (!Array.isArray(t.nodes)) return null;
  const r = [];
  for (const i of t.nodes.slice(0, 12)) {
    const n = h(i), a = String(n.k ?? "action");
    r.push({
      id: String(n.id ?? `n${r.length + 1}`),
      k: oe.has(a) ? a : "action",
      l: String(n.l ?? "").slice(0, 40),
      x: Math.max(0, Math.min(100, Math.round(Number(n.x ?? 50) || 0))),
      y: Math.max(0, Math.min(100, Math.round(Number(n.y ?? 50) || 0)))
    });
  }
  const s = [];
  if (Array.isArray(t.edges))
    for (const i of t.edges.slice(0, 24)) {
      if (!Array.isArray(i) || i.length < 2) continue;
      const n = Number(i[0]), a = Number(i[1]);
      if (!Number.isInteger(n) || !Number.isInteger(a) || n < 0 || n >= r.length || a < 0 || a >= r.length) continue;
      const o = i[2];
      o === "true" || o === "false" || o === "error" ? s.push([n, a, o]) : s.push([n, a]);
    }
  return {
    n: Number(t.n ?? r.length) || r.length,
    e: Number(t.e ?? s.length) || s.length,
    nodes: r,
    edges: s
  };
}
async function q(e = {}) {
  const t = new URLSearchParams();
  e.id && t.set("id", e.id), e.filter === "published" && t.set("published", "true"), e.groupId && t.set("group_id", e.groupId);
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
  const s = await S(`/api/v1/workflows?${t}`);
  if (!Array.isArray(s.workflows)) throw new Error("The server returns no workflow page.");
  const i = s.workflows.map((o) => {
    const u = h(o.last_run);
    return {
      id: String(o.id || ""),
      title: String(o.title || "Untitled Workflow"),
      deleting_at: o.deleting_at == null ? void 0 : String(o.deleting_at),
      deletion_job_id: o.deletion_job_id == null ? void 0 : String(o.deletion_job_id),
      status: o.status != null ? String(o.status) : void 0,
      labels: re(o.labels),
      group_id: o.group_id != null && o.group_id !== "" ? String(o.group_id) : null,
      group_name: o.group_name != null ? String(o.group_name) : void 0,
      group_color: o.group_color != null ? W(o.group_color) : void 0,
      description: o.description != null ? String(o.description) : void 0,
      preview: se(o.preview),
      updated_at: o.updated_at != null ? String(o.updated_at) : void 0,
      node_count: o.node_count != null ? Number(o.node_count) : void 0,
      run_count: o.run_count != null ? Number(o.run_count) : void 0,
      head_seq: o.head_seq != null ? Number(o.head_seq) : void 0,
      interface: I(o.interface),
      published_version: o.published_version != null ? Number(o.published_version) : void 0,
      published_def_seq: o.published_def_seq != null ? Number(o.published_def_seq) : void 0,
      published_interface: I(o.published_interface),
      has_draft_changes: o.has_draft_changes === !0,
      parent_id: o.parent_id != null ? String(o.parent_id) : void 0,
      parent_name: o.parent_name != null ? String(o.parent_name) : void 0,
      breadcrumb: o.breadcrumb != null ? String(o.breadcrumb) : void 0,
      last_run: Object.keys(u).length ? {
        run_id: String(u.run_id || ""),
        status: String(u.status || ""),
        error: u.error != null ? String(u.error) : null,
        started_at: u.started_at != null ? String(u.started_at) : null,
        finished_at: u.finished_at != null ? String(u.finished_at) : null
      } : null
    };
  }), n = s.next_offset, a = e.offset ?? 0;
  if (n != null && (typeof n != "number" || !Number.isSafeInteger(n) || n <= a))
    throw new Error("The server returns an invalid workflow offset.");
  return { workflows: i, nextOffset: n ?? null };
}
async function Oe(e = {}) {
  if (e.singlePage)
    return (await q(e)).workflows;
  const t = [];
  let r = e.offset ?? 0;
  for (; r !== null; ) {
    const s = await q({ ...e, limit: e.limit ?? 100, offset: r });
    t.push(...s.workflows), r = s.nextOffset;
  }
  return t;
}
async function qe(e, t) {
  const r = await w("/api/v1/workflows", { title: e, parent_id: t || void 0 }), s = String(r.flow_id || "");
  if (!s) throw new Error("the server did not return a Workflow id");
  return s;
}
async function Re(e) {
  if (!e) return;
  const { data: t } = await y.delete(`/api/v1/workflows/${encodeURIComponent(e)}`);
  if (t && t.success === !1) throw new Error(String(t.error || "delete failed"));
}
async function xe(e) {
  const t = await S(`/api/v1/workflows/${encodeURIComponent(e)}/state`), r = t.state;
  return r && typeof r == "object" ? r : t;
}
function A(e) {
  return {
    events: Array.isArray(e.events) ? e.events : [],
    head_seq: Number(e.head_seq || 0),
    can_undo: e.can_undo === !0,
    can_redo: e.can_redo === !0
  };
}
async function We(e, t) {
  const r = { commands: t }, s = new TextEncoder().encode(JSON.stringify(r)).byteLength < 60 * 1024, { data: i } = await y.post(`/api/v1/workflows/${encodeURIComponent(e)}/apply`, r, {
    adapter: "fetch",
    fetchOptions: { keepalive: s }
  });
  if (i && i.success === !1) throw new Error(v(i, "request failed"));
  return A(i);
}
async function Le(e) {
  const t = await w(`/api/v1/workflows/${encodeURIComponent(e)}/undo`, {});
  return A(t);
}
async function Fe(e) {
  const t = await w(`/api/v1/workflows/${encodeURIComponent(e)}/redo`, {});
  return A(t);
}
function k(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function c(e) {
  if (typeof e == "string") {
    const t = e.trim();
    if (!t) return null;
    try {
      return k(JSON.parse(t));
    } catch {
      return null;
    }
  }
  return k(e);
}
function Pe(e, t) {
  if (e === t) return !0;
  const r = /* @__PURE__ */ new Set(["number", "integer"]);
  return r.has(e) && r.has(t) ? !0 : e === "any" || t === "any";
}
function ie(e) {
  const t = e.type;
  return typeof t == "string" && t ? t : Array.isArray(t) && typeof t[0] == "string" ? t[0] : e.properties && typeof e.properties == "object" ? "object" : "schema";
}
function R(e) {
  const t = c(e);
  if (!t) return "No schema";
  const r = ie(t), s = k(t.properties) || {}, i = Object.keys(s);
  if (!i.length) return r;
  const n = i.slice(0, 3).join(", ");
  return `${r}: ${n}${i.length > 3 ? ` +${i.length - 3}` : ""}`;
}
function ae(e) {
  if (e)
    return e.kind === "start" ? e.config?.input_schema ?? e.output_schema : e.output_schema;
}
function ue(e, t) {
  if (e)
    return e.kind === "finish" ? e.config?.output_schema ?? e.input_schema : e.kind === "error" ? e.config?.error_schema ?? e.input_schema : e.input_schema;
}
function Me(e, t) {
  return !e || t != null ? !1 : e.kind === "block" || e.kind === "flow";
}
function le(e, t, r = /* @__PURE__ */ new Set()) {
  const s = e.nodes[t.source_id], i = F(s?.ref, t.source_port);
  if (i != null) return i;
  if (P(t.source_port)) return M;
  if (s?.kind === "branch") {
    if (r.has(s.id)) return;
    r.add(s.id);
    const n = Object.values(e.edges).find((a) => a.target_id === s.id);
    return n ? le(e, n, r) : void 0;
  }
  return ae(s);
}
function Ue(e, t) {
  if (!t || t.kind !== "finish") return null;
  const r = c(ue(t)), s = r?.properties && typeof r.properties == "object" && !Array.isArray(r.properties) ? r.properties : {};
  if (!r || r.type !== "object" || Object.keys(s).length > 0) return null;
  const i = c(e);
  if (!i) return null;
  const n = i.properties && typeof i.properties == "object" && !Array.isArray(i.properties) ? i.properties : {};
  return i.type !== "object" || Object.keys(n).length > 0 ? i : null;
}
function Ve(e, t) {
  const r = new Map(t.filter((n) => !!n.ref).map((n) => [`${n.kind}:${n.ref}`, n])), s = new Map(t.filter((n) => !n.ref).map((n) => [String(n.kind), n]));
  let i = 0;
  for (const n of Object.values(e)) {
    const a = (n.ref ? r.get(`${n.kind}:${n.ref}`) : void 0) || s.get(String(n.kind));
    if (!a) continue;
    let o = !1;
    for (const u of ["input_schema", "output_schema", "config_schema"])
      a[u] !== void 0 && n[u] !== a[u] && (n[u] = a[u], o = !0);
    a.icon && n.icon !== a.icon && (n.icon = a.icon, o = !0), o && i++;
  }
  return i;
}
function ce(e) {
  return !!(e && e.role !== "editor" && typeof e.picker == "string" && e.picker && e.picker !== "wc-schema-form");
}
function L(e) {
  return e?.config_schema;
}
function fe(e, t = "ports") {
  const r = L(e);
  if (!r) return null;
  const s = [];
  for (const [b, j] of Object.entries(r))
    ce(j) && s.push([b, j]);
  if (s.length === 0) return null;
  s.length > 1 && console.error(`${t}: port schema declares multiple picker fields`, s.map(([b]) => b));
  const [i, n] = s[0], a = typeof n.class == "string" ? n.class : "", o = typeof n.title == "string" ? n.title : "", u = typeof n.label == "string" ? n.label : void 0, l = typeof n.detail == "string" ? n.detail : "", N = typeof n.delete_endpoint == "string" ? n.delete_endpoint : "";
  return {
    key: i,
    tag: n.picker ?? "",
    threadClass: a,
    required: n.required !== !1,
    title: o,
    label: u,
    schema: { properties: { [i]: n } },
    detail: l,
    deleteEndpoint: N
  };
}
function De(e, t = "ports", r = !1) {
  const s = L(e);
  if (!s) return null;
  const i = r ? void 0 : fe(e, t)?.key, n = {};
  for (const [a, o] of Object.entries(s))
    a !== i && (!r || o?.role === "editor") && (n[a] = o);
  return Object.keys(n).length ? { type: "object", properties: n } : null;
}
function de(e) {
  if (!e) return null;
  if (typeof e == "string")
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  return e;
}
function ze(e) {
  const t = de(e);
  return !!(t && t.properties && Object.keys(t.properties).length);
}
function x(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function pe(e) {
  return [...e].sort((t, r) => r.version - t.version)[0] || null;
}
function he(e) {
  const t = x(e.params), r = x(t.interface), s = c(t.input_schema) || c(r.input_schema), i = c(t.output_schema) || c(r.output_schema);
  return s && i ? { input_schema: s, output_schema: i } : null;
}
function me(e) {
  const t = e.published_interface || e.interface;
  if (!t) return null;
  const r = c(t.input_schema), s = c(t.output_schema);
  return r && s ? { input_schema: r, output_schema: s } : null;
}
function Ge(e, t, r, s) {
  const i = pe(r), n = me(e) || he(t), a = e.published_version || i?.version, o = !!n, u = e.has_draft_changes === !0;
  return {
    ...e,
    is_current: e.id === s,
    callable: o,
    published_version: a,
    has_draft_changes: u,
    input_schema: n?.input_schema,
    output_schema: n?.output_schema,
    input_summary: R(n?.input_schema),
    output_summary: R(n?.output_schema),
    trigger_label: "Declared input",
    leaf_count: n ? 1 : 0
  };
}
const Be = /* @__PURE__ */ U({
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
    const r = e, s = t, i = V(""), n = D(() => {
      const o = i.value.trim().toLowerCase();
      return o ? r.rows.filter((u) => r.matches(u, o)) : r.rows;
    });
    function a(o) {
      return r.isEmphasized?.(o) === !0;
    }
    return (o, u) => (f(), m("div", {
      class: d(e.rootClass)
    }, [
      g(p(H), {
        class: d(["wf-search", e.searchClass])
      }, {
        default: _(() => [
          g(p(Y), null, {
            default: _(() => [
              g(p(ee), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          g(p(Q), {
            modelValue: i.value,
            "onUpdate:modelValue": u[0] || (u[0] = (l) => i.value = l),
            placeholder: e.placeholder,
            "aria-label": e.placeholder
          }, null, 8, ["modelValue", "placeholder", "aria-label"])
        ]),
        _: 1
      }, 8, ["class"]),
      $(o.$slots, "before-list"),
      e.loading ? (f(), m("div", {
        key: 0,
        class: d(e.noteClass)
      }, [
        g(p(Z), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading Workflows"
        }),
        u[1] || (u[1] = z("span", null, "Loading Workflows…", -1))
      ], 2)) : e.error ? (f(), E(p(X), {
        key: 1,
        class: d(e.errorClass),
        severity: "error",
        closable: !1
      }, {
        default: _(() => [
          G(O(e.error), 1)
        ]),
        _: 1
      }, 8, ["class"])) : (f(), m("div", {
        key: 2,
        class: d(e.listClass)
      }, [
        (f(!0), m(B, null, T(n.value, (l) => (f(), E(p(J), {
          key: l.id,
          type: "button",
          class: d([e.rowClass, e.rowExtraClass?.(l)]),
          severity: a(l) ? void 0 : "secondary",
          text: e.quietRows === !0,
          outlined: e.quietRows !== !0 && !a(l),
          disabled: e.isDisabled?.(l),
          onClick: (N) => s("select", l)
        }, {
          default: _(() => [
            $(o.$slots, "row", { item: l })
          ]),
          _: 2
        }, 1032, ["class", "severity", "text", "outlined", "disabled", "onClick"]))), 128)),
        n.value.length ? K("", !0) : (f(), m("p", {
          key: 0,
          class: d(e.emptyClass)
        }, O(e.rows.length ? "No matching Workflows." : e.emptyMessage), 3))
      ], 2))
    ], 2));
  }
});
export {
  xe as A,
  ze as B,
  Be as _,
  Ee as a,
  Ne as b,
  je as c,
  $e as d,
  Re as e,
  We as f,
  qe as g,
  R as h,
  c as i,
  le as j,
  ue as k,
  Oe as l,
  Me as m,
  re as n,
  Ue as o,
  ae as p,
  Ge as q,
  de as r,
  te as s,
  Pe as t,
  Ie as u,
  fe as v,
  De as w,
  Ve as x,
  Le as y,
  Fe as z
};
