import { ref as T, computed as b, defineComponent as Ee, onMounted as Te, openBlock as a, createElementBlock as r, unref as e, createBlock as Z, withCtx as ke, createTextVNode as ce, toDisplayString as M, createCommentVNode as S, Fragment as Y, createVNode as h, createElementVNode as l, renderList as de, isRef as Ae, normalizeClass as De } from "vue";
import { Icon as ee } from "@iconify/vue";
import { o as Be } from "./wc-runtime-DYOSFvWw.js";
import { u as Ve, m as Ie, q as Ne, j as xe, k as he, l as Ue, n as Le, p as ze, a as Ge, b as Oe, _ as _e } from "./useModelsApi-CGaJqVLu.js";
import { e as je, d as qe, i as Re, f as He, c as Ke, a as Ce, _ as We } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-Bp65wQ0Y.js";
const Ye = () => Be();
function we(o) {
  return ["embed", "embedding", "embeddings"].includes(o.toLowerCase());
}
function Me(o) {
  return (o.capabilities ?? []).some(we);
}
function Je(o) {
  if (o.enabled === !1) return !1;
  const v = o.capabilities ?? [];
  if (o.source !== "discovered")
    return !v.length || !v.every(we);
  const p = v.map((k) => k.toLowerCase());
  return p.includes("generate") || p.includes("tool_use") && !Me(o);
}
const Qe = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
function ue(o) {
  const v = o.pricing, p = Number(v?.completion ?? v?.output ?? v?.prompt ?? 0);
  if (Number.isFinite(p) && p > 0) return p;
  if (o.max_tokens != null) return o.max_tokens / 1e6;
}
function ye(o, v) {
  return o == null ? v == null ? 0 : -1 : v == null ? 1 : o - v;
}
function Xe(o, v, p) {
  return {
    name: o.name,
    title: o.title || o.name,
    description: o.description || "",
    provider_id: o.provider_id,
    provider_profile_id: o.provider_profile_id || void 0,
    provider_model: o.provider_model || o.name,
    capabilities: [...o.capabilities ?? []],
    classes: v,
    priority: p,
    pricing: o.pricing ?? {},
    options: o.options ?? {},
    metadata: o.metadata ?? {},
    source: o.source === "registry" ? "overlay" : o.source || "overlay"
  };
}
function Ze() {
  const o = Ve(), { adapters: v, presets: p, profiles: k, models: A, classes: $, loading: J, saving: ve, error: F } = o, L = Ie(() => v.value, () => k.value), z = (t) => L.adapterFor(t.provider_id)?.curated_catalog === !0, D = T("pick"), B = T(null), V = T(""), N = T(""), C = T(""), P = T(!1), E = T(null), x = b(() => k.value.find((t) => t.id === E.value?.id) ?? null), Q = T(!1), fe = b(() => p.value.filter((t) => t.onboarding !== !1)), U = b(() => L.adapterFor(B.value?.provider_id)), G = b(() => je(B.value, U.value)), te = b(() => qe(G.value)), O = b(() => Re(G.value)), oe = b(() => U.value?.generation_check === !0), j = b(() => A.value.filter(Je)), ne = b(() => A.value.filter((t) => t.enabled !== !1 && Me(t))), se = b(() => A.value.filter((t) => t.source === "discovered")), q = b(() => $.value.filter((t) => t.declared && t.capability !== "embed")), ae = b(() => $.value.filter((t) => t.declared && t.capability === "embed")), le = b(() => [
    { key: "generate", title: "Default model per capability", classes: q.value, models: j.value },
    { key: "embed", title: "Embeddings", classes: ae.value, models: ne.value }
  ].filter((t) => t.classes.length)), pe = b(() => o.readiness.value?.fast ?? null), be = b(() => o.readiness.value?.ready === !0);
  function R(t) {
    return $.value.find((s) => s.name === t)?.models?.[0]?.name ?? "";
  }
  function _(t, s) {
    const c = R(t);
    return s.some((d) => d.name === c) ? c : "";
  }
  function H(t, s, c = "") {
    const d = Ne(t, s, c);
    N.value = d.message, C.value = d.errorType === "insufficient_credits" ? d.billingUrl ?? "" : "", F.value = "";
  }
  function ie() {
    B.value = null, V.value = "", N.value = "", C.value = "", D.value = "pick";
  }
  function me(t) {
    Q.value = !1, B.value = t, (E.value?.preset !== t.id || !x.value) && (E.value = null), N.value = "", C.value = "", D.value = "connect";
  }
  function re() {
    k.value.length ? D.value = "review" : ie();
  }
  async function X(t) {
    const s = /* @__PURE__ */ new Map();
    for (const u of t) u.model && s.set(u.cls, u.model);
    if (!s.size) return;
    const c = new Set(s.keys()), d = /* @__PURE__ */ new Map();
    for (const u of A.value) {
      const g = new Set(u.class ?? []);
      for (const w of c) g.delete(w);
      d.set(u.name, g);
    }
    for (const [u, g] of s) d.get(g)?.add(u);
    const f = new Set(s.values()), m = [];
    for (const u of A.value) {
      const g = new Set(u.class ?? []), w = d.get(u.name);
      g.size === w.size && [...w].every((W) => g.has(W)) || m.push(Xe(u, [...w], f.has(u.name) ? 1e3 : Number(u.priority ?? 10)));
    }
    m.length && (await o.saveCards(m), await o.loadClasses());
  }
  async function I(t, s) {
    s && await X([{ cls: t, model: s }]);
  }
  function n() {
    const t = j.value.filter((c) => !Qe.test(c.name)), s = t.filter(z);
    return s.length ? s : t.length ? t : j.value;
  }
  function i(t) {
    const s = /* @__PURE__ */ new Map(), c = n();
    if (!c.length || !t.length) return s;
    const d = [...c].sort((m, u) => ye(ue(m), ue(u))), f = d.length - 1;
    return t.forEach((m, u) => {
      const g = c.filter((W) => (W.class ?? []).includes(m.name)).sort((W, ge) => ye(ue(ge), ue(W)));
      if (g.length) {
        s.set(m.name, g[0].name);
        return;
      }
      const w = t.length <= 1 ? f : Math.round(u * f / (t.length - 1));
      s.set(m.name, d[Math.min(w, f)].name);
    }), s;
  }
  function y() {
    return [...ne.value].sort((s, c) => (z(c) ? 1 : 0) - (z(s) ? 1 : 0) || ye(c.dimensions, s.dimensions))[0]?.name || "";
  }
  async function K(t = !1) {
    const s = [], c = i(q.value);
    for (const f of q.value) {
      if (!t && R(f.name)) continue;
      const m = c.get(f.name);
      m && s.push({ cls: f.name, model: m });
    }
    const d = y();
    for (const f of ae.value)
      !t && R(f.name) || d && s.push({ cls: f.name, model: d });
    await X(s);
  }
  async function Se(t, s) {
    const c = x.value;
    if (!c) {
      const u = await o.createProfile(t, s);
      if (!u) return null;
      const { profile: g, check: w } = u, ge = w?.success === !1 || g.status === "unhealthy" ? { message: g.message || "Connection test failed.", errorType: w?.error_type } : void 0;
      return { profile: g, failure: ge };
    }
    if (!await o.saveProfile("edit", c.id, t)) return null;
    const d = await o.testProfile(c.id, s), f = k.value.find((u) => u.id === c.id);
    if (!f) return null;
    const m = d.ok ? void 0 : { message: d.message, errorType: d.errorType };
    return { profile: f, failure: m };
  }
  async function $e(t) {
    if (!P.value) {
      P.value = !0, N.value = "", C.value = "";
      try {
        V.value = "Saving and testing the connection…";
        const s = await Se({ ...t, enabled: !0 }, oe.value && Q.value);
        if (!s) {
          H(F.value || "Could not save the connection.");
          return;
        }
        const { profile: c, failure: d } = s;
        if (d)
          E.value = { id: c.id, preset: B.value?.id ?? "" }, H(d.message, d.errorType, c.provider_id);
        else {
          E.value = null, V.value = "Importing models…";
          const f = await o.discover(c.id);
          await o.loadClasses(), f.ok ? (V.value = "Selecting sensible defaults…", await K(!1)) : H(f.message, f.errorType, c.provider_id);
        }
        D.value = "review";
      } finally {
        P.value = !1, V.value = "";
      }
    }
  }
  async function Fe(t) {
    return await o.saveCard(t) ? (await o.loadClasses(), await K(!1), !0) : !1;
  }
  async function Pe() {
    await Promise.all([o.load(), o.loadClasses()]), D.value = k.value.length ? "review" : "pick", k.value.length && j.value.length && q.value.every((t) => !R(t.name)) && await K(!1);
  }
  return {
    adapters: v,
    profiles: k,
    models: A,
    classes: $,
    loading: J,
    saving: ve,
    error: F,
    lookups: L,
    stage: D,
    selectedPreset: B,
    selectedAdapter: U,
    selectedEditorTag: G,
    spec: te,
    useBuiltInEditor: O,
    connectMessage: V,
    failedProfile: x,
    connectFail: N,
    connectBillingUrl: C,
    busy: P,
    generationCheck: Q,
    offersGenerationCheck: oe,
    onboardingPresets: fe,
    discoveredModels: se,
    sections: le,
    configuredFastModel: pe,
    ready: be,
    selectedModelFor: _,
    goPick: ie,
    pickPreset: me,
    cancelConnect: re,
    setClassModel: I,
    autoSelectDefaults: K,
    connect: $e,
    saveDiscoveredModel: Fe,
    load: Pe
  };
}
const et = { class: "ob" }, tt = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, ot = {
  key: 1,
  class: "ob-stage"
}, nt = { class: "ob-grid" }, st = ["onClick"], at = { class: "ob-tile-ico" }, lt = { class: "ob-tile-name" }, it = {
  key: 0,
  class: "ob-tile-desc"
}, rt = { class: "ob-foot" }, ct = {
  key: 2,
  class: "ob-stage"
}, dt = {
  key: 0,
  class: "ob-connecting"
}, ut = {
  key: 3,
  class: "ob-result fail"
}, vt = ["href"], ft = {
  key: 3,
  class: "ob-stage"
}, pt = { class: "km-editor-head-title" }, bt = {
  key: 4,
  class: "ob-stage"
}, mt = {
  key: 0,
  class: "ob-result fail"
}, gt = ["href"], kt = { class: "ob-block" }, yt = { class: "ob-block-head" }, ht = { class: "ob-providers" }, _t = { class: "ob-prov-body" }, Ct = { class: "ob-prov-name" }, wt = { class: "ob-prov-sub" }, Mt = ["title"], St = {
  key: 1,
  class: "ob-block"
}, $t = {
  key: 2,
  class: "ob-autobar"
}, Ft = { class: "ob-block-head" }, Pt = { class: "ob-classes" }, Et = ["title"], Tt = { class: "ob-class-top" }, At = { class: "ob-class-ico" }, Dt = { class: "ob-class-name" }, Bt = { class: "ob-foot" }, Vt = ["disabled"], zt = /* @__PURE__ */ Ee({
  __name: "ModelSetup",
  setup(o) {
    const v = Ye(), {
      profiles: p,
      failedProfile: k,
      loading: A,
      saving: $,
      error: J,
      lookups: ve,
      stage: F,
      selectedPreset: L,
      selectedAdapter: z,
      selectedEditorTag: D,
      spec: B,
      useBuiltInEditor: V,
      connectMessage: N,
      connectFail: C,
      connectBillingUrl: P,
      busy: E,
      generationCheck: x,
      offersGenerationCheck: Q,
      onboardingPresets: fe,
      discoveredModels: U,
      sections: G,
      configuredFastModel: te,
      ready: O,
      selectedModelFor: oe,
      goPick: j,
      pickPreset: ne,
      cancelConnect: se,
      setClassModel: q,
      autoSelectDefaults: ae,
      connect: le,
      saveDiscoveredModel: pe,
      load: be,
      models: R
    } = Ze(), _ = T(null);
    function H(I) {
      return I.map((n) => ({ label: n.title || n.name, value: n.name }));
    }
    function ie(I) {
      _.value = U.value.find((n) => n.name === I) ?? null;
    }
    async function me(I) {
      await pe(I) && (_.value = null);
    }
    function re() {
      v("done", {
        status: O.value ? "completed" : "skipped",
        model_configured: O.value,
        ...te.value ? { model: te.value } : {}
      });
    }
    function X() {
      re();
    }
    return Te(be), (I, n) => (a(), r("div", et, [
      e(J) && e(F) !== "connect" ? (a(), Z(e(xe), {
        key: 0,
        severity: "danger",
        onDismiss: n[0] || (n[0] = (i) => J.value = "")
      }, {
        default: ke(() => [
          ce(M(e(J)), 1)
        ]),
        _: 1
      })) : S("", !0),
      e(A) && !e(p).length && !e(R).length ? (a(), Z(e(he), {
        key: 1,
        label: "Loading…"
      })) : (a(), r(Y, { key: 2 }, [
        e(F) === "pick" && !e(O) ? (a(), r("div", tt, [
          h(e(ee), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          n[7] || (n[7] = l("span", null, [
            l("strong", null, "KickSide works without an AI model, but it is better with one."),
            ce(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : S("", !0),
        e(F) === "pick" ? (a(), r("section", ot, [
          l("div", nt, [
            (a(!0), r(Y, null, de(e(fe), (i) => (a(), r("button", {
              key: i.id,
              type: "button",
              class: "ob-tile",
              onClick: (y) => e(ne)(i)
            }, [
              l("span", at, [
                h(e(ee), {
                  icon: i.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", lt, M(i.title), 1),
              i.description ? (a(), r("span", it, M(i.description), 1)) : S("", !0)
            ], 8, st))), 128))
          ]),
          l("div", rt, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: n[1] || (n[1] = (i) => e(v)("back", void 0))
            }, "‹ Back"),
            n[8] || (n[8] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(p).length ? (a(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: n[2] || (n[2] = (i) => F.value = "review")
            }, "Skip — already connected")) : (a(), r("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: X
            }, "Skip for now"))
          ])
        ])) : e(F) === "connect" ? (a(), r("section", ct, [
          e(E) ? (a(), r("div", dt, [
            h(e(he), {
              label: e(N) || "Connecting…"
            }, null, 8, ["label"]),
            n[9] || (n[9] = l("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (a(), r(Y, { key: 1 }, [
            e(Q) ? (a(), Z(e(He), {
              key: 0,
              modelValue: e(x),
              "onUpdate:modelValue": n[3] || (n[3] = (i) => Ae(x) ? x.value = i : null),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : S("", !0),
            e(V) ? (a(), Z(Ke, {
              key: 1,
              "spec-key": e(B).key,
              preset: e(L) || void 0,
              adapter: e(z) || void 0,
              mode: "create",
              profile: e(k),
              saving: e(E),
              onSave: e(le),
              onCancel: e(se)
            }, null, 8, ["spec-key", "preset", "adapter", "profile", "saving", "onSave", "onCancel"])) : (a(), Z(Ue, {
              key: 2,
              tag: e(D),
              mode: "create",
              profile: e(k),
              preset: e(L) || void 0,
              adapter: e(z) || void 0,
              saving: e(E),
              onSave: e(le),
              onCancel: e(se)
            }, null, 8, ["tag", "profile", "preset", "adapter", "saving", "onSave", "onCancel"])),
            e(C) ? (a(), r("div", ut, [
              h(e(ee), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              l("span", null, M(e(C)), 1),
              e(P) ? (a(), r("a", {
                key: 0,
                class: "ob-billing-link",
                href: e(P),
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, vt)) : S("", !0)
            ])) : S("", !0)
          ], 64))
        ])) : _.value ? (a(), r("section", ft, [
          l("h3", pt, "Configure " + M(_.value.title || _.value.name), 1),
          h(Le, {
            "aria-label": `Configure ${_.value.title || _.value.name}`,
            model: _.value,
            profiles: e(p),
            saving: e($),
            onSave: me,
            onCancel: n[4] || (n[4] = (i) => _.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (a(), r("section", bt, [
          e(C) ? (a(), r("div", mt, [
            h(e(ee), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            l("span", null, M(e(C)), 1),
            e(P) ? (a(), r("a", {
              key: 0,
              class: "ob-billing-link",
              href: e(P),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, gt)) : S("", !0)
          ])) : S("", !0),
          l("div", kt, [
            l("div", yt, [
              n[11] || (n[11] = l("span", null, "Connected", -1)),
              h(e(Ce), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: e($),
                onClick: e(j)
              }, {
                default: ke(() => [...n[10] || (n[10] = [
                  ce("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            l("div", ht, [
              (a(!0), r(Y, null, de(e(p), (i) => (a(), r("div", {
                key: i.id,
                class: "ob-prov"
              }, [
                h(e(We), {
                  icon: e(ve).providerIcon(i.provider_id, i.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                l("div", _t, [
                  l("div", Ct, M(i.name), 1),
                  l("div", wt, M(e(ze)(i)), 1)
                ]),
                l("span", {
                  class: De(["ob-dot", e(Oe)(i.status)]),
                  title: e(Ge)(i.status)
                }, null, 10, Mt)
              ]))), 128))
            ])
          ]),
          e(U).length ? (a(), r("div", St, [
            n[12] || (n[12] = l("div", { class: "ob-block-head" }, [
              l("span", null, "Model settings")
            ], -1)),
            h(e(_e), {
              "model-value": "",
              options: H(e(U)),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": ie
            }, null, 8, ["options"])
          ])) : S("", !0),
          e(G).length ? (a(), r("div", $t, [
            n[14] || (n[14] = l("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            h(e(Ce), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: e($),
              onClick: n[5] || (n[5] = (i) => e(ae)(!0))
            }, {
              default: ke(() => [...n[13] || (n[13] = [
                ce("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : S("", !0),
          (a(!0), r(Y, null, de(e(G), (i) => (a(), r("div", {
            key: i.key,
            class: "ob-block"
          }, [
            l("div", Ft, [
              l("span", null, M(i.title), 1)
            ]),
            l("div", Pt, [
              (a(!0), r(Y, null, de(i.classes, (y) => (a(), r("div", {
                key: y.name,
                class: "ob-class",
                title: y.description || ""
              }, [
                l("div", Tt, [
                  l("span", At, [
                    h(e(ee), {
                      icon: y.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("span", Dt, M(y.title || y.name), 1)
                ]),
                h(e(_e), {
                  "model-value": e(oe)(y.name, i.models),
                  options: H(i.models),
                  placeholder: i.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${y.title || y.name}`,
                  "onUpdate:modelValue": (K) => e(q)(y.name, K)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, Et))), 128))
            ])
          ]))), 128)),
          l("div", Bt, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: n[6] || (n[6] = (i) => e(v)("back", void 0))
            }, "‹ Back"),
            n[15] || (n[15] = l("span", { class: "ob-foot-sp" }, null, -1)),
            e(O) ? (a(), r("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: e($),
              onClick: re
            }, "Continue ›", 8, Vt)) : (a(), r("button", {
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
  zt as default
};
//# sourceMappingURL=ModelSetup-DMtM2Yzd.js.map
