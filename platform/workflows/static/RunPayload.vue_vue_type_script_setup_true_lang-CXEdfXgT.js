import { g as y, p as R } from "./node-policy-DPNYAcJ6.js";
import { defineComponent as A, computed as _, openBlock as l, createElementBlock as m, Fragment as C, renderList as $, normalizeClass as I, toDisplayString as v, ref as h, createBlock as b, unref as c, withCtx as f, createVNode as p, createElementVNode as g, createCommentVNode as E } from "vue";
import k from "primevue/button";
import U from "primevue/panel";
import { Icon as x } from "@iconify/vue";
import { u as j, v as W } from "./http-error-relNGB6y.js";
function q(t, e) {
  if (typeof t == "string" && String(e || "").includes("json"))
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  return t;
}
function B(t) {
  return t.map((e) => ({
    data_id: String(e.data_id || ""),
    node_id: String(e.node_id || ""),
    type: String(e.type || e.data_type || ""),
    content: q(e.content, e.content_type),
    ...e.data_unavailable === !0 ? { data_unavailable: !0 } : {},
    content_type: e.content_type != null ? String(e.content_type) : void 0,
    discriminator: e.discriminator != null ? String(e.discriminator) : void 0,
    created_at: e.created_at != null ? String(e.created_at) : void 0
  }));
}
async function Y(t, e = 20) {
  const n = await y(`/api/v1/workflows/${encodeURIComponent(t)}/runs?limit=${e}`);
  return (Array.isArray(n.runs) ? n.runs : []).map(N);
}
async function tt(t, e) {
  const n = await y(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}`), o = N(n.run || {}), i = (Array.isArray(n.nodes) ? n.nodes : []).map((r) => ({
    engine_node_id: String(r.engine_node_id || ""),
    parent_engine_node_id: r.parent_engine_node_id != null ? String(r.parent_engine_node_id) : void 0,
    def_node_id: String(r.def_node_id || ""),
    type: String(r.type || ""),
    status: String(r.status || ""),
    title: String(r.title || ""),
    ...r.created_at != null ? { created_at: String(r.created_at) } : {},
    ...r.updated_at != null ? { updated_at: String(r.updated_at) } : {},
    ...r.started_at != null ? { started_at: String(r.started_at) } : {},
    ...r.finished_at != null ? { finished_at: String(r.finished_at) } : {},
    ...typeof r.duration_ms == "number" && Number.isFinite(r.duration_ms) ? { duration_ms: r.duration_ms } : {},
    ...typeof r.answer_route == "string" && r.answer_route ? { answer_route: r.answer_route } : {}
  })), d = n.input && typeof n.input == "object" && !Array.isArray(n.input) ? n.input : void 0;
  return { run: o, input: d, errorRouted: n.error_routed === !0, nodes: i, execution: D(n.execution) };
}
async function et(t, e, n = 100, o = 0) {
  const i = Math.max(1, Math.min(200, n)), d = Math.max(0, o), r = await y(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/events?limit=${i}&offset=${d}`), a = r.timeline && typeof r.timeline == "object" ? r.timeline : {};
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
async function nt(t, e) {
  const n = await y(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/export`);
  if (n.export === void 0) throw new Error("the server did not return a run export");
  return n.export;
}
async function rt(t, e, n) {
  if (!t || !e || !n) return [];
  const o = await y(`/api/v1/workflows/${encodeURIComponent(t)}/runs/${encodeURIComponent(e)}/nodes/${encodeURIComponent(n)}/data`), i = Array.isArray(o.data) ? o.data : [];
  return B(i);
}
function N(t) {
  const e = z(t), n = t.automation_ref == null ? void 0 : T(t.automation_ref);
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
function L(t) {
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
function T(t) {
  const e = t && typeof t == "object" && !Array.isArray(t) ? t : {}, n = typeof e.id == "string" ? e.id : "", o = Number(e.revision);
  if (e.kind !== "automation" || !n || !Number.isInteger(o) || o < 1)
    throw new Error("the server returned an invalid Automation reference");
  return { kind: "automation", id: n, revision: o };
}
function z(t) {
  if (t.flow_ref != null && t.draft_ref == null) return { flow_ref: L(t.flow_ref) };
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
async function ot(t, e = {}) {
  const n = {};
  e.input !== void 0 && (n.input = e.input);
  const o = await R(`/api/v1/workflows/${encodeURIComponent(t)}/simulate`, n), i = String(o.run_id || "");
  if (!i) throw new Error("the server did not return a run id");
  return i;
}
async function it(t, e, n = {}) {
  if (!Number.isInteger(e) || e < 1) throw new Error("a published Workflow version is required");
  const o = await R(`/api/v1/workflows/${encodeURIComponent(t)}/run`, { version: e, input: n }), i = String(o.run_id || "");
  if (!i) throw new Error("the server did not return a run id");
  return i;
}
const F = { class: "wf-json-box wf-mono" }, M = /* @__PURE__ */ A({
  __name: "JsonHighlight",
  props: {
    text: {}
  },
  setup(t) {
    const e = t, n = /("(?:\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, o = _(() => {
      const i = e.text || "", d = [];
      let r = 0;
      n.lastIndex = 0;
      let a;
      for (; (a = n.exec(i)) !== null; ) {
        a.index > r && d.push({ kind: "punc", text: i.slice(r, a.index) });
        const s = a[0];
        s.startsWith('"') ? s.endsWith(":") ? (d.push({ kind: "key", text: s.slice(0, -1) }), d.push({ kind: "punc", text: ":" })) : d.push({ kind: "str", text: s }) : s === "true" || s === "false" || s === "null" ? d.push({ kind: "bool", text: s }) : d.push({ kind: "num", text: s }), r = a.index + s.length;
      }
      return r < i.length && d.push({ kind: "punc", text: i.slice(r) }), d;
    });
    return (i, d) => (l(), m("pre", F, [
      (l(!0), m(C, null, $(o.value, (r, a) => (l(), m("span", {
        key: a,
        class: I(`wf-j-${r.kind}`)
      }, v(r.text), 3))), 128))
    ]));
  }
}), O = { class: "wf-payload-title" }, V = ["source"], at = /* @__PURE__ */ A({
  __name: "RunPayload",
  props: {
    value: {},
    label: {},
    icon: { default: "tabler:code" },
    open: { type: Boolean, default: !0 },
    maxLines: { default: 40 }
  },
  setup(t) {
    const e = t, n = _(() => typeof e.value == "string"), o = _(() => j(e.value)), i = _(() => W(o.value, e.maxLines)), d = _(() => a.value || !i.value.truncated ? o.value : i.value.preview), r = h(!e.open), a = h(!1), s = h(!1);
    async function u() {
      try {
        await navigator.clipboard.writeText(o.value), s.value = !0, setTimeout(() => {
          s.value = !1;
        }, 1400);
      } catch {
      }
    }
    return (J, w) => (l(), b(c(U), {
      collapsed: r.value,
      "onUpdate:collapsed": w[1] || (w[1] = (S) => r.value = S),
      class: "wf-payload",
      toggleable: ""
    }, {
      header: f(() => [
        g("span", O, [
          p(c(x), {
            icon: t.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          g("span", null, v(t.label), 1)
        ])
      ]),
      icons: f(() => [
        p(c(k), {
          class: "wf-payload-copy",
          severity: "secondary",
          outlined: "",
          size: "small",
          title: s.value ? "Copied" : "Copy to clipboard",
          onClick: u
        }, {
          default: f(() => [
            p(c(x), {
              icon: s.value ? "tabler:check" : "tabler:copy",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            g("span", null, v(s.value ? "Copied" : "Copy"), 1)
          ]),
          _: 1
        }, 8, ["title"])
      ]),
      default: f(() => [
        n.value ? (l(), m("wc-render-markdown", {
          key: 0,
          class: "wf-run-md",
          source: String(t.value)
        }, null, 8, V)) : (l(), m(C, { key: 1 }, [
          p(M, {
            class: "wf-run-output",
            text: d.value
          }, null, 8, ["text"]),
          i.value.truncated ? (l(), b(c(k), {
            key: 0,
            class: "wf-payload-more",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: w[0] || (w[0] = (S) => a.value = !a.value)
          }, {
            default: f(() => [
              p(c(x), {
                icon: a.value ? "tabler:chevrons-up" : "tabler:chevrons-down",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              g("span", null, v(a.value ? "Show less" : `Show ${i.value.hiddenLines} more lines`), 1)
            ]),
            _: 1
          })) : E("", !0)
        ], 64))
      ]),
      _: 1
    }, 8, ["collapsed"]));
  }
});
export {
  at as _,
  et as a,
  rt as b,
  M as c,
  it as d,
  nt as e,
  tt as g,
  Y as l,
  ot as s
};
