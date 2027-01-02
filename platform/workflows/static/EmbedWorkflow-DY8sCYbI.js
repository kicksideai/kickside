import { defineComponent as ue, defineAsyncComponent as ie, computed as R, ref as y, onBeforeUnmount as de, watch as ce, openBlock as l, createElementBlock as p, createVNode as u, unref as a, createElementVNode as i, createBlock as m, withCtx as d, createTextVNode as b, toDisplayString as w, withModifiers as fe, createCommentVNode as O, Fragment as ve } from "vue";
import P from "primevue/button";
import k from "primevue/message";
import z from "primevue/progressspinner";
import pe from "primevue/tag";
import { u as me, a as be } from "./wc-runtime-BGqR6wyP.js";
import { on as G } from "@wippy-fe/proxy";
import { Icon as A } from "@iconify/vue";
import { r as he, B as ye, l as we, q as ke } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-DOIlrCHX.js";
import { b as K, _ as _e, g as ge, f as Re } from "./RunGone.vue_vue_type_script_setup_true_lang-Dir-c1Pi.js";
import { a as Ce, b as Ee, y as Ie, g as Se, t as We, i as Oe } from "./run-gone-BgAa8l9C.js";
import { _ as Pe } from "./EmbedWorkflowPicker.vue_vue_type_script_setup_true_lang-BV6cS68S.js";
import { h as Ae } from "./node-policy-DPNYAcJ6.js";
const je = "Run Workflow";
function Y(t, r) {
  const n = t[r];
  return typeof n == "string" ? n : "";
}
function Ne(t) {
  return typeof t == "string" && t.trim().toLowerCase() === "dispatch" ? "dispatch" : "run";
}
function $e(t) {
  if (t == null || t === "") return { value: null, error: "" };
  if (typeof t == "object")
    return Array.isArray(t) ? { value: null, error: "Input must be a JSON object." } : { value: t, error: "" };
  if (typeof t == "string") {
    const r = t.trim();
    if (!r) return { value: null, error: "" };
    try {
      const n = JSON.parse(r);
      return !n || typeof n != "object" || Array.isArray(n) ? { value: null, error: "Input must be a JSON object." } : { value: n, error: "" };
    } catch {
      return { value: null, error: "Input is not valid JSON." };
    }
  }
  return { value: null, error: "Input must be a JSON object." };
}
function Le(t) {
  const r = t && typeof t == "object" ? t : {}, { value: n, error: v } = $e(r.input), c = Y(r, "label").trim() || je;
  return {
    workflowId: Y(r, "flowId").trim(),
    input: n,
    inputError: v,
    mode: Ne(r.mode),
    label: c
  };
}
function Ve(t, r) {
  const n = he(r), v = Array.isArray(n?.required) ? n?.required.map(String) : [];
  if (!v.length) return [];
  const c = t && typeof t == "object" && !Array.isArray(t) ? t : {};
  return v.filter((o) => {
    const I = c[o];
    return I == null || typeof I == "string" && I.trim() === "";
  });
}
function Fe(t, r) {
  const n = Ve(t, r);
  return n.length ? { ok: !1, message: `Provide ${n.length === 1 ? `the ${n[0]} field` : `these fields: ${n.join(", ")}`} before running.`, missing: n } : { ok: !0, message: "", missing: n };
}
function xe(t) {
  const r = Ce(t.status), n = Ee(t.status);
  if (r === "error") {
    const v = Ie(t.error);
    return { phase: "failed", tone: r, statusLabel: n, output: void 0, hasOutput: !1, outputPending: !1, reason: v, hasReason: !!v };
  }
  if (r === "ok") {
    const v = t.output !== void 0;
    return {
      phase: "completed",
      tone: r,
      statusLabel: n,
      output: t.output,
      hasOutput: v,
      outputPending: !v,
      reason: "",
      hasReason: !1
    };
  }
  return { phase: "running", tone: r, statusLabel: n, output: void 0, hasOutput: !1, outputPending: !1, reason: "", hasReason: !1 };
}
const Be = { class: "wf-embed" }, Te = {
  key: 0,
  class: "wf-embed-note"
}, Ue = {
  key: 3,
  class: "wf-embed-run"
}, qe = { class: "wf-embed-hd" }, Je = { class: "wf-embed-hd-ico" }, De = { class: "wf-embed-hd-main" }, Me = ["title"], He = { class: "wf-embed-input" }, ze = {
  key: 3,
  class: "wf-embed-subtle"
}, Ge = { class: "wf-embed-actions" }, Ke = {
  key: 1,
  class: "wf-embed-status is-running"
}, Ye = {
  key: 0,
  class: "wf-embed-runid"
}, Qe = {
  key: 2,
  class: "wf-embed-result"
}, Xe = {
  key: 0,
  class: "wf-embed-runid"
}, Ze = { class: "wf-embed-actions" }, et = {
  key: 3,
  class: "wf-embed-result"
}, tt = {
  key: 1,
  class: "wf-embed-subtle"
}, st = { class: "wf-embed-actions" }, at = {
  key: 4,
  class: "wf-embed-result"
}, lt = { class: "wf-embed-actions" }, nt = {
  key: 5,
  class: "wf-embed-result"
}, ot = { class: "wf-embed-actions" }, kt = /* @__PURE__ */ ue({
  __name: "EmbedWorkflow",
  setup(t) {
    const r = ie(() => import("./SchemaEditor-CoYXCvcQ.js")), n = me(), v = be(), c = R(() => Le(n.value)), o = y(null), I = y(!1), C = y(""), j = y({}), J = y(0), V = y(!0), f = y("ready"), N = y(!1), E = y(""), _ = y(""), h = y(null);
    let F = null, D = null, x = !1;
    const Q = R(() => o.value ? `/workflows/${encodeURIComponent(o.value.id)}` : "");
    function X() {
      o.value && v("navigate", { route: `/workflows/${encodeURIComponent(o.value.id)}` });
    }
    const B = R(() => o.value?.input_schema), Z = R(() => ye(B.value)), ee = R(() => c.value.input !== null), T = R(() => Fe(j.value, B.value)), M = R(() => f.value === "ready" && !N.value && !c.value.inputError && V.value && T.value.ok), $ = R(() => E.value.length > 8 ? E.value.slice(0, 8) : E.value), te = R(() => !c.value.workflowId);
    function U(s, e) {
      return We(s) === 403 ? "You don’t have access to this Workflow." : Ae(s, e);
    }
    function S() {
      F?.(), F = null;
    }
    async function q() {
      const s = o.value?.id || "", e = E.value;
      if (!(!s || !e || x)) {
        x = !0;
        try {
          const { run: g } = await ge(s, e);
          if (o.value?.id !== s || E.value !== e) return;
          const W = xe(g);
          h.value = W, f.value = W.phase;
        } catch (g) {
          if (Se(g)) {
            S(), h.value = null, f.value = "gone";
            return;
          }
          _.value = U(g, "Lost track of this run."), f.value = "failed";
        } finally {
          x = !1;
        }
      }
    }
    function se(s) {
      S();
      try {
        const e = G(`kickside.thread.${s}`, (g) => {
          Oe(g, s) && q();
        });
        F = typeof e == "function" ? e : null;
      } catch {
      }
    }
    async function ae() {
      if (!(!o.value || !M.value)) {
        _.value = "", N.value = !0;
        try {
          const s = Number(o.value.published_version), e = await Re(o.value.id, s, j.value || {});
          E.value = e, c.value.mode === "dispatch" ? f.value = "dispatched" : (h.value = null, f.value = "running", se(o.value.id), await q());
        } catch (s) {
          _.value = U(s, "Could not start the run.");
        } finally {
          N.value = !1;
        }
      }
    }
    function H(s) {
      S(), o.value = s, C.value = "", f.value = "ready", E.value = "", h.value = null, _.value = "", j.value = c.value.input ? { ...c.value.input } : {}, V.value = !0;
    }
    async function le(s) {
      I.value = !0, C.value = "";
      try {
        const g = (await we({ id: s, filter: "published" })).map((W) => ke(W, {}, [], "")).find((W) => W.id === s && !!W.published_version);
        g ? H(g) : (o.value = null, C.value = "This Workflow isn’t published, or you don’t have access to it.");
      } catch (e) {
        o.value = null, C.value = U(e, "Could not load this Workflow.");
      } finally {
        I.value = !1;
      }
    }
    function L() {
      S(), f.value = "ready", E.value = "", h.value = null, _.value = "", J.value += 1;
    }
    function ne() {
      S(), o.value = null, C.value = "";
    }
    function oe(s) {
      j.value = s || {};
    }
    function re(s) {
      V.value = s;
    }
    try {
      const s = G("@visibility", (e) => {
        e === !0 && q();
      });
      D = typeof s == "function" ? s : null;
    } catch {
    }
    return de(() => {
      S(), D?.();
    }), ce(
      () => c.value.workflowId,
      (s) => {
        S(), s ? le(s) : (o.value = null, C.value = "");
      },
      { immediate: !0 }
    ), (s, e) => (l(), p("div", Be, [
      I.value ? (l(), p("div", Te, [
        u(a(z), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading Workflow"
        }),
        e[0] || (e[0] = i("span", null, "Loading Workflow…", -1))
      ])) : C.value ? (l(), m(a(k), {
        key: 1,
        class: "wf-embed-directed",
        severity: "error",
        closable: !1
      }, {
        default: d(() => [
          b(w(C.value), 1)
        ]),
        _: 1
      })) : o.value ? (l(), p("div", Ue, [
        i("header", qe, [
          i("span", Je, [
            u(a(A), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          i("span", De, [
            i("span", {
              class: "wf-embed-hd-title",
              title: o.value.title
            }, w(o.value.title), 9, Me),
            u(a(pe), {
              class: "wf-embed-hd-sub",
              severity: "success",
              value: `Published v${o.value.published_version}`
            }, null, 8, ["value"])
          ]),
          u(a(P), {
            as: "a",
            class: "wf-embed-open",
            href: Q.value,
            severity: "secondary",
            text: "",
            title: "Open this Workflow in the editor",
            onClick: fe(X, ["prevent"])
          }, {
            default: d(() => [
              u(a(A), {
                icon: "tabler:external-link",
                "aria-hidden": "true"
              }),
              e[1] || (e[1] = i("span", null, "Open in editor", -1))
            ]),
            _: 1
          }, 8, ["href"]),
          te.value ? (l(), m(a(P), {
            key: 0,
            type: "button",
            class: "wf-embed-change",
            severity: "secondary",
            text: "",
            onClick: ne
          }, {
            default: d(() => [...e[2] || (e[2] = [
              b("Change", -1)
            ])]),
            _: 1
          })) : O("", !0)
        ]),
        f.value === "ready" ? (l(), p(ve, { key: 0 }, [
          i("div", He, [
            c.value.inputError ? (l(), m(a(k), {
              key: 0,
              class: "wf-field-err",
              severity: "error",
              closable: !1
            }, {
              default: d(() => [
                b(w(c.value.inputError), 1)
              ]),
              _: 1
            })) : ee.value ? (l(), m(K, {
              key: 1,
              value: j.value,
              label: "Input",
              icon: "tabler:arrow-right-circle",
              open: !0
            }, null, 8, ["value"])) : Z.value ? (l(), m(a(r), {
              key: 2,
              mode: "value",
              schema: B.value,
              "model-value": j.value,
              "reset-key": J.value,
              rows: 6,
              label: "Input",
              placeholder: '{ "key": "value" }',
              "onUpdate:modelValue": oe,
              onValid: re
            }, null, 8, ["schema", "model-value", "reset-key"])) : (l(), p("p", ze, "This Workflow needs no input.")),
            !c.value.inputError && !T.value.ok ? (l(), m(a(k), {
              key: 4,
              class: "wf-embed-gate",
              severity: "warn",
              closable: !1
            }, {
              default: d(() => [
                b(w(T.value.message), 1)
              ]),
              _: 1
            })) : O("", !0)
          ]),
          i("div", Ge, [
            u(a(P), {
              type: "button",
              class: "wf-embed-action",
              disabled: !M.value,
              loading: N.value,
              onClick: ae
            }, {
              default: d(() => [
                N.value ? O("", !0) : (l(), m(a(A), {
                  key: 0,
                  icon: c.value.mode === "dispatch" ? "tabler:send" : "tabler:player-play",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])),
                i("span", null, w(c.value.label), 1)
              ]),
              _: 1
            }, 8, ["disabled", "loading"])
          ]),
          _.value ? (l(), m(a(k), {
            key: 0,
            class: "wf-embed-err",
            severity: "error",
            closable: !1
          }, {
            default: d(() => [
              b(w(_.value), 1)
            ]),
            _: 1
          })) : O("", !0)
        ], 64)) : f.value === "running" ? (l(), p("div", Ke, [
          u(a(z), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Workflow running"
          }),
          i("span", null, [
            e[3] || (e[3] = b("Running…", -1)),
            $.value ? (l(), p("span", Ye, " · " + w($.value), 1)) : O("", !0)
          ])
        ])) : f.value === "dispatched" ? (l(), p("div", Qe, [
          u(a(k), {
            class: "wf-embed-status is-ok",
            severity: "success",
            closable: !1
          }, {
            default: d(() => [
              i("span", null, [
                e[4] || (e[4] = b("Dispatched", -1)),
                $.value ? (l(), p("span", Xe, " · run " + w($.value), 1)) : O("", !0)
              ])
            ]),
            _: 1
          }),
          i("div", Ze, [
            u(a(P), {
              type: "button",
              class: "wf-embed-action",
              onClick: L
            }, {
              default: d(() => [
                u(a(A), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                e[5] || (e[5] = i("span", null, "Dispatch again", -1))
              ]),
              _: 1
            })
          ])
        ])) : f.value === "completed" ? (l(), p("div", et, [
          u(a(k), {
            class: "wf-embed-status is-ok",
            severity: "success",
            closable: !1
          }, {
            default: d(() => [...e[6] || (e[6] = [
              b("Completed", -1)
            ])]),
            _: 1
          }),
          h.value && h.value.hasOutput ? (l(), m(K, {
            key: 0,
            value: h.value.output,
            label: "Result",
            icon: "tabler:file-check",
            open: !0
          }, null, 8, ["value"])) : (l(), p("p", tt, "Completed — no result was returned.")),
          i("div", st, [
            u(a(P), {
              type: "button",
              class: "wf-embed-action",
              onClick: L
            }, {
              default: d(() => [
                u(a(A), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                e[7] || (e[7] = i("span", null, "Run again", -1))
              ]),
              _: 1
            })
          ])
        ])) : f.value === "gone" ? (l(), p("div", at, [
          u(_e),
          i("div", lt, [
            u(a(P), {
              type: "button",
              class: "wf-embed-action",
              onClick: L
            }, {
              default: d(() => [
                u(a(A), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                e[8] || (e[8] = i("span", null, "Run again", -1))
              ]),
              _: 1
            })
          ])
        ])) : f.value === "failed" ? (l(), p("div", nt, [
          u(a(k), {
            class: "wf-embed-status is-error",
            severity: "error",
            closable: !1
          }, {
            default: d(() => [...e[9] || (e[9] = [
              b("Failed", -1)
            ])]),
            _: 1
          }),
          _.value ? (l(), m(a(k), {
            key: 0,
            class: "wf-embed-err",
            severity: "error",
            closable: !1
          }, {
            default: d(() => [
              b(w(_.value), 1)
            ]),
            _: 1
          })) : h.value && h.value.hasReason ? (l(), m(a(k), {
            key: 1,
            class: "wf-embed-reason",
            severity: "error",
            closable: !1
          }, {
            default: d(() => [
              b(w(h.value.reason), 1)
            ]),
            _: 1
          })) : (l(), m(a(k), {
            key: 2,
            class: "wf-embed-subtle",
            severity: "error",
            closable: !1
          }, {
            default: d(() => [...e[10] || (e[10] = [
              b("This run failed, and no further detail was reported.", -1)
            ])]),
            _: 1
          })),
          i("div", ot, [
            u(a(P), {
              type: "button",
              class: "wf-embed-action",
              onClick: L
            }, {
              default: d(() => [
                u(a(A), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                e[11] || (e[11] = i("span", null, "Run again", -1))
              ]),
              _: 1
            })
          ])
        ])) : O("", !0)
      ])) : (l(), m(Pe, {
        key: 2,
        onSelect: H
      }))
    ]));
  }
});
export {
  kt as default
};
