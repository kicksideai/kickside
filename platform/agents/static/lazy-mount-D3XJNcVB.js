import { j as ne, m as oe, P as se } from "./wc-runtime-BREvwtdZ.js";
import { defineComponent as F, computed as G, openBlock as _, createElementBlock as f, withModifiers as T, Fragment as q, createElementVNode as i, createTextVNode as N, toDisplayString as S, createCommentVNode as V, createVNode as r, unref as u, watch as Q, onBeforeUnmount as ae, ref as y, withDirectives as ie, vModelText as le, withCtx as R, normalizeClass as M, renderList as de, withKeys as W } from "vue";
import { s as L, _ as re, e as J } from "./AgentForm.vue_vue_type_script_setup_true_lang-BNgORFMK.js";
import { s as ce } from "./index-C6kCivCd.js";
import { on as ue, host as pe, api as I, loadByTagName as ve } from "@wippy-fe/proxy";
import { Icon as h } from "@iconify/vue";
import { l as me } from "./toolCatalog-CJzBi2P8.js";
const _e = { key: 0 }, fe = /* @__PURE__ */ F({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(s) {
    const l = s, g = G(() => l.state.deletion_job === null || ["dead", "cancelled"].includes(l.state.deletion_job?.status || ""));
    return (d, c) => s.state.deleting_at ? (_(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: c[1] || (c[1] = T(() => {
      }, ["stop"])),
      onKeydown: c[2] || (c[2] = T(() => {
      }, ["stop"]))
    }, [
      g.value ? (_(), f(q, { key: 0 }, [
        i("span", null, [
          c[3] || (c[3] = N("Deletion failed", -1)),
          s.state.deletion_job?.last_error ? (_(), f("span", _e, ": " + S(s.state.deletion_job.last_error), 1)) : V("", !0)
        ]),
        r(u(L), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: c[0] || (c[0] = T((a) => d.$emit("retry"), ["stop"]))
        })
      ], 64)) : (_(), f(q, { key: 1 }, [
        r(u(ce), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        c[4] || (c[4] = i("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : V("", !0);
  }
});
function O(s) {
  return !!s && typeof s == "object" && !Array.isArray(s);
}
function ge(s, l) {
  return s;
}
function he(s, l, g) {
  const d = O(s) ? s : {}, c = [
    d,
    O(d.data) ? d.data : null,
    O(d.payload) ? d.payload : null,
    O(d.detail) ? d.detail : null
  ].filter(Boolean);
  for (const a of c) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const w = String(a.component_id || ""), j = String(d.topic || a.topic || "");
    if (!w && (!j.startsWith("component.") || j === "component.")) continue;
    const D = w || l || j.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: D, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: D } : {
      event: "component.meta.changed",
      component_id: D,
      meta: ge(O(a.meta) ? a.meta : {}),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function be(s, l) {
  const g = he(s, l);
  return g && g.event !== "component.meta.changed" ? g : null;
}
function ke(s, l, g, d) {
  const c = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function w(C, v) {
    const m = s.value.find((x) => l(x) === C), o = a.get(C), p = v?.job_id || o?.state.deletion_job_id || m?.deletion_job_id, $ = o ? o.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((o || m?.deleting_at) && p === $ || p && o?.superseded.has(p)) return;
    const k = {
      deleting_at: o?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: p
    }, z = new Set(o?.superseded);
    for (const x of [o?.state.deletion_job_id, m?.deletion_job_id])
      x && x !== p && z.add(x);
    a.set(C, { state: k, superseded: z }), m && (Object.assign(m, k), m.deletion_job = void 0);
  }
  const j = Q(() => s.value, (C, v = []) => {
    const m = C.filter((o) => !c.has(l(o)));
    for (const o of v)
      c.has(l(o)) || m.some((p) => l(p) === l(o)) || o.deleting_at && d?.(l(o));
    if (m.length !== C.length) {
      s.value = m;
      return;
    }
    for (const o of C) {
      o.deleting_at && o.deletion_job === void 0 && !v.includes(o) && (o.deletion_job = null);
      const p = a.get(l(o));
      if (p) {
        const k = o.deletion_job_id;
        o.deleting_at && k && k !== p.state.deletion_job_id && !p.superseded.has(k) && (p.state.deletion_job_id && p.superseded.add(p.state.deletion_job_id), p.state.deletion_job_id = k), k !== p.state.deletion_job_id && (o.deletion_job = void 0), Object.assign(o, p.state);
      }
      const $ = v.find((k) => l(k) === l(o));
      o.deletion_job === void 0 && $?.deletion_job_id === o.deletion_job_id && (o.deletion_job = $?.deletion_job);
    }
  }, { immediate: !0 }), D = ue("@message", (C) => {
    const v = be(C);
    if (!v) return;
    const m = s.value.find((o) => l(o) === v.component_id);
    v.event === "component.deleted" ? (m && !c.has(v.component_id) && d?.(v.component_id), c.add(v.component_id), a.delete(v.component_id), s.value = s.value.filter((o) => l(o) !== v.component_id)) : m && w(v.component_id, { job_id: v.deletion_job_id });
  });
  return ae(() => {
    j(), typeof D == "function" && D();
  }), { acceptDeletion: w };
}
const ye = () => ne();
function Ce() {
  let s = 0;
  return () => {
    const l = ++s;
    return () => l === s;
  };
}
const xe = { class: "kx" }, je = { class: "kx-head" }, we = { class: "kx-head-icon" }, $e = { class: "kx-head-actions" }, De = { class: "kx-count-muted" }, Se = { class: "kx-search kx-search-bar" }, Ee = {
  key: 0,
  class: "kx-err"
}, Ne = { class: "kx-body" }, Le = {
  key: 0,
  class: "kx-loading"
}, Te = {
  key: 1,
  class: "kx-empty"
}, Ae = { class: "kx-empty-ico" }, Re = {
  key: 2,
  class: "kx-empty"
}, Me = {
  key: 3,
  class: "kx-grid"
}, Oe = ["onClick", "onKeydown"], Ve = { class: "kx-card-head" }, ze = { class: "kx-ficon" }, Be = { class: "kx-card-id" }, Ie = ["title"], Pe = {
  key: 0,
  class: "kx-card-meta"
}, Ue = ["title"], qe = {
  key: 1,
  class: "kx-card-meta"
}, He = {
  class: "kx-model kx-model-missing",
  "data-testid": "agent-model-missing"
}, Ke = { class: "kx-card-desc" }, We = ["disabled", "onClick", "title"], Je = /* @__PURE__ */ F({
  __name: "agents",
  setup(s) {
    const l = y(!1), g = y(""), d = y([]), c = y(""), a = y([]), w = y([]), j = y([]), D = ye();
    function C(e) {
      return e && e.charAt(0).toUpperCase() + e.slice(1);
    }
    function v(e) {
      return e ? e.startsWith("class:") ? C(e.slice(6)) : j.value.find((n) => n.name === e)?.title || e : "";
    }
    function m(e) {
      return !!e && e.startsWith("class:");
    }
    const o = G(() => {
      const e = c.value.trim().toLowerCase();
      return e ? d.value.filter(
        (n) => (n.title || "").toLowerCase().includes(e) || (n.description || "").toLowerCase().includes(e)
      ) : d.value;
    }), p = Ce();
    async function $() {
      const e = p();
      l.value = !0, g.value = "";
      try {
        const { data: n } = await I.get("/api/v1/user-agents");
        if (!n?.success) throw new Error(n?.error || "failed to load agents");
        e() && (d.value = n.agents || []);
      } catch (n) {
        e() && (g.value = J(n, "could not load agents"));
      } finally {
        e() && (l.value = !1);
      }
    }
    async function k() {
      try {
        const { data: e } = await I.get("/api/v1/agents/traits");
        a.value = e?.success ? e.traits || [] : [];
      } catch {
        a.value = [];
      }
      try {
        w.value = await me();
      } catch {
        w.value = [];
      }
      try {
        const { data: e } = await I.get("/api/v1/models/list?capability=generate", { headers: { "Cache-Control": "no-cache", Pragma: "no-cache" } });
        j.value = e?.success ? e.models || [] : [];
      } catch {
        j.value = [];
      }
    }
    function z(e) {
      e.start_token && D("kickside-chat-open", { kind: "start", startToken: e.start_token });
    }
    const x = y(!1), P = y(null);
    function H() {
      P.value = null, x.value = !0;
    }
    function B(e) {
      P.value = e.id, x.value = !0;
    }
    function X() {
      x.value = !1, $();
    }
    async function K(e) {
      if (await pe.confirm({
        header: "Delete agent",
        message: `Delete “${e.title || "(untitled)"}”? This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        g.value = "";
        try {
          const { data: t } = await I.delete(`/api/v1/user-agents/${e.id}`);
          if (!t?.success) throw new Error(t?.error || "delete failed");
          te(e.id, t), await $();
        } catch (t) {
          g.value = J(t, "delete failed");
        }
      }
    }
    const A = y(!1), U = y(null), E = y(null);
    function Y(e) {
      U.value = e, A.value = !0;
    }
    function Z() {
      A.value = !1, U.value = null;
    }
    async function ee() {
      const e = U.value;
      if (!E.value || !e) return;
      if (E.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await ve("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const n = document.createElement("kickside-share");
      n.setAttribute("config", JSON.stringify({
        resource_id: e.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(e.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(e.id)}`,
        title: e.title || ""
      })), n.style.display = "block", n.addEventListener("close", Z), E.value.appendChild(n);
    }
    Q([A, E], async () => {
      A.value && E.value && await ee();
    }), oe(async () => {
      await Promise.all([$(), k()]);
    });
    const { acceptDeletion: te } = ke(d, (e) => e.id, void 0, $);
    return (e, n) => (_(), f("div", xe, [
      i("header", je, [
        i("div", we, [
          r(u(h), {
            icon: "tabler:robot",
            "aria-hidden": "true"
          })
        ]),
        n[3] || (n[3] = i("div", { class: "kx-head-text" }, [
          i("h1", { class: "kx-title" }, "Agents"),
          i("p", { class: "kx-head-sub" }, "Configured assistants — a model, a prompt, and the capabilities and tools they use.")
        ], -1)),
        i("div", $e, [
          i("span", De, [
            r(u(h), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            }),
            N(" " + S(d.value.length) + " agent" + S(d.value.length !== 1 ? "s" : ""), 1)
          ]),
          i("div", Se, [
            r(u(h), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            ie(i("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (t) => c.value = t),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search agents…"
            }, null, 512), [
              [le, c.value]
            ])
          ]),
          r(u(L), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: H
          }, {
            icon: R(({ class: t }) => [
              r(u(h), {
                icon: "tabler:plus",
                class: M(t),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ]),
      g.value ? (_(), f("div", Ee, S(g.value), 1)) : V("", !0),
      i("div", Ne, [
        l.value && !d.value.length ? (_(), f("div", Le, [
          r(u(h), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[4] || (n[4] = N(" Loading… ", -1))
        ])) : d.value.length ? o.value.length ? (_(), f("div", Me, [
          (_(!0), f(q, null, de(o.value, (t) => (_(), f("div", {
            key: t.id,
            class: "kx-card kx-focus-halo",
            tabindex: "0",
            onClick: (b) => !t.deleting_at && B(t),
            onKeydown: [
              W((b) => !t.deleting_at && B(t), ["enter"]),
              W(T((b) => !t.deleting_at && B(t), ["prevent"]), ["space"])
            ]
          }, [
            r(fe, {
              state: t,
              onRetry: (b) => K(t)
            }, null, 8, ["state", "onRetry"]),
            i("div", Ve, [
              i("span", ze, [
                r(u(h), {
                  icon: t.icon || "tabler:robot",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              i("div", Be, [
                i("div", {
                  class: "kx-card-name",
                  title: t.title || "(untitled)"
                }, S(t.title || "(untitled)"), 9, Ie),
                t.model ? (_(), f("div", Pe, [
                  i("span", {
                    class: "kx-model",
                    title: t.model
                  }, [
                    r(u(h), {
                      icon: m(t.model) ? "tabler:category" : "tabler:cpu",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    N(" " + S(v(t.model)), 1)
                  ], 8, Ue)
                ])) : t.deleting_at ? V("", !0) : (_(), f("div", qe, [
                  i("span", He, [
                    r(u(h), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    n[8] || (n[8] = N(" Model required ", -1))
                  ])
                ]))
              ]),
              i("div", {
                class: "kx-card-actions",
                onClick: n[1] || (n[1] = T(() => {
                }, ["stop"]))
              }, [
                r(u(L), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Edit",
                  "aria-label": `Edit ${t.title}`,
                  onClick: (b) => !t.deleting_at && B(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: R(({ class: b }) => [
                    r(u(h), {
                      icon: "tabler:pencil",
                      class: M(b),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                r(u(L), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Share",
                  "aria-label": `Share ${t.title}`,
                  onClick: (b) => Y(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: R(({ class: b }) => [
                    r(u(h), {
                      icon: "tabler:share",
                      class: M(b),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                r(u(L), {
                  type: "button",
                  severity: "danger",
                  outlined: "",
                  size: "small",
                  title: "Delete",
                  "aria-label": `Delete ${t.title}`,
                  onClick: (b) => K(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: R(({ class: b }) => [
                    r(u(h), {
                      icon: "tabler:trash",
                      class: M(b),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"])
              ])
            ]),
            i("div", Ke, S(t.description || "No description"), 1),
            i("button", {
              class: "kx-card-chat",
              disabled: !!t.deleting_at || !t.start_token,
              onClick: T((b) => z(t), ["stop"]),
              title: t.start_token ? "Chat with this agent" : t.model ? "Chat unavailable" : "Choose a model to chat with this agent"
            }, [
              r(u(h), {
                icon: "tabler:message",
                "aria-hidden": "true"
              }),
              n[9] || (n[9] = N(" Chat ", -1))
            ], 8, We)
          ], 40, Oe))), 128))
        ])) : (_(), f("div", Re, [...n[7] || (n[7] = [
          i("div", { class: "kx-empty-title" }, "No matches", -1),
          i("div", { class: "kx-empty-sub" }, "No agents match the current search.", -1)
        ])])) : (_(), f("div", Te, [
          i("div", Ae, [
            r(u(h), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            })
          ]),
          n[5] || (n[5] = i("div", { class: "kx-empty-title" }, "No agents yet", -1)),
          n[6] || (n[6] = i("div", { class: "kx-empty-sub" }, "Agents are configured assistants — a model, a prompt, and the capabilities and tools they can use. Create one to get started.", -1)),
          r(u(L), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: H
          }, {
            icon: R(({ class: t }) => [
              r(u(h), {
                icon: "tabler:plus",
                class: M(t),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]))
      ]),
      r(re, {
        open: x.value,
        "agent-id": P.value,
        traits: a.value,
        tools: w.value,
        models: j.value,
        agents: d.value,
        onClose: n[2] || (n[2] = (t) => x.value = !1),
        onSaved: X
      }, null, 8, ["open", "agent-id", "traits", "tools", "models", "agents"]),
      A.value ? (_(), f("div", {
        key: 1,
        ref_key: "shareHost",
        ref: E
      }, null, 512)) : V("", !0)
    ]));
  }
}), tt = {
  rootComponent: Je,
  plugins: [se]
};
export {
  tt as mountConfig
};
//# sourceMappingURL=lazy-mount-D3XJNcVB.js.map
