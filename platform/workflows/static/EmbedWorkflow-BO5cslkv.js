import { defineComponent as ue, defineAsyncComponent as ie, computed as g, ref as h, onBeforeUnmount as de, watch as ce, openBlock as n, createElementBlock as m, createVNode as d, unref as s, createElementVNode as u, createBlock as v, withCtx as c, createTextVNode as b, toDisplayString as w, withModifiers as fe, createCommentVNode as W, Fragment as ve } from "vue";
import A from "primevue/button";
import k from "primevue/message";
import z from "primevue/progressspinner";
import pe from "primevue/tag";
import { u as me, a as be } from "./wc-runtime-BGqR6wyP.js";
import { on as G } from "@wippy-fe/proxy";
import { Icon as j } from "@iconify/vue";
import { r as he, B as ye, l as we, q as ke } from "./WorkflowSearchList.vue_vue_type_script_setup_true_lang-B7rBlzlL.js";
import { _ as K, g as _e, d as ge } from "./RunPayload.vue_vue_type_script_setup_true_lang-BsWidUjO.js";
import { _ as Re } from "./EmbedWorkflowPicker.vue_vue_type_script_setup_true_lang-T5TwY71E.js";
import { h as Ee } from "./node-policy-DPNYAcJ6.js";
import { a as Ce, b as Ie, v as Se, o as We, i as Oe } from "./http-error-7zUgxzVo.js";
const Pe = "Run Workflow";
function Y(t, o) {
  const l = t[o];
  return typeof l == "string" ? l : "";
}
function Ae(t) {
  return typeof t == "string" && t.trim().toLowerCase() === "dispatch" ? "dispatch" : "run";
}
function je(t) {
  if (t == null || t === "") return { value: null, error: "" };
  if (typeof t == "object")
    return Array.isArray(t) ? { value: null, error: "Input must be a JSON object." } : { value: t, error: "" };
  if (typeof t == "string") {
    const o = t.trim();
    if (!o) return { value: null, error: "" };
    try {
      const l = JSON.parse(o);
      return !l || typeof l != "object" || Array.isArray(l) ? { value: null, error: "Input must be a JSON object." } : { value: l, error: "" };
    } catch {
      return { value: null, error: "Input is not valid JSON." };
    }
  }
  return { value: null, error: "Input must be a JSON object." };
}
function Ne(t) {
  const o = t && typeof t == "object" ? t : {}, { value: l, error: f } = je(o.input), i = Y(o, "label").trim() || Pe;
  return {
    workflowId: Y(o, "flowId").trim(),
    input: l,
    inputError: f,
    mode: Ae(o.mode),
    label: i
  };
}
function Le(t, o) {
  const l = he(o), f = Array.isArray(l?.required) ? l?.required.map(String) : [];
  if (!f.length) return [];
  const i = t && typeof t == "object" && !Array.isArray(t) ? t : {};
  return f.filter((r) => {
    const I = i[r];
    return I == null || typeof I == "string" && I.trim() === "";
  });
}
function Ve(t, o) {
  const l = Le(t, o);
  return l.length ? { ok: !1, message: `Provide ${l.length === 1 ? `the ${l[0]} field` : `these fields: ${l.join(", ")}`} before running.`, missing: l } : { ok: !0, message: "", missing: l };
}
function $e(t) {
  const o = Ce(t.status), l = Ie(t.status);
  if (o === "error") {
    const f = Se(t.error);
    return { phase: "failed", tone: o, statusLabel: l, output: void 0, hasOutput: !1, outputPending: !1, reason: f, hasReason: !!f };
  }
  if (o === "ok") {
    const f = t.output !== void 0;
    return {
      phase: "completed",
      tone: o,
      statusLabel: l,
      output: t.output,
      hasOutput: f,
      outputPending: !f,
      reason: "",
      hasReason: !1
    };
  }
  return { phase: "running", tone: o, statusLabel: l, output: void 0, hasOutput: !1, outputPending: !1, reason: "", hasReason: !1 };
}
const Fe = { class: "wf-embed" }, xe = {
  key: 0,
  class: "wf-embed-note"
}, Be = {
  key: 3,
  class: "wf-embed-run"
}, Te = { class: "wf-embed-hd" }, qe = { class: "wf-embed-hd-ico" }, Je = { class: "wf-embed-hd-main" }, De = ["title"], Me = { class: "wf-embed-input" }, Ue = {
  key: 3,
  class: "wf-embed-subtle"
}, He = { class: "wf-embed-actions" }, ze = {
  key: 1,
  class: "wf-embed-status is-running"
}, Ge = {
  key: 0,
  class: "wf-embed-runid"
}, Ke = {
  key: 2,
  class: "wf-embed-result"
}, Ye = {
  key: 0,
  class: "wf-embed-runid"
}, Qe = { class: "wf-embed-actions" }, Xe = {
  key: 3,
  class: "wf-embed-result"
}, Ze = {
  key: 1,
  class: "wf-embed-subtle"
}, et = { class: "wf-embed-actions" }, tt = {
  key: 4,
  class: "wf-embed-result"
}, at = { class: "wf-embed-actions" }, bt = /* @__PURE__ */ ue({
  __name: "EmbedWorkflow",
  setup(t) {
    const o = ie(() => import("./SchemaEditor-Bf5qjyNC.js")), l = me(), f = be(), i = g(() => Ne(l.value)), r = h(null), I = h(!1), R = h(""), O = h({}), D = h(0), V = h(!0), p = h("ready"), N = h(!1), E = h(""), _ = h(""), y = h(null);
    let $ = null, M = null, F = !1;
    const Q = g(() => r.value ? `/workflows/${r.value.id}` : "");
    function X() {
      r.value && f("navigate", { route: `/workflows/${r.value.id}` });
    }
    const x = g(() => r.value?.input_schema), Z = g(() => ye(x.value)), ee = g(() => i.value.input !== null), B = g(() => Ve(O.value, x.value)), U = g(() => p.value === "ready" && !N.value && !i.value.inputError && V.value && B.value.ok), L = g(() => E.value.length > 8 ? E.value.slice(0, 8) : E.value), te = g(() => !i.value.workflowId);
    function T(a, e) {
      return We(a) === 403 ? "You don’t have access to this Workflow." : Ee(a, e);
    }
    function P() {
      $?.(), $ = null;
    }
    async function q() {
      const a = r.value?.id || "", e = E.value;
      if (!(!a || !e || F)) {
        F = !0;
        try {
          const { run: C } = await _e(a, e);
          if (r.value?.id !== a || E.value !== e) return;
          const S = $e(C);
          y.value = S, p.value = S.phase;
        } catch (C) {
          _.value = T(C, "Lost track of this run."), p.value = "failed";
        } finally {
          F = !1;
        }
      }
    }
    function ae(a) {
      P();
      try {
        const e = G(`kickside.thread.${a}`, (C) => {
          Oe(C, a) && q();
        });
        $ = typeof e == "function" ? e : null;
      } catch {
      }
    }
    async function se() {
      if (!(!r.value || !U.value)) {
        _.value = "", N.value = !0;
        try {
          const a = Number(r.value.published_version), e = await ge(r.value.id, a, O.value || {});
          E.value = e, i.value.mode === "dispatch" ? p.value = "dispatched" : (y.value = null, p.value = "running", ae(r.value.id), await q());
        } catch (a) {
          _.value = T(a, "Could not start the run.");
        } finally {
          N.value = !1;
        }
      }
    }
    function H(a) {
      P(), r.value = a, R.value = "", p.value = "ready", E.value = "", y.value = null, _.value = "", O.value = i.value.input ? { ...i.value.input } : {}, V.value = !0;
    }
    async function le(a) {
      I.value = !0, R.value = "";
      try {
        const C = (await we({ filter: "published" })).map((S) => ke(S, {}, [], "")).find((S) => S.id === a && !!S.published_version);
        C ? H(C) : (r.value = null, R.value = "This Workflow isn’t published, or you don’t have access to it.");
      } catch (e) {
        r.value = null, R.value = T(e, "Could not load this Workflow.");
      } finally {
        I.value = !1;
      }
    }
    function J() {
      P(), p.value = "ready", E.value = "", y.value = null, _.value = "", D.value += 1;
    }
    function ne() {
      P(), r.value = null, R.value = "";
    }
    function re(a) {
      O.value = a || {};
    }
    function oe(a) {
      V.value = a;
    }
    try {
      const a = G("@visibility", (e) => {
        e === !0 && q();
      });
      M = typeof a == "function" ? a : null;
    } catch {
    }
    return de(() => {
      P(), M?.();
    }), ce(
      () => i.value.workflowId,
      (a) => {
        P(), a ? le(a) : (r.value = null, R.value = "");
      },
      { immediate: !0 }
    ), (a, e) => (n(), m("div", Fe, [
      I.value ? (n(), m("div", xe, [
        d(s(z), {
          class: "wf-status-spinner",
          "stroke-width": "4",
          "aria-label": "Loading Workflow"
        }),
        e[0] || (e[0] = u("span", null, "Loading Workflow…", -1))
      ])) : R.value ? (n(), v(s(k), {
        key: 1,
        class: "wf-embed-directed",
        severity: "error",
        closable: !1
      }, {
        default: c(() => [
          b(w(R.value), 1)
        ]),
        _: 1
      })) : r.value ? (n(), m("div", Be, [
        u("header", Te, [
          u("span", qe, [
            d(s(j), {
              icon: "tabler:route",
              "aria-hidden": "true"
            })
          ]),
          u("span", Je, [
            u("span", {
              class: "wf-embed-hd-title",
              title: r.value.title
            }, w(r.value.title), 9, De),
            d(s(pe), {
              class: "wf-embed-hd-sub",
              severity: "success",
              value: `Published v${r.value.published_version}`
            }, null, 8, ["value"])
          ]),
          d(s(A), {
            as: "a",
            class: "wf-embed-open",
            href: Q.value,
            severity: "secondary",
            text: "",
            title: "Open this Workflow in the editor",
            onClick: fe(X, ["prevent"])
          }, {
            default: c(() => [
              d(s(j), {
                icon: "tabler:external-link",
                "aria-hidden": "true"
              }),
              e[1] || (e[1] = u("span", null, "Open in editor", -1))
            ]),
            _: 1
          }, 8, ["href"]),
          te.value ? (n(), v(s(A), {
            key: 0,
            type: "button",
            class: "wf-embed-change",
            severity: "secondary",
            text: "",
            onClick: ne
          }, {
            default: c(() => [...e[2] || (e[2] = [
              b("Change", -1)
            ])]),
            _: 1
          })) : W("", !0)
        ]),
        p.value === "ready" ? (n(), m(ve, { key: 0 }, [
          u("div", Me, [
            i.value.inputError ? (n(), v(s(k), {
              key: 0,
              class: "wf-field-err",
              severity: "error",
              closable: !1
            }, {
              default: c(() => [
                b(w(i.value.inputError), 1)
              ]),
              _: 1
            })) : ee.value ? (n(), v(K, {
              key: 1,
              value: O.value,
              label: "Input",
              icon: "tabler:arrow-right-circle",
              open: !0
            }, null, 8, ["value"])) : Z.value ? (n(), v(s(o), {
              key: 2,
              mode: "value",
              schema: x.value,
              "model-value": O.value,
              "reset-key": D.value,
              rows: 6,
              label: "Input",
              placeholder: '{ "key": "value" }',
              "onUpdate:modelValue": re,
              onValid: oe
            }, null, 8, ["schema", "model-value", "reset-key"])) : (n(), m("p", Ue, "This Workflow needs no input.")),
            !i.value.inputError && !B.value.ok ? (n(), v(s(k), {
              key: 4,
              class: "wf-embed-gate",
              severity: "warn",
              closable: !1
            }, {
              default: c(() => [
                b(w(B.value.message), 1)
              ]),
              _: 1
            })) : W("", !0)
          ]),
          u("div", He, [
            d(s(A), {
              type: "button",
              class: "wf-embed-action",
              disabled: !U.value,
              loading: N.value,
              onClick: se
            }, {
              default: c(() => [
                N.value ? W("", !0) : (n(), v(s(j), {
                  key: 0,
                  icon: i.value.mode === "dispatch" ? "tabler:send" : "tabler:player-play",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])),
                u("span", null, w(i.value.label), 1)
              ]),
              _: 1
            }, 8, ["disabled", "loading"])
          ]),
          _.value ? (n(), v(s(k), {
            key: 0,
            class: "wf-embed-err",
            severity: "error",
            closable: !1
          }, {
            default: c(() => [
              b(w(_.value), 1)
            ]),
            _: 1
          })) : W("", !0)
        ], 64)) : p.value === "running" ? (n(), m("div", ze, [
          d(s(z), {
            class: "wf-status-spinner",
            "stroke-width": "4",
            "aria-label": "Workflow running"
          }),
          u("span", null, [
            e[3] || (e[3] = b("Running…", -1)),
            L.value ? (n(), m("span", Ge, " · " + w(L.value), 1)) : W("", !0)
          ])
        ])) : p.value === "dispatched" ? (n(), m("div", Ke, [
          d(s(k), {
            class: "wf-embed-status is-ok",
            severity: "success",
            closable: !1
          }, {
            default: c(() => [
              u("span", null, [
                e[4] || (e[4] = b("Dispatched", -1)),
                L.value ? (n(), m("span", Ye, " · run " + w(L.value), 1)) : W("", !0)
              ])
            ]),
            _: 1
          }),
          u("div", Qe, [
            d(s(A), {
              type: "button",
              class: "wf-embed-action",
              onClick: J
            }, {
              default: c(() => [
                d(s(j), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                e[5] || (e[5] = u("span", null, "Dispatch again", -1))
              ]),
              _: 1
            })
          ])
        ])) : p.value === "completed" ? (n(), m("div", Xe, [
          d(s(k), {
            class: "wf-embed-status is-ok",
            severity: "success",
            closable: !1
          }, {
            default: c(() => [...e[6] || (e[6] = [
              b("Completed", -1)
            ])]),
            _: 1
          }),
          y.value && y.value.hasOutput ? (n(), v(K, {
            key: 0,
            value: y.value.output,
            label: "Result",
            icon: "tabler:file-check",
            open: !0
          }, null, 8, ["value"])) : (n(), m("p", Ze, "Completed — no result was returned.")),
          u("div", et, [
            d(s(A), {
              type: "button",
              class: "wf-embed-action",
              onClick: J
            }, {
              default: c(() => [
                d(s(j), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                e[7] || (e[7] = u("span", null, "Run again", -1))
              ]),
              _: 1
            })
          ])
        ])) : p.value === "failed" ? (n(), m("div", tt, [
          d(s(k), {
            class: "wf-embed-status is-error",
            severity: "error",
            closable: !1
          }, {
            default: c(() => [...e[8] || (e[8] = [
              b("Failed", -1)
            ])]),
            _: 1
          }),
          _.value ? (n(), v(s(k), {
            key: 0,
            class: "wf-embed-err",
            severity: "error",
            closable: !1
          }, {
            default: c(() => [
              b(w(_.value), 1)
            ]),
            _: 1
          })) : y.value && y.value.hasReason ? (n(), v(s(k), {
            key: 1,
            class: "wf-embed-reason",
            severity: "error",
            closable: !1
          }, {
            default: c(() => [
              b(w(y.value.reason), 1)
            ]),
            _: 1
          })) : (n(), v(s(k), {
            key: 2,
            class: "wf-embed-subtle",
            severity: "error",
            closable: !1
          }, {
            default: c(() => [...e[9] || (e[9] = [
              b("This run failed, and no further detail was reported.", -1)
            ])]),
            _: 1
          })),
          u("div", at, [
            d(s(A), {
              type: "button",
              class: "wf-embed-action",
              onClick: J
            }, {
              default: c(() => [
                d(s(j), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                e[10] || (e[10] = u("span", null, "Run again", -1))
              ]),
              _: 1
            })
          ])
        ])) : W("", !0)
      ])) : (n(), v(Re, {
        key: 2,
        onSelect: H
      }))
    ]));
  }
});
export {
  bt as default
};
