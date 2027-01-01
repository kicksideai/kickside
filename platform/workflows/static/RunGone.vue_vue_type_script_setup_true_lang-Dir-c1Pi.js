import { g, p as C } from "./node-policy-DPNYAcJ6.js";
import { defineComponent as S, computed as w, openBlock as c, createElementBlock as p, Fragment as N, renderList as A, normalizeClass as I, toDisplayString as _, ref as v, createBlock as k, unref as l, withCtx as m, createVNode as y, createElementVNode as f, createCommentVNode as E, renderSlot as U } from "vue";
import R from "primevue/button";
import j from "primevue/panel";
import { Icon as x } from "@iconify/vue";
import { v as T, w as W, x as q, R as P } from "./run-gone-BgAa8l9C.js";
function B(t, e) {
  if (typeof t == "string" && String(e || "").includes("json"))
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  return t;
}
function L(t) {
  return t.map((e) => ({
    data_id: String(e.data_id || ""),
    node_id: String(e.node_id || ""),
    type: String(e.type || e.data_type || ""),
    content: B(e.content, e.content_type),
    ...e.data_unavailable === !0 ? { data_unavailable: !0 } : {},
    content_type: e.content_type != null ? String(e.content_type) : void 0,
    discriminator: e.discriminator != null ? String(e.discriminator) : void 0,
    created_at: e.created_at != null ? String(e.created_at) : void 0
  }));
}
async function it(t, e = 20) {
  const n = await g(`/api/v1/workflows/${encodeURIComponent(t)}/runs?limit=${e}`);
  return (Array.isArray(n.runs) ? n.runs : []).map($);
}
async function at(t, e) {
  const n = await g(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}`), r = $(n.run || {}), i = (Array.isArray(n.nodes) ? n.nodes : []).map((o) => ({
    engine_node_id: String(o.engine_node_id || ""),
    parent_engine_node_id: o.parent_engine_node_id != null ? String(o.parent_engine_node_id) : void 0,
    def_node_id: String(o.def_node_id || ""),
    type: String(o.type || ""),
    status: String(o.status || ""),
    title: String(o.title || ""),
    ...o.created_at != null ? { created_at: String(o.created_at) } : {},
    ...o.updated_at != null ? { updated_at: String(o.updated_at) } : {},
    ...o.started_at != null ? { started_at: String(o.started_at) } : {},
    ...o.finished_at != null ? { finished_at: String(o.finished_at) } : {},
    ...typeof o.duration_ms == "number" && Number.isFinite(o.duration_ms) ? { duration_ms: o.duration_ms } : {},
    ...typeof o.answer_route == "string" && o.answer_route ? { answer_route: o.answer_route } : {}
  })), d = n.input && typeof n.input == "object" && !Array.isArray(n.input) ? n.input : void 0;
  return { run: r, input: d, errorRouted: n.error_routed === !0, nodes: i, execution: G(n.execution) };
}
async function st(t, e, n = 100, r = 0) {
  const i = Math.max(1, Math.min(200, n)), d = Math.max(0, r), o = await g(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/events?limit=${i}&offset=${d}`), a = o.timeline && typeof o.timeline == "object" ? o.timeline : {};
  return {
    events: (Array.isArray(a.events) ? a.events : []).map((u) => ({
      seq: Number(u.seq || 0),
      occurred_at: u.occurred_at != null ? String(u.occurred_at) : void 0,
      source: String(u.source || "engine"),
      type: String(u.type || "event"),
      engine_node_id: u.engine_node_id != null ? String(u.engine_node_id) : void 0,
      ...u.raw !== void 0 ? { raw: u.raw } : {}
    })),
    count: Number(a.count || 0),
    limit: Number(a.limit || i),
    offset: Number(a.offset || d),
    next_offset: a.next_offset != null ? Number(a.next_offset) : null
  };
}
async function dt(t, e) {
  const n = await g(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/export`);
  if (n.export === void 0) throw new Error("the server did not return a run export");
  return n.export;
}
async function ut(t, e, n) {
  if (!t || !e || !n) return [];
  const r = await g(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/nodes/${encodeURIComponent(n)}/data`), i = Array.isArray(r.data) ? r.data : [];
  return L(i);
}
function $(t) {
  const e = F(t), n = t.automation_ref == null ? void 0 : D(t.automation_ref);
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
function O(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = typeof e.id == "string" ? e.id : "", r = Number(e.version);
  if (e.kind !== "flow" || !n || !Number.isInteger(r) || r < 1)
    throw new Error("the server returned an invalid Workflow reference");
  return { kind: "flow", id: n, version: r };
}
function z(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = typeof e.id == "string" ? e.id : "", r = Number(e.def_seq);
  if (e.kind !== "flow" || !n || !Number.isInteger(r) || r < 0)
    throw new Error("the server returned an invalid Workflow draft reference");
  return { kind: "flow", id: n, def_seq: r };
}
function D(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = typeof e.id == "string" ? e.id : "", r = Number(e.revision);
  if (e.kind !== "automation" || !n || !Number.isInteger(r) || r < 1)
    throw new Error("the server returned an invalid Automation reference");
  return { kind: "automation", id: n, revision: r };
}
function F(t) {
  if (t.flow_ref != null && t.draft_ref == null) return { flow_ref: O(t.flow_ref) };
  if (t.draft_ref != null && t.flow_ref == null) return { draft_ref: z(t.draft_ref) };
  throw new Error("the server must return exactly one Workflow run reference");
}
function G(t) {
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
async function lt(t, e = {}) {
  const n = {};
  e.input !== void 0 && (n.input = e.input);
  const r = await C(`/api/v1/workflows/${encodeURIComponent(t)}/simulate`, n), i = String(r.run_id || "");
  if (!i) throw new Error("the server did not return a run id");
  return i;
}
async function ct(t, e, n = {}) {
  if (!Number.isInteger(e) || e < 1) throw new Error("a published Workflow version is required");
  const r = await C(`/api/v1/workflows/${encodeURIComponent(t)}/run`, { version: e, input: n }), i = String(r.run_id || "");
  if (!i) throw new Error("the server did not return a run id");
  return i;
}
const M = { class: "wf-json-box wf-mono" }, V = /* @__PURE__ */ S({
  __name: "JsonHighlight",
  props: {
    text: {}
  },
  setup(t) {
    const e = t, n = /("(?:\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, r = w(() => {
      const i = e.text || "", d = [];
      let o = 0;
      n.lastIndex = 0;
      let a;
      for (; (a = n.exec(i)) !== null; ) {
        a.index > o && d.push({ kind: "punc", text: i.slice(o, a.index) });
        const s = a[0];
        s.startsWith('"') ? s.endsWith(":") ? (d.push({ kind: "key", text: s.slice(0, -1) }), d.push({ kind: "punc", text: ":" })) : d.push({ kind: "str", text: s }) : s === "true" || s === "false" || s === "null" ? d.push({ kind: "bool", text: s }) : d.push({ kind: "num", text: s }), o = a.index + s.length;
      }
      return o < i.length && d.push({ kind: "punc", text: i.slice(o) }), d;
    });
    return (i, d) => (c(), p("pre", M, [
      (c(!0), p(N, null, A(r.value, (o, a) => (c(), p("span", {
        key: a,
        class: I(`wf-j-${o.kind}`)
      }, _(o.text), 3))), 128))
    ]));
  }
}), H = { class: "wf-payload-title" }, J = ["source"], ft = /* @__PURE__ */ S({
  __name: "RunPayload",
  props: {
    value: {},
    label: {},
    icon: { default: "tabler:code" },
    open: { type: Boolean, default: !0 },
    maxLines: { default: 40 }
  },
  setup(t) {
    const e = t, n = w(() => typeof e.value == "string"), r = w(() => T(e.value)), i = w(() => W(r.value, e.maxLines)), d = w(() => a.value || !i.value.truncated ? r.value : i.value.preview), o = v(!e.open), a = v(!1), s = v(!1);
    async function u() {
      try {
        await navigator.clipboard.writeText(r.value), s.value = !0, setTimeout(() => {
          s.value = !1;
        }, 1400);
      } catch {
      }
    }
    return (Q, h) => (c(), k(l(j), {
      collapsed: o.value,
      "onUpdate:collapsed": h[1] || (h[1] = (b) => o.value = b),
      class: "wf-payload",
      toggleable: ""
    }, {
      header: m(() => [
        f("span", H, [
          y(l(x), {
            icon: t.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          f("span", null, _(t.label), 1)
        ])
      ]),
      icons: m(() => [
        y(l(R), {
          class: "wf-payload-copy",
          severity: "secondary",
          outlined: "",
          size: "small",
          title: s.value ? "Copied" : "Copy to clipboard",
          onClick: u
        }, {
          default: m(() => [
            y(l(x), {
              icon: s.value ? "tabler:check" : "tabler:copy",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            f("span", null, _(s.value ? "Copied" : "Copy"), 1)
          ]),
          _: 1
        }, 8, ["title"])
      ]),
      default: m(() => [
        n.value ? (c(), p("wc-render-markdown", {
          key: 0,
          class: "wf-run-md",
          source: String(t.value)
        }, null, 8, J)) : (c(), p(N, { key: 1 }, [
          y(V, {
            class: "wf-run-output",
            text: d.value
          }, null, 8, ["text"]),
          i.value.truncated ? (c(), k(l(R), {
            key: 0,
            class: "wf-payload-more",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: h[0] || (h[0] = (b) => a.value = !a.value)
          }, {
            default: m(() => [
              y(l(x), {
                icon: a.value ? "tabler:chevrons-up" : "tabler:chevrons-down",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              f("span", null, _(a.value ? "Show less" : `Show ${i.value.hiddenLines} more lines`), 1)
            ]),
            _: 1
          })) : E("", !0)
        ], 64))
      ]),
      _: 1
    }, 8, ["collapsed"]));
  }
}), K = {
  class: "wf-run-gone kx-notice",
  role: "status"
}, X = { class: "wf-run-gone-chip kx-tag-sm" }, Z = { class: "kx-notice-text" }, pt = /* @__PURE__ */ S({
  __name: "RunGone",
  setup(t) {
    return (e, n) => (c(), p("div", K, [
      f("span", X, _(l(q)), 1),
      f("p", Z, _(l(P)), 1),
      U(e.$slots, "default")
    ]));
  }
});
export {
  pt as _,
  st as a,
  ft as b,
  ut as c,
  V as d,
  dt as e,
  ct as f,
  at as g,
  it as l,
  lt as s
};
