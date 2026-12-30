import { u as me, a as ve, W as fe, P as ke } from "./wc-runtime-Vcu3yWjv.js";
import { computed as p, watch as Z, defineComponent as xe, ref as a, onMounted as ge, resolveComponent as P, openBlock as r, createElementBlock as u, withModifiers as W, createElementVNode as t, createVNode as d, unref as B, withDirectives as c, vModelText as k, createTextVNode as Q, toDisplayString as K, createCommentVNode as x, Fragment as ye, renderList as be, vModelCheckbox as he } from "vue";
import { Icon as G } from "@iconify/vue";
import { a as we, s as Ce, _ as _e, e as Me } from "./advancedChanges-CQ6eQgE-.js";
import { loadByTagName as z, api as X, define as Ae } from "@wippy-fe/proxy";
import { s as Se } from "./styles-Bv1tDmHg.js";
function Ne(b) {
  return p(() => {
    const m = b.value;
    return m ? (typeof m.parentId == "string" ? m.parentId : "").trim() : "";
  });
}
function Ie(b, m, g) {
  Z(
    () => b.value?.submitNonce,
    (i, O) => {
      i == null || i === "" || i === O || g?.value || m();
    }
  );
}
const Ve = { class: "kx-cr-head" }, Ee = { class: "kx-cr-ico" }, Te = { class: "kx-field" }, Ue = { class: "kx-field" }, Pe = { class: "kx-field" }, ze = { class: "kx-field" }, Oe = { class: "kx-adv" }, Re = {
  key: 0,
  class: "kx-adv-badge kx-tag-sm"
}, qe = {
  key: 0,
  class: "kx-adv-body"
}, Le = { class: "kx-field" }, De = {
  key: 0,
  class: "kx-field"
}, je = {
  key: 1,
  class: "kx-field"
}, We = {
  key: 2,
  class: "kx-field"
}, Be = { class: "kx-field" }, Ke = { class: "kx-field-lbl" }, Ye = {
  key: 0,
  class: "kx-id"
}, $e = { class: "kx-field" }, Fe = { class: "kx-check kx-check-control" }, Je = { class: "kx-field" }, He = { class: "kx-inline-control kx-inline-control-standalone" }, Qe = "kickside.channel.responder:channel_responder", Ge = "You are responding in a channel. Keep responses concise and direct. No emojis. If you need external information, use available capabilities or tools before answering.", Xe = /* @__PURE__ */ xe({
  __name: "ChannelResponderCreate",
  setup(b) {
    function m(n) {
      return (n.title || "").trim() || "Unknown capability";
    }
    const g = me(), i = ve(), O = p(() => g.value.typeId || Qe), Y = Ne(g);
    p(() => !!Y.value);
    const _ = a(""), h = a(null), R = a(""), w = a(""), $ = a(""), M = a(!1), q = a(Ge);
    Z(M, (n) => i("submit-state", { saving: n }));
    const A = a("");
    Ie(g, H, M);
    const S = a(!1), y = a([]), v = a({}), N = a([]), I = a(""), C = a(!0), V = a(120), E = a(10), T = a("immediate"), te = [
      { label: "Immediate", value: "immediate" },
      { label: "Lazy", value: "lazy" }
    ], L = a(8), D = a("class:fast"), j = a("Only reply when the accumulated channel messages are relevant to the agent. Ignore noise, acknowledgements, and unrelated chatter."), ne = p(() => N.value.filter((n) => !!n.web_component && y.value.includes(n.id))), U = p(() => T.value === "lazy"), F = p(() => we({
      lazy: U.value,
      traits: y.value,
      context: I.value,
      rotateAfterIdle: C.value,
      idleMinutes: V.value,
      runtimeIdleMinutes: E.value
    })), J = p(() => _.value.trim() ? !h.value?.channel_id || !h.value?.connection_id ? "A channel is required." : w.value ? "" : "An agent is required." : "Name is required."), le = p(() => !J.value);
    function ae(n) {
      const e = n.detail;
      e && e.channel_id ? (h.value = { connection_id: e.connection_id, channel_id: e.channel_id }, R.value = (e.channel_name || "").trim()) : (h.value = null, R.value = "");
    }
    function se(n) {
      const e = n.detail, s = e && Array.isArray(e.selected) ? e.selected.map(String) : [], o = e && Array.isArray(e.labels) ? e.labels.map(String) : [];
      w.value = s[0] || "", $.value = (o[0] || "").trim();
    }
    async function oe(n) {
      if (!n.length) {
        N.value = [];
        return;
      }
      try {
        const { data: e } = await X.get(`/api/v1/agents/traits?ids=${n.map(encodeURIComponent).join(",")}`);
        N.value = e?.traits || [];
      } catch (e) {
        N.value = [], i("error", { message: "failed to load traits", error: e });
      }
    }
    function ie(n) {
      const e = n.detail, s = e && Array.isArray(e.selected) ? e.selected.map(String) : [];
      y.value = s;
      const o = {};
      for (const f of s) f in v.value && (o[f] = v.value[f]);
      v.value = o, oe(s);
    }
    function re(n, e) {
      v.value = { ...v.value, [n]: e };
    }
    function ue() {
      const n = {};
      for (const e of y.value) {
        const s = v.value[e];
        s && typeof s == "object" && (n[e] = s);
      }
      return n;
    }
    ge(() => {
      z("wc-channel-picker", { timeoutMs: 8e3 }).catch(() => {
      }), z("wc-agent-picker", { timeoutMs: 8e3 }).catch(() => {
      }), z("wc-model-picker", { timeoutMs: 8e3 }).catch(() => {
      }), z("wc-multiselect", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    function de(n) {
      D.value = String(n.detail || "class:fast");
    }
    async function H() {
      if (!le.value) {
        A.value = J.value, i("automation-installed", { success: !1, error: A.value });
        return;
      }
      M.value = !0, A.value = "";
      try {
        const n = h.value, e = {
          type: O.value,
          parent_id: Y.value || void 0,
          input: {
            title: _.value.trim(),
            connection_id: n.connection_id,
            channel_id: n.channel_id,
            channel_name: R.value,
            agent_id: w.value,
            agent_name: $.value,
            target: "channel",
            system_prompt: q.value.trim(),
            traits: [...y.value],
            trait_contexts: ue(),
            context: I.value.trim(),
            session_policy: {
              rotate_after_idle: C.value,
              idle_seconds: Math.max(60, Math.min(720 * 60 * 60, Math.floor((Number(V.value) || 120) * 60))),
              runtime_idle_seconds: Math.max(60, Math.min(1440 * 60, Math.floor((Number(E.value) || 10) * 60)))
            },
            response_policy: {
              mode: T.value,
              wait_seconds: Math.max(1, Math.min(120, Math.floor(Number(L.value) || 8))),
              assessor_model: D.value || "class:fast",
              prompt: j.value.trim()
            }
          }
        }, { data: s } = await X.post("/api/v1/automations", e), o = s;
        if (!o?.success) {
          const f = typeof o?.error == "string" ? o.error : o?.error?.message;
          throw new Error(f || "install failed");
        }
        i("automation-installed", { success: !0, id: o.id }), i("created", { id: o.id });
      } catch (n) {
        const e = Me(n, "install failed");
        A.value = e, i("automation-installed", { success: !1, error: e });
      } finally {
        M.value = !1;
      }
    }
    return (n, e) => {
      const s = P("wc-channel-picker"), o = P("wc-agent-picker"), f = P("wc-model-picker"), ce = P("wc-multiselect");
      return r(), u("form", {
        class: "kx-cr",
        onSubmit: W(H, ["prevent"])
      }, [
        t("div", Ve, [
          t("span", Ee, [
            d(B(G), {
              icon: "tabler:message-2-bolt",
              "aria-hidden": "true"
            })
          ]),
          e[12] || (e[12] = t("div", { class: "kx-cr-title" }, [
            t("h2", null, "Channel responder"),
            t("span", null, "Reply in a channel with one of your agents.")
          ], -1))
        ]),
        t("label", Te, [
          e[13] || (e[13] = t("span", { class: "kx-field-lbl" }, "Name", -1)),
          c(t("input", {
            "onUpdate:modelValue": e[0] || (e[0] = (l) => _.value = l),
            class: "kx-input",
            type: "text",
            placeholder: "Support channel responder",
            "aria-label": "Automation name"
          }, null, 512), [
            [k, _.value]
          ])
        ]),
        t("div", Ue, [
          e[14] || (e[14] = t("span", { class: "kx-field-lbl" }, "Channel", -1)),
          d(s, {
            placeholder: "Select a channel…",
            onChange: ae
          })
        ]),
        t("div", Pe, [
          e[15] || (e[15] = t("span", { class: "kx-field-lbl" }, "Agent", -1)),
          d(o, {
            placeholder: "Pick an agent…",
            multi: "false",
            selected: w.value ? JSON.stringify([w.value]) : "[]",
            onChange: se
          }, null, 8, ["selected"])
        ]),
        t("label", ze, [
          e[16] || (e[16] = t("span", { class: "kx-field-lbl" }, "System prompt", -1)),
          c(t("textarea", {
            "onUpdate:modelValue": e[1] || (e[1] = (l) => q.value = l),
            class: "kx-input kx-textarea kx-textarea-lg",
            rows: "7",
            placeholder: "Instructions applied to every channel turn."
          }, null, 512), [
            [k, q.value]
          ])
        ]),
        t("div", Oe, [
          t("button", {
            type: "button",
            class: "kx-adv-toggle",
            onClick: e[2] || (e[2] = (l) => S.value = !S.value)
          }, [
            d(B(G), {
              icon: S.value ? "tabler:chevron-down" : "tabler:chevron-right",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            e[17] || (e[17] = Q(" Advanced ", -1)),
            F.value ? (r(), u("span", Re, K(F.value) + " changed", 1)) : x("", !0)
          ]),
          S.value ? (r(), u("div", qe, [
            t("div", Le, [
              e[18] || (e[18] = t("span", { class: "kx-field-lbl" }, "Response mode", -1)),
              d(B(Ce), {
                modelValue: T.value,
                "onUpdate:modelValue": e[3] || (e[3] = (l) => T.value = l),
                class: "kx-select",
                options: te,
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Response mode"
              }, null, 8, ["modelValue"])
            ]),
            U.value ? (r(), u("label", De, [
              e[19] || (e[19] = t("span", { class: "kx-field-lbl" }, "Quiet window seconds", -1)),
              c(t("input", {
                "onUpdate:modelValue": e[4] || (e[4] = (l) => L.value = l),
                class: "kx-input",
                type: "number",
                min: "1",
                max: "120",
                step: "1"
              }, null, 512), [
                [
                  k,
                  L.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])) : x("", !0),
            U.value ? (r(), u("div", je, [
              e[20] || (e[20] = t("span", { class: "kx-field-lbl" }, "Assessment model", -1)),
              d(f, {
                value: D.value,
                capability: "generate",
                onSelect: de
              }, null, 8, ["value"])
            ])) : x("", !0),
            U.value ? (r(), u("label", We, [
              e[21] || (e[21] = t("span", { class: "kx-field-lbl" }, "Lazy response prompt", -1)),
              c(t("textarea", {
                "onUpdate:modelValue": e[5] || (e[5] = (l) => j.value = l),
                class: "kx-input kx-textarea",
                rows: "4",
                placeholder: "Tell the responder when to stay quiet and when to answer."
              }, null, 512), [
                [k, j.value]
              ])
            ])) : x("", !0),
            t("div", Be, [
              e[22] || (e[22] = t("span", { class: "kx-field-lbl" }, "Additional capabilities", -1)),
              d(ce, {
                source: "/api/v1/agents/traits",
                "response-key": "traits",
                "label-key": "title",
                "desc-key": "description",
                placeholder: "Add capabilities on top of the agent's own…",
                selected: JSON.stringify(y.value),
                onChange: ie
              }, null, 8, ["selected"])
            ]),
            (r(!0), u(ye, null, be(ne.value, (l) => (r(), u("div", {
              key: l.id,
              class: "kx-field kx-trait-cfg"
            }, [
              t("span", Ke, [
                Q(K(m(l)), 1),
                l.title?.trim() ? x("", !0) : (r(), u("span", Ye, K(l.id), 1))
              ]),
              d(_e, {
                tag: l.web_component || "",
                config: v.value[l.id] || {},
                provider: l.provider,
                onChange: (pe) => re(l.id, pe)
              }, null, 8, ["tag", "config", "provider", "onChange"])
            ]))), 128)),
            t("label", $e, [
              e[23] || (e[23] = t("span", { class: "kx-field-lbl" }, "Additional prompt context", -1)),
              c(t("textarea", {
                "onUpdate:modelValue": e[6] || (e[6] = (l) => I.value = l),
                class: "kx-input kx-textarea",
                rows: "3",
                placeholder: "Stable prompt context for every reply in this channel."
              }, null, 512), [
                [k, I.value]
              ])
            ]),
            t("label", Fe, [
              c(t("input", {
                "onUpdate:modelValue": e[7] || (e[7] = (l) => C.value = l),
                type: "checkbox"
              }, null, 512), [
                [he, C.value]
              ]),
              t("span", null, [
                e[26] || (e[26] = t("strong", null, "Start a new chat after quiet time", -1)),
                e[27] || (e[27] = t("small", null, "When the channel is quiet for the selected time, the next message starts a fresh chat history.", -1)),
                C.value ? (r(), u("span", {
                  key: 0,
                  class: "kx-inline-control",
                  onClick: e[10] || (e[10] = W(() => {
                  }, ["stop"]))
                }, [
                  e[24] || (e[24] = t("span", null, "After", -1)),
                  c(t("input", {
                    "onUpdate:modelValue": e[8] || (e[8] = (l) => V.value = l),
                    class: "kx-input kx-number-sm",
                    type: "number",
                    min: "1",
                    max: "43200",
                    step: "1",
                    onClick: e[9] || (e[9] = W(() => {
                    }, ["stop"]))
                  }, null, 512), [
                    [
                      k,
                      V.value,
                      void 0,
                      { number: !0 }
                    ]
                  ]),
                  e[25] || (e[25] = t("span", null, "minutes", -1))
                ])) : x("", !0)
              ])
            ]),
            t("label", Je, [
              e[29] || (e[29] = t("span", { class: "kx-field-lbl" }, "Stop idle responder after", -1)),
              t("span", He, [
                c(t("input", {
                  "onUpdate:modelValue": e[11] || (e[11] = (l) => E.value = l),
                  class: "kx-input kx-number-sm",
                  type: "number",
                  min: "1",
                  max: "1440",
                  step: "1"
                }, null, 512), [
                  [
                    k,
                    E.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e[28] || (e[28] = t("span", null, "minutes without activity", -1))
              ]),
              e[30] || (e[30] = t("small", { class: "kx-field-help" }, "Ends the live responder process; the next channel message starts it again.", -1))
            ])
          ])) : x("", !0)
        ])
      ], 32);
    };
  }
}), Ze = {
  type: "object",
  properties: { "type-id": { type: "string" }, "parent-id": { type: "string" }, "submit-nonce": { type: "string" } }
};
class ee extends fe {
  static get wippyConfig() {
    return {
      propsSchema: Ze,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Se
    };
  }
  static get vueConfig() {
    return { rootComponent: Xe, plugins: [ke] };
  }
}
async function ot() {
  return ee;
}
Ae(import.meta.url, ee);
export {
  ot as webComponent
};
//# sourceMappingURL=channel_responder_create.js.map
