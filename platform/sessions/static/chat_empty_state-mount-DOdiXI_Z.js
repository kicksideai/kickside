import { B as gt, g as yt, b as xt, u as kt, m as bt, P as _t } from "./wc-runtime-BBSBE2tV.js";
import { mergeProps as lt, openBlock as r, createElementBlock as o, defineComponent as wt, computed as b, ref as p, watch as St, nextTick as tt, onMounted as Ct, onBeforeUnmount as Tt, normalizeClass as $t, createElementVNode as u, Fragment as U, createVNode as y, unref as d, createCommentVNode as h, createTextVNode as v, withDirectives as q, toDisplayString as _, renderList as et, createBlock as zt, withModifiers as at } from "vue";
import { v as D } from "./cutTitle-D7TT1NGn.js";
import { Icon as x } from "@iconify/vue";
import { a as At, s as Pt } from "./index-CkLygmcI.js";
import { host as w, on as nt, api as Rt } from "@wippy-fe/proxy";
import { d as Et, u as It } from "./useSessionsApi-BIuCYu5K.js";
import Lt from "markdown-it";
import { i as Ht } from "./hostRoute-BJSD5zt1.js";
import { C as rt, d as ot, g as E, a as st, h as Vt, b as it } from "./chatStart-CUMN3V3C.js";
import { r as Bt } from "./hostIcons-CevQQneV.js";
var Nt = `
    .p-textarea {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('textarea.color');
        background: dt('textarea.background');
        padding-block: dt('textarea.padding.y');
        padding-inline: dt('textarea.padding.x');
        border: 1px solid dt('textarea.border.color');
        transition:
            background dt('textarea.transition.duration'),
            color dt('textarea.transition.duration'),
            border-color dt('textarea.transition.duration'),
            outline-color dt('textarea.transition.duration'),
            box-shadow dt('textarea.transition.duration');
        appearance: none;
        border-radius: dt('textarea.border.radius');
        outline-color: transparent;
        box-shadow: dt('textarea.shadow');
    }

    .p-textarea:enabled:hover {
        border-color: dt('textarea.hover.border.color');
    }

    .p-textarea:enabled:focus {
        border-color: dt('textarea.focus.border.color');
        box-shadow: dt('textarea.focus.ring.shadow');
        outline: dt('textarea.focus.ring.width') dt('textarea.focus.ring.style') dt('textarea.focus.ring.color');
        outline-offset: dt('textarea.focus.ring.offset');
    }

    .p-textarea.p-invalid {
        border-color: dt('textarea.invalid.border.color');
    }

    .p-textarea.p-variant-filled {
        background: dt('textarea.filled.background');
    }

    .p-textarea.p-variant-filled:enabled:hover {
        background: dt('textarea.filled.hover.background');
    }

    .p-textarea.p-variant-filled:enabled:focus {
        background: dt('textarea.filled.focus.background');
    }

    .p-textarea:disabled {
        opacity: 1;
        background: dt('textarea.disabled.background');
        color: dt('textarea.disabled.color');
    }

    .p-textarea::placeholder {
        color: dt('textarea.placeholder.color');
    }

    .p-textarea.p-invalid::placeholder {
        color: dt('textarea.invalid.placeholder.color');
    }

    .p-textarea-fluid {
        width: 100%;
    }

    .p-textarea-resizable {
        overflow: hidden;
        resize: none;
    }

    .p-textarea-sm {
        font-size: dt('textarea.sm.font.size');
        padding-block: dt('textarea.sm.padding.y');
        padding-inline: dt('textarea.sm.padding.x');
    }

    .p-textarea-lg {
        font-size: dt('textarea.lg.font.size');
        padding-block: dt('textarea.lg.padding.y');
        padding-inline: dt('textarea.lg.padding.x');
    }
`, Mt = {
  root: function(n) {
    var s = n.instance, c = n.props;
    return ["p-textarea p-component", {
      "p-filled": s.$filled,
      "p-textarea-resizable ": c.autoResize,
      "p-textarea-sm p-inputfield-sm": c.size === "small",
      "p-textarea-lg p-inputfield-lg": c.size === "large",
      "p-invalid": s.$invalid,
      "p-variant-filled": s.$variant === "filled",
      "p-textarea-fluid": s.$fluid
    }];
  }
}, Ot = gt.extend({
  name: "textarea",
  style: Nt,
  classes: Mt
}), Ut = {
  name: "BaseTextarea",
  extends: At,
  props: {
    autoResize: Boolean
  },
  style: Ot,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function I(t) {
  "@babel/helpers - typeof";
  return I = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, I(t);
}
function qt(t, n, s) {
  return (n = Dt(n)) in t ? Object.defineProperty(t, n, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = s, t;
}
function Dt(t) {
  var n = Kt(t, "string");
  return I(n) == "symbol" ? n : n + "";
}
function Kt(t, n) {
  if (I(t) != "object" || !t) return t;
  var s = t[Symbol.toPrimitive];
  if (s !== void 0) {
    var c = s.call(t, n);
    if (I(c) != "object") return c;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var ut = {
  name: "Textarea",
  extends: Ut,
  inheritAttrs: !1,
  observer: null,
  mounted: function() {
    var n = this;
    this.autoResize && (this.observer = new ResizeObserver(function() {
      requestAnimationFrame(function() {
        n.resize();
      });
    }), this.observer.observe(this.$el));
  },
  updated: function() {
    this.autoResize && this.resize();
  },
  beforeUnmount: function() {
    this.observer && this.observer.disconnect();
  },
  methods: {
    resize: function() {
      if (this.$el.offsetParent) {
        var n = this.$el.style.height, s = parseInt(n) || 0, c = this.$el.scrollHeight, k = !s || c > s, l = s && c < s;
        l ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : k && (this.$el.style.height = "".concat(c, "px"));
      }
    },
    onInput: function(n) {
      this.autoResize && this.resize(), this.writeValue(n.target.value, n);
    }
  },
  computed: {
    attrs: function() {
      return lt(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return yt(qt({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, jt = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Wt(t, n, s, c, k, l) {
  return r(), o("textarea", lt({
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.invalid || void 0,
    "data-p": l.dataP,
    onInput: n[0] || (n[0] = function() {
      return l.onInput && l.onInput.apply(l, arguments);
    })
  }, l.attrs), null, 16, jt);
}
ut.render = Wt;
const K = new Lt({ html: !1, linkify: !0 }), Ft = K.validateLink.bind(K);
K.validateLink = (t) => {
  if (t.startsWith("//") || t.includes("\\") || !Ft(t)) return !1;
  const n = /^[a-z][a-z0-9+.-]*:/i.exec(t)?.[0].toLowerCase();
  return n === void 0 || n === "http:" || n === "https:" || n === "mailto:";
};
function Gt(t) {
  return K.render(t);
}
function Qt(t, n) {
  if (t.button !== 0 || t.defaultPrevented || t.metaKey || t.ctrlKey || t.altKey || t.shiftKey) return;
  const c = (t.target instanceof Element ? t.target.closest("a[href]") : null)?.getAttribute("href");
  c?.startsWith("/") && !c.startsWith("//") && (t.preventDefault(), n(c));
}
const Yt = { class: "kx-chat-start-body" }, Jt = {
  key: 0,
  class: "kx-chat-start-intro"
}, Xt = {
  key: 0,
  class: "kx-chat-start-title"
}, Zt = { class: "kx-chat-start-icon" }, te = ["data-alignment", "innerHTML"], ee = { class: "kx-chat-start-compose" }, ae = {
  key: 0,
  class: "kx-chat-start-field"
}, ne = { class: "kx-chat-start-controls" }, re = {
  key: 0,
  class: "kx-chat-start-agent"
}, oe = ["aria-expanded", "disabled"], se = { class: "kx-cut" }, ie = {
  key: 0,
  id: "chat-start-agents",
  class: "kx-chat-start-menu"
}, le = { class: "kx-chat-start-search" }, ue = { class: "kx-chat-start-list" }, de = {
  key: 0,
  class: "kx-chat-start-group"
}, ce = ["aria-current", "onClick"], pe = { class: "kx-chat-start-item-title" }, fe = { class: "kx-cut" }, he = {
  key: 0,
  class: "kx-chat-start-item-comment kx-cut"
}, ve = {
  key: 0,
  class: "kx-chat-start-empty"
}, me = {
  key: 1,
  class: "kx-chat-start-default"
}, ge = { class: "kx-cut" }, ye = ["disabled"], xe = {
  key: 2,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, ke = {
  key: 3,
  class: "kx-chat-start-note",
  role: "status"
}, be = {
  key: 4,
  class: "kx-chat-start-note",
  role: "status"
}, _e = {
  key: 5,
  class: "kx-chat-start-note",
  role: "status"
}, we = {
  key: 6,
  class: "kx-chat-start-note",
  role: "status"
}, Se = {
  key: 7,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, Ce = /* @__PURE__ */ wt({
  __name: "ChatEmptyState",
  setup(t) {
    const n = It(), s = xt(), c = kt(), k = b(() => c.value?.surface === "sessions" ? "sessions" : "sidebar"), l = p(Et(k.value)), dt = b(() => l.value.intro === "markdown" ? Gt(l.value.markdown) : ""), L = p(""), C = p([]), H = p(""), T = p(!0), $ = p(""), g = p(!1), V = p(""), z = p(""), F = p(!1), G = p(!1), Q = p(!1), B = b(() => !!z.value || F.value || Q.value), A = p(""), N = p(null), Y = p(null);
    let P = 0;
    const M = [], f = b(() => C.value.flatMap((a) => a.agents).find((a) => a.name === (l.value.show_agent_picker ? H.value : l.value.default_agent))), J = b(() => !!f.value && !T.value && !$.value && G.value && !B.value), R = b(() => C.value.length > 0), j = p(!1);
    async function ct() {
      try {
        const { data: a } = await Rt.get("/api/v1/user/me");
        j.value = a?.security?.is_admin === !0;
      } catch {
        j.value = !1;
      }
    }
    const X = b(() => {
      const a = V.value.trim().toLowerCase();
      return a ? C.value.map((e) => ({
        title: e.title,
        agents: e.agents.filter((i) => i.title.toLowerCase().includes(a) || (i.comment || "").toLowerCase().includes(a))
      })).filter((e) => e.agents.length > 0) : C.value;
    });
    async function O() {
      const a = ++P;
      T.value = !R.value, $.value = "";
      try {
        const e = await n.chatAgents(k.value);
        a === P && (C.value = e.groups, l.value = e.screen, e.screen.show_agent_picker || S(), e.groups.length === 0 && ct(), e.groups.some((i) => i.agents.some((m) => m.name === H.value)) || (H.value = ""));
      } catch (e) {
        a === P && ($.value = e.message || "Could not load agents");
      } finally {
        a === P && (T.value = !1);
      }
    }
    function pt() {
      B.value || !R.value || (g.value ? S() : g.value = !0);
    }
    function S(a = !1) {
      g.value && (g.value = !1, V.value = "", a && tt(() => Y.value?.focus()));
    }
    function ft(a) {
      H.value = a.name, S(!0);
    }
    function ht() {
      window.location.reload();
    }
    function vt() {
      const a = f.value?.start_token;
      if (!J.value || !a) return;
      const e = crypto.getRandomValues(new Uint32Array(4)).join("-");
      z.value = e, A.value = "", S();
      const i = { id: e, token: a, message: l.value.show_message ? L.value : "" };
      s ? s.send(E, it, i) : w.layout.send(E, it, i);
    }
    function W(a) {
      a.sourcePanelId !== E || !Ht(a.payload) || (a.channel === rt && (G.value = a.payload.ready === !0, F.value = a.payload.pending === !0), !(a.channel !== ot || a.payload.id !== z.value) && a.payload.state !== "accepted" && (z.value = "", a.payload.state === "finished" && (Q.value = !0, L.value = ""), typeof a.payload.error == "string" && (A.value = a.payload.error)));
    }
    function Z(a) {
      g.value && N.value && !a.composedPath().includes(N.value) && S();
    }
    function mt(a) {
      a.key === "Escape" && g.value && (a.stopPropagation(), S(!0));
    }
    return St(g, (a) => {
      a && tt(() => N.value?.querySelector("#chat-start-search")?.focus());
    }), bt(O), Ct(() => {
      s ? M.push(s.subscribe(W)) : M.push(w.layout.on(rt, W), w.layout.on(ot, W)), s ? s.send(E, st, {}) : w.layout.send(E, st, {}), M.push(nt("nav.changed", () => {
        O();
      }), nt("welcome", () => {
        O();
      })), document.addEventListener("pointerdown", Z, !0);
    }), Tt(() => {
      P++, M.forEach((a) => a()), document.removeEventListener("pointerdown", Z, !0);
    }), (a, e) => (r(), o("section", {
      ref_key: "root",
      ref: N,
      class: $t(["kx-chat-start", { "kx-chat-start--sessions": k.value === "sessions" }]),
      "aria-label": "Start a chat",
      onKeydown: mt
    }, [
      u("div", Yt, [
        l.value.intro === "default" ? (r(), o("div", Jt, [
          k.value === "sessions" ? (r(), o("h2", Xt, "What can I help you with?")) : (r(), o(U, { key: 1 }, [
            u("span", Zt, [
              y(d(x), {
                icon: "tabler:message-circle",
                "aria-hidden": "true"
              })
            ]),
            e[5] || (e[5] = u("h2", { class: "kx-chat-start-title" }, "Start a chat", -1)),
            e[6] || (e[6] = u("p", { class: "kx-chat-start-text" }, "You can also open a previous session above.", -1))
          ], 64))
        ])) : l.value.intro === "markdown" ? (r(), o("div", {
          key: 1,
          class: "kx-chat-start-intro kx-chat-intro-markdown",
          "data-alignment": l.value.markdown_alignment,
          innerHTML: dt.value,
          onClick: e[0] || (e[0] = (i) => d(Qt)(i, d(w).navigate))
        }, null, 8, te)) : h("", !0),
        u("div", ee, [
          l.value.show_message ? (r(), o("label", ae, [
            e[7] || (e[7] = u("span", null, [
              v("Message "),
              u("span", { class: "kx-chat-start-optional" }, "(optional)")
            ], -1)),
            y(d(ut), {
              modelValue: L.value,
              "onUpdate:modelValue": e[1] || (e[1] = (i) => L.value = i),
              placeholder: "Type a message…",
              readonly: !!z.value,
              rows: "3",
              fluid: ""
            }, null, 8, ["modelValue", "readonly"])
          ])) : h("", !0),
          u("div", ne, [
            l.value.show_agent_picker ? (r(), o("div", re, [
              u("button", {
                ref_key: "trigger",
                ref: Y,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-chat-start-picker",
                "aria-controls": "chat-start-agents",
                "aria-expanded": g.value,
                disabled: T.value || B.value || !R.value,
                onClick: pt
              }, [
                y(d(x), {
                  icon: f.value?.icon || "wippy:agent",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                q((r(), o("span", se, [
                  v(_(f.value ? f.value.title : "Select agent"), 1)
                ])), [
                  [d(D)]
                ]),
                y(d(x), {
                  icon: "tabler:chevron-down",
                  "aria-hidden": "true"
                })
              ], 8, oe),
              g.value ? (r(), o("div", ie, [
                u("div", le, [
                  e[8] || (e[8] = u("label", {
                    class: "sr-only",
                    for: "chat-start-search"
                  }, "Search agents", -1)),
                  y(d(Pt), {
                    id: "chat-start-search",
                    modelValue: V.value,
                    "onUpdate:modelValue": e[2] || (e[2] = (i) => V.value = i),
                    type: "search",
                    placeholder: "Search agents…",
                    autocomplete: "off",
                    fluid: ""
                  }, null, 8, ["modelValue"])
                ]),
                u("div", ue, [
                  (r(!0), o(U, null, et(X.value, (i) => (r(), o(U, {
                    key: i.title
                  }, [
                    i.title ? (r(), o("div", de, _(i.title), 1)) : h("", !0),
                    (r(!0), o(U, null, et(i.agents, (m) => (r(), o("button", {
                      key: `${i.title}:${m.name}`,
                      type: "button",
                      class: "kx-chat-start-item",
                      "aria-current": f.value?.name === m.name ? "true" : void 0,
                      onClick: (Te) => ft(m)
                    }, [
                      u("span", pe, [
                        y(d(x), {
                          icon: m.icon || "wippy:agent",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        q((r(), o("span", fe, [
                          v(_(m.title || m.name), 1)
                        ])), [
                          [d(D)]
                        ])
                      ]),
                      m.comment ? q((r(), o("span", he, [
                        v(_(m.comment), 1)
                      ])), [
                        [d(D)]
                      ]) : h("", !0)
                    ], 8, ce))), 128))
                  ], 64))), 128)),
                  X.value.length === 0 ? (r(), o("p", ve, "No agents match.")) : h("", !0)
                ])
              ])) : h("", !0)
            ])) : f.value ? (r(), o("div", me, [
              y(d(x), {
                icon: f.value.icon || "wippy:agent",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              q((r(), o("span", ge, [
                v(_(f.value.title || f.value.name), 1)
              ])), [
                [d(D)]
              ])
            ])) : h("", !0),
            u("button", {
              type: "button",
              class: "kx-btn kx-btn-primary kx-chat-start-submit",
              disabled: !J.value,
              onClick: vt
            }, [
              B.value ? (r(), zt(d(x), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : h("", !0),
              e[9] || (e[9] = u("span", null, "Start chat", -1))
            ], 8, ye)
          ])
        ]),
        $.value ? (r(), o("p", xe, [
          v(_($.value) + " ", 1),
          u("button", {
            type: "button",
            class: "kx-chat-start-retry",
            onClick: O
          }, "Retry")
        ])) : T.value ? (r(), o("p", ke, "Loading agents…")) : !l.value.show_agent_picker && !f.value ? (r(), o("p", be, " The default agent is unavailable for your account. ")) : !R.value && j.value ? (r(), o("p", _e, [
          y(d(x), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          u("span", null, [
            e[10] || (e[10] = v(" No agents yet. Set up a model in ", -1)),
            u("a", {
              href: "/system/models",
              onClick: e[3] || (e[3] = at((i) => d(w).navigate("/system/models"), ["prevent"]))
            }, "System → Models"),
            e[11] || (e[11] = v(", then create an agent in ", -1)),
            u("a", {
              href: "/agents",
              onClick: e[4] || (e[4] = at((i) => d(w).navigate("/agents"), ["prevent"]))
            }, "Agents"),
            e[12] || (e[12] = v(". ", -1))
          ])
        ])) : R.value ? h("", !0) : (r(), o("p", we, [
          y(d(x), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          e[13] || (e[13] = v(" No agents available. Please contact your administrator. ", -1))
        ])),
        A.value ? (r(), o("p", Se, [
          v(_(A.value) + " ", 1),
          A.value === d(Vt) ? (r(), o("button", {
            key: 0,
            type: "button",
            class: "kx-chat-start-retry kx-chat-start-reload",
            onClick: ht
          }, "Reload")) : h("", !0)
        ])) : h("", !0)
      ])
    ], 34));
  }
});
Bt();
const Ne = {
  rootComponent: Ce,
  plugins: [_t]
};
export {
  Ne as mountConfig
};
//# sourceMappingURL=chat_empty_state-mount-DOdiXI_Z.js.map
