import { ref as D, computed as k, defineComponent as $e, onMounted as Fe, openBlock as s, createElementBlock as r, unref as e, createBlock as Q, withCtx as be, createTextVNode as ae, toDisplayString as E, createCommentVNode as P, Fragment as j, createVNode as w, createElementVNode as a, renderList as ie, isRef as Ie, normalizeClass as Ae } from "vue";
import { Icon as X } from "@iconify/vue";
import { o as De } from "./wc-runtime-DYOSFvWw.js";
import { u as Te, m as Ne, q as Ve, j as xe, k as ke, l as Be, n as Oe, p as Re, a as Ue, b as Le, _ as ye } from "./useModelsApi-BIAUqCEE.js";
import { d as ze, i as Ge, e as je, c as qe, a as he, _ as He } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-BpFD_XPv.js";
const Ke = () => De();
function Ce(t) {
  return ["embed", "embedding", "embeddings"].includes(t.toLowerCase());
}
function we(t) {
  return (t.capabilities ?? []).some(Ce);
}
function Me(t) {
  if (t.enabled === !1) return !1;
  const d = t.capabilities ?? [];
  if (t.source !== "discovered")
    return !d.length || !d.every(Ce);
  const m = d.map((y) => y.toLowerCase());
  return m.includes("generate") || m.includes("tool_use") && !we(t);
}
function We(t, d, m) {
  const y = t.filter((p) => p.enabled !== !1 && p.status !== "unhealthy");
  if (!y.length) return null;
  const g = m.find((p) => p.declared && p.name === "fast")?.models?.[0]?.name;
  if (!g) return null;
  const u = d.find((p) => p.name === g && Me(p));
  if (!u) return null;
  const T = u.provider_profile_id ? y.find((p) => p.id === u.provider_profile_id) : y.find((p) => !!u.provider_id && p.provider_id === u.provider_id);
  return !T || u.provider_id && u.provider_id !== T.provider_id ? null : {
    class: "fast",
    model: u.name,
    title: u.title || u.name,
    provider_id: u.provider_id || T.provider_id
  };
}
const Ye = "kickside-model-provider-openai-compatible", Je = "wippy.llm.openai_compat:provider", Qe = ["wippy.llm.claude:provider", "wippy.llm.google.generative_ai:provider"], Xe = /* @__PURE__ */ new Set([
  "wippy.llm.openai:provider",
  "wippy.llm.claude:provider",
  "wippy.llm.google.generative_ai:provider",
  "wippy.llm.google.vertex:provider",
  "wippy.llm.bedrock:provider"
]), Ze = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
function ge(t) {
  return Xe.has(t.provider_id || "");
}
function re(t) {
  const d = t.pricing, m = Number(d?.completion ?? d?.output ?? d?.prompt ?? 0);
  if (Number.isFinite(m) && m > 0) return m;
  if (t.max_tokens != null) return t.max_tokens / 1e6;
}
function _e(t, d) {
  return t == null ? d == null ? 0 : -1 : d == null ? 1 : t - d;
}
function et(t, d, m) {
  return {
    name: t.name,
    title: t.title || t.name,
    description: t.description || "",
    provider_id: t.provider_id,
    provider_profile_id: t.provider_profile_id || void 0,
    provider_model: t.provider_model || t.name,
    capabilities: [...t.capabilities ?? []],
    classes: d,
    priority: m,
    pricing: t.pricing ?? {},
    options: t.options ?? {},
    metadata: t.metadata ?? {},
    source: t.source === "registry" ? "overlay" : t.source || "overlay"
  };
}
function tt(t, d) {
  return t?.profile_editor_tag || d || Ye;
}
function ot() {
  const t = Te(), { adapters: d, presets: m, profiles: y, models: g, classes: u, loading: T, saving: p, error: L } = t, q = Ne(() => d.value, () => y.value), F = D("pick"), N = D(null), I = D(""), V = D(""), M = D(""), $ = D(!1), x = D(!1), H = k(() => m.value.filter((o) => o.onboarding !== !1)), Z = k(() => N.value?.provider_id || Je), ee = k(() => q.adapterFor(Z.value)), B = k(() => tt(N.value, ee.value?.profile_editor_tag)), te = k(() => ze(B.value)), oe = k(() => Ge(B.value)), O = k(() => Qe.includes(Z.value)), z = k(() => g.value.filter(Me)), ne = k(() => g.value.filter((o) => o.enabled !== !1 && we(o))), de = k(() => g.value.filter((o) => o.source === "discovered")), R = k(() => u.value.filter((o) => o.declared && o.capability !== "embed")), se = k(() => u.value.filter((o) => o.declared && o.capability === "embed")), ce = k(() => [
    { key: "generate", title: "Default model per capability", classes: R.value, models: z.value },
    { key: "embed", title: "Embeddings", classes: se.value, models: ne.value }
  ].filter((o) => o.classes.length)), K = k(() => We(y.value, g.value, u.value)), ue = k(() => K.value !== null);
  function G(o) {
    return u.value.find((l) => l.name === o)?.models?.[0]?.name ?? "";
  }
  function pe(o, l) {
    const c = G(o);
    return l.some((v) => v.name === c) ? c : "";
  }
  function h(o, l, c = "") {
    const v = Ve(o, l, c);
    V.value = v.message, M.value = v.errorType === "insufficient_credits" ? v.billingUrl ?? "" : "", L.value = "";
  }
  function W() {
    N.value = null, I.value = "", V.value = "", M.value = "", F.value = "pick";
  }
  function ve(o) {
    x.value = !1, N.value = o, V.value = "", M.value = "", F.value = "connect";
  }
  function fe() {
    y.value.length ? F.value = "review" : W();
  }
  async function Y(o) {
    const l = /* @__PURE__ */ new Map();
    for (const f of o) f.model && l.set(f.cls, f.model);
    if (!l.size) return;
    const c = new Set(l.keys()), v = /* @__PURE__ */ new Map();
    for (const f of g.value) {
      const S = new Set(f.class ?? []);
      for (const U of c) S.delete(U);
      v.set(f.name, S);
    }
    for (const [f, S] of l) v.get(S)?.add(f);
    const b = new Set(l.values()), C = [];
    for (const f of g.value) {
      const S = new Set(f.class ?? []), U = v.get(f.name);
      S.size === U.size && [...U].every((J) => S.has(J)) || C.push(et(f, [...U], b.has(f.name) ? 1e3 : Number(f.priority ?? 10)));
    }
    C.length && (await t.saveCards(C), await t.loadClasses());
  }
  async function le(o, l) {
    l && await Y([{ cls: o, model: l }]);
  }
  function A() {
    const o = z.value.filter((c) => !Ze.test(c.name)), l = o.filter(ge);
    return l.length ? l : o.length ? o : z.value;
  }
  function n(o) {
    const l = /* @__PURE__ */ new Map(), c = A();
    if (!c.length || !o.length) return l;
    const v = [...c].sort((C, f) => _e(re(C), re(f))), b = v.length - 1;
    return o.forEach((C, f) => {
      const S = c.filter((J) => (J.class ?? []).includes(C.name)).sort((J, Pe) => _e(re(Pe), re(J)));
      if (S.length) {
        l.set(C.name, S[0].name);
        return;
      }
      const U = o.length <= 1 ? b : Math.round(f * b / (o.length - 1));
      l.set(C.name, v[Math.min(U, b)].name);
    }), l;
  }
  function i() {
    return [...ne.value].sort((l, c) => (ge(c) ? 1 : 0) - (ge(l) ? 1 : 0) || _e(c.dimensions, l.dimensions))[0]?.name || "";
  }
  async function _(o = !1) {
    const l = [], c = n(R.value);
    for (const b of R.value) {
      if (!o && G(b.name)) continue;
      const C = c.get(b.name);
      C && l.push({ cls: b.name, model: C });
    }
    const v = i();
    for (const b of se.value)
      !o && G(b.name) || v && l.push({ cls: b.name, model: v });
    await Y(l);
  }
  async function me(o) {
    if (!$.value) {
      $.value = !0, V.value = "", M.value = "";
      try {
        I.value = "Saving and testing the connection…";
        const l = await t.createProfile({ ...o, enabled: !0 }, O.value && x.value);
        if (!l) {
          h(L.value || "Could not save the connection.");
          return;
        }
        const { profile: c, check: v } = l;
        if (v?.success === !1 || c.status === "unhealthy")
          h(c.message || "Connection test failed.", v?.error_type, c.provider_id);
        else {
          I.value = "Importing models…";
          const b = await t.discover(c.id);
          await t.loadClasses(), b.ok ? (I.value = "Selecting sensible defaults…", await _(!1)) : h(b.message, b.errorType, c.provider_id);
        }
        F.value = "review";
      } finally {
        $.value = !1, I.value = "";
      }
    }
  }
  async function Se(o) {
    return await t.saveCard(o) ? (await t.loadClasses(), await _(!1), !0) : !1;
  }
  async function Ee() {
    await Promise.all([t.load(), t.loadClasses()]), F.value = y.value.length ? "review" : "pick", y.value.length && z.value.length && R.value.every((o) => !G(o.name)) && await _(!1);
  }
  return {
    adapters: d,
    profiles: y,
    models: g,
    classes: u,
    loading: T,
    saving: p,
    error: L,
    lookups: q,
    stage: F,
    selectedPreset: N,
    selectedAdapter: ee,
    selectedEditorTag: B,
    spec: te,
    useBuiltInEditor: oe,
    connectMessage: I,
    connectFail: V,
    connectBillingUrl: M,
    busy: $,
    generationCheck: x,
    offersGenerationCheck: O,
    onboardingPresets: H,
    discoveredModels: de,
    sections: ce,
    configuredFastModel: K,
    ready: ue,
    selectedModelFor: pe,
    goPick: W,
    pickPreset: ve,
    cancelConnect: fe,
    setClassModel: le,
    autoSelectDefaults: _,
    connect: me,
    saveDiscoveredModel: Se,
    load: Ee
  };
}
const nt = { class: "ob" }, st = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, lt = {
  key: 1,
  class: "ob-stage"
}, at = { class: "ob-grid" }, it = ["onClick"], rt = { class: "ob-tile-ico" }, dt = { class: "ob-tile-name" }, ct = {
  key: 0,
  class: "ob-tile-desc"
}, ut = { class: "ob-foot" }, pt = {
  key: 2,
  class: "ob-stage"
}, vt = {
  key: 0,
  class: "ob-connecting"
}, ft = {
  key: 3,
  class: "ob-result fail"
}, mt = ["href"], bt = {
  key: 3,
  class: "ob-stage"
}, gt = { class: "km-editor-head-title" }, _t = {
  key: 4,
  class: "ob-stage"
}, kt = {
  key: 0,
  class: "ob-result fail"
}, yt = ["href"], ht = { class: "ob-block" }, Ct = { class: "ob-block-head" }, wt = { class: "ob-providers" }, Mt = { class: "ob-prov-body" }, St = { class: "ob-prov-name" }, Et = { class: "ob-prov-sub" }, Pt = ["title"], $t = {
  key: 1,
  class: "ob-block"
}, Ft = {
  key: 2,
  class: "ob-autobar"
}, It = { class: "ob-block-head" }, At = { class: "ob-classes" }, Dt = ["title"], Tt = { class: "ob-class-top" }, Nt = { class: "ob-class-ico" }, Vt = { class: "ob-class-name" }, xt = { class: "ob-foot" }, Bt = ["disabled"], Gt = /* @__PURE__ */ $e({
  __name: "ModelSetup",
  setup(t) {
    const d = Ke(), {
      profiles: m,
      loading: y,
      saving: g,
      error: u,
      lookups: T,
      stage: p,
      selectedPreset: L,
      selectedAdapter: q,
      selectedEditorTag: F,
      spec: N,
      useBuiltInEditor: I,
      connectMessage: V,
      connectFail: M,
      connectBillingUrl: $,
      busy: x,
      generationCheck: H,
      offersGenerationCheck: Z,
      onboardingPresets: ee,
      discoveredModels: B,
      sections: te,
      configuredFastModel: oe,
      ready: O,
      selectedModelFor: z,
      goPick: ne,
      pickPreset: de,
      cancelConnect: R,
      setClassModel: se,
      autoSelectDefaults: ce,
      connect: K,
      saveDiscoveredModel: ue,
      load: G,
      models: pe
    } = ot(), h = D(null);
    function W(A) {
      return A.map((n) => ({ label: n.title || n.name, value: n.name }));
    }
    function ve(A) {
      h.value = B.value.find((n) => n.name === A) ?? null;
    }
    async function fe(A) {
      await ue(A) && (h.value = null);
    }
    function Y() {
      d("done", {
        status: O.value ? "completed" : "skipped",
        model_configured: O.value,
        ...oe.value ? { model: oe.value } : {}
      });
    }
    function le() {
      Y();
    }
    return Fe(G), (A, n) => (s(), r("div", nt, [
      e(u) && e(p) !== "connect" ? (s(), Q(e(xe), {
        key: 0,
        severity: "danger",
        onDismiss: n[0] || (n[0] = (i) => u.value = "")
      }, {
        default: be(() => [
          ae(E(e(u)), 1)
        ]),
        _: 1
      })) : P("", !0),
      e(y) && !e(m).length && !e(pe).length ? (s(), Q(e(ke), {
        key: 1,
        label: "Loading…"
      })) : (s(), r(j, { key: 2 }, [
        e(p) === "pick" && !e(O) ? (s(), r("div", st, [
          w(e(X), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          n[7] || (n[7] = a("span", null, [
            a("strong", null, "KickSide works without an AI model, but it is better with one."),
            ae(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : P("", !0),
        e(p) === "pick" ? (s(), r("section", lt, [
          a("div", at, [
            (s(!0), r(j, null, ie(e(ee), (i) => (s(), r("button", {
              key: i.id,
              type: "button",
              class: "ob-tile",
              onClick: (_) => e(de)(i)
            }, [
              a("span", rt, [
                w(e(X), {
                  icon: i.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("span", dt, E(i.title), 1),
              i.description ? (s(), r("span", ct, E(i.description), 1)) : P("", !0)
            ], 8, it))), 128))
          ]),
          a("div", ut, [
            a("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: n[1] || (n[1] = (i) => e(d)("back", void 0))
            }, "‹ Back"),
            n[8] || (n[8] = a("span", { class: "ob-foot-sp" }, null, -1)),
            e(m).length ? (s(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: n[2] || (n[2] = (i) => p.value = "review")
            }, "Skip — already connected")) : (s(), r("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: le
            }, "Skip for now"))
          ])
        ])) : e(p) === "connect" ? (s(), r("section", pt, [
          e(x) ? (s(), r("div", vt, [
            w(e(ke), {
              label: e(V) || "Connecting…"
            }, null, 8, ["label"]),
            n[9] || (n[9] = a("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (s(), r(j, { key: 1 }, [
            e(Z) ? (s(), Q(e(je), {
              key: 0,
              modelValue: e(H),
              "onUpdate:modelValue": n[3] || (n[3] = (i) => Ie(H) ? H.value = i : null),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : P("", !0),
            e(I) ? (s(), Q(qe, {
              key: 1,
              "spec-key": e(N).key,
              preset: e(L) || void 0,
              adapter: e(q) || void 0,
              mode: "create",
              saving: e(x),
              onSave: e(K),
              onCancel: e(R)
            }, null, 8, ["spec-key", "preset", "adapter", "saving", "onSave", "onCancel"])) : (s(), Q(Be, {
              key: 2,
              tag: e(F),
              mode: "create",
              preset: e(L) || void 0,
              adapter: e(q) || void 0,
              saving: e(x),
              onSave: e(K),
              onCancel: e(R)
            }, null, 8, ["tag", "preset", "adapter", "saving", "onSave", "onCancel"])),
            e(M) ? (s(), r("div", ft, [
              w(e(X), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              a("span", null, E(e(M)), 1),
              e($) ? (s(), r("a", {
                key: 0,
                class: "ob-billing-link",
                href: e($),
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, mt)) : P("", !0)
            ])) : P("", !0)
          ], 64))
        ])) : h.value ? (s(), r("section", bt, [
          a("h3", gt, "Configure " + E(h.value.title || h.value.name), 1),
          w(Oe, {
            "aria-label": `Configure ${h.value.title || h.value.name}`,
            model: h.value,
            profiles: e(m),
            saving: e(g),
            onSave: fe,
            onCancel: n[4] || (n[4] = (i) => h.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (s(), r("section", _t, [
          e(M) ? (s(), r("div", kt, [
            w(e(X), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            a("span", null, E(e(M)), 1),
            e($) ? (s(), r("a", {
              key: 0,
              class: "ob-billing-link",
              href: e($),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, yt)) : P("", !0)
          ])) : P("", !0),
          a("div", ht, [
            a("div", Ct, [
              n[11] || (n[11] = a("span", null, "Connected", -1)),
              w(e(he), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: e(g),
                onClick: e(ne)
              }, {
                default: be(() => [...n[10] || (n[10] = [
                  ae("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            a("div", wt, [
              (s(!0), r(j, null, ie(e(m), (i) => (s(), r("div", {
                key: i.id,
                class: "ob-prov"
              }, [
                w(e(He), {
                  icon: e(T).providerIcon(i.provider_id, i.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                a("div", Mt, [
                  a("div", St, E(i.name), 1),
                  a("div", Et, E(e(Re)(i)), 1)
                ]),
                a("span", {
                  class: Ae(["ob-dot", e(Le)(i.status)]),
                  title: e(Ue)(i.status)
                }, null, 10, Pt)
              ]))), 128))
            ])
          ]),
          e(B).length ? (s(), r("div", $t, [
            n[12] || (n[12] = a("div", { class: "ob-block-head" }, [
              a("span", null, "Model settings")
            ], -1)),
            w(e(ye), {
              "model-value": "",
              options: W(e(B)),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": ve
            }, null, 8, ["options"])
          ])) : P("", !0),
          e(te).length ? (s(), r("div", Ft, [
            n[14] || (n[14] = a("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            w(e(he), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: e(g),
              onClick: n[5] || (n[5] = (i) => e(ce)(!0))
            }, {
              default: be(() => [...n[13] || (n[13] = [
                ae("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : P("", !0),
          (s(!0), r(j, null, ie(e(te), (i) => (s(), r("div", {
            key: i.key,
            class: "ob-block"
          }, [
            a("div", It, [
              a("span", null, E(i.title), 1)
            ]),
            a("div", At, [
              (s(!0), r(j, null, ie(i.classes, (_) => (s(), r("div", {
                key: _.name,
                class: "ob-class",
                title: _.description || ""
              }, [
                a("div", Tt, [
                  a("span", Nt, [
                    w(e(X), {
                      icon: _.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  a("span", Vt, E(_.title || _.name), 1)
                ]),
                w(e(ye), {
                  "model-value": e(z)(_.name, i.models),
                  options: W(i.models),
                  placeholder: i.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${_.title || _.name}`,
                  "onUpdate:modelValue": (me) => e(se)(_.name, me)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, Dt))), 128))
            ])
          ]))), 128)),
          a("div", xt, [
            a("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: n[6] || (n[6] = (i) => e(d)("back", void 0))
            }, "‹ Back"),
            n[15] || (n[15] = a("span", { class: "ob-foot-sp" }, null, -1)),
            e(O) ? (s(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: e(g),
              onClick: Y
            }, "Continue ›", 8, Bt)) : (s(), r("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: le
            }, "Skip for now"))
          ])
        ]))
      ], 64))
    ]));
  }
});
export {
  Gt as default
};
//# sourceMappingURL=ModelSetup-BP-RYLqj.js.map
