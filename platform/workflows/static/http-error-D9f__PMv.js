import { g as v, p as j, Y as O } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-CTGfhjRn.js";
import { defineComponent as T, computed as g, openBlock as l, createElementBlock as y, Fragment as U, renderList as W, normalizeClass as q, toDisplayString as S, ref as R, createBlock as C, unref as f, withCtx as p, createVNode as m, createElementVNode as b, createCommentVNode as B } from "vue";
import I from "primevue/button";
import P from "primevue/panel";
import { Icon as N } from "@iconify/vue";
function z(e, t) {
  if (typeof e == "string" && String(t || "").includes("json"))
    try {
      return JSON.parse(e);
    } catch {
      return e;
    }
  return e;
}
function V(e) {
  return e.map((t) => ({
    data_id: String(t.data_id || ""),
    node_id: String(t.node_id || ""),
    type: String(t.type || t.data_type || ""),
    content: z(t.content, t.content_type),
    ...t.data_unavailable === !0 ? { data_unavailable: !0 } : {},
    content_type: t.content_type != null ? String(t.content_type) : void 0,
    discriminator: t.discriminator != null ? String(t.discriminator) : void 0,
    created_at: t.created_at != null ? String(t.created_at) : void 0
  }));
}
async function we(e, t = 20) {
  const n = await v(`/api/v1/workflows/${encodeURIComponent(e)}/runs?limit=${t}`);
  return (Array.isArray(n.runs) ? n.runs : []).map(D);
}
async function be(e, t) {
  const n = await v(`/api/v1/workflows/${encodeURIComponent(e)}/runs/${encodeURIComponent(t)}`), r = D(n.run || {}), i = (Array.isArray(n.nodes) ? n.nodes : []).map((o) => ({
    engine_node_id: String(o.engine_node_id || ""),
    parent_engine_node_id: o.parent_engine_node_id != null ? String(o.parent_engine_node_id) : void 0,
    def_node_id: String(o.def_node_id || ""),
    type: String(o.type || ""),
    status: String(o.status || ""),
    title: String(o.title || "")
  })), a = n.input && typeof n.input == "object" && !Array.isArray(n.input) ? n.input : void 0;
  return { run: r, input: a, errorRouted: n.error_routed === !0, nodes: i, execution: K(n.execution) };
}
async function Se(e, t, n = 100, r = 0) {
  const i = Math.max(1, Math.min(200, n)), a = Math.max(0, r), o = await v(`/api/v1/workflows/${encodeURIComponent(e)}/runs/${encodeURIComponent(t)}/events?limit=${i}&offset=${a}`), u = o.timeline && typeof o.timeline == "object" ? o.timeline : {};
  return {
    events: (Array.isArray(u.events) ? u.events : []).map((d) => ({
      seq: Number(d.seq || 0),
      occurred_at: d.occurred_at != null ? String(d.occurred_at) : void 0,
      source: String(d.source || "engine"),
      type: String(d.type || "event"),
      engine_node_id: d.engine_node_id != null ? String(d.engine_node_id) : void 0,
      ...d.raw !== void 0 ? { raw: d.raw } : {}
    })),
    count: Number(u.count || 0),
    limit: Number(u.limit || i),
    offset: Number(u.offset || a),
    next_offset: u.next_offset != null ? Number(u.next_offset) : null
  };
}
async function ke(e, t) {
  const n = await v(`/api/v1/workflows/${encodeURIComponent(e)}/runs/${encodeURIComponent(t)}/export`);
  if (n.export === void 0) throw new Error("the server did not return a run export");
  return n.export;
}
async function xe(e, t, n) {
  if (!e || !t || !n) return [];
  const r = await v(`/api/v1/workflows/${encodeURIComponent(e)}/runs/${encodeURIComponent(t)}/nodes/${encodeURIComponent(n)}/data`), i = Array.isArray(r.data) ? r.data : [];
  return V(i);
}
function D(e) {
  const t = G(e), n = e.automation_ref == null ? void 0 : Y(e.automation_ref);
  return {
    run_id: String(e.run_id || ""),
    ...t,
    ...n ? { automation_ref: n } : {},
    origin: e.origin != null ? String(e.origin) : void 0,
    status: String(e.status || "pending"),
    error: e.error != null ? String(e.error) : null,
    started_at: e.started_at != null ? String(e.started_at) : null,
    finished_at: e.finished_at != null ? String(e.finished_at) : null,
    ...e.step_data_retention_days != null ? { step_data_retention_days: Number(e.step_data_retention_days) } : {},
    ...e.output !== void 0 ? { output: e.output } : {},
    dataflow_id: e.dataflow_id != null ? String(e.dataflow_id) : void 0,
    ...e.dataflow_status != null ? { dataflow_status: String(e.dataflow_status) } : {}
  };
}
function J(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {}, n = typeof t.id == "string" ? t.id : "", r = Number(t.version);
  if (t.kind !== "flow" || !n || !Number.isInteger(r) || r < 1)
    throw new Error("the server returned an invalid Workflow reference");
  return { kind: "flow", id: n, version: r };
}
function H(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {}, n = typeof t.id == "string" ? t.id : "", r = Number(t.def_seq);
  if (t.kind !== "flow" || !n || !Number.isInteger(r) || r < 0)
    throw new Error("the server returned an invalid Workflow draft reference");
  return { kind: "flow", id: n, def_seq: r };
}
function Y(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {}, n = typeof t.id == "string" ? t.id : "", r = Number(t.revision);
  if (t.kind !== "automation" || !n || !Number.isInteger(r) || r < 1)
    throw new Error("the server returned an invalid Automation reference");
  return { kind: "automation", id: n, revision: r };
}
function G(e) {
  if (e.flow_ref != null && e.draft_ref == null) return { flow_ref: J(e.flow_ref) };
  if (e.draft_ref != null && e.flow_ref == null) return { draft_ref: H(e.draft_ref) };
  throw new Error("the server must return exactly one Workflow run reference");
}
function K(e) {
  const t = e && typeof e == "object" && !Array.isArray(e) ? e : {}, n = t.process && typeof t.process == "object" && !Array.isArray(t.process) ? t.process : null;
  return {
    dataflow_id: t.dataflow_id != null ? String(t.dataflow_id) : void 0,
    parent_dataflow_id: t.parent_dataflow_id != null ? String(t.parent_dataflow_id) : void 0,
    ...n ? { process: {
      id: n.id != null ? String(n.id) : void 0,
      host: n.host != null ? String(n.host) : void 0,
      pid: n.pid != null ? String(n.pid) : void 0
    } } : {}
  };
}
async function Re(e, t = {}) {
  const n = {};
  t.input !== void 0 && (n.input = t.input);
  const r = await j(`/api/v1/workflows/${encodeURIComponent(e)}/simulate`, n), i = String(r.run_id || "");
  if (!i) throw new Error("the server did not return a run id");
  return i;
}
async function Ne(e, t, n = {}) {
  if (!Number.isInteger(t) || t < 1) throw new Error("a published Workflow version is required");
  const r = await j(`/api/v1/workflows/${encodeURIComponent(e)}/run`, { version: t, input: n }), i = String(r.run_id || "");
  if (!i) throw new Error("the server did not return a run id");
  return i;
}
function _(e, t) {
  for (let n = e.length - 1; n >= 0; n--)
    if (e[n].type === t && e[n].content != null) return e[n];
}
function Z(e) {
  const t = _(e, "node.input");
  return t ? t.content : null;
}
function Q(e) {
  const t = _(e, "node.output");
  if (t) return t.content;
  const n = _(e, "node.result")?.content;
  if (n && typeof n == "object" && "data_ids" in n && "output" in n)
    return n.output ?? null;
  const r = _(e, "agent.action");
  if (r) {
    const a = r.content;
    if (a && typeof a == "object" && "result" in a) {
      const o = a.result;
      if (o != null) return o;
    }
    return a;
  }
  const i = _(e, "node.result");
  if (i) {
    const a = i.content;
    return a && typeof a == "object" && "data_ids" in a && "success" in a ? a.output ?? null : a;
  }
  return null;
}
const F = /^(failed|failure|error|node failed|step failed)\.?$/i, h = "This step failed.";
function k(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function x(...e) {
  for (const t of e) if (typeof t == "string" && t.trim()) return t.trim();
}
function X(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t];
    if (n.type === "node.error" || n.type === "node.result" && (n.discriminator || "").startsWith("result.error")) return n;
  }
}
function ee(e) {
  if (!k(e)) return { message: h, hasDetail: !1 };
  const t = x(e.code), n = x(e.message);
  return { message: n || h, code: t, detail: e, hasDetail: !!n };
}
function te(e) {
  const t = X(e);
  return t ? ee(t.content) : null;
}
function ne(e) {
  const t = e.trim();
  if (t.startsWith("{") || t.startsWith("["))
    try {
      return JSON.parse(t);
    } catch {
      return;
    }
}
function $(e) {
  const t = x(e.code), n = x(e.message);
  return n && !F.test(n) ? { message: n, code: t, generic: !1 } : { message: h, code: t, generic: !0 };
}
function re(e) {
  if (e == null) return { message: "", generic: !0 };
  if (k(e)) return $(e);
  const t = String(e).trim();
  if (!t) return { message: "", generic: !0 };
  const n = t.match(/^Node\s+\[[^\]]+\]\s+failed:\s*(.*)$/i), r = (n ? n[1] : t).trim(), i = ne(r);
  return k(i) ? $(i) : !r || F.test(r) ? { message: h, generic: !0 } : { message: r, generic: !1 };
}
function L(e) {
  const t = re(e);
  return t.generic ? "" : t.message;
}
function ie(e) {
  const t = [];
  for (const n of e) {
    if (n.type !== "agent.action" || n.content == null) continue;
    const r = n.content, i = k(r) ? r : {};
    t.push({
      result: "result" in i ? i.result : void 0,
      toolCalls: Array.isArray(i.tool_calls) ? i.tool_calls : [],
      raw: r
    });
  }
  return t;
}
function oe(e) {
  let t = Number.POSITIVE_INFINITY, n = Number.NEGATIVE_INFINITY, r, i;
  for (const a of e) {
    if (!a.created_at) continue;
    const o = Date.parse(a.created_at);
    Number.isFinite(o) && (o < t && (t = o, r = a.created_at), o > n && (n = o, i = a.created_at));
  }
  return !Number.isFinite(t) || !Number.isFinite(n) ? {} : { startedAt: r, finishedAt: i, durationMs: Math.max(0, n - t) };
}
function Ae(e) {
  if (!Number.isFinite(e) || e < 0) return "—";
  if (e < 1e3) return `${Math.round(e)}ms`;
  if (e < 6e4) return `${(e / 1e3).toFixed(1)}s`;
  const t = Math.round(e / 1e3), n = Math.floor(t / 60), r = t % 60;
  return `${n}m ${r}s`;
}
function ae(e) {
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e, null, 2);
  } catch {
    return String(e);
  }
}
function se(e, t = 40) {
  const n = e.split(`
`);
  return n.length <= t ? { preview: e, truncated: !1, totalLines: n.length, hiddenLines: 0 } : {
    preview: n.slice(0, t).join(`
`),
    truncated: !0,
    totalLines: n.length,
    hiddenLines: n.length - t
  };
}
function Ce(e, t = {}) {
  let n = te(e);
  if (!n && t.failed) {
    const r = L(t.runError);
    n = r ? { message: r, hasDetail: !0 } : { message: h, hasDetail: !1 };
  }
  return {
    dataUnavailable: e.some((r) => r.data_unavailable === !0),
    input: Z(e),
    output: Q(e),
    error: n,
    agentActions: ie(e),
    timing: oe(e)
  };
}
function M(e) {
  const t = e.toLowerCase();
  return t === "completed" || t === "complete" || t === "success" || t === "succeeded" ? "ok" : t === "failed" || t === "error" || t === "cancelled" || t === "canceled" || t === "terminated" ? "error" : "pending";
}
function Ie(e) {
  return M(e.status) === "pending" && e.dataflow_status === "waiting" ? "waiting" : e.status;
}
function $e(e) {
  return M(e.status) === "error" ? L(e.error) : "";
}
function Ee(e) {
  const t = e.trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : "Pending";
}
function je(e) {
  return [...e].sort((t, n) => {
    const r = Date.parse(t.started_at || t.finished_at || "") || 0, i = Date.parse(n.started_at || n.finished_at || "") || 0;
    return i !== r ? i - r : n.run_id.localeCompare(t.run_id);
  });
}
function Te(e, t = Date.now()) {
  if (!e) return "—";
  const n = Date.parse(e);
  if (!Number.isFinite(n)) return "—";
  const r = Math.round((t - n) / 1e3);
  if (r < 5) return "just now";
  if (r < 60) return `${r}s ago`;
  const i = Math.round(r / 60);
  if (i < 60) return `${i}m ago`;
  const a = Math.round(i / 60);
  if (a < 24) return `${a}h ago`;
  const o = Math.round(a / 24);
  return o < 30 ? `${o}d ago` : new Date(n).toLocaleDateString();
}
function Ue(e) {
  return e.length > 8 ? e.slice(0, 8) : e;
}
function De(e) {
  const t = Number(e) || 0;
  return t > 0 ? { label: `v${t}`, kind: "published", title: `Ran published version ${t}` } : { label: "Draft run", kind: "draft", title: "Ran your current draft — not a published version" };
}
const ue = /* @__PURE__ */ new Set(["completed", "failed", "cancelled", "canceled", "terminated"]);
function E(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Fe(e, t) {
  if (!t) return !1;
  const n = E(e), r = E(n.data), i = Object.keys(r).length ? r : n, a = String(i.thread_id || n.thread_id || ""), o = String(n.topic || i.topic || "");
  return String(i.event_type || n.event_type || "") === "events.appended" && (a === t || !a && o === `kickside.thread.${t}`);
}
function de(e) {
  return !ue.has(e.toLowerCase());
}
function ce(e) {
  const t = e.toLowerCase();
  return t === "completed" || t === "complete" || t === "done" || t === "success" || t === "succeeded" ? "completed" : t === "failed" || t === "error" || t === "cancelled" || t === "canceled" || t === "terminated" ? "failed" : t === "running" || t === "active" || t === "executing" || t === "started" ? "running" : t === "pending" || t === "queued" || t === "waiting" || t === "blocked" || t === "ready" ? "pending" : "idle";
}
function Le(e, t, n, r = !1) {
  const i = n.toLowerCase(), a = de(i), o = {};
  for (const s of Object.keys(e.nodes)) o[s] = "idle";
  for (const s of t) {
    if (!s.def_node_id || !(s.def_node_id in e.nodes)) continue;
    let d = ce(s.status);
    a && O(e.nodes[s.def_node_id].kind, e.nodes[s.def_node_id].ref) && (d === "running" || d === "pending") && (d = "awaiting"), o[s.def_node_id] = d;
  }
  for (const s of Object.values(e.nodes))
    s.kind === "start" && n ? o[s.id] = "completed" : s.kind === "finish" ? i === "completed" ? o[s.id] = "completed" : a && (o[s.id] = "pending") : s.kind === "error" && i === "failed" && r && (o[s.id] = "failed");
  const u = {};
  for (const s of Object.values(e.edges)) {
    const d = o[s.source_id] || "idle", c = o[s.target_id] || "idle";
    d === "completed" && (c === "completed" || c === "failed") || d === "failed" && c === "failed" ? u[s.id] = "done" : d === "completed" && (c === "running" || c === "pending" || c === "awaiting") ? u[s.id] = "active" : u[s.id] = "idle";
  }
  return { active: a, node: o, edge: u };
}
function Me() {
  return { active: !1, node: {}, edge: {} };
}
function Oe(e) {
  return Object.values(e.nodes).find((t) => t.kind === "start")?.id || "";
}
const le = { class: "wf-json-box wf-mono" }, fe = /* @__PURE__ */ T({
  __name: "JsonHighlight",
  props: {
    text: {}
  },
  setup(e) {
    const t = e, n = /("(?:\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, r = g(() => {
      const i = t.text || "", a = [];
      let o = 0;
      n.lastIndex = 0;
      let u;
      for (; (u = n.exec(i)) !== null; ) {
        u.index > o && a.push({ kind: "punc", text: i.slice(o, u.index) });
        const s = u[0];
        s.startsWith('"') ? s.endsWith(":") ? (a.push({ kind: "key", text: s.slice(0, -1) }), a.push({ kind: "punc", text: ":" })) : a.push({ kind: "str", text: s }) : s === "true" || s === "false" || s === "null" ? a.push({ kind: "bool", text: s }) : a.push({ kind: "num", text: s }), o = u.index + s.length;
      }
      return o < i.length && a.push({ kind: "punc", text: i.slice(o) }), a;
    });
    return (i, a) => (l(), y("pre", le, [
      (l(!0), y(U, null, W(r.value, (o, u) => (l(), y("span", {
        key: u,
        class: q(`wf-j-${o.kind}`)
      }, S(o.text), 3))), 128))
    ]));
  }
}), pe = { class: "wf-payload-title" }, me = ["source"], We = /* @__PURE__ */ T({
  __name: "RunPayload",
  props: {
    value: {},
    label: {},
    icon: { default: "tabler:code" },
    open: { type: Boolean, default: !0 },
    maxLines: { default: 40 }
  },
  setup(e) {
    const t = e, n = g(() => typeof t.value == "string"), r = g(() => ae(t.value)), i = g(() => se(r.value, t.maxLines)), a = g(() => u.value || !i.value.truncated ? r.value : i.value.preview), o = R(!t.open), u = R(!1), s = R(!1);
    async function d() {
      try {
        await navigator.clipboard.writeText(r.value), s.value = !0, setTimeout(() => {
          s.value = !1;
        }, 1400);
      } catch {
      }
    }
    return (c, w) => (l(), C(f(P), {
      collapsed: o.value,
      "onUpdate:collapsed": w[1] || (w[1] = (A) => o.value = A),
      class: "wf-payload",
      toggleable: ""
    }, {
      header: p(() => [
        b("span", pe, [
          m(f(N), {
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          b("span", null, S(e.label), 1)
        ])
      ]),
      icons: p(() => [
        m(f(I), {
          class: "wf-payload-copy",
          severity: "secondary",
          outlined: "",
          size: "small",
          title: s.value ? "Copied" : "Copy to clipboard",
          onClick: d
        }, {
          default: p(() => [
            m(f(N), {
              icon: s.value ? "tabler:check" : "tabler:copy",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            b("span", null, S(s.value ? "Copied" : "Copy"), 1)
          ]),
          _: 1
        }, 8, ["title"])
      ]),
      default: p(() => [
        n.value ? (l(), y("wc-render-markdown", {
          key: 0,
          class: "wf-run-md",
          source: String(e.value)
        }, null, 8, me)) : (l(), y(U, { key: 1 }, [
          m(fe, {
            class: "wf-run-output",
            text: a.value
          }, null, 8, ["text"]),
          i.value.truncated ? (l(), C(f(I), {
            key: 0,
            class: "wf-payload-more",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: w[0] || (w[0] = (A) => u.value = !u.value)
          }, {
            default: p(() => [
              m(f(N), {
                icon: u.value ? "tabler:chevrons-up" : "tabler:chevrons-down",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              b("span", null, S(u.value ? "Show less" : `Show ${i.value.hiddenLines} more lines`), 1)
            ]),
            _: 1
          })) : B("", !0)
        ], 64))
      ]),
      _: 1
    }, 8, ["collapsed"]));
  }
});
function qe(e) {
  const t = e;
  return Number(t?.response?.status ?? t?.status ?? 0);
}
export {
  ae as A,
  L as B,
  Ne as C,
  We as _,
  M as a,
  Ee as b,
  $e as c,
  de as d,
  Le as e,
  Ae as f,
  be as g,
  Re as h,
  Fe as i,
  Me as j,
  Se as k,
  we as l,
  De as m,
  ce as n,
  Ie as o,
  re as p,
  Ue as q,
  Te as r,
  Oe as s,
  xe as t,
  Ce as u,
  ke as v,
  je as w,
  qe as x,
  Q as y,
  fe as z
};
