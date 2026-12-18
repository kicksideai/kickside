import { B as vt, f as mt, a as gt, n as yt, l as xt, P as kt } from "./wc-runtime-D-UdhneU.js";
import { mergeProps as st, openBlock as r, createElementBlock as i, defineComponent as bt, computed as b, ref as c, watch as _t, nextTick as X, onMounted as wt, onBeforeUnmount as St, normalizeClass as Ct, createElementVNode as s, Fragment as U, createVNode as g, unref as p, createCommentVNode as h, createTextVNode as S, toDisplayString as _, renderList as Z, createBlock as Tt, withModifiers as tt } from "vue";
import { Icon as y } from "@iconify/vue";
import { a as $t, s as zt } from "./index-CG8BrS0R.js";
import { host as x, on as et, api as At } from "@wippy-fe/proxy";
import { d as Rt, u as Pt } from "./useSessionsApi-BIuCYu5K.js";
import Et from "markdown-it";
import { i as Lt } from "./hostRoute-zAgJIcxb.js";
import { C as at, d as nt, g as P, a as rt, h as It, b as ot } from "./chatStart-CkrD1wpS.js";
var Vt = `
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
`, Ht = {
  root: function(n) {
    var o = n.instance, d = n.props;
    return ["p-textarea p-component", {
      "p-filled": o.$filled,
      "p-textarea-resizable ": d.autoResize,
      "p-textarea-sm p-inputfield-sm": d.size === "small",
      "p-textarea-lg p-inputfield-lg": d.size === "large",
      "p-invalid": o.$invalid,
      "p-variant-filled": o.$variant === "filled",
      "p-textarea-fluid": o.$fluid
    }];
  }
}, Bt = vt.extend({
  name: "textarea",
  style: Vt,
  classes: Ht
}), Mt = {
  name: "BaseTextarea",
  extends: $t,
  props: {
    autoResize: Boolean
  },
  style: Bt,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function E(t) {
  "@babel/helpers - typeof";
  return E = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, E(t);
}
function Nt(t, n, o) {
  return (n = Ot(n)) in t ? Object.defineProperty(t, n, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = o, t;
}
function Ot(t) {
  var n = Ut(t, "string");
  return E(n) == "symbol" ? n : n + "";
}
function Ut(t, n) {
  if (E(t) != "object" || !t) return t;
  var o = t[Symbol.toPrimitive];
  if (o !== void 0) {
    var d = o.call(t, n);
    if (E(d) != "object") return d;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var it = {
  name: "Textarea",
  extends: Mt,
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
        var n = this.$el.style.height, o = parseInt(n) || 0, d = this.$el.scrollHeight, k = !o || d > o, u = o && d < o;
        u ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : k && (this.$el.style.height = "".concat(d, "px"));
      }
    },
    onInput: function(n) {
      this.autoResize && this.resize(), this.writeValue(n.target.value, n);
    }
  },
  computed: {
    attrs: function() {
      return st(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return mt(Nt({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, qt = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Kt(t, n, o, d, k, u) {
  return r(), i("textarea", st({
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.invalid || void 0,
    "data-p": u.dataP,
    onInput: n[0] || (n[0] = function() {
      return u.onInput && u.onInput.apply(u, arguments);
    })
  }, u.attrs), null, 16, qt);
}
it.render = Kt;
const q = new Et({ html: !1, linkify: !0 }), Dt = q.validateLink.bind(q);
q.validateLink = (t) => {
  if (t.startsWith("//") || t.includes("\\") || !Dt(t)) return !1;
  const n = /^[a-z][a-z0-9+.-]*:/i.exec(t)?.[0].toLowerCase();
  return n === void 0 || n === "http:" || n === "https:" || n === "mailto:";
};
function jt(t) {
  return q.render(t);
}
function Wt(t, n) {
  if (t.button !== 0 || t.defaultPrevented || t.metaKey || t.ctrlKey || t.altKey || t.shiftKey) return;
  const d = (t.target instanceof Element ? t.target.closest("a[href]") : null)?.getAttribute("href");
  d?.startsWith("/") && !d.startsWith("//") && (t.preventDefault(), n(d));
}
const Ft = { class: "kx-chat-start-body" }, Gt = {
  key: 0,
  class: "kx-chat-start-intro"
}, Yt = {
  key: 0,
  class: "kx-chat-start-title"
}, Qt = { class: "kx-chat-start-icon" }, Jt = ["data-alignment", "innerHTML"], Xt = { class: "kx-chat-start-compose" }, Zt = {
  key: 0,
  class: "kx-chat-start-field"
}, te = { class: "kx-chat-start-controls" }, ee = {
  key: 0,
  class: "kx-chat-start-agent"
}, ae = ["aria-expanded", "disabled"], ne = {
  key: 0,
  id: "chat-start-agents",
  class: "kx-chat-start-menu"
}, re = { class: "kx-chat-start-search" }, oe = { class: "kx-chat-start-list" }, se = {
  key: 0,
  class: "kx-chat-start-group"
}, ie = ["aria-current", "onClick"], le = { class: "kx-chat-start-item-title" }, ue = {
  key: 0,
  class: "kx-chat-start-item-comment"
}, de = {
  key: 0,
  class: "kx-chat-start-empty"
}, ce = {
  key: 1,
  class: "kx-chat-start-default"
}, pe = ["disabled"], fe = {
  key: 2,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, he = {
  key: 3,
  class: "kx-chat-start-note",
  role: "status"
}, ve = {
  key: 4,
  class: "kx-chat-start-note",
  role: "status"
}, me = {
  key: 5,
  class: "kx-chat-start-note",
  role: "status"
}, ge = {
  key: 6,
  class: "kx-chat-start-note",
  role: "status"
}, ye = {
  key: 7,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, xe = /* @__PURE__ */ bt({
  __name: "ChatEmptyState",
  setup(t) {
    const n = Pt(), o = gt(), d = yt(), k = b(() => d.value?.surface === "sessions" ? "sessions" : "sidebar"), u = c(Rt(k.value)), lt = b(() => u.value.intro === "markdown" ? jt(u.value.markdown) : ""), L = c(""), C = c([]), I = c(""), T = c(!0), $ = c(""), m = c(!1), V = c(""), z = c(""), j = c(!1), W = c(!1), F = c(!1), H = b(() => !!z.value || j.value || F.value), A = c(""), B = c(null), G = c(null);
    let R = 0;
    const M = [], f = b(() => C.value.flatMap((a) => a.agents).find((a) => a.name === (u.value.show_agent_picker ? I.value : u.value.default_agent))), Y = b(() => !!f.value && !T.value && !$.value && W.value && !H.value), N = b(() => C.value.length > 0), K = c(!1);
    async function ut() {
      try {
        const { data: a } = await At.get("/api/v1/user/me");
        K.value = a?.security?.is_admin === !0;
      } catch {
        K.value = !1;
      }
    }
    const Q = b(() => {
      const a = V.value.trim().toLowerCase();
      return a ? C.value.map((e) => ({
        title: e.title,
        agents: e.agents.filter((l) => l.title.toLowerCase().includes(a) || (l.comment || "").toLowerCase().includes(a))
      })).filter((e) => e.agents.length > 0) : C.value;
    });
    async function O() {
      const a = ++R;
      T.value = !0, $.value = "";
      try {
        const e = await n.chatAgents(k.value);
        a === R && (C.value = e.groups, u.value = e.screen, e.screen.show_agent_picker || w(), e.groups.length === 0 && ut(), e.groups.some((l) => l.agents.some((v) => v.name === I.value)) || (I.value = ""));
      } catch (e) {
        a === R && ($.value = e.message || "Could not load agents");
      } finally {
        a === R && (T.value = !1);
      }
    }
    function dt() {
      H.value || !N.value || (m.value ? w() : m.value = !0);
    }
    function w(a = !1) {
      m.value && (m.value = !1, V.value = "", a && X(() => G.value?.focus()));
    }
    function ct(a) {
      I.value = a.name, w(!0);
    }
    function pt() {
      window.location.reload();
    }
    function ft() {
      const a = f.value?.start_token;
      if (!Y.value || !a) return;
      const e = crypto.getRandomValues(new Uint32Array(4)).join("-");
      z.value = e, A.value = "", w();
      const l = { id: e, token: a, message: u.value.show_message ? L.value : "" };
      o ? o.send(P, ot, l) : x.layout.send(P, ot, l);
    }
    function D(a) {
      a.sourcePanelId !== P || !Lt(a.payload) || (a.channel === at && (W.value = a.payload.ready === !0, j.value = a.payload.pending === !0), !(a.channel !== nt || a.payload.id !== z.value) && a.payload.state !== "accepted" && (z.value = "", a.payload.state === "finished" && (F.value = !0, L.value = ""), typeof a.payload.error == "string" && (A.value = a.payload.error)));
    }
    function J(a) {
      m.value && B.value && !a.composedPath().includes(B.value) && w();
    }
    function ht(a) {
      a.key === "Escape" && m.value && (a.stopPropagation(), w(!0));
    }
    return _t(m, (a) => {
      a && X(() => B.value?.querySelector("#chat-start-search")?.focus());
    }), xt(O), wt(() => {
      o ? M.push(o.subscribe(D)) : M.push(x.layout.on(at, D), x.layout.on(nt, D)), o ? o.send(P, rt, {}) : x.layout.send(P, rt, {}), M.push(et("nav.changed", () => {
        O();
      }), et("welcome", () => {
        O();
      })), document.addEventListener("pointerdown", J, !0);
    }), St(() => {
      R++, M.forEach((a) => a()), document.removeEventListener("pointerdown", J, !0);
    }), (a, e) => (r(), i("section", {
      ref_key: "root",
      ref: B,
      class: Ct(["kx-chat-start", { "kx-chat-start--sessions": k.value === "sessions" }]),
      "aria-label": "Start a chat",
      onKeydown: ht
    }, [
      s("div", Ft, [
        u.value.intro === "default" ? (r(), i("div", Gt, [
          k.value === "sessions" ? (r(), i("h2", Yt, "What can I help you with?")) : (r(), i(U, { key: 1 }, [
            s("span", Qt, [
              g(p(y), {
                icon: "tabler:message-circle",
                "aria-hidden": "true"
              })
            ]),
            e[6] || (e[6] = s("h2", { class: "kx-chat-start-title" }, "Start a chat", -1)),
            e[7] || (e[7] = s("p", { class: "kx-chat-start-text" }, "You can also open a previous chat above.", -1))
          ], 64))
        ])) : u.value.intro === "markdown" ? (r(), i("div", {
          key: 1,
          class: "kx-chat-start-intro kx-chat-intro-markdown",
          "data-alignment": u.value.markdown_alignment,
          innerHTML: lt.value,
          onClick: e[0] || (e[0] = (l) => p(Wt)(l, p(x).navigate))
        }, null, 8, Jt)) : h("", !0),
        s("div", Xt, [
          u.value.show_message ? (r(), i("label", Zt, [
            e[8] || (e[8] = s("span", null, [
              S("Message "),
              s("span", { class: "kx-chat-start-optional" }, "(optional)")
            ], -1)),
            g(p(it), {
              modelValue: L.value,
              "onUpdate:modelValue": e[1] || (e[1] = (l) => L.value = l),
              placeholder: "Type a message…",
              readonly: !!z.value,
              rows: "3",
              fluid: ""
            }, null, 8, ["modelValue", "readonly"])
          ])) : h("", !0),
          s("div", te, [
            u.value.show_agent_picker ? (r(), i("div", ee, [
              s("button", {
                ref_key: "trigger",
                ref: G,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-chat-start-picker",
                "aria-controls": "chat-start-agents",
                "aria-expanded": m.value,
                disabled: T.value || H.value || !N.value,
                onClick: dt
              }, [
                g(p(y), {
                  icon: f.value?.icon || "wippy:agent",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                s("span", null, _(f.value ? f.value.title : "Select agent"), 1),
                g(p(y), {
                  icon: "tabler:chevron-down",
                  "aria-hidden": "true"
                })
              ], 8, ae),
              m.value ? (r(), i("div", ne, [
                s("div", re, [
                  e[9] || (e[9] = s("label", {
                    class: "sr-only",
                    for: "chat-start-search"
                  }, "Search agents", -1)),
                  g(p(zt), {
                    id: "chat-start-search",
                    modelValue: V.value,
                    "onUpdate:modelValue": e[2] || (e[2] = (l) => V.value = l),
                    type: "search",
                    placeholder: "Search agents…",
                    autocomplete: "off",
                    fluid: ""
                  }, null, 8, ["modelValue"])
                ]),
                s("div", oe, [
                  (r(!0), i(U, null, Z(Q.value, (l) => (r(), i(U, {
                    key: l.title
                  }, [
                    l.title ? (r(), i("div", se, _(l.title), 1)) : h("", !0),
                    (r(!0), i(U, null, Z(l.agents, (v) => (r(), i("button", {
                      key: `${l.title}:${v.name}`,
                      type: "button",
                      class: "kx-chat-start-item",
                      "aria-current": f.value?.name === v.name ? "true" : void 0,
                      onClick: (ke) => ct(v)
                    }, [
                      s("span", le, [
                        g(p(y), {
                          icon: v.icon || "wippy:agent",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        s("span", null, _(v.title || v.name), 1)
                      ]),
                      v.comment ? (r(), i("span", ue, _(v.comment), 1)) : h("", !0)
                    ], 8, ie))), 128))
                  ], 64))), 128)),
                  Q.value.length === 0 ? (r(), i("p", de, "No agents match.")) : h("", !0)
                ])
              ])) : h("", !0)
            ])) : f.value ? (r(), i("div", ce, [
              g(p(y), {
                icon: f.value.icon || "wippy:agent",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              s("span", null, _(f.value.title || f.value.name), 1)
            ])) : h("", !0),
            s("button", {
              type: "button",
              class: "kx-btn kx-btn-primary kx-chat-start-submit",
              disabled: !Y.value,
              onClick: ft
            }, [
              H.value ? (r(), Tt(p(y), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : h("", !0),
              e[10] || (e[10] = s("span", null, "Start chat", -1))
            ], 8, pe)
          ])
        ]),
        $.value ? (r(), i("p", fe, [
          S(_($.value) + " ", 1),
          s("button", {
            type: "button",
            class: "kx-chat-start-retry",
            onClick: O
          }, "Retry")
        ])) : T.value ? (r(), i("p", he, "Loading agents…")) : !u.value.show_agent_picker && !f.value ? (r(), i("p", ve, " The default agent is unavailable for your account. ")) : !N.value && K.value ? (r(), i("p", me, [
          g(p(y), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          s("span", null, [
            e[11] || (e[11] = S(" No agents yet. Set up a model in ", -1)),
            s("a", {
              href: "/system/models",
              onClick: e[3] || (e[3] = tt((l) => p(x).navigate("/system/models"), ["prevent"]))
            }, "System → Models"),
            e[12] || (e[12] = S(", then create an agent in ", -1)),
            s("a", {
              href: "/agents",
              onClick: e[4] || (e[4] = tt((l) => p(x).navigate("/agents"), ["prevent"]))
            }, "Agents"),
            e[13] || (e[13] = S(". ", -1))
          ])
        ])) : N.value ? h("", !0) : (r(), i("p", ge, [
          g(p(y), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          e[14] || (e[14] = s("span", null, "You have no agents yet.", -1)),
          s("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm kx-chat-start-create",
            onClick: e[5] || (e[5] = (l) => p(x).navigate("/agents"))
          }, "Create an agent")
        ])),
        A.value ? (r(), i("p", ye, [
          S(_(A.value) + " ", 1),
          A.value === p(It) ? (r(), i("button", {
            key: 0,
            type: "button",
            class: "kx-chat-start-retry kx-chat-start-reload",
            onClick: pt
          }, "Reload")) : h("", !0)
        ])) : h("", !0)
      ])
    ], 34));
  }
}), Re = {
  rootComponent: xe,
  plugins: [kt]
};
export {
  Re as mountConfig
};
//# sourceMappingURL=chat_empty_state-mount-B8uvc-y_.js.map
