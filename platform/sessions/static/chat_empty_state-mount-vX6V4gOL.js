import { B as ce, f as pe, a as fe, n as he, l as ve, P as me } from "./wc-runtime-D-UdhneU.js";
import { mergeProps as ne, openBlock as r, createElementBlock as o, defineComponent as ge, computed as b, ref as c, watch as ye, nextTick as J, onMounted as xe, onBeforeUnmount as be, normalizeClass as ke, createElementVNode as u, Fragment as B, createVNode as g, unref as p, createCommentVNode as h, createTextVNode as N, toDisplayString as k, renderList as X, createBlock as _e } from "vue";
import { Icon as _ } from "@iconify/vue";
import { a as we, s as Se } from "./index-CG8BrS0R.js";
import { host as M, on as Z } from "@wippy-fe/proxy";
import { d as Te, u as Ce } from "./useSessionsApi-BIuCYu5K.js";
import ze from "markdown-it";
import { i as $e } from "./hostRoute-zAgJIcxb.js";
import { b as ee, a as te, f as Pe, g as D, C as ae } from "./chatStart-CLGIvA8O.js";
var Ae = `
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
`, Ee = {
  root: function(t) {
    var s = t.instance, d = t.props;
    return ["p-textarea p-component", {
      "p-filled": s.$filled,
      "p-textarea-resizable ": d.autoResize,
      "p-textarea-sm p-inputfield-sm": d.size === "small",
      "p-textarea-lg p-inputfield-lg": d.size === "large",
      "p-invalid": s.$invalid,
      "p-variant-filled": s.$variant === "filled",
      "p-textarea-fluid": s.$fluid
    }];
  }
}, Re = ce.extend({
  name: "textarea",
  style: Ae,
  classes: Ee
}), Le = {
  name: "BaseTextarea",
  extends: we,
  props: {
    autoResize: Boolean
  },
  style: Re,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function P(e) {
  "@babel/helpers - typeof";
  return P = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, P(e);
}
function Ie(e, t, s) {
  return (t = Ve(t)) in e ? Object.defineProperty(e, t, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = s, e;
}
function Ve(e) {
  var t = He(e, "string");
  return P(t) == "symbol" ? t : t + "";
}
function He(e, t) {
  if (P(e) != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var d = s.call(e, t);
    if (P(d) != "object") return d;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var re = {
  name: "Textarea",
  extends: Le,
  inheritAttrs: !1,
  observer: null,
  mounted: function() {
    var t = this;
    this.autoResize && (this.observer = new ResizeObserver(function() {
      requestAnimationFrame(function() {
        t.resize();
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
        var t = this.$el.style.height, s = parseInt(t) || 0, d = this.$el.scrollHeight, y = !s || d > s, i = s && d < s;
        i ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : y && (this.$el.style.height = "".concat(d, "px"));
      }
    },
    onInput: function(t) {
      this.autoResize && this.resize(), this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return ne(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return pe(Ie({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Be = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Ne(e, t, s, d, y, i) {
  return r(), o("textarea", ne({
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.invalid || void 0,
    "data-p": i.dataP,
    onInput: t[0] || (t[0] = function() {
      return i.onInput && i.onInput.apply(i, arguments);
    })
  }, i.attrs), null, 16, Be);
}
re.render = Ne;
const O = new ze({ html: !1, linkify: !0 }), Me = O.validateLink.bind(O);
O.validateLink = (e) => {
  if (e.startsWith("//") || e.includes("\\") || !Me(e)) return !1;
  const t = /^[a-z][a-z0-9+.-]*:/i.exec(e)?.[0].toLowerCase();
  return t === void 0 || t === "http:" || t === "https:" || t === "mailto:";
};
function Oe(e) {
  return O.render(e);
}
function Ue(e, t) {
  if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const d = (e.target instanceof Element ? e.target.closest("a[href]") : null)?.getAttribute("href");
  d?.startsWith("/") && !d.startsWith("//") && (e.preventDefault(), t(d));
}
const qe = { class: "kx-chat-start-body" }, Ke = {
  key: 0,
  class: "kx-chat-start-intro"
}, De = {
  key: 0,
  class: "kx-chat-start-title"
}, je = { class: "kx-chat-start-icon" }, We = ["data-alignment", "innerHTML"], Fe = { class: "kx-chat-start-compose" }, Ge = {
  key: 0,
  class: "kx-chat-start-field"
}, Qe = { class: "kx-chat-start-controls" }, Ye = {
  key: 0,
  class: "kx-chat-start-agent"
}, Je = ["aria-expanded", "disabled"], Xe = {
  key: 0,
  id: "chat-start-agents",
  class: "kx-chat-start-menu"
}, Ze = { class: "kx-chat-start-search" }, et = { class: "kx-chat-start-list" }, tt = {
  key: 0,
  class: "kx-chat-start-group"
}, at = ["aria-current", "onClick"], nt = { class: "kx-chat-start-item-title" }, rt = {
  key: 0,
  class: "kx-chat-start-item-comment"
}, ot = {
  key: 0,
  class: "kx-chat-start-empty"
}, st = {
  key: 1,
  class: "kx-chat-start-default"
}, it = ["disabled"], lt = {
  key: 2,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, ut = {
  key: 3,
  class: "kx-chat-start-note",
  role: "status"
}, dt = {
  key: 4,
  class: "kx-chat-start-note",
  role: "status"
}, ct = {
  key: 5,
  class: "kx-chat-start-note",
  role: "status"
}, pt = {
  key: 6,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, ft = /* @__PURE__ */ ge({
  __name: "ChatEmptyState",
  setup(e) {
    const t = Ce(), s = fe(), d = he(), y = b(() => d.value?.surface === "sessions" ? "sessions" : "sidebar"), i = c(Te(y.value)), oe = b(() => i.value.intro === "markdown" ? Oe(i.value.markdown) : ""), A = c(""), T = c([]), E = c(""), C = c(!0), z = c(""), m = c(!1), R = c(""), x = c(""), j = c(!1), W = c(!1), L = b(() => !!x.value || j.value || W.value), w = c(""), I = c(null), F = c(null);
    let $ = 0, U;
    const V = [], f = b(() => T.value.flatMap((a) => a.agents).find((a) => a.name === (i.value.show_agent_picker ? E.value : i.value.default_agent))), G = b(() => !!f.value && !C.value && !z.value && !L.value), q = b(() => T.value.length > 0), Q = b(() => {
      const a = R.value.trim().toLowerCase();
      return a ? T.value.map((n) => ({
        title: n.title,
        agents: n.agents.filter((l) => l.title.toLowerCase().includes(a) || (l.comment || "").toLowerCase().includes(a))
      })).filter((n) => n.agents.length > 0) : T.value;
    });
    async function H() {
      const a = ++$;
      C.value = !0, z.value = "";
      try {
        const n = await t.chatAgents(y.value);
        a === $ && (T.value = n.groups, i.value = n.screen, n.screen.show_agent_picker || S(), n.groups.some((l) => l.agents.some((v) => v.name === E.value)) || (E.value = ""));
      } catch (n) {
        a === $ && (z.value = n.message || "Could not load agents");
      } finally {
        a === $ && (C.value = !1);
      }
    }
    function se() {
      L.value || !q.value || (m.value ? S() : m.value = !0);
    }
    function S(a = !1) {
      m.value && (m.value = !1, R.value = "", a && J(() => F.value?.focus()));
    }
    function ie(a) {
      E.value = a.name, S(!0);
    }
    function le() {
      window.location.reload();
    }
    function ue() {
      const a = f.value?.start_token;
      if (!G.value || !a) return;
      const n = crypto.getRandomValues(new Uint32Array(4)).join("-");
      x.value = n, w.value = "", S(), U = setTimeout(() => {
        x.value === n && (x.value = "", w.value = "Chat did not respond. Please try again.");
      }, 5e3);
      const l = { id: n, token: a, message: i.value.show_message ? A.value : "" };
      s ? s.send(D, ae, l) : M.layout.send(D, ae, l);
    }
    function K(a) {
      a.sourcePanelId !== D || !$e(a.payload) || (a.channel === ee && (j.value = a.payload.pending === !0), !(a.channel !== te || a.payload.id !== x.value) && (clearTimeout(U), a.payload.state !== "accepted" && (x.value = "", a.payload.state === "finished" && (W.value = !0, A.value = ""), typeof a.payload.error == "string" && (w.value = a.payload.error))));
    }
    function Y(a) {
      m.value && I.value && !a.composedPath().includes(I.value) && S();
    }
    function de(a) {
      a.key === "Escape" && m.value && (a.stopPropagation(), S(!0));
    }
    return ye(m, (a) => {
      a && J(() => I.value?.querySelector("#chat-start-search")?.focus());
    }), ve(H), xe(() => {
      s ? V.push(s.subscribe(K)) : V.push(M.layout.on(ee, K), M.layout.on(te, K)), V.push(Z("nav.changed", () => {
        H();
      }), Z("welcome", () => {
        H();
      })), document.addEventListener("pointerdown", Y, !0);
    }), be(() => {
      $++, clearTimeout(U), V.forEach((a) => a()), document.removeEventListener("pointerdown", Y, !0);
    }), (a, n) => (r(), o("section", {
      ref_key: "root",
      ref: I,
      class: ke(["kx-chat-start", { "kx-chat-start--sessions": y.value === "sessions" }]),
      "aria-label": "Start a chat",
      onKeydown: de
    }, [
      u("div", qe, [
        i.value.intro === "default" ? (r(), o("div", Ke, [
          y.value === "sessions" ? (r(), o("h2", De, "What can I help you with?")) : (r(), o(B, { key: 1 }, [
            u("span", je, [
              g(p(_), {
                icon: "tabler:message-circle",
                "aria-hidden": "true"
              })
            ]),
            n[3] || (n[3] = u("h2", { class: "kx-chat-start-title" }, "Start a chat", -1)),
            n[4] || (n[4] = u("p", { class: "kx-chat-start-text" }, "You can also open a previous session above.", -1))
          ], 64))
        ])) : i.value.intro === "markdown" ? (r(), o("div", {
          key: 1,
          class: "kx-chat-start-intro kx-chat-intro-markdown",
          "data-alignment": i.value.markdown_alignment,
          innerHTML: oe.value,
          onClick: n[0] || (n[0] = (l) => p(Ue)(l, p(M).navigate))
        }, null, 8, We)) : h("", !0),
        u("div", Fe, [
          i.value.show_message ? (r(), o("label", Ge, [
            n[5] || (n[5] = u("span", null, [
              N("Message "),
              u("span", { class: "kx-chat-start-optional" }, "(optional)")
            ], -1)),
            g(p(re), {
              modelValue: A.value,
              "onUpdate:modelValue": n[1] || (n[1] = (l) => A.value = l),
              placeholder: "Type a message…",
              readonly: !!x.value,
              rows: "3",
              fluid: ""
            }, null, 8, ["modelValue", "readonly"])
          ])) : h("", !0),
          u("div", Qe, [
            i.value.show_agent_picker ? (r(), o("div", Ye, [
              u("button", {
                ref_key: "trigger",
                ref: F,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-chat-start-picker",
                "aria-controls": "chat-start-agents",
                "aria-expanded": m.value,
                disabled: C.value || L.value || !q.value,
                onClick: se
              }, [
                g(p(_), {
                  icon: f.value?.icon || "wippy:agent",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", null, k(f.value ? f.value.title : "Select agent"), 1),
                g(p(_), {
                  icon: "tabler:chevron-down",
                  "aria-hidden": "true"
                })
              ], 8, Je),
              m.value ? (r(), o("div", Xe, [
                u("div", Ze, [
                  n[6] || (n[6] = u("label", {
                    class: "sr-only",
                    for: "chat-start-search"
                  }, "Search agents", -1)),
                  g(p(Se), {
                    id: "chat-start-search",
                    modelValue: R.value,
                    "onUpdate:modelValue": n[2] || (n[2] = (l) => R.value = l),
                    type: "search",
                    placeholder: "Search agents…",
                    autocomplete: "off",
                    fluid: ""
                  }, null, 8, ["modelValue"])
                ]),
                u("div", et, [
                  (r(!0), o(B, null, X(Q.value, (l) => (r(), o(B, {
                    key: l.title
                  }, [
                    l.title ? (r(), o("div", tt, k(l.title), 1)) : h("", !0),
                    (r(!0), o(B, null, X(l.agents, (v) => (r(), o("button", {
                      key: `${l.title}:${v.name}`,
                      type: "button",
                      class: "kx-chat-start-item",
                      "aria-current": f.value?.name === v.name ? "true" : void 0,
                      onClick: (ht) => ie(v)
                    }, [
                      u("span", nt, [
                        g(p(_), {
                          icon: v.icon || "wippy:agent",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        u("span", null, k(v.title || v.name), 1)
                      ]),
                      v.comment ? (r(), o("span", rt, k(v.comment), 1)) : h("", !0)
                    ], 8, at))), 128))
                  ], 64))), 128)),
                  Q.value.length === 0 ? (r(), o("p", ot, "No agents match.")) : h("", !0)
                ])
              ])) : h("", !0)
            ])) : f.value ? (r(), o("div", st, [
              g(p(_), {
                icon: f.value.icon || "wippy:agent",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              u("span", null, k(f.value.title || f.value.name), 1)
            ])) : h("", !0),
            u("button", {
              type: "button",
              class: "kx-btn kx-btn-primary kx-chat-start-submit",
              disabled: !G.value,
              onClick: ue
            }, [
              L.value ? (r(), _e(p(_), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : h("", !0),
              n[7] || (n[7] = u("span", null, "Start chat", -1))
            ], 8, it)
          ])
        ]),
        z.value ? (r(), o("p", lt, [
          N(k(z.value) + " ", 1),
          u("button", {
            type: "button",
            class: "kx-chat-start-retry",
            onClick: H
          }, "Retry")
        ])) : C.value ? (r(), o("p", ut, "Loading agents…")) : !i.value.show_agent_picker && !f.value ? (r(), o("p", dt, " The default agent is unavailable for your account. ")) : q.value ? h("", !0) : (r(), o("p", ct, [
          g(p(_), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          n[8] || (n[8] = N(" No agents available. Please contact your administrator. ", -1))
        ])),
        w.value ? (r(), o("p", pt, [
          N(k(w.value) + " ", 1),
          w.value === p(Pe) ? (r(), o("button", {
            key: 0,
            type: "button",
            class: "kx-chat-start-retry kx-chat-start-reload",
            onClick: le
          }, "Reload")) : h("", !0)
        ])) : h("", !0)
      ])
    ], 34));
  }
}), St = {
  rootComponent: ft,
  plugins: [me]
};
export {
  St as mountConfig
};
//# sourceMappingURL=chat_empty_state-mount-vX6V4gOL.js.map
