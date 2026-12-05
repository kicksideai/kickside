import { defineComponent as De, ref as S, computed as p, onMounted as Be, openBlock as n, createElementBlock as a, unref as s, createBlock as O, withCtx as ne, createTextVNode as K, toDisplayString as k, createCommentVNode as y, Fragment as I, createVNode as b, createElementVNode as l, renderList as W, normalizeClass as Le } from "vue";
import { Icon as x } from "@iconify/vue";
import { o as Ue } from "./wc-runtime-DYOSFvWw.js";
import { u as Re, j as ze, k as _e, l as Ge, n as je, p as qe, a as He, b as Ke, _ as ke, m as We, q as Ye } from "./useModelsApi-CZQmNrX-.js";
import { d as Je, i as Qe, e as Xe, c as Ze, a as ye, _ as et } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-CXW3wYHb.js";
const tt = () => Ue();
function ot(D, C, d) {
  const V = D.filter((u) => u.enabled !== !1 && u.status !== "unhealthy");
  if (!V.length) return null;
  const B = d.find((u) => u.declared && u.name === "fast")?.models?.[0]?.name;
  if (!B) return null;
  const r = C.find((u) => u.name === B && u.enabled !== !1 && !nt(u));
  if (!r) return null;
  const m = r.provider_profile_id ? V.find((u) => u.id === r.provider_profile_id) : V.find((u) => !!r.provider_id && u.provider_id === r.provider_id);
  return !m || r.provider_id && r.provider_id !== m.provider_id ? null : {
    class: "fast",
    model: r.name,
    title: r.title || r.name,
    provider_id: r.provider_id || m.provider_id
  };
}
function nt(D) {
  const C = (D.capabilities ?? []).map((d) => d.toLowerCase());
  return C.length > 0 && C.every((d) => d === "embed" || d === "embedding" || d === "embeddings");
}
const st = { class: "ob" }, lt = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, at = {
  key: 1,
  class: "ob-stage"
}, it = { class: "ob-grid" }, rt = ["onClick"], dt = { class: "ob-tile-ico" }, ut = { class: "ob-tile-name" }, ct = {
  key: 0,
  class: "ob-tile-desc"
}, vt = { class: "ob-foot" }, pt = {
  key: 2,
  class: "ob-stage"
}, ft = {
  key: 0,
  class: "ob-connecting"
}, bt = {
  key: 3,
  class: "ob-result fail"
}, mt = ["href"], gt = {
  key: 3,
  class: "ob-stage"
}, _t = { class: "km-editor-head-title" }, kt = {
  key: 4,
  class: "ob-stage"
}, yt = {
  key: 0,
  class: "ob-result fail"
}, ht = ["href"], Ct = { class: "ob-block" }, wt = { class: "ob-block-head" }, Mt = { class: "ob-providers" }, St = { class: "ob-prov-body" }, Et = { class: "ob-prov-name" }, $t = { class: "ob-prov-sub" }, Pt = ["title"], At = {
  key: 1,
  class: "ob-block"
}, It = {
  key: 2,
  class: "ob-autobar"
}, Vt = { class: "ob-block-head" }, Nt = { class: "ob-classes" }, Tt = ["title"], Ft = { class: "ob-class-top" }, Ot = { class: "ob-class-ico" }, xt = { class: "ob-class-name" }, Dt = { class: "ob-foot" }, Bt = ["disabled"], Lt = "kickside-model-provider-openai-compatible", Ut = "wippy.llm.openai_compat:provider", Ht = /* @__PURE__ */ De({
  __name: "Onboard",
  setup(D) {
    const C = tt(), d = Re(), { adapters: V, presets: B, profiles: r, models: m, classes: u, loading: he, saving: L, error: N } = d, se = We(() => V.value, () => r.value), g = S("pick"), $ = S(null), h = S(null), P = S(""), w = S(""), M = S(""), A = S(!1), Ce = p(() => B.value.filter((e) => e.onboarding !== !1)), le = p(() => $.value?.provider_id || Ut), U = S(!1), ae = p(() => ["wippy.llm.claude:provider", "wippy.llm.google.generative_ai:provider"].includes(le.value)), Y = p(() => se.adapterFor(le.value)), J = p(
      () => $.value?.profile_editor_tag || Y.value?.profile_editor_tag || Lt
    ), we = p(() => Je(J.value)), Me = p(() => Qe(J.value));
    function T(e, t) {
      return (e.capabilities ?? []).some((o) => o.toLowerCase() === t);
    }
    function Se(e) {
      const t = (e.capabilities ?? []).map((o) => o.toLowerCase());
      return t.length > 0 && t.every((o) => o === "embed" || o === "embedding" || o === "embeddings");
    }
    function ie(e) {
      return T(e, "embed") || T(e, "embedding") || T(e, "embeddings");
    }
    function Ee(e) {
      return e.source !== "discovered" ? !Se(e) : T(e, "generate") || T(e, "tool_use") && !ie(e);
    }
    const R = p(() => m.value.filter((e) => e.enabled !== !1 && Ee(e))), re = p(() => m.value.filter((e) => e.enabled !== !1 && ie(e))), Q = p(() => m.value.filter((e) => e.source === "discovered")), z = p(() => u.value.filter((e) => e.declared && e.capability !== "embed")), de = p(() => u.value.filter((e) => e.declared && e.capability === "embed"));
    function G(e) {
      return u.value.find((t) => t.name === e)?.models?.[0]?.name ?? "";
    }
    function ue(e) {
      return e.map((t) => ({ label: t.title || t.name, value: t.name }));
    }
    function $e(e) {
      h.value = Q.value.find((t) => t.name === e) ?? null;
    }
    async function Pe(e) {
      await d.saveCard(e) && (await d.loadClasses(), await H(!1), h.value = null);
    }
    const ce = p(() => [
      { key: "generate", title: "Default model per capability", classes: z.value, models: R.value },
      { key: "embed", title: "Embeddings", classes: de.value, models: re.value }
    ].filter((e) => e.classes.length)), X = p(() => ot(r.value, m.value, u.value)), j = p(() => X.value !== null);
    function ve() {
      C("done", {
        status: j.value ? "completed" : "skipped",
        model_configured: j.value,
        ...X.value ? { model: X.value } : {}
      });
    }
    function pe() {
      ve();
    }
    function Z(e, t, o = "") {
      const i = Ye(e, t, o);
      w.value = i.message, M.value = i.errorType === "insufficient_credits" ? i.billingUrl ?? "" : "", N.value = "";
    }
    function fe() {
      $.value = null, P.value = "", w.value = "", M.value = "", g.value = "pick";
    }
    function Ae(e) {
      U.value = !1, $.value = e, w.value = "", M.value = "", g.value = "connect";
    }
    function be() {
      r.value.length ? g.value = "review" : fe();
    }
    async function me(e) {
      if (!A.value) {
        A.value = !0, w.value = "", M.value = "";
        try {
          P.value = "Saving and testing the connection…";
          const t = await d.createProfile({ ...e, enabled: !0 }, ae.value && U.value);
          if (!t) {
            Z(N.value || "Could not save the connection.");
            return;
          }
          const { profile: o, check: i } = t;
          if (i?.success === !1 || o.status === "unhealthy")
            Z(o.message || "Connection test failed.", i?.error_type, o.provider_id);
          else {
            P.value = "Importing models…";
            const c = await d.discover(o.id);
            await d.loadClasses(), c.ok ? (P.value = "Selecting sensible defaults…", await H(!1)) : Z(c.message, c.errorType, o.provider_id);
          }
          g.value = "review";
        } finally {
          A.value = !1, P.value = "";
        }
      }
    }
    function Ie(e, t, o) {
      return {
        name: e.name,
        title: e.title || e.name,
        description: e.description || "",
        provider_id: e.provider_id,
        provider_profile_id: e.provider_profile_id || void 0,
        provider_model: e.provider_model || e.name,
        capabilities: [...e.capabilities ?? []],
        classes: t,
        priority: o,
        pricing: e.pricing ?? {},
        options: e.options ?? {},
        metadata: e.metadata ?? {},
        source: e.source === "registry" ? "overlay" : e.source || "overlay"
      };
    }
    async function ge(e) {
      const t = /* @__PURE__ */ new Map();
      for (const v of e) v.model && t.set(v.cls, v.model);
      if (!t.size) return;
      const o = new Set(t.keys()), i = /* @__PURE__ */ new Map();
      for (const v of m.value) {
        const _ = new Set(v.class ?? []);
        for (const E of o) _.delete(E);
        i.set(v.name, _);
      }
      for (const [v, _] of t) i.get(_)?.add(v);
      const c = new Set(t.values()), f = [];
      for (const v of m.value) {
        const _ = new Set(v.class ?? []), E = i.get(v.name);
        if (_.size === E.size && [...E].every((oe) => _.has(oe))) continue;
        const F = c.has(v.name) ? 1e3 : Number(v.priority ?? 10);
        f.push(Ie(v, [...E], F));
      }
      f.length && (await d.saveCards(f), await d.loadClasses());
    }
    async function Ve(e, t) {
      t && await ge([{ cls: e, model: t }]);
    }
    const Ne = /* @__PURE__ */ new Set([
      "wippy.llm.openai:provider",
      "wippy.llm.claude:provider",
      "wippy.llm.google.generative_ai:provider",
      "wippy.llm.google.vertex:provider",
      "wippy.llm.bedrock:provider"
    ]);
    function ee(e) {
      return Ne.has(e.provider_id || "");
    }
    const Te = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
    function q(e) {
      const t = e.pricing, o = Number(t?.completion ?? t?.output ?? t?.prompt ?? 0);
      if (Number.isFinite(o) && o > 0) return o;
      if (e.max_tokens != null) return e.max_tokens / 1e6;
    }
    function te(e, t) {
      return e == null ? t == null ? 0 : -1 : t == null ? 1 : e - t;
    }
    function Fe() {
      const e = R.value.filter((o) => !Te.test(o.name)), t = e.filter(ee);
      return t.length ? t : e.length ? e : R.value;
    }
    function Oe(e) {
      const t = /* @__PURE__ */ new Map(), o = Fe();
      if (!o.length || !e.length) return t;
      const i = [...o].sort((f, v) => te(q(f), q(v))), c = i.length - 1;
      return e.forEach((f, v) => {
        const _ = o.filter((F) => (F.class ?? []).includes(f.name)).sort((F, oe) => te(q(oe), q(F)));
        if (_.length) {
          t.set(f.name, _[0].name);
          return;
        }
        const E = e.length <= 1 ? c : Math.round(v * c / (e.length - 1));
        t.set(f.name, i[Math.min(E, c)].name);
      }), t;
    }
    function xe() {
      return [...re.value].sort((t, o) => (ee(o) ? 1 : 0) - (ee(t) ? 1 : 0) || te(o.dimensions, t.dimensions))[0]?.name || "";
    }
    async function H(e = !1) {
      const t = [], o = Oe(z.value);
      for (const c of z.value) {
        if (!e && G(c.name)) continue;
        const f = o.get(c.name);
        f && t.push({ cls: c.name, model: f });
      }
      const i = xe();
      for (const c of de.value)
        !e && G(c.name) || i && t.push({ cls: c.name, model: i });
      await ge(t);
    }
    return Be(async () => {
      await Promise.all([d.load(), d.loadClasses()]), g.value = r.value.length ? "review" : "pick", r.value.length && R.value.length && z.value.every((e) => !G(e.name)) && await H(!1);
    }), (e, t) => (n(), a("div", st, [
      s(N) && g.value !== "connect" ? (n(), O(s(ze), {
        key: 0,
        severity: "danger",
        onDismiss: t[0] || (t[0] = (o) => N.value = "")
      }, {
        default: ne(() => [
          K(k(s(N)), 1)
        ]),
        _: 1
      })) : y("", !0),
      s(he) && !s(r).length && !s(m).length ? (n(), O(s(_e), {
        key: 1,
        label: "Loading…"
      })) : (n(), a(I, { key: 2 }, [
        g.value === "pick" && !j.value ? (n(), a("div", lt, [
          b(s(x), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          t[7] || (t[7] = l("span", null, [
            l("strong", null, "KickSide works without an AI model, but it is better with one."),
            K(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : y("", !0),
        g.value === "pick" ? (n(), a("section", at, [
          l("div", it, [
            (n(!0), a(I, null, W(Ce.value, (o) => (n(), a("button", {
              key: o.id,
              type: "button",
              class: "ob-tile",
              onClick: (i) => Ae(o)
            }, [
              l("span", dt, [
                b(s(x), {
                  icon: o.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", ut, k(o.title), 1),
              o.description ? (n(), a("span", ct, k(o.description), 1)) : y("", !0)
            ], 8, rt))), 128))
          ]),
          l("div", vt, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: t[1] || (t[1] = (o) => s(C)("back", void 0))
            }, "‹ Back"),
            t[8] || (t[8] = l("span", { class: "ob-foot-sp" }, null, -1)),
            s(r).length ? (n(), a("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: t[2] || (t[2] = (o) => g.value = "review")
            }, "Skip — already connected")) : (n(), a("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: pe
            }, "Skip for now"))
          ])
        ])) : g.value === "connect" ? (n(), a("section", pt, [
          A.value ? (n(), a("div", ft, [
            b(s(_e), {
              label: P.value || "Connecting…"
            }, null, 8, ["label"]),
            t[9] || (t[9] = l("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (n(), a(I, { key: 1 }, [
            ae.value ? (n(), O(s(Xe), {
              key: 0,
              modelValue: U.value,
              "onUpdate:modelValue": t[3] || (t[3] = (o) => U.value = o),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : y("", !0),
            Me.value ? (n(), O(Ze, {
              key: 1,
              "spec-key": we.value.key,
              preset: $.value || void 0,
              adapter: Y.value || void 0,
              mode: "create",
              saving: A.value,
              onSave: me,
              onCancel: be
            }, null, 8, ["spec-key", "preset", "adapter", "saving"])) : (n(), O(Ge, {
              key: 2,
              tag: J.value,
              mode: "create",
              preset: $.value || void 0,
              adapter: Y.value || void 0,
              saving: A.value,
              onSave: me,
              onCancel: be
            }, null, 8, ["tag", "preset", "adapter", "saving"])),
            w.value ? (n(), a("div", bt, [
              b(s(x), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              l("span", null, k(w.value), 1),
              M.value ? (n(), a("a", {
                key: 0,
                class: "ob-billing-link",
                href: M.value,
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, mt)) : y("", !0)
            ])) : y("", !0)
          ], 64))
        ])) : h.value ? (n(), a("section", gt, [
          l("h3", _t, "Configure " + k(h.value.title || h.value.name), 1),
          b(je, {
            "aria-label": `Configure ${h.value.title || h.value.name}`,
            model: h.value,
            profiles: s(r),
            saving: s(L),
            onSave: Pe,
            onCancel: t[4] || (t[4] = (o) => h.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (n(), a("section", kt, [
          w.value ? (n(), a("div", yt, [
            b(s(x), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            l("span", null, k(w.value), 1),
            M.value ? (n(), a("a", {
              key: 0,
              class: "ob-billing-link",
              href: M.value,
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, ht)) : y("", !0)
          ])) : y("", !0),
          l("div", Ct, [
            l("div", wt, [
              t[11] || (t[11] = l("span", null, "Connected", -1)),
              b(s(ye), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: s(L),
                onClick: fe
              }, {
                default: ne(() => [...t[10] || (t[10] = [
                  K("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])
            ]),
            l("div", Mt, [
              (n(!0), a(I, null, W(s(r), (o) => (n(), a("div", {
                key: o.id,
                class: "ob-prov"
              }, [
                b(s(et), {
                  icon: s(se).providerIcon(o.provider_id, o.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                l("div", St, [
                  l("div", Et, k(o.name), 1),
                  l("div", $t, k(s(qe)(o)), 1)
                ]),
                l("span", {
                  class: Le(["ob-dot", s(Ke)(o.status)]),
                  title: s(He)(o.status)
                }, null, 10, Pt)
              ]))), 128))
            ])
          ]),
          Q.value.length ? (n(), a("div", At, [
            t[12] || (t[12] = l("div", { class: "ob-block-head" }, [
              l("span", null, "Model settings")
            ], -1)),
            b(s(ke), {
              "model-value": "",
              options: ue(Q.value),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": $e
            }, null, 8, ["options"])
          ])) : y("", !0),
          ce.value.length ? (n(), a("div", It, [
            t[14] || (t[14] = l("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            b(s(ye), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: s(L),
              onClick: t[5] || (t[5] = (o) => H(!0))
            }, {
              default: ne(() => [...t[13] || (t[13] = [
                K("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : y("", !0),
          (n(!0), a(I, null, W(ce.value, (o) => (n(), a("div", {
            key: o.key,
            class: "ob-block"
          }, [
            l("div", Vt, [
              l("span", null, k(o.title), 1)
            ]),
            l("div", Nt, [
              (n(!0), a(I, null, W(o.classes, (i) => (n(), a("div", {
                key: i.name,
                class: "ob-class",
                title: i.description || ""
              }, [
                l("div", Ft, [
                  l("span", Ot, [
                    b(s(x), {
                      icon: i.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("span", xt, k(i.title || i.name), 1)
                ]),
                b(s(ke), {
                  "model-value": G(i.name),
                  options: ue(o.models),
                  placeholder: o.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${i.title || i.name}`,
                  "onUpdate:modelValue": (c) => Ve(i.name, c)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, Tt))), 128))
            ])
          ]))), 128)),
          l("div", Dt, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: t[6] || (t[6] = (o) => s(C)("back", void 0))
            }, "‹ Back"),
            t[15] || (t[15] = l("span", { class: "ob-foot-sp" }, null, -1)),
            j.value ? (n(), a("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: s(L),
              onClick: ve
            }, "Continue ›", 8, Bt)) : (n(), a("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: pe
            }, "Skip for now"))
          ])
        ]))
      ], 64))
    ]));
  }
});
export {
  Ht as default
};
//# sourceMappingURL=Onboard-j624ummp.js.map
