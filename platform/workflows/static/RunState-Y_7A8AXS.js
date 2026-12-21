import { defineComponent as W, ref as x, onBeforeUnmount as ye, openBlock as o, createElementBlock as a, createElementVNode as f, createTextVNode as C, toDisplayString as u, createCommentVNode as c, normalizeClass as j, computed as p, unref as b, Fragment as $, renderList as K, resolveComponent as Ue, createBlock as B, resolveDynamicComponent as Be, withCtx as Pe, createVNode as G, reactive as fe, watch as q, onMounted as je } from "vue";
import { host as ke, on as ve } from "@wippy-fe/proxy";
import { u as We } from "./wc-runtime-BGqR6wyP.js";
import { l as He } from "./latestRequest-CNHIcZBr.js";
import { g as we, a as X, h as he } from "./node-policy-DcdNhzA3.js";
import { n as _e, b as ae, j as Ve, d as ze, t as qe, u as Ge, o as Ke } from "./http-error-2m80zXHX.js";
import Xe from "markdown-it";
function _(e) {
  return typeof e == "string" && e !== "" ? e : void 0;
}
function A(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function $e(e) {
  const t = X(e);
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
    steps: Array.isArray(t.steps) ? t.steps.map($e) : []
  };
}
function Je(e) {
  const t = X(e), n = X(t.counts);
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
    steps: Array.isArray(t.steps) ? t.steps.map($e) : []
  };
}
async function Ye(e) {
  const t = await we(`/api/v1/workflow-runs/${encodeURIComponent(e)}/state`);
  return Je(t.state);
}
async function Qe(e, t) {
  const n = await we(`/api/v1/workflow-runs/${encodeURIComponent(e)}/steps/${encodeURIComponent(t)}`), r = X(n.step);
  return {
    id: String(r.id || t),
    status: String(r.status || ""),
    ...r.output !== void 0 ? { output: r.output } : {}
  };
}
const Ze = { class: "rs-failure" }, et = { class: "rs-sentence" }, tt = ["aria-expanded"], be = /* @__PURE__ */ W({
  __name: "RunFailure",
  props: {
    sentence: {},
    detail: {}
  },
  setup(e) {
    const t = e, n = x(!1), r = x("idle");
    let s;
    const g = `run-failure-${Math.random().toString(36).slice(2, 10)}`;
    async function v() {
      clearTimeout(s), r.value = await navigator.clipboard.writeText(t.detail).then(() => "copied", () => "failed"), s = setTimeout(() => {
        r.value = "idle";
      }, 2e3);
    }
    return ye(() => clearTimeout(s)), (h, y) => (o(), a("div", Ze, [
      f("p", et, [
        C(u(e.sentence) + " ", 1),
        e.detail ? (o(), a("button", {
          key: 0,
          type: "button",
          class: "rs-inline",
          "aria-expanded": n.value,
          "aria-controls": g,
          onClick: y[0] || (y[0] = (d) => n.value = !n.value)
        }, u(n.value ? "Hide details" : "Error details"), 9, tt)) : c("", !0)
      ]),
      e.detail && n.value ? (o(), a("div", {
        key: 0,
        id: g,
        class: "rs-raw"
      }, [
        f("pre", null, u(e.detail), 1),
        f("button", {
          type: "button",
          class: "rs-inline",
          onClick: v
        }, u(r.value === "copied" ? "Copied" : r.value === "failed" ? "Could not copy" : "Copy"), 1)
      ])) : c("", !0)
    ]));
  }
}), nt = {
  key: 0,
  viewBox: "0 0 16 16",
  class: "spin"
}, st = {
  key: 1,
  viewBox: "0 0 16 16"
}, ot = {
  key: 2,
  viewBox: "0 0 16 16"
}, rt = {
  key: 0,
  d: "M5 8.25l2.1 2.1L11 6"
}, at = {
  key: 1,
  d: "M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5"
}, it = {
  key: 2,
  d: "M6.4 5.5v5M9.6 5.5v5"
}, lt = {
  key: 3,
  d: "M5.25 8h5.5"
}, Se = /* @__PURE__ */ W({
  __name: "RunGlyph",
  props: {
    tone: {}
  },
  setup(e) {
    return (t, n) => (o(), a("span", {
      class: j(["rs-mark", `rs-mark--${e.tone}`]),
      "aria-hidden": "true"
    }, [
      e.tone === "running" ? (o(), a("svg", nt, [...n[0] || (n[0] = [
        f("circle", {
          cx: "8",
          cy: "8",
          r: "6",
          fill: "none",
          stroke: "currentColor",
          "stroke-opacity": ".25",
          "stroke-width": "2"
        }, null, -1),
        f("path", {
          d: "M8 2a6 6 0 0 1 6 6",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round"
        }, null, -1)
      ])])) : e.tone === "pending" || e.tone === "idle" ? (o(), a("svg", st, [...n[1] || (n[1] = [
        f("circle", {
          cx: "8",
          cy: "8",
          r: "5.25",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, null, -1)
      ])])) : (o(), a("svg", ot, [
        n[2] || (n[2] = f("circle", {
          cx: "8",
          cy: "8",
          r: "7",
          class: "rs-mark-disc"
        }, null, -1)),
        e.tone === "completed" ? (o(), a("path", rt)) : e.tone === "failed" ? (o(), a("path", at)) : e.tone === "awaiting" ? (o(), a("path", it)) : (o(), a("path", lt))
      ]))
    ], 2));
  }
}), J = new Xe({ html: !1, linkify: !0 }), ut = J.validateLink.bind(J);
J.validateLink = (e) => {
  if (e.startsWith("//") || e.includes("\\") || !ut(e)) return !1;
  const t = /^[a-z][a-z0-9+.-]*:/i.exec(e)?.[0].toLowerCase();
  return t === void 0 || t === "http:" || t === "https:" || t === "mailto:";
};
function dt(e) {
  return J.render(e);
}
function ct(e, t) {
  if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const r = (e.target instanceof Element ? e.target.closest("a[href]") : null)?.getAttribute("href");
  r?.startsWith("/") && !r.startsWith("//") && (e.preventDefault(), t(r));
}
function Te(e) {
  return e === "cancelled" || e === "terminated";
}
function pt(e) {
  return ae(Ve({ status: e.status }));
}
function Y(e) {
  if (e.status === "waiting") return "waiting";
  if (Te(e.status)) return "stopped";
  const t = _e(e.status);
  return t === "completed" || t === "failed" ? t : "running";
}
function xe(e) {
  return ze(e.status);
}
function S(e) {
  return e.status === "waiting" ? "awaiting" : Te(e.status) ? "stopped" : _e(e.status);
}
function ft(e, t) {
  const n = S(e);
  return n === "completed" || n === "running" ? "" : n === "pending" || n === "idle" ? t === "completed" ? "Skipped" : t === "failed" || t === "stopped" ? "Not started" : "" : ae(e.status);
}
function M(e, t) {
  const n = t && { each: "Item", loop: "Round" }[t.kind];
  if (!n || e.iteration === void 0) return e.title;
  const r = `${n} ${e.iteration}`;
  return t.steps.every((s) => s.title === e.title) ? r : `${r}: ${e.title}`;
}
function ge(e, t = !1) {
  if (!Number.isFinite(e) || e < 950) return "";
  if (e < 9950 && !t) return `${(e / 1e3).toFixed(1)} s`;
  const n = t ? Math.floor(e / 1e3) : Math.round(e / 1e3);
  if (n < 60) return `${n} s`;
  const r = Math.floor(n / 60);
  return r < 60 ? `${r} min ${n % 60} s` : `${Math.floor(r / 60)} h ${r % 60} min`;
}
function vt(e, t) {
  if (!e) return;
  const n = Date.parse(e);
  return Number.isFinite(n) ? Math.max(0, t - n) : void 0;
}
function Ce(e, t, n, r) {
  if (n !== void 0) return ge(n);
  const s = e ? vt(t, r) : void 0;
  return s === void 0 ? "" : ge(s, !0);
}
function Ie(e, t) {
  return Ce(xe(e), e.started_at, e.duration_ms, t);
}
function Ae(e, t) {
  const n = S(e);
  return Ce(n === "running" || n === "awaiting", e.started_at, e.duration_ms, t);
}
function ie(e) {
  return e.steps.length === 1;
}
function Le(e) {
  return ie(e) ? e.steps[0].steps : e.steps;
}
function Ee(e) {
  const t = Y(e);
  if (t === "completed") return [];
  if (t === "failed") return e.steps.filter((r) => S(r) === "failed").slice(0, 1);
  if (t === "stopped")
    return e.steps.filter((s) => ["running", "awaiting", "stopped"].includes(S(s))).slice(0, 1);
  const n = t === "waiting" ? "awaiting" : "running";
  return e.steps.filter((r) => S(r) === n);
}
function ht(e) {
  const t = [...e.steps].reverse().find((n) => ["running", "awaiting"].includes(S(n)));
  return t ? `Using ${t.title}` : e.kind === "agent" ? "Working on the answer" : "Working";
}
const gt = {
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
  SIGNAL_TIMEOUT: "Nobody answered in time."
};
function re(e) {
  return e && gt[e] || "This step stopped with an error.";
}
function mt(e) {
  if (Y(e) !== "failed") return null;
  const t = Ee(e)[0];
  return t ? { step: M(t), sentence: re(t.code), detail: t.reason ?? e.reason ?? "" } : { step: "", sentence: e.code ? re(e.code) : "The run stopped with an error.", detail: e.reason ?? "" };
}
function P(e, t, n) {
  return e === 1 ? t : n;
}
const yt = {
  each: ["item", "items"],
  loop: ["round", "rounds"],
  agent: ["action", "actions"]
};
function Ne(e, t, n) {
  const [r, s] = yt[t] ?? ["step", "steps"], g = t === "each" || t === "loop", v = /* @__PURE__ */ new Map();
  for (const d of e) {
    const k = g ? d.iteration : d.id;
    v.set(k, (v.get(k) ?? !0) && S(d) === "completed");
  }
  const h = v.size, y = [...v.values()].filter(Boolean).length;
  return n ? `${y} ${P(y, r, s)}` : y === h ? `${h} ${P(h, r, s)}` : `${y} of ${h} ${P(h, r, s)} done`;
}
function kt(e) {
  return e.steps.length ? Ne(e.steps, e.kind, !1) : "";
}
function wt(e, t) {
  const n = ie(e), r = Ne(Le(e), n ? e.steps[0].kind : "", !n && Y(e) === "completed"), s = Ie(e, t);
  return s ? `${r}, ${s}` : r;
}
function _t(e) {
  return e.steps.length > 0 || e.reason ? !0 : S(e) === "completed";
}
function $t(e) {
  return !e.workflow_id || !e.run_id ? "" : `/workflows/${encodeURIComponent(e.workflow_id)}/runs/${encodeURIComponent(e.run_id)}`;
}
const bt = 8;
function St(e) {
  const t = e.replace(/_/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function Tt(e) {
  if (typeof e == "string") return e;
  if (typeof e == "number") return e.toLocaleString("en-US");
  if (typeof e == "boolean") return e ? "Yes" : "No";
  if (Array.isArray(e) && e.length && e.every((t) => typeof t == "string" || typeof t == "number")) return e.join(", ");
}
function Q(e, t = 24) {
  if (e == null || e === "") return { kind: "none" };
  if (typeof e == "string") return { kind: "text", text: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const g = Object.entries(e);
    if (!g.length) return { kind: "none" };
    if (g.length === 1 && g[0][1] !== null && ["string", "object"].includes(typeof g[0][1])) return Q(g[0][1], t);
    const v = g.map(([h, y]) => ({ label: St(h), value: Tt(y) }));
    if (v.length <= bt && v.every((h) => h.value !== void 0 && h.value.length <= 160))
      return { kind: "facts", facts: v };
  }
  const n = qe(Ge(e), t), r = Object.keys(e).length;
  return { kind: "json", summary: Array.isArray(e) ? `A list of ${r} ${P(r, "entry", "entries")}.` : `Data in ${r} ${P(r, "part", "parts")}.`, text: n.preview, hiddenLines: n.hiddenLines };
}
const me = { open: !1, steps: [], result: !1 };
function Re(e) {
  return `kickside-run-state:${e}`;
}
function xt(e, t) {
  if (!t) return { ...me, steps: [] };
  const n = JSON.parse(e.getItem(Re(t)) || "null");
  return !n || typeof n != "object" ? { ...me, steps: [] } : {
    open: n.open === !0,
    steps: Array.isArray(n.steps) ? n.steps.filter((r) => typeof r == "string") : [],
    result: n.result === !0
  };
}
function Ct(e, t, n) {
  t && e.setItem(Re(t), JSON.stringify(n));
}
const It = ["innerHTML"], At = {
  key: 1,
  class: "rs-facts"
}, Lt = { key: 2 }, Et = ["aria-expanded"], Nt = {
  key: 0,
  class: "rs-json"
}, Me = /* @__PURE__ */ W({
  __name: "RunValue",
  props: {
    value: {}
  },
  setup(e) {
    const t = e, n = p(() => Q(t.value)), r = x(!1), s = p(() => n.value.kind === "text" ? dt(n.value.text) : "");
    return (g, v) => n.value.kind === "text" ? (o(), a("div", {
      key: 0,
      class: "kx-chat-intro-markdown",
      onClick: v[0] || (v[0] = (h) => b(ct)(h, b(ke).navigate)),
      innerHTML: s.value
    }, null, 8, It)) : n.value.kind === "facts" ? (o(), a("dl", At, [
      (o(!0), a($, null, K(n.value.facts, (h) => (o(), a($, {
        key: h.label
      }, [
        f("dt", null, u(h.label), 1),
        f("dd", null, u(h.value), 1)
      ], 64))), 128))
    ])) : n.value.kind === "json" ? (o(), a("div", Lt, [
      f("p", null, [
        C(u(n.value.summary) + " ", 1),
        f("button", {
          type: "button",
          class: "rs-inline",
          "aria-expanded": r.value,
          onClick: v[1] || (v[1] = (h) => r.value = !r.value)
        }, u(r.value ? "Hide data" : "Show data"), 9, Et)
      ]),
      r.value ? (o(), a("pre", Nt, [
        C(u(n.value.text), 1),
        n.value.hiddenLines ? (o(), a($, { key: 0 }, [
          C(`
… ` + u(n.value.hiddenLines) + " more lines", 1)
        ], 64)) : c("", !0)
      ])) : c("", !0)
    ])) : c("", !0);
  }
}), Rt = ["data-step-status", "data-step-title"], Mt = ["title"], Dt = {
  key: 0,
  class: "rs-sr"
}, Ot = { class: "rs-aside" }, Ft = {
  key: 0,
  class: "rs-word"
}, Ut = {
  key: 1,
  class: "rs-dur"
}, Bt = {
  key: 2,
  class: "rs-dur"
}, Pt = {
  key: 1,
  class: "rs-caret",
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
}, jt = {
  key: 0,
  class: "rs-detail"
}, Wt = {
  key: 1,
  class: "rs-sentence",
  role: "alert"
}, Ht = {
  key: 4,
  class: "rs-quiet"
}, Vt = /* @__PURE__ */ W({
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
    const n = e, r = t, s = p(() => S(n.step)), g = p(() => M(n.step, n.parent)), v = p(() => ft(n.step, n.run)), h = p(() => Ae(n.step, n.now)), y = p(() => _t(n.step)), d = p(() => y.value && n.opened.includes(n.step.id)), k = p(() => n.details[n.step.id]), D = p(() => k.value?.detail?.output), O = p(() => s.value === "completed" && !n.step.steps.length && !!k.value?.detail && Q(D.value).kind === "none");
    return (H, w) => {
      const V = Ue("RunStepRow", !0);
      return o(), a("li", {
        class: j(["rs-step", `rs-step--${s.value}`]),
        "data-step-status": e.step.status,
        "data-step-title": g.value
      }, [
        (o(), B(Be(y.value ? "button" : "div"), {
          type: y.value ? "button" : void 0,
          class: "rs-row",
          "aria-expanded": y.value ? d.value : void 0,
          onClick: w[0] || (w[0] = (L) => y.value && r("toggle", e.step))
        }, {
          default: Pe(() => [
            G(Se, { tone: s.value }, null, 8, ["tone"]),
            f("span", {
              class: "rs-name",
              title: g.value
            }, u(g.value), 9, Mt),
            v.value ? c("", !0) : (o(), a("span", Dt, u(b(ae)(e.step.status)), 1)),
            f("span", Ot, [
              v.value ? (o(), a("span", Ft, u(v.value), 1)) : c("", !0),
              e.step.steps.length ? (o(), a("span", Ut, u(b(kt)(e.step)), 1)) : c("", !0),
              h.value ? (o(), a("span", Bt, u(h.value), 1)) : c("", !0)
            ]),
            y.value ? (o(), a("svg", Pt, [...w[2] || (w[2] = [
              f("path", { d: "M6 4l4 4-4 4" }, null, -1)
            ])])) : c("", !0)
          ]),
          _: 1
        }, 8, ["type", "aria-expanded"])),
        d.value ? (o(), a("div", jt, [
          s.value === "failed" && e.step.reason ? (o(), B(be, {
            key: 0,
            sentence: b(re)(e.step.code),
            detail: e.step.reason
          }, null, 8, ["sentence", "detail"])) : c("", !0),
          k.value?.error ? (o(), a("p", Wt, u(k.value.error), 1)) : c("", !0),
          e.step.steps.length ? (o(), a("ol", {
            key: 2,
            class: j(["rs-steps", { "rs-steps--apart": e.step.kind === "each" }])
          }, [
            (o(!0), a($, null, K(e.step.steps, (L) => (o(), B(V, {
              key: L.id,
              step: L,
              now: e.now,
              run: e.run,
              parent: e.step,
              opened: e.opened,
              details: e.details,
              onToggle: w[1] || (w[1] = (Z) => r("toggle", Z))
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ], 2)) : D.value !== void 0 ? (o(), B(Me, {
            key: 3,
            class: "rs-output",
            value: D.value
          }, null, 8, ["value"])) : c("", !0),
          O.value ? (o(), a("p", Ht, "This step returned nothing.")) : c("", !0)
        ])) : c("", !0)
      ], 10, Rt);
    };
  }
}), zt = ["data-run-status", "aria-label", "aria-busy"], qt = { class: "rs-head" }, Gt = ["title"], Kt = {
  key: 0,
  class: "rs-chip kx-tag-sm"
}, Xt = {
  key: 1,
  class: "rs-time"
}, Jt = {
  key: 0,
  class: "rs-main"
}, Yt = {
  key: 0,
  class: "rs-sentence",
  role: "alert"
}, Qt = ["title"], Zt = ["aria-expanded"], en = {
  key: 3,
  class: "rs-quiet"
}, tn = ["title"], nn = {
  key: 5,
  class: "rs-now"
}, sn = ["title"], on = {
  key: 0,
  class: "rs-dur"
}, rn = {
  key: 0,
  class: "rs-quiet"
}, an = {
  key: 6,
  class: "rs-quiet"
}, ln = ["inert"], un = { class: "rs-fold-inner" }, dn = { class: "rs-steps" }, cn = {
  key: 2,
  class: "rs-foot"
}, pn = ["aria-expanded"], wn = /* @__PURE__ */ W({
  __name: "RunState",
  setup(e) {
    const t = We(), n = p(() => t.value?.dataflowId || ""), r = p(() => t.value?.title || "Run"), s = x(null), g = x(""), v = x(Date.now()), h = `run-state-body-${Math.random().toString(36).slice(2, 10)}`;
    function y() {
      return window.sessionStorage;
    }
    const d = fe(xt(y(), n.value));
    q(d, (i) => Ct(y(), n.value, i), { deep: !0 });
    const k = fe({}), D = He();
    let O = !1, H = !1;
    async function w() {
      if (!n.value) return;
      if (O) {
        H = !0;
        return;
      }
      O = !0;
      const i = D();
      try {
        const l = await Ye(n.value);
        i() && (s.value = l, g.value = "");
      } catch (l) {
        i() && (g.value = Ke(l) === 404 ? "This run is no longer kept." : he(l, "Couldn’t read this run."));
      } finally {
        O = !1, H && (H = !1, w());
      }
    }
    async function V(i) {
      const l = k[i.id];
      if (!(l && (l.loading || l.detail && l.status === i.status))) {
        k[i.id] = { status: i.status, loading: !0, error: "", detail: l?.detail ?? null };
        try {
          const m = await Qe(n.value, i.id);
          k[i.id] = { status: i.status, loading: !1, error: "", detail: m };
        } catch (m) {
          k[i.id] = { status: i.status, loading: !1, error: he(m, "Couldn’t read this step."), detail: null };
        }
      }
    }
    function L(i, l) {
      for (const m of i) {
        if (m.id === l) return m;
        const pe = L(m.steps, l);
        if (pe) return pe;
      }
    }
    function Z(i) {
      const l = d.steps.indexOf(i.id);
      if (l >= 0) {
        d.steps.splice(l, 1);
        return;
      }
      d.steps.push(i.id), V(i);
    }
    q(s, (i) => {
      if (i)
        for (const l of d.steps) {
          const m = L(i.steps, l);
          m && V(m);
        }
    });
    const ee = p(() => s.value?.title || r.value), E = p(() => s.value ? Y(s.value) : "running"), te = p(() => s.value ? pt(s.value) : ""), ne = p(() => s.value ? xe(s.value) : !0), N = p(() => s.value ? ie(s.value) : !1), le = p(() => s.value ? Ie(s.value, v.value) : ""), De = p(() => s.value ? wt(s.value, v.value) : ""), T = p(() => s.value ? Ee(s.value) : []), R = p(() => s.value ? mt(s.value) : null), z = p(() => s.value ? $t(s.value) : ""), Oe = p(() => E.value === "completed" && Q(s.value?.result).kind !== "none"), ue = p(() => s.value ? Le(s.value) : []), F = p(() => ue.value.length > 0), de = x(null), se = x(!1);
    let U = null;
    q(de, (i) => {
      U?.disconnect(), U = null, i && (U = new ResizeObserver(() => {
        d.result || (se.value = i.scrollHeight > i.clientHeight + 1);
      }), U.observe(i));
    });
    let I = null;
    q([ne, s], ([i, l]) => {
      i && l && !I && (I = setInterval(() => {
        v.value = Date.now();
      }, 1e3)), !i && I && (clearInterval(I), I = null);
    }, { immediate: !0 });
    function ce(i) {
      return N.value ? ht(i) : M(i);
    }
    function Fe() {
      z.value && ke.navigate(z.value);
    }
    const oe = [];
    return je(() => {
      w(), n.value && (oe.push(ve(`dataflow:${n.value}`, () => {
        w();
      })), oe.push(ve("@reconnect", () => {
        w();
      })));
    }), ye(() => {
      for (const i of oe) i();
      I && clearInterval(I), U?.disconnect();
    }), (i, l) => (o(), a("section", {
      class: j(["rs", [`rs--${E.value}`, { "rs--open": F.value && d.open }]]),
      "data-run-status": s.value?.status || "loading",
      "aria-label": `Run ${ee.value}`,
      "aria-busy": !s.value && !g.value
    }, [
      f("header", qt, [
        f("h3", {
          class: "rs-title",
          title: ee.value
        }, u(ee.value), 9, Gt),
        te.value ? (o(), a("span", Kt, u(te.value), 1)) : c("", !0),
        le.value && !F.value ? (o(), a("span", Xt, u(le.value), 1)) : c("", !0)
      ]),
      g.value || s.value ? (o(), a("div", Jt, [
        g.value ? (o(), a("p", Yt, u(g.value), 1)) : c("", !0),
        R.value ? (o(), a($, { key: 1 }, [
          R.value.step && !N.value ? (o(), a("p", {
            key: 0,
            class: "rs-at",
            title: R.value.step
          }, [
            l[2] || (l[2] = C("Failed at ", -1)),
            f("b", null, u(R.value.step), 1)
          ], 8, Qt)) : c("", !0),
          G(be, {
            sentence: R.value.sentence,
            detail: R.value.detail
          }, null, 8, ["sentence", "detail"])
        ], 64)) : Oe.value ? (o(), a($, { key: 2 }, [
          f("div", {
            ref_key: "resultBox",
            ref: de,
            class: j(["rs-result", { "rs-result--all": d.result, "rs-result--cut": se.value && !d.result }])
          }, [
            G(Me, {
              value: s.value?.result
            }, null, 8, ["value"])
          ], 2),
          se.value || d.result ? (o(), a("button", {
            key: 0,
            type: "button",
            class: "rs-inline",
            "aria-expanded": d.result,
            onClick: l[0] || (l[0] = (m) => d.result = !d.result)
          }, u(d.result ? "Show less" : "Show all"), 9, Zt)) : c("", !0)
        ], 64)) : s.value && E.value === "completed" ? (o(), a("p", en, "The run returned nothing.")) : E.value === "stopped" && T.value.length && !N.value ? (o(), a("p", {
          key: 4,
          class: "rs-at",
          title: b(M)(T.value[0])
        }, [
          C(u(te.value) + " at ", 1),
          f("b", null, u(b(M)(T.value[0])), 1)
        ], 8, tn)) : ne.value && T.value.length && !(d.open && !N.value) ? (o(), a("ul", nn, [
          (o(!0), a($, null, K(T.value.slice(0, 3), (m) => (o(), a("li", {
            key: m.id,
            class: "rs-now-row"
          }, [
            G(Se, {
              tone: b(S)(m)
            }, null, 8, ["tone"]),
            f("span", {
              class: "rs-name",
              title: ce(m)
            }, [
              E.value === "waiting" ? (o(), a($, { key: 0 }, [
                l[3] || (l[3] = C("Needs an answer at ", -1)),
                f("b", null, u(b(M)(m)), 1)
              ], 64)) : (o(), a($, { key: 1 }, [
                C(u(ce(m)), 1)
              ], 64))
            ], 8, sn),
            N.value ? c("", !0) : (o(), a("span", on, u(b(Ae)(m, v.value)), 1))
          ]))), 128)),
          T.value.length > 3 ? (o(), a("li", rn, "and " + u(T.value.length - 3) + " more", 1)) : c("", !0)
        ])) : s.value && ne.value && !T.value.length ? (o(), a("p", an, "Starting")) : c("", !0)
      ])) : c("", !0),
      F.value ? (o(), a("div", {
        key: 1,
        id: h,
        class: "rs-fold",
        inert: !d.open
      }, [
        f("div", un, [
          f("ol", dn, [
            (o(!0), a($, null, K(ue.value, (m) => (o(), B(Vt, {
              key: m.id,
              step: m,
              now: v.value,
              run: E.value,
              parent: N.value ? s.value.steps[0] : void 0,
              opened: d.steps,
              details: k,
              onToggle: Z
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ])
        ])
      ], 8, ln)) : c("", !0),
      F.value || z.value ? (o(), a("footer", cn, [
        F.value ? (o(), a("button", {
          key: 0,
          type: "button",
          class: "rs-toggle",
          "aria-expanded": d.open,
          "aria-controls": h,
          onClick: l[1] || (l[1] = (m) => d.open = !d.open)
        }, [
          l[4] || (l[4] = f("svg", {
            class: "rs-caret",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            f("path", { d: "M6 4l4 4-4 4" })
          ], -1)),
          f("span", null, u(De.value), 1)
        ], 8, pn)) : c("", !0),
        z.value ? (o(), a("button", {
          key: 1,
          type: "button",
          class: "rs-open kx-btn kx-btn-ghost sm",
          onClick: Fe
        }, "Open run")) : c("", !0)
      ])) : c("", !0)
    ], 10, zt));
  }
});
export {
  wn as default
};
