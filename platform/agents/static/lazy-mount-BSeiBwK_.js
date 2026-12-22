import { j as re, u as ce, m as ue, P as pe } from "./wc-runtime-BREvwtdZ.js";
import { defineComponent as te, computed as F, openBlock as v, createElementBlock as m, withModifiers as M, Fragment as J, createElementVNode as d, createTextVNode as D, toDisplayString as S, createCommentVNode as A, createVNode as u, unref as r, watch as G, onBeforeUnmount as ve, ref as b, withDirectives as z, vModelText as me, withCtx as B, normalizeClass as q, renderList as fe, withKeys as Z } from "vue";
import { s as O, v as W, _ as _e, e as ee } from "./AgentForm.vue_vue_type_script_setup_true_lang-QSp4jvmu.js";
import { s as he } from "./index-C6kCivCd.js";
import { on as ge, host as be, api as H, loadByTagName as ke } from "@wippy-fe/proxy";
import { Icon as k } from "@iconify/vue";
import { l as ye } from "./toolCatalog-W6OjlU7E.js";
const xe = { key: 0 }, Ce = /* @__PURE__ */ te({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(s) {
    const i = s, g = F(() => i.state.deletion_job === null || ["dead", "cancelled"].includes(i.state.deletion_job?.status || ""));
    return (l, c) => s.state.deleting_at ? (v(), m("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: c[1] || (c[1] = M(() => {
      }, ["stop"])),
      onKeydown: c[2] || (c[2] = M(() => {
      }, ["stop"]))
    }, [
      g.value ? (v(), m(J, { key: 0 }, [
        d("span", null, [
          c[3] || (c[3] = D("Deletion failed", -1)),
          s.state.deletion_job?.last_error ? (v(), m("span", xe, ": " + S(s.state.deletion_job.last_error), 1)) : A("", !0)
        ]),
        u(r(O), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: c[0] || (c[0] = M((a) => l.$emit("retry"), ["stop"]))
        })
      ], 64)) : (v(), m(J, { key: 1 }, [
        u(r(he), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        c[4] || (c[4] = d("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : A("", !0);
  }
});
function I(s) {
  return !!s && typeof s == "object" && !Array.isArray(s);
}
function je(s, i) {
  return s;
}
function we(s, i, g) {
  const l = I(s) ? s : {}, c = [
    l,
    I(l.data) ? l.data : null,
    I(l.payload) ? l.payload : null,
    I(l.detail) ? l.detail : null
  ].filter(Boolean);
  for (const a of c) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const w = String(a.component_id || ""), C = String(l.topic || a.topic || "");
    if (!w && (!C.startsWith("component.") || C === "component.")) continue;
    const j = w || i || C.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: j, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: j } : {
      event: "component.meta.changed",
      component_id: j,
      meta: je(I(a.meta) ? a.meta : {}),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function $e(s, i) {
  const g = we(s, i);
  return g && g.event !== "component.meta.changed" ? g : null;
}
function De(s, i, g, l) {
  const c = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function w(x, f) {
    const _ = s.value.find((L) => i(L) === x), o = a.get(x), p = f?.job_id || o?.state.deletion_job_id || _?.deletion_job_id, E = o ? o.state.deletion_job_id : _?.deleting_at ? _.deletion_job_id : void 0;
    if ((o || _?.deleting_at) && p === E || p && o?.superseded.has(p)) return;
    const y = {
      deleting_at: o?.state.deleting_at || _?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: p
    }, T = new Set(o?.superseded);
    for (const L of [o?.state.deletion_job_id, _?.deletion_job_id])
      L && L !== p && T.add(L);
    a.set(x, { state: y, superseded: T }), _ && (Object.assign(_, y), _.deletion_job = void 0);
  }
  const C = G(() => s.value, (x, f = []) => {
    const _ = x.filter((o) => !c.has(i(o)));
    for (const o of f)
      c.has(i(o)) || _.some((p) => i(p) === i(o)) || o.deleting_at && l?.(i(o));
    if (_.length !== x.length) {
      s.value = _;
      return;
    }
    for (const o of x) {
      o.deleting_at && o.deletion_job === void 0 && !f.includes(o) && (o.deletion_job = null);
      const p = a.get(i(o));
      if (p) {
        const y = o.deletion_job_id;
        o.deleting_at && y && y !== p.state.deletion_job_id && !p.superseded.has(y) && (p.state.deletion_job_id && p.superseded.add(p.state.deletion_job_id), p.state.deletion_job_id = y), y !== p.state.deletion_job_id && (o.deletion_job = void 0), Object.assign(o, p.state);
      }
      const E = f.find((y) => i(y) === i(o));
      o.deletion_job === void 0 && E?.deletion_job_id === o.deletion_job_id && (o.deletion_job = E?.deletion_job);
    }
  }, { immediate: !0 }), j = ge("@message", (x) => {
    const f = $e(x);
    if (!f) return;
    const _ = s.value.find((o) => i(o) === f.component_id);
    f.event === "component.deleted" ? (_ && !c.has(f.component_id) && l?.(f.component_id), c.add(f.component_id), a.delete(f.component_id), s.value = s.value.filter((o) => i(o) !== f.component_id)) : _ && w(f.component_id, { job_id: f.deletion_job_id });
  });
  return ve(() => {
    C(), typeof j == "function" && j();
  }), { acceptDeletion: w };
}
const Se = () => ce(), Ee = () => re();
function Te() {
  let s = 0;
  return () => {
    const i = ++s;
    return () => i === s;
  };
}
const Le = { class: "kx" }, Ne = { class: "kx-head" }, Re = { class: "kx-head-icon" }, Ae = { class: "kx-head-actions" }, Me = { class: "kx-count-muted" }, Pe = { class: "kx-search kx-search-bar" }, Ie = {
  key: 0,
  class: "kx-err"
}, Oe = {
  key: 1,
  class: "kx-err",
  role: "alert",
  "data-testid": "agent-link-error"
}, Ve = { class: "kx-body" }, Ue = {
  key: 0,
  class: "kx-loading"
}, ze = {
  key: 1,
  class: "kx-empty"
}, Be = { class: "kx-empty-ico" }, qe = {
  key: 2,
  class: "kx-empty"
}, He = {
  key: 3,
  class: "kx-grid"
}, Ke = ["onClick", "onKeydown"], We = { class: "kx-card-head" }, Fe = { class: "kx-ficon" }, Je = { class: "kx-card-id" }, Ge = { class: "kx-card-name" }, Qe = {
  key: 0,
  class: "kx-card-meta"
}, Xe = { class: "kx-model" }, Ye = { class: "kx-cut" }, Ze = {
  key: 1,
  class: "kx-card-meta"
}, et = {
  class: "kx-model kx-model-missing",
  "data-testid": "agent-model-missing"
}, tt = { class: "kx-card-desc" }, nt = ["disabled", "onClick", "title"], ot = /* @__PURE__ */ te({
  __name: "agents",
  setup(s) {
    const i = b(!1), g = b(""), l = b([]), c = b(""), a = b([]), w = b([]), C = b([]), j = Ee(), x = Se();
    function f(e) {
      return e && e.charAt(0).toUpperCase() + e.slice(1);
    }
    function _(e) {
      return e ? e.startsWith("class:") ? f(e.slice(6)) : C.value.find((n) => n.name === e)?.title || e : "";
    }
    function o(e) {
      return !!e && e.startsWith("class:");
    }
    const p = F(() => {
      const e = c.value.trim().toLowerCase();
      return e ? l.value.filter(
        (n) => (n.title || "").toLowerCase().includes(e) || (n.description || "").toLowerCase().includes(e)
      ) : l.value;
    }), E = b(!1), y = Te();
    async function T() {
      const e = y();
      i.value = !0, g.value = "";
      try {
        const { data: n } = await H.get("/api/v1/user-agents");
        if (!n?.success) throw new Error(n?.error || "failed to load agents");
        e() && (l.value = n.agents || [], E.value = !0);
      } catch (n) {
        e() && (g.value = ee(n, "could not load agents"));
      } finally {
        e() && (i.value = !1);
      }
    }
    async function L() {
      try {
        const { data: e } = await H.get("/api/v1/agents/traits");
        a.value = e?.success ? e.traits || [] : [];
      } catch {
        a.value = [];
      }
      try {
        w.value = await ye();
      } catch {
        w.value = [];
      }
      try {
        const { data: e } = await H.get("/api/v1/models/list?capability=generate", { headers: { "Cache-Control": "no-cache", Pragma: "no-cache" } });
        C.value = e?.success ? e.models || [] : [];
      } catch {
        C.value = [];
      }
    }
    function ne(e) {
      e.start_token && j("kickside-chat-open", { kind: "start", startToken: e.start_token });
    }
    const $ = b(!1), N = b(null);
    function oe() {
      N.value = null, $.value = !0;
    }
    function V(e) {
      N.value = e.id, $.value = !0, j("navigate", { path: e.id });
    }
    function Q() {
      $.value = !1, X.value && j("navigate", { path: "" });
    }
    function se() {
      Q(), T();
    }
    const X = F(() => {
      const e = (x.value.route ?? "").replace(/^\/+|\/+$/g, "");
      try {
        return decodeURIComponent(e);
      } catch {
        return e;
      }
    }), U = b("");
    G([X, E], ([e, n]) => {
      if (U.value = "", !n) return;
      if (!e) {
        N.value && ($.value = !1);
        return;
      }
      if ($.value && N.value === e) return;
      if (!l.value.find((h) => h.id === e && !h.deleting_at)) {
        $.value = !1, U.value = "This agent does not exist, or you cannot open it.";
        return;
      }
      N.value = e, $.value = !0;
    }, { immediate: !0 });
    async function Y(e) {
      if (await be.confirm({
        header: "Delete agent",
        message: `Delete “${e.title || "(untitled)"}”? This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        g.value = "";
        try {
          const { data: t } = await H.delete(`/api/v1/user-agents/${e.id}`);
          if (!t?.success) throw new Error(t?.error || "delete failed");
          de(e.id, t), await T();
        } catch (t) {
          g.value = ee(t, "delete failed");
        }
      }
    }
    const P = b(!1), K = b(null), R = b(null);
    function ae(e) {
      K.value = e, P.value = !0;
    }
    function ie() {
      P.value = !1, K.value = null;
    }
    async function le() {
      const e = K.value;
      if (!R.value || !e) return;
      if (R.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await ke("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const n = document.createElement("kickside-share");
      n.setAttribute("config", JSON.stringify({
        resource_id: e.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(e.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(e.id)}`,
        title: e.title || ""
      })), n.style.display = "block", n.addEventListener("close", ie), R.value.appendChild(n);
    }
    G([P, R], async () => {
      P.value && R.value && await le();
    }), ue(async () => {
      await Promise.all([T(), L()]);
    });
    const { acceptDeletion: de } = De(l, (e) => e.id, void 0, T);
    return (e, n) => (v(), m("div", Le, [
      d("header", Ne, [
        d("div", Re, [
          u(r(k), {
            icon: "tabler:robot",
            "aria-hidden": "true"
          })
        ]),
        n[2] || (n[2] = d("div", { class: "kx-head-text" }, [
          d("h1", { class: "kx-title" }, "Agents"),
          d("p", { class: "kx-head-sub" }, "Configured assistants — a model, a prompt, and the capabilities and tools they use.")
        ], -1)),
        d("div", Ae, [
          d("span", Me, [
            u(r(k), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            }),
            D(" " + S(l.value.length) + " agent" + S(l.value.length !== 1 ? "s" : ""), 1)
          ]),
          d("div", Pe, [
            u(r(k), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            z(d("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (t) => c.value = t),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search agents…"
            }, null, 512), [
              [me, c.value]
            ])
          ]),
          u(r(O), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: oe
          }, {
            icon: B(({ class: t }) => [
              u(r(k), {
                icon: "tabler:plus",
                class: q(t),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ]),
      g.value ? (v(), m("div", Ie, S(g.value), 1)) : A("", !0),
      U.value ? (v(), m("div", Oe, S(U.value), 1)) : A("", !0),
      d("div", Ve, [
        i.value && !l.value.length ? (v(), m("div", Ue, [
          u(r(k), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[3] || (n[3] = D(" Loading… ", -1))
        ])) : l.value.length ? p.value.length ? (v(), m("div", He, [
          (v(!0), m(J, null, fe(p.value, (t) => (v(), m("div", {
            key: t.id,
            class: "kx-card kx-focus-halo",
            tabindex: "0",
            onClick: (h) => !t.deleting_at && V(t),
            onKeydown: [
              Z((h) => !t.deleting_at && V(t), ["enter"]),
              Z(M((h) => !t.deleting_at && V(t), ["prevent"]), ["space"])
            ]
          }, [
            u(Ce, {
              state: t,
              onRetry: (h) => Y(t)
            }, null, 8, ["state", "onRetry"]),
            d("div", We, [
              d("span", Fe, [
                u(r(k), {
                  icon: t.icon || "tabler:robot",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              d("div", Je, [
                z((v(), m("div", Ge, [
                  D(S(t.title || "(untitled)"), 1)
                ])), [
                  [r(W)]
                ]),
                t.model ? (v(), m("div", Qe, [
                  d("span", Xe, [
                    u(r(k), {
                      icon: o(t.model) ? "tabler:category" : "tabler:cpu",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    z((v(), m("span", Ye, [
                      D(S(_(t.model)), 1)
                    ])), [
                      [r(W)]
                    ])
                  ])
                ])) : t.deleting_at ? A("", !0) : (v(), m("div", Ze, [
                  d("span", et, [
                    u(r(k), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    n[7] || (n[7] = D(" Model required ", -1))
                  ])
                ]))
              ]),
              d("div", {
                class: "kx-card-actions",
                onClick: n[1] || (n[1] = M(() => {
                }, ["stop"]))
              }, [
                u(r(O), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Edit",
                  "aria-label": `Edit ${t.title}`,
                  onClick: (h) => !t.deleting_at && V(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: B(({ class: h }) => [
                    u(r(k), {
                      icon: "tabler:pencil",
                      class: q(h),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                u(r(O), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Share",
                  "aria-label": `Share ${t.title}`,
                  onClick: (h) => ae(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: B(({ class: h }) => [
                    u(r(k), {
                      icon: "tabler:share",
                      class: q(h),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                u(r(O), {
                  type: "button",
                  severity: "danger",
                  outlined: "",
                  size: "small",
                  title: "Delete",
                  "aria-label": `Delete ${t.title}`,
                  onClick: (h) => Y(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: B(({ class: h }) => [
                    u(r(k), {
                      icon: "tabler:trash",
                      class: q(h),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"])
              ])
            ]),
            z((v(), m("div", tt, [
              D(S(t.description || "No description"), 1)
            ])), [
              [r(W)]
            ]),
            d("button", {
              class: "kx-card-chat",
              disabled: !!t.deleting_at || !t.start_token,
              onClick: M((h) => ne(t), ["stop"]),
              title: t.start_token ? "Chat with this agent" : t.model ? "Chat unavailable" : "Choose a model to chat with this agent"
            }, [
              u(r(k), {
                icon: "tabler:message",
                "aria-hidden": "true"
              }),
              n[8] || (n[8] = D(" Chat ", -1))
            ], 8, nt)
          ], 40, Ke))), 128))
        ])) : (v(), m("div", qe, [...n[6] || (n[6] = [
          d("div", { class: "kx-empty-title" }, "No matches", -1),
          d("div", { class: "kx-empty-sub" }, "No agents match the current search.", -1)
        ])])) : (v(), m("div", ze, [
          d("div", Be, [
            u(r(k), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            })
          ]),
          n[4] || (n[4] = d("div", { class: "kx-empty-title" }, "No agents yet", -1)),
          n[5] || (n[5] = d("div", { class: "kx-empty-sub" }, "Agents are configured assistants — a model, a prompt, and the capabilities and tools they can use. Create one to get started.", -1))
        ]))
      ]),
      u(_e, {
        open: $.value,
        "agent-id": N.value,
        traits: a.value,
        tools: w.value,
        models: C.value,
        agents: l.value,
        onClose: Q,
        onSaved: se
      }, null, 8, ["open", "agent-id", "traits", "tools", "models", "agents"]),
      P.value ? (v(), m("div", {
        key: 2,
        ref_key: "shareHost",
        ref: R
      }, null, 512)) : A("", !0)
    ]));
  }
}), ut = {
  rootComponent: ot,
  plugins: [pe]
};
export {
  ut as mountConfig
};
//# sourceMappingURL=lazy-mount-BSeiBwK_.js.map
