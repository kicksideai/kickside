import { defineComponent as V, ref as S, onBeforeUnmount as $e, openBlock as s, createElementBlock as a, createElementVNode as h, createTextVNode as x, toDisplayString as l, createCommentVNode as c, normalizeClass as z, computed as p, unref as k, Fragment as $, renderList as Y, resolveComponent as je, createBlock as B, resolveDynamicComponent as He, withCtx as ze, createVNode as J, withDirectives as W, reactive as ye, watch as X, onMounted as Ve } from "vue";
import { host as xe, on as ke } from "@wippy-fe/proxy";
import { u as qe } from "./wc-runtime-BGqR6wyP.js";
import { l as Ge } from "./latestRequest-CNHIcZBr.js";
import { g as Te, a as Q, h as _e } from "./node-policy-DcdNhzA3.js";
import { n as Se, b as de, j as Ke, d as Xe, t as Je, u as Ye, o as Qe } from "./http-error-2m80zXHX.js";
import Ze from "markdown-it";
const U = "data-kx-cut-title";
function et(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function ue(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && et(e))
    e.hasAttribute(U) || e.setAttribute(U, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(U)) {
    const o = e.getAttribute(U) ?? "";
    o ? e.setAttribute("title", o) : e.removeAttribute("title"), e.removeAttribute(U);
  }
}
const P = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => ue(e, n.text)), n.observer.observe(e)), ue(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), ue(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function b(e) {
  return typeof e == "string" && e !== "" ? e : void 0;
}
function I(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Ce(e) {
  const t = Q(e);
  return {
    id: String(t.id || ""),
    title: String(t.title || ""),
    kind: String(t.kind || "step"),
    status: String(t.status || "pending"),
    started_at: b(t.started_at),
    finished_at: b(t.finished_at),
    duration_ms: I(t.duration_ms),
    iteration: I(t.iteration),
    reason: b(t.reason),
    code: b(t.code),
    note: b(t.note),
    steps: Array.isArray(t.steps) ? t.steps.map(Ce) : []
  };
}
function tt(e) {
  const t = Q(e), n = Q(t.counts);
  return {
    dataflow_id: String(t.dataflow_id || ""),
    title: String(t.title || ""),
    status: String(t.status || "pending"),
    started_at: b(t.started_at),
    finished_at: b(t.finished_at),
    duration_ms: I(t.duration_ms),
    run_id: b(t.run_id),
    workflow_id: b(t.workflow_id),
    reason: b(t.reason),
    code: b(t.code),
    ...t.result !== void 0 ? { result: t.result } : {},
    counts: { total: I(n.total) ?? 0, done: I(n.done) ?? 0, failed: I(n.failed) ?? 0, running: I(n.running) ?? 0 },
    steps: Array.isArray(t.steps) ? t.steps.map(Ce) : []
  };
}
async function nt(e) {
  const t = await Te(`/api/v1/workflow-runs/${encodeURIComponent(e)}/state`);
  return tt(t.state);
}
async function st(e, t) {
  const n = await Te(`/api/v1/workflow-runs/${encodeURIComponent(e)}/steps/${encodeURIComponent(t)}`), o = Q(n.step);
  return {
    id: String(o.id || t),
    status: String(o.status || ""),
    ...o.output !== void 0 ? { output: o.output } : {}
  };
}
const rt = { class: "rs-failure" }, ot = { class: "rs-sentence" }, at = ["aria-expanded"], Ae = /* @__PURE__ */ V({
  __name: "RunFailure",
  props: {
    sentence: {},
    detail: {}
  },
  setup(e) {
    const t = e, n = S(!1), o = S("idle");
    let r;
    const g = `run-failure-${Math.random().toString(36).slice(2, 10)}`;
    async function f() {
      clearTimeout(r), o.value = await navigator.clipboard.writeText(t.detail).then(() => "copied", () => "failed"), r = setTimeout(() => {
        o.value = "idle";
      }, 2e3);
    }
    return $e(() => clearTimeout(r)), (v, y) => (s(), a("div", rt, [
      h("p", ot, [
        x(l(e.sentence) + " ", 1),
        e.detail ? (s(), a("button", {
          key: 0,
          type: "button",
          class: "rs-inline",
          "aria-expanded": n.value,
          "aria-controls": g,
          onClick: y[0] || (y[0] = (d) => n.value = !n.value)
        }, l(n.value ? "Hide details" : "Error details"), 9, at)) : c("", !0)
      ]),
      e.detail && n.value ? (s(), a("div", {
        key: 0,
        id: g,
        class: "rs-raw"
      }, [
        h("pre", null, l(e.detail), 1),
        h("button", {
          type: "button",
          class: "rs-inline",
          onClick: f
        }, l(o.value === "copied" ? "Copied" : o.value === "failed" ? "Could not copy" : "Copy"), 1)
      ])) : c("", !0)
    ]));
  }
}), it = {
  key: 0,
  viewBox: "0 0 16 16"
}, ut = {
  key: 1,
  viewBox: "0 0 16 16"
}, lt = {
  key: 2,
  viewBox: "0 0 16 16"
}, dt = {
  key: 0,
  d: "M5 8.25l2.1 2.1L11 6"
}, ct = {
  key: 1,
  d: "M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5"
}, pt = {
  key: 2,
  d: "M6.4 5.5v5M9.6 5.5v5"
}, ft = {
  key: 3,
  d: "M5.25 8h5.5"
}, Ie = /* @__PURE__ */ V({
  __name: "RunGlyph",
  props: {
    tone: {}
  },
  setup(e) {
    return (t, n) => (s(), a("span", {
      class: z(["rs-mark", `rs-mark--${e.tone}`]),
      "aria-hidden": "true"
    }, [
      e.tone === "running" ? (s(), a("svg", it, [...n[0] || (n[0] = [
        h("circle", {
          cx: "8",
          cy: "8",
          r: "6",
          fill: "none",
          stroke: "currentColor",
          "stroke-opacity": ".25",
          "stroke-width": "2"
        }, null, -1),
        h("path", {
          class: "spin",
          d: "M8 2a6 6 0 0 1 6 6"
        }, null, -1)
      ])])) : e.tone === "pending" || e.tone === "idle" ? (s(), a("svg", ut, [...n[1] || (n[1] = [
        h("circle", {
          cx: "8",
          cy: "8",
          r: "5.25",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, null, -1)
      ])])) : (s(), a("svg", lt, [
        n[2] || (n[2] = h("circle", {
          cx: "8",
          cy: "8",
          r: "7",
          class: "rs-mark-disc"
        }, null, -1)),
        e.tone === "completed" ? (s(), a("path", dt)) : e.tone === "failed" ? (s(), a("path", ct)) : e.tone === "awaiting" ? (s(), a("path", pt)) : (s(), a("path", ft))
      ]))
    ], 2));
  }
}), Z = new Ze({ html: !1, linkify: !0 }), vt = Z.validateLink.bind(Z);
Z.validateLink = (e) => {
  if (e.startsWith("//") || e.includes("\\") || !vt(e)) return !1;
  const t = /^[a-z][a-z0-9+.-]*:/i.exec(e)?.[0].toLowerCase();
  return t === void 0 || t === "http:" || t === "https:" || t === "mailto:";
};
function ht(e) {
  return Z.render(e);
}
function gt(e, t) {
  if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const o = (e.target instanceof Element ? e.target.closest("a[href]") : null)?.getAttribute("href");
  o?.startsWith("/") && !o.startsWith("//") && (e.preventDefault(), t(o));
}
function Le(e) {
  return e === "cancelled" || e === "terminated";
}
function mt(e) {
  return de(Ke({ status: e.status }));
}
function ee(e) {
  if (e.status === "waiting") return "waiting";
  if (Le(e.status)) return "stopped";
  const t = Se(e.status);
  return t === "completed" || t === "failed" ? t : "running";
}
function ce(e) {
  return Xe(e.status);
}
function T(e) {
  return e.status === "waiting" ? "awaiting" : Le(e.status) ? "stopped" : Se(e.status);
}
function yt(e, t) {
  const n = T(e);
  return n === "completed" || n === "running" ? "" : n === "pending" || n === "idle" ? t === "completed" ? "Skipped" : t === "failed" || t === "stopped" ? "Not started" : "" : de(e.status);
}
function j(e, t) {
  const n = t && { each: "Item", loop: "Round" }[t.kind];
  if (!n || e.iteration === void 0) return e.title;
  const o = `${n} ${e.iteration}`;
  return t.steps.every((r) => r.title === e.title) ? o : `${o}: ${e.title}`;
}
function we(e, t = !1) {
  if (!Number.isFinite(e) || e < 950) return "";
  if (e < 9950 && !t) return `${(e / 1e3).toFixed(1)} s`;
  const n = t ? Math.floor(e / 1e3) : Math.round(e / 1e3);
  if (n < 60) return `${n} s`;
  const o = Math.floor(n / 60);
  return o < 60 ? `${o} min ${n % 60} s` : `${Math.floor(o / 60)} h ${o % 60} min`;
}
function kt(e, t) {
  if (!e) return;
  const n = Date.parse(e);
  return Number.isFinite(n) ? Math.max(0, t - n) : void 0;
}
function Ee(e, t, n, o) {
  if (n !== void 0) return we(n);
  const r = e ? kt(t, o) : void 0;
  return r === void 0 ? "" : we(r, !0);
}
function Re(e, t) {
  return Ee(ce(e), e.started_at, e.duration_ms, t);
}
function Ne(e, t) {
  const n = T(e);
  return Ee(n === "running" || n === "awaiting", e.started_at, e.duration_ms, t);
}
function te(e) {
  return e.steps.length === 1;
}
function Me(e) {
  return te(e) ? e.steps[0].steps : e.steps;
}
function pe(e) {
  const t = ee(e);
  if (t === "completed") return [];
  if (t === "failed") return e.steps.filter((o) => T(o) === "failed").slice(0, 1);
  if (t === "stopped")
    return e.steps.filter((r) => ["running", "awaiting", "stopped"].includes(T(r))).slice(0, 1);
  const n = t === "waiting" ? "awaiting" : "running";
  return e.steps.filter((o) => T(o) === n);
}
function _t(e) {
  const t = [...e.steps].reverse().find((n) => ["running", "awaiting"].includes(T(n)));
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
  SIGNAL_TIMEOUT: "Nobody answered in time."
};
function le(e) {
  return e && wt[e] || "This step stopped with an error.";
}
function bt(e) {
  if (ee(e) !== "failed") return null;
  const t = pe(e)[0];
  return t ? { step: j(t), sentence: le(t.code), detail: t.reason ?? e.reason ?? "" } : { step: "", sentence: e.code ? le(e.code) : "The run stopped with an error.", detail: e.reason ?? "" };
}
function H(e, t, n) {
  return e === 1 ? t : n;
}
const $t = {
  each: ["item", "items"],
  loop: ["round", "rounds"],
  agent: ["action", "actions"]
};
function De(e, t, n) {
  const [o, r] = $t[t] ?? ["step", "steps"], g = t === "each" || t === "loop", f = /* @__PURE__ */ new Map();
  for (const d of e) {
    const _ = g ? d.iteration : d.id;
    f.set(_, (f.get(_) ?? !0) && T(d) === "completed");
  }
  const v = f.size, y = [...f.values()].filter(Boolean).length;
  return n ? `${y} ${H(y, o, r)}` : y === v ? `${v} ${H(v, o, r)}` : `${y} of ${v} ${H(v, o, r)} done`;
}
function xt(e) {
  return e.steps.length ? De(e.steps, e.kind, !1) : "";
}
function Tt(e, t) {
  const n = Date.parse(e.started_at ?? "");
  return ce(e) && !te(e) && pe(e).some((r) => Math.abs(Date.parse(r.started_at ?? "") - n) < 1e3) ? "" : Re(e, t);
}
function St(e, t) {
  const n = te(e), o = De(Me(e), n ? e.steps[0].kind : "", !n && ee(e) === "completed"), r = Tt(e, t);
  return r ? `${o}, ${r}` : o;
}
function Ct(e) {
  return e.steps.length > 0 || e.reason ? !0 : T(e) === "completed";
}
function At(e) {
  return !e.workflow_id || !e.run_id ? "" : `/workflows/${encodeURIComponent(e.workflow_id)}/runs/${encodeURIComponent(e.run_id)}`;
}
const It = 8;
function Lt(e) {
  const t = e.replace(/_/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function Et(e) {
  if (typeof e == "string") return e;
  if (typeof e == "number") return e.toLocaleString("en-US");
  if (typeof e == "boolean") return e ? "Yes" : "No";
  if (Array.isArray(e) && e.length && e.every((t) => typeof t == "string" || typeof t == "number")) return e.join(", ");
}
function ne(e, t = 24) {
  if (e == null || e === "") return { kind: "none" };
  if (typeof e == "string") return { kind: "text", text: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const g = Object.entries(e);
    if (!g.length) return { kind: "none" };
    if (g.length === 1 && g[0][1] !== null && ["string", "object"].includes(typeof g[0][1])) return ne(g[0][1], t);
    const f = g.map(([v, y]) => ({ label: Lt(v), value: Et(y) }));
    if (f.length <= It && f.every((v) => v.value !== void 0 && v.value.length <= 160))
      return { kind: "facts", facts: f };
  }
  const n = Je(Ye(e), t), o = Object.keys(e).length;
  return { kind: "json", summary: Array.isArray(e) ? `A list of ${o} ${H(o, "entry", "entries")}.` : `Data in ${o} ${H(o, "part", "parts")}.`, text: n.preview, hiddenLines: n.hiddenLines };
}
const be = { open: !1, steps: [], result: !1 };
function Oe(e) {
  return `kickside-run-state:${e}`;
}
function Rt(e, t) {
  if (!t) return { ...be, steps: [] };
  const n = JSON.parse(e.getItem(Oe(t)) || "null");
  return !n || typeof n != "object" ? { ...be, steps: [] } : {
    open: n.open === !0,
    steps: Array.isArray(n.steps) ? n.steps.filter((o) => typeof o == "string") : [],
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
    const t = e, n = p(() => ne(t.value)), o = S(!1), r = p(() => n.value.kind === "text" ? ht(n.value.text) : "");
    return (g, f) => n.value.kind === "text" ? (s(), a("div", {
      key: 0,
      class: "kx-chat-intro-markdown",
      onClick: f[0] || (f[0] = (v) => k(gt)(v, k(xe).navigate)),
      innerHTML: r.value
    }, null, 8, Mt)) : n.value.kind === "facts" ? (s(), a("dl", Dt, [
      (s(!0), a($, null, Y(n.value.facts, (v) => (s(), a($, {
        key: v.label
      }, [
        h("dt", null, l(v.label), 1),
        h("dd", null, l(v.value), 1)
      ], 64))), 128))
    ])) : n.value.kind === "json" ? (s(), a("div", Ot, [
      h("p", null, [
        x(l(n.value.summary) + " ", 1),
        h("button", {
          type: "button",
          class: "rs-inline",
          "aria-expanded": o.value,
          onClick: f[1] || (f[1] = (v) => o.value = !o.value)
        }, l(o.value ? "Hide data" : "Show data"), 9, Ft)
      ]),
      o.value ? (s(), a("pre", Ut, [
        x(l(n.value.text), 1),
        n.value.hiddenLines ? (s(), a($, { key: 0 }, [
          x(`
… ` + l(n.value.hiddenLines) + " more lines", 1)
        ], 64)) : c("", !0)
      ])) : c("", !0)
    ])) : c("", !0);
  }
}), Bt = ["data-step-status", "data-step-title"], Wt = { class: "rs-name kx-cut" }, Pt = {
  key: 0,
  class: "rs-sr"
}, jt = { class: "rs-aside" }, Ht = {
  key: 0,
  class: "rs-word"
}, zt = {
  key: 1,
  class: "rs-dur"
}, Vt = {
  key: 2,
  class: "rs-dur"
}, qt = {
  key: 1,
  class: "rs-caret",
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
}, Gt = {
  key: 0,
  class: "rs-detail"
}, Kt = {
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
    const n = e, o = t, r = p(() => T(n.step)), g = p(() => j(n.step, n.parent)), f = p(() => yt(n.step, n.run)), v = p(() => Ne(n.step, n.now)), y = p(() => Ct(n.step)), d = p(() => y.value && n.opened.includes(n.step.id)), _ = p(() => n.details[n.step.id]), N = p(() => _.value?.detail?.output), M = p(() => r.value === "completed" && !n.step.steps.length && !!_.value?.detail && ne(N.value).kind === "none");
    return (q, w) => {
      const G = je("RunStepRow", !0);
      return s(), a("li", {
        class: z(["rs-step", `rs-step--${r.value}`]),
        "data-step-status": e.step.status,
        "data-step-title": g.value
      }, [
        (s(), B(He(y.value ? "button" : "div"), {
          type: y.value ? "button" : void 0,
          class: "rs-row",
          "aria-expanded": y.value ? d.value : void 0,
          onClick: w[0] || (w[0] = (L) => y.value && o("toggle", e.step))
        }, {
          default: ze(() => [
            J(Ie, { tone: r.value }, null, 8, ["tone"]),
            W((s(), a("span", Wt, [
              x(l(g.value), 1)
            ])), [
              [k(P)]
            ]),
            f.value ? c("", !0) : (s(), a("span", Pt, l(k(de)(e.step.status)), 1)),
            h("span", jt, [
              f.value ? (s(), a("span", Ht, l(f.value), 1)) : c("", !0),
              e.step.steps.length ? (s(), a("span", zt, l(k(xt)(e.step)), 1)) : c("", !0),
              v.value ? (s(), a("span", Vt, l(v.value), 1)) : c("", !0)
            ]),
            y.value ? (s(), a("svg", qt, [...w[2] || (w[2] = [
              h("path", { d: "M6 4l4 4-4 4" }, null, -1)
            ])])) : c("", !0)
          ]),
          _: 1
        }, 8, ["type", "aria-expanded"])),
        d.value ? (s(), a("div", Gt, [
          r.value === "failed" && e.step.reason ? (s(), B(Ae, {
            key: 0,
            sentence: k(le)(e.step.code),
            detail: e.step.reason
          }, null, 8, ["sentence", "detail"])) : c("", !0),
          _.value?.error ? (s(), a("p", Kt, l(_.value.error), 1)) : c("", !0),
          e.step.steps.length ? (s(), a("ol", {
            key: 2,
            class: z(["rs-steps", { "rs-steps--apart": e.step.kind === "each" }])
          }, [
            (s(!0), a($, null, Y(e.step.steps, (L) => (s(), B(G, {
              key: L.id,
              step: L,
              now: e.now,
              run: e.run,
              parent: e.step,
              opened: e.opened,
              details: e.details,
              onToggle: w[1] || (w[1] = (se) => o("toggle", se))
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ], 2)) : N.value !== void 0 ? (s(), B(Fe, {
            key: 3,
            class: "rs-output",
            value: N.value
          }, null, 8, ["value"])) : c("", !0),
          M.value ? (s(), a("p", Xt, "This step returned nothing.")) : c("", !0)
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
}, rn = {
  key: 0,
  class: "rs-at kx-cut"
}, on = ["aria-expanded"], an = {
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
}, yn = ["aria-expanded"], Sn = /* @__PURE__ */ V({
  __name: "RunState",
  setup(e) {
    const t = qe(), n = p(() => t.value?.dataflowId || ""), o = p(() => t.value?.title || "Run"), r = S(null), g = S(""), f = S(Date.now()), v = `run-state-body-${Math.random().toString(36).slice(2, 10)}`;
    function y() {
      return window.sessionStorage;
    }
    const d = ye(Rt(y(), n.value));
    X(d, (i) => Nt(y(), n.value, i), { deep: !0 });
    const _ = ye({}), N = Ge();
    let M = !1, q = !1;
    async function w() {
      if (!n.value) return;
      if (M) {
        q = !0;
        return;
      }
      M = !0;
      const i = N();
      try {
        const u = await nt(n.value);
        i() && (r.value = u, g.value = "");
      } catch (u) {
        i() && (g.value = Qe(u) === 404 ? "This run is no longer kept." : _e(u, "Couldn’t read this run."));
      } finally {
        M = !1, q && (q = !1, w());
      }
    }
    async function G(i) {
      const u = _[i.id];
      if (!(u && (u.loading || u.detail && u.status === i.status))) {
        _[i.id] = { status: i.status, loading: !0, error: "", detail: u?.detail ?? null };
        try {
          const m = await st(n.value, i.id);
          _[i.id] = { status: i.status, loading: !1, error: "", detail: m };
        } catch (m) {
          _[i.id] = { status: i.status, loading: !1, error: _e(m, "Couldn’t read this step."), detail: null };
        }
      }
    }
    function L(i, u) {
      for (const m of i) {
        if (m.id === u) return m;
        const me = L(m.steps, u);
        if (me) return me;
      }
    }
    function se(i) {
      const u = d.steps.indexOf(i.id);
      if (u >= 0) {
        d.steps.splice(u, 1);
        return;
      }
      d.steps.push(i.id), G(i);
    }
    X(r, (i) => {
      if (i)
        for (const u of d.steps) {
          const m = L(i.steps, u);
          m && G(m);
        }
    });
    const fe = p(() => r.value?.title || o.value), E = p(() => r.value ? ee(r.value) : "running"), re = p(() => r.value ? mt(r.value) : ""), oe = p(() => r.value ? ce(r.value) : !0), R = p(() => r.value ? te(r.value) : !1), ve = p(() => r.value ? Re(r.value, f.value) : ""), Ue = p(() => r.value ? St(r.value, f.value) : ""), C = p(() => r.value ? pe(r.value) : []), D = p(() => r.value ? bt(r.value) : null), K = p(() => r.value ? At(r.value) : ""), Be = p(() => E.value === "completed" && ne(r.value?.result).kind !== "none"), he = p(() => r.value ? Me(r.value) : []), O = p(() => he.value.length > 0), ge = S(null), ae = S(!1);
    let F = null;
    X(ge, (i) => {
      F?.disconnect(), F = null, i && (F = new ResizeObserver(() => {
        d.result || (ae.value = i.scrollHeight > i.clientHeight + 1);
      }), F.observe(i));
    });
    let A = null;
    X([oe, r], ([i, u]) => {
      i && u && !A && (A = setInterval(() => {
        f.value = Date.now();
      }, 1e3)), !i && A && (clearInterval(A), A = null);
    }, { immediate: !0 });
    function We(i) {
      return R.value ? _t(i) : j(i);
    }
    function Pe() {
      K.value && xe.navigate(K.value);
    }
    const ie = [];
    return Ve(() => {
      w(), n.value && (ie.push(ke(`dataflow:${n.value}`, () => {
        w();
      })), ie.push(ke("@reconnect", () => {
        w();
      })));
    }), $e(() => {
      for (const i of ie) i();
      A && clearInterval(A), F?.disconnect();
    }), (i, u) => (s(), a("section", {
      class: z(["rs", [`rs--${E.value}`, { "rs--open": O.value && d.open }]]),
      "data-run-status": r.value?.status || "loading",
      "aria-label": `Run ${fe.value}`,
      "aria-busy": !r.value && !g.value
    }, [
      h("header", Qt, [
        W((s(), a("h3", Zt, [
          x(l(fe.value), 1)
        ])), [
          [k(P)]
        ]),
        re.value ? (s(), a("span", en, l(re.value), 1)) : c("", !0),
        ve.value && !O.value ? (s(), a("span", tn, l(ve.value), 1)) : c("", !0)
      ]),
      g.value || r.value ? (s(), a("div", nn, [
        g.value ? (s(), a("p", sn, l(g.value), 1)) : c("", !0),
        D.value ? (s(), a($, { key: 1 }, [
          D.value.step && !R.value ? W((s(), a("p", rn, [
            u[2] || (u[2] = x("Failed at ", -1)),
            h("b", null, l(D.value.step), 1)
          ])), [
            [k(P)]
          ]) : c("", !0),
          J(Ae, {
            sentence: D.value.sentence,
            detail: D.value.detail
          }, null, 8, ["sentence", "detail"])
        ], 64)) : Be.value ? (s(), a($, { key: 2 }, [
          h("div", {
            ref_key: "resultBox",
            ref: ge,
            class: z(["rs-result", { "rs-result--all": d.result, "rs-result--cut": ae.value && !d.result }])
          }, [
            J(Fe, {
              value: r.value?.result
            }, null, 8, ["value"])
          ], 2),
          ae.value || d.result ? (s(), a("button", {
            key: 0,
            type: "button",
            class: "rs-inline",
            "aria-expanded": d.result,
            onClick: u[0] || (u[0] = (m) => d.result = !d.result)
          }, l(d.result ? "Show less" : "Show all"), 9, on)) : c("", !0)
        ], 64)) : r.value && E.value === "completed" ? (s(), a("p", an, "The run returned nothing.")) : E.value === "stopped" && C.value.length && !R.value ? W((s(), a("p", un, [
          x(l(re.value) + " at ", 1),
          h("b", null, l(k(j)(C.value[0])), 1)
        ])), [
          [k(P)]
        ]) : oe.value && C.value.length && !(d.open && !R.value) ? (s(), a("ul", ln, [
          (s(!0), a($, null, Y(C.value.slice(0, 3), (m) => (s(), a("li", {
            key: m.id,
            class: "rs-now-row"
          }, [
            J(Ie, {
              tone: k(T)(m)
            }, null, 8, ["tone"]),
            W((s(), a("span", dn, [
              E.value === "waiting" ? (s(), a($, { key: 0 }, [
                u[3] || (u[3] = x("Needs an answer at ", -1)),
                h("b", null, l(k(j)(m)), 1)
              ], 64)) : (s(), a($, { key: 1 }, [
                x(l(We(m)), 1)
              ], 64))
            ])), [
              [k(P)]
            ]),
            R.value ? c("", !0) : (s(), a("span", cn, l(k(Ne)(m, f.value)), 1))
          ]))), 128)),
          C.value.length > 3 ? (s(), a("li", pn, "and " + l(C.value.length - 3) + " more", 1)) : c("", !0)
        ])) : r.value && oe.value && !C.value.length ? (s(), a("p", fn, "Starting")) : c("", !0)
      ])) : c("", !0),
      O.value ? (s(), a("div", {
        key: 1,
        id: v,
        class: "rs-fold",
        inert: !d.open
      }, [
        h("div", hn, [
          h("ol", gn, [
            (s(!0), a($, null, Y(he.value, (m) => (s(), B(Jt, {
              key: m.id,
              step: m,
              now: f.value,
              run: E.value,
              parent: R.value ? r.value.steps[0] : void 0,
              opened: d.steps,
              details: _,
              onToggle: se
            }, null, 8, ["step", "now", "run", "parent", "opened", "details"]))), 128))
          ])
        ])
      ], 8, vn)) : c("", !0),
      O.value || K.value ? (s(), a("footer", mn, [
        O.value ? (s(), a("button", {
          key: 0,
          type: "button",
          class: "rs-toggle",
          "aria-expanded": d.open,
          "aria-controls": v,
          onClick: u[1] || (u[1] = (m) => d.open = !d.open)
        }, [
          u[4] || (u[4] = h("svg", {
            class: "rs-caret",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            h("path", { d: "M6 4l4 4-4 4" })
          ], -1)),
          h("span", null, l(Ue.value), 1)
        ], 8, yn)) : c("", !0),
        K.value ? (s(), a("button", {
          key: 1,
          type: "button",
          class: "rs-open kx-btn kx-btn-ghost sm",
          onClick: Pe
        }, "Open run")) : c("", !0)
      ])) : c("", !0)
    ], 10, Yt));
  }
});
export {
  Sn as default
};
