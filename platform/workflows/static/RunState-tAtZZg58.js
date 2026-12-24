import { defineComponent as V, ref as x, onBeforeUnmount as be, openBlock as o, createElementBlock as a, createElementVNode as g, createTextVNode as T, toDisplayString as l, createCommentVNode as c, normalizeClass as H, computed as p, unref as k, Fragment as b, renderList as J, resolveComponent as We, createBlock as U, resolveDynamicComponent as He, withCtx as Ve, createVNode as X, withDirectives as B, reactive as ye, watch as G, onMounted as qe } from "vue";
import { host as Te, on as ke } from "@wippy-fe/proxy";
import { u as ze } from "./wc-runtime-BGqR6wyP.js";
import { v as P, l as Ke } from "./cutTitle-6veEhyuz.js";
import { g as Se, a as Y, h as we } from "./node-policy-DPNYAcJ6.js";
import { n as xe, b as le, j as Ge, d as Xe, u as Je, t as Ye, o as Qe } from "./http-error-7zUgxzVo.js";
import Ze from "markdown-it";
function _(e) {
  return typeof e == "string" && e !== "" ? e : void 0;
}
function A(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Ce(e) {
  const t = Y(e);
  return {
    id: String(t.id || ""),
    title: String(t.title || ""),
    kind: String(t.kind || "step"),
    status: String(t.status || "pending"),
    started_at: _(t.started_at),
    finished_at: _(t.finished_at),
    duration_ms: A(t.duration_ms),
    iteration: A(t.iteration),
    reason: _(t.reason),
    code: _(t.code),
    note: _(t.note),
    answer_route: _(t.answer_route),
    steps: Array.isArray(t.steps) ? t.steps.map(Ce) : []
  };
}
function et(e) {
  const t = Y(e), n = Y(t.counts);
  return {
    dataflow_id: String(t.dataflow_id || ""),
    title: String(t.title || ""),
    status: String(t.status || "pending"),
    started_at: _(t.started_at),
    finished_at: _(t.finished_at),
    duration_ms: A(t.duration_ms),
    run_id: _(t.run_id),
    workflow_id: _(t.workflow_id),
    reason: _(t.reason),
    code: _(t.code),
    ...t.result !== void 0 ? { result: t.result } : {},
    counts: { total: A(n.total) ?? 0, done: A(n.done) ?? 0, failed: A(n.failed) ?? 0, running: A(n.running) ?? 0 },
    steps: Array.isArray(t.steps) ? t.steps.map(Ce) : []
  };
}
async function tt(e) {
  const t = await Se(`/api/v1/workflow-runs/${encodeURIComponent(e)}/state`);
  return et(t.state);
}
async function nt(e, t) {
  const n = await Se(`/api/v1/workflow-runs/${encodeURIComponent(e)}/steps/${encodeURIComponent(t)}`), r = Y(n.step);
  return {
    id: String(r.id || t),
    status: String(r.status || ""),
    ...r.output !== void 0 ? { output: r.output } : {}
  };
}
const st = { class: "rs-failure" }, ot = { class: "rs-sentence" }, rt = ["aria-expanded"], Ie = /* @__PURE__ */ V({
  __name: "RunFailure",
  props: {
    sentence: {},
    detail: {}
  },
  setup(e) {
    const t = e, n = x(!1), r = x("idle");
    let s;
    const m = `run-failure-${Math.random().toString(36).slice(2, 10)}`;
    async function f() {
      clearTimeout(s), r.value = await navigator.clipboard.writeText(t.detail).then(() => "copied", () => "failed"), s = setTimeout(() => {
        r.value = "idle";
      }, 2e3);
    }
    return be(() => clearTimeout(s)), (v, y) => (o(), a("div", st, [
      g("p", ot, [
        T(l(e.sentence) + " ", 1),
        e.detail ? (o(), a("button", {
          key: 0,
          type: "button",
          class: "rs-inline",
          "aria-expanded": n.value,
          "aria-controls": m,
          onClick: y[0] || (y[0] = (d) => n.value = !n.value)
        }, l(n.value ? "Hide details" : "Error details"), 9, rt)) : c("", !0)
      ]),
      e.detail && n.value ? (o(), a("div", {
        key: 0,
        id: m,
        class: "rs-raw"
      }, [
        g("pre", null, l(e.detail), 1),
        g("button", {
          type: "button",
          class: "rs-inline",
          onClick: f
        }, l(r.value === "copied" ? "Copied" : r.value === "failed" ? "Could not copy" : "Copy"), 1)
      ])) : c("", !0)
    ]));
  }
}), at = {
  key: 0,
  viewBox: "0 0 16 16"
}, it = {
  key: 1,
  viewBox: "0 0 16 16"
}, ut = {
  key: 2,
  viewBox: "0 0 16 16"
}, lt = {
  key: 0,
  d: "M5 8.25l2.1 2.1L11 6"
}, dt = {
  key: 1,
  d: "M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5"
}, ct = {
  key: 2,
  d: "M6.4 5.5v5M9.6 5.5v5"
}, pt = {
  key: 3,
  d: "M5.25 8h5.5"
}, Ae = /* @__PURE__ */ V({
  __name: "RunGlyph",
  props: {
    tone: {}
  },
  setup(e) {
    return (t, n) => (o(), a("span", {
      class: H(["rs-mark", `rs-mark--${e.tone}`]),
      "aria-hidden": "true"
    }, [
      e.tone === "running" ? (o(), a("svg", at, [...n[0] || (n[0] = [
        g("circle", {
          cx: "8",
          cy: "8",
          r: "6",
          fill: "none",
          stroke: "currentColor",
          "stroke-opacity": ".25",
          "stroke-width": "2"
        }, null, -1),
        g("path", {
          class: "spin",
          d: "M8 2a6 6 0 0 1 6 6"
        }, null, -1)
      ])])) : e.tone === "pending" || e.tone === "idle" ? (o(), a("svg", it, [...n[1] || (n[1] = [
        g("circle", {
          cx: "8",
          cy: "8",
          r: "5.25",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, null, -1)
      ])])) : (o(), a("svg", ut, [
        n[2] || (n[2] = g("circle", {
          cx: "8",
          cy: "8",
          r: "7",
          class: "rs-mark-disc"
        }, null, -1)),
        e.tone === "completed" ? (o(), a("path", lt)) : e.tone === "failed" ? (o(), a("path", dt)) : e.tone === "awaiting" ? (o(), a("path", ct)) : (o(), a("path", pt))
      ]))
    ], 2));
  }
}), Q = new Ze({ html: !1, linkify: !0 }), ft = Q.validateLink.bind(Q);
Q.validateLink = (e) => {
  if (e.startsWith("//") || e.includes("\\") || !ft(e)) return !1;
  const t = /^[a-z][a-z0-9+.-]*:/i.exec(e)?.[0].toLowerCase();
  return t === void 0 || t === "http:" || t === "https:" || t === "mailto:";
};
function vt(e) {
  return Q.render(e);
}
function ht(e, t) {
  if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const r = (e.target instanceof Element ? e.target.closest("a[href]") : null)?.getAttribute("href");
  r?.startsWith("/") && !r.startsWith("//") && (e.preventDefault(), t(r));
}
function Ee(e) {
  return e === "cancelled" || e === "terminated";
}
function gt(e) {
  return le(Ge({ status: e.status }));
}
function q(e) {
  if (e.status === "waiting") return "waiting";
  if (Ee(e.status)) return "stopped";
  const t = xe(e.status);
  return t === "completed" || t === "failed" ? t : "running";
}
function de(e) {
  return Xe(e.status);
}
function S(e) {
  return e.status === "waiting" ? "awaiting" : Ee(e.status) ? "stopped" : xe(e.status);
}
function mt(e, t) {
  const n = S(e);
  return n === "completed" || n === "running" ? "" : n === "pending" || n === "idle" ? t === "completed" ? "Skipped" : t === "failed" || t === "stopped" ? "Not started" : "" : le(e.status);
}
function j(e, t) {
  const n = t && { each: "Item", loop: "Round" }[t.kind];
  if (!n || e.iteration === void 0) return e.title;
  const r = `${n} ${e.iteration}`;
  return t.steps.every((s) => s.title === e.title) ? r : `${r}: ${e.title}`;
}
function _e(e, t = !1) {
  if (!Number.isFinite(e) || e < 950) return "";
  if (e < 9950 && !t) return `${(e / 1e3).toFixed(1)} s`;
  const n = t ? Math.floor(e / 1e3) : Math.round(e / 1e3);
  if (n < 60) return `${n} s`;
  const r = Math.floor(n / 60);
  return r < 60 ? `${r} min ${n % 60} s` : `${Math.floor(r / 60)} h ${r % 60} min`;
}
function yt(e, t) {
  if (!e) return;
  const n = Date.parse(e);
  return Number.isFinite(n) ? Math.max(0, t - n) : void 0;
}
function Le(e, t, n, r) {
  if (n !== void 0) return _e(n);
  const s = e ? yt(t, r) : void 0;
  return s === void 0 ? "" : _e(s, !0);
}
function Re(e, t) {
  return Le(de(e), e.started_at, e.duration_ms, t);
}
function Ne(e, t) {
  const n = S(e);
  return Le(n === "running" || n === "awaiting", e.started_at, e.duration_ms, t);
}
function Z(e) {
  return e.steps.length === 1;
}
function Me(e) {
  return Z(e) ? e.steps[0].steps : e.steps;
}
function ce(e) {
  const t = q(e);
  if (t === "completed") return [];
  if (t === "failed") return e.steps.filter((r) => S(r) === "failed").slice(0, 1);
  if (t === "stopped")
    return e.steps.filter((s) => ["running", "awaiting", "stopped"].includes(S(s))).slice(0, 1);
  const n = t === "waiting" ? "awaiting" : "running";
  return e.steps.filter((r) => S(r) === n);
}
function kt(e) {
  const t = [...e.steps].reverse().find((n) => ["running", "awaiting"].includes(S(n)));
  return t ? `Using ${t.title}` : e.kind === "agent" ? "Working on the answer" : "Working";
}
const wt = {
  agent_not_found: "The agent for this step no longer exists, or it is no longer shared with you.",
  agent_model_required: "The agent for this step has no model.",
  AGENT_LOAD_FAILED: "The agent for this step could not be loaded.",
  AGENT_EXEC_FAILED: "The agent ran into an error before it finished.",
  UNPRODUCTIVE_STEPS: "The agent ended without an answer.",
  TOOL_EXEC_FAILED: "A tool the agent used failed.",
  STEP_FUNCTION_FAILED: "The agent ran into an error before it finished.",
  DELEGATION_FAILED: "The agent could not hand the work to another agent.",
  INPUT_VALIDATION_FAILED: "This step got data it cannot use.",
  INPUT_MISSING: "This step got no data to work with.",
  NO_INPUT_DATA: "This step got no data to work with.",
  ITERATION_FAILED: "One of the items failed.",
  MAX_ITERATIONS_EXCEEDED: "The step repeated as often as it may and did not finish.",
  CHILD_WORKFLOW_FAILED: "The workflow this step runs failed.",
  SIGNAL_TIMEOUT: "Nobody answered in time.",
  tool_approval_required: "This step needs a tool that asks for approval first, and nobody can be asked here.",
  tool_approval_unchecked: "This step was stopped because it could not be checked whether its tool needs approval."
};
function ue(e) {
  return e && wt[e] || "This step stopped with an error.";
}
function _t(e) {
  if (q(e) !== "failed") return null;
  const t = ce(e)[0];
  return t ? { step: j(t), sentence: ue(t.code), detail: t.reason ?? e.reason ?? "" } : { step: "", sentence: e.code ? ue(e.code) : "The run stopped with an error.", detail: e.reason ?? "" };
}
function W(e, t, n) {
  return e === 1 ? t : n;
}
const $t = {
  each: ["item", "items"],
  loop: ["round", "rounds"],
  agent: ["action", "actions"]
};
function De(e, t, n) {
  const [r, s] = $t[t] ?? ["step", "steps"], m = t === "each" || t === "loop", f = /* @__PURE__ */ new Map();
  for (const d of e) {
    const w = m ? d.iteration : d.id;
    f.set(w, (f.get(w) ?? !0) && S(d) === "completed");
  }
  const v = f.size, y = [...f.values()].filter(Boolean).length;
  return n ? `${y} ${W(y, r, s)}` : y === v ? `${v} ${W(v, r, s)}` : `${y} of ${v} ${W(v, r, s)} done`;
}
function bt(e) {
  return e.steps.length ? De(e.steps, e.kind, !1) : "";
}
function Tt(e, t) {
  const n = Date.parse(e.started_at ?? "");
  return de(e) && !Z(e) && ce(e).some((s) => Math.abs(Date.parse(s.started_at ?? "") - n) < 1e3) ? "" : Re(e, t);
}
function St(e, t) {
  const n = Z(e), r = De(Me(e), n ? e.steps[0].kind : "", !n && q(e) === "completed"), s = Tt(e, t);
  return s ? `${r}, ${s}` : r;
}
function xt(e) {
  return e.steps.length > 0 || e.reason ? !0 : S(e) === "completed";
}
function Ct(e) {
  return !e.workflow_id || !e.run_id ? "" : `/workflows/${encodeURIComponent(e.workflow_id)}/runs/${encodeURIComponent(e.run_id)}`;
}
function It(e) {
  if (q(e) !== "waiting") return "";
  const t = (n) => {
    for (const r of n) {
      const s = r.answer_route || t(r.steps);
      if (s) return s;
    }
    return "";
  };
  return t(e.steps);
}
const At = 8;
function Et(e) {
  const t = e.replace(/_/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function Lt(e) {
  if (typeof e == "string") return e;
  if (typeof e == "number") return e.toLocaleString("en-US");
  if (typeof e == "boolean") return e ? "Yes" : "No";
  if (Array.isArray(e) && e.length && e.every((t) => typeof t == "string" || typeof t == "number")) return e.join(", ");
}
function ee(e, t = 24) {
  if (e == null || e === "") return { kind: "none" };
  if (typeof e == "string") return { kind: "text", text: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const m = Object.entries(e);
    if (!m.length) return { kind: "none" };
    if (m.length === 1 && m[0][1] !== null && ["string", "object"].includes(typeof m[0][1])) return ee(m[0][1], t);
    const f = m.map(([v, y]) => ({ label: Et(v), value: Lt(y) }));
    if (f.length <= At && f.every((v) => v.value !== void 0 && v.value.length <= 160))
      return { kind: "facts", facts: f };
  }
  const n = Je(Ye(e), t), r = Object.keys(e).length;
  return { kind: "json", summary: Array.isArray(e) ? `A list of ${r} ${W(r, "entry", "entries")}.` : `Data in ${r} ${W(r, "part", "parts")}.`, text: n.preview, hiddenLines: n.hiddenLines };
}
const $e = { open: !1, steps: [], result: !1 };
function Oe(e) {
  return `kickside-run-state:${e}`;
}
function Rt(e, t) {
  if (!t) return { ...$e, steps: [] };
  const n = JSON.parse(e.getItem(Oe(t)) || "null");
  return !n || typeof n != "object" ? { ...$e, steps: [] } : {
    open: n.open === !0,
    steps: Array.isArray(n.steps) ? n.steps.filter((r) => typeof r == "string") : [],
    result: n.result === !0
  };
}
function Nt(e, t, n) {
  t && e.setItem(Oe(t), JSON.stringify(n));
}
const Mt = ["innerHTML"], Dt = {
  key: 1,
  class: "rs-facts"
}, Ot = { key: 2 }, Ft = ["aria-expanded"], Ut = {
  key: 0,
  class: "rs-json"
}, Fe = /* @__PURE__ */ V({
  __name: "RunValue",
  props: {
    value: {}
  },
  setup(e) {
    const t = e, n = p(() => ee(t.value)), r = x(!1), s = p(() => n.value.kind === "text" ? vt(n.value.text) : "");
    return (m, f) => n.value.kind === "text" ? (o(), a("div", {
      key: 0,
      class: "kx-chat-intro-markdown",
      onClick: f[0] || (f[0] = (v) => k(ht)(v, k(Te).navigate)),
      innerHTML: s.value
    }, null, 8, Mt)) : n.value.kind === "facts" ? (o(), a("dl", Dt, [
      (o(!0), a(b, null, J(n.value.facts, (v) => (o(), a(b, {
        key: v.label
      }, [
        g("dt", null, l(v.label), 1),
        g("dd", null, l(v.value), 1)
      ], 64))), 128))
    ])) : n.value.kind === "json" ? (o(), a("div", Ot, [
      g("p", null, [
        T(l(n.value.summary) + " ", 1),
        g("button", {
          type: "button",
          class: "rs-inline",
          "aria-expanded": r.value,
          onClick: f[1] || (f[1] = (v) => r.value = !r.value)
        }, l(r.value ? "Hide data" : "Show data"), 9, Ft)
      ]),
      r.value ? (o(), a("pre", Ut, [
        T(l(n.value.text), 1),
        n.value.hiddenLines ? (o(), a(b, { key: 0 }, [
          T(`
… ` + l(n.value.hiddenLines) + " more lines", 1)
        ], 64)) : c("", !0)
      ])) : c("", !0)
    ])) : c("", !0);
  }
}), Bt = ["data-step-status", "data-step-title"], Pt = { class: "rs-name kx-cut" }, jt = {
  key: 0,
  class: "rs-sr"
}, Wt = { class: "rs-aside" }, Ht = {
  key: 0,
  class: "rs-word"
}, Vt = {
  key: 1,
  class: "rs-dur"
}, qt = {
  key: 2,
  class: "rs-dur"
}, zt = {
  key: 1,
  class: "rs-caret",
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
}, Kt = {
  key: 0,
  class: "rs-detail"
}, Gt = {
  key: 1,
  class: "rs-sentence",
  role: "alert"
}, Xt = {
  key: 4,
  class: "rs-quiet"
}, Jt = /* @__PURE__ */ V({
  name: "RunStepRow",
  __name: "RunStepRow",
  props: {
    step: {},
    now: {},
    run: {},
    parent: {},
    opened: {},
    details: {}
  },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = p(() => S(n.step)), m = p(() => j(n.step, n.parent)), f = p(() => mt(n.step, n.run)), v = p(() => Ne(n.step, n.now)), y = p(() => xt(n.step)), d = p(() => y.value && n.opened.includes(n.step.id)), w = p(() => n.details[n.step.id]), M = p(() => w.value?.detail?.output), te = p(() => s.value === "completed" && !n.step.steps.length && !!w.value?.detail && ee(M.value).kind === "none");
    return (z, $) => {
      const E = We("RunStepRow", !0);
      return o(), a("li", {
        class: H(["rs-step", `rs-step--${s.value}`]),
        "data-step-status": e.step.status,
        "data-step-title": m.value
      }, [
        (o(), U(He(y.value ? "button" : "div"), {
          type: y.value ? "button" : void 0,
          class: "rs-row",
          "aria-expanded": y.value ? d.value : void 0,
          onClick: $[0] || ($[0] = (L) => y.value && r("toggle", e.step))
        }, {
          default: Ve(() => [
            X(Ae, { tone: s.value }, null, 8, ["tone"]),
            B((o(), a("span", Pt, [
              T(l(m.value), 1)
            ])), [
              [k(P)]
            ]),
            f.value ? c("", !0) : (o(), a("span", jt, l(k(le)(e.step.status)), 1)),
            g("span", Wt, [
              f.value ? (o(), a("span", Ht, l(f.value), 1)) : c("", !0),
              e.step.steps.length ? (o(), a("span", Vt, l(k(bt)(e.step)), 1)) : c("", !0),
              v.value ? (o(), a("span", qt, l(v.value), 1)) : c("", !0)
            ]),
            y.value ? (o(), a("svg", zt, [...$[2] || ($[2] = [
              g("path", { d: "M6 4l4 4-4 4" }, null, -1)
            ])])) : c("", !0)
          ]),
          _: 1
        }, 8, ["type", "aria-expanded"])),
        d.value ? (o(), a("div", Kt, [
          s.value === "failed" && e.step.reason ? (o(), U(Ie, {
            key: 0,
            sentence: k(ue)(e.step.code),
            detail: e.step.reason
          }, null, 8, ["sentence", "detail"])) : c("", !0),
          w.value?.error ? (o(), a("p", Gt, l(w.value.error), 1)) : c("", !0),
          e.step.steps.length ? (o(), a("ol", {
            key: 2,
            class: H(["rs-steps", { "rs-steps--apart": e.step.kind === "each" }])
          }, [
            (o(!0), a(b, null, J(e.step.steps, (L) => (o(), U(E, {
              key: L.id,
              step: L,
              now: e.now,
              run: e.run,
              parent: e.step,
              opened: e.opened,
              details: e.details,
              onToggle: $[1] || ($[1] = (K) => r("toggle", K))
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ], 2)) : M.value !== void 0 ? (o(), U(Fe, {
            key: 3,
            class: "rs-output",
            value: M.value
          }, null, 8, ["value"])) : c("", !0),
          te.value ? (o(), a("p", Xt, "This step returned nothing.")) : c("", !0)
        ])) : c("", !0)
      ], 10, Bt);
    };
  }
}), Yt = ["data-run-status", "aria-label", "aria-busy"], Qt = { class: "rs-head" }, Zt = { class: "rs-title kx-cut" }, en = {
  key: 0,
  class: "rs-chip kx-tag-sm"
}, tn = {
  key: 1,
  class: "rs-time"
}, nn = {
  key: 0,
  class: "rs-main"
}, sn = {
  key: 0,
  class: "rs-sentence",
  role: "alert"
}, on = {
  key: 0,
  class: "rs-at kx-cut"
}, rn = ["aria-expanded"], an = {
  key: 3,
  class: "rs-quiet"
}, un = {
  key: 4,
  class: "rs-at kx-cut"
}, ln = {
  key: 5,
  class: "rs-now"
}, dn = { class: "rs-name kx-cut" }, cn = {
  key: 0,
  class: "rs-dur"
}, pn = {
  key: 0,
  class: "rs-quiet"
}, fn = {
  key: 6,
  class: "rs-quiet"
}, vn = ["inert"], hn = { class: "rs-fold-inner" }, gn = { class: "rs-steps" }, mn = {
  key: 2,
  class: "rs-foot"
}, yn = ["aria-expanded"], xn = /* @__PURE__ */ V({
  __name: "RunState",
  setup(e) {
    const t = ze(), n = p(() => t.value?.dataflowId || ""), r = p(() => t.value?.title || "Run"), s = x(null), m = x(""), f = x(Date.now()), v = `run-state-body-${Math.random().toString(36).slice(2, 10)}`;
    function y() {
      return window.sessionStorage;
    }
    const d = ye(Rt(y(), n.value));
    G(d, (i) => Nt(y(), n.value, i), { deep: !0 });
    const w = ye({});
    function M(i) {
      return Qe(i) === 404 ? "This run is no longer kept." : i?.code === "ERR_NETWORK" ? "No connection. The run shows again when it is back." : we(i, "Couldn’t read this run.");
    }
    const te = Ke();
    let z = !1, $ = !1;
    async function E() {
      if (!n.value) return;
      if (z) {
        $ = !0;
        return;
      }
      z = !0;
      const i = te();
      try {
        const u = await tt(n.value);
        i() && (s.value = u, m.value = "");
      } catch (u) {
        i() && (m.value = M(u));
      } finally {
        z = !1, $ && ($ = !1, E());
      }
    }
    async function L(i) {
      const u = w[i.id];
      if (!(u && (u.loading || u.detail && u.status === i.status))) {
        w[i.id] = { status: i.status, loading: !0, error: "", detail: u?.detail ?? null };
        try {
          const h = await nt(n.value, i.id);
          w[i.id] = { status: i.status, loading: !1, error: "", detail: h };
        } catch (h) {
          w[i.id] = { status: i.status, loading: !1, error: we(h, "Couldn’t read this step."), detail: null };
        }
      }
    }
    function K(i, u) {
      for (const h of i) {
        if (h.id === u) return h;
        const me = K(h.steps, u);
        if (me) return me;
      }
    }
    function Ue(i) {
      const u = d.steps.indexOf(i.id);
      if (u >= 0) {
        d.steps.splice(u, 1);
        return;
      }
      d.steps.push(i.id), L(i);
    }
    G(s, (i) => {
      if (i)
        for (const u of d.steps) {
          const h = K(i.steps, u);
          h && L(h);
        }
    });
    const pe = p(() => s.value?.title || r.value), R = p(() => s.value ? q(s.value) : "running"), ne = p(() => s.value ? gt(s.value) : ""), se = p(() => s.value ? de(s.value) : !0), N = p(() => s.value ? Z(s.value) : !1), fe = p(() => s.value ? Re(s.value, f.value) : ""), Be = p(() => s.value ? St(s.value, f.value) : ""), C = p(() => s.value ? ce(s.value) : []), D = p(() => s.value ? _t(s.value) : null), oe = p(() => s.value ? Ct(s.value) : ""), re = p(() => s.value ? It(s.value) : ""), Pe = p(() => R.value === "completed" && ee(s.value?.result).kind !== "none"), ve = p(() => s.value ? Me(s.value) : []), O = p(() => ve.value.length > 0), he = x(null), ae = x(!1);
    let F = null;
    G(he, (i) => {
      F?.disconnect(), F = null, i && (F = new ResizeObserver(() => {
        d.result || (ae.value = i.scrollHeight > i.clientHeight + 1);
      }), F.observe(i));
    });
    let I = null;
    G([se, s], ([i, u]) => {
      i && u && !I && (I = setInterval(() => {
        f.value = Date.now();
      }, 1e3)), !i && I && (clearInterval(I), I = null);
    }, { immediate: !0 });
    function je(i) {
      return N.value ? kt(i) : j(i);
    }
    function ge(i) {
      i && Te.navigate(i);
    }
    const ie = [];
    return qe(() => {
      E(), n.value && (ie.push(ke(`dataflow:${n.value}`, () => {
        E();
      })), ie.push(ke("@reconnect", () => {
        E();
      })));
    }), be(() => {
      for (const i of ie) i();
      I && clearInterval(I), F?.disconnect();
    }), (i, u) => (o(), a("section", {
      class: H(["rs", [`rs--${R.value}`, { "rs--open": O.value && d.open }]]),
      "data-run-status": s.value?.status || "loading",
      "aria-label": `Run ${pe.value}`,
      "aria-busy": !s.value && !m.value
    }, [
      g("header", Qt, [
        B((o(), a("h3", Zt, [
          T(l(pe.value), 1)
        ])), [
          [k(P)]
        ]),
        ne.value ? (o(), a("span", en, l(ne.value), 1)) : c("", !0),
        fe.value && !O.value ? (o(), a("span", tn, l(fe.value), 1)) : c("", !0)
      ]),
      m.value || s.value ? (o(), a("div", nn, [
        m.value ? (o(), a("p", sn, l(m.value), 1)) : c("", !0),
        D.value ? (o(), a(b, { key: 1 }, [
          D.value.step && !N.value ? B((o(), a("p", on, [
            u[4] || (u[4] = T("Failed at ", -1)),
            g("b", null, l(D.value.step), 1)
          ])), [
            [k(P)]
          ]) : c("", !0),
          X(Ie, {
            sentence: D.value.sentence,
            detail: D.value.detail
          }, null, 8, ["sentence", "detail"])
        ], 64)) : Pe.value ? (o(), a(b, { key: 2 }, [
          g("div", {
            ref_key: "resultBox",
            ref: he,
            class: H(["rs-result", { "rs-result--all": d.result, "rs-result--cut": ae.value && !d.result }])
          }, [
            X(Fe, {
              value: s.value?.result
            }, null, 8, ["value"])
          ], 2),
          ae.value || d.result ? (o(), a("button", {
            key: 0,
            type: "button",
            class: "rs-inline",
            "aria-expanded": d.result,
            onClick: u[0] || (u[0] = (h) => d.result = !d.result)
          }, l(d.result ? "Show less" : "Show all"), 9, rn)) : c("", !0)
        ], 64)) : s.value && R.value === "completed" ? (o(), a("p", an, "The run returned nothing.")) : R.value === "stopped" && C.value.length && !N.value ? B((o(), a("p", un, [
          T(l(ne.value) + " at ", 1),
          g("b", null, l(k(j)(C.value[0])), 1)
        ])), [
          [k(P)]
        ]) : se.value && C.value.length && !(d.open && !N.value) ? (o(), a("ul", ln, [
          (o(!0), a(b, null, J(C.value.slice(0, 3), (h) => (o(), a("li", {
            key: h.id,
            class: "rs-now-row"
          }, [
            X(Ae, {
              tone: k(S)(h)
            }, null, 8, ["tone"]),
            B((o(), a("span", dn, [
              R.value === "waiting" ? (o(), a(b, { key: 0 }, [
                u[5] || (u[5] = T("Needs an answer at ", -1)),
                g("b", null, l(k(j)(h)), 1)
              ], 64)) : (o(), a(b, { key: 1 }, [
                T(l(je(h)), 1)
              ], 64))
            ])), [
              [k(P)]
            ]),
            N.value ? c("", !0) : (o(), a("span", cn, l(k(Ne)(h, f.value)), 1))
          ]))), 128)),
          C.value.length > 3 ? (o(), a("li", pn, "and " + l(C.value.length - 3) + " more", 1)) : c("", !0)
        ])) : s.value && se.value && !C.value.length ? (o(), a("p", fn, "Starting")) : c("", !0)
      ])) : c("", !0),
      O.value ? (o(), a("div", {
        key: 1,
        id: v,
        class: "rs-fold",
        inert: !d.open
      }, [
        g("div", hn, [
          g("ol", gn, [
            (o(!0), a(b, null, J(ve.value, (h) => (o(), U(Jt, {
              key: h.id,
              step: h,
              now: f.value,
              run: R.value,
              parent: N.value ? s.value.steps[0] : void 0,
              opened: d.steps,
              details: w,
              onToggle: Ue
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ])
        ])
      ], 8, vn)) : c("", !0),
      O.value || oe.value || re.value ? (o(), a("footer", mn, [
        O.value ? (o(), a("button", {
          key: 0,
          type: "button",
          class: "rs-toggle",
          "aria-expanded": d.open,
          "aria-controls": v,
          onClick: u[1] || (u[1] = (h) => d.open = !d.open)
        }, [
          u[6] || (u[6] = g("svg", {
            class: "rs-caret",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            g("path", { d: "M6 4l4 4-4 4" })
          ], -1)),
          g("span", null, l(Be.value), 1)
        ], 8, yn)) : c("", !0),
        re.value ? (o(), a("button", {
          key: 1,
          type: "button",
          class: "rs-open kx-btn kx-btn-primary sm",
          onClick: u[2] || (u[2] = (h) => ge(re.value))
        }, "Answer")) : oe.value ? (o(), a("button", {
          key: 2,
          type: "button",
          class: "rs-open kx-btn kx-btn-ghost sm",
          onClick: u[3] || (u[3] = (h) => ge(oe.value))
        }, "Open run")) : c("", !0)
      ])) : c("", !0)
    ], 10, Yt));
  }
});
export {
  xn as default
};
