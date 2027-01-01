import { q as S } from "./node-policy-DPNYAcJ6.js";
function d(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    if (t[n].type === e && t[n].content != null) return t[n];
}
function R(t) {
  const e = d(t, "node.input");
  return e ? e.content : null;
}
function A(t) {
  const e = d(t, "node.output");
  if (e) return e.content;
  const n = d(t, "node.result")?.content;
  if (n && typeof n == "object" && "data_ids" in n && "output" in n)
    return n.output ?? null;
  const r = d(t, "agent.action");
  if (r) {
    const o = r.content;
    if (o && typeof o == "object" && "result" in o) {
      const a = o.result;
      if (a != null) return a;
    }
    return o;
  }
  const i = d(t, "node.result");
  if (i) {
    const o = i.content;
    return o && typeof o == "object" && "data_ids" in o && "success" in o ? o.output ?? null : o;
  }
  return null;
}
const y = /^(failed|failure|error|node failed|step failed)\.?$/i, f = "This step failed.";
function p(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function g(...t) {
  for (const e of t) if (typeof e == "string" && e.trim()) return e.trim();
}
function D(t) {
  for (let e = t.length - 1; e >= 0; e--) {
    const n = t[e];
    if (n.type === "node.error" || n.type === "node.result" && (n.discriminator || "").startsWith("result.error")) return n;
  }
}
function E(t) {
  if (!p(t)) return { message: f, hasDetail: !1 };
  const e = g(t.code), n = g(t.message);
  return { message: n || f, code: e, detail: t, hasDetail: !!n };
}
function F(t) {
  const e = D(t);
  return e ? E(e.content) : null;
}
function I(t) {
  const e = t.trim();
  if (e.startsWith("{") || e.startsWith("["))
    try {
      return JSON.parse(e);
    } catch {
      return;
    }
}
function h(t) {
  const e = g(t.code), n = g(t.message);
  return n && !y.test(n) ? { message: n, code: e, generic: !1 } : { message: f, code: e, generic: !0 };
}
function M(t) {
  if (t == null) return { message: "", generic: !0 };
  if (p(t)) return h(t);
  const e = String(t).trim();
  if (!e) return { message: "", generic: !0 };
  const n = e.match(/^Node\s+\[[^\]]+\]\s+failed:\s*(.*)$/i), r = (n ? n[1] : e).trim(), i = I(r);
  return p(i) ? h(i) : !r || y.test(r) ? { message: f, generic: !0 } : { message: r, generic: !1 };
}
function N(t) {
  const e = M(t);
  return e.generic ? "" : e.message;
}
function w(t) {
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
function T(t) {
  let e = Number.POSITIVE_INFINITY, n = Number.NEGATIVE_INFINITY, r, i;
  for (const o of t) {
    if (!o.created_at) continue;
    const a = Date.parse(o.created_at);
    Number.isFinite(a) && (a < e && (e = a, r = o.created_at), a > n && (n = a, i = o.created_at));
  }
  return !Number.isFinite(e) || !Number.isFinite(n) ? {} : { startedAt: r, finishedAt: i, durationMs: Math.max(0, n - e) };
}
function x(t) {
  if (!Number.isFinite(t) || t < 0) return "—";
  if (t < 1e3) return `${Math.round(t)}ms`;
  if (t < 6e4) return `${(t / 1e3).toFixed(1)}s`;
  const e = Math.round(t / 1e3), n = Math.floor(e / 60), r = e % 60;
  return `${n}m ${r}s`;
}
function U(t) {
  if (typeof t == "string") return t;
  try {
    return JSON.stringify(t, null, 2);
  } catch {
    return String(t);
  }
}
function G(t, e = 40) {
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
function P(t, e = {}) {
  let n = F(t);
  if (!n && e.failed) {
    const r = N(e.runError);
    n = r ? { message: r, hasDetail: !0 } : { message: f, hasDetail: !1 };
  }
  return {
    dataUnavailable: t.some((r) => r.data_unavailable === !0),
    input: R(t),
    output: A(t),
    error: n,
    agentActions: w(t),
    timing: T(t)
  };
}
function v(t) {
  const e = t.toLowerCase();
  return e === "completed" || e === "complete" || e === "success" || e === "succeeded" ? "ok" : e === "failed" || e === "error" || e === "cancelled" || e === "canceled" || e === "terminated" ? "error" : "pending";
}
function W(t) {
  return v(t.status) === "pending" && t.dataflow_status === "waiting" ? "waiting" : t.status;
}
function H(t) {
  return v(t.status) === "error" ? N(t.error) : "";
}
function q(t) {
  const e = t.trim();
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "Pending";
}
function J(t) {
  return [...t].sort((e, n) => {
    const r = Date.parse(e.started_at || e.finished_at || "") || 0, i = Date.parse(n.started_at || n.finished_at || "") || 0;
    return i !== r ? i - r : n.run_id.localeCompare(e.run_id);
  });
}
function V(t, e = Date.now()) {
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
  const a = Math.round(o / 24);
  return a < 30 ? `${a}d ago` : new Date(n).toLocaleDateString();
}
function B(t) {
  return t.length > 8 ? t.slice(0, 8) : t;
}
function Y(t) {
  const e = Number(t) || 0;
  return e > 0 ? { label: `v${e}`, kind: "published", title: `Ran published version ${e}` } : { label: "Draft run", kind: "draft", title: "Ran your current draft — not a published version" };
}
function z(t) {
  const e = (t.origin || "").toLowerCase();
  return e === "automation" || t.automation_ref ? "Automation" : e === "simulation" || e === "draft" ? "Draft" : e === "published" ? "Manual" : "";
}
const k = /* @__PURE__ */ new Set(["completed", "failed", "cancelled", "canceled", "terminated"]);
function b(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function X(t, e) {
  if (!e) return !1;
  const n = b(t), r = b(n.data), i = Object.keys(r).length ? r : n, o = String(i.thread_id || n.thread_id || ""), a = String(n.topic || i.topic || "");
  return String(i.event_type || n.event_type || "") === "events.appended" && (o === e || !o && a === `kickside.thread.${e}`);
}
function L(t) {
  return !k.has(t.toLowerCase());
}
function C(t) {
  const e = t.toLowerCase();
  return e === "completed" || e === "complete" || e === "done" || e === "success" || e === "succeeded" ? "completed" : e === "failed" || e === "error" || e === "cancelled" || e === "canceled" || e === "terminated" ? "failed" : e === "running" || e === "active" || e === "executing" || e === "started" ? "running" : e === "pending" || e === "queued" || e === "waiting" || e === "blocked" || e === "ready" ? "pending" : "idle";
}
function j(t, e) {
  if (typeof t.duration_ms == "number" && Number.isFinite(t.duration_ms) && t.duration_ms >= 0)
    return Math.round(t.duration_ms);
  if (e !== "completed" && e !== "failed") return;
  const n = t.started_at || t.created_at, r = t.finished_at || t.updated_at;
  if (!n || !r) return;
  const i = Date.parse(n), o = Date.parse(r);
  if (!(!Number.isFinite(i) || !Number.isFinite(o) || o < i))
    return Math.round(o - i);
}
function K(t, e, n, r = !1) {
  const i = n.toLowerCase(), o = L(i), a = {}, m = {}, _ = {};
  for (const s of Object.keys(t.nodes)) a[s] = "idle";
  for (const s of e) {
    if (!s.def_node_id || !(s.def_node_id in t.nodes)) continue;
    let c = C(s.status);
    o && s.status.toLowerCase() === "waiting" && S(t.nodes[s.def_node_id].kind, t.nodes[s.def_node_id].ref) && (c = "awaiting"), a[s.def_node_id] = c;
    const u = j(s, c);
    u !== void 0 && (m[s.def_node_id] = u), c === "awaiting" && s.answer_route && (_[s.def_node_id] = s.answer_route);
  }
  for (const s of Object.values(t.nodes))
    s.kind === "start" && n ? a[s.id] = "completed" : s.kind === "finish" ? i === "completed" ? a[s.id] = "completed" : o && (a[s.id] = "pending") : s.kind === "error" && i === "failed" && r && (a[s.id] = "failed");
  const l = {};
  for (const s of Object.values(t.edges)) {
    const c = a[s.source_id] || "idle", u = a[s.target_id] || "idle";
    c === "completed" && (u === "completed" || u === "failed") || c === "failed" && u === "failed" ? l[s.id] = "done" : c === "completed" && (u === "running" || u === "pending" || u === "awaiting") ? l[s.id] = "active" : l[s.id] = "idle";
  }
  return { active: o, node: a, edge: l, durationMs: m, answerRoute: _ };
}
function Q() {
  return { active: !1, node: {}, edge: {}, durationMs: {}, answerRoute: {} };
}
function Z(t) {
  return Object.values(t.nodes).find((e) => e.kind === "start")?.id || "";
}
function O(t) {
  const e = t;
  return Number(e?.response?.status ?? e?.status ?? 0);
}
const tt = "Cleaned up", et = "Information about this run is no longer kept, which is normal because finished runs are removed after a while.";
function nt(t) {
  return O(t) === 404;
}
export {
  tt as R,
  v as a,
  q as b,
  H as c,
  K as d,
  L as e,
  x as f,
  nt as g,
  Q as h,
  X as i,
  Y as j,
  W as k,
  B as l,
  P as m,
  C as n,
  J as o,
  M as p,
  z as q,
  V as r,
  Z as s,
  O as t,
  A as u,
  U as v,
  G as w,
  et as x,
  N as y
};
