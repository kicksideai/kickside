import { j as le, u as de, m as re, P as ce } from "./wc-runtime-BREvwtdZ.js";
import { defineComponent as ee, computed as K, openBlock as _, createElementBlock as g, withModifiers as P, Fragment as W, createElementVNode as i, createTextVNode as R, toDisplayString as D, createCommentVNode as M, createVNode as r, unref as u, watch as F, onBeforeUnmount as ue, ref as b, withDirectives as pe, vModelText as ve, withCtx as O, normalizeClass as V, renderList as me, withKeys as Y } from "vue";
import { s as A, _ as fe, e as Z } from "./AgentForm.vue_vue_type_script_setup_true_lang-B4lgHicd.js";
import { s as _e } from "./index-C6kCivCd.js";
import { on as ge, host as he, api as q, loadByTagName as be } from "@wippy-fe/proxy";
import { Icon as k } from "@iconify/vue";
import { l as ke } from "./toolCatalog-W6OjlU7E.js";
const ye = { key: 0 }, Ce = /* @__PURE__ */ ee({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(a) {
    const l = a, h = K(() => l.state.deletion_job === null || ["dead", "cancelled"].includes(l.state.deletion_job?.status || ""));
    return (d, c) => a.state.deleting_at ? (_(), g("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: c[1] || (c[1] = P(() => {
      }, ["stop"])),
      onKeydown: c[2] || (c[2] = P(() => {
      }, ["stop"]))
    }, [
      h.value ? (_(), g(W, { key: 0 }, [
        i("span", null, [
          c[3] || (c[3] = R("Deletion failed", -1)),
          a.state.deletion_job?.last_error ? (_(), g("span", ye, ": " + D(a.state.deletion_job.last_error), 1)) : M("", !0)
        ]),
        r(u(A), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: c[0] || (c[0] = P((s) => d.$emit("retry"), ["stop"]))
        })
      ], 64)) : (_(), g(W, { key: 1 }, [
        r(u(_e), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        c[4] || (c[4] = i("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : M("", !0);
  }
});
function U(a) {
  return !!a && typeof a == "object" && !Array.isArray(a);
}
function xe(a, l) {
  return a;
}
function je(a, l, h) {
  const d = U(a) ? a : {}, c = [
    d,
    U(d.data) ? d.data : null,
    U(d.payload) ? d.payload : null,
    U(d.detail) ? d.detail : null
  ].filter(Boolean);
  for (const s of c) {
    if (s.event !== "component.meta.changed" && s.event !== "component.deleting" && s.event !== "component.deleted") continue;
    const w = String(s.component_id || ""), x = String(d.topic || s.topic || "");
    if (!w && (!x.startsWith("component.") || x === "component.")) continue;
    const j = w || l || x.slice(10);
    return s.event === "component.deleting" && typeof s.deletion_job_id == "string" && s.deletion_job_id ? { event: s.event, component_id: j, deletion_job_id: s.deletion_job_id } : s.event !== "component.meta.changed" ? { event: s.event, component_id: j } : {
      event: "component.meta.changed",
      component_id: j,
      meta: xe(U(s.meta) ? s.meta : {}),
      deleted: Array.isArray(s.deleted) ? s.deleted.map(String) : []
    };
  }
  return null;
}
function we(a, l) {
  const h = je(a, l);
  return h && h.event !== "component.meta.changed" ? h : null;
}
function $e(a, l, h, d) {
  const c = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  function w(C, v) {
    const m = a.value.find((N) => l(N) === C), o = s.get(C), p = v?.job_id || o?.state.deletion_job_id || m?.deletion_job_id, S = o ? o.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((o || m?.deleting_at) && p === S || p && o?.superseded.has(p)) return;
    const y = {
      deleting_at: o?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: p
    }, E = new Set(o?.superseded);
    for (const N of [o?.state.deletion_job_id, m?.deletion_job_id])
      N && N !== p && E.add(N);
    s.set(C, { state: y, superseded: E }), m && (Object.assign(m, y), m.deletion_job = void 0);
  }
  const x = F(() => a.value, (C, v = []) => {
    const m = C.filter((o) => !c.has(l(o)));
    for (const o of v)
      c.has(l(o)) || m.some((p) => l(p) === l(o)) || o.deleting_at && d?.(l(o));
    if (m.length !== C.length) {
      a.value = m;
      return;
    }
    for (const o of C) {
      o.deleting_at && o.deletion_job === void 0 && !v.includes(o) && (o.deletion_job = null);
      const p = s.get(l(o));
      if (p) {
        const y = o.deletion_job_id;
        o.deleting_at && y && y !== p.state.deletion_job_id && !p.superseded.has(y) && (p.state.deletion_job_id && p.superseded.add(p.state.deletion_job_id), p.state.deletion_job_id = y), y !== p.state.deletion_job_id && (o.deletion_job = void 0), Object.assign(o, p.state);
      }
      const S = v.find((y) => l(y) === l(o));
      o.deletion_job === void 0 && S?.deletion_job_id === o.deletion_job_id && (o.deletion_job = S?.deletion_job);
    }
  }, { immediate: !0 }), j = ge("@message", (C) => {
    const v = we(C);
    if (!v) return;
    const m = a.value.find((o) => l(o) === v.component_id);
    v.event === "component.deleted" ? (m && !c.has(v.component_id) && d?.(v.component_id), c.add(v.component_id), s.delete(v.component_id), a.value = a.value.filter((o) => l(o) !== v.component_id)) : m && w(v.component_id, { job_id: v.deletion_job_id });
  });
  return ue(() => {
    x(), typeof j == "function" && j();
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
const Ne = { class: "kx" }, Le = { class: "kx-head" }, Te = { class: "kx-head-icon" }, Re = { class: "kx-head-actions" }, Ae = { class: "kx-count" }, Me = { class: "kx-search" }, Pe = {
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
}, Ze = { class: "kx-card-desc" }, et = ["disabled", "onClick", "title"], tt = /* @__PURE__ */ ee({
  __name: "agents",
  setup(a) {
    const l = b(!1), h = b(""), d = b([]), c = b(""), s = b([]), w = b([]), x = b([]), j = Se(), C = De();
    function v(e) {
      return e && e.charAt(0).toUpperCase() + e.slice(1);
    }
    function m(e) {
      return e ? e.startsWith("class:") ? v(e.slice(6)) : x.value.find((n) => n.name === e)?.title || e : "";
    }
    function o(e) {
      return !!e && e.startsWith("class:");
    }
    const p = K(() => {
      const e = c.value.trim().toLowerCase();
      return e ? d.value.filter(
        (n) => (n.title || "").toLowerCase().includes(e) || (n.description || "").toLowerCase().includes(e)
      ) : d.value;
    }), S = b(!1), y = Ee();
    async function E() {
      const e = y();
      l.value = !0, h.value = "";
      try {
        const { data: n } = await q.get("/api/v1/user-agents");
        if (!n?.success) throw new Error(n?.error || "failed to load agents");
        e() && (d.value = n.agents || [], S.value = !0);
      } catch (n) {
        e() && (h.value = Z(n, "could not load agents"));
      } finally {
        e() && (l.value = !1);
      }
    }
    async function N() {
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
        x.value = e?.success ? e.models || [] : [];
      } catch {
        x.value = [];
      }
    }
    function te(e) {
      e.start_token && j("kickside-chat-open", { kind: "start", startToken: e.start_token });
    }
    const $ = b(!1), L = b(null);
    function J() {
      L.value = null, $.value = !0;
    }
    function z(e) {
      L.value = e.id, $.value = !0, j("navigate", { path: e.id });
    }
    function G() {
      $.value = !1, Q.value && j("navigate", { path: "" });
    }
    function ne() {
      G(), E();
    }
    const Q = K(() => {
      const e = (C.value.route ?? "").replace(/^\/+|\/+$/g, "");
      try {
        return decodeURIComponent(e);
      } catch {
        return e;
      }
    }), B = b("");
    F([Q, S], ([e, n]) => {
      if (B.value = "", !n) return;
      if (!e) {
        L.value && ($.value = !1);
        return;
      }
      if ($.value && L.value === e) return;
      if (!d.value.find((f) => f.id === e && !f.deleting_at)) {
        $.value = !1, B.value = "This agent does not exist, or you cannot open it.";
        return;
      }
      L.value = e, $.value = !0;
    }, { immediate: !0 });
    async function X(e) {
      if (await he.confirm({
        header: "Delete agent",
        message: `Delete “${e.title || "(untitled)"}”? This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        h.value = "";
        try {
          const { data: t } = await q.delete(`/api/v1/user-agents/${e.id}`);
          if (!t?.success) throw new Error(t?.error || "delete failed");
          ie(e.id, t), await E();
        } catch (t) {
          h.value = Z(t, "delete failed");
        }
      }
    }
    const I = b(!1), H = b(null), T = b(null);
    function oe(e) {
      H.value = e, I.value = !0;
    }
    function ae() {
      I.value = !1, H.value = null;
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
    F([I, T], async () => {
      I.value && T.value && await se();
    }), re(async () => {
      await Promise.all([E(), N()]);
    });
    const { acceptDeletion: ie } = $e(d, (e) => e.id, void 0, E);
    return (e, n) => (_(), g("div", Ne, [
      i("header", Le, [
        i("div", Te, [
          r(u(k), {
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
            r(u(k), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            }),
            R(" " + D(d.value.length) + " agent" + D(d.value.length !== 1 ? "s" : ""), 1)
          ]),
          i("div", Me, [
            r(u(k), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            pe(i("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (t) => c.value = t),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search agents…"
            }, null, 512), [
              [ve, c.value]
            ])
          ]),
          r(u(A), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: J
          }, {
            icon: O(({ class: t }) => [
              r(u(k), {
                icon: "tabler:plus",
                class: V(t),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ]),
      h.value ? (_(), g("div", Pe, D(h.value), 1)) : M("", !0),
      B.value ? (_(), g("div", Ie, D(B.value), 1)) : M("", !0),
      i("div", Oe, [
        l.value && !d.value.length ? (_(), g("div", Ve, [
          r(u(k), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[3] || (n[3] = R(" Loading… ", -1))
        ])) : d.value.length ? p.value.length ? (_(), g("div", qe, [
          (_(!0), g(W, null, me(p.value, (t) => (_(), g("div", {
            key: t.id,
            class: "kx-card kx-focus-halo",
            tabindex: "0",
            onClick: (f) => !t.deleting_at && z(t),
            onKeydown: [
              Y((f) => !t.deleting_at && z(t), ["enter"]),
              Y(P((f) => !t.deleting_at && z(t), ["prevent"]), ["space"])
            ]
          }, [
            r(Ce, {
              state: t,
              onRetry: (f) => X(t)
            }, null, 8, ["state", "onRetry"]),
            i("div", Ke, [
              i("span", We, [
                r(u(k), {
                  icon: t.icon || "tabler:robot",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              i("div", Fe, [
                i("div", {
                  class: "kx-card-name",
                  title: t.title || "(untitled)"
                }, D(t.title || "(untitled)"), 9, Je),
                t.model ? (_(), g("div", Ge, [
                  i("span", {
                    class: "kx-model",
                    title: t.model
                  }, [
                    r(u(k), {
                      icon: o(t.model) ? "tabler:category" : "tabler:cpu",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    R(" " + D(m(t.model)), 1)
                  ], 8, Qe)
                ])) : t.deleting_at ? M("", !0) : (_(), g("div", Xe, [
                  i("span", Ye, [
                    r(u(k), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    n[7] || (n[7] = R(" Model required ", -1))
                  ])
                ]))
              ]),
              i("div", {
                class: "kx-card-actions",
                onClick: n[1] || (n[1] = P(() => {
                }, ["stop"]))
              }, [
                r(u(A), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Edit",
                  "aria-label": `Edit ${t.title}`,
                  onClick: (f) => !t.deleting_at && z(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: O(({ class: f }) => [
                    r(u(k), {
                      icon: "tabler:pencil",
                      class: V(f),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                r(u(A), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Share",
                  "aria-label": `Share ${t.title}`,
                  onClick: (f) => oe(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: O(({ class: f }) => [
                    r(u(k), {
                      icon: "tabler:share",
                      class: V(f),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                r(u(A), {
                  type: "button",
                  severity: "danger",
                  outlined: "",
                  size: "small",
                  title: "Delete",
                  "aria-label": `Delete ${t.title}`,
                  onClick: (f) => X(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: O(({ class: f }) => [
                    r(u(k), {
                      icon: "tabler:trash",
                      class: V(f),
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
              onClick: P((f) => te(t), ["stop"]),
              title: t.start_token ? "Chat with this agent" : t.model ? "Chat unavailable" : "Choose a model to chat with this agent"
            }, [
              r(u(k), {
                icon: "tabler:message",
                "aria-hidden": "true"
              }),
              n[8] || (n[8] = R(" Chat ", -1))
            ], 8, et)
          ], 40, He))), 128))
        ])) : (_(), g("div", Be, [...n[6] || (n[6] = [
          i("div", { class: "kx-empty-title" }, "No matches", -1),
          i("div", { class: "kx-empty-sub" }, "No agents match the current search.", -1)
        ])])) : (_(), g("div", Ue, [
          i("div", ze, [
            r(u(k), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            })
          ]),
          n[4] || (n[4] = i("div", { class: "kx-empty-title" }, "No agents yet", -1)),
          n[5] || (n[5] = i("div", { class: "kx-empty-sub" }, "Agents are configured assistants — a model, a prompt, and the capabilities and tools they can use. Create one to get started.", -1)),
          r(u(A), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: J
          }, {
            icon: O(({ class: t }) => [
              r(u(k), {
                icon: "tabler:plus",
                class: V(t),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]))
      ]),
      r(fe, {
        open: $.value,
        "agent-id": L.value,
        traits: s.value,
        tools: w.value,
        models: x.value,
        agents: d.value,
        onClose: G,
        onSaved: ne
      }, null, 8, ["open", "agent-id", "traits", "tools", "models", "agents"]),
      I.value ? (_(), g("div", {
        key: 2,
        ref_key: "shareHost",
        ref: T
      }, null, 512)) : M("", !0)
    ]));
  }
}), rt = {
  rootComponent: tt,
  plugins: [ce]
};
export {
  rt as mountConfig
};
//# sourceMappingURL=lazy-mount-CoiJR-vu.js.map
