import { B as pt, f as ft, a as ht, n as vt, l as mt, P as yt } from "./wc-runtime-D-UdhneU.js";
import { mergeProps as rt, openBlock as o, createElementBlock as s, defineComponent as gt, computed as x, ref as c, watch as xt, nextTick as J, onMounted as bt, onBeforeUnmount as kt, normalizeClass as _t, createElementVNode as i, Fragment as M, createVNode as y, unref as p, createCommentVNode as h, createTextVNode as K, toDisplayString as b, renderList as X, createBlock as wt } from "vue";
import { Icon as k } from "@iconify/vue";
import { a as St, s as Ct } from "./index-CG8BrS0R.js";
import { host as w, on as Z } from "@wippy-fe/proxy";
import { d as Tt, u as zt } from "./useSessionsApi-BIuCYu5K.js";
import $t from "markdown-it";
import { i as Pt } from "./hostRoute-zAgJIcxb.js";
import { C as tt, d as et, g as R, a as at, h as Rt, b as nt } from "./chatStart-CkrD1wpS.js";
var At = `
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
`, Et = {
  root: function(e) {
    var r = e.instance, d = e.props;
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
}, Lt = pt.extend({
  name: "textarea",
  style: At,
  classes: Et
}), It = {
  name: "BaseTextarea",
  extends: St,
  props: {
    autoResize: Boolean
  },
  style: Lt,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function A(t) {
  "@babel/helpers - typeof";
  return A = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, A(t);
}
function Vt(t, e, r) {
  return (e = Ht(e)) in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function Ht(t) {
  var e = Bt(t, "string");
  return A(e) == "symbol" ? e : e + "";
}
function Bt(t, e) {
  if (A(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var d = r.call(t, e);
    if (A(d) != "object") return d;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ot = {
  name: "Textarea",
  extends: It,
  inheritAttrs: !1,
  observer: null,
  mounted: function() {
    var e = this;
    this.autoResize && (this.observer = new ResizeObserver(function() {
      requestAnimationFrame(function() {
        e.resize();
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
        var e = this.$el.style.height, r = parseInt(e) || 0, d = this.$el.scrollHeight, g = !r || d > r, l = r && d < r;
        l ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : g && (this.$el.style.height = "".concat(d, "px"));
      }
    },
    onInput: function(e) {
      this.autoResize && this.resize(), this.writeValue(e.target.value, e);
    }
  },
  computed: {
    attrs: function() {
      return rt(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return ft(Vt({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Nt = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Mt(t, e, r, d, g, l) {
  return o(), s("textarea", rt({
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.invalid || void 0,
    "data-p": l.dataP,
    onInput: e[0] || (e[0] = function() {
      return l.onInput && l.onInput.apply(l, arguments);
    })
  }, l.attrs), null, 16, Nt);
}
ot.render = Mt;
const O = new $t({ html: !1, linkify: !0 }), Ot = O.validateLink.bind(O);
O.validateLink = (t) => {
  if (t.startsWith("//") || t.includes("\\") || !Ot(t)) return !1;
  const e = /^[a-z][a-z0-9+.-]*:/i.exec(t)?.[0].toLowerCase();
  return e === void 0 || e === "http:" || e === "https:" || e === "mailto:";
};
function Ut(t) {
  return O.render(t);
}
function qt(t, e) {
  if (t.button !== 0 || t.defaultPrevented || t.metaKey || t.ctrlKey || t.altKey || t.shiftKey) return;
  const d = (t.target instanceof Element ? t.target.closest("a[href]") : null)?.getAttribute("href");
  d?.startsWith("/") && !d.startsWith("//") && (t.preventDefault(), e(d));
}
const Kt = { class: "kx-chat-start-body" }, Dt = {
  key: 0,
  class: "kx-chat-start-intro"
}, jt = {
  key: 0,
  class: "kx-chat-start-title"
}, Wt = { class: "kx-chat-start-icon" }, Ft = ["data-alignment", "innerHTML"], Gt = { class: "kx-chat-start-compose" }, Yt = {
  key: 0,
  class: "kx-chat-start-field"
}, Qt = { class: "kx-chat-start-controls" }, Jt = {
  key: 0,
  class: "kx-chat-start-agent"
}, Xt = ["aria-expanded", "disabled"], Zt = {
  key: 0,
  id: "chat-start-agents",
  class: "kx-chat-start-menu"
}, te = { class: "kx-chat-start-search" }, ee = { class: "kx-chat-start-list" }, ae = {
  key: 0,
  class: "kx-chat-start-group"
}, ne = ["aria-current", "onClick"], re = { class: "kx-chat-start-item-title" }, oe = {
  key: 0,
  class: "kx-chat-start-item-comment"
}, se = {
  key: 0,
  class: "kx-chat-start-empty"
}, ie = {
  key: 1,
  class: "kx-chat-start-default"
}, le = ["disabled"], ue = {
  key: 2,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, de = {
  key: 3,
  class: "kx-chat-start-note",
  role: "status"
}, ce = {
  key: 4,
  class: "kx-chat-start-note",
  role: "status"
}, pe = {
  key: 5,
  class: "kx-chat-start-note",
  role: "status"
}, fe = {
  key: 6,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, he = /* @__PURE__ */ gt({
  __name: "ChatEmptyState",
  setup(t) {
    const e = zt(), r = ht(), d = vt(), g = x(() => d.value?.surface === "sessions" ? "sessions" : "sidebar"), l = c(Tt(g.value)), st = x(() => l.value.intro === "markdown" ? Ut(l.value.markdown) : ""), E = c(""), S = c([]), L = c(""), C = c(!0), T = c(""), m = c(!1), I = c(""), z = c(""), D = c(!1), j = c(!1), W = c(!1), V = x(() => !!z.value || D.value || W.value), $ = c(""), H = c(null), F = c(null);
    let P = 0;
    const B = [], f = x(() => S.value.flatMap((a) => a.agents).find((a) => a.name === (l.value.show_agent_picker ? L.value : l.value.default_agent))), G = x(() => !!f.value && !C.value && !T.value && j.value && !V.value), U = x(() => S.value.length > 0), Y = x(() => {
      const a = I.value.trim().toLowerCase();
      return a ? S.value.map((n) => ({
        title: n.title,
        agents: n.agents.filter((u) => u.title.toLowerCase().includes(a) || (u.comment || "").toLowerCase().includes(a))
      })).filter((n) => n.agents.length > 0) : S.value;
    });
    async function N() {
      const a = ++P;
      C.value = !0, T.value = "";
      try {
        const n = await e.chatAgents(g.value);
        a === P && (S.value = n.groups, l.value = n.screen, n.screen.show_agent_picker || _(), n.groups.some((u) => u.agents.some((v) => v.name === L.value)) || (L.value = ""));
      } catch (n) {
        a === P && (T.value = n.message || "Could not load agents");
      } finally {
        a === P && (C.value = !1);
      }
    }
    function it() {
      V.value || !U.value || (m.value ? _() : m.value = !0);
    }
    function _(a = !1) {
      m.value && (m.value = !1, I.value = "", a && J(() => F.value?.focus()));
    }
    function lt(a) {
      L.value = a.name, _(!0);
    }
    function ut() {
      window.location.reload();
    }
    function dt() {
      const a = f.value?.start_token;
      if (!G.value || !a) return;
      const n = crypto.getRandomValues(new Uint32Array(4)).join("-");
      z.value = n, $.value = "", _();
      const u = { id: n, token: a, message: l.value.show_message ? E.value : "" };
      r ? r.send(R, nt, u) : w.layout.send(R, nt, u);
    }
    function q(a) {
      a.sourcePanelId !== R || !Pt(a.payload) || (a.channel === tt && (j.value = a.payload.ready === !0, D.value = a.payload.pending === !0), !(a.channel !== et || a.payload.id !== z.value) && a.payload.state !== "accepted" && (z.value = "", a.payload.state === "finished" && (W.value = !0, E.value = ""), typeof a.payload.error == "string" && ($.value = a.payload.error)));
    }
    function Q(a) {
      m.value && H.value && !a.composedPath().includes(H.value) && _();
    }
    function ct(a) {
      a.key === "Escape" && m.value && (a.stopPropagation(), _(!0));
    }
    return xt(m, (a) => {
      a && J(() => H.value?.querySelector("#chat-start-search")?.focus());
    }), mt(N), bt(() => {
      r ? B.push(r.subscribe(q)) : B.push(w.layout.on(tt, q), w.layout.on(et, q)), r ? r.send(R, at, {}) : w.layout.send(R, at, {}), B.push(Z("nav.changed", () => {
        N();
      }), Z("welcome", () => {
        N();
      })), document.addEventListener("pointerdown", Q, !0);
    }), kt(() => {
      P++, B.forEach((a) => a()), document.removeEventListener("pointerdown", Q, !0);
    }), (a, n) => (o(), s("section", {
      ref_key: "root",
      ref: H,
      class: _t(["kx-chat-start", { "kx-chat-start--sessions": g.value === "sessions" }]),
      "aria-label": "Start a chat",
      onKeydown: ct
    }, [
      i("div", Kt, [
        l.value.intro === "default" ? (o(), s("div", Dt, [
          g.value === "sessions" ? (o(), s("h2", jt, "What can I help you with?")) : (o(), s(M, { key: 1 }, [
            i("span", Wt, [
              y(p(k), {
                icon: "tabler:message-circle",
                "aria-hidden": "true"
              })
            ]),
            n[4] || (n[4] = i("h2", { class: "kx-chat-start-title" }, "Start a chat", -1)),
            n[5] || (n[5] = i("p", { class: "kx-chat-start-text" }, "You can also open a previous chat above.", -1))
          ], 64))
        ])) : l.value.intro === "markdown" ? (o(), s("div", {
          key: 1,
          class: "kx-chat-start-intro kx-chat-intro-markdown",
          "data-alignment": l.value.markdown_alignment,
          innerHTML: st.value,
          onClick: n[0] || (n[0] = (u) => p(qt)(u, p(w).navigate))
        }, null, 8, Ft)) : h("", !0),
        i("div", Gt, [
          l.value.show_message ? (o(), s("label", Yt, [
            n[6] || (n[6] = i("span", null, [
              K("Message "),
              i("span", { class: "kx-chat-start-optional" }, "(optional)")
            ], -1)),
            y(p(ot), {
              modelValue: E.value,
              "onUpdate:modelValue": n[1] || (n[1] = (u) => E.value = u),
              placeholder: "Type a message…",
              readonly: !!z.value,
              rows: "3",
              fluid: ""
            }, null, 8, ["modelValue", "readonly"])
          ])) : h("", !0),
          i("div", Qt, [
            l.value.show_agent_picker ? (o(), s("div", Jt, [
              i("button", {
                ref_key: "trigger",
                ref: F,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-chat-start-picker",
                "aria-controls": "chat-start-agents",
                "aria-expanded": m.value,
                disabled: C.value || V.value || !U.value,
                onClick: it
              }, [
                y(p(k), {
                  icon: f.value?.icon || "wippy:agent",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                i("span", null, b(f.value ? f.value.title : "Select agent"), 1),
                y(p(k), {
                  icon: "tabler:chevron-down",
                  "aria-hidden": "true"
                })
              ], 8, Xt),
              m.value ? (o(), s("div", Zt, [
                i("div", te, [
                  n[7] || (n[7] = i("label", {
                    class: "sr-only",
                    for: "chat-start-search"
                  }, "Search agents", -1)),
                  y(p(Ct), {
                    id: "chat-start-search",
                    modelValue: I.value,
                    "onUpdate:modelValue": n[2] || (n[2] = (u) => I.value = u),
                    type: "search",
                    placeholder: "Search agents…",
                    autocomplete: "off",
                    fluid: ""
                  }, null, 8, ["modelValue"])
                ]),
                i("div", ee, [
                  (o(!0), s(M, null, X(Y.value, (u) => (o(), s(M, {
                    key: u.title
                  }, [
                    u.title ? (o(), s("div", ae, b(u.title), 1)) : h("", !0),
                    (o(!0), s(M, null, X(u.agents, (v) => (o(), s("button", {
                      key: `${u.title}:${v.name}`,
                      type: "button",
                      class: "kx-chat-start-item",
                      "aria-current": f.value?.name === v.name ? "true" : void 0,
                      onClick: (ve) => lt(v)
                    }, [
                      i("span", re, [
                        y(p(k), {
                          icon: v.icon || "wippy:agent",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        i("span", null, b(v.title || v.name), 1)
                      ]),
                      v.comment ? (o(), s("span", oe, b(v.comment), 1)) : h("", !0)
                    ], 8, ne))), 128))
                  ], 64))), 128)),
                  Y.value.length === 0 ? (o(), s("p", se, "No agents match.")) : h("", !0)
                ])
              ])) : h("", !0)
            ])) : f.value ? (o(), s("div", ie, [
              y(p(k), {
                icon: f.value.icon || "wippy:agent",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              i("span", null, b(f.value.title || f.value.name), 1)
            ])) : h("", !0),
            i("button", {
              type: "button",
              class: "kx-btn kx-btn-primary kx-chat-start-submit",
              disabled: !G.value,
              onClick: dt
            }, [
              V.value ? (o(), wt(p(k), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : h("", !0),
              n[8] || (n[8] = i("span", null, "Start chat", -1))
            ], 8, le)
          ])
        ]),
        T.value ? (o(), s("p", ue, [
          K(b(T.value) + " ", 1),
          i("button", {
            type: "button",
            class: "kx-chat-start-retry",
            onClick: N
          }, "Retry")
        ])) : C.value ? (o(), s("p", de, "Loading agents…")) : !l.value.show_agent_picker && !f.value ? (o(), s("p", ce, " The default agent is unavailable for your account. ")) : U.value ? h("", !0) : (o(), s("p", pe, [
          y(p(k), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          n[9] || (n[9] = i("span", null, "You have no agents yet.", -1)),
          i("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm kx-chat-start-create",
            onClick: n[3] || (n[3] = (u) => p(w).navigate("/agents"))
          }, "Create an agent")
        ])),
        $.value ? (o(), s("p", fe, [
          K(b($.value) + " ", 1),
          $.value === p(Rt) ? (o(), s("button", {
            key: 0,
            type: "button",
            class: "kx-chat-start-retry kx-chat-start-reload",
            onClick: ut
          }, "Reload")) : h("", !0)
        ])) : h("", !0)
      ])
    ], 34));
  }
}), Ce = {
  rootComponent: he,
  plugins: [yt]
};
export {
  Ce as mountConfig
};
//# sourceMappingURL=chat_empty_state-mount-BgPukwb_.js.map
