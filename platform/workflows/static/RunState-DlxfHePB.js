import { defineComponent as q, openBlock as s, createElementBlock as r, normalizeClass as B, createElementVNode as f, computed as l, resolveComponent as mt, createBlock as j, resolveDynamicComponent as gt, withCtx as yt, createVNode as tt, toDisplayString as p, createCommentVNode as c, unref as K, createTextVNode as D, Fragment as L, renderList as V, ref as O, reactive as Y, watch as P, onMounted as kt, onBeforeUnmount as ht } from "vue";
import { on as Q, host as wt } from "@wippy-fe/proxy";
import { u as _t } from "./wc-runtime-BGqR6wyP.js";
import { l as $t } from "./latestRequest-CNHIcZBr.js";
import { g as et, a as A, h as X } from "./node-policy-DcdNhzA3.js";
import { a as St, n as xt, b as nt, j as Rt, d as bt, g as F, t as Ct, q as Mt } from "./run-overlay-OCHXO_S7.js";
function m(t) {
  return typeof t == "string" && t !== "" ? t : void 0;
}
function x(t) {
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function st(t) {
  const e = A(t);
  return {
    id: String(e.id || ""),
    title: String(e.title || ""),
    kind: String(e.kind || "step"),
    status: String(e.status || "pending"),
    started_at: m(e.started_at),
    finished_at: m(e.finished_at),
    duration_ms: x(e.duration_ms),
    iteration: x(e.iteration),
    reason: m(e.reason),
    note: m(e.note),
    steps: Array.isArray(e.steps) ? e.steps.map(st) : []
  };
}
function Lt(t) {
  const e = A(t), n = A(e.counts);
  return {
    dataflow_id: String(e.dataflow_id || ""),
    title: String(e.title || ""),
    status: String(e.status || "pending"),
    started_at: m(e.started_at),
    finished_at: m(e.finished_at),
    duration_ms: x(e.duration_ms),
    run_id: m(e.run_id),
    workflow_id: m(e.workflow_id),
    reason: m(e.reason),
    ...e.result !== void 0 ? { result: e.result } : {},
    counts: { total: x(n.total) ?? 0, done: x(n.done) ?? 0, failed: x(n.failed) ?? 0, running: x(n.running) ?? 0 },
    steps: Array.isArray(e.steps) ? e.steps.map(st) : []
  };
}
async function It(t) {
  const e = await et(`/api/v1/workflow-runs/${encodeURIComponent(t)}/state`);
  return Lt(e.state);
}
async function Nt(t, e) {
  const n = await et(`/api/v1/workflow-runs/${encodeURIComponent(t)}/steps/${encodeURIComponent(e)}`), d = A(n.step);
  return {
    id: String(d.id || e),
    status: String(d.status || ""),
    ...d.output !== void 0 ? { output: d.output } : {},
    reason: m(d.reason)
  };
}
const Tt = {
  key: 0,
  viewBox: "0 0 16 16"
}, Bt = {
  key: 1,
  viewBox: "0 0 16 16"
}, Dt = {
  key: 2,
  viewBox: "0 0 16 16",
  class: "spin"
}, At = {
  key: 3,
  viewBox: "0 0 16 16"
}, Ut = {
  key: 4,
  viewBox: "0 0 16 16"
}, ot = /* @__PURE__ */ q({
  __name: "RunGlyph",
  props: {
    tone: {}
  },
  setup(t) {
    return (e, n) => (s(), r("span", {
      class: B(["rs-mark", `rs-mark--${t.tone}`]),
      "aria-hidden": "true"
    }, [
      t.tone === "completed" ? (s(), r("svg", Tt, [...n[0] || (n[0] = [
        f("path", {
          d: "M4 8.5l2.6 2.5L12 5.5",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        }, null, -1)
      ])])) : t.tone === "failed" ? (s(), r("svg", Bt, [...n[1] || (n[1] = [
        f("path", {
          d: "M5 5l6 6M11 5l-6 6",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linecap": "round"
        }, null, -1)
      ])])) : t.tone === "running" ? (s(), r("svg", Dt, [...n[2] || (n[2] = [
        f("circle", {
          cx: "8",
          cy: "8",
          r: "5.5",
          fill: "none",
          stroke: "currentColor",
          "stroke-opacity": ".25",
          "stroke-width": "1.8"
        }, null, -1),
        f("path", {
          d: "M8 2.5a5.5 5.5 0 0 1 5.5 5.5",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linecap": "round"
        }, null, -1)
      ])])) : t.tone === "awaiting" ? (s(), r("svg", At, [...n[3] || (n[3] = [
        f("path", {
          d: "M6.25 5v6M9.75 5v6",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linecap": "round"
        }, null, -1)
      ])])) : (s(), r("svg", Ut, [...n[4] || (n[4] = [
        f("circle", {
          cx: "8",
          cy: "8",
          r: "2.25",
          fill: "currentColor"
        }, null, -1)
      ])]))
    ], 2));
  }
});
function Et(t) {
  return nt(Rt({ status: t.status }));
}
function Ot(t) {
  return t.status === "waiting" ? "waiting" : St(t.status);
}
function rt(t) {
  return bt(t.status);
}
function b(t) {
  return t.status === "waiting" ? "awaiting" : xt(t.status);
}
function Pt(t) {
  return nt(t.status);
}
function jt(t) {
  return typeof t.iteration == "number" ? `Item ${t.iteration + 1}` : t.title;
}
function at(t, e) {
  if (!t) return;
  const n = Date.parse(t);
  return Number.isFinite(n) ? Math.max(0, e - n) : void 0;
}
function Vt(t, e) {
  const n = t.duration_ms ?? (rt(t) ? at(t.started_at, e) : void 0);
  return n === void 0 ? "" : F(n);
}
function Ft(t, e) {
  if (t.duration_ms !== void 0) return F(t.duration_ms);
  const n = b(t);
  if (n === "running" || n === "awaiting") {
    const d = at(t.started_at, e);
    return d === void 0 ? "" : F(d);
  }
  return "";
}
function qt(t) {
  if (!t.reason) return "";
  const e = (n) => n.some((d) => d.reason === t.reason || e(d.steps));
  return e(t.steps) ? "" : t.reason;
}
function zt(t) {
  const { done: e, total: n } = t.counts;
  return n > 0 ? `${e} of ${n}` : "";
}
function Jt(t) {
  return t.steps.map(b);
}
function Wt(t) {
  if (t.steps.length > 0 || t.reason) return !0;
  const e = b(t);
  return e === "completed" || e === "failed";
}
function Gt(t) {
  return !t.workflow_id || !t.run_id ? "" : `/workflows/${encodeURIComponent(t.workflow_id)}/runs/${encodeURIComponent(t.run_id)}`;
}
function ut(t, e = 24) {
  const n = Ct(Mt(t), e);
  return { text: n.preview, hiddenLines: n.hiddenLines };
}
const Z = { open: !1, steps: [], result: !1 };
function it(t) {
  return `kickside-run-state:${t}`;
}
function Ht(t, e) {
  if (!e) return { ...Z, steps: [] };
  const n = JSON.parse(t.getItem(it(e)) || "null");
  return !n || typeof n != "object" ? { ...Z, steps: [] } : {
    open: n.open === !0,
    steps: Array.isArray(n.steps) ? n.steps.filter((d) => typeof d == "string") : [],
    result: n.result === !0
  };
}
function Kt(t, e, n) {
  e && t.setItem(it(e), JSON.stringify(n));
}
const Yt = ["data-step-status", "data-step-title"], Qt = ["title"], Xt = {
  key: 0,
  class: "rs-count"
}, Zt = { class: "rs-status" }, te = { class: "rs-dur" }, ee = {
  key: 0,
  class: "rs-why"
}, ne = {
  key: 1,
  class: "rs-detail"
}, se = {
  key: 0,
  class: "rs-error",
  role: "alert"
}, oe = {
  key: 1,
  class: "rs-payload"
}, re = {
  key: 2,
  class: "rs-empty"
}, ae = {
  key: 3,
  class: "rs-steps"
}, ue = /* @__PURE__ */ q({
  name: "RunStepRow",
  __name: "RunStepRow",
  props: {
    step: {},
    now: {},
    opened: {},
    details: {}
  },
  emits: ["toggle"],
  setup(t, { emit: e }) {
    const n = t, d = e, o = l(() => b(n.step)), k = l(() => jt(n.step)), g = l(() => Wt(n.step)), C = l(() => g.value && n.opened.includes(n.step.id)), y = l(() => n.details[n.step.id]), i = l(() => {
      const h = y.value?.detail;
      return h && h.output !== void 0 ? ut(h.output) : null;
    }), $ = l(() => n.step.steps.filter((h) => b(h) === "completed").length);
    return (h, w) => {
      const M = mt("RunStepRow", !0);
      return s(), r("li", {
        class: B(["rs-step", `rs-step--${o.value}`]),
        "data-step-status": t.step.status,
        "data-step-title": k.value
      }, [
        (s(), j(gt(g.value ? "button" : "div"), {
          type: g.value ? "button" : void 0,
          class: "rs-row",
          "aria-expanded": g.value ? C.value : void 0,
          onClick: w[0] || (w[0] = (_) => g.value && d("toggle", t.step))
        }, {
          default: yt(() => [
            tt(ot, {
              class: "rs-node",
              tone: o.value
            }, null, 8, ["tone"]),
            f("span", {
              class: "rs-name",
              title: k.value
            }, p(k.value), 9, Qt),
            t.step.steps.length ? (s(), r("span", Xt, p($.value) + " of " + p(t.step.steps.length), 1)) : c("", !0),
            f("span", Zt, p(K(Pt)(t.step)), 1),
            f("span", te, p(K(Ft)(t.step, t.now)), 1)
          ]),
          _: 1
        }, 8, ["type", "aria-expanded"])),
        t.step.reason ? (s(), r("p", ee, p(t.step.reason), 1)) : c("", !0),
        C.value ? (s(), r("div", ne, [
          y.value?.error ? (s(), r("p", se, p(y.value.error), 1)) : c("", !0),
          i.value ? (s(), r("pre", oe, [
            D(p(i.value.text), 1),
            i.value.hiddenLines ? (s(), r(L, { key: 0 }, [
              D(`
… ` + p(i.value.hiddenLines) + " more lines", 1)
            ], 64)) : c("", !0)
          ])) : y.value && !y.value.loading && !y.value.error && !t.step.steps.length && o.value === "completed" ? (s(), r("p", re, "This step returned nothing.")) : c("", !0),
          t.step.steps.length ? (s(), r("ol", ae, [
            (s(!0), r(L, null, V(t.step.steps, (_) => (s(), j(M, {
              key: _.id,
              step: _,
              now: t.now,
              opened: t.opened,
              details: t.details,
              onToggle: w[1] || (w[1] = (I) => d("toggle", I))
            }, null, 8, ["step", "now", "opened", "details"]))), 128))
          ])) : c("", !0)
        ])) : c("", !0)
      ], 10, Yt);
    };
  }
}), ie = ["data-run-status", "aria-label"], le = ["aria-expanded"], de = ["title"], ce = { class: "rs-word" }, pe = {
  key: 0,
  class: "rs-rail",
  "aria-hidden": "true"
}, ve = {
  key: 1,
  class: "rs-progress"
}, fe = {
  key: 2,
  class: "rs-time"
}, me = ["inert"], ge = { class: "rs-body-inner" }, ye = {
  key: 0,
  class: "rs-error",
  role: "alert"
}, ke = {
  key: 1,
  class: "rs-reason"
}, he = {
  key: 2,
  class: "rs-steps"
}, we = {
  key: 3,
  class: "rs-empty"
}, _e = {
  key: 4,
  class: "rs-foot"
}, $e = ["aria-expanded"], Se = {
  key: 5,
  class: "rs-payload"
}, Ie = /* @__PURE__ */ q({
  __name: "RunState",
  setup(t) {
    const e = _t(), n = l(() => e.value?.dataflowId || ""), d = l(() => e.value?.title || "Run"), o = O(null), k = O(""), g = O(Date.now()), C = `run-state-body-${Math.random().toString(36).slice(2, 10)}`;
    function y() {
      return window.sessionStorage;
    }
    const i = Y(Ht(y(), n.value));
    P(i, (a) => Kt(y(), n.value, a), { deep: !0 });
    const $ = Y({}), h = $t();
    let w = !1, M = !1;
    async function _() {
      if (!n.value) return;
      if (w) {
        M = !0;
        return;
      }
      w = !0;
      const a = h();
      try {
        const u = await It(n.value);
        a() && (o.value = u, k.value = "");
      } catch (u) {
        a() && (k.value = X(u, "Couldn’t read this run."));
      } finally {
        w = !1, M && (M = !1, _());
      }
    }
    async function I(a) {
      const u = $[a.id];
      if (!(u && (u.loading || u.detail && u.status === a.status))) {
        $[a.id] = { status: a.status, loading: !0, error: "", detail: u?.detail ?? null };
        try {
          const v = await Nt(n.value, a.id);
          $[a.id] = { status: a.status, loading: !1, error: "", detail: v };
        } catch (v) {
          $[a.id] = { status: a.status, loading: !1, error: X(v, "Couldn’t read this step."), detail: null };
        }
      }
    }
    function z(a, u) {
      for (const v of a) {
        if (v.id === u) return v;
        const T = z(v.steps, u);
        if (T) return T;
      }
    }
    function lt(a) {
      const u = i.steps.indexOf(a.id);
      if (u >= 0) {
        i.steps.splice(u, 1);
        return;
      }
      i.steps.push(a.id), I(a);
    }
    P(o, (a) => {
      if (a)
        for (const u of i.steps) {
          const v = z(a.steps, u);
          v && I(v);
        }
    });
    const U = l(() => o.value?.title || d.value), dt = l(() => o.value ? Ot(o.value) : "pending"), ct = l(() => o.value ? b(o.value) : "running"), pt = l(() => o.value ? Et(o.value) : ""), vt = l(() => o.value ? rt(o.value) : !0), J = l(() => o.value ? Vt(o.value, g.value) : ""), W = l(() => o.value ? zt(o.value) : ""), G = l(() => o.value ? Jt(o.value) : []), N = l(() => o.value ? Gt(o.value) : ""), H = l(() => o.value ? qt(o.value) : ""), R = l(() => o.value && o.value.result !== void 0 ? ut(o.value.result) : null);
    let S = null;
    P([vt, o], ([a, u]) => {
      a && u && !S && (S = setInterval(() => {
        g.value = Date.now();
      }, 1e3)), !a && S && (clearInterval(S), S = null);
    }, { immediate: !0 });
    function ft() {
      N.value && wt.navigate(N.value);
    }
    const E = [];
    return kt(() => {
      _(), n.value && (E.push(Q(`dataflow:${n.value}`, () => {
        _();
      })), E.push(Q("@reconnect", () => {
        _();
      })));
    }), ht(() => {
      for (const a of E) a();
      S && clearInterval(S);
    }), (a, u) => (s(), r("section", {
      class: B(["rs", [`rs--${dt.value}`, { "rs--open": i.open }]]),
      "data-run-status": o.value?.status || "loading",
      "aria-label": `Run ${U.value}`
    }, [
      f("button", {
        type: "button",
        class: "rs-head",
        "aria-expanded": i.open,
        "aria-controls": C,
        onClick: u[0] || (u[0] = (v) => i.open = !i.open)
      }, [
        tt(ot, {
          class: "rs-glyph",
          tone: ct.value
        }, null, 8, ["tone"]),
        f("span", {
          class: "rs-title",
          title: U.value
        }, p(U.value), 9, de),
        f("span", ce, p(pt.value), 1),
        G.value.length ? (s(), r("span", pe, [
          (s(!0), r(L, null, V(G.value, (v, T) => (s(), r("span", {
            key: T,
            class: B(["rs-seg", `rs-seg--${v}`])
          }, null, 2))), 128))
        ])) : c("", !0),
        W.value ? (s(), r("span", ve, p(W.value), 1)) : c("", !0),
        J.value ? (s(), r("span", fe, p(J.value), 1)) : c("", !0),
        u[2] || (u[2] = f("svg", {
          class: "rs-caret",
          viewBox: "0 0 16 16",
          "aria-hidden": "true"
        }, [
          f("path", {
            d: "M6 4l4 4-4 4",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.6",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        ], -1))
      ], 8, le),
      f("div", {
        id: C,
        class: "rs-body",
        inert: !i.open
      }, [
        f("div", ge, [
          k.value ? (s(), r("p", ye, p(k.value), 1)) : c("", !0),
          H.value ? (s(), r("p", ke, p(H.value), 1)) : c("", !0),
          o.value && o.value.steps.length ? (s(), r("ol", he, [
            (s(!0), r(L, null, V(o.value.steps, (v) => (s(), j(ue, {
              key: v.id,
              step: v,
              now: g.value,
              opened: i.steps,
              details: $,
              onToggle: lt
            }, null, 8, ["step", "now", "opened", "details"]))), 128))
          ])) : o.value ? (s(), r("p", we, "No steps have started yet.")) : c("", !0),
          R.value || N.value ? (s(), r("div", _e, [
            R.value ? (s(), r("button", {
              key: 0,
              type: "button",
              class: "rs-link",
              "aria-expanded": i.result,
              onClick: u[1] || (u[1] = (v) => i.result = !i.result)
            }, p(i.result ? "Hide result" : "Show result"), 9, $e)) : c("", !0),
            N.value ? (s(), r("button", {
              key: 1,
              type: "button",
              class: "rs-link",
              onClick: ft
            }, "Open run")) : c("", !0)
          ])) : c("", !0),
          R.value && i.result ? (s(), r("pre", Se, [
            D(p(R.value.text), 1),
            R.value.hiddenLines ? (s(), r(L, { key: 0 }, [
              D(`
… ` + p(R.value.hiddenLines) + " more lines", 1)
            ], 64)) : c("", !0)
          ])) : c("", !0)
        ])
      ], 8, me)
    ], 10, ie));
  }
});
export {
  Ie as default
};
