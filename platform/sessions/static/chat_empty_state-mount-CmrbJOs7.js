import { B as be, g as _e, b as we, u as Se, m as Ce, P as Te } from "./wc-runtime-BBSBE2tV.js";
import { mergeProps as pe, openBlock as s, createElementBlock as r, defineComponent as Ae, computed as b, ref as d, watch as $e, nextTick as se, onMounted as ze, onBeforeUnmount as Pe, normalizeClass as Re, createElementVNode as p, Fragment as K, createVNode as g, unref as u, createCommentVNode as v, createTextVNode as m, withDirectives as W, toDisplayString as _, renderList as re, createBlock as Ee, withModifiers as oe } from "vue";
import { v as j } from "./cutTitle-D7TT1NGn.js";
import { Icon as x } from "@iconify/vue";
import { a as Ie, s as Le } from "./index-CkLygmcI.js";
import { host as w, on as ie, api as Q } from "@wippy-fe/proxy";
import { d as He, u as Ve } from "./useSessionsApi-BIuCYu5K.js";
import Be from "markdown-it";
import { i as Me } from "./hostRoute-BJSD5zt1.js";
import { C as le, d as ue, g as E, a as de, h as Ne, b as ce } from "./chatStart-Dv-rmfnJ.js";
import { r as Oe } from "./hostIcons-CevQQneV.js";
var Ue = `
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
`, qe = {
  root: function(n) {
    var i = n.instance, c = n.props;
    return ["p-textarea p-component", {
      "p-filled": i.$filled,
      "p-textarea-resizable ": c.autoResize,
      "p-textarea-sm p-inputfield-sm": c.size === "small",
      "p-textarea-lg p-inputfield-lg": c.size === "large",
      "p-invalid": i.$invalid,
      "p-variant-filled": i.$variant === "filled",
      "p-textarea-fluid": i.$fluid
    }];
  }
}, De = be.extend({
  name: "textarea",
  style: Ue,
  classes: qe
}), Ke = {
  name: "BaseTextarea",
  extends: Ie,
  props: {
    autoResize: Boolean
  },
  style: De,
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
function We(t, n, i) {
  return (n = je(n)) in t ? Object.defineProperty(t, n, { value: i, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = i, t;
}
function je(t) {
  var n = Fe(t, "string");
  return I(n) == "symbol" ? n : n + "";
}
function Fe(t, n) {
  if (I(t) != "object" || !t) return t;
  var i = t[Symbol.toPrimitive];
  if (i !== void 0) {
    var c = i.call(t, n);
    if (I(c) != "object") return c;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var fe = {
  name: "Textarea",
  extends: Ke,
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
        var n = this.$el.style.height, i = parseInt(n) || 0, c = this.$el.scrollHeight, k = !i || c > i, l = i && c < i;
        l ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : k && (this.$el.style.height = "".concat(c, "px"));
      }
    },
    onInput: function(n) {
      this.autoResize && this.resize(), this.writeValue(n.target.value, n);
    }
  },
  computed: {
    attrs: function() {
      return pe(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return _e(We({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ge = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Qe(t, n, i, c, k, l) {
  return s(), r("textarea", pe({
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.invalid || void 0,
    "data-p": l.dataP,
    onInput: n[0] || (n[0] = function() {
      return l.onInput && l.onInput.apply(l, arguments);
    })
  }, l.attrs), null, 16, Ge);
}
fe.render = Qe;
const F = new Be({ html: !1, linkify: !0 }), Ye = F.validateLink.bind(F);
F.validateLink = (t) => {
  if (t.startsWith("//") || t.includes("\\") || !Ye(t)) return !1;
  const n = /^[a-z][a-z0-9+.-]*:/i.exec(t)?.[0].toLowerCase();
  return n === void 0 || n === "http:" || n === "https:" || n === "mailto:";
};
function Je(t) {
  return F.render(t);
}
function Xe(t, n) {
  if (t.button !== 0 || t.defaultPrevented || t.metaKey || t.ctrlKey || t.altKey || t.shiftKey) return;
  const c = (t.target instanceof Element ? t.target.closest("a[href]") : null)?.getAttribute("href");
  c?.startsWith("/") && !c.startsWith("//") && (t.preventDefault(), n(c));
}
const Ze = { class: "kx-chat-start-body" }, et = {
  key: 0,
  class: "kx-chat-start-intro"
}, tt = {
  key: 0,
  class: "kx-chat-start-title"
}, at = { class: "kx-chat-start-icon" }, nt = ["data-alignment", "innerHTML"], st = { class: "kx-chat-start-compose" }, rt = {
  key: 0,
  class: "kx-chat-start-field"
}, ot = { class: "kx-chat-start-controls" }, it = {
  key: 0,
  class: "kx-chat-start-agent"
}, lt = ["aria-expanded", "disabled"], ut = { class: "kx-cut" }, dt = {
  key: 0,
  id: "chat-start-agents",
  class: "kx-chat-start-menu"
}, ct = { class: "kx-chat-start-search" }, pt = { class: "kx-chat-start-list" }, ft = {
  key: 0,
  class: "kx-chat-start-group"
}, ht = ["aria-current", "onClick"], vt = { class: "kx-chat-start-item-title" }, mt = { class: "kx-cut" }, yt = {
  key: 0,
  class: "kx-chat-start-item-comment kx-cut"
}, gt = {
  key: 0,
  class: "kx-chat-start-empty"
}, xt = {
  key: 1,
  class: "kx-chat-start-default"
}, kt = { class: "kx-cut" }, bt = ["disabled"], _t = {
  key: 2,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, wt = {
  key: 3,
  class: "kx-chat-start-note",
  role: "status"
}, St = {
  key: 4,
  class: "kx-chat-start-note",
  role: "status"
}, Ct = {
  key: 5,
  class: "kx-chat-start-note",
  role: "status"
}, Tt = { key: 1 }, At = { key: 3 }, $t = {
  key: 6,
  class: "kx-chat-start-note",
  role: "status"
}, zt = {
  key: 7,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, Pt = /* @__PURE__ */ Ae({
  __name: "ChatEmptyState",
  setup(t) {
    const n = Ve(), i = we(), c = Se(), k = b(() => c.value?.surface === "sessions" ? "sessions" : "sidebar"), l = d(He(k.value)), he = b(() => l.value.intro === "markdown" ? Je(l.value.markdown) : ""), L = d(""), C = d([]), H = d(""), T = d(!0), A = d(""), y = d(!1), V = d(""), $ = d(""), Y = d(!1), J = d(!1), X = d(!1), B = b(() => !!$.value || Y.value || X.value), z = d(""), M = d(null), Z = d(null);
    let P = 0;
    const N = [], h = b(() => C.value.flatMap((a) => a.agents).find((a) => a.name === (l.value.show_agent_picker ? H.value : l.value.default_agent))), ee = b(() => !!h.value && !T.value && !A.value && J.value && !B.value), R = b(() => C.value.length > 0), O = d(!1), U = d(!1), q = d(!1);
    function te(a) {
      const e = String(a || "").trim();
      if (!e) return "";
      const o = e.startsWith("/") ? e : `/${e}`;
      return o.length > 1 ? o.replace(/\/+$/, "") : o;
    }
    async function ve() {
      U.value = !1, q.value = !1;
      try {
        const { data: e } = await Q.get("/api/v1/user/me");
        O.value = e?.security?.is_admin === !0;
      } catch {
        O.value = !1;
        return;
      }
      if (!O.value) return;
      let a = !1;
      try {
        const { data: e } = await Q.get("/api/v1/nav/list"), o = e?.success && Array.isArray(e.items) ? e.items : [];
        a = o.some((f) => te(f?.path) === "/system"), q.value = o.some((f) => te(f?.path) === "/agents");
      } catch {
        a = !1, q.value = !1;
      }
      if (a)
        try {
          const { data: e } = await Q.get("/api/v1/settings/tabs");
          U.value = !!(e?.success && Array.isArray(e.tabs) && e.tabs.some((o) => o?.key === "models"));
        } catch {
          U.value = !1;
        }
    }
    const ae = b(() => {
      const a = V.value.trim().toLowerCase();
      return a ? C.value.map((e) => ({
        title: e.title,
        agents: e.agents.filter((o) => o.title.toLowerCase().includes(a) || (o.comment || "").toLowerCase().includes(a))
      })).filter((e) => e.agents.length > 0) : C.value;
    });
    async function D() {
      const a = ++P;
      T.value = !R.value, A.value = "";
      try {
        const e = await n.chatAgents(k.value);
        a === P && (C.value = e.groups, l.value = e.screen, e.screen.show_agent_picker || S(), e.groups.length === 0 && ve(), e.groups.some((o) => o.agents.some((f) => f.name === H.value)) || (H.value = ""));
      } catch (e) {
        a === P && (A.value = e.message || "Could not load agents");
      } finally {
        a === P && (T.value = !1);
      }
    }
    function me() {
      B.value || !R.value || (y.value ? S() : y.value = !0);
    }
    function S(a = !1) {
      y.value && (y.value = !1, V.value = "", a && se(() => Z.value?.focus()));
    }
    function ye(a) {
      H.value = a.name, S(!0);
    }
    function ge() {
      window.location.reload();
    }
    function xe() {
      const a = h.value?.start_token;
      if (!ee.value || !a) return;
      const e = crypto.getRandomValues(new Uint32Array(4)).join("-");
      $.value = e, z.value = "", S();
      const o = { id: e, token: a, message: l.value.show_message ? L.value : "" };
      i ? i.send(E, ce, o) : w.layout.send(E, ce, o);
    }
    function G(a) {
      a.sourcePanelId !== E || !Me(a.payload) || (a.channel === le && (J.value = a.payload.ready === !0, Y.value = a.payload.pending === !0), !(a.channel !== ue || a.payload.id !== $.value) && a.payload.state !== "accepted" && ($.value = "", a.payload.state === "finished" && (X.value = !0, L.value = ""), typeof a.payload.error == "string" && (z.value = a.payload.error)));
    }
    function ne(a) {
      y.value && M.value && !a.composedPath().includes(M.value) && S();
    }
    function ke(a) {
      a.key === "Escape" && y.value && (a.stopPropagation(), S(!0));
    }
    return $e(y, (a) => {
      a && se(() => M.value?.querySelector("#chat-start-search")?.focus());
    }), Ce(D), ze(() => {
      i ? N.push(i.subscribe(G)) : N.push(w.layout.on(le, G), w.layout.on(ue, G)), i ? i.send(E, de, {}) : w.layout.send(E, de, {}), N.push(ie("nav.changed", () => {
        D();
      }), ie("welcome", () => {
        D();
      })), document.addEventListener("pointerdown", ne, !0);
    }), Pe(() => {
      P++, N.forEach((a) => a()), document.removeEventListener("pointerdown", ne, !0);
    }), (a, e) => (s(), r("section", {
      ref_key: "root",
      ref: M,
      class: Re(["kx-chat-start", { "kx-chat-start--sessions": k.value === "sessions" }]),
      "aria-label": "Start a chat",
      onKeydown: ke
    }, [
      p("div", Ze, [
        l.value.intro === "default" ? (s(), r("div", et, [
          k.value === "sessions" ? (s(), r("h2", tt, "What can I help you with?")) : (s(), r(K, { key: 1 }, [
            p("span", at, [
              g(u(x), {
                icon: "tabler:message-circle",
                "aria-hidden": "true"
              })
            ]),
            e[5] || (e[5] = p("h2", { class: "kx-chat-start-title" }, "Start a chat", -1)),
            e[6] || (e[6] = p("p", { class: "kx-chat-start-text" }, "You can also open a previous session above.", -1))
          ], 64))
        ])) : l.value.intro === "markdown" ? (s(), r("div", {
          key: 1,
          class: "kx-chat-start-intro kx-chat-intro-markdown",
          "data-alignment": l.value.markdown_alignment,
          innerHTML: he.value,
          onClick: e[0] || (e[0] = (o) => u(Xe)(o, u(w).navigate))
        }, null, 8, nt)) : v("", !0),
        p("div", st, [
          l.value.show_message ? (s(), r("label", rt, [
            e[7] || (e[7] = p("span", null, [
              m("Message "),
              p("span", { class: "kx-chat-start-optional" }, "(optional)")
            ], -1)),
            g(u(fe), {
              modelValue: L.value,
              "onUpdate:modelValue": e[1] || (e[1] = (o) => L.value = o),
              placeholder: "Type a message…",
              readonly: !!$.value,
              rows: "3",
              fluid: ""
            }, null, 8, ["modelValue", "readonly"])
          ])) : v("", !0),
          p("div", ot, [
            l.value.show_agent_picker ? (s(), r("div", it, [
              p("button", {
                ref_key: "trigger",
                ref: Z,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-chat-start-picker",
                "aria-controls": "chat-start-agents",
                "aria-expanded": y.value,
                disabled: T.value || B.value || !R.value,
                onClick: me
              }, [
                g(u(x), {
                  icon: h.value?.icon || "wippy:agent",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                W((s(), r("span", ut, [
                  m(_(h.value ? h.value.title : "Select agent"), 1)
                ])), [
                  [u(j)]
                ]),
                g(u(x), {
                  icon: "tabler:chevron-down",
                  "aria-hidden": "true"
                })
              ], 8, lt),
              y.value ? (s(), r("div", dt, [
                p("div", ct, [
                  e[8] || (e[8] = p("label", {
                    class: "sr-only",
                    for: "chat-start-search"
                  }, "Search agents", -1)),
                  g(u(Le), {
                    id: "chat-start-search",
                    modelValue: V.value,
                    "onUpdate:modelValue": e[2] || (e[2] = (o) => V.value = o),
                    type: "search",
                    placeholder: "Search agents…",
                    autocomplete: "off",
                    fluid: ""
                  }, null, 8, ["modelValue"])
                ]),
                p("div", pt, [
                  (s(!0), r(K, null, re(ae.value, (o) => (s(), r(K, {
                    key: o.title
                  }, [
                    o.title ? (s(), r("div", ft, _(o.title), 1)) : v("", !0),
                    (s(!0), r(K, null, re(o.agents, (f) => (s(), r("button", {
                      key: `${o.title}:${f.name}`,
                      type: "button",
                      class: "kx-chat-start-item",
                      "aria-current": h.value?.name === f.name ? "true" : void 0,
                      onClick: (Rt) => ye(f)
                    }, [
                      p("span", vt, [
                        g(u(x), {
                          icon: f.icon || "wippy:agent",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        W((s(), r("span", mt, [
                          m(_(f.title || f.name), 1)
                        ])), [
                          [u(j)]
                        ])
                      ]),
                      f.comment ? W((s(), r("span", yt, [
                        m(_(f.comment), 1)
                      ])), [
                        [u(j)]
                      ]) : v("", !0)
                    ], 8, ht))), 128))
                  ], 64))), 128)),
                  ae.value.length === 0 ? (s(), r("p", gt, "No agents match.")) : v("", !0)
                ])
              ])) : v("", !0)
            ])) : h.value ? (s(), r("div", xt, [
              g(u(x), {
                icon: h.value.icon || "wippy:agent",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              W((s(), r("span", kt, [
                m(_(h.value.title || h.value.name), 1)
              ])), [
                [u(j)]
              ])
            ])) : v("", !0),
            p("button", {
              type: "button",
              class: "kx-btn kx-btn-primary kx-chat-start-submit",
              disabled: !ee.value,
              onClick: xe
            }, [
              B.value ? (s(), Ee(u(x), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : v("", !0),
              e[9] || (e[9] = p("span", null, "Start chat", -1))
            ], 8, bt)
          ])
        ]),
        A.value ? (s(), r("p", _t, [
          m(_(A.value) + " ", 1),
          p("button", {
            type: "button",
            class: "kx-chat-start-retry",
            onClick: D
          }, "Retry")
        ])) : T.value ? (s(), r("p", wt, "Loading agents…")) : !l.value.show_agent_picker && !h.value ? (s(), r("p", St, " The default agent is unavailable for your account. ")) : !R.value && O.value ? (s(), r("p", Ct, [
          g(u(x), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          p("span", null, [
            e[10] || (e[10] = m(" No agents yet. Set up a model in ", -1)),
            U.value ? (s(), r("a", {
              key: 0,
              href: "/system/models",
              onClick: e[3] || (e[3] = oe((o) => u(w).navigate("/system/models"), ["prevent"]))
            }, "System → Models")) : (s(), r("span", Tt, "System → Models")),
            e[11] || (e[11] = m(", then create an agent in ", -1)),
            q.value ? (s(), r("a", {
              key: 2,
              href: "/agents",
              onClick: e[4] || (e[4] = oe((o) => u(w).navigate("/agents"), ["prevent"]))
            }, "Agents")) : (s(), r("span", At, "Agents")),
            e[12] || (e[12] = m(". ", -1))
          ])
        ])) : R.value ? v("", !0) : (s(), r("p", $t, [
          g(u(x), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          e[13] || (e[13] = m(" No agents available. Please contact your administrator. ", -1))
        ])),
        z.value ? (s(), r("p", zt, [
          m(_(z.value) + " ", 1),
          z.value === u(Ne) ? (s(), r("button", {
            key: 0,
            type: "button",
            class: "kx-chat-start-retry kx-chat-start-reload",
            onClick: ge
          }, "Reload")) : v("", !0)
        ])) : v("", !0)
      ])
    ], 34));
  }
});
Oe();
const Dt = {
  rootComponent: Pt,
  plugins: [Te]
};
export {
  Dt as mountConfig
};
//# sourceMappingURL=chat_empty_state-mount-CmrbJOs7.js.map
