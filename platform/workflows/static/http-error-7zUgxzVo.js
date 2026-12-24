import { q as N } from "./node-policy-DPNYAcJ6.js";
function f(e, t) {
  for (let n = e.length - 1; n >= 0; n--)
    if (e[n].type === t && e[n].content != null) return e[n];
}
function S(e) {
  const t = f(e, "node.input");
  return t ? t.content : null;
}
function v(e) {
  const t = f(e, "node.output");
  if (t) return t.content;
  const n = f(e, "node.result")?.content;
  if (n && typeof n == "object" && "data_ids" in n && "output" in n)
    return n.output ?? null;
  const r = f(e, "agent.action");
  if (r) {
    const s = r.content;
    if (s && typeof s == "object" && "result" in s) {
      const o = s.result;
      if (o != null) return o;
    }
    return s;
  }
  const i = f(e, "node.result");
  if (i) {
    const s = i.content;
    return s && typeof s == "object" && "data_ids" in s && "success" in s ? s.output ?? null : s;
  }
  return null;
}
const _ = /^(failed|failure|error|node failed|step failed)\.?$/i, l = "This step failed.";
function p(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function g(...e) {
  for (const t of e) if (typeof t == "string" && t.trim()) return t.trim();
}
function A(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t];
    if (n.type === "node.error" || n.type === "node.result" && (n.discriminator || "").startsWith("result.error")) return n;
  }
}
function R(e) {
  if (!p(e)) return { message: l, hasDetail: !1 };
  const t = g(e.code), n = g(e.message);
  return { message: n || l, code: t, detail: e, hasDetail: !!n };
}
function E(e) {
  const t = A(e);
  return t ? R(t.content) : null;
}
function I(e) {
  const t = e.trim();
  if (t.startsWith("{") || t.startsWith("["))
    try {
      return JSON.parse(t);
    } catch {
      return;
    }
}
function m(e) {
  const t = g(e.code), n = g(e.message);
  return n && !_.test(n) ? { message: n, code: t, generic: !1 } : { message: l, code: t, generic: !0 };
}
function D(e) {
  if (e == null) return { message: "", generic: !0 };
  if (p(e)) return m(e);
  const t = String(e).trim();
  if (!t) return { message: "", generic: !0 };
  const n = t.match(/^Node\s+\[[^\]]+\]\s+failed:\s*(.*)$/i), r = (n ? n[1] : t).trim(), i = I(r);
  return p(i) ? m(i) : !r || _.test(r) ? { message: l, generic: !0 } : { message: r, generic: !1 };
}
function y(e) {
  const t = D(e);
  return t.generic ? "" : t.message;
}
function F(e) {
  const t = [];
  for (const n of e) {
    if (n.type !== "agent.action" || n.content == null) continue;
    const r = n.content, i = p(r) ? r : {};
    t.push({
      result: "result" in i ? i.result : void 0,
      toolCalls: Array.isArray(i.tool_calls) ? i.tool_calls : [],
      raw: r
    });
  }
  return t;
}
function k(e) {
  let t = Number.POSITIVE_INFINITY, n = Number.NEGATIVE_INFINITY, r, i;
  for (const s of e) {
    if (!s.created_at) continue;
    const o = Date.parse(s.created_at);
    Number.isFinite(o) && (o < t && (t = o, r = s.created_at), o > n && (n = o, i = s.created_at));
  }
  return !Number.isFinite(t) || !Number.isFinite(n) ? {} : { startedAt: r, finishedAt: i, durationMs: Math.max(0, n - t) };
}
function M(e) {
  if (!Number.isFinite(e) || e < 0) return "—";
  if (e < 1e3) return `${Math.round(e)}ms`;
  if (e < 6e4) return `${(e / 1e3).toFixed(1)}s`;
  const t = Math.round(e / 1e3), n = Math.floor(t / 60), r = t % 60;
  return `${n}m ${r}s`;
}
function C(e) {
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e, null, 2);
  } catch {
    return String(e);
  }
}
function O(e, t = 40) {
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
function x(e, t = {}) {
  let n = E(e);
  if (!n && t.failed) {
    const r = y(t.runError);
    n = r ? { message: r, hasDetail: !0 } : { message: l, hasDetail: !1 };
  }
  return {
    dataUnavailable: e.some((r) => r.data_unavailable === !0),
    input: S(e),
    output: v(e),
    error: n,
    agentActions: F(e),
    timing: k(e)
  };
}
function b(e) {
  const t = e.toLowerCase();
  return t === "completed" || t === "complete" || t === "success" || t === "succeeded" ? "ok" : t === "failed" || t === "error" || t === "cancelled" || t === "canceled" || t === "terminated" ? "error" : "pending";
}
function U(e) {
  return b(e.status) === "pending" && e.dataflow_status === "waiting" ? "waiting" : e.status;
}
function W(e) {
  return b(e.status) === "error" ? y(e.error) : "";
}
function P(e) {
  const t = e.trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : "Pending";
}
function q(e) {
  return [...e].sort((t, n) => {
    const r = Date.parse(t.started_at || t.finished_at || "") || 0, i = Date.parse(n.started_at || n.finished_at || "") || 0;
    return i !== r ? i - r : n.run_id.localeCompare(t.run_id);
  });
}
function w(e, t = Date.now()) {
  if (!e) return "—";
  const n = Date.parse(e);
  if (!Number.isFinite(n)) return "—";
  const r = Math.round((t - n) / 1e3);
  if (r < 5) return "just now";
  if (r < 60) return `${r}s ago`;
  const i = Math.round(r / 60);
  if (i < 60) return `${i}m ago`;
  const s = Math.round(i / 60);
  if (s < 24) return `${s}h ago`;
  const o = Math.round(s / 24);
  return o < 30 ? `${o}d ago` : new Date(n).toLocaleDateString();
}
function H(e) {
  return e.length > 8 ? e.slice(0, 8) : e;
}
function J(e) {
  const t = Number(e) || 0;
  return t > 0 ? { label: `v${t}`, kind: "published", title: `Ran published version ${t}` } : { label: "Draft run", kind: "draft", title: "Ran your current draft — not a published version" };
}
const T = /* @__PURE__ */ new Set(["completed", "failed", "cancelled", "canceled", "terminated"]);
function h(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function V(e, t) {
  if (!t) return !1;
  const n = h(e), r = h(n.data), i = Object.keys(r).length ? r : n, s = String(i.thread_id || n.thread_id || ""), o = String(n.topic || i.topic || "");
  return String(i.event_type || n.event_type || "") === "events.appended" && (s === t || !s && o === `kickside.thread.${t}`);
}
function j(e) {
  return !T.has(e.toLowerCase());
}
function $(e) {
  const t = e.toLowerCase();
  return t === "completed" || t === "complete" || t === "done" || t === "success" || t === "succeeded" ? "completed" : t === "failed" || t === "error" || t === "cancelled" || t === "canceled" || t === "terminated" ? "failed" : t === "running" || t === "active" || t === "executing" || t === "started" ? "running" : t === "pending" || t === "queued" || t === "waiting" || t === "blocked" || t === "ready" ? "pending" : "idle";
}
function B(e, t, n, r = !1) {
  const i = n.toLowerCase(), s = j(i), o = {};
  for (const a of Object.keys(e.nodes)) o[a] = "idle";
  for (const a of t) {
    if (!a.def_node_id || !(a.def_node_id in e.nodes)) continue;
    let u = $(a.status);
    s && N(e.nodes[a.def_node_id].kind, e.nodes[a.def_node_id].ref) && (u === "running" || u === "pending") && (u = "awaiting"), o[a.def_node_id] = u;
  }
  for (const a of Object.values(e.nodes))
    a.kind === "start" && n ? o[a.id] = "completed" : a.kind === "finish" ? i === "completed" ? o[a.id] = "completed" : s && (o[a.id] = "pending") : a.kind === "error" && i === "failed" && r && (o[a.id] = "failed");
  const d = {};
  for (const a of Object.values(e.edges)) {
    const u = o[a.source_id] || "idle", c = o[a.target_id] || "idle";
    u === "completed" && (c === "completed" || c === "failed") || u === "failed" && c === "failed" ? d[a.id] = "done" : u === "completed" && (c === "running" || c === "pending" || c === "awaiting") ? d[a.id] = "active" : d[a.id] = "idle";
  }
  return { active: s, node: o, edge: d };
}
function G() {
  return { active: !1, node: {}, edge: {} };
}
function Y(e) {
  return Object.values(e.nodes).find((t) => t.kind === "start")?.id || "";
}
function z(e) {
  const t = e;
  return Number(t?.response?.status ?? t?.status ?? 0);
}
export {
  b as a,
  P as b,
  W as c,
  j as d,
  B as e,
  M as f,
  G as g,
  J as h,
  V as i,
  U as j,
  H as k,
  x as l,
  q as m,
  $ as n,
  z as o,
  D as p,
  v as q,
  w as r,
  Y as s,
  C as t,
  O as u,
  y as v
};
