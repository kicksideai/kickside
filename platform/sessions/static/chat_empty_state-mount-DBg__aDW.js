import { B as pe, f as fe, a as he, n as ve, l as me, P as ye } from "./wc-runtime-D-UdhneU.js";
import { mergeProps as re, openBlock as o, createElementBlock as s, defineComponent as ge, computed as x, ref as c, watch as xe, nextTick as J, onMounted as be, onBeforeUnmount as ke, normalizeClass as _e, createElementVNode as u, Fragment as M, createVNode as y, unref as p, createCommentVNode as h, createTextVNode as O, toDisplayString as b, renderList as X, createBlock as we } from "vue";
import { Icon as k } from "@iconify/vue";
import { a as Se, s as Te } from "./index-CG8BrS0R.js";
import { host as P, on as Z } from "@wippy-fe/proxy";
import { d as Ce, u as ze } from "./useSessionsApi-BIuCYu5K.js";
import $e from "markdown-it";
import { i as Pe } from "./hostRoute-zAgJIcxb.js";
import { C as ee, d as te, g as R, a as ae, h as Re, b as ne } from "./chatStart-CkrD1wpS.js";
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
    var r = t.instance, d = t.props;
    return ["p-textarea p-component", {
      "p-filled": r.$filled,
      "p-textarea-resizable ": d.autoResize,
      "p-textarea-sm p-inputfield-sm": d.size === "small",
      "p-textarea-lg p-inputfield-lg": d.size === "large",
      "p-invalid": r.$invalid,
      "p-variant-filled": r.$variant === "filled",
      "p-textarea-fluid": r.$fluid
    }];
  }
}, Le = pe.extend({
  name: "textarea",
  style: Ae,
  classes: Ee
}), Ie = {
  name: "BaseTextarea",
  extends: Se,
  props: {
    autoResize: Boolean
  },
  style: Le,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function A(e) {
  "@babel/helpers - typeof";
  return A = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, A(e);
}
function Ve(e, t, r) {
  return (t = He(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function He(e) {
  var t = Be(e, "string");
  return A(t) == "symbol" ? t : t + "";
}
function Be(e, t) {
  if (A(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var d = r.call(e, t);
    if (A(d) != "object") return d;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var oe = {
  name: "Textarea",
  extends: Ie,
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
        var t = this.$el.style.height, r = parseInt(t) || 0, d = this.$el.scrollHeight, g = !r || d > r, i = r && d < r;
        i ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : g && (this.$el.style.height = "".concat(d, "px"));
      }
    },
    onInput: function(t) {
      this.autoResize && this.resize(), this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return re(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return fe(Ve({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ne = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Me(e, t, r, d, g, i) {
  return o(), s("textarea", re({
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.invalid || void 0,
    "data-p": i.dataP,
    onInput: t[0] || (t[0] = function() {
      return i.onInput && i.onInput.apply(i, arguments);
    })
  }, i.attrs), null, 16, Ne);
}
oe.render = Me;
const U = new $e({ html: !1, linkify: !0 }), Oe = U.validateLink.bind(U);
U.validateLink = (e) => {
  if (e.startsWith("//") || e.includes("\\") || !Oe(e)) return !1;
  const t = /^[a-z][a-z0-9+.-]*:/i.exec(e)?.[0].toLowerCase();
  return t === void 0 || t === "http:" || t === "https:" || t === "mailto:";
};
function Ue(e) {
  return U.render(e);
}
function qe(e, t) {
  if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const d = (e.target instanceof Element ? e.target.closest("a[href]") : null)?.getAttribute("href");
  d?.startsWith("/") && !d.startsWith("//") && (e.preventDefault(), t(d));
}
const Ke = { class: "kx-chat-start-body" }, De = {
  key: 0,
  class: "kx-chat-start-intro"
}, je = {
  key: 0,
  class: "kx-chat-start-title"
}, We = { class: "kx-chat-start-icon" }, Fe = ["data-alignment", "innerHTML"], Ge = { class: "kx-chat-start-compose" }, Qe = {
  key: 0,
  class: "kx-chat-start-field"
}, Ye = { class: "kx-chat-start-controls" }, Je = {
  key: 0,
  class: "kx-chat-start-agent"
}, Xe = ["aria-expanded", "disabled"], Ze = {
  key: 0,
  id: "chat-start-agents",
  class: "kx-chat-start-menu"
}, et = { class: "kx-chat-start-search" }, tt = { class: "kx-chat-start-list" }, at = {
  key: 0,
  class: "kx-chat-start-group"
}, nt = ["aria-current", "onClick"], rt = { class: "kx-chat-start-item-title" }, ot = {
  key: 0,
  class: "kx-chat-start-item-comment"
}, st = {
  key: 0,
  class: "kx-chat-start-empty"
}, it = {
  key: 1,
  class: "kx-chat-start-default"
}, lt = ["disabled"], ut = {
  key: 2,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, dt = {
  key: 3,
  class: "kx-chat-start-note",
  role: "status"
}, ct = {
  key: 4,
  class: "kx-chat-start-note",
  role: "status"
}, pt = {
  key: 5,
  class: "kx-chat-start-note",
  role: "status"
}, ft = {
  key: 6,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, ht = /* @__PURE__ */ ge({
  __name: "ChatEmptyState",
  setup(e) {
    const t = ze(), r = he(), d = ve(), g = x(() => d.value?.surface === "sessions" ? "sessions" : "sidebar"), i = c(Ce(g.value)), se = x(() => i.value.intro === "markdown" ? Ue(i.value.markdown) : ""), E = c(""), w = c([]), L = c(""), S = c(!0), T = c(""), m = c(!1), I = c(""), C = c(""), D = c(!1), j = c(!1), W = c(!1), V = x(() => !!C.value || D.value || W.value), z = c(""), H = c(null), F = c(null);
    let $ = 0;
    const B = [], f = x(() => w.value.flatMap((a) => a.agents).find((a) => a.name === (i.value.show_agent_picker ? L.value : i.value.default_agent))), G = x(() => !!f.value && !S.value && !T.value && j.value && !V.value), q = x(() => w.value.length > 0), Q = x(() => {
      const a = I.value.trim().toLowerCase();
      return a ? w.value.map((n) => ({
        title: n.title,
        agents: n.agents.filter((l) => l.title.toLowerCase().includes(a) || (l.comment || "").toLowerCase().includes(a))
      })).filter((n) => n.agents.length > 0) : w.value;
    });
    async function N() {
      const a = ++$;
      S.value = !0, T.value = "";
      try {
        const n = await t.chatAgents(g.value);
        a === $ && (w.value = n.groups, i.value = n.screen, n.screen.show_agent_picker || _(), n.groups.some((l) => l.agents.some((v) => v.name === L.value)) || (L.value = ""));
      } catch (n) {
        a === $ && (T.value = n.message || "Could not load agents");
      } finally {
        a === $ && (S.value = !1);
      }
    }
    function ie() {
      V.value || !q.value || (m.value ? _() : m.value = !0);
    }
    function _(a = !1) {
      m.value && (m.value = !1, I.value = "", a && J(() => F.value?.focus()));
    }
    function le(a) {
      L.value = a.name, _(!0);
    }
    function ue() {
      window.location.reload();
    }
    function de() {
      const a = f.value?.start_token;
      if (!G.value || !a) return;
      const n = crypto.getRandomValues(new Uint32Array(4)).join("-");
      C.value = n, z.value = "", _();
      const l = { id: n, token: a, message: i.value.show_message ? E.value : "" };
      r ? r.send(R, ne, l) : P.layout.send(R, ne, l);
    }
    function K(a) {
      a.sourcePanelId !== R || !Pe(a.payload) || (a.channel === ee && (j.value = a.payload.ready === !0, D.value = a.payload.pending === !0), !(a.channel !== te || a.payload.id !== C.value) && a.payload.state !== "accepted" && (C.value = "", a.payload.state === "finished" && (W.value = !0, E.value = ""), typeof a.payload.error == "string" && (z.value = a.payload.error)));
    }
    function Y(a) {
      m.value && H.value && !a.composedPath().includes(H.value) && _();
    }
    function ce(a) {
      a.key === "Escape" && m.value && (a.stopPropagation(), _(!0));
    }
    return xe(m, (a) => {
      a && J(() => H.value?.querySelector("#chat-start-search")?.focus());
    }), me(N), be(() => {
      r ? B.push(r.subscribe(K)) : B.push(P.layout.on(ee, K), P.layout.on(te, K)), r ? r.send(R, ae, {}) : P.layout.send(R, ae, {}), B.push(Z("nav.changed", () => {
        N();
      }), Z("welcome", () => {
        N();
      })), document.addEventListener("pointerdown", Y, !0);
    }), ke(() => {
      $++, B.forEach((a) => a()), document.removeEventListener("pointerdown", Y, !0);
    }), (a, n) => (o(), s("section", {
      ref_key: "root",
      ref: H,
      class: _e(["kx-chat-start", { "kx-chat-start--sessions": g.value === "sessions" }]),
      "aria-label": "Start a chat",
      onKeydown: ce
    }, [
      u("div", Ke, [
        i.value.intro === "default" ? (o(), s("div", De, [
          g.value === "sessions" ? (o(), s("h2", je, "What can I help you with?")) : (o(), s(M, { key: 1 }, [
            u("span", We, [
              y(p(k), {
                icon: "tabler:message-circle",
                "aria-hidden": "true"
              })
            ]),
            n[3] || (n[3] = u("h2", { class: "kx-chat-start-title" }, "Start a chat", -1)),
            n[4] || (n[4] = u("p", { class: "kx-chat-start-text" }, "You can also open a previous session above.", -1))
          ], 64))
        ])) : i.value.intro === "markdown" ? (o(), s("div", {
          key: 1,
          class: "kx-chat-start-intro kx-chat-intro-markdown",
          "data-alignment": i.value.markdown_alignment,
          innerHTML: se.value,
          onClick: n[0] || (n[0] = (l) => p(qe)(l, p(P).navigate))
        }, null, 8, Fe)) : h("", !0),
        u("div", Ge, [
          i.value.show_message ? (o(), s("label", Qe, [
            n[5] || (n[5] = u("span", null, [
              O("Message "),
              u("span", { class: "kx-chat-start-optional" }, "(optional)")
            ], -1)),
            y(p(oe), {
              modelValue: E.value,
              "onUpdate:modelValue": n[1] || (n[1] = (l) => E.value = l),
              placeholder: "Type a message…",
              readonly: !!C.value,
              rows: "3",
              fluid: ""
            }, null, 8, ["modelValue", "readonly"])
          ])) : h("", !0),
          u("div", Ye, [
            i.value.show_agent_picker ? (o(), s("div", Je, [
              u("button", {
                ref_key: "trigger",
                ref: F,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-chat-start-picker",
                "aria-controls": "chat-start-agents",
                "aria-expanded": m.value,
                disabled: S.value || V.value || !q.value,
                onClick: ie
              }, [
                y(p(k), {
                  icon: f.value?.icon || "wippy:agent",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", null, b(f.value ? f.value.title : "Select agent"), 1),
                y(p(k), {
                  icon: "tabler:chevron-down",
                  "aria-hidden": "true"
                })
              ], 8, Xe),
              m.value ? (o(), s("div", Ze, [
                u("div", et, [
                  n[6] || (n[6] = u("label", {
                    class: "sr-only",
                    for: "chat-start-search"
                  }, "Search agents", -1)),
                  y(p(Te), {
                    id: "chat-start-search",
                    modelValue: I.value,
                    "onUpdate:modelValue": n[2] || (n[2] = (l) => I.value = l),
                    type: "search",
                    placeholder: "Search agents…",
                    autocomplete: "off",
                    fluid: ""
                  }, null, 8, ["modelValue"])
                ]),
                u("div", tt, [
                  (o(!0), s(M, null, X(Q.value, (l) => (o(), s(M, {
                    key: l.title
                  }, [
                    l.title ? (o(), s("div", at, b(l.title), 1)) : h("", !0),
                    (o(!0), s(M, null, X(l.agents, (v) => (o(), s("button", {
                      key: `${l.title}:${v.name}`,
                      type: "button",
                      class: "kx-chat-start-item",
                      "aria-current": f.value?.name === v.name ? "true" : void 0,
                      onClick: (vt) => le(v)
                    }, [
                      u("span", rt, [
                        y(p(k), {
                          icon: v.icon || "wippy:agent",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        u("span", null, b(v.title || v.name), 1)
                      ]),
                      v.comment ? (o(), s("span", ot, b(v.comment), 1)) : h("", !0)
                    ], 8, nt))), 128))
                  ], 64))), 128)),
                  Q.value.length === 0 ? (o(), s("p", st, "No agents match.")) : h("", !0)
                ])
              ])) : h("", !0)
            ])) : f.value ? (o(), s("div", it, [
              y(p(k), {
                icon: f.value.icon || "wippy:agent",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              u("span", null, b(f.value.title || f.value.name), 1)
            ])) : h("", !0),
            u("button", {
              type: "button",
              class: "kx-btn kx-btn-primary kx-chat-start-submit",
              disabled: !G.value,
              onClick: de
            }, [
              V.value ? (o(), we(p(k), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : h("", !0),
              n[7] || (n[7] = u("span", null, "Start chat", -1))
            ], 8, lt)
          ])
        ]),
        T.value ? (o(), s("p", ut, [
          O(b(T.value) + " ", 1),
          u("button", {
            type: "button",
            class: "kx-chat-start-retry",
            onClick: N
          }, "Retry")
        ])) : S.value ? (o(), s("p", dt, "Loading agents…")) : !i.value.show_agent_picker && !f.value ? (o(), s("p", ct, " The default agent is unavailable for your account. ")) : q.value ? h("", !0) : (o(), s("p", pt, [
          y(p(k), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          n[8] || (n[8] = O(" No agents available. Please contact your administrator. ", -1))
        ])),
        z.value ? (o(), s("p", ft, [
          O(b(z.value) + " ", 1),
          z.value === p(Re) ? (o(), s("button", {
            key: 0,
            type: "button",
            class: "kx-chat-start-retry kx-chat-start-reload",
            onClick: ue
          }, "Reload")) : h("", !0)
        ])) : h("", !0)
      ])
    ], 34));
  }
}), Tt = {
  rootComponent: ht,
  plugins: [ye]
};
export {
  Tt as mountConfig
};
//# sourceMappingURL=chat_empty_state-mount-DBg__aDW.js.map
