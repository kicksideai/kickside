import { ref as w, computed as p, defineComponent as _e, onMounted as ye, openBlock as s, createElementBlock as n, unref as e, createBlock as q, withCtx as ve, createTextVNode as ee, toDisplayString as g, createCommentVNode as k, Fragment as x, createVNode as c, createElementVNode as t, renderList as oe, isRef as he, normalizeClass as Ce } from "vue";
import { Icon as K } from "@iconify/vue";
import { o as we } from "./wc-runtime-DYOSFvWw.js";
import { u as Me, g as Se, m as $e, q as Pe, j as Fe, k as fe, l as Te, n as De, p as Ee, a as Ae, b as Be, _ as be } from "./useModelsApi-DV9WwqPp.js";
import { e as Ve, d as Ie, i as Ue, f as xe, c as Ne, a as me, _ as Le } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-fPIC5aAP.js";
const je = () => we();
function ze() {
  const i = Me(), { adapters: D, presets: E, profiles: f, models: O, classes: A, loading: N, saving: se, error: _ } = i, B = $e(() => D.value, () => f.value), {
    generateModels: L,
    embedModels: te,
    generateClasses: Y,
    embedClasses: le,
    topModelFor: H,
    setClassModel: V,
    autoSelectDefaults: y
  } = Se(i, B), b = w("pick"), m = w(null), M = w(""), F = w(""), h = w(""), T = w(!1), S = w(null), $ = p(() => f.value.find((a) => a.id === S.value?.id) ?? null), j = w(!1), ne = p(() => E.value.filter((a) => a.onboarding !== !1)), z = p(() => B.adapterFor(m.value?.provider_id)), I = p(() => Ve(m.value, z.value)), ae = p(() => Ie(I.value)), ie = p(() => Ue(I.value)), G = p(() => z.value?.generation_check === !0), re = p(() => O.value.filter((a) => a.source === "discovered")), de = p(() => [
    { key: "generate", title: "Default model per capability", classes: Y.value, models: L.value },
    { key: "embed", title: "Embeddings", classes: le.value, models: te.value }
  ].filter((a) => a.classes.length)), ue = p(() => i.readiness.value?.fast ?? null), v = p(() => i.readiness.value?.ready === !0);
  function J(a, C) {
    const r = H(a);
    return C.some((d) => d.name === r) ? r : "";
  }
  function R(a, C, r = "") {
    const d = Pe(a, C, r);
    F.value = d.message, h.value = d.errorType === "insufficient_credits" ? d.billingUrl ?? "" : "", _.value = "";
  }
  function Q() {
    m.value = null, M.value = "", F.value = "", h.value = "", b.value = "pick";
  }
  function W(a) {
    j.value = !1, m.value = a, (S.value?.preset !== a.id || !$.value) && (S.value = null), F.value = "", h.value = "", b.value = "connect";
  }
  function X() {
    f.value.length ? b.value = "review" : Q();
  }
  async function P(a, C) {
    const r = $.value;
    if (!r) {
      const Z = await i.createProfile(a, C);
      if (!Z) return null;
      const { profile: ce, check: pe } = Z, ke = pe?.success === !1 || ce.status === "unhealthy" ? { message: ce.message || "Connection test failed.", errorType: pe?.error_type } : void 0;
      return { profile: ce, failure: ke };
    }
    if (!await i.saveProfile("edit", r.id, a)) return null;
    const d = await i.testProfile(r.id, C), U = f.value.find((Z) => Z.id === r.id);
    if (!U) return null;
    const ge = d.ok ? void 0 : { message: d.message, errorType: d.errorType };
    return { profile: U, failure: ge };
  }
  async function o(a) {
    if (!T.value) {
      T.value = !0, F.value = "", h.value = "";
      try {
        M.value = "Saving and testing the connection…";
        const C = await P({ ...a, enabled: !0 }, G.value && j.value);
        if (!C) {
          R(_.value || "Could not save the connection.");
          return;
        }
        const { profile: r, failure: d } = C;
        if (d)
          S.value = { id: r.id, preset: m.value?.id ?? "" }, R(d.message, d.errorType, r.provider_id);
        else {
          S.value = null, M.value = "Importing models…";
          const U = await i.discover(r.id);
          await i.loadClasses(), U.ok ? (M.value = "Selecting sensible defaults…", await y(!1)) : R(U.message, U.errorType, r.provider_id);
        }
        b.value = "review";
      } finally {
        T.value = !1, M.value = "";
      }
    }
  }
  async function l(a) {
    return await i.saveCard(a) ? (await i.loadClasses(), await y(!1), !0) : !1;
  }
  async function u() {
    await Promise.all([i.load(), i.loadClasses()]), b.value = f.value.length ? "review" : "pick", f.value.length && L.value.length && Y.value.every((a) => !H(a.name)) && await y(!1);
  }
  return {
    adapters: D,
    profiles: f,
    models: O,
    classes: A,
    loading: N,
    saving: se,
    error: _,
    lookups: B,
    stage: b,
    selectedPreset: m,
    selectedAdapter: z,
    selectedEditorTag: I,
    spec: ae,
    useBuiltInEditor: ie,
    connectMessage: M,
    failedProfile: $,
    connectFail: F,
    connectBillingUrl: h,
    busy: T,
    generationCheck: j,
    offersGenerationCheck: G,
    onboardingPresets: ne,
    discoveredModels: re,
    sections: de,
    configuredFastModel: ue,
    ready: v,
    selectedModelFor: J,
    goPick: Q,
    pickPreset: W,
    cancelConnect: X,
    setClassModel: V,
    autoSelectDefaults: y,
    connect: o,
    saveDiscoveredModel: l,
    load: u
  };
}
const Ge = { class: "ob" }, Re = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, qe = {
  key: 1,
  class: "ob-stage"
}, Ke = { class: "ob-grid" }, Oe = ["onClick"], Ye = { class: "ob-tile-ico" }, He = { class: "ob-tile-name" }, Je = {
  key: 0,
  class: "ob-tile-desc"
}, Qe = { class: "ob-foot" }, We = {
  key: 2,
  class: "ob-stage"
}, Xe = {
  key: 0,
  class: "ob-connecting"
}, Ze = {
  key: 3,
  class: "ob-result fail"
}, eo = ["href"], oo = {
  key: 3,
  class: "ob-stage"
}, so = { class: "km-editor-head-title" }, to = {
  key: 4,
  class: "ob-stage"
}, lo = {
  key: 0,
  class: "ob-result fail"
}, no = ["href"], ao = { class: "ob-block" }, io = { class: "ob-block-head" }, ro = { class: "ob-providers" }, uo = { class: "ob-prov-body" }, co = { class: "ob-prov-name" }, vo = { class: "ob-prov-sub" }, po = ["title"], fo = {
  key: 1,
  class: "ob-block"
}, bo = {
  key: 2,
  class: "ob-autobar"
}, mo = { class: "ob-block-head" }, go = { class: "ob-classes" }, ko = ["title"], _o = { class: "ob-class-top" }, yo = { class: "ob-class-ico" }, ho = { class: "ob-class-name" }, Co = { class: "ob-foot" }, wo = ["disabled"], Do = /* @__PURE__ */ _e({
  __name: "ModelSetup",
  setup(i) {
    const D = je(), {
      profiles: E,
      failedProfile: f,
      loading: O,
      saving: A,
      error: N,
      lookups: se,
      stage: _,
      selectedPreset: B,
      selectedAdapter: L,
      selectedEditorTag: te,
      spec: Y,
      useBuiltInEditor: le,
      connectMessage: H,
      connectFail: V,
      connectBillingUrl: y,
      busy: b,
      generationCheck: m,
      offersGenerationCheck: M,
      onboardingPresets: F,
      discoveredModels: h,
      sections: T,
      configuredFastModel: S,
      ready: $,
      selectedModelFor: j,
      goPick: ne,
      pickPreset: z,
      cancelConnect: I,
      setClassModel: ae,
      autoSelectDefaults: ie,
      connect: G,
      saveDiscoveredModel: re,
      load: de,
      models: ue
    } = ze(), v = w(null);
    function J(P) {
      return P.map((o) => ({ label: o.title || o.name, value: o.name }));
    }
    function R(P) {
      v.value = h.value.find((o) => o.name === P) ?? null;
    }
    async function Q(P) {
      await re(P) && (v.value = null);
    }
    function W() {
      D("done", {
        status: $.value ? "completed" : "skipped",
        model_configured: $.value,
        ...S.value ? { model: S.value } : {}
      });
    }
    function X() {
      W();
    }
    return ye(de), (P, o) => (s(), n("div", Ge, [
      e(N) && e(_) !== "connect" ? (s(), q(e(Fe), {
        key: 0,
        severity: "danger",
        onDismiss: o[0] || (o[0] = (l) => N.value = "")
      }, {
        default: ve(() => [
          ee(g(e(N)), 1)
        ]),
        _: 1
      })) : k("", !0),
      e(O) && !e(E).length && !e(ue).length ? (s(), q(e(fe), {
        key: 1,
        label: "Loading…"
      })) : (s(), n(x, { key: 2 }, [
        e(_) === "pick" && !e($) ? (s(), n("div", Re, [
          c(e(K), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          o[7] || (o[7] = t("span", null, [
            t("strong", null, "KickSide works without an AI model, but it is better with one."),
            ee(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : k("", !0),
        e(_) === "pick" ? (s(), n("section", qe, [
          t("div", Ke, [
            (s(!0), n(x, null, oe(e(F), (l) => (s(), n("button", {
              key: l.id,
              type: "button",
              class: "ob-tile",
              onClick: (u) => e(z)(l)
            }, [
              t("span", Ye, [
                c(e(K), {
                  icon: l.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              t("span", He, g(l.title), 1),
              l.description ? (s(), n("span", Je, g(l.description), 1)) : k("", !0)
            ], 8, Oe))), 128))
          ]),
          t("div", Qe, [
            t("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[1] || (o[1] = (l) => e(D)("back", void 0))
            }, "‹ Back"),
            o[8] || (o[8] = t("span", { class: "ob-foot-sp" }, null, -1)),
            e(E).length ? (s(), n("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[2] || (o[2] = (l) => _.value = "review")
            }, "Skip — already connected")) : (s(), n("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: X
            }, "Skip for now"))
          ])
        ])) : e(_) === "connect" ? (s(), n("section", We, [
          e(b) ? (s(), n("div", Xe, [
            c(e(fe), {
              label: e(H) || "Connecting…"
            }, null, 8, ["label"]),
            o[9] || (o[9] = t("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (s(), n(x, { key: 1 }, [
            e(M) ? (s(), q(e(xe), {
              key: 0,
              modelValue: e(m),
              "onUpdate:modelValue": o[3] || (o[3] = (l) => he(m) ? m.value = l : null),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : k("", !0),
            e(le) ? (s(), q(Ne, {
              key: 1,
              "spec-key": e(Y).key,
              preset: e(B) || void 0,
              adapter: e(L) || void 0,
              mode: "create",
              profile: e(f),
              saving: e(b),
              onSave: e(G),
              onCancel: e(I)
            }, null, 8, ["spec-key", "preset", "adapter", "profile", "saving", "onSave", "onCancel"])) : (s(), q(Te, {
              key: 2,
              tag: e(te),
              mode: "create",
              profile: e(f),
              preset: e(B) || void 0,
              adapter: e(L) || void 0,
              saving: e(b),
              onSave: e(G),
              onCancel: e(I)
            }, null, 8, ["tag", "profile", "preset", "adapter", "saving", "onSave", "onCancel"])),
            e(V) ? (s(), n("div", Ze, [
              c(e(K), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              t("span", null, g(e(V)), 1),
              e(y) ? (s(), n("a", {
                key: 0,
                class: "ob-billing-link",
                href: e(y),
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, eo)) : k("", !0)
            ])) : k("", !0)
          ], 64))
        ])) : v.value ? (s(), n("section", oo, [
          t("h3", so, "Configure " + g(v.value.title || v.value.name), 1),
          c(De, {
            "aria-label": `Configure ${v.value.title || v.value.name}`,
            model: v.value,
            profiles: e(E),
            saving: e(A),
            onSave: Q,
            onCancel: o[4] || (o[4] = (l) => v.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (s(), n("section", to, [
          e(V) ? (s(), n("div", lo, [
            c(e(K), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            t("span", null, g(e(V)), 1),
            e(y) ? (s(), n("a", {
              key: 0,
              class: "ob-billing-link",
              href: e(y),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, no)) : k("", !0)
          ])) : k("", !0),
          t("div", ao, [
            t("div", io, [
              o[11] || (o[11] = t("span", null, "Connected", -1)),
              c(e(me), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: e(A),
                onClick: e(ne)
              }, {
                default: ve(() => [...o[10] || (o[10] = [
                  ee("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            t("div", ro, [
              (s(!0), n(x, null, oe(e(E), (l) => (s(), n("div", {
                key: l.id,
                class: "ob-prov"
              }, [
                c(e(Le), {
                  icon: e(se).providerIcon(l.provider_id, l.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                t("div", uo, [
                  t("div", co, g(l.name), 1),
                  t("div", vo, g(e(Ee)(l)), 1)
                ]),
                t("span", {
                  class: Ce(["ob-dot", e(Be)(l.status)]),
                  title: e(Ae)(l.status)
                }, null, 10, po)
              ]))), 128))
            ])
          ]),
          e(h).length ? (s(), n("div", fo, [
            o[12] || (o[12] = t("div", { class: "ob-block-head" }, [
              t("span", null, "Model settings")
            ], -1)),
            c(e(be), {
              "model-value": "",
              options: J(e(h)),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": R
            }, null, 8, ["options"])
          ])) : k("", !0),
          e(T).length ? (s(), n("div", bo, [
            o[14] || (o[14] = t("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            c(e(me), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: e(A),
              onClick: o[5] || (o[5] = (l) => e(ie)(!0))
            }, {
              default: ve(() => [...o[13] || (o[13] = [
                ee("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : k("", !0),
          (s(!0), n(x, null, oe(e(T), (l) => (s(), n("div", {
            key: l.key,
            class: "ob-block"
          }, [
            t("div", mo, [
              t("span", null, g(l.title), 1)
            ]),
            t("div", go, [
              (s(!0), n(x, null, oe(l.classes, (u) => (s(), n("div", {
                key: u.name,
                class: "ob-class",
                title: u.description || ""
              }, [
                t("div", _o, [
                  t("span", yo, [
                    c(e(K), {
                      icon: u.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  t("span", ho, g(u.title || u.name), 1)
                ]),
                c(e(be), {
                  "model-value": e(j)(u.name, l.models),
                  options: J(l.models),
                  placeholder: l.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${u.title || u.name}`,
                  "onUpdate:modelValue": (a) => e(ae)(u.name, a)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, ko))), 128))
            ])
          ]))), 128)),
          t("div", Co, [
            t("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: o[6] || (o[6] = (l) => e(D)("back", void 0))
            }, "‹ Back"),
            o[15] || (o[15] = t("span", { class: "ob-foot-sp" }, null, -1)),
            e($) ? (s(), n("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: e(A),
              onClick: W
            }, "Continue ›", 8, wo)) : (s(), n("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: X
            }, "Skip for now"))
          ])
        ]))
      ], 64))
    ]));
  }
});
export {
  Do as default
};
//# sourceMappingURL=ModelSetup-BTlovrZQ.js.map
