import { j as ue, u as pe, m as ve, P as fe } from "./wc-runtime-BREvwtdZ.js";
import { defineComponent as ne, computed as G, openBlock as u, createElementBlock as p, withModifiers as P, Fragment as Q, createElementVNode as r, createTextVNode as D, toDisplayString as E, createCommentVNode as L, createVNode as c, unref as d, watch as X, onBeforeUnmount as me, ref as b, withDirectives as B, vModelText as _e, withCtx as q, normalizeClass as H, renderList as he, withKeys as te } from "vue";
import { s as O, v as J, _ as ge } from "./AgentForm.vue_vue_type_script_setup_true_lang-BX-vP35T.js";
import { s as be } from "./index-C6kCivCd.js";
import { on as ke, host as ye, api as K, loadByTagName as xe } from "@wippy-fe/proxy";
import { Icon as x } from "@iconify/vue";
import { e as I } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { l as Ce } from "./toolCatalog-W6OjlU7E.js";
const je = { key: 0 }, we = /* @__PURE__ */ ne({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(a) {
    const l = a, g = G(() => l.state.deletion_job === null || ["dead", "cancelled"].includes(l.state.deletion_job?.status || ""));
    return (f, s) => a.state.deleting_at ? (u(), p("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: s[1] || (s[1] = P(() => {
      }, ["stop"])),
      onKeydown: s[2] || (s[2] = P(() => {
      }, ["stop"]))
    }, [
      g.value ? (u(), p(Q, { key: 0 }, [
        r("span", null, [
          s[3] || (s[3] = D("Deletion failed", -1)),
          a.state.deletion_job?.last_error ? (u(), p("span", je, ": " + E(a.state.deletion_job.last_error), 1)) : L("", !0)
        ]),
        c(d(O), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: s[0] || (s[0] = P((i) => f.$emit("retry"), ["stop"]))
        })
      ], 64)) : (u(), p(Q, { key: 1 }, [
        c(d(be), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        s[4] || (s[4] = r("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : L("", !0);
  }
});
function M(a) {
  return !!a && typeof a == "object" && !Array.isArray(a);
}
function $e(a, l) {
  return a;
}
function Ee(a, l, g) {
  const f = M(a) ? a : {}, s = [
    f,
    M(f.data) ? f.data : null,
    M(f.payload) ? f.payload : null,
    M(f.detail) ? f.detail : null
  ].filter(Boolean);
  for (const i of s) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const w = String(i.component_id || ""), $ = String(f.topic || i.topic || "");
    if (!w && (!$.startsWith("component.") || $ === "component.")) continue;
    const C = w || l || $.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: C, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: C } : {
      event: "component.meta.changed",
      component_id: C,
      meta: $e(M(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function Se(a, l) {
  const g = Ee(a, l);
  return g && g.event !== "component.meta.changed" ? g : null;
}
function De(a, l, g, f) {
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function w(k, m) {
    const _ = a.value.find((j) => l(j) === k), o = i.get(k), v = m?.job_id || o?.state.deletion_job_id || _?.deletion_job_id, T = o ? o.state.deletion_job_id : _?.deleting_at ? _.deletion_job_id : void 0;
    if ((o || _?.deleting_at) && v === T || v && o?.superseded.has(v)) return;
    const y = {
      deleting_at: o?.state.deleting_at || _?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: v
    }, U = new Set(o?.superseded);
    for (const j of [o?.state.deletion_job_id, _?.deletion_job_id])
      j && j !== v && U.add(j);
    i.set(k, { state: y, superseded: U }), _ && (Object.assign(_, y), _.deletion_job = void 0);
  }
  const $ = X(() => a.value, (k, m = []) => {
    const _ = k.filter((o) => !s.has(l(o)));
    for (const o of m)
      s.has(l(o)) || _.some((v) => l(v) === l(o)) || o.deleting_at && f?.(l(o));
    if (_.length !== k.length) {
      a.value = _;
      return;
    }
    for (const o of k) {
      o.deleting_at && o.deletion_job === void 0 && !m.includes(o) && (o.deletion_job = null);
      const v = i.get(l(o));
      if (v) {
        const y = o.deletion_job_id;
        o.deleting_at && y && y !== v.state.deletion_job_id && !v.superseded.has(y) && (v.state.deletion_job_id && v.superseded.add(v.state.deletion_job_id), v.state.deletion_job_id = y), y !== v.state.deletion_job_id && (o.deletion_job = void 0), Object.assign(o, v.state);
      }
      const T = m.find((y) => l(y) === l(o));
      o.deletion_job === void 0 && T?.deletion_job_id === o.deletion_job_id && (o.deletion_job = T?.deletion_job);
    }
  }, { immediate: !0 }), C = ke("@message", (k) => {
    const m = Se(k);
    if (!m) return;
    const _ = a.value.find((o) => l(o) === m.component_id);
    m.event === "component.deleted" ? (_ && !s.has(m.component_id) && f?.(m.component_id), s.add(m.component_id), i.delete(m.component_id), a.value = a.value.filter((o) => l(o) !== m.component_id)) : _ && w(m.component_id, { job_id: m.deletion_job_id });
  });
  return me(() => {
    $(), typeof C == "function" && C();
  }), { acceptDeletion: w };
}
const Te = () => pe(), Le = () => ue();
function Ne() {
  let a = 0;
  return () => {
    const l = ++a;
    return () => l === a;
  };
}
const Re = { class: "kx" }, Pe = { class: "kx-head" }, Ae = { class: "kx-head-icon" }, Ie = { class: "kx-head-actions" }, Me = { class: "kx-count-muted" }, Oe = { class: "kx-search kx-search-bar" }, Ue = {
  key: 0,
  class: "kx-err"
}, Ve = {
  key: 1,
  class: "kx-err",
  role: "alert",
  "data-testid": "agent-options-error"
}, ze = {
  key: 2,
  class: "kx-err",
  role: "alert",
  "data-testid": "agent-link-error"
}, Be = { class: "kx-body" }, qe = {
  key: 0,
  class: "kx-loading"
}, He = {
  key: 1,
  class: "kx-empty"
}, Ke = { class: "kx-empty-ico" }, We = {
  key: 2,
  class: "kx-empty"
}, Fe = {
  key: 3,
  class: "kx-grid"
}, Je = ["onClick", "onKeydown"], Ge = { class: "kx-card-head" }, Qe = { class: "kx-ficon" }, Xe = { class: "kx-card-id" }, Ye = { class: "kx-card-name" }, Ze = {
  key: 0,
  class: "kx-card-meta"
}, et = { class: "kx-model" }, tt = { class: "kx-cut" }, nt = {
  key: 1,
  class: "kx-card-meta"
}, ot = {
  class: "kx-model kx-model-missing",
  "data-testid": "agent-model-missing"
}, st = { class: "kx-card-desc" }, at = ["disabled", "onClick", "title"], it = /* @__PURE__ */ ne({
  __name: "agents",
  setup(a) {
    const l = b(!1), g = b(""), f = b(""), s = b([]), i = b(""), w = b([]), $ = b([]), C = b([]), k = Le(), m = Te();
    function _(e) {
      return e && e.charAt(0).toUpperCase() + e.slice(1);
    }
    function o(e) {
      return e ? e.startsWith("class:") ? _(e.slice(6)) : C.value.find((t) => t.name === e)?.title || e : "";
    }
    function v(e) {
      return !!e && e.startsWith("class:");
    }
    const T = G(() => {
      const e = i.value.trim().toLowerCase();
      return e ? s.value.filter(
        (t) => (t.title || "").toLowerCase().includes(e) || (t.description || "").toLowerCase().includes(e)
      ) : s.value;
    }), y = b(!1), U = Ne();
    async function j() {
      const e = U();
      l.value = !0, g.value = "";
      try {
        const { data: t } = await K.get("/api/v1/user-agents");
        if (!t?.success) throw new Error(t?.error || "failed to load agents");
        e() && (s.value = t.agents || [], y.value = !0);
      } catch (t) {
        e() && (g.value = I(t, "could not load agents"));
      } finally {
        e() && (l.value = !1);
      }
    }
    function W(e) {
      return e?.response?.status === 404;
    }
    async function oe() {
      f.value = "";
      const e = [];
      try {
        const { data: t } = await K.get("/api/v1/agents/traits");
        if (t?.success === !1 && t?.error) throw new Error(String(t.error));
        w.value = t?.success ? t.traits || [] : [];
      } catch (t) {
        w.value = [], W(t) || e.push(I(t, "could not load capabilities"));
      }
      try {
        $.value = await Ce();
      } catch (t) {
        $.value = [], W(t) || e.push(I(t, "could not load tools"));
      }
      try {
        const { data: t } = await K.get("/api/v1/models/list?capability=generate", { headers: { "Cache-Control": "no-cache", Pragma: "no-cache" } });
        if (t?.success === !1 && t?.error) throw new Error(String(t.error));
        C.value = t?.success ? t.models || [] : [];
      } catch (t) {
        C.value = [], W(t) || e.push(I(t, "could not load models"));
      }
      e.length && (f.value = e[0]);
    }
    function se(e) {
      e.start_token && k("kickside-chat-open", { kind: "start", startToken: e.start_token });
    }
    const S = b(!1), N = b(null);
    function ae() {
      N.value = null, S.value = !0;
    }
    function V(e) {
      N.value = e.id, S.value = !0, k("navigate", { path: e.id });
    }
    function Y() {
      S.value = !1, Z.value && k("navigate", { path: "" });
    }
    function ie() {
      Y(), j();
    }
    const Z = G(() => {
      const e = (m.value.route ?? "").replace(/^\/+|\/+$/g, "");
      try {
        return decodeURIComponent(e);
      } catch {
        return e;
      }
    }), z = b("");
    X([Z, y], ([e, t]) => {
      if (z.value = "", !t) return;
      if (!e) {
        N.value && (S.value = !1);
        return;
      }
      if (S.value && N.value === e) return;
      if (!s.value.find((h) => h.id === e && !h.deleting_at)) {
        S.value = !1, z.value = "This agent does not exist, or you cannot open it.";
        return;
      }
      N.value = e, S.value = !0;
    }, { immediate: !0 });
    async function ee(e) {
      if (await ye.confirm({
        header: "Delete agent",
        message: `Delete “${e.title || "(untitled)"}”? This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      })) {
        g.value = "";
        try {
          const { data: n } = await K.delete(`/api/v1/user-agents/${encodeURIComponent(e.id)}`);
          if (!n?.success) throw new Error(n?.error || "delete failed");
          ce(e.id, n), await j();
        } catch (n) {
          g.value = I(n, "delete failed");
        }
      }
    }
    const A = b(!1), F = b(null), R = b(null);
    function le(e) {
      F.value = e, A.value = !0;
    }
    function re() {
      A.value = !1, F.value = null;
    }
    async function de() {
      const e = F.value;
      if (!R.value || !e) return;
      if (R.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await xe("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const t = document.createElement("kickside-share");
      t.setAttribute("config", JSON.stringify({
        resource_id: e.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(e.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(e.id)}`,
        title: e.title || ""
      })), t.style.display = "block", t.addEventListener("close", re), R.value.appendChild(t);
    }
    X([A, R], async () => {
      A.value && R.value && await de();
    }), ve(async () => {
      await Promise.all([j(), oe()]);
    });
    const { acceptDeletion: ce } = De(s, (e) => e.id, void 0, j);
    return (e, t) => (u(), p("div", Re, [
      r("header", Pe, [
        r("div", Ae, [
          c(d(x), {
            icon: "tabler:robot",
            "aria-hidden": "true"
          })
        ]),
        t[2] || (t[2] = r("div", { class: "kx-head-text" }, [
          r("h1", { class: "kx-title" }, "Agents"),
          r("p", { class: "kx-head-sub" }, "Configured assistants — a model, a prompt, and the capabilities and tools they use.")
        ], -1)),
        r("div", Ie, [
          r("span", Me, [
            c(d(x), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            }),
            D(" " + E(s.value.length) + " agent" + E(s.value.length !== 1 ? "s" : ""), 1)
          ]),
          r("div", Oe, [
            c(d(x), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            B(r("input", {
              "onUpdate:modelValue": t[0] || (t[0] = (n) => i.value = n),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search agents…"
            }, null, 512), [
              [_e, i.value]
            ])
          ]),
          c(d(O), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: ae
          }, {
            icon: q(({ class: n }) => [
              c(d(x), {
                icon: "tabler:plus",
                class: H(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ]),
      g.value ? (u(), p("div", Ue, E(g.value), 1)) : L("", !0),
      f.value && !g.value ? (u(), p("div", Ve, E(f.value), 1)) : L("", !0),
      z.value ? (u(), p("div", ze, E(z.value), 1)) : L("", !0),
      r("div", Be, [
        l.value && !s.value.length ? (u(), p("div", qe, [
          c(d(x), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          t[3] || (t[3] = D(" Loading… ", -1))
        ])) : s.value.length ? T.value.length ? (u(), p("div", Fe, [
          (u(!0), p(Q, null, he(T.value, (n) => (u(), p("div", {
            key: n.id,
            class: "kx-card kx-focus-halo",
            tabindex: "0",
            onClick: (h) => !n.deleting_at && V(n),
            onKeydown: [
              te((h) => !n.deleting_at && V(n), ["enter"]),
              te(P((h) => !n.deleting_at && V(n), ["prevent"]), ["space"])
            ]
          }, [
            c(we, {
              state: n,
              onRetry: (h) => ee(n)
            }, null, 8, ["state", "onRetry"]),
            r("div", Ge, [
              r("span", Qe, [
                c(d(x), {
                  icon: n.icon || "tabler:robot",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              r("div", Xe, [
                B((u(), p("div", Ye, [
                  D(E(n.title || "(untitled)"), 1)
                ])), [
                  [d(J)]
                ]),
                n.model ? (u(), p("div", Ze, [
                  r("span", et, [
                    c(d(x), {
                      icon: v(n.model) ? "tabler:category" : "tabler:cpu",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    B((u(), p("span", tt, [
                      D(E(o(n.model)), 1)
                    ])), [
                      [d(J)]
                    ])
                  ])
                ])) : n.deleting_at ? L("", !0) : (u(), p("div", nt, [
                  r("span", ot, [
                    c(d(x), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    t[7] || (t[7] = D(" Model required ", -1))
                  ])
                ]))
              ]),
              r("div", {
                class: "kx-card-actions",
                onClick: t[1] || (t[1] = P(() => {
                }, ["stop"]))
              }, [
                c(d(O), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Edit",
                  "aria-label": `Edit ${n.title}`,
                  onClick: (h) => !n.deleting_at && V(n),
                  disabled: !!n.deleting_at
                }, {
                  icon: q(({ class: h }) => [
                    c(d(x), {
                      icon: "tabler:pencil",
                      class: H(h),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                c(d(O), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Share",
                  "aria-label": `Share ${n.title}`,
                  onClick: (h) => le(n),
                  disabled: !!n.deleting_at
                }, {
                  icon: q(({ class: h }) => [
                    c(d(x), {
                      icon: "tabler:share",
                      class: H(h),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                c(d(O), {
                  type: "button",
                  severity: "danger",
                  outlined: "",
                  size: "small",
                  title: "Delete",
                  "aria-label": `Delete ${n.title}`,
                  onClick: (h) => ee(n),
                  disabled: !!n.deleting_at
                }, {
                  icon: q(({ class: h }) => [
                    c(d(x), {
                      icon: "tabler:trash",
                      class: H(h),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"])
              ])
            ]),
            B((u(), p("div", st, [
              D(E(n.description || "No description"), 1)
            ])), [
              [d(J)]
            ]),
            r("button", {
              class: "kx-card-chat",
              disabled: !!n.deleting_at || !n.start_token,
              onClick: P((h) => se(n), ["stop"]),
              title: n.start_token ? "Chat with this agent" : n.model ? "Chat unavailable" : "Choose a model to chat with this agent"
            }, [
              c(d(x), {
                icon: "tabler:message",
                "aria-hidden": "true"
              }),
              t[8] || (t[8] = D(" Chat ", -1))
            ], 8, at)
          ], 40, Je))), 128))
        ])) : (u(), p("div", We, [...t[6] || (t[6] = [
          r("div", { class: "kx-empty-title" }, "No matches", -1),
          r("div", { class: "kx-empty-sub" }, "No agents match the current search.", -1)
        ])])) : (u(), p("div", He, [
          r("div", Ke, [
            c(d(x), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            })
          ]),
          t[4] || (t[4] = r("div", { class: "kx-empty-title" }, "No agents yet", -1)),
          t[5] || (t[5] = r("div", { class: "kx-empty-sub" }, "Agents are configured assistants — a model, a prompt, and the capabilities and tools they can use. Create one to get started.", -1))
        ]))
      ]),
      c(ge, {
        open: S.value,
        "agent-id": N.value,
        traits: w.value,
        tools: $.value,
        models: C.value,
        agents: s.value,
        onClose: Y,
        onSaved: ie
      }, null, 8, ["open", "agent-id", "traits", "tools", "models", "agents"]),
      A.value ? (u(), p("div", {
        key: 3,
        ref_key: "shareHost",
        ref: R
      }, null, 512)) : L("", !0)
    ]));
  }
}), mt = {
  rootComponent: it,
  plugins: [fe]
};
export {
  mt as mountConfig
};
//# sourceMappingURL=lazy-mount-CsL-upVU.js.map
