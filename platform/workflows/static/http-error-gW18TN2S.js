import { g as f, p as x } from "./node-policy-DcdNhzA3.js";
import { defineComponent as C, computed as w, ref as g, openBlock as _, createBlock as b, unref as u, withCtx as l, createElementBlock as R, Fragment as N, createElementVNode as c, toDisplayString as m, createVNode as y, createCommentVNode as I } from "vue";
import k from "primevue/button";
import $ from "primevue/panel";
import { Icon as v } from "@iconify/vue";
import { q as U, t as E } from "./run-overlay-OCHXO_S7.js";
function j(t, e) {
  if (typeof t == "string" && String(e || "").includes("json"))
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  return t;
}
function q(t) {
  return t.map((e) => ({
    data_id: String(e.data_id || ""),
    node_id: String(e.node_id || ""),
    type: String(e.type || e.data_type || ""),
    content: j(e.content, e.content_type),
    ...e.data_unavailable === !0 ? { data_unavailable: !0 } : {},
    content_type: e.content_type != null ? String(e.content_type) : void 0,
    discriminator: e.discriminator != null ? String(e.discriminator) : void 0,
    created_at: e.created_at != null ? String(e.created_at) : void 0
  }));
}
async function K(t, e = 20) {
  const n = await f(`/api/v1/workflows/${encodeURIComponent(t)}/runs?limit=${e}`);
  return (Array.isArray(n.runs) ? n.runs : []).map(A);
}
async function Q(t, e) {
  const n = await f(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}`), o = A(n.run || {}), r = (Array.isArray(n.nodes) ? n.nodes : []).map((i) => ({
    engine_node_id: String(i.engine_node_id || ""),
    parent_engine_node_id: i.parent_engine_node_id != null ? String(i.parent_engine_node_id) : void 0,
    def_node_id: String(i.def_node_id || ""),
    type: String(i.type || ""),
    status: String(i.status || ""),
    title: String(i.title || "")
  })), d = n.input && typeof n.input == "object" && !Array.isArray(n.input) ? n.input : void 0;
  return { run: o, input: d, errorRouted: n.error_routed === !0, nodes: r, execution: D(n.execution) };
}
async function X(t, e, n = 100, o = 0) {
  const r = Math.max(1, Math.min(200, n)), d = Math.max(0, o), i = await f(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/events?limit=${r}&offset=${d}`), a = i.timeline && typeof i.timeline == "object" ? i.timeline : {};
  return {
    events: (Array.isArray(a.events) ? a.events : []).map((s) => ({
      seq: Number(s.seq || 0),
      occurred_at: s.occurred_at != null ? String(s.occurred_at) : void 0,
      source: String(s.source || "engine"),
      type: String(s.type || "event"),
      engine_node_id: s.engine_node_id != null ? String(s.engine_node_id) : void 0,
      ...s.raw !== void 0 ? { raw: s.raw } : {}
    })),
    count: Number(a.count || 0),
    limit: Number(a.limit || r),
    offset: Number(a.offset || d),
    next_offset: a.next_offset != null ? Number(a.next_offset) : null
  };
}
async function Y(t, e) {
  const n = await f(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/export`);
  if (n.export === void 0) throw new Error("the server did not return a run export");
  return n.export;
}
async function Z(t, e, n) {
  if (!t || !e || !n) return [];
  const o = await f(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/nodes/${encodeURIComponent(n)}/data`), r = Array.isArray(o.data) ? o.data : [];
  return q(r);
}
function A(t) {
  const e = L(t), n = t.automation_ref == null ? void 0 : W(t.automation_ref);
  return {
    run_id: String(t.run_id || ""),
    ...e,
    ...n ? { automation_ref: n } : {},
    origin: t.origin != null ? String(t.origin) : void 0,
    status: String(t.status || "pending"),
    error: t.error != null ? String(t.error) : null,
    started_at: t.started_at != null ? String(t.started_at) : null,
    finished_at: t.finished_at != null ? String(t.finished_at) : null,
    ...t.step_data_retention_days != null ? { step_data_retention_days: Number(t.step_data_retention_days) } : {},
    ...t.output !== void 0 ? { output: t.output } : {},
    dataflow_id: t.dataflow_id != null ? String(t.dataflow_id) : void 0,
    ...t.dataflow_status != null ? { dataflow_status: String(t.dataflow_status) } : {}
  };
}
function B(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = typeof e.id == "string" ? e.id : "", o = Number(e.version);
  if (e.kind !== "flow" || !n || !Number.isInteger(o) || o < 1)
    throw new Error("the server returned an invalid Workflow reference");
  return { kind: "flow", id: n, version: o };
}
function P(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = typeof e.id == "string" ? e.id : "", o = Number(e.def_seq);
  if (e.kind !== "flow" || !n || !Number.isInteger(o) || o < 0)
    throw new Error("the server returned an invalid Workflow draft reference");
  return { kind: "flow", id: n, def_seq: o };
}
function W(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = typeof e.id == "string" ? e.id : "", o = Number(e.revision);
  if (e.kind !== "automation" || !n || !Number.isInteger(o) || o < 1)
    throw new Error("the server returned an invalid Automation reference");
  return { kind: "automation", id: n, revision: o };
}
function L(t) {
  if (t.flow_ref != null && t.draft_ref == null) return { flow_ref: B(t.flow_ref) };
  if (t.draft_ref != null && t.flow_ref == null) return { draft_ref: P(t.draft_ref) };
  throw new Error("the server must return exactly one Workflow run reference");
}
function D(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = e.process && typeof e.process == "object" && !Array.isArray(e.process) ? e.process : null;
  return {
    dataflow_id: e.dataflow_id != null ? String(e.dataflow_id) : void 0,
    parent_dataflow_id: e.parent_dataflow_id != null ? String(e.parent_dataflow_id) : void 0,
    ...n ? { process: {
      id: n.id != null ? String(n.id) : void 0,
      host: n.host != null ? String(n.host) : void 0,
      pid: n.pid != null ? String(n.pid) : void 0
    } } : {}
  };
}
async function tt(t, e = {}) {
  const n = {};
  e.input !== void 0 && (n.input = e.input);
  const o = await x(`/api/v1/workflows/${encodeURIComponent(t)}/simulate`, n), r = String(o.run_id || "");
  if (!r) throw new Error("the server did not return a run id");
  return r;
}
async function et(t, e, n = {}) {
  if (!Number.isInteger(e) || e < 1) throw new Error("a published Workflow version is required");
  const o = await x(`/api/v1/workflows/${encodeURIComponent(t)}/run`, { version: e, input: n }), r = String(o.run_id || "");
  if (!r) throw new Error("the server did not return a run id");
  return r;
}
const M = { class: "wf-payload-title" }, T = ["source"], V = { class: "wf-run-output wf-mono" }, nt = /* @__PURE__ */ C({
  __name: "RunPayload",
  props: {
    value: {},
    label: {},
    icon: { default: "tabler:code" },
    open: { type: Boolean, default: !0 },
    maxLines: { default: 40 }
  },
  setup(t) {
    const e = t, n = w(() => typeof e.value == "string"), o = w(() => U(e.value)), r = w(() => E(o.value, e.maxLines)), d = g(!e.open), i = g(!1), a = g(!1);
    async function h() {
      try {
        await navigator.clipboard.writeText(o.value), a.value = !0, setTimeout(() => {
          a.value = !1;
        }, 1400);
      } catch {
      }
    }
    return (s, p) => (_(), b(u($), {
      collapsed: d.value,
      "onUpdate:collapsed": p[1] || (p[1] = (S) => d.value = S),
      class: "wf-payload",
      toggleable: ""
    }, {
      header: l(() => [
        c("span", M, [
          y(u(v), {
            icon: t.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          c("span", null, m(t.label), 1)
        ])
      ]),
      icons: l(() => [
        y(u(k), {
          class: "wf-payload-copy",
          severity: "secondary",
          outlined: "",
          size: "small",
          title: a.value ? "Copied" : "Copy to clipboard",
          onClick: h
        }, {
          default: l(() => [
            y(u(v), {
              icon: a.value ? "tabler:check" : "tabler:copy",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("span", null, m(a.value ? "Copied" : "Copy"), 1)
          ]),
          _: 1
        }, 8, ["title"])
      ]),
      default: l(() => [
        n.value ? (_(), R("wc-render-markdown", {
          key: 0,
          class: "wf-run-md",
          source: String(t.value)
        }, null, 8, T)) : (_(), R(N, { key: 1 }, [
          c("pre", V, m(i.value || !r.value.truncated ? o.value : r.value.preview), 1),
          r.value.truncated ? (_(), b(u(k), {
            key: 0,
            class: "wf-payload-more",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: p[0] || (p[0] = (S) => i.value = !i.value)
          }, {
            default: l(() => [
              y(u(v), {
                icon: i.value ? "tabler:chevrons-up" : "tabler:chevrons-down",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              c("span", null, m(i.value ? "Show less" : `Show ${r.value.hiddenLines} more lines`), 1)
            ]),
            _: 1
          })) : I("", !0)
        ], 64))
      ]),
      _: 1
    }, 8, ["collapsed"]));
  }
});
function ot(t) {
  const e = t;
  return Number(e?.response?.status ?? e?.status ?? 0);
}
export {
  nt as _,
  X as a,
  Z as b,
  et as c,
  Y as e,
  Q as g,
  ot as h,
  K as l,
  tt as s
};
