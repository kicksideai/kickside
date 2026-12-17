import { ref as E, computed as b, defineComponent as Te, onMounted as Ae, openBlock as o, createElementBlock as i, unref as e, createBlock as ee, withCtx as ke, createTextVNode as L, toDisplayString as M, createCommentVNode as S, Fragment as J, createVNode as y, createElementVNode as r, renderList as ue, isRef as De, withDirectives as he, normalizeClass as Be } from "vue";
import { u as Ve, m as Ie, q as Ne, j as Ue, k as Ce, l as Le, n as ze, v as ye, p as Ge, a as Oe, b as je, _ as we } from "./useModelsApi-Ch8FPAsY.js";
import { Icon as te } from "@iconify/vue";
import { o as qe } from "./wc-runtime-DYOSFvWw.js";
import { e as Re, d as He, i as Ke, f as We, c as Ye, a as Me, _ as Je } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-BeWkvWiQ.js";
const Qe = () => qe();
function Se(n) {
  return ["embed", "embedding", "embeddings"].includes(n.toLowerCase());
}
function xe(n) {
  return (n.capabilities ?? []).some(Se);
}
function Xe(n) {
  if (n.enabled === !1) return !1;
  const v = n.capabilities ?? [];
  if (n.source !== "discovered")
    return !v.length || !v.every(Se);
  const p = v.map((k) => k.toLowerCase());
  return p.includes("generate") || p.includes("tool_use") && !xe(n);
}
const Ze = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
function de(n) {
  const v = n.pricing, p = Number(v?.completion ?? v?.output ?? v?.prompt ?? 0);
  if (Number.isFinite(p) && p > 0) return p;
  if (n.max_tokens != null) return n.max_tokens / 1e6;
}
function _e(n, v) {
  return n == null ? v == null ? 0 : -1 : v == null ? 1 : n - v;
}
function et(n, v, p) {
  return {
    name: n.name,
    title: n.title || n.name,
    description: n.description || "",
    provider_id: n.provider_id,
    provider_profile_id: n.provider_profile_id || void 0,
    provider_model: n.provider_model || n.name,
    capabilities: [...n.capabilities ?? []],
    classes: v,
    priority: p,
    pricing: n.pricing ?? {},
    options: n.options ?? {},
    metadata: n.metadata ?? {},
    source: n.source === "registry" ? "overlay" : n.source || "overlay"
  };
}
function tt() {
  const n = Ve(), { adapters: v, presets: p, profiles: k, models: T, classes: x, loading: Q, saving: ve, error: $ } = n, z = Ie(() => v.value, () => k.value), G = (t) => z.adapterFor(t.provider_id)?.curated_catalog === !0, A = E("pick"), D = E(null), B = E(""), I = E(""), C = E(""), F = E(!1), P = E(null), N = b(() => k.value.find((t) => t.id === P.value?.id) ?? null), X = E(!1), fe = b(() => p.value.filter((t) => t.onboarding !== !1)), U = b(() => z.adapterFor(D.value?.provider_id)), O = b(() => Re(D.value, U.value)), ne = b(() => He(O.value)), j = b(() => Ke(O.value)), se = b(() => U.value?.generation_check === !0), q = b(() => T.value.filter(Xe)), oe = b(() => T.value.filter((t) => t.enabled !== !1 && xe(t))), ae = b(() => T.value.filter((t) => t.source === "discovered")), R = b(() => x.value.filter((t) => t.declared && t.capability !== "embed")), le = b(() => x.value.filter((t) => t.declared && t.capability === "embed")), ie = b(() => [
    { key: "generate", title: "Default model per capability", classes: R.value, models: q.value },
    { key: "embed", title: "Embeddings", classes: le.value, models: oe.value }
  ].filter((t) => t.classes.length)), pe = b(() => n.readiness.value?.fast ?? null), be = b(() => n.readiness.value?.ready === !0);
  function H(t) {
    return x.value.find((a) => a.name === t)?.models?.[0]?.name ?? "";
  }
  function _(t, a) {
    const c = H(t);
    return a.some((u) => u.name === c) ? c : "";
  }
  function K(t, a, c = "") {
    const u = Ne(t, a, c);
    I.value = u.message, C.value = u.errorType === "insufficient_credits" ? u.billingUrl ?? "" : "", $.value = "";
  }
  function re() {
    D.value = null, B.value = "", I.value = "", C.value = "", A.value = "pick";
  }
  function me(t) {
    X.value = !1, D.value = t, (P.value?.preset !== t.id || !N.value) && (P.value = null), I.value = "", C.value = "", A.value = "connect";
  }
  function ce() {
    k.value.length ? A.value = "review" : re();
  }
  async function Z(t) {
    const a = /* @__PURE__ */ new Map();
    for (const d of t) d.model && a.set(d.cls, d.model);
    if (!a.size) return;
    const c = new Set(a.keys()), u = /* @__PURE__ */ new Map();
    for (const d of T.value) {
      const g = new Set(d.class ?? []);
      for (const w of c) g.delete(w);
      u.set(d.name, g);
    }
    for (const [d, g] of a) u.get(g)?.add(d);
    const f = new Set(a.values()), m = [];
    for (const d of T.value) {
      const g = new Set(d.class ?? []), w = u.get(d.name);
      g.size === w.size && [...w].every((Y) => g.has(Y)) || m.push(et(d, [...w], f.has(d.name) ? 1e3 : Number(d.priority ?? 10)));
    }
    m.length && (await n.saveCards(m), await n.loadClasses());
  }
  async function V(t, a) {
    a && await Z([{ cls: t, model: a }]);
  }
  function s() {
    const t = q.value.filter((c) => !Ze.test(c.name)), a = t.filter(G);
    return a.length ? a : t.length ? t : q.value;
  }
  function l(t) {
    const a = /* @__PURE__ */ new Map(), c = s();
    if (!c.length || !t.length) return a;
    const u = [...c].sort((m, d) => _e(de(m), de(d))), f = u.length - 1;
    return t.forEach((m, d) => {
      const g = c.filter((Y) => (Y.class ?? []).includes(m.name)).sort((Y, ge) => _e(de(ge), de(Y)));
      if (g.length) {
        a.set(m.name, g[0].name);
        return;
      }
      const w = t.length <= 1 ? f : Math.round(d * f / (t.length - 1));
      a.set(m.name, u[Math.min(w, f)].name);
    }), a;
  }
  function h() {
    return [...oe.value].sort((a, c) => (G(c) ? 1 : 0) - (G(a) ? 1 : 0) || _e(c.dimensions, a.dimensions))[0]?.name || "";
  }
  async function W(t = !1) {
    const a = [], c = l(R.value);
    for (const f of R.value) {
      if (!t && H(f.name)) continue;
      const m = c.get(f.name);
      m && a.push({ cls: f.name, model: m });
    }
    const u = h();
    for (const f of le.value)
      !t && H(f.name) || u && a.push({ cls: f.name, model: u });
    await Z(a);
  }
  async function $e(t, a) {
    const c = N.value;
    if (!c) {
      const d = await n.createProfile(t, a);
      if (!d) return null;
      const { profile: g, check: w } = d, ge = w?.success === !1 || g.status === "unhealthy" ? { message: g.message || "Connection test failed.", errorType: w?.error_type } : void 0;
      return { profile: g, failure: ge };
    }
    if (!await n.saveProfile("edit", c.id, t)) return null;
    const u = await n.testProfile(c.id, a), f = k.value.find((d) => d.id === c.id);
    if (!f) return null;
    const m = u.ok ? void 0 : { message: u.message, errorType: u.errorType };
    return { profile: f, failure: m };
  }
  async function Fe(t) {
    if (!F.value) {
      F.value = !0, I.value = "", C.value = "";
      try {
        B.value = "Saving and testing the connection…";
        const a = await $e({ ...t, enabled: !0 }, se.value && X.value);
        if (!a) {
          K($.value || "Could not save the connection.");
          return;
        }
        const { profile: c, failure: u } = a;
        if (u)
          P.value = { id: c.id, preset: D.value?.id ?? "" }, K(u.message, u.errorType, c.provider_id);
        else {
          P.value = null, B.value = "Importing models…";
          const f = await n.discover(c.id);
          await n.loadClasses(), f.ok ? (B.value = "Selecting sensible defaults…", await W(!1)) : K(f.message, f.errorType, c.provider_id);
        }
        A.value = "review";
      } finally {
        F.value = !1, B.value = "";
      }
    }
  }
  async function Pe(t) {
    return await n.saveCard(t) ? (await n.loadClasses(), await W(!1), !0) : !1;
  }
  async function Ee() {
    await Promise.all([n.load(), n.loadClasses()]), A.value = k.value.length ? "review" : "pick", k.value.length && q.value.length && R.value.every((t) => !H(t.name)) && await W(!1);
  }
  return {
    adapters: v,
    profiles: k,
    models: T,
    classes: x,
    loading: Q,
    saving: ve,
    error: $,
    lookups: z,
    stage: A,
    selectedPreset: D,
    selectedAdapter: U,
    selectedEditorTag: O,
    spec: ne,
    useBuiltInEditor: j,
    connectMessage: B,
    failedProfile: N,
    connectFail: I,
    connectBillingUrl: C,
    busy: F,
    generationCheck: X,
    offersGenerationCheck: se,
    onboardingPresets: fe,
    discoveredModels: ae,
    sections: ie,
    configuredFastModel: pe,
    ready: be,
    selectedModelFor: _,
    goPick: re,
    pickPreset: me,
    cancelConnect: ce,
    setClassModel: V,
    autoSelectDefaults: W,
    connect: Fe,
    saveDiscoveredModel: Pe,
    load: Ee
  };
}
const nt = { class: "ob" }, st = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, ot = {
  key: 1,
  class: "ob-stage"
}, at = { class: "ob-grid" }, lt = ["onClick"], it = { class: "ob-tile-ico" }, rt = { class: "ob-tile-name" }, ct = {
  key: 0,
  class: "ob-tile-desc"
}, ut = { class: "ob-foot" }, dt = {
  key: 2,
  class: "ob-stage"
}, vt = {
  key: 0,
  class: "ob-connecting"
}, ft = {
  key: 3,
  class: "ob-result fail"
}, pt = ["href"], bt = {
  key: 3,
  class: "ob-stage"
}, mt = { class: "km-editor-head-title" }, gt = {
  key: 4,
  class: "ob-stage"
}, kt = {
  key: 0,
  class: "ob-result fail"
}, ht = ["href"], yt = { class: "ob-block" }, _t = { class: "ob-block-head" }, Ct = { class: "ob-providers" }, wt = { class: "ob-prov-body" }, Mt = { class: "ob-prov-name kx-cut" }, St = { class: "ob-prov-sub kx-cut" }, xt = ["title"], $t = {
  key: 1,
  class: "ob-block"
}, Ft = {
  key: 2,
  class: "ob-autobar"
}, Pt = { class: "ob-block-head" }, Et = { class: "ob-classes" }, Tt = ["title"], At = { class: "ob-class-top" }, Dt = { class: "ob-class-ico" }, Bt = { class: "ob-class-name kx-cut" }, Vt = { class: "ob-foot" }, It = ["disabled"], Ot = /* @__PURE__ */ Te({
  __name: "ModelSetup",
  setup(n) {
    const v = Qe(), {
      profiles: p,
      failedProfile: k,
      loading: T,
      saving: x,
      error: Q,
      lookups: ve,
      stage: $,
      selectedPreset: z,
      selectedAdapter: G,
      selectedEditorTag: A,
      spec: D,
      useBuiltInEditor: B,
      connectMessage: I,
      connectFail: C,
      connectBillingUrl: F,
      busy: P,
      generationCheck: N,
      offersGenerationCheck: X,
      onboardingPresets: fe,
      discoveredModels: U,
      sections: O,
      configuredFastModel: ne,
      ready: j,
      selectedModelFor: se,
      goPick: q,
      pickPreset: oe,
      cancelConnect: ae,
      setClassModel: R,
      autoSelectDefaults: le,
      connect: ie,
      saveDiscoveredModel: pe,
      load: be,
      models: H
    } = tt(), _ = E(null);
    function K(V) {
      return V.map((s) => ({ label: s.title || s.name, value: s.name }));
    }
    function re(V) {
      _.value = U.value.find((s) => s.name === V) ?? null;
    }
    async function me(V) {
      await pe(V) && (_.value = null);
    }
    function ce() {
      v("done", {
        status: j.value ? "completed" : "skipped",
        model_configured: j.value,
        ...ne.value ? { model: ne.value } : {}
      });
    }
    function Z() {
      ce();
    }
    return Ae(be), (V, s) => (o(), i("div", nt, [
      e(Q) && e($) !== "connect" ? (o(), ee(e(Ue), {
        key: 0,
        severity: "danger",
        onDismiss: s[0] || (s[0] = (l) => Q.value = "")
      }, {
        default: ke(() => [
          L(M(e(Q)), 1)
        ]),
        _: 1
      })) : S("", !0),
      e(T) && !e(p).length && !e(H).length ? (o(), ee(e(Ce), {
        key: 1,
        label: "Loading…"
      })) : (o(), i(J, { key: 2 }, [
        e($) === "pick" && !e(j) ? (o(), i("div", st, [
          y(e(te), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          s[7] || (s[7] = r("span", null, [
            r("strong", null, "KickSide works without an AI model, but it is better with one."),
            L(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : S("", !0),
        e($) === "pick" ? (o(), i("section", ot, [
          r("div", at, [
            (o(!0), i(J, null, ue(e(fe), (l) => (o(), i("button", {
              key: l.id,
              type: "button",
              class: "ob-tile",
              onClick: (h) => e(oe)(l)
            }, [
              r("span", it, [
                y(e(te), {
                  icon: l.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              r("span", rt, M(l.title), 1),
              l.description ? (o(), i("span", ct, M(l.description), 1)) : S("", !0)
            ], 8, lt))), 128))
          ]),
          r("div", ut, [
            r("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost",
              onClick: s[1] || (s[1] = (l) => e(v)("back", void 0))
            }, "‹ Back"),
            s[8] || (s[8] = r("span", { class: "ob-foot-sp" }, null, -1)),
            e(p).length ? (o(), i("button", {
              key: 0,
              type: "button",
              class: "kx-btn kx-btn-ghost",
              onClick: s[2] || (s[2] = (l) => $.value = "review")
            }, "Skip — already connected")) : (o(), i("button", {
              key: 1,
              type: "button",
              class: "kx-btn kx-btn-ghost",
              onClick: Z
            }, "Skip for now"))
          ])
        ])) : e($) === "connect" ? (o(), i("section", dt, [
          e(P) ? (o(), i("div", vt, [
            y(e(Ce), {
              label: e(I) || "Connecting…"
            }, null, 8, ["label"]),
            s[9] || (s[9] = r("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (o(), i(J, { key: 1 }, [
            e(X) ? (o(), ee(e(We), {
              key: 0,
              modelValue: e(N),
              "onUpdate:modelValue": s[3] || (s[3] = (l) => De(N) ? N.value = l : null),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : S("", !0),
            e(B) ? (o(), ee(Ye, {
              key: 1,
              "spec-key": e(D).key,
              preset: e(z) || void 0,
              adapter: e(G) || void 0,
              mode: "create",
              profile: e(k),
              saving: e(P),
              onSave: e(ie),
              onCancel: e(ae)
            }, null, 8, ["spec-key", "preset", "adapter", "profile", "saving", "onSave", "onCancel"])) : (o(), ee(Le, {
              key: 2,
              tag: e(A),
              mode: "create",
              profile: e(k),
              preset: e(z) || void 0,
              adapter: e(G) || void 0,
              saving: e(P),
              onSave: e(ie),
              onCancel: e(ae)
            }, null, 8, ["tag", "profile", "preset", "adapter", "saving", "onSave", "onCancel"])),
            e(C) ? (o(), i("div", ft, [
              y(e(te), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              r("span", null, M(e(C)), 1),
              e(F) ? (o(), i("a", {
                key: 0,
                class: "ob-billing-link",
                href: e(F),
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, pt)) : S("", !0)
            ])) : S("", !0)
          ], 64))
        ])) : _.value ? (o(), i("section", bt, [
          r("h3", mt, "Configure " + M(_.value.title || _.value.name), 1),
          y(ze, {
            "aria-label": `Configure ${_.value.title || _.value.name}`,
            model: _.value,
            profiles: e(p),
            saving: e(x),
            onSave: me,
            onCancel: s[4] || (s[4] = (l) => _.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (o(), i("section", gt, [
          e(C) ? (o(), i("div", kt, [
            y(e(te), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            r("span", null, M(e(C)), 1),
            e(F) ? (o(), i("a", {
              key: 0,
              class: "ob-billing-link",
              href: e(F),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, ht)) : S("", !0)
          ])) : S("", !0),
          r("div", yt, [
            r("div", _t, [
              s[11] || (s[11] = r("span", null, "Connected", -1)),
              y(e(Me), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: e(x),
                onClick: e(q)
              }, {
                default: ke(() => [...s[10] || (s[10] = [
                  L("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            r("div", Ct, [
              (o(!0), i(J, null, ue(e(p), (l) => (o(), i("div", {
                key: l.id,
                class: "ob-prov"
              }, [
                y(e(Je), {
                  icon: e(ve).providerIcon(l.provider_id, l.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                r("div", wt, [
                  he((o(), i("div", Mt, [
                    L(M(l.name), 1)
                  ])), [
                    [e(ye)]
                  ]),
                  he((o(), i("div", St, [
                    L(M(e(Ge)(l)), 1)
                  ])), [
                    [e(ye)]
                  ])
                ]),
                r("span", {
                  class: Be(["ob-dot", e(je)(l.status)]),
                  title: e(Oe)(l.status)
                }, null, 10, xt)
              ]))), 128))
            ])
          ]),
          e(U).length ? (o(), i("div", $t, [
            s[12] || (s[12] = r("div", { class: "ob-block-head" }, [
              r("span", null, "Model settings")
            ], -1)),
            y(e(we), {
              "model-value": "",
              options: K(e(U)),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": re
            }, null, 8, ["options"])
          ])) : S("", !0),
          e(O).length ? (o(), i("div", Ft, [
            s[14] || (s[14] = r("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            y(e(Me), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: e(x),
              onClick: s[5] || (s[5] = (l) => e(le)(!0))
            }, {
              default: ke(() => [...s[13] || (s[13] = [
                L("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : S("", !0),
          (o(!0), i(J, null, ue(e(O), (l) => (o(), i("div", {
            key: l.key,
            class: "ob-block"
          }, [
            r("div", Pt, [
              r("span", null, M(l.title), 1)
            ]),
            r("div", Et, [
              (o(!0), i(J, null, ue(l.classes, (h) => (o(), i("div", {
                key: h.name,
                class: "ob-class",
                title: h.description || ""
              }, [
                r("div", At, [
                  r("span", Dt, [
                    y(e(te), {
                      icon: h.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  he((o(), i("span", Bt, [
                    L(M(h.title || h.name), 1)
                  ])), [
                    [e(ye)]
                  ])
                ]),
                y(e(we), {
                  "model-value": e(se)(h.name, l.models),
                  options: K(l.models),
                  placeholder: l.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${h.title || h.name}`,
                  "onUpdate:modelValue": (W) => e(R)(h.name, W)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, Tt))), 128))
            ])
          ]))), 128)),
          r("div", Vt, [
            r("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost",
              onClick: s[6] || (s[6] = (l) => e(v)("back", void 0))
            }, "‹ Back"),
            s[15] || (s[15] = r("span", { class: "ob-foot-sp" }, null, -1)),
            e(j) ? (o(), i("button", {
              key: 0,
              type: "button",
              class: "kx-btn kx-btn-primary",
              disabled: e(x),
              onClick: ce
            }, "Continue ›", 8, It)) : (o(), i("button", {
              key: 1,
              type: "button",
              class: "kx-btn kx-btn-ghost",
              onClick: Z
            }, "Skip for now"))
          ])
        ]))
      ], 64))
    ]));
  }
});
export {
  Ot as default
};
//# sourceMappingURL=ModelSetup-CtJuBcx3.js.map
