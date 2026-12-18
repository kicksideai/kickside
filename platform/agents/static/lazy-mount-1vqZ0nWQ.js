import { j as ne, m as oe, P as se } from "./wc-runtime-BREvwtdZ.js";
import { defineComponent as J, computed as F, openBlock as _, createElementBlock as f, withModifiers as N, Fragment as q, createElementVNode as a, createTextVNode as L, toDisplayString as S, createCommentVNode as M, createVNode as c, unref as p, watch as G, onBeforeUnmount as ie, ref as y, withDirectives as ae, vModelText as le, withCtx as z, normalizeClass as B, renderList as de, withKeys as K } from "vue";
import { s as R, _ as re, e as W } from "./AgentForm.vue_vue_type_script_setup_true_lang-BNgORFMK.js";
import { s as ce } from "./index-C6kCivCd.js";
import { on as ue, host as pe, api as I, loadByTagName as ve } from "@wippy-fe/proxy";
import { Icon as b } from "@iconify/vue";
import { l as me } from "./toolCatalog-CJzBi2P8.js";
const _e = { key: 0 }, fe = /* @__PURE__ */ J({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(s) {
    const l = s, h = F(() => l.state.deletion_job === null || ["dead", "cancelled"].includes(l.state.deletion_job?.status || ""));
    return (d, r) => s.state.deleting_at ? (_(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: r[1] || (r[1] = N(() => {
      }, ["stop"])),
      onKeydown: r[2] || (r[2] = N(() => {
      }, ["stop"]))
    }, [
      h.value ? (_(), f(q, { key: 0 }, [
        a("span", null, [
          r[3] || (r[3] = L("Deletion failed", -1)),
          s.state.deletion_job?.last_error ? (_(), f("span", _e, ": " + S(s.state.deletion_job.last_error), 1)) : M("", !0)
        ]),
        c(p(R), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: r[0] || (r[0] = N((i) => d.$emit("retry"), ["stop"]))
        })
      ], 64)) : (_(), f(q, { key: 1 }, [
        c(p(ce), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        r[4] || (r[4] = a("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : M("", !0);
  }
});
function A(s) {
  return !!s && typeof s == "object" && !Array.isArray(s);
}
function he(s, l) {
  return s;
}
function ge(s, l, h) {
  const d = A(s) ? s : {}, r = [
    d,
    A(d.data) ? d.data : null,
    A(d.payload) ? d.payload : null,
    A(d.detail) ? d.detail : null
  ].filter(Boolean);
  for (const i of r) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const w = String(i.component_id || ""), j = String(d.topic || i.topic || "");
    if (!w && (!j.startsWith("component.") || j === "component.")) continue;
    const D = w || l || j.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: D, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: D } : {
      event: "component.meta.changed",
      component_id: D,
      meta: he(A(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function be(s, l) {
  const h = ge(s, l);
  return h && h.event !== "component.meta.changed" ? h : null;
}
function ke(s, l, h, d) {
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function w(x, v) {
    const m = s.value.find((C) => l(C) === x), o = i.get(x), u = v?.job_id || o?.state.deletion_job_id || m?.deletion_job_id, $ = o ? o.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((o || m?.deleting_at) && u === $ || u && o?.superseded.has(u)) return;
    const k = {
      deleting_at: o?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: u
    }, O = new Set(o?.superseded);
    for (const C of [o?.state.deletion_job_id, m?.deletion_job_id])
      C && C !== u && O.add(C);
    i.set(x, { state: k, superseded: O }), m && (Object.assign(m, k), m.deletion_job = void 0);
  }
  const j = G(() => s.value, (x, v = []) => {
    const m = x.filter((o) => !r.has(l(o)));
    for (const o of v)
      r.has(l(o)) || m.some((u) => l(u) === l(o)) || o.deleting_at && d?.(l(o));
    if (m.length !== x.length) {
      s.value = m;
      return;
    }
    for (const o of x) {
      o.deleting_at && o.deletion_job === void 0 && !v.includes(o) && (o.deletion_job = null);
      const u = i.get(l(o));
      if (u) {
        const k = o.deletion_job_id;
        o.deleting_at && k && k !== u.state.deletion_job_id && !u.superseded.has(k) && (u.state.deletion_job_id && u.superseded.add(u.state.deletion_job_id), u.state.deletion_job_id = k), k !== u.state.deletion_job_id && (o.deletion_job = void 0), Object.assign(o, u.state);
      }
      const $ = v.find((k) => l(k) === l(o));
      o.deletion_job === void 0 && $?.deletion_job_id === o.deletion_job_id && (o.deletion_job = $?.deletion_job);
    }
  }, { immediate: !0 }), D = ue("@message", (x) => {
    const v = be(x);
    if (!v) return;
    const m = s.value.find((o) => l(o) === v.component_id);
    v.event === "component.deleted" ? (m && !r.has(v.component_id) && d?.(v.component_id), r.add(v.component_id), i.delete(v.component_id), s.value = s.value.filter((o) => l(o) !== v.component_id)) : m && w(v.component_id, { job_id: v.deletion_job_id });
  });
  return ie(() => {
    j(), typeof D == "function" && D();
  }), { acceptDeletion: w };
}
const ye = () => ne();
function xe() {
  let s = 0;
  return () => {
    const l = ++s;
    return () => l === s;
  };
}
const Ce = { class: "kx" }, je = { class: "kx-head" }, we = { class: "kx-head-icon" }, $e = { class: "kx-head-actions" }, De = { class: "kx-count-muted" }, Se = { class: "kx-search kx-search-bar" }, Ee = {
  key: 0,
  class: "kx-err"
}, Le = { class: "kx-body" }, Ne = {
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
}, Ke = { class: "kx-card-desc" }, We = ["disabled", "onClick", "title"], Je = /* @__PURE__ */ J({
  __name: "agents",
  setup(s) {
    const l = y(!1), h = y(""), d = y([]), r = y(""), i = y([]), w = y([]), j = y([]), D = ye();
    function x(e) {
      return e && e.charAt(0).toUpperCase() + e.slice(1);
    }
    function v(e) {
      return e ? e.startsWith("class:") ? x(e.slice(6)) : j.value.find((n) => n.name === e)?.title || e : "";
    }
    function m(e) {
      return !!e && e.startsWith("class:");
    }
    const o = F(() => {
      const e = r.value.trim().toLowerCase();
      return e ? d.value.filter(
        (n) => (n.title || "").toLowerCase().includes(e) || (n.description || "").toLowerCase().includes(e)
      ) : d.value;
    }), u = xe();
    async function $() {
      const e = u();
      l.value = !0, h.value = "";
      try {
        const { data: n } = await I.get("/api/v1/user-agents");
        if (!n?.success) throw new Error(n?.error || "failed to load agents");
        e() && (d.value = n.agents || []);
      } catch (n) {
        e() && (h.value = W(n, "could not load agents"));
      } finally {
        e() && (l.value = !1);
      }
    }
    async function k() {
      try {
        const { data: e } = await I.get("/api/v1/agents/traits");
        i.value = e?.success ? e.traits || [] : [];
      } catch {
        i.value = [];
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
    function O(e) {
      e.start_token && D("kickside-chat-open", { kind: "start", startToken: e.start_token });
    }
    const C = y(!1), P = y(null);
    function Q() {
      P.value = null, C.value = !0;
    }
    function V(e) {
      P.value = e.id, C.value = !0;
    }
    function X() {
      C.value = !1, $();
    }
    async function H(e) {
      if (await pe.confirm({
        header: "Delete agent",
        message: `Delete “${e.title || "(untitled)"}”? This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        h.value = "";
        try {
          const { data: t } = await I.delete(`/api/v1/user-agents/${e.id}`);
          if (!t?.success) throw new Error(t?.error || "delete failed");
          te(e.id, t), await $();
        } catch (t) {
          h.value = W(t, "delete failed");
        }
      }
    }
    const T = y(!1), U = y(null), E = y(null);
    function Y(e) {
      U.value = e, T.value = !0;
    }
    function Z() {
      T.value = !1, U.value = null;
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
    G([T, E], async () => {
      T.value && E.value && await ee();
    }), oe(async () => {
      await Promise.all([$(), k()]);
    });
    const { acceptDeletion: te } = ke(d, (e) => e.id, void 0, $);
    return (e, n) => (_(), f("div", Ce, [
      a("header", je, [
        a("div", we, [
          c(p(b), {
            icon: "tabler:robot",
            "aria-hidden": "true"
          })
        ]),
        n[3] || (n[3] = a("div", { class: "kx-head-text" }, [
          a("h1", { class: "kx-title" }, "Agents"),
          a("p", { class: "kx-head-sub" }, "Configured assistants — a model, a prompt, and the capabilities and tools they use.")
        ], -1)),
        a("div", $e, [
          a("span", De, [
            c(p(b), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            }),
            L(" " + S(d.value.length) + " agent" + S(d.value.length !== 1 ? "s" : ""), 1)
          ]),
          a("div", Se, [
            c(p(b), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            ae(a("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (t) => r.value = t),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search agents…"
            }, null, 512), [
              [le, r.value]
            ])
          ]),
          c(p(R), {
            type: "button",
            "data-testid": "agents-create",
            label: "New agent",
            onClick: Q
          }, {
            icon: z(({ class: t }) => [
              c(p(b), {
                icon: "tabler:plus",
                class: B(t),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ]),
      h.value ? (_(), f("div", Ee, S(h.value), 1)) : M("", !0),
      a("div", Le, [
        l.value && !d.value.length ? (_(), f("div", Ne, [
          c(p(b), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[4] || (n[4] = L(" Loading… ", -1))
        ])) : d.value.length ? o.value.length ? (_(), f("div", Me, [
          (_(!0), f(q, null, de(o.value, (t) => (_(), f("div", {
            key: t.id,
            class: "kx-card kx-focus-halo",
            tabindex: "0",
            onClick: (g) => !t.deleting_at && V(t),
            onKeydown: [
              K((g) => !t.deleting_at && V(t), ["enter"]),
              K(N((g) => !t.deleting_at && V(t), ["prevent"]), ["space"])
            ]
          }, [
            c(fe, {
              state: t,
              onRetry: (g) => H(t)
            }, null, 8, ["state", "onRetry"]),
            a("div", Ve, [
              a("span", ze, [
                c(p(b), {
                  icon: t.icon || "tabler:robot",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("div", Be, [
                a("div", {
                  class: "kx-card-name",
                  title: t.title || "(untitled)"
                }, S(t.title || "(untitled)"), 9, Ie),
                t.model ? (_(), f("div", Pe, [
                  a("span", {
                    class: "kx-model",
                    title: t.model
                  }, [
                    c(p(b), {
                      icon: m(t.model) ? "tabler:category" : "tabler:cpu",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    L(" " + S(v(t.model)), 1)
                  ], 8, Ue)
                ])) : t.deleting_at ? M("", !0) : (_(), f("div", qe, [
                  a("span", He, [
                    c(p(b), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    n[8] || (n[8] = L(" Model required ", -1))
                  ])
                ]))
              ]),
              a("div", {
                class: "kx-card-actions",
                onClick: n[1] || (n[1] = N(() => {
                }, ["stop"]))
              }, [
                c(p(R), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Edit",
                  "aria-label": `Edit ${t.title}`,
                  onClick: (g) => !t.deleting_at && V(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: z(({ class: g }) => [
                    c(p(b), {
                      icon: "tabler:pencil",
                      class: B(g),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                c(p(R), {
                  type: "button",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  title: "Share",
                  "aria-label": `Share ${t.title}`,
                  onClick: (g) => Y(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: z(({ class: g }) => [
                    c(p(b), {
                      icon: "tabler:share",
                      class: B(g),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"]),
                c(p(R), {
                  type: "button",
                  severity: "danger",
                  outlined: "",
                  size: "small",
                  title: "Delete",
                  "aria-label": `Delete ${t.title}`,
                  onClick: (g) => H(t),
                  disabled: !!t.deleting_at
                }, {
                  icon: z(({ class: g }) => [
                    c(p(b), {
                      icon: "tabler:trash",
                      class: B(g),
                      "aria-hidden": "true"
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick", "disabled"])
              ])
            ]),
            a("div", Ke, S(t.description || "No description"), 1),
            a("button", {
              class: "kx-card-chat",
              disabled: !!t.deleting_at || !t.start_token,
              onClick: N((g) => O(t), ["stop"]),
              title: t.start_token ? "Chat with this agent" : t.model ? "Chat unavailable" : "Choose a model to chat with this agent"
            }, [
              c(p(b), {
                icon: "tabler:message",
                "aria-hidden": "true"
              }),
              n[9] || (n[9] = L(" Chat ", -1))
            ], 8, We)
          ], 40, Oe))), 128))
        ])) : (_(), f("div", Re, [...n[7] || (n[7] = [
          a("div", { class: "kx-empty-title" }, "No matches", -1),
          a("div", { class: "kx-empty-sub" }, "No agents match the current search.", -1)
        ])])) : (_(), f("div", Te, [
          a("div", Ae, [
            c(p(b), {
              icon: "tabler:robot",
              "aria-hidden": "true"
            })
          ]),
          n[5] || (n[5] = a("div", { class: "kx-empty-title" }, "No agents yet", -1)),
          n[6] || (n[6] = a("div", { class: "kx-empty-sub" }, "Agents are configured assistants — a model, a prompt, and the capabilities and tools they can use. Create one to get started.", -1))
        ]))
      ]),
      c(re, {
        open: C.value,
        "agent-id": P.value,
        traits: i.value,
        tools: w.value,
        models: j.value,
        agents: d.value,
        onClose: n[2] || (n[2] = (t) => C.value = !1),
        onSaved: X
      }, null, 8, ["open", "agent-id", "traits", "tools", "models", "agents"]),
      T.value ? (_(), f("div", {
        key: 1,
        ref_key: "shareHost",
        ref: E
      }, null, 512)) : M("", !0)
    ]));
  }
}), tt = {
  rootComponent: Je,
  plugins: [se]
};
export {
  tt as mountConfig
};
//# sourceMappingURL=lazy-mount-1vqZ0nWQ.js.map
