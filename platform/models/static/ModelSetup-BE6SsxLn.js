import { ref as B, computed as m, defineComponent as $e, onMounted as Fe, openBlock as n, createElementBlock as r, unref as e, createBlock as J, withCtx as me, createTextVNode as ne, toDisplayString as M, createCommentVNode as S, Fragment as q, createVNode as _, createElementVNode as l, renderList as ae, isRef as Ee, normalizeClass as Pe } from "vue";
import { Icon as Q } from "@iconify/vue";
import { o as Ae } from "./wc-runtime-DYOSFvWw.js";
import { u as De, m as Be, q as Te, j as Ve, k as ke, l as Ie, n as Ne, p as xe, a as Ue, b as Le, _ as _e } from "./useModelsApi-BGBIOnXT.js";
import { e as ze, d as Ge, i as Oe, f as je, c as qe, a as he, _ as Re } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-BjwyEtES.js";
const He = () => Ae();
function ye(o) {
  return ["embed", "embedding", "embeddings"].includes(o.toLowerCase());
}
function Ce(o) {
  return (o.capabilities ?? []).some(ye);
}
function Ke(o) {
  if (o.enabled === !1) return !1;
  const d = o.capabilities ?? [];
  if (o.source !== "discovered")
    return !d.length || !d.every(ye);
  const f = d.map(($) => $.toLowerCase());
  return f.includes("generate") || f.includes("tool_use") && !Ce(o);
}
const We = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
function le(o) {
  const d = o.pricing, f = Number(d?.completion ?? d?.output ?? d?.prompt ?? 0);
  if (Number.isFinite(f) && f > 0) return f;
  if (o.max_tokens != null) return o.max_tokens / 1e6;
}
function ge(o, d) {
  return o == null ? d == null ? 0 : -1 : d == null ? 1 : o - d;
}
function Ye(o, d, f) {
  return {
    name: o.name,
    title: o.title || o.name,
    description: o.description || "",
    provider_id: o.provider_id,
    provider_profile_id: o.provider_profile_id || void 0,
    provider_model: o.provider_model || o.name,
    capabilities: [...o.capabilities ?? []],
    classes: d,
    priority: f,
    pricing: o.pricing ?? {},
    options: o.options ?? {},
    metadata: o.metadata ?? {},
    source: o.source === "registry" ? "overlay" : o.source || "overlay"
  };
}
function Je() {
  const o = De(), { adapters: d, presets: f, profiles: $, models: h, classes: F, loading: ie, saving: T, error: z } = o, G = Be(() => d.value, () => $.value), R = (t) => G.adapterFor(t.provider_id)?.curated_catalog === !0, E = B("pick"), V = B(null), P = B(""), y = B(""), C = B(""), A = B(!1), I = B(!1), re = m(() => f.value.filter((t) => t.onboarding !== !1)), H = m(() => G.adapterFor(V.value?.provider_id)), N = m(() => ze(V.value, H.value)), X = m(() => Ge(N.value)), Z = m(() => Oe(N.value)), x = m(() => H.value?.generation_check === !0), O = m(() => h.value.filter(Ke)), ee = m(() => h.value.filter((t) => t.enabled !== !1 && Ce(t))), ce = m(() => h.value.filter((t) => t.source === "discovered")), U = m(() => F.value.filter((t) => t.declared && t.capability !== "embed")), te = m(() => F.value.filter((t) => t.declared && t.capability === "embed")), de = m(() => [
    { key: "generate", title: "Default model per capability", classes: U.value, models: O.value },
    { key: "embed", title: "Embeddings", classes: te.value, models: ee.value }
  ].filter((t) => t.classes.length)), oe = m(() => o.readiness.value?.fast ?? null), ue = m(() => o.readiness.value?.ready === !0);
  function j(t) {
    return F.value.find((a) => a.name === t)?.models?.[0]?.name ?? "";
  }
  function ve(t, a) {
    const c = j(t);
    return a.some((u) => u.name === c) ? c : "";
  }
  function g(t, a, c = "") {
    const u = Te(t, a, c);
    y.value = u.message, C.value = u.errorType === "insufficient_credits" ? u.billingUrl ?? "" : "", z.value = "";
  }
  function K() {
    V.value = null, P.value = "", y.value = "", C.value = "", E.value = "pick";
  }
  function pe(t) {
    I.value = !1, V.value = t, y.value = "", C.value = "", E.value = "connect";
  }
  function fe() {
    $.value.length ? E.value = "review" : K();
  }
  async function W(t) {
    const a = /* @__PURE__ */ new Map();
    for (const v of t) v.model && a.set(v.cls, v.model);
    if (!a.size) return;
    const c = new Set(a.keys()), u = /* @__PURE__ */ new Map();
    for (const v of h.value) {
      const w = new Set(v.class ?? []);
      for (const L of c) w.delete(L);
      u.set(v.name, w);
    }
    for (const [v, w] of a) u.get(w)?.add(v);
    const p = new Set(a.values()), k = [];
    for (const v of h.value) {
      const w = new Set(v.class ?? []), L = u.get(v.name);
      w.size === L.size && [...L].every((Y) => w.has(Y)) || k.push(Ye(v, [...L], p.has(v.name) ? 1e3 : Number(v.priority ?? 10)));
    }
    k.length && (await o.saveCards(k), await o.loadClasses());
  }
  async function se(t, a) {
    a && await W([{ cls: t, model: a }]);
  }
  function D() {
    const t = O.value.filter((c) => !We.test(c.name)), a = t.filter(R);
    return a.length ? a : t.length ? t : O.value;
  }
  function s(t) {
    const a = /* @__PURE__ */ new Map(), c = D();
    if (!c.length || !t.length) return a;
    const u = [...c].sort((k, v) => ge(le(k), le(v))), p = u.length - 1;
    return t.forEach((k, v) => {
      const w = c.filter((Y) => (Y.class ?? []).includes(k.name)).sort((Y, Se) => ge(le(Se), le(Y)));
      if (w.length) {
        a.set(k.name, w[0].name);
        return;
      }
      const L = t.length <= 1 ? p : Math.round(v * p / (t.length - 1));
      a.set(k.name, u[Math.min(L, p)].name);
    }), a;
  }
  function i() {
    return [...ee.value].sort((a, c) => (R(c) ? 1 : 0) - (R(a) ? 1 : 0) || ge(c.dimensions, a.dimensions))[0]?.name || "";
  }
  async function b(t = !1) {
    const a = [], c = s(U.value);
    for (const p of U.value) {
      if (!t && j(p.name)) continue;
      const k = c.get(p.name);
      k && a.push({ cls: p.name, model: k });
    }
    const u = i();
    for (const p of te.value)
      !t && j(p.name) || u && a.push({ cls: p.name, model: u });
    await W(a);
  }
  async function be(t) {
    if (!A.value) {
      A.value = !0, y.value = "", C.value = "";
      try {
        P.value = "Saving and testing the connection…";
        const a = await o.createProfile({ ...t, enabled: !0 }, x.value && I.value);
        if (!a) {
          g(z.value || "Could not save the connection.");
          return;
        }
        const { profile: c, check: u } = a;
        if (u?.success === !1 || c.status === "unhealthy")
          g(c.message || "Connection test failed.", u?.error_type, c.provider_id);
        else {
          P.value = "Importing models…";
          const p = await o.discover(c.id);
          await o.loadClasses(), p.ok ? (P.value = "Selecting sensible defaults…", await b(!1)) : g(p.message, p.errorType, c.provider_id);
        }
        E.value = "review";
      } finally {
        A.value = !1, P.value = "";
      }
    }
  }
  async function we(t) {
    return await o.saveCard(t) ? (await o.loadClasses(), await b(!1), !0) : !1;
  }
  async function Me() {
    await Promise.all([o.load(), o.loadClasses()]), E.value = $.value.length ? "review" : "pick", $.value.length && O.value.length && U.value.every((t) => !j(t.name)) && await b(!1);
  }
  return {
    adapters: d,
    profiles: $,
    models: h,
    classes: F,
    loading: ie,
    saving: T,
    error: z,
    lookups: G,
    stage: E,
    selectedPreset: V,
    selectedAdapter: H,
    selectedEditorTag: N,
    spec: X,
    useBuiltInEditor: Z,
    connectMessage: P,
    connectFail: y,
    connectBillingUrl: C,
    busy: A,
    generationCheck: I,
    offersGenerationCheck: x,
    onboardingPresets: re,
    discoveredModels: ce,
    sections: de,
    configuredFastModel: oe,
    ready: ue,
    selectedModelFor: ve,
    goPick: K,
    pickPreset: pe,
    cancelConnect: fe,
    setClassModel: se,
    autoSelectDefaults: b,
    connect: be,
    saveDiscoveredModel: we,
    load: Me
  };
}
const Qe = { class: "ob" }, Xe = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, Ze = {
  key: 1,
  class: "ob-stage"
}, et = { class: "ob-grid" }, tt = ["onClick"], ot = { class: "ob-tile-ico" }, st = { class: "ob-tile-name" }, nt = {
  key: 0,
  class: "ob-tile-desc"
}, at = { class: "ob-foot" }, lt = {
  key: 2,
  class: "ob-stage"
}, it = {
  key: 0,
  class: "ob-connecting"
}, rt = {
  key: 3,
  class: "ob-result fail"
}, ct = ["href"], dt = {
  key: 3,
  class: "ob-stage"
}, ut = { class: "km-editor-head-title" }, vt = {
  key: 4,
  class: "ob-stage"
}, pt = {
  key: 0,
  class: "ob-result fail"
}, ft = ["href"], bt = { class: "ob-block" }, mt = { class: "ob-block-head" }, gt = { class: "ob-providers" }, kt = { class: "ob-prov-body" }, _t = { class: "ob-prov-name" }, ht = { class: "ob-prov-sub" }, yt = ["title"], Ct = {
  key: 1,
  class: "ob-block"
}, wt = {
  key: 2,
  class: "ob-autobar"
}, Mt = { class: "ob-block-head" }, St = { class: "ob-classes" }, $t = ["title"], Ft = { class: "ob-class-top" }, Et = { class: "ob-class-ico" }, Pt = { class: "ob-class-name" }, At = { class: "ob-foot" }, Dt = ["disabled"], xt = /* @__PURE__ */ $e({
  __name: "ModelSetup",
  setup(o) {
    const d = He(), {
      profiles: f,
      loading: $,
      saving: h,
      error: F,
      lookups: ie,
      stage: T,
      selectedPreset: z,
      selectedAdapter: G,
      selectedEditorTag: R,
      spec: E,
      useBuiltInEditor: V,
      connectMessage: P,
      connectFail: y,
      connectBillingUrl: C,
      busy: A,
      generationCheck: I,
      offersGenerationCheck: re,
      onboardingPresets: H,
      discoveredModels: N,
      sections: X,
      configuredFastModel: Z,
      ready: x,
      selectedModelFor: O,
      goPick: ee,
      pickPreset: ce,
      cancelConnect: U,
      setClassModel: te,
      autoSelectDefaults: de,
      connect: oe,
      saveDiscoveredModel: ue,
      load: j,
      models: ve
    } = Je(), g = B(null);
    function K(D) {
      return D.map((s) => ({ label: s.title || s.name, value: s.name }));
    }
    function pe(D) {
      g.value = N.value.find((s) => s.name === D) ?? null;
    }
    async function fe(D) {
      await ue(D) && (g.value = null);
    }
    function W() {
      d("done", {
        status: x.value ? "completed" : "skipped",
        model_configured: x.value,
        ...Z.value ? { model: Z.value } : {}
      });
    }
    function se() {
      W();
    }
    return Fe(j), (D, s) => (n(), r("div", Qe, [
      e(F) && e(T) !== "connect" ? (n(), J(e(Ve), {
        key: 0,
        severity: "danger",
        onDismiss: s[0] || (s[0] = (i) => F.value = "")
      }, {
        default: me(() => [
          ne(M(e(F)), 1)
        ]),
        _: 1
      })) : S("", !0),
      e($) && !e(f).length && !e(ve).length ? (n(), J(e(ke), {
        key: 1,
        label: "Loading…"
      })) : (n(), r(q, { key: 2 }, [
        e(T) === "pick" && !e(x) ? (n(), r("div", Xe, [
          _(e(Q), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          s[7] || (s[7] = l("span", null, [
            l("strong", null, "KickSide works without an AI model, but it is better with one."),
            ne(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : S("", !0),
        e(T) === "pick" ? (n(), r("section", Ze, [
          l("div", et, [
            (n(!0), r(q, null, ae(e(H), (i) => (n(), r("button", {
              key: i.id,
              type: "button",
              class: "ob-tile",
              onClick: (b) => e(ce)(i)
            }, [
              l("span", ot, [
                _(e(Q), {
                  icon: i.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", st, M(i.title), 1),
              i.description ? (n(), r("span", nt, M(i.description), 1)) : S("", !0)
            ], 8, tt))), 128))
          ]),
          l("div", at, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: s[1] || (s[1] = (i) => e(d)("back", void 0))
            }, "‹ Back"),
            s[8] || (s[8] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(f).length ? (n(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: s[2] || (s[2] = (i) => T.value = "review")
            }, "Skip — already connected")) : (n(), r("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: se
            }, "Skip for now"))
          ])
        ])) : e(T) === "connect" ? (n(), r("section", lt, [
          e(A) ? (n(), r("div", it, [
            _(e(ke), {
              label: e(P) || "Connecting…"
            }, null, 8, ["label"]),
            s[9] || (s[9] = l("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (n(), r(q, { key: 1 }, [
            e(re) ? (n(), J(e(je), {
              key: 0,
              modelValue: e(I),
              "onUpdate:modelValue": s[3] || (s[3] = (i) => Ee(I) ? I.value = i : null),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : S("", !0),
            e(V) ? (n(), J(qe, {
              key: 1,
              "spec-key": e(E).key,
              preset: e(z) || void 0,
              adapter: e(G) || void 0,
              mode: "create",
              saving: e(A),
              onSave: e(oe),
              onCancel: e(U)
            }, null, 8, ["spec-key", "preset", "adapter", "saving", "onSave", "onCancel"])) : (n(), J(Ie, {
              key: 2,
              tag: e(R),
              mode: "create",
              preset: e(z) || void 0,
              adapter: e(G) || void 0,
              saving: e(A),
              onSave: e(oe),
              onCancel: e(U)
            }, null, 8, ["tag", "preset", "adapter", "saving", "onSave", "onCancel"])),
            e(y) ? (n(), r("div", rt, [
              _(e(Q), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              l("span", null, M(e(y)), 1),
              e(C) ? (n(), r("a", {
                key: 0,
                class: "ob-billing-link",
                href: e(C),
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, ct)) : S("", !0)
            ])) : S("", !0)
          ], 64))
        ])) : g.value ? (n(), r("section", dt, [
          l("h3", ut, "Configure " + M(g.value.title || g.value.name), 1),
          _(Ne, {
            "aria-label": `Configure ${g.value.title || g.value.name}`,
            model: g.value,
            profiles: e(f),
            saving: e(h),
            onSave: fe,
            onCancel: s[4] || (s[4] = (i) => g.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (n(), r("section", vt, [
          e(y) ? (n(), r("div", pt, [
            _(e(Q), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            l("span", null, M(e(y)), 1),
            e(C) ? (n(), r("a", {
              key: 0,
              class: "ob-billing-link",
              href: e(C),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, ft)) : S("", !0)
          ])) : S("", !0),
          l("div", bt, [
            l("div", mt, [
              s[11] || (s[11] = l("span", null, "Connected", -1)),
              _(e(he), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: e(h),
                onClick: e(ee)
              }, {
                default: me(() => [...s[10] || (s[10] = [
                  ne("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            l("div", gt, [
              (n(!0), r(q, null, ae(e(f), (i) => (n(), r("div", {
                key: i.id,
                class: "ob-prov"
              }, [
                _(e(Re), {
                  icon: e(ie).providerIcon(i.provider_id, i.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                l("div", kt, [
                  l("div", _t, M(i.name), 1),
                  l("div", ht, M(e(xe)(i)), 1)
                ]),
                l("span", {
                  class: Pe(["ob-dot", e(Le)(i.status)]),
                  title: e(Ue)(i.status)
                }, null, 10, yt)
              ]))), 128))
            ])
          ]),
          e(N).length ? (n(), r("div", Ct, [
            s[12] || (s[12] = l("div", { class: "ob-block-head" }, [
              l("span", null, "Model settings")
            ], -1)),
            _(e(_e), {
              "model-value": "",
              options: K(e(N)),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": pe
            }, null, 8, ["options"])
          ])) : S("", !0),
          e(X).length ? (n(), r("div", wt, [
            s[14] || (s[14] = l("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            _(e(he), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: e(h),
              onClick: s[5] || (s[5] = (i) => e(de)(!0))
            }, {
              default: me(() => [...s[13] || (s[13] = [
                ne("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : S("", !0),
          (n(!0), r(q, null, ae(e(X), (i) => (n(), r("div", {
            key: i.key,
            class: "ob-block"
          }, [
            l("div", Mt, [
              l("span", null, M(i.title), 1)
            ]),
            l("div", St, [
              (n(!0), r(q, null, ae(i.classes, (b) => (n(), r("div", {
                key: b.name,
                class: "ob-class",
                title: b.description || ""
              }, [
                l("div", Ft, [
                  l("span", Et, [
                    _(e(Q), {
                      icon: b.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("span", Pt, M(b.title || b.name), 1)
                ]),
                _(e(_e), {
                  "model-value": e(O)(b.name, i.models),
                  options: K(i.models),
                  placeholder: i.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${b.title || b.name}`,
                  "onUpdate:modelValue": (be) => e(te)(b.name, be)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, $t))), 128))
            ])
          ]))), 128)),
          l("div", At, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: s[6] || (s[6] = (i) => e(d)("back", void 0))
            }, "‹ Back"),
            s[15] || (s[15] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(x) ? (n(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: e(h),
              onClick: W
            }, "Continue ›", 8, Dt)) : (n(), r("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: se
            }, "Skip for now"))
          ])
        ]))
      ], 64))
    ]));
  }
});
export {
  xt as default
};
//# sourceMappingURL=ModelSetup-BE6SsxLn.js.map
