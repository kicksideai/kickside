import { j as le, u as de, m as re, P as ce } from "./wc-runtime-BREvwtdZ.js";
import { defineComponent as Z, computed as K, openBlock as _, createElementBlock as h, withModifiers as M, Fragment as W, createElementVNode as i, createTextVNode as R, toDisplayString as D, createCommentVNode as A, createVNode as c, unref as p, watch as F, onBeforeUnmount as ue, ref as b, withDirectives as pe, vModelText as ve, withCtx as z, normalizeClass as B, renderList as me, withKeys as X } from "vue";
import { s as O, _ as fe, e as Y } from "./AgentForm.vue_vue_type_script_setup_true_lang-BNgORFMK.js";
import { s as _e } from "./index-C6kCivCd.js";
import { on as he, host as ge, api as q, loadByTagName as be } from "@wippy-fe/proxy";
import { Icon as k } from "@iconify/vue";
import { l as ke } from "./toolCatalog-CJzBi2P8.js";
const ye = { key: 0 }, xe = /* @__PURE__ */ Z({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(a) {
    const l = a, g = K(() => l.state.deletion_job === null || ["dead", "cancelled"].includes(l.state.deletion_job?.status || ""));
    return (d, r) => a.state.deleting_at ? (_(), h("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: r[1] || (r[1] = M(() => {
      }, ["stop"])),
      onKeydown: r[2] || (r[2] = M(() => {
      }, ["stop"]))
    }, [
      g.value ? (_(), h(W, { key: 0 }, [
        i("span", null, [
          r[3] || (r[3] = R("Deletion failed", -1)),
          a.state.deletion_job?.last_error ? (_(), h("span", ye, ": " + D(a.state.deletion_job.last_error), 1)) : A("", !0)
        ]),
        c(p(O), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: r[0] || (r[0] = M((s) => d.$emit("retry"), ["stop"]))
        })
      ], 64)) : (_(), h(W, { key: 1 }, [
        c(p(_e), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        r[4] || (r[4] = i("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : A("", !0);
  }
});
function I(a) {
  return !!a && typeof a == "object" && !Array.isArray(a);
}
function Ce(a, l) {
  return a;
}
function je(a, l, g) {
  const d = I(a) ? a : {}, r = [
    d,
    I(d.data) ? d.data : null,
    I(d.payload) ? d.payload : null,
    I(d.detail) ? d.detail : null
  ].filter(Boolean);
  for (const s of r) {
    if (s.event !== "component.meta.changed" && s.event !== "component.deleting" && s.event !== "component.deleted") continue;
    const w = String(s.component_id || ""), C = String(d.topic || s.topic || "");
    if (!w && (!C.startsWith("component.") || C === "component.")) continue;
    const j = w || l || C.slice(10);
    return s.event === "component.deleting" && typeof s.deletion_job_id == "string" && s.deletion_job_id ? { event: s.event, component_id: j, deletion_job_id: s.deletion_job_id } : s.event !== "component.meta.changed" ? { event: s.event, component_id: j } : {
      event: "component.meta.changed",
      component_id: j,
      meta: Ce(I(s.meta) ? s.meta : {}),
      deleted: Array.isArray(s.deleted) ? s.deleted.map(String) : []
    };
  }
  return null;
}
function we(a, l) {
  const g = je(a, l);
  return g && g.event !== "component.meta.changed" ? g : null;
}
function $e(a, l, g, d) {
  const r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  function w(x, v) {
    const m = a.value.find((L) => l(L) === x), o = s.get(x), u = v?.job_id || o?.state.deletion_job_id || m?.deletion_job_id, S = o ? o.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((o || m?.deleting_at) && u === S || u && o?.superseded.has(u)) return;
    const y = {
      deleting_at: o?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: u
    }, E = new Set(o?.superseded);
    for (const L of [o?.state.deletion_job_id, m?.deletion_job_id])
      L && L !== u && E.add(L);
    s.set(x, { state: y, superseded: E }), m && (Object.assign(m, y), m.deletion_job = void 0);
  }
  const C = F(() => a.value, (x, v = []) => {
    const m = x.filter((o) => !r.has(l(o)));
    for (const o of v)
      r.has(l(o)) || m.some((u) => l(u) === l(o)) || o.deleting_at && d?.(l(o));
    if (m.length !== x.length) {
      a.value = m;
      return;
    }
    for (const o of x) {
      o.deleting_at && o.deletion_job === void 0 && !v.includes(o) && (o.deletion_job = null);
      const u = s.get(l(o));
      if (u) {
        const y = o.deletion_job_id;
        o.deleting_at && y && y !== u.state.deletion_job_id && !u.superseded.has(y) && (u.state.deletion_job_id && u.superseded.add(u.state.deletion_job_id), u.state.deletion_job_id = y), y !== u.state.deletion_job_id && (o.deletion_job = void 0), Object.assign(o, u.state);
      }
      const S = v.find((y) => l(y) === l(o));
      o.deletion_job === void 0 && S?.deletion_job_id === o.deletion_job_id && (o.deletion_job = S?.deletion_job);
    }
  }, { immediate: !0 }), j = he("@message", (x) => {
    const v = we(x);
    if (!v) return;
    const m = a.value.find((o) => l(o) === v.component_id);
    v.event === "component.deleted" ? (m && !r.has(v.component_id) && d?.(v.component_id), r.add(v.component_id), s.delete(v.component_id), a.value = a.value.filter((o) => l(o) !== v.component_id)) : m && w(v.component_id, { job_id: v.deletion_job_id });
  });
  return ue(() => {
    C(), typeof j == "function" && j();
  }), { acceptDeletion: w };
}
const De = () => de(), Se = () => le();
function Ee() {
  let a = 0;
  return () => {
    const l = ++a;
    return () => l === a;
  };
}
const Le = { class: "kx" }, Ne = { class: "kx-head" }, Te = { class: "kx-head-icon" }, Re = { class: "kx-head-actions" }, Ae = { class: "kx-count-muted" }, Me = { class: "kx-search kx-search-bar" }, Pe = {
  key: 0,
  class: "kx-err"
}, Ie = {
  key: 1,
  class: "kx-err",
  role: "alert",
  "data-testid": "agent-link-error"
}, Oe = { class: "kx-body" }, Ve = {
  key: 0,
  class: "kx-loading"
}, Ue = {
  key: 1,
  class: "kx-empty"
}, ze = { class: "kx-empty-ico" }, Be = {
  key: 2,
  class: "kx-empty"
}, qe = {
  key: 3,
  class: "kx-grid"
}, He = ["onClick", "onKeydown"], Ke = { class: "kx-card-head" }, We = { class: "kx-ficon" }, Fe = { class: "kx-card-id" }, Je = ["title"], Ge = {
  key: 0,
  class: "kx-card-meta"
}, Qe = ["title"], Xe = {
  key: 1,
  class: "kx-card-meta"
}, Ye = {
  class: "kx-model kx-model-missing",
  "data-testid": "agent-model-missing"
}, Ze = { class: "kx-card-desc" }, et = ["disabled", "onClick", "title"], tt = /* @__PURE__ */ Z({
  __name: "agents",
  setup(a) {
    const l = b(!1), g = b(""), d = b([]), r = b(""), s = b([]), w = b([]), C = b([]), j = Se(), x = De();
    function v(e) {
      return e && e.charAt(0).toUpperCase() + e.slice(1);
    }
    function m(e) {
      return e ? e.startsWith("class:") ? v(e.slice(6)) : C.value.find((n) => n.name === e)?.title || e : "";
    }
    function o(e) {
      return !!e && e.startsWith("class:");
    }
    const u = K(() => {
      const e = r.value.trim().toLowerCase();
      return e ? d.value.filter(
        (n) => (n.title || "").toLowerCase().includes(e) || (n.description || "").toLowerCase().includes(e)
      ) : d.value;
    }), S = b(!1), y = Ee();
    async function E() {
      const e = y();
      l.value = !0, g.value = "";
      try {
        const { data: n } = await q.get("/api/v1/user-agents");
        if (!n?.success) throw new Error(n?.error || "failed to load agents");
        e() && (d.value = n.agents || [], S.value = !0);
      } catch (n) {
        e() && (g.value = Y(n, "could not load agents"));
      } finally {
        e() && (l.value = !1);
      }
    }
    async function L() {
      try {
        const { data: e } = await q.get("/api/v1/agents/traits");
        s.value = e?.success ? e.traits || [] : [];
      } catch {
        s.value = [];
      }
      try {
        w.value = await ke();
      } catch {
        w.value = [];
      }
      try {
        const { data: e } = await q.get("/api/v1/models/list?capability=generate", { headers: { "Cache-Control": "no-cache", Pragma: "no-cache" } });
        C.value = e?.success ? e.models || [] : [];
      } catch {
        C.value = [];
      }
    }
    function ee(e) {
      e.start_token && j("kickside-chat-open", { kind: "start", startToken: e.start_token });
    }
    const $ = b(!1), N = b(null);
    function te() {
      N.value = null, $.value = !0;
    }
    function V(e) {
      N.value = e.id, $.value = !0, j("navigate", { path: e.id });
    }
    function J() {
      $.value = !1, G.value && j("navigate", { path: "" });
    }
    function ne() {
      J(), E();
    }
    const G = K(() => {
      const e = (x.value.route ?? "").replace(/^\/+|\/+$/g, "");
      try {
        return decodeURIComponent(e);
      } catch {
        return e;
      }
    }), U = b("");
    F([G, S], ([e, n]) => {
      if (U.value = "", !n) return;
      if (!e) {
        N.value && ($.value = !1);
        return;
      }
      if ($.value && N.value === e) return;
      if (!d.value.find((f) => f.id === e && !f.deleting_at)) {
        $.value = !1, U.value = "This agent does not exist, or you cannot open it.";
        return;
      }
      N.value = e, $.value = !0;
    }, { immediate: !0 });
    async function Q(e) {
      if (await ge.confirm({
        header: "Delete agent",
        message: `Delete “${e.title || "(untitled)"}”? This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        g.value = "";
        try {
          const { data: t } = await q.delete(`/api/v1/user-agents/${e.id}`);
          if (!t?.success) throw new Error(t?.error || "delete failed");
          ie(e.id, t), await E();
        } catch (t) {
          g.value = Y(t, "delete failed");
        }
      }
    }
    const P = b(!1), H = b(null), T = b(null);
    function oe(e) {
      H.value = e, P.value = !0;
    }
    function ae() {
      P.value = !1, H.value = null;
    }
    async function se() {
      const e = H.value;
      if (!T.value || !e) return;
      if (T.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await be("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const n = document.createElement("kickside-share");
      n.setAttribute("config", JSON.stringify({
        resource_id: e.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(e.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(e.id)}`,
        title: e.title || ""
      })), n.style.display = "block", n.addEventListener("close", ae), T.value.appendChild(n);
    }
    F([P, T], async () => {
      P.value && T.value && await se();
    }), re(async () => {
      await Promise.all([E(), L()]);
    });
    const { acceptDeletion: ie } = $e(d, (e) => e.id, void 0, E);
    return (e, n) => (_(), h("div", Le, [
      i("header", Ne, [
        i("div", Te, [
          c(p(k), {
            icon: "tabler:robot",
            "aria-hidden": "true"
          })
        ]),
        n[2] || (n[2] = i("div", { class: "kx-head-text" }, [
          i("h1", { class: "kx-title" }, "Agents"),
          i("p", { class: "kx-head-sub" }, "Configured assistants — a model, a prompt, and the capabilities and tools they use.")
        ], -1)),
        i("div", Re, [
          i("span", Ae, [
            c(p(k), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            }),
            R(" " + D(d.value.length) + " agent" + D(d.value.length !== 1 ? "s" : ""), 1)
          ]),
          i("div", Me, [
            c(p(k), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            pe(i("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (t) => r.value = t),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search agents…"
            }, null, 512), [
              [ve, r.value]
            ])
          ]),
          c(p(O), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: te
          }, {
            icon: z(({ class: t }) => [
              c(p(k), {
                icon: "tabler:plus",
                class: B(t),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ]),
      g.value ? (_(), h("div", Pe, D(g.value), 1)) : A("", !0),
      U.value ? (_(), h("div", Ie, D(U.value), 1)) : A("", !0),
      i("div", Oe, [
        l.value && !d.value.length ? (_(), h("div", Ve, [
          c(p(k), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[3] || (n[3] = R(" Loading… ", -1))
        ])) : d.value.length ? u.value.length ? (_(), h("div", qe, [
          (_(!0), h(W, null, me(u.value, (t) => (_(), h("div", {
            key: t.id,
            class: "kx-card kx-focus-halo",
            tabindex: "0",
            onClick: (f) => !t.deleting_at && V(t),
            onKeydown: [
              X((f) => !t.deleting_at && V(t), ["enter"]),
              X(M((f) => !t.deleting_at && V(t), ["prevent"]), ["space"])
            ]
          }, [
            c(xe, {
              state: t,
              onRetry: (f) => Q(t)
            }, null, 8, ["state", "onRetry"]),
            i("div", Ke, [
              i("span", We, [
                c(p(k), {
                  icon: t.icon || "tabler:robot",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              i("div", Fe, [
                i("div", {
                  class: "kx-card-name",
                  title: t.title || "(untitled)"
                }, D(t.title || "(untitled)"), 9, Je),
                t.model ? (_(), h("div", Ge, [
                  i("span", {
                    class: "kx-model",
                    title: t.model
                  }, [
                    c(p(k), {
                      icon: o(t.model) ? "tabler:category" : "tabler:cpu",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    R(" " + D(m(t.model)), 1)
                  ], 8, Qe)
                ])) : t.deleting_at ? A("", !0) : (_(), h("div", Xe, [
                  i("span", Ye, [
                    c(p(k), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    n[7] || (n[7] = R(" Model required ", -1))
                  ])
                ]))
              ]),
              i("div", {
                class: "kx-card-actions",
                onClick: n[1] || (n[1] = M(() => {
                }, ["stop"]))
              }, [
                c(p(O), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Edit",
                  "aria-label": `Edit ${t.title}`,
                  onClick: (f) => !t.deleting_at && V(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: z(({ class: f }) => [
                    c(p(k), {
                      icon: "tabler:pencil",
                      class: B(f),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                c(p(O), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Share",
                  "aria-label": `Share ${t.title}`,
                  onClick: (f) => oe(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: z(({ class: f }) => [
                    c(p(k), {
                      icon: "tabler:share",
                      class: B(f),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                c(p(O), {
                  type: "button",
                  severity: "danger",
                  outlined: "",
                  size: "small",
                  title: "Delete",
                  "aria-label": `Delete ${t.title}`,
                  onClick: (f) => Q(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: z(({ class: f }) => [
                    c(p(k), {
                      icon: "tabler:trash",
                      class: B(f),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"])
              ])
            ]),
            i("div", Ze, D(t.description || "No description"), 1),
            i("button", {
              class: "kx-card-chat",
              disabled: !!t.deleting_at || !t.start_token,
              onClick: M((f) => ee(t), ["stop"]),
              title: t.start_token ? "Chat with this agent" : t.model ? "Chat unavailable" : "Choose a model to chat with this agent"
            }, [
              c(p(k), {
                icon: "tabler:message",
                "aria-hidden": "true"
              }),
              n[8] || (n[8] = R(" Chat ", -1))
            ], 8, et)
          ], 40, He))), 128))
        ])) : (_(), h("div", Be, [...n[6] || (n[6] = [
          i("div", { class: "kx-empty-title" }, "No matches", -1),
          i("div", { class: "kx-empty-sub" }, "No agents match the current search.", -1)
        ])])) : (_(), h("div", Ue, [
          i("div", ze, [
            c(p(k), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            })
          ]),
          n[4] || (n[4] = i("div", { class: "kx-empty-title" }, "No agents yet", -1)),
          n[5] || (n[5] = i("div", { class: "kx-empty-sub" }, "Agents are configured assistants — a model, a prompt, and the capabilities and tools they can use. Create one to get started.", -1))
        ]))
      ]),
      c(fe, {
        open: $.value,
        "agent-id": N.value,
        traits: s.value,
        tools: w.value,
        models: C.value,
        agents: d.value,
        onClose: J,
        onSaved: ne
      }, null, 8, ["open", "agent-id", "traits", "tools", "models", "agents"]),
      P.value ? (_(), h("div", {
        key: 2,
        ref_key: "shareHost",
        ref: T
      }, null, 512)) : A("", !0)
    ]));
  }
}), rt = {
  rootComponent: tt,
  plugins: [ce]
};
export {
  rt as mountConfig
};
//# sourceMappingURL=lazy-mount-Cm-LNL1_.js.map
