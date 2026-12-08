import { defineComponent as Oe, ref as $, computed as p, onMounted as Be, openBlock as n, createElementBlock as i, unref as s, createBlock as x, withCtx as oe, createTextVNode as H, toDisplayString as y, createCommentVNode as h, Fragment as F, createVNode as m, createElementVNode as l, renderList as K, normalizeClass as Le } from "vue";
import { Icon as D } from "@iconify/vue";
import { o as Ue } from "./wc-runtime-DYOSFvWw.js";
import { u as ze, j as Re, k as be, l as Ge, n as je, p as qe, a as He, b as Ke, _ as ge, m as We, q as Ye } from "./useModelsApi-CZQmNrX-.js";
import { d as Je, i as Qe, e as Xe, c as Ze, a as _e, _ as et } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-CXW3wYHb.js";
const tt = () => Ue();
function ke(b) {
  return ["embed", "embedding", "embeddings"].includes(b.toLowerCase());
}
function ye(b) {
  return (b.capabilities ?? []).some(ke);
}
function he(b) {
  if (b.enabled === !1) return !1;
  const C = b.capabilities ?? [];
  if (b.source !== "discovered")
    return !C.length || !C.every(ke);
  const v = C.map((E) => E.toLowerCase());
  return v.includes("generate") || v.includes("tool_use") && !ye(b);
}
function ot(b, C, v) {
  const E = b.filter((c) => c.enabled !== !1 && c.status !== "unhealthy");
  if (!E.length) return null;
  const O = v.find((c) => c.declared && c.name === "fast")?.models?.[0]?.name;
  if (!O) return null;
  const r = C.find((c) => c.name === O && he(c));
  if (!r) return null;
  const g = r.provider_profile_id ? E.find((c) => c.id === r.provider_profile_id) : E.find((c) => !!r.provider_id && c.provider_id === r.provider_id);
  return !g || r.provider_id && r.provider_id !== g.provider_id ? null : {
    class: "fast",
    model: r.name,
    title: r.title || r.name,
    provider_id: r.provider_id || g.provider_id
  };
}
const nt = { class: "ob" }, st = {
  key: 0,
  class: "ob-model-warning",
  role: "note"
}, lt = {
  key: 1,
  class: "ob-stage"
}, at = { class: "ob-grid" }, it = ["onClick"], rt = { class: "ob-tile-ico" }, dt = { class: "ob-tile-name" }, ut = {
  key: 0,
  class: "ob-tile-desc"
}, ct = { class: "ob-foot" }, vt = {
  key: 2,
  class: "ob-stage"
}, pt = {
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
}, yt = ["href"], ht = { class: "ob-block" }, Ct = { class: "ob-block-head" }, wt = { class: "ob-providers" }, Mt = { class: "ob-prov-body" }, St = { class: "ob-prov-name" }, $t = { class: "ob-prov-sub" }, Et = ["title"], Pt = {
  key: 1,
  class: "ob-block"
}, At = {
  key: 2,
  class: "ob-autobar"
}, It = { class: "ob-block-head" }, Vt = { class: "ob-classes" }, Ft = ["title"], Nt = { class: "ob-class-top" }, Tt = { class: "ob-class-ico" }, xt = { class: "ob-class-name" }, Dt = { class: "ob-foot" }, Ot = ["disabled"], Bt = "kickside-model-provider-openai-compatible", Lt = "wippy.llm.openai_compat:provider", qt = /* @__PURE__ */ Oe({
  __name: "Onboard",
  setup(b) {
    const C = tt(), v = ze(), { adapters: E, presets: O, profiles: r, models: g, classes: c, loading: Ce, saving: B, error: N } = v, ne = We(() => E.value, () => r.value), _ = $("pick"), A = $(null), w = $(null), I = $(""), M = $(""), S = $(""), V = $(!1), we = p(() => O.value.filter((t) => t.onboarding !== !1)), se = p(() => A.value?.provider_id || Lt), L = $(!1), le = p(() => ["wippy.llm.claude:provider", "wippy.llm.google.generative_ai:provider"].includes(se.value)), W = p(() => ne.adapterFor(se.value)), Y = p(
      () => A.value?.profile_editor_tag || W.value?.profile_editor_tag || Bt
    ), Me = p(() => Je(Y.value)), Se = p(() => Qe(Y.value)), U = p(() => g.value.filter(he)), ae = p(() => g.value.filter((t) => t.enabled !== !1 && ye(t))), J = p(() => g.value.filter((t) => t.source === "discovered")), z = p(() => c.value.filter((t) => t.declared && t.capability !== "embed")), ie = p(() => c.value.filter((t) => t.declared && t.capability === "embed"));
    function R(t) {
      return c.value.find((e) => e.name === t)?.models?.[0]?.name ?? "";
    }
    function $e(t, e) {
      const o = R(t);
      return e.some((a) => a.name === o) ? o : "";
    }
    function re(t) {
      return t.map((e) => ({ label: e.title || e.name, value: e.name }));
    }
    function Ee(t) {
      w.value = J.value.find((e) => e.name === t) ?? null;
    }
    async function Pe(t) {
      await v.saveCard(t) && (await v.loadClasses(), await q(!1), w.value = null);
    }
    const de = p(() => [
      { key: "generate", title: "Default model per capability", classes: z.value, models: U.value },
      { key: "embed", title: "Embeddings", classes: ie.value, models: ae.value }
    ].filter((t) => t.classes.length)), Q = p(() => ot(r.value, g.value, c.value)), G = p(() => Q.value !== null);
    function ue() {
      C("done", {
        status: G.value ? "completed" : "skipped",
        model_configured: G.value,
        ...Q.value ? { model: Q.value } : {}
      });
    }
    function ce() {
      ue();
    }
    function X(t, e, o = "") {
      const a = Ye(t, e, o);
      M.value = a.message, S.value = a.errorType === "insufficient_credits" ? a.billingUrl ?? "" : "", N.value = "";
    }
    function ve() {
      A.value = null, I.value = "", M.value = "", S.value = "", _.value = "pick";
    }
    function Ae(t) {
      L.value = !1, A.value = t, M.value = "", S.value = "", _.value = "connect";
    }
    function pe() {
      r.value.length ? _.value = "review" : ve();
    }
    async function fe(t) {
      if (!V.value) {
        V.value = !0, M.value = "", S.value = "";
        try {
          I.value = "Saving and testing the connection…";
          const e = await v.createProfile({ ...t, enabled: !0 }, le.value && L.value);
          if (!e) {
            X(N.value || "Could not save the connection.");
            return;
          }
          const { profile: o, check: a } = e;
          if (a?.success === !1 || o.status === "unhealthy")
            X(o.message || "Connection test failed.", a?.error_type, o.provider_id);
          else {
            I.value = "Importing models…";
            const d = await v.discover(o.id);
            await v.loadClasses(), d.ok ? (I.value = "Selecting sensible defaults…", await q(!1)) : X(d.message, d.errorType, o.provider_id);
          }
          _.value = "review";
        } finally {
          V.value = !1, I.value = "";
        }
      }
    }
    function Ie(t, e, o) {
      return {
        name: t.name,
        title: t.title || t.name,
        description: t.description || "",
        provider_id: t.provider_id,
        provider_profile_id: t.provider_profile_id || void 0,
        provider_model: t.provider_model || t.name,
        capabilities: [...t.capabilities ?? []],
        classes: e,
        priority: o,
        pricing: t.pricing ?? {},
        options: t.options ?? {},
        metadata: t.metadata ?? {},
        source: t.source === "registry" ? "overlay" : t.source || "overlay"
      };
    }
    async function me(t) {
      const e = /* @__PURE__ */ new Map();
      for (const u of t) u.model && e.set(u.cls, u.model);
      if (!e.size) return;
      const o = new Set(e.keys()), a = /* @__PURE__ */ new Map();
      for (const u of g.value) {
        const k = new Set(u.class ?? []);
        for (const P of o) k.delete(P);
        a.set(u.name, k);
      }
      for (const [u, k] of e) a.get(k)?.add(u);
      const d = new Set(e.values()), f = [];
      for (const u of g.value) {
        const k = new Set(u.class ?? []), P = a.get(u.name);
        if (k.size === P.size && [...P].every((te) => k.has(te))) continue;
        const T = d.has(u.name) ? 1e3 : Number(u.priority ?? 10);
        f.push(Ie(u, [...P], T));
      }
      f.length && (await v.saveCards(f), await v.loadClasses());
    }
    async function Ve(t, e) {
      e && await me([{ cls: t, model: e }]);
    }
    const Fe = /* @__PURE__ */ new Set([
      "wippy.llm.openai:provider",
      "wippy.llm.claude:provider",
      "wippy.llm.google.generative_ai:provider",
      "wippy.llm.google.vertex:provider",
      "wippy.llm.bedrock:provider"
    ]);
    function Z(t) {
      return Fe.has(t.provider_id || "");
    }
    const Ne = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i;
    function j(t) {
      const e = t.pricing, o = Number(e?.completion ?? e?.output ?? e?.prompt ?? 0);
      if (Number.isFinite(o) && o > 0) return o;
      if (t.max_tokens != null) return t.max_tokens / 1e6;
    }
    function ee(t, e) {
      return t == null ? e == null ? 0 : -1 : e == null ? 1 : t - e;
    }
    function Te() {
      const t = U.value.filter((o) => !Ne.test(o.name)), e = t.filter(Z);
      return e.length ? e : t.length ? t : U.value;
    }
    function xe(t) {
      const e = /* @__PURE__ */ new Map(), o = Te();
      if (!o.length || !t.length) return e;
      const a = [...o].sort((f, u) => ee(j(f), j(u))), d = a.length - 1;
      return t.forEach((f, u) => {
        const k = o.filter((T) => (T.class ?? []).includes(f.name)).sort((T, te) => ee(j(te), j(T)));
        if (k.length) {
          e.set(f.name, k[0].name);
          return;
        }
        const P = t.length <= 1 ? d : Math.round(u * d / (t.length - 1));
        e.set(f.name, a[Math.min(P, d)].name);
      }), e;
    }
    function De() {
      return [...ae.value].sort((e, o) => (Z(o) ? 1 : 0) - (Z(e) ? 1 : 0) || ee(o.dimensions, e.dimensions))[0]?.name || "";
    }
    async function q(t = !1) {
      const e = [], o = xe(z.value);
      for (const d of z.value) {
        if (!t && R(d.name)) continue;
        const f = o.get(d.name);
        f && e.push({ cls: d.name, model: f });
      }
      const a = De();
      for (const d of ie.value)
        !t && R(d.name) || a && e.push({ cls: d.name, model: a });
      await me(e);
    }
    return Be(async () => {
      await Promise.all([v.load(), v.loadClasses()]), _.value = r.value.length ? "review" : "pick", r.value.length && U.value.length && z.value.every((t) => !R(t.name)) && await q(!1);
    }), (t, e) => (n(), i("div", nt, [
      s(N) && _.value !== "connect" ? (n(), x(s(Re), {
        key: 0,
        severity: "danger",
        onDismiss: e[0] || (e[0] = (o) => N.value = "")
      }, {
        default: oe(() => [
          H(y(s(N)), 1)
        ]),
        _: 1
      })) : h("", !0),
      s(Ce) && !s(r).length && !s(g).length ? (n(), x(s(be), {
        key: 1,
        label: "Loading…"
      })) : (n(), i(F, { key: 2 }, [
        _.value === "pick" && !G.value ? (n(), i("div", st, [
          m(s(D), {
            icon: "tabler:brain",
            "aria-hidden": "true"
          }),
          e[7] || (e[7] = l("span", null, [
            l("strong", null, "KickSide works without an AI model, but it is better with one."),
            H(" Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.")
          ], -1))
        ])) : h("", !0),
        _.value === "pick" ? (n(), i("section", lt, [
          l("div", at, [
            (n(!0), i(F, null, K(we.value, (o) => (n(), i("button", {
              key: o.id,
              type: "button",
              class: "ob-tile",
              onClick: (a) => Ae(o)
            }, [
              l("span", rt, [
                m(s(D), {
                  icon: o.icon || "tabler:plug",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", dt, y(o.title), 1),
              o.description ? (n(), i("span", ut, y(o.description), 1)) : h("", !0)
            ], 8, it))), 128))
          ]),
          l("div", ct, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: e[1] || (e[1] = (o) => s(C)("back", void 0))
            }, "‹ Back"),
            e[8] || (e[8] = l("span", { class: "ob-foot-sp" }, null, -1)),
            s(r).length ? (n(), i("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: e[2] || (e[2] = (o) => _.value = "review")
            }, "Skip — already connected")) : (n(), i("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: ce
            }, "Skip for now"))
          ])
        ])) : _.value === "connect" ? (n(), i("section", vt, [
          V.value ? (n(), i("div", pt, [
            m(s(be), {
              label: I.value || "Connecting…"
            }, null, 8, ["label"]),
            e[9] || (e[9] = l("p", { class: "ob-connecting-note" }, "Importing the provider's models — this can take up to a minute. Please don't close this.", -1))
          ])) : (n(), i(F, { key: 1 }, [
            le.value ? (n(), x(s(Xe), {
              key: 0,
              modelValue: L.value,
              "onUpdate:modelValue": e[3] || (e[3] = (o) => L.value = o),
              label: "Test generation with one output token (provider charges may apply)"
            }, null, 8, ["modelValue"])) : h("", !0),
            Se.value ? (n(), x(Ze, {
              key: 1,
              "spec-key": Me.value.key,
              preset: A.value || void 0,
              adapter: W.value || void 0,
              mode: "create",
              saving: V.value,
              onSave: fe,
              onCancel: pe
            }, null, 8, ["spec-key", "preset", "adapter", "saving"])) : (n(), x(Ge, {
              key: 2,
              tag: Y.value,
              mode: "create",
              preset: A.value || void 0,
              adapter: W.value || void 0,
              saving: V.value,
              onSave: fe,
              onCancel: pe
            }, null, 8, ["tag", "preset", "adapter", "saving"])),
            M.value ? (n(), i("div", ft, [
              m(s(D), {
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              }),
              l("span", null, y(M.value), 1),
              S.value ? (n(), i("a", {
                key: 0,
                class: "ob-billing-link",
                href: S.value,
                target: "_blank",
                rel: "noopener noreferrer"
              }, "Add credits", 8, mt)) : h("", !0)
            ])) : h("", !0)
          ], 64))
        ])) : w.value ? (n(), i("section", bt, [
          l("h3", gt, "Configure " + y(w.value.title || w.value.name), 1),
          m(je, {
            "aria-label": `Configure ${w.value.title || w.value.name}`,
            model: w.value,
            profiles: s(r),
            saving: s(B),
            onSave: Pe,
            onCancel: e[4] || (e[4] = (o) => w.value = null)
          }, null, 8, ["aria-label", "model", "profiles", "saving"])
        ])) : (n(), i("section", _t, [
          M.value ? (n(), i("div", kt, [
            m(s(D), {
              icon: "tabler:circle-x",
              "aria-hidden": "true"
            }),
            l("span", null, y(M.value), 1),
            S.value ? (n(), i("a", {
              key: 0,
              class: "ob-billing-link",
              href: S.value,
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Add credits", 8, yt)) : h("", !0)
          ])) : h("", !0),
          l("div", ht, [
            l("div", Ct, [
              e[11] || (e[11] = l("span", null, "Connected", -1)),
              m(s(_e), {
                variant: "soft",
                small: "",
                icon: "tabler:plus",
                disabled: s(B),
                onClick: ve
              }, {
                default: oe(() => [...e[10] || (e[10] = [
                  H("Add provider", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])
            ]),
            l("div", wt, [
              (n(!0), i(F, null, K(s(r), (o) => (n(), i("div", {
                key: o.id,
                class: "ob-prov"
              }, [
                m(s(et), {
                  icon: s(ne).providerIcon(o.provider_id, o.id),
                  size: "sm"
                }, null, 8, ["icon"]),
                l("div", Mt, [
                  l("div", St, y(o.name), 1),
                  l("div", $t, y(s(qe)(o)), 1)
                ]),
                l("span", {
                  class: Le(["ob-dot", s(Ke)(o.status)]),
                  title: s(He)(o.status)
                }, null, 10, Et)
              ]))), 128))
            ])
          ]),
          J.value.length ? (n(), i("div", Pt, [
            e[12] || (e[12] = l("div", { class: "ob-block-head" }, [
              l("span", null, "Model settings")
            ], -1)),
            m(s(ge), {
              "model-value": "",
              options: re(J.value),
              placeholder: "Choose a model to configure",
              "aria-label": "Model to configure",
              "onUpdate:modelValue": Ee
            }, null, 8, ["options"])
          ])) : h("", !0),
          de.value.length ? (n(), i("div", At, [
            e[14] || (e[14] = l("span", { class: "ob-auto-hint" }, "Defaults are picked for you — adjust any below.", -1)),
            m(s(_e), {
              variant: "soft",
              small: "",
              icon: "tabler:wand",
              disabled: s(B),
              onClick: e[5] || (e[5] = (o) => q(!0))
            }, {
              default: oe(() => [...e[13] || (e[13] = [
                H("Auto-select", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : h("", !0),
          (n(!0), i(F, null, K(de.value, (o) => (n(), i("div", {
            key: o.key,
            class: "ob-block"
          }, [
            l("div", It, [
              l("span", null, y(o.title), 1)
            ]),
            l("div", Vt, [
              (n(!0), i(F, null, K(o.classes, (a) => (n(), i("div", {
                key: a.name,
                class: "ob-class",
                title: a.description || ""
              }, [
                l("div", Nt, [
                  l("span", Tt, [
                    m(s(D), {
                      icon: a.icon || "tabler:layers-subtract",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("span", xt, y(a.title || a.name), 1)
                ]),
                m(s(ge), {
                  "model-value": $e(a.name, o.models),
                  options: re(o.models),
                  placeholder: o.models.length ? "Select a model" : "No models yet",
                  "aria-label": `Model for ${a.title || a.name}`,
                  "onUpdate:modelValue": (d) => Ve(a.name, d)
                }, null, 8, ["model-value", "options", "placeholder", "aria-label", "onUpdate:modelValue"])
              ], 8, Ft))), 128))
            ])
          ]))), 128)),
          l("div", Dt, [
            l("button", {
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: e[6] || (e[6] = (o) => s(C)("back", void 0))
            }, "‹ Back"),
            e[15] || (e[15] = l("span", { class: "ob-foot-sp" }, null, -1)),
            G.value ? (n(), i("button", {
              key: 0,
              type: "button",
              class: "ob-btn ob-primary",
              disabled: s(B),
              onClick: ue
            }, "Continue ›", 8, Ot)) : (n(), i("button", {
              key: 1,
              type: "button",
              class: "ob-btn ob-ghost",
              onClick: ce
            }, "Skip for now"))
          ])
        ]))
      ], 64))
    ]));
  }
});
export {
  qt as default
};
//# sourceMappingURL=Onboard-CRkRzs_Y.js.map
