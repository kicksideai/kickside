import { ref as B, computed as b, defineComponent as Me, onMounted as Se, openBlock as n, createElementBlock as r, unref as e, createBlock as Q, withCtx as me, createTextVNode as ne, toDisplayString as M, createCommentVNode as S, Fragment as q, createVNode as h, createElementVNode as l, renderList as ae, isRef as $e, normalizeClass as Fe } from "vue";
import { Icon as X } from "@iconify/vue";
import { o as Ee } from "./wc-runtime-DYOSFvWw.js";
import { u as Pe, m as Ae, q as De, j as Be, k as ke, l as Te, n as Ve, p as xe, a as Ie, b as Ne, _ as _e } from "./useModelsApi-JmalRVSN.js";
import { e as Ue, d as ze, i as Le, f as Ge, c as Oe, a as he, _ as je } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-BjwyEtES.js";
import { a as qe, h as Re, u as He } from "./modelReadiness-kPctytCI.js";
const Ke = () => Ee(), We = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
function le(s) {
  const v = s.pricing, g = Number(v?.completion ?? v?.output ?? v?.prompt ?? 0);
  if (Number.isFinite(g) && g > 0) return g;
  if (s.max_tokens != null) return s.max_tokens / 1e6;
}
function ge(s, v) {
  return s == null ? v == null ? 0 : -1 : v == null ? 1 : s - v;
}
function Ye(s, v, g) {
  return {
    name: s.name,
    title: s.title || s.name,
    description: s.description || "",
    provider_id: s.provider_id,
    provider_profile_id: s.provider_profile_id || void 0,
    provider_model: s.provider_model || s.name,
    capabilities: [...s.capabilities ?? []],
    classes: v,
    priority: g,
    pricing: s.pricing ?? {},
    options: s.options ?? {},
    metadata: s.metadata ?? {},
    source: s.source === "registry" ? "overlay" : s.source || "overlay"
  };
}
function Je() {
  const s = Pe(), { adapters: v, presets: g, profiles: F, models: k, classes: $, loading: ie, saving: T, error: L } = s, G = Ae(() => v.value, () => F.value), R = (t) => G.adapterFor(t.provider_id)?.curated_catalog === !0, E = B("pick"), V = B(null), P = B(""), y = B(""), C = B(""), A = B(!1), x = B(!1), re = b(() => g.value.filter((t) => t.onboarding !== !1)), H = b(() => G.adapterFor(V.value?.provider_id)), I = b(() => Ue(V.value, H.value)), Z = b(() => ze(I.value)), ee = b(() => Le(I.value)), N = b(() => H.value?.generation_check === !0), O = b(() => k.value.filter(qe)), te = b(() => k.value.filter((t) => t.enabled !== !1 && Re(t))), ce = b(() => k.value.filter((t) => t.source === "discovered")), U = b(() => $.value.filter((t) => t.declared && t.capability !== "embed")), oe = b(() => $.value.filter((t) => t.declared && t.capability === "embed")), de = b(() => [
    { key: "generate", title: "Default model per capability", classes: U.value, models: O.value },
    { key: "embed", title: "Embeddings", classes: oe.value, models: te.value }
  ].filter((t) => t.classes.length)), K = b(() => He(F.value, k.value, $.value)), ue = b(() => K.value !== null);
  function j(t) {
    return $.value.find((a) => a.name === t)?.models?.[0]?.name ?? "";
  }
  function ve(t, a) {
    const c = j(t);
    return a.some((d) => d.name === c) ? c : "";
  }
  function m(t, a, c = "") {
    const d = De(t, a, c);
    y.value = d.message, C.value = d.errorType === "insufficient_credits" ? d.billingUrl ?? "" : "", L.value = "";
  }
  function W() {
    V.value = null, P.value = "", y.value = "", C.value = "", E.value = "pick";
  }
  function pe(t) {
    x.value = !1, V.value = t, y.value = "", C.value = "", E.value = "connect";
  }
  function fe() {
    F.value.length ? E.value = "review" : W();
  }
  async function Y(t) {
    const a = /* @__PURE__ */ new Map();
    for (const u of t) u.model && a.set(u.cls, u.model);
    if (!a.size) return;
    const c = new Set(a.keys()), d = /* @__PURE__ */ new Map();
    for (const u of k.value) {
      const w = new Set(u.class ?? []);
      for (const z of c) w.delete(z);
      d.set(u.name, w);
    }
    for (const [u, w] of a) d.get(w)?.add(u);
    const p = new Set(a.values()), _ = [];
    for (const u of k.value) {
      const w = new Set(u.class ?? []), z = d.get(u.name);
      w.size === z.size && [...z].every((J) => w.has(J)) || _.push(Ye(u, [...z], p.has(u.name) ? 1e3 : Number(u.priority ?? 10)));
    }
    _.length && (await s.saveCards(_), await s.loadClasses());
  }
  async function se(t, a) {
    a && await Y([{ cls: t, model: a }]);
  }
  function D() {
    const t = O.value.filter((c) => !We.test(c.name)), a = t.filter(R);
    return a.length ? a : t.length ? t : O.value;
  }
  function o(t) {
    const a = /* @__PURE__ */ new Map(), c = D();
    if (!c.length || !t.length) return a;
    const d = [...c].sort((_, u) => ge(le(_), le(u))), p = d.length - 1;
    return t.forEach((_, u) => {
      const w = c.filter((J) => (J.class ?? []).includes(_.name)).sort((J, we) => ge(le(we), le(J)));
      if (w.length) {
        a.set(_.name, w[0].name);
        return;
      }
      const z = t.length <= 1 ? p : Math.round(u * p / (t.length - 1));
      a.set(_.name, d[Math.min(z, p)].name);
    }), a;
  }
  function i() {
    return [...te.value].sort((a, c) => (R(c) ? 1 : 0) - (R(a) ? 1 : 0) || ge(c.dimensions, a.dimensions))[0]?.name || "";
  }
  async function f(t = !1) {
    const a = [], c = o(U.value);
    for (const p of U.value) {
      if (!t && j(p.name)) continue;
      const _ = c.get(p.name);
      _ && a.push({ cls: p.name, model: _ });
    }
    const d = i();
    for (const p of oe.value)
      !t && j(p.name) || d && a.push({ cls: p.name, model: d });
    await Y(a);
  }
  async function be(t) {
    if (!A.value) {
      A.value = !0, y.value = "", C.value = "";
      try {
        P.value = "Saving and testing the connection…";
        const a = await s.createProfile({ ...t, enabled: !0 }, N.value && x.value);
        if (!a) {
          m(L.value || "Could not save the connection.");
          return;
        }
        const { profile: c, check: d } = a;
        if (d?.success === !1 || c.status === "unhealthy")
          m(c.message || "Connection test failed.", d?.error_type, c.provider_id);
        else {
          P.value = "Importing models…";
          const p = await s.discover(c.id);
          await s.loadClasses(), p.ok ? (P.value = "Selecting sensible defaults…", await f(!1)) : m(p.message, p.errorType, c.provider_id);
        }
        E.value = "review";
      } finally {
        A.value = !1, P.value = "";
      }
    }
  }
  async function ye(t) {
    return await s.saveCard(t) ? (await s.loadClasses(), await f(!1), !0) : !1;
  }
  async function Ce() {
    await Promise.all([s.load(), s.loadClasses()]), E.value = F.value.length ? "review" : "pick", F.value.length && O.value.length && U.value.every((t) => !j(t.name)) && await f(!1);
  }
  return {
    adapters: v,
    profiles: F,
    models: k,
    classes: $,
    loading: ie,
    saving: T,
    error: L,
    lookups: G,
    stage: E,
    selectedPreset: V,
    selectedAdapter: H,
    selectedEditorTag: I,
    spec: Z,
    useBuiltInEditor: ee,
    connectMessage: P,
    connectFail: y,
    connectBillingUrl: C,
    busy: A,
    generationCheck: x,
    offersGenerationCheck: N,
    onboardingPresets: re,
    discoveredModels: ce,
    sections: de,
    configuredFastModel: K,
    ready: ue,
    selectedModelFor: ve,
    goPick: W,
    pickPreset: pe,
    cancelConnect: fe,
    setClassModel: se,
    autoSelectDefaults: f,
    connect: be,
    saveDiscoveredModel: ye,
    load: Ce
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
}, Mt = { class: "ob-block-head" }, St = { class: "ob-classes" }, $t = ["title"], Ft = { class: "ob-class-top" }, Et = { class: "ob-class-ico" }, Pt = { class: "ob-class-name" }, At = { class: "ob-foot" }, Dt = ["disabled"], Ut = /* @__PURE__ */ Me({
  __name: "ModelSetup",
  setup(s) {
    const v = Ke(), {
      profiles: g,
      loading: F,
      saving: k,
      error: $,
      lookups: ie,
      stage: T,
      selectedPreset: L,
      selectedAdapter: G,
      selectedEditorTag: R,
      spec: E,
      useBuiltInEditor: V,
      connectMessage: P,
      connectFail: y,
      connectBillingUrl: C,
      busy: A,
      generationCheck: x,
      offersGenerationCheck: re,
      onboardingPresets: H,
      discoveredModels: I,
      sections: Z,
      configuredFastModel: ee,
      ready: N,
      selectedModelFor: O,
      goPick: te,
      pickPreset: ce,
      cancelConnect: U,
      setClassModel: oe,
      autoSelectDefaults: de,
      connect: K,
      saveDiscoveredModel: ue,
      load: j,
      models: ve
    } = Je(), m = B(null);
    function W(D) {
      return D.map((o) => ({ label: o.title || o.name, value: o.name }));
    }
    function pe(D) {
      m.value = I.value.find((o) => o.name === D) ?? null;
    }
    async function fe(D) {
      await ue(D) && (m.value = null);
    }
    function Y() {
      v("done", {
        status: N.value ? "completed" : "skipped",
        model_configured: N.value,
        ...ee.value ? { model: ee.value } : {}
      });
    }
    function se() {
      Y();
    }
    return Se(j), (D, o) => (n(), r("div", Qe, [
      e($) && e(T) !== "connect" ? (n(), Q(e(Be), {
        key: 0,
        severity: "danger",
        onDismiss: o[0] || (o[0] = (i) => $.value = "")
      }, {
        default: me(() => [
          ne(M(e($)), 1)
        ]),
        _: 1
      })) : S("", !0),
      e(F) && !e(g).length && !e(ve).length ? (n(), Q(e(ke), {
        key: 1,
        label: "Loading…"
      })) : (n(), r(q, { key: 2 }, [
        e(T) === "pick" && !e(N) ? (n(), r("div", Xe, [
          h(e(X), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          o[7] || (o[7] = l("span", null, [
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
              onClick: (f) => e(ce)(i)
            }, [
              l("span", ot, [
                h(e(X), {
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
              onClick: o[1] || (o[1] = (i) => e(v)("back", void 0))
            }, "‹ Back"),
            o[8] || (o[8] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(g).length ? (n(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[2] || (o[2] = (i) => T.value = "review")
            }, "Skip — already connected")) : (n(), r("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: se
            }, "Skip for now"))
          ])
        ])) : e(T) === "connect" ? (n(), r("section", lt, [
          e(A) ? (n(), r("div", it, [
            h(e(ke), {
              label: e(P) || "Connecting…"
            }, null, 8, ["label"]),
            o[9] || (o[9] = l("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (n(), r(q, { key: 1 }, [
            e(re) ? (n(), Q(e(Ge), {
              key: 0,
              modelValue: e(x),
              "onUpdate:modelValue": o[3] || (o[3] = (i) => $e(x) ? x.value = i : null),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : S("", !0),
            e(V) ? (n(), Q(Oe, {
              key: 1,
              "spec-key": e(E).key,
              preset: e(L) || void 0,
              adapter: e(G) || void 0,
              mode: "create",
              saving: e(A),
              onSave: e(K),
              onCancel: e(U)
            }, null, 8, ["spec-key", "preset", "adapter", "saving", "onSave", "onCancel"])) : (n(), Q(Te, {
              key: 2,
              tag: e(R),
              mode: "create",
              preset: e(L) || void 0,
              adapter: e(G) || void 0,
              saving: e(A),
              onSave: e(K),
              onCancel: e(U)
            }, null, 8, ["tag", "preset", "adapter", "saving", "onSave", "onCancel"])),
            e(y) ? (n(), r("div", rt, [
              h(e(X), {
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
        ])) : m.value ? (n(), r("section", dt, [
          l("h3", ut, "Configure " + M(m.value.title || m.value.name), 1),
          h(Ve, {
            "aria-label": `Configure ${m.value.title || m.value.name}`,
            model: m.value,
            profiles: e(g),
            saving: e(k),
            onSave: fe,
            onCancel: o[4] || (o[4] = (i) => m.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (n(), r("section", vt, [
          e(y) ? (n(), r("div", pt, [
            h(e(X), {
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
              o[11] || (o[11] = l("span", null, "Connected", -1)),
              h(e(he), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: e(k),
                onClick: e(te)
              }, {
                default: me(() => [...o[10] || (o[10] = [
                  ne("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            l("div", gt, [
              (n(!0), r(q, null, ae(e(g), (i) => (n(), r("div", {
                key: i.id,
                class: "ob-prov"
              }, [
                h(e(je), {
                  icon: e(ie).providerIcon(i.provider_id, i.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                l("div", kt, [
                  l("div", _t, M(i.name), 1),
                  l("div", ht, M(e(xe)(i)), 1)
                ]),
                l("span", {
                  class: Fe(["ob-dot", e(Ne)(i.status)]),
                  title: e(Ie)(i.status)
                }, null, 10, yt)
              ]))), 128))
            ])
          ]),
          e(I).length ? (n(), r("div", Ct, [
            o[12] || (o[12] = l("div", { class: "ob-block-head" }, [
              l("span", null, "Model settings")
            ], -1)),
            h(e(_e), {
              "model-value": "",
              options: W(e(I)),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": pe
            }, null, 8, ["options"])
          ])) : S("", !0),
          e(Z).length ? (n(), r("div", wt, [
            o[14] || (o[14] = l("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            h(e(he), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: e(k),
              onClick: o[5] || (o[5] = (i) => e(de)(!0))
            }, {
              default: me(() => [...o[13] || (o[13] = [
                ne("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : S("", !0),
          (n(!0), r(q, null, ae(e(Z), (i) => (n(), r("div", {
            key: i.key,
            class: "ob-block"
          }, [
            l("div", Mt, [
              l("span", null, M(i.title), 1)
            ]),
            l("div", St, [
              (n(!0), r(q, null, ae(i.classes, (f) => (n(), r("div", {
                key: f.name,
                class: "ob-class",
                title: f.description || ""
              }, [
                l("div", Ft, [
                  l("span", Et, [
                    h(e(X), {
                      icon: f.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("span", Pt, M(f.title || f.name), 1)
                ]),
                h(e(_e), {
                  "model-value": e(O)(f.name, i.models),
                  options: W(i.models),
                  placeholder: i.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${f.title || f.name}`,
                  "onUpdate:modelValue": (be) => e(oe)(f.name, be)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, $t))), 128))
            ])
          ]))), 128)),
          l("div", At, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[6] || (o[6] = (i) => e(v)("back", void 0))
            }, "‹ Back"),
            o[15] || (o[15] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(N) ? (n(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: e(k),
              onClick: Y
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
  Ut as default
};
//# sourceMappingURL=ModelSetup-75vxabWO.js.map
