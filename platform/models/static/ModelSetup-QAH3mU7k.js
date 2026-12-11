import { ref as N, computed as h, defineComponent as Fe, onMounted as Ee, openBlock as s, createElementBlock as r, unref as e, createBlock as X, withCtx as me, createTextVNode as ae, toDisplayString as F, createCommentVNode as E, Fragment as R, createVNode as w, createElementVNode as l, renderList as le, isRef as Pe, normalizeClass as Ae } from "vue";
import { Icon as Z } from "@iconify/vue";
import { o as De } from "./wc-runtime-DYOSFvWw.js";
import { u as Be, m as Ne, q as Te, j as Ve, k as _e, l as xe, n as Ie, p as Ue, a as Le, b as ze, _ as ke } from "./useModelsApi-JmalRVSN.js";
import { e as Ge, d as Oe, i as je, f as qe, c as Re, a as he, _ as He } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-BjwyEtES.js";
const Ke = () => De();
function ye(n) {
  return ["embed", "embedding", "embeddings"].includes(n.toLowerCase());
}
function Ce(n) {
  return (n.capabilities ?? []).some(ye);
}
function we(n) {
  if (n.enabled === !1) return !1;
  const c = n.capabilities ?? [];
  if (n.source !== "discovered")
    return !c.length || !c.every(ye);
  const b = c.map((k) => k.toLowerCase());
  return b.includes("generate") || b.includes("tool_use") && !Ce(n);
}
function We(n, c, b) {
  const k = n.filter((v) => v.enabled !== !1 && v.status !== "unhealthy");
  if (!k.length) return null;
  const g = b.find((v) => v.declared && v.name === "fast")?.models?.[0]?.name;
  if (!g) return null;
  const u = c.find((v) => v.name === g && we(v));
  if (!u) return null;
  const T = u.provider_profile_id ? k.find((v) => v.id === u.provider_profile_id) : k.find((v) => !!u.provider_id && v.provider_id === u.provider_id);
  return !T || u.provider_id && u.provider_id !== T.provider_id ? null : {
    class: "fast",
    model: u.name,
    title: u.title || u.name,
    provider_id: u.provider_id || T.provider_id
  };
}
const Ye = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
function ie(n) {
  const c = n.pricing, b = Number(c?.completion ?? c?.output ?? c?.prompt ?? 0);
  if (Number.isFinite(b) && b > 0) return b;
  if (n.max_tokens != null) return n.max_tokens / 1e6;
}
function ge(n, c) {
  return n == null ? c == null ? 0 : -1 : c == null ? 1 : n - c;
}
function Je(n, c, b) {
  return {
    name: n.name,
    title: n.title || n.name,
    description: n.description || "",
    provider_id: n.provider_id,
    provider_profile_id: n.provider_profile_id || void 0,
    provider_model: n.provider_model || n.name,
    capabilities: [...n.capabilities ?? []],
    classes: c,
    priority: b,
    pricing: n.pricing ?? {},
    options: n.options ?? {},
    metadata: n.metadata ?? {},
    source: n.source === "registry" ? "overlay" : n.source || "overlay"
  };
}
function Qe() {
  const n = Be(), { adapters: c, presets: b, profiles: k, models: g, classes: u, loading: T, saving: v, error: G } = n, O = Ne(() => c.value, () => k.value), H = (t) => O.adapterFor(t.provider_id)?.curated_catalog === !0, P = N("pick"), V = N(null), A = N(""), M = N(""), S = N(""), D = N(!1), x = N(!1), re = h(() => b.value.filter((t) => t.onboarding !== !1)), K = h(() => O.adapterFor(V.value?.provider_id)), I = h(() => Ge(V.value, K.value)), ee = h(() => Oe(I.value)), te = h(() => je(I.value)), U = h(() => K.value?.generation_check === !0), j = h(() => g.value.filter(we)), ne = h(() => g.value.filter((t) => t.enabled !== !1 && Ce(t))), de = h(() => g.value.filter((t) => t.source === "discovered")), L = h(() => u.value.filter((t) => t.declared && t.capability !== "embed")), oe = h(() => u.value.filter((t) => t.declared && t.capability === "embed")), ce = h(() => [
    { key: "generate", title: "Default model per capability", classes: L.value, models: j.value },
    { key: "embed", title: "Embeddings", classes: oe.value, models: ne.value }
  ].filter((t) => t.classes.length)), W = h(() => We(k.value, g.value, u.value)), ue = h(() => W.value !== null);
  function q(t) {
    return u.value.find((a) => a.name === t)?.models?.[0]?.name ?? "";
  }
  function ve(t, a) {
    const d = q(t);
    return a.some((p) => p.name === d) ? d : "";
  }
  function y(t, a, d = "") {
    const p = Te(t, a, d);
    M.value = p.message, S.value = p.errorType === "insufficient_credits" ? p.billingUrl ?? "" : "", G.value = "";
  }
  function Y() {
    V.value = null, A.value = "", M.value = "", S.value = "", P.value = "pick";
  }
  function pe(t) {
    x.value = !1, V.value = t, M.value = "", S.value = "", P.value = "connect";
  }
  function fe() {
    k.value.length ? P.value = "review" : Y();
  }
  async function J(t) {
    const a = /* @__PURE__ */ new Map();
    for (const f of t) f.model && a.set(f.cls, f.model);
    if (!a.size) return;
    const d = new Set(a.keys()), p = /* @__PURE__ */ new Map();
    for (const f of g.value) {
      const $ = new Set(f.class ?? []);
      for (const z of d) $.delete(z);
      p.set(f.name, $);
    }
    for (const [f, $] of a) p.get($)?.add(f);
    const m = new Set(a.values()), C = [];
    for (const f of g.value) {
      const $ = new Set(f.class ?? []), z = p.get(f.name);
      $.size === z.size && [...z].every((Q) => $.has(Q)) || C.push(Je(f, [...z], m.has(f.name) ? 1e3 : Number(f.priority ?? 10)));
    }
    C.length && (await n.saveCards(C), await n.loadClasses());
  }
  async function se(t, a) {
    a && await J([{ cls: t, model: a }]);
  }
  function B() {
    const t = j.value.filter((d) => !Ye.test(d.name)), a = t.filter(H);
    return a.length ? a : t.length ? t : j.value;
  }
  function o(t) {
    const a = /* @__PURE__ */ new Map(), d = B();
    if (!d.length || !t.length) return a;
    const p = [...d].sort((C, f) => ge(ie(C), ie(f))), m = p.length - 1;
    return t.forEach((C, f) => {
      const $ = d.filter((Q) => (Q.class ?? []).includes(C.name)).sort((Q, $e) => ge(ie($e), ie(Q)));
      if ($.length) {
        a.set(C.name, $[0].name);
        return;
      }
      const z = t.length <= 1 ? m : Math.round(f * m / (t.length - 1));
      a.set(C.name, p[Math.min(z, m)].name);
    }), a;
  }
  function i() {
    return [...ne.value].sort((a, d) => (H(d) ? 1 : 0) - (H(a) ? 1 : 0) || ge(d.dimensions, a.dimensions))[0]?.name || "";
  }
  async function _(t = !1) {
    const a = [], d = o(L.value);
    for (const m of L.value) {
      if (!t && q(m.name)) continue;
      const C = d.get(m.name);
      C && a.push({ cls: m.name, model: C });
    }
    const p = i();
    for (const m of oe.value)
      !t && q(m.name) || p && a.push({ cls: m.name, model: p });
    await J(a);
  }
  async function be(t) {
    if (!D.value) {
      D.value = !0, M.value = "", S.value = "";
      try {
        A.value = "Saving and testing the connection…";
        const a = await n.createProfile({ ...t, enabled: !0 }, U.value && x.value);
        if (!a) {
          y(G.value || "Could not save the connection.");
          return;
        }
        const { profile: d, check: p } = a;
        if (p?.success === !1 || d.status === "unhealthy")
          y(d.message || "Connection test failed.", p?.error_type, d.provider_id);
        else {
          A.value = "Importing models…";
          const m = await n.discover(d.id);
          await n.loadClasses(), m.ok ? (A.value = "Selecting sensible defaults…", await _(!1)) : y(m.message, m.errorType, d.provider_id);
        }
        P.value = "review";
      } finally {
        D.value = !1, A.value = "";
      }
    }
  }
  async function Me(t) {
    return await n.saveCard(t) ? (await n.loadClasses(), await _(!1), !0) : !1;
  }
  async function Se() {
    await Promise.all([n.load(), n.loadClasses()]), P.value = k.value.length ? "review" : "pick", k.value.length && j.value.length && L.value.every((t) => !q(t.name)) && await _(!1);
  }
  return {
    adapters: c,
    profiles: k,
    models: g,
    classes: u,
    loading: T,
    saving: v,
    error: G,
    lookups: O,
    stage: P,
    selectedPreset: V,
    selectedAdapter: K,
    selectedEditorTag: I,
    spec: ee,
    useBuiltInEditor: te,
    connectMessage: A,
    connectFail: M,
    connectBillingUrl: S,
    busy: D,
    generationCheck: x,
    offersGenerationCheck: U,
    onboardingPresets: re,
    discoveredModels: de,
    sections: ce,
    configuredFastModel: W,
    ready: ue,
    selectedModelFor: ve,
    goPick: Y,
    pickPreset: pe,
    cancelConnect: fe,
    setClassModel: se,
    autoSelectDefaults: _,
    connect: be,
    saveDiscoveredModel: Me,
    load: Se
  };
}
const Xe = { class: "ob" }, Ze = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, et = {
  key: 1,
  class: "ob-stage"
}, tt = { class: "ob-grid" }, nt = ["onClick"], ot = { class: "ob-tile-ico" }, st = { class: "ob-tile-name" }, at = {
  key: 0,
  class: "ob-tile-desc"
}, lt = { class: "ob-foot" }, it = {
  key: 2,
  class: "ob-stage"
}, rt = {
  key: 0,
  class: "ob-connecting"
}, dt = {
  key: 3,
  class: "ob-result fail"
}, ct = ["href"], ut = {
  key: 3,
  class: "ob-stage"
}, vt = { class: "km-editor-head-title" }, pt = {
  key: 4,
  class: "ob-stage"
}, ft = {
  key: 0,
  class: "ob-result fail"
}, bt = ["href"], mt = { class: "ob-block" }, gt = { class: "ob-block-head" }, _t = { class: "ob-providers" }, kt = { class: "ob-prov-body" }, ht = { class: "ob-prov-name" }, yt = { class: "ob-prov-sub" }, Ct = ["title"], wt = {
  key: 1,
  class: "ob-block"
}, Mt = {
  key: 2,
  class: "ob-autobar"
}, St = { class: "ob-block-head" }, $t = { class: "ob-classes" }, Ft = ["title"], Et = { class: "ob-class-top" }, Pt = { class: "ob-class-ico" }, At = { class: "ob-class-name" }, Dt = { class: "ob-foot" }, Bt = ["disabled"], Ut = /* @__PURE__ */ Fe({
  __name: "ModelSetup",
  setup(n) {
    const c = Ke(), {
      profiles: b,
      loading: k,
      saving: g,
      error: u,
      lookups: T,
      stage: v,
      selectedPreset: G,
      selectedAdapter: O,
      selectedEditorTag: H,
      spec: P,
      useBuiltInEditor: V,
      connectMessage: A,
      connectFail: M,
      connectBillingUrl: S,
      busy: D,
      generationCheck: x,
      offersGenerationCheck: re,
      onboardingPresets: K,
      discoveredModels: I,
      sections: ee,
      configuredFastModel: te,
      ready: U,
      selectedModelFor: j,
      goPick: ne,
      pickPreset: de,
      cancelConnect: L,
      setClassModel: oe,
      autoSelectDefaults: ce,
      connect: W,
      saveDiscoveredModel: ue,
      load: q,
      models: ve
    } = Qe(), y = N(null);
    function Y(B) {
      return B.map((o) => ({ label: o.title || o.name, value: o.name }));
    }
    function pe(B) {
      y.value = I.value.find((o) => o.name === B) ?? null;
    }
    async function fe(B) {
      await ue(B) && (y.value = null);
    }
    function J() {
      c("done", {
        status: U.value ? "completed" : "skipped",
        model_configured: U.value,
        ...te.value ? { model: te.value } : {}
      });
    }
    function se() {
      J();
    }
    return Ee(q), (B, o) => (s(), r("div", Xe, [
      e(u) && e(v) !== "connect" ? (s(), X(e(Ve), {
        key: 0,
        severity: "danger",
        onDismiss: o[0] || (o[0] = (i) => u.value = "")
      }, {
        default: me(() => [
          ae(F(e(u)), 1)
        ]),
        _: 1
      })) : E("", !0),
      e(k) && !e(b).length && !e(ve).length ? (s(), X(e(_e), {
        key: 1,
        label: "Loading…"
      })) : (s(), r(R, { key: 2 }, [
        e(v) === "pick" && !e(U) ? (s(), r("div", Ze, [
          w(e(Z), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          o[7] || (o[7] = l("span", null, [
            l("strong", null, "KickSide works without an AI model, but it is better with one."),
            ae(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : E("", !0),
        e(v) === "pick" ? (s(), r("section", et, [
          l("div", tt, [
            (s(!0), r(R, null, le(e(K), (i) => (s(), r("button", {
              key: i.id,
              type: "button",
              class: "ob-tile",
              onClick: (_) => e(de)(i)
            }, [
              l("span", ot, [
                w(e(Z), {
                  icon: i.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", st, F(i.title), 1),
              i.description ? (s(), r("span", at, F(i.description), 1)) : E("", !0)
            ], 8, nt))), 128))
          ]),
          l("div", lt, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[1] || (o[1] = (i) => e(c)("back", void 0))
            }, "‹ Back"),
            o[8] || (o[8] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(b).length ? (s(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[2] || (o[2] = (i) => v.value = "review")
            }, "Skip — already connected")) : (s(), r("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: se
            }, "Skip for now"))
          ])
        ])) : e(v) === "connect" ? (s(), r("section", it, [
          e(D) ? (s(), r("div", rt, [
            w(e(_e), {
              label: e(A) || "Connecting…"
            }, null, 8, ["label"]),
            o[9] || (o[9] = l("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (s(), r(R, { key: 1 }, [
            e(re) ? (s(), X(e(qe), {
              key: 0,
              modelValue: e(x),
              "onUpdate:modelValue": o[3] || (o[3] = (i) => Pe(x) ? x.value = i : null),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : E("", !0),
            e(V) ? (s(), X(Re, {
              key: 1,
              "spec-key": e(P).key,
              preset: e(G) || void 0,
              adapter: e(O) || void 0,
              mode: "create",
              saving: e(D),
              onSave: e(W),
              onCancel: e(L)
            }, null, 8, ["spec-key", "preset", "adapter", "saving", "onSave", "onCancel"])) : (s(), X(xe, {
              key: 2,
              tag: e(H),
              mode: "create",
              preset: e(G) || void 0,
              adapter: e(O) || void 0,
              saving: e(D),
              onSave: e(W),
              onCancel: e(L)
            }, null, 8, ["tag", "preset", "adapter", "saving", "onSave", "onCancel"])),
            e(M) ? (s(), r("div", dt, [
              w(e(Z), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              l("span", null, F(e(M)), 1),
              e(S) ? (s(), r("a", {
                key: 0,
                class: "ob-billing-link",
                href: e(S),
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, ct)) : E("", !0)
            ])) : E("", !0)
          ], 64))
        ])) : y.value ? (s(), r("section", ut, [
          l("h3", vt, "Configure " + F(y.value.title || y.value.name), 1),
          w(Ie, {
            "aria-label": `Configure ${y.value.title || y.value.name}`,
            model: y.value,
            profiles: e(b),
            saving: e(g),
            onSave: fe,
            onCancel: o[4] || (o[4] = (i) => y.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (s(), r("section", pt, [
          e(M) ? (s(), r("div", ft, [
            w(e(Z), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            l("span", null, F(e(M)), 1),
            e(S) ? (s(), r("a", {
              key: 0,
              class: "ob-billing-link",
              href: e(S),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, bt)) : E("", !0)
          ])) : E("", !0),
          l("div", mt, [
            l("div", gt, [
              o[11] || (o[11] = l("span", null, "Connected", -1)),
              w(e(he), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: e(g),
                onClick: e(ne)
              }, {
                default: me(() => [...o[10] || (o[10] = [
                  ae("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            l("div", _t, [
              (s(!0), r(R, null, le(e(b), (i) => (s(), r("div", {
                key: i.id,
                class: "ob-prov"
              }, [
                w(e(He), {
                  icon: e(T).providerIcon(i.provider_id, i.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                l("div", kt, [
                  l("div", ht, F(i.name), 1),
                  l("div", yt, F(e(Ue)(i)), 1)
                ]),
                l("span", {
                  class: Ae(["ob-dot", e(ze)(i.status)]),
                  title: e(Le)(i.status)
                }, null, 10, Ct)
              ]))), 128))
            ])
          ]),
          e(I).length ? (s(), r("div", wt, [
            o[12] || (o[12] = l("div", { class: "ob-block-head" }, [
              l("span", null, "Model settings")
            ], -1)),
            w(e(ke), {
              "model-value": "",
              options: Y(e(I)),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": pe
            }, null, 8, ["options"])
          ])) : E("", !0),
          e(ee).length ? (s(), r("div", Mt, [
            o[14] || (o[14] = l("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            w(e(he), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: e(g),
              onClick: o[5] || (o[5] = (i) => e(ce)(!0))
            }, {
              default: me(() => [...o[13] || (o[13] = [
                ae("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : E("", !0),
          (s(!0), r(R, null, le(e(ee), (i) => (s(), r("div", {
            key: i.key,
            class: "ob-block"
          }, [
            l("div", St, [
              l("span", null, F(i.title), 1)
            ]),
            l("div", $t, [
              (s(!0), r(R, null, le(i.classes, (_) => (s(), r("div", {
                key: _.name,
                class: "ob-class",
                title: _.description || ""
              }, [
                l("div", Et, [
                  l("span", Pt, [
                    w(e(Z), {
                      icon: _.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("span", At, F(_.title || _.name), 1)
                ]),
                w(e(ke), {
                  "model-value": e(j)(_.name, i.models),
                  options: Y(i.models),
                  placeholder: i.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${_.title || _.name}`,
                  "onUpdate:modelValue": (be) => e(oe)(_.name, be)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, Ft))), 128))
            ])
          ]))), 128)),
          l("div", Dt, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[6] || (o[6] = (i) => e(c)("back", void 0))
            }, "‹ Back"),
            o[15] || (o[15] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(U) ? (s(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: e(g),
              onClick: J
            }, "Continue ›", 8, Bt)) : (s(), r("button", {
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
//# sourceMappingURL=ModelSetup-QAH3mU7k.js.map
