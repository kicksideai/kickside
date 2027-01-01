import { defineComponent as H, ref as I, onBeforeUnmount as Se, openBlock as o, createElementBlock as r, createElementVNode as g, createTextVNode as T, toDisplayString as d, createCommentVNode as c, normalizeClass as G, computed as f, unref as k, Fragment as b, renderList as X, resolveComponent as qe, createBlock as U, resolveDynamicComponent as Ve, withCtx as ze, createVNode as K, withDirectives as B, reactive as ke, watch as z, onMounted as Ke } from "vue";
import { host as xe, on as we } from "@wippy-fe/proxy";
import { u as Xe } from "./wc-runtime-BGqR6wyP.js";
import { v as P, l as Je } from "./cutTitle-6veEhyuz.js";
import { g as Ce, a as J, h as _e } from "./node-policy-DPNYAcJ6.js";
import { n as Ie, b as ue, k as Ye, e as Qe, w as Ze, v as et, R as tt, x as nt, g as $e } from "./run-gone-RtdIgm1P.js";
import st from "markdown-it";
function w(e) {
  return typeof e == "string" && e !== "" ? e : void 0;
}
function A(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Ee(e) {
  const t = J(e);
  return {
    id: String(t.id || ""),
    title: String(t.title || ""),
    kind: String(t.kind || "step"),
    status: String(t.status || "pending"),
    started_at: w(t.started_at),
    finished_at: w(t.finished_at),
    duration_ms: A(t.duration_ms),
    iteration: A(t.iteration),
    reason: w(t.reason),
    code: w(t.code),
    note: w(t.note),
    answer_route: w(t.answer_route),
    steps: Array.isArray(t.steps) ? t.steps.map(Ee) : []
  };
}
function ot(e) {
  const t = J(e), n = J(t.counts);
  return {
    dataflow_id: String(t.dataflow_id || ""),
    title: String(t.title || ""),
    status: String(t.status || "pending"),
    started_at: w(t.started_at),
    finished_at: w(t.finished_at),
    duration_ms: A(t.duration_ms),
    run_id: w(t.run_id),
    workflow_id: w(t.workflow_id),
    reason: w(t.reason),
    code: w(t.code),
    ...t.result !== void 0 ? { result: t.result } : {},
    counts: { total: A(n.total) ?? 0, done: A(n.done) ?? 0, failed: A(n.failed) ?? 0, running: A(n.running) ?? 0 },
    steps: Array.isArray(t.steps) ? t.steps.map(Ee) : []
  };
}
async function rt(e) {
  const t = await Ce(`/api/v1/workflow-runs/${encodeURIComponent(e)}/state`);
  return ot(t.state);
}
async function at(e, t) {
  const n = await Ce(`/api/v1/workflow-runs/${encodeURIComponent(e)}/steps/${encodeURIComponent(t)}`), a = J(n.step);
  return {
    id: String(a.id || t),
    status: String(a.status || ""),
    ...a.output !== void 0 ? { output: a.output } : {}
  };
}
const it = { class: "rs-failure" }, ut = { class: "rs-sentence" }, lt = ["aria-expanded"], Re = /* @__PURE__ */ H({
  __name: "RunFailure",
  props: {
    sentence: {},
    detail: {}
  },
  setup(e) {
    const t = e, n = I(!1), a = I("idle");
    let s;
    const m = `run-failure-${Math.random().toString(36).slice(2, 10)}`;
    async function l() {
      clearTimeout(s), a.value = await navigator.clipboard.writeText(t.detail).then(() => "copied", () => "failed"), s = setTimeout(() => {
        a.value = "idle";
      }, 2e3);
    }
    return Se(() => clearTimeout(s)), (v, y) => (o(), r("div", it, [
      g("p", ut, [
        T(d(e.sentence) + " ", 1),
        e.detail ? (o(), r("button", {
          key: 0,
          type: "button",
          class: "rs-inline",
          "aria-expanded": n.value,
          "aria-controls": m,
          onClick: y[0] || (y[0] = (_) => n.value = !n.value)
        }, d(n.value ? "Hide details" : "Error details"), 9, lt)) : c("", !0)
      ]),
      e.detail && n.value ? (o(), r("div", {
        key: 0,
        id: m,
        class: "rs-raw"
      }, [
        g("pre", null, d(e.detail), 1),
        g("button", {
          type: "button",
          class: "rs-inline",
          onClick: l
        }, d(a.value === "copied" ? "Copied" : a.value === "failed" ? "Could not copy" : "Copy"), 1)
      ])) : c("", !0)
    ]));
  }
}), dt = {
  key: 0,
  viewBox: "0 0 16 16"
}, ct = {
  key: 1,
  viewBox: "0 0 16 16"
}, pt = {
  key: 2,
  viewBox: "0 0 16 16"
}, ft = {
  key: 0,
  d: "M5 8.25l2.1 2.1L11 6"
}, vt = {
  key: 1,
  d: "M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5"
}, ht = {
  key: 2,
  d: "M6.4 5.5v5M9.6 5.5v5"
}, gt = {
  key: 3,
  d: "M5.25 8h5.5"
}, Ae = /* @__PURE__ */ H({
  __name: "RunGlyph",
  props: {
    tone: {}
  },
  setup(e) {
    return (t, n) => (o(), r("span", {
      class: G(["rs-mark", `rs-mark--${e.tone}`]),
      "aria-hidden": "true"
    }, [
      e.tone === "running" ? (o(), r("svg", dt, [...n[0] || (n[0] = [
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
      ])])) : e.tone === "pending" || e.tone === "idle" ? (o(), r("svg", ct, [...n[1] || (n[1] = [
        g("circle", {
          cx: "8",
          cy: "8",
          r: "5.25",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, null, -1)
      ])])) : (o(), r("svg", pt, [
        n[2] || (n[2] = g("circle", {
          cx: "8",
          cy: "8",
          r: "7",
          class: "rs-mark-disc"
        }, null, -1)),
        e.tone === "completed" ? (o(), r("path", ft)) : e.tone === "failed" ? (o(), r("path", vt)) : e.tone === "awaiting" ? (o(), r("path", ht)) : (o(), r("path", gt))
      ]))
    ], 2));
  }
}), Y = new st({ html: !1, linkify: !0 }), mt = Y.validateLink.bind(Y);
Y.validateLink = (e) => {
  if (e.startsWith("//") || e.includes("\\") || !mt(e)) return !1;
  const t = /^[a-z][a-z0-9+.-]*:/i.exec(e)?.[0].toLowerCase();
  return t === void 0 || t === "http:" || t === "https:" || t === "mailto:";
};
function yt(e) {
  return Y.render(e);
}
function kt(e, t) {
  if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const a = (e.target instanceof Element ? e.target.closest("a[href]") : null)?.getAttribute("href");
  a?.startsWith("/") && !a.startsWith("//") && (e.preventDefault(), t(a));
}
function Ne(e) {
  return e === "cancelled" || e === "terminated";
}
function wt(e) {
  return ue(Ye({ status: e.status }));
}
function q(e) {
  if (e.status === "waiting") return "waiting";
  if (Ne(e.status)) return "stopped";
  const t = Ie(e.status);
  return t === "completed" || t === "failed" ? t : "running";
}
function le(e) {
  return Qe(e.status);
}
function S(e) {
  return e.status === "waiting" ? "awaiting" : Ne(e.status) ? "stopped" : Ie(e.status);
}
function _t(e, t) {
  const n = S(e);
  return n === "completed" || n === "running" ? "" : n === "pending" || n === "idle" ? t === "completed" ? "Skipped" : t === "failed" || t === "stopped" ? "Not started" : "" : ue(e.status);
}
function W(e, t) {
  const n = t && { each: "Item", loop: "Round" }[t.kind];
  if (!n || e.iteration === void 0) return e.title;
  const a = `${n} ${e.iteration}`;
  return t.steps.every((s) => s.title === e.title) ? a : `${a}: ${e.title}`;
}
function be(e, t = !1) {
  if (!Number.isFinite(e) || e < 950) return "";
  if (e < 9950 && !t) return `${(e / 1e3).toFixed(1)} s`;
  const n = t ? Math.floor(e / 1e3) : Math.round(e / 1e3);
  if (n < 60) return `${n} s`;
  const a = Math.floor(n / 60);
  return a < 60 ? `${a} min ${n % 60} s` : `${Math.floor(a / 60)} h ${a % 60} min`;
}
function $t(e, t) {
  if (!e) return;
  const n = Date.parse(e);
  return Number.isFinite(n) ? Math.max(0, t - n) : void 0;
}
function Le(e, t, n, a) {
  if (n !== void 0) return be(n);
  const s = e ? $t(t, a) : void 0;
  return s === void 0 ? "" : be(s, !0);
}
function Me(e, t) {
  return Le(le(e), e.started_at, e.duration_ms, t);
}
function De(e, t) {
  const n = S(e);
  return Le(n === "running" || n === "awaiting", e.started_at, e.duration_ms, t);
}
function Q(e) {
  return e.steps.length === 1;
}
function Oe(e) {
  return Q(e) ? e.steps[0].steps : e.steps;
}
function de(e) {
  const t = q(e);
  if (t === "completed") return [];
  if (t === "failed") return e.steps.filter((a) => S(a) === "failed").slice(0, 1);
  if (t === "stopped")
    return e.steps.filter((s) => ["running", "awaiting", "stopped"].includes(S(s))).slice(0, 1);
  const n = t === "waiting" ? "awaiting" : "running";
  return e.steps.filter((a) => S(a) === n);
}
function bt(e) {
  const t = [...e.steps].reverse().find((n) => ["running", "awaiting"].includes(S(n)));
  return t ? `Using ${t.title}` : e.kind === "agent" ? "Working on the answer" : "Working";
}
const Tt = {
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
function ie(e) {
  return e && Tt[e] || "This step stopped with an error.";
}
function St(e) {
  if (q(e) !== "failed") return null;
  const t = de(e)[0];
  return t ? { step: W(t), sentence: ie(t.code), detail: t.reason ?? e.reason ?? "" } : { step: "", sentence: e.code ? ie(e.code) : "The run stopped with an error.", detail: e.reason ?? "" };
}
function j(e, t, n) {
  return e === 1 ? t : n;
}
const xt = {
  each: ["item", "items"],
  loop: ["round", "rounds"],
  agent: ["action", "actions"]
};
function Fe(e, t, n) {
  const [a, s] = xt[t] ?? ["step", "steps"], m = t === "each" || t === "loop", l = /* @__PURE__ */ new Map();
  for (const _ of e) {
    const p = m ? _.iteration : _.id;
    l.set(p, (l.get(p) ?? !0) && S(_) === "completed");
  }
  const v = l.size, y = [...l.values()].filter(Boolean).length;
  return n ? `${y} ${j(y, a, s)}` : y === v ? `${v} ${j(v, a, s)}` : `${y} of ${v} ${j(v, a, s)} done`;
}
function Ct(e) {
  return e.steps.length ? Fe(e.steps, e.kind, !1) : "";
}
function It(e, t) {
  const n = Date.parse(e.started_at ?? "");
  return le(e) && !Q(e) && de(e).some((s) => Math.abs(Date.parse(s.started_at ?? "") - n) < 1e3) ? "" : Me(e, t);
}
function Et(e, t) {
  const n = Q(e), a = Fe(Oe(e), n ? e.steps[0].kind : "", !n && q(e) === "completed"), s = It(e, t);
  return s ? `${a}, ${s}` : a;
}
function Rt(e) {
  return e.steps.length > 0 || e.reason ? !0 : S(e) === "completed";
}
function At(e) {
  return !e.workflow_id || !e.run_id ? "" : `/workflows/${encodeURIComponent(e.workflow_id)}/runs/${encodeURIComponent(e.run_id)}`;
}
function Nt(e) {
  if (q(e) !== "waiting") return "";
  const t = (n) => {
    for (const a of n) {
      const s = a.answer_route || t(a.steps);
      if (s) return s;
    }
    return "";
  };
  return t(e.steps);
}
const Lt = 8;
function Mt(e) {
  const t = e.replace(/_/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function Dt(e) {
  if (typeof e == "string") return e;
  if (typeof e == "number") return e.toLocaleString("en-US");
  if (typeof e == "boolean") return e ? "Yes" : "No";
  if (Array.isArray(e) && e.length && e.every((t) => typeof t == "string" || typeof t == "number")) return e.join(", ");
}
function Z(e, t = 24) {
  if (e == null || e === "") return { kind: "none" };
  if (typeof e == "string") return { kind: "text", text: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const m = Object.entries(e);
    if (!m.length) return { kind: "none" };
    if (m.length === 1 && m[0][1] !== null && ["string", "object"].includes(typeof m[0][1])) return Z(m[0][1], t);
    const l = m.map(([v, y]) => ({ label: Mt(v), value: Dt(y) }));
    if (l.length <= Lt && l.every((v) => v.value !== void 0 && v.value.length <= 160))
      return { kind: "facts", facts: l };
  }
  const n = Ze(et(e), t), a = Object.keys(e).length;
  return { kind: "json", summary: Array.isArray(e) ? `A list of ${a} ${j(a, "entry", "entries")}.` : `Data in ${a} ${j(a, "part", "parts")}.`, text: n.preview, hiddenLines: n.hiddenLines };
}
const Te = { open: !1, steps: [], result: !1 };
function Ue(e) {
  return `kickside-run-state:${e}`;
}
function Ot(e, t) {
  if (!t) return { ...Te, steps: [] };
  const n = JSON.parse(e.getItem(Ue(t)) || "null");
  return !n || typeof n != "object" ? { ...Te, steps: [] } : {
    open: n.open === !0,
    steps: Array.isArray(n.steps) ? n.steps.filter((a) => typeof a == "string") : [],
    result: n.result === !0
  };
}
function Ft(e, t, n) {
  t && e.setItem(Ue(t), JSON.stringify(n));
}
const Ut = ["innerHTML"], Bt = {
  key: 1,
  class: "rs-facts"
}, Pt = { key: 2 }, Wt = ["aria-expanded"], jt = {
  key: 0,
  class: "rs-json"
}, Be = /* @__PURE__ */ H({
  __name: "RunValue",
  props: {
    value: {}
  },
  setup(e) {
    const t = e, n = f(() => Z(t.value)), a = I(!1), s = f(() => n.value.kind === "text" ? yt(n.value.text) : "");
    return (m, l) => n.value.kind === "text" ? (o(), r("div", {
      key: 0,
      class: "kx-chat-intro-markdown",
      onClick: l[0] || (l[0] = (v) => k(kt)(v, k(xe).navigate)),
      innerHTML: s.value
    }, null, 8, Ut)) : n.value.kind === "facts" ? (o(), r("dl", Bt, [
      (o(!0), r(b, null, X(n.value.facts, (v) => (o(), r(b, {
        key: v.label
      }, [
        g("dt", null, d(v.label), 1),
        g("dd", null, d(v.value), 1)
      ], 64))), 128))
    ])) : n.value.kind === "json" ? (o(), r("div", Pt, [
      g("p", null, [
        T(d(n.value.summary) + " ", 1),
        g("button", {
          type: "button",
          class: "rs-inline",
          "aria-expanded": a.value,
          onClick: l[1] || (l[1] = (v) => a.value = !a.value)
        }, d(a.value ? "Hide data" : "Show data"), 9, Wt)
      ]),
      a.value ? (o(), r("pre", jt, [
        T(d(n.value.text), 1),
        n.value.hiddenLines ? (o(), r(b, { key: 0 }, [
          T(`
… ` + d(n.value.hiddenLines) + " more lines", 1)
        ], 64)) : c("", !0)
      ])) : c("", !0)
    ])) : c("", !0);
  }
}), Gt = ["data-step-status", "data-step-title"], Ht = { class: "rs-name kx-cut" }, qt = {
  key: 0,
  class: "rs-sr"
}, Vt = { class: "rs-aside" }, zt = {
  key: 0,
  class: "rs-word"
}, Kt = {
  key: 1,
  class: "rs-dur"
}, Xt = {
  key: 2,
  class: "rs-dur"
}, Jt = {
  key: 1,
  class: "rs-caret",
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
}, Yt = {
  key: 0,
  class: "rs-detail"
}, Qt = {
  key: 1,
  class: "rs-sentence",
  role: "alert"
}, Zt = {
  key: 4,
  class: "rs-quiet"
}, en = /* @__PURE__ */ H({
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
    const n = e, a = t, s = f(() => S(n.step)), m = f(() => W(n.step, n.parent)), l = f(() => _t(n.step, n.run)), v = f(() => De(n.step, n.now)), y = f(() => Rt(n.step)), _ = f(() => y.value && n.opened.includes(n.step.id)), p = f(() => n.details[n.step.id]), x = f(() => p.value?.detail?.output), ee = f(() => s.value === "completed" && !n.step.steps.length && !!p.value?.detail && Z(x.value).kind === "none");
    return (ce, $) => {
      const M = qe("RunStepRow", !0);
      return o(), r("li", {
        class: G(["rs-step", `rs-step--${s.value}`]),
        "data-step-status": e.step.status,
        "data-step-title": m.value
      }, [
        (o(), U(Ve(y.value ? "button" : "div"), {
          type: y.value ? "button" : void 0,
          class: "rs-row",
          "aria-expanded": y.value ? _.value : void 0,
          onClick: $[0] || ($[0] = (C) => y.value && a("toggle", e.step))
        }, {
          default: ze(() => [
            K(Ae, { tone: s.value }, null, 8, ["tone"]),
            B((o(), r("span", Ht, [
              T(d(m.value), 1)
            ])), [
              [k(P)]
            ]),
            l.value ? c("", !0) : (o(), r("span", qt, d(k(ue)(e.step.status)), 1)),
            g("span", Vt, [
              l.value ? (o(), r("span", zt, d(l.value), 1)) : c("", !0),
              e.step.steps.length ? (o(), r("span", Kt, d(k(Ct)(e.step)), 1)) : c("", !0),
              v.value ? (o(), r("span", Xt, d(v.value), 1)) : c("", !0)
            ]),
            y.value ? (o(), r("svg", Jt, [...$[2] || ($[2] = [
              g("path", { d: "M6 4l4 4-4 4" }, null, -1)
            ])])) : c("", !0)
          ]),
          _: 1
        }, 8, ["type", "aria-expanded"])),
        _.value ? (o(), r("div", Yt, [
          s.value === "failed" && e.step.reason ? (o(), U(Re, {
            key: 0,
            sentence: k(ie)(e.step.code),
            detail: e.step.reason
          }, null, 8, ["sentence", "detail"])) : c("", !0),
          p.value?.error ? (o(), r("p", Qt, d(p.value.error), 1)) : c("", !0),
          e.step.steps.length ? (o(), r("ol", {
            key: 2,
            class: G(["rs-steps", { "rs-steps--apart": e.step.kind === "each" }])
          }, [
            (o(!0), r(b, null, X(e.step.steps, (C) => (o(), U(M, {
              key: C.id,
              step: C,
              now: e.now,
              run: e.run,
              parent: e.step,
              opened: e.opened,
              details: e.details,
              onToggle: $[1] || ($[1] = (V) => a("toggle", V))
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ], 2)) : x.value !== void 0 ? (o(), U(Be, {
            key: 3,
            class: "rs-output",
            value: x.value
          }, null, 8, ["value"])) : c("", !0),
          ee.value ? (o(), r("p", Zt, "This step returned nothing.")) : c("", !0)
        ])) : c("", !0)
      ], 10, Gt);
    };
  }
}), tn = ["data-run-status", "aria-label", "aria-busy"], nn = { class: "rs-head" }, sn = { class: "rs-title kx-cut" }, on = {
  key: 0,
  class: "rs-chip kx-tag-sm"
}, rn = {
  key: 1,
  class: "rs-time"
}, an = {
  key: 0,
  class: "rs-main"
}, un = {
  key: 0,
  class: "rs-quiet"
}, ln = {
  key: 1,
  class: "rs-sentence",
  role: "alert"
}, dn = {
  key: 0,
  class: "rs-at kx-cut"
}, cn = ["aria-expanded"], pn = {
  key: 4,
  class: "rs-quiet"
}, fn = {
  key: 5,
  class: "rs-at kx-cut"
}, vn = {
  key: 6,
  class: "rs-now"
}, hn = { class: "rs-name kx-cut" }, gn = {
  key: 0,
  class: "rs-dur"
}, mn = {
  key: 0,
  class: "rs-quiet"
}, yn = {
  key: 7,
  class: "rs-quiet"
}, kn = ["inert"], wn = { class: "rs-fold-inner" }, _n = { class: "rs-steps" }, $n = {
  key: 2,
  class: "rs-foot"
}, bn = ["aria-expanded"], An = /* @__PURE__ */ H({
  __name: "RunState",
  setup(e) {
    const t = Xe(), n = f(() => t.value?.dataflowId || ""), a = f(() => t.value?.title || "Run"), s = I(null), m = I(""), l = I(!1), v = I(Date.now()), y = `run-state-body-${Math.random().toString(36).slice(2, 10)}`;
    function _() {
      return window.sessionStorage;
    }
    const p = ke(Ot(_(), n.value));
    z(p, (i) => Ft(_(), n.value, i), { deep: !0 });
    const x = ke({});
    function ee(i) {
      return i?.code === "ERR_NETWORK" ? "No connection. The run shows again when it is back." : _e(i, "Couldn’t read this run.");
    }
    const ce = Je();
    let $ = !1, M = !1;
    async function C() {
      if (!n.value) return;
      if ($) {
        M = !0;
        return;
      }
      $ = !0;
      const i = ce();
      try {
        const u = await rt(n.value);
        i() && (s.value = u, m.value = "", l.value = !1);
      } catch (u) {
        i() && (l.value = $e(u), l.value && (s.value = null), m.value = l.value ? "" : ee(u));
      } finally {
        $ = !1, M && (M = !1, C());
      }
    }
    async function V(i) {
      const u = x[i.id];
      if (!(u && (u.loading || u.detail && u.status === i.status))) {
        x[i.id] = { status: i.status, loading: !0, error: "", detail: u?.detail ?? null };
        try {
          const h = await at(n.value, i.id);
          x[i.id] = { status: i.status, loading: !1, error: "", detail: h };
        } catch (h) {
          x[i.id] = { status: i.status, loading: !1, error: _e(h, "Couldn’t read this step."), detail: null }, $e(h) && C();
        }
      }
    }
    function pe(i, u) {
      for (const h of i) {
        if (h.id === u) return h;
        const ye = pe(h.steps, u);
        if (ye) return ye;
      }
    }
    function Pe(i) {
      const u = p.steps.indexOf(i.id);
      if (u >= 0) {
        p.steps.splice(u, 1);
        return;
      }
      p.steps.push(i.id), V(i);
    }
    z(s, (i) => {
      if (i)
        for (const u of p.steps) {
          const h = pe(i.steps, u);
          h && V(h);
        }
    });
    const fe = f(() => s.value?.title || a.value), N = f(() => s.value ? q(s.value) : "running"), We = f(() => l.value ? "gone" : N.value), te = f(() => s.value ? wt(s.value) : l.value ? tt : ""), ne = f(() => s.value ? le(s.value) : !l.value), L = f(() => s.value ? Q(s.value) : !1), ve = f(() => s.value ? Me(s.value, v.value) : ""), je = f(() => s.value ? Et(s.value, v.value) : ""), E = f(() => s.value ? de(s.value) : []), D = f(() => s.value ? St(s.value) : null), se = f(() => s.value ? At(s.value) : ""), oe = f(() => s.value ? Nt(s.value) : ""), Ge = f(() => N.value === "completed" && Z(s.value?.result).kind !== "none"), he = f(() => s.value ? Oe(s.value) : []), O = f(() => he.value.length > 0), ge = I(null), re = I(!1);
    let F = null;
    z(ge, (i) => {
      F?.disconnect(), F = null, i && (F = new ResizeObserver(() => {
        p.result || (re.value = i.scrollHeight > i.clientHeight + 1);
      }), F.observe(i));
    });
    let R = null;
    z([ne, s], ([i, u]) => {
      i && u && !R && (R = setInterval(() => {
        v.value = Date.now();
      }, 1e3)), !i && R && (clearInterval(R), R = null);
    }, { immediate: !0 });
    function He(i) {
      return L.value ? bt(i) : W(i);
    }
    function me(i) {
      i && xe.navigate(i);
    }
    const ae = [];
    return Ke(() => {
      C(), n.value && (ae.push(we(`dataflow:${n.value}`, () => {
        C();
      })), ae.push(we("@reconnect", () => {
        C();
      })));
    }), Se(() => {
      for (const i of ae) i();
      R && clearInterval(R), F?.disconnect();
    }), (i, u) => (o(), r("section", {
      class: G(["rs", [`rs--${We.value}`, { "rs--open": O.value && p.open }]]),
      "data-run-status": s.value?.status || (l.value ? "gone" : "loading"),
      "aria-label": `Run ${fe.value}`,
      "aria-busy": !s.value && !m.value && !l.value
    }, [
      g("header", nn, [
        B((o(), r("h3", sn, [
          T(d(fe.value), 1)
        ])), [
          [k(P)]
        ]),
        te.value ? (o(), r("span", on, d(te.value), 1)) : c("", !0),
        ve.value && !O.value ? (o(), r("span", rn, d(ve.value), 1)) : c("", !0)
      ]),
      l.value || m.value || s.value ? (o(), r("div", an, [
        l.value ? (o(), r("p", un, d(k(nt)), 1)) : c("", !0),
        m.value ? (o(), r("p", ln, d(m.value), 1)) : c("", !0),
        D.value ? (o(), r(b, { key: 2 }, [
          D.value.step && !L.value ? B((o(), r("p", dn, [
            u[4] || (u[4] = T("Failed at ", -1)),
            g("b", null, d(D.value.step), 1)
          ])), [
            [k(P)]
          ]) : c("", !0),
          K(Re, {
            sentence: D.value.sentence,
            detail: D.value.detail
          }, null, 8, ["sentence", "detail"])
        ], 64)) : Ge.value ? (o(), r(b, { key: 3 }, [
          g("div", {
            ref_key: "resultBox",
            ref: ge,
            class: G(["rs-result", { "rs-result--all": p.result, "rs-result--cut": re.value && !p.result }])
          }, [
            K(Be, {
              value: s.value?.result
            }, null, 8, ["value"])
          ], 2),
          re.value || p.result ? (o(), r("button", {
            key: 0,
            type: "button",
            class: "rs-inline",
            "aria-expanded": p.result,
            onClick: u[0] || (u[0] = (h) => p.result = !p.result)
          }, d(p.result ? "Show less" : "Show all"), 9, cn)) : c("", !0)
        ], 64)) : s.value && N.value === "completed" ? (o(), r("p", pn, "The run returned nothing.")) : N.value === "stopped" && E.value.length && !L.value ? B((o(), r("p", fn, [
          T(d(te.value) + " at ", 1),
          g("b", null, d(k(W)(E.value[0])), 1)
        ])), [
          [k(P)]
        ]) : ne.value && E.value.length && !(p.open && !L.value) ? (o(), r("ul", vn, [
          (o(!0), r(b, null, X(E.value.slice(0, 3), (h) => (o(), r("li", {
            key: h.id,
            class: "rs-now-row"
          }, [
            K(Ae, {
              tone: k(S)(h)
            }, null, 8, ["tone"]),
            B((o(), r("span", hn, [
              N.value === "waiting" ? (o(), r(b, { key: 0 }, [
                u[5] || (u[5] = T("Needs an answer at ", -1)),
                g("b", null, d(k(W)(h)), 1)
              ], 64)) : (o(), r(b, { key: 1 }, [
                T(d(He(h)), 1)
              ], 64))
            ])), [
              [k(P)]
            ]),
            L.value ? c("", !0) : (o(), r("span", gn, d(k(De)(h, v.value)), 1))
          ]))), 128)),
          E.value.length > 3 ? (o(), r("li", mn, "and " + d(E.value.length - 3) + " more", 1)) : c("", !0)
        ])) : s.value && ne.value && !E.value.length ? (o(), r("p", yn, "Starting")) : c("", !0)
      ])) : c("", !0),
      O.value ? (o(), r("div", {
        key: 1,
        id: y,
        class: "rs-fold",
        inert: !p.open
      }, [
        g("div", wn, [
          g("ol", _n, [
            (o(!0), r(b, null, X(he.value, (h) => (o(), U(en, {
              key: h.id,
              step: h,
              now: v.value,
              run: N.value,
              parent: L.value ? s.value.steps[0] : void 0,
              opened: p.steps,
              details: x,
              onToggle: Pe
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ])
        ])
      ], 8, kn)) : c("", !0),
      O.value || se.value || oe.value ? (o(), r("footer", $n, [
        O.value ? (o(), r("button", {
          key: 0,
          type: "button",
          class: "rs-toggle",
          "aria-expanded": p.open,
          "aria-controls": y,
          onClick: u[1] || (u[1] = (h) => p.open = !p.open)
        }, [
          u[6] || (u[6] = g("svg", {
            class: "rs-caret",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            g("path", { d: "M6 4l4 4-4 4" })
          ], -1)),
          g("span", null, d(je.value), 1)
        ], 8, bn)) : c("", !0),
        oe.value ? (o(), r("button", {
          key: 1,
          type: "button",
          class: "rs-open kx-btn kx-btn-primary sm",
          onClick: u[2] || (u[2] = (h) => me(oe.value))
        }, "Answer")) : se.value ? (o(), r("button", {
          key: 2,
          type: "button",
          class: "rs-open kx-btn kx-btn-ghost sm",
          onClick: u[3] || (u[3] = (h) => me(se.value))
        }, "Open run")) : c("", !0)
      ])) : c("", !0)
    ], 10, tn));
  }
});
export {
  An as default
};
