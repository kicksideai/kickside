import { api as $ } from "@wippy-fe/proxy";
import { g as E, p as g, a as F, t as S, u as I, v as R, e as L, f as x } from "./node-policy-DcdNhzA3.js";
import { defineComponent as P, ref as W, computed as V, openBlock as d, createElementBlock as h, normalizeClass as f, createVNode as m, unref as p, withCtx as y, renderSlot as C, createElementVNode as D, createBlock as j, createTextVNode as U, toDisplayString as A, Fragment as z, renderList as M, createCommentVNode as B } from "vue";
import T from "primevue/button";
import J from "primevue/iconfield";
import K from "primevue/inputicon";
import H from "primevue/inputtext";
import Y from "primevue/message";
import G from "primevue/progressspinner";
import { Icon as Q } from "@iconify/vue";
function X(e, n) {
  return e.toLowerCase() === n.toLowerCase();
}
function Z(e) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const s of e) {
    const t = String(s ?? "").trim();
    t && (n.some((o) => X(o, t)) || n.push(t));
  }
  return n;
}
async function we(e = {}) {
  const n = [];
  let s = 0;
  do {
    const t = new URLSearchParams();
    e.filter === "published" && t.set("published", "true"), t.set("fields", "labels,head_seq,interface,published_interface,published_def_seq,has_draft_changes,parent_id,parent_name,breadcrumb,last_run,node_count,run_count"), t.set("limit", "100"), t.set("offset", String(s));
    const o = await E(`/api/v1/workflows?${t}`);
    if (!Array.isArray(o.workflows)) throw new Error("The server returns no workflow page.");
    n.push(...o.workflows);
    const r = o.next_offset;
    if (r != null && (typeof r != "number" || !Number.isSafeInteger(r) || r <= s))
      throw new Error("The server returns an invalid workflow offset.");
    s = r ?? void 0;
  } while (s !== void 0);
  return n.map((t) => {
    const o = F(t.last_run);
    return {
      id: String(t.id || ""),
      title: String(t.title || "Untitled Workflow"),
      deleting_at: t.deleting_at == null ? void 0 : String(t.deleting_at),
      deletion_job_id: t.deletion_job_id == null ? void 0 : String(t.deletion_job_id),
      status: t.status != null ? String(t.status) : void 0,
      labels: Z(t.labels),
      updated_at: t.updated_at != null ? String(t.updated_at) : void 0,
      node_count: t.node_count != null ? Number(t.node_count) : void 0,
      run_count: t.run_count != null ? Number(t.run_count) : void 0,
      head_seq: t.head_seq != null ? Number(t.head_seq) : void 0,
      interface: S(t.interface),
      published_version: t.published_version != null ? Number(t.published_version) : void 0,
      published_def_seq: t.published_def_seq != null ? Number(t.published_def_seq) : void 0,
      published_interface: S(t.published_interface),
      has_draft_changes: t.has_draft_changes === !0,
      // Placement is present only on placed, actor-readable rows; a root or access-filtered
      // parent leaves all three absent (never a fabricated location).
      parent_id: t.parent_id != null ? String(t.parent_id) : void 0,
      parent_name: t.parent_name != null ? String(t.parent_name) : void 0,
      breadcrumb: t.breadcrumb != null ? String(t.breadcrumb) : void 0,
      last_run: Object.keys(o).length ? {
        run_id: String(o.run_id || ""),
        status: String(o.status || ""),
        error: o.error != null ? String(o.error) : null,
        started_at: o.started_at != null ? String(o.started_at) : null,
        finished_at: o.finished_at != null ? String(o.finished_at) : null
      } : null
    };
  });
}
async function ke(e, n) {
  const s = await g("/api/v1/workflows", { title: e, parent_id: n || void 0 }), t = String(s.flow_id || "");
  if (!t) throw new Error("the server did not return a Workflow id");
  return t;
}
async function ve(e) {
  if (!e) return;
  const { data: n } = await $.delete(`/api/v1/workflows/${encodeURIComponent(e)}`);
  if (n && n.success === !1) throw new Error(String(n.error || "delete failed"));
}
async function Se(e) {
  const n = await E(`/api/v1/workflows/${encodeURIComponent(e)}/state`), s = n.state;
  return s && typeof s == "object" ? s : n;
}
function w(e) {
  return {
    events: Array.isArray(e.events) ? e.events : [],
    head_seq: Number(e.head_seq || 0),
    can_undo: e.can_undo === !0,
    can_redo: e.can_redo === !0
  };
}
async function Ce(e, n) {
  const s = { commands: n }, t = new TextEncoder().encode(JSON.stringify(s)).byteLength < 60 * 1024, { data: o } = await $.post(`/api/v1/workflows/${encodeURIComponent(e)}/apply`, s, {
    adapter: "fetch",
    fetchOptions: { keepalive: t }
  });
  if (o && o.success === !1) throw new Error(I(o, "request failed"));
  return w(o);
}
async function je(e) {
  const n = await g(`/api/v1/workflows/${encodeURIComponent(e)}/undo`, {});
  return w(n);
}
async function Ae(e) {
  const n = await g(`/api/v1/workflows/${encodeURIComponent(e)}/redo`, {});
  return w(n);
}
function b(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function c(e) {
  if (typeof e == "string") {
    const n = e.trim();
    if (!n) return null;
    try {
      return b(JSON.parse(n));
    } catch {
      return null;
    }
  }
  return b(e);
}
function qe(e, n) {
  if (e === n) return !0;
  const s = /* @__PURE__ */ new Set(["number", "integer"]);
  return s.has(e) && s.has(n) ? !0 : e === "any" || n === "any";
}
function ee(e) {
  const n = e.type;
  return typeof n == "string" && n ? n : Array.isArray(n) && typeof n[0] == "string" ? n[0] : e.properties && typeof e.properties == "object" ? "object" : "schema";
}
function q(e) {
  const n = c(e);
  if (!n) return "No schema";
  const s = ee(n), t = b(n.properties) || {}, o = Object.keys(t);
  if (!o.length) return s;
  const r = o.slice(0, 3).join(", ");
  return `${s}: ${r}${o.length > 3 ? ` +${o.length - 3}` : ""}`;
}
function te(e) {
  if (e)
    return e.kind === "start" ? e.config?.input_schema ?? e.output_schema : e.output_schema;
}
function ne(e, n) {
  if (e)
    return e.kind === "finish" ? e.config?.output_schema ?? e.input_schema : e.kind === "error" ? e.config?.error_schema ?? e.input_schema : e.input_schema;
}
function Ne(e, n) {
  return !e || n != null ? !1 : e.kind === "block" || e.kind === "flow";
}
function re(e, n, s = /* @__PURE__ */ new Set()) {
  const t = e.nodes[n.source_id], o = R(t?.ref, n.source_port);
  if (o != null) return o;
  if (L(n.source_port)) return x;
  if (t?.kind === "branch") {
    if (s.has(t.id)) return;
    s.add(t.id);
    const r = Object.values(e.edges).find((i) => i.target_id === t.id);
    return r ? re(e, r, s) : void 0;
  }
  return te(t);
}
function $e(e, n) {
  if (!n || n.kind !== "finish") return null;
  const s = c(ne(n)), t = s?.properties && typeof s.properties == "object" && !Array.isArray(s.properties) ? s.properties : {};
  if (!s || s.type !== "object" || Object.keys(t).length > 0) return null;
  const o = c(e);
  if (!o) return null;
  const r = o.properties && typeof o.properties == "object" && !Array.isArray(o.properties) ? o.properties : {};
  return o.type !== "object" || Object.keys(r).length > 0 ? o : null;
}
function Ee(e, n) {
  const s = new Map(n.filter((r) => !!r.ref).map((r) => [`${r.kind}:${r.ref}`, r])), t = new Map(n.filter((r) => !r.ref).map((r) => [String(r.kind), r]));
  let o = 0;
  for (const r of Object.values(e)) {
    const i = (r.ref ? s.get(`${r.kind}:${r.ref}`) : void 0) || t.get(String(r.kind));
    if (!i) continue;
    let a = !1;
    for (const l of ["input_schema", "output_schema", "config_schema"])
      i[l] !== void 0 && r[l] !== i[l] && (r[l] = i[l], a = !0);
    i.icon && r.icon !== i.icon && (r.icon = i.icon, a = !0), a && o++;
  }
  return o;
}
function se(e) {
  return !!(e && e.role !== "editor" && typeof e.picker == "string" && e.picker && e.picker !== "wc-schema-form");
}
function O(e) {
  return e?.config_schema;
}
function oe(e, n = "ports") {
  const s = O(e);
  if (!s) return null;
  const t = [];
  for (const [_, v] of Object.entries(s))
    se(v) && t.push([_, v]);
  if (t.length === 0) return null;
  t.length > 1 && console.error(`${n}: port schema declares multiple picker fields`, t.map(([_]) => _));
  const [o, r] = t[0], i = typeof r.class == "string" ? r.class : "", a = typeof r.title == "string" ? r.title : "", l = typeof r.label == "string" ? r.label : void 0, u = typeof r.detail == "string" ? r.detail : "", k = typeof r.delete_endpoint == "string" ? r.delete_endpoint : "";
  return {
    key: o,
    tag: r.picker ?? "",
    threadClass: i,
    required: r.required !== !1,
    title: a,
    label: l,
    schema: { properties: { [o]: r } },
    detail: u,
    deleteEndpoint: k
  };
}
function Oe(e, n = "ports", s = !1) {
  const t = O(e);
  if (!t) return null;
  const o = s ? void 0 : oe(e, n)?.key, r = {};
  for (const [i, a] of Object.entries(t))
    i !== o && (!s || a?.role === "editor") && (r[i] = a);
  return Object.keys(r).length ? { type: "object", properties: r } : null;
}
function ie(e) {
  if (!e) return null;
  if (typeof e == "string")
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  return e;
}
function Fe(e) {
  const n = ie(e);
  return !!(n && n.properties && Object.keys(n.properties).length);
}
function N(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function ae(e) {
  return [...e].sort((n, s) => s.version - n.version)[0] || null;
}
function le(e) {
  const n = N(e.params), s = N(n.interface), t = c(n.input_schema) || c(s.input_schema), o = c(n.output_schema) || c(s.output_schema);
  return t && o ? { input_schema: t, output_schema: o } : null;
}
function ue(e) {
  const n = e.published_interface || e.interface;
  if (!n) return null;
  const s = c(n.input_schema), t = c(n.output_schema);
  return s && t ? { input_schema: s, output_schema: t } : null;
}
function Ie(e, n, s, t) {
  const o = ae(s), r = ue(e) || le(n), i = e.published_version || o?.version, a = !!r, l = e.has_draft_changes === !0;
  return {
    ...e,
    is_current: e.id === t,
    callable: a,
    published_version: i,
    has_draft_changes: l,
    input_schema: r?.input_schema,
    output_schema: r?.output_schema,
    input_summary: q(r?.input_schema),
    output_summary: q(r?.output_schema),
    trigger_label: "Declared input",
    leaf_count: r ? 1 : 0
  };
}
const Re = /* @__PURE__ */ P({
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
  setup(e, { emit: n }) {
    const s = e, t = n, o = W(""), r = V(() => {
      const a = o.value.trim().toLowerCase();
      return a ? s.rows.filter((l) => s.matches(l, a)) : s.rows;
    });
    function i(a) {
      return s.isEmphasized?.(a) === !0;
    }
    return (a, l) => (d(), h("div", {
      class: f(e.rootClass)
    }, [
      m(p(J), {
        class: f(["wf-search", e.searchClass])
      }, {
        default: y(() => [
          m(p(K), null, {
            default: y(() => [
              m(p(Q), {
                icon: "tabler:search",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          m(p(H), {
            modelValue: o.value,
            "onUpdate:modelValue": l[0] || (l[0] = (u) => o.value = u),
            placeholder: e.placeholder,
            "aria-label": e.placeholder
          }, null, 8, ["modelValue", "placeholder", "aria-label"])
        ]),
        _: 1
      }, 8, ["class"]),
      C(a.$slots, "before-list"),
      e.loading ? (d(), h("div", {
        key: 0,
        class: f(e.noteClass)
      }, [
        m(p(G), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading Workflows"
        }),
        l[1] || (l[1] = D("span", null, "Loading Workflows…", -1))
      ], 2)) : e.error ? (d(), j(p(Y), {
        key: 1,
        class: f(e.errorClass),
        severity: "error",
        closable: !1
      }, {
        default: y(() => [
          U(A(e.error), 1)
        ]),
        _: 1
      }, 8, ["class"])) : (d(), h("div", {
        key: 2,
        class: f(e.listClass)
      }, [
        (d(!0), h(z, null, M(r.value, (u) => (d(), j(p(T), {
          key: u.id,
          type: "button",
          class: f([e.rowClass, e.rowExtraClass?.(u)]),
          severity: i(u) ? void 0 : "secondary",
          text: e.quietRows === !0,
          outlined: e.quietRows !== !0 && !i(u),
          disabled: e.isDisabled?.(u),
          onClick: (k) => t("select", u)
        }, {
          default: y(() => [
            C(a.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1032, ["class", "severity", "text", "outlined", "disabled", "onClick"]))), 128)),
        r.value.length ? B("", !0) : (d(), h("p", {
          key: 0,
          class: f(e.emptyClass)
        }, A(e.rows.length ? "No matching Workflows." : e.emptyMessage), 3))
      ], 2))
    ], 2));
  }
});
export {
  Re as _,
  Ce as a,
  c as b,
  ke as c,
  ve as d,
  re as e,
  ne as f,
  Ne as g,
  q as h,
  $e as i,
  te as j,
  Ie as k,
  we as l,
  oe as m,
  Z as n,
  Oe as o,
  ie as p,
  Se as q,
  Ae as r,
  X as s,
  qe as t,
  je as u,
  Ee as v,
  Fe as w
};
