import { q as N } from "./node-policy-DPNYAcJ6.js";
function f(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    if (t[n].type === e && t[n].content != null) return t[n];
}
function S(t) {
  const e = f(t, "node.input");
  return e ? e.content : null;
}
function v(t) {
  const e = f(t, "node.output");
  if (e) return e.content;
  const n = f(t, "node.result")?.content;
  if (n && typeof n == "object" && "data_ids" in n && "output" in n)
    return n.output ?? null;
  const r = f(t, "agent.action");
  if (r) {
    const o = r.content;
    if (o && typeof o == "object" && "result" in o) {
      const s = o.result;
      if (s != null) return s;
    }
    return o;
  }
  const i = f(t, "node.result");
  if (i) {
    const o = i.content;
    return o && typeof o == "object" && "data_ids" in o && "success" in o ? o.output ?? null : o;
  }
  return null;
}
const _ = /^(failed|failure|error|node failed|step failed)\.?$/i, l = "This step failed.";
function p(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function g(...t) {
  for (const e of t) if (typeof e == "string" && e.trim()) return e.trim();
}
function A(t) {
  for (let e = t.length - 1; e >= 0; e--) {
    const n = t[e];
    if (n.type === "node.error" || n.type === "node.result" && (n.discriminator || "").startsWith("result.error")) return n;
  }
}
function R(t) {
  if (!p(t)) return { message: l, hasDetail: !1 };
  const e = g(t.code), n = g(t.message);
  return { message: n || l, code: e, detail: t, hasDetail: !!n };
}
function D(t) {
  const e = A(t);
  return e ? R(e.content) : null;
}
function E(t) {
  const e = t.trim();
  if (e.startsWith("{") || e.startsWith("["))
    try {
      return JSON.parse(e);
    } catch {
      return;
    }
}
function m(t) {
  const e = g(t.code), n = g(t.message);
  return n && !_.test(n) ? { message: n, code: e, generic: !1 } : { message: l, code: e, generic: !0 };
}
function I(t) {
  if (t == null) return { message: "", generic: !0 };
  if (p(t)) return m(t);
  const e = String(t).trim();
  if (!e) return { message: "", generic: !0 };
  const n = e.match(/^Node\s+\[[^\]]+\]\s+failed:\s*(.*)$/i), r = (n ? n[1] : e).trim(), i = E(r);
  return p(i) ? m(i) : !r || _.test(r) ? { message: l, generic: !0 } : { message: r, generic: !1 };
}
function y(t) {
  const e = I(t);
  return e.generic ? "" : e.message;
}
function F(t) {
  const e = [];
  for (const n of t) {
    if (n.type !== "agent.action" || n.content == null) continue;
    const r = n.content, i = p(r) ? r : {};
    e.push({
      result: "result" in i ? i.result : void 0,
      toolCalls: Array.isArray(i.tool_calls) ? i.tool_calls : [],
      raw: r
    });
  }
  return e;
}
function k(t) {
  let e = Number.POSITIVE_INFINITY, n = Number.NEGATIVE_INFINITY, r, i;
  for (const o of t) {
    if (!o.created_at) continue;
    const s = Date.parse(o.created_at);
    Number.isFinite(s) && (s < e && (e = s, r = o.created_at), s > n && (n = s, i = o.created_at));
  }
  return !Number.isFinite(e) || !Number.isFinite(n) ? {} : { startedAt: r, finishedAt: i, durationMs: Math.max(0, n - e) };
}
function M(t) {
  if (!Number.isFinite(t) || t < 0) return "—";
  if (t < 1e3) return `${Math.round(t)}ms`;
  if (t < 6e4) return `${(t / 1e3).toFixed(1)}s`;
  const e = Math.round(t / 1e3), n = Math.floor(e / 60), r = e % 60;
  return `${n}m ${r}s`;
}
function C(t) {
  if (typeof t == "string") return t;
  try {
    return JSON.stringify(t, null, 2);
  } catch {
    return String(t);
  }
}
function O(t, e = 40) {
  const n = t.split(`
`);
  return n.length <= e ? { preview: t, truncated: !1, totalLines: n.length, hiddenLines: 0 } : {
    preview: n.slice(0, e).join(`
`),
    truncated: !0,
    totalLines: n.length,
    hiddenLines: n.length - e
  };
}
function x(t, e = {}) {
  let n = D(t);
  if (!n && e.failed) {
    const r = y(e.runError);
    n = r ? { message: r, hasDetail: !0 } : { message: l, hasDetail: !1 };
  }
  return {
    dataUnavailable: t.some((r) => r.data_unavailable === !0),
    input: S(t),
    output: v(t),
    error: n,
    agentActions: F(t),
    timing: k(t)
  };
}
function b(t) {
  const e = t.toLowerCase();
  return e === "completed" || e === "complete" || e === "success" || e === "succeeded" ? "ok" : e === "failed" || e === "error" || e === "cancelled" || e === "canceled" || e === "terminated" ? "error" : "pending";
}
function U(t) {
  return b(t.status) === "pending" && t.dataflow_status === "waiting" ? "waiting" : t.status;
}
function w(t) {
  return b(t.status) === "error" ? y(t.error) : "";
}
function W(t) {
  const e = t.trim();
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "Pending";
}
function P(t) {
  return [...t].sort((e, n) => {
    const r = Date.parse(e.started_at || e.finished_at || "") || 0, i = Date.parse(n.started_at || n.finished_at || "") || 0;
    return i !== r ? i - r : n.run_id.localeCompare(e.run_id);
  });
}
function q(t, e = Date.now()) {
  if (!t) return "—";
  const n = Date.parse(t);
  if (!Number.isFinite(n)) return "—";
  const r = Math.round((e - n) / 1e3);
  if (r < 5) return "just now";
  if (r < 60) return `${r}s ago`;
  const i = Math.round(r / 60);
  if (i < 60) return `${i}m ago`;
  const o = Math.round(i / 60);
  if (o < 24) return `${o}h ago`;
  const s = Math.round(o / 24);
  return s < 30 ? `${s}d ago` : new Date(n).toLocaleDateString();
}
function H(t) {
  return t.length > 8 ? t.slice(0, 8) : t;
}
function J(t) {
  const e = Number(t) || 0;
  return e > 0 ? { label: `v${e}`, kind: "published", title: `Ran published version ${e}` } : { label: "Draft run", kind: "draft", title: "Ran your current draft — not a published version" };
}
function V(t) {
  const e = (t.origin || "").toLowerCase();
  return e === "automation" || t.automation_ref ? "Automation" : e === "draft" ? "Draft" : e === "published" ? "Manual" : "";
}
const L = /* @__PURE__ */ new Set(["completed", "failed", "cancelled", "canceled", "terminated"]);
function h(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function B(t, e) {
  if (!e) return !1;
  const n = h(t), r = h(n.data), i = Object.keys(r).length ? r : n, o = String(i.thread_id || n.thread_id || ""), s = String(n.topic || i.topic || "");
  return String(i.event_type || n.event_type || "") === "events.appended" && (o === e || !o && s === `kickside.thread.${e}`);
}
function T(t) {
  return !L.has(t.toLowerCase());
}
function j(t) {
  const e = t.toLowerCase();
  return e === "completed" || e === "complete" || e === "done" || e === "success" || e === "succeeded" ? "completed" : e === "failed" || e === "error" || e === "cancelled" || e === "canceled" || e === "terminated" ? "failed" : e === "running" || e === "active" || e === "executing" || e === "started" ? "running" : e === "pending" || e === "queued" || e === "waiting" || e === "blocked" || e === "ready" ? "pending" : "idle";
}
function G(t, e, n, r = !1) {
  const i = n.toLowerCase(), o = T(i), s = {};
  for (const a of Object.keys(t.nodes)) s[a] = "idle";
  for (const a of e) {
    if (!a.def_node_id || !(a.def_node_id in t.nodes)) continue;
    let u = j(a.status);
    o && N(t.nodes[a.def_node_id].kind, t.nodes[a.def_node_id].ref) && (u === "running" || u === "pending") && (u = "awaiting"), s[a.def_node_id] = u;
  }
  for (const a of Object.values(t.nodes))
    a.kind === "start" && n ? s[a.id] = "completed" : a.kind === "finish" ? i === "completed" ? s[a.id] = "completed" : o && (s[a.id] = "pending") : a.kind === "error" && i === "failed" && r && (s[a.id] = "failed");
  const d = {};
  for (const a of Object.values(t.edges)) {
    const u = s[a.source_id] || "idle", c = s[a.target_id] || "idle";
    u === "completed" && (c === "completed" || c === "failed") || u === "failed" && c === "failed" ? d[a.id] = "done" : u === "completed" && (c === "running" || c === "pending" || c === "awaiting") ? d[a.id] = "active" : d[a.id] = "idle";
  }
  return { active: o, node: s, edge: d };
}
function Y() {
  return { active: !1, node: {}, edge: {} };
}
function z(t) {
  return Object.values(t.nodes).find((e) => e.kind === "start")?.id || "";
}
function K(t) {
  const e = t;
  return Number(e?.response?.status ?? e?.status ?? 0);
}
export {
  b as a,
  W as b,
  w as c,
  T as d,
  G as e,
  M as f,
  Y as g,
  J as h,
  B as i,
  U as j,
  H as k,
  x as l,
  P as m,
  j as n,
  V as o,
  I as p,
  K as q,
  q as r,
  z as s,
  v as t,
  C as u,
  O as v,
  y as w
};
