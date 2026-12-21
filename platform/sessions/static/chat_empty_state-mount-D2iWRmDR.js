import { B as ve, f as me, a as ye, n as ge, l as xe, P as ke } from "./wc-runtime-D-UdhneU.js";
import { mergeProps as se, openBlock as r, createElementBlock as s, defineComponent as be, computed as k, ref as c, watch as _e, nextTick as X, onMounted as we, onBeforeUnmount as Se, normalizeClass as Ce, createElementVNode as i, Fragment as U, createVNode as y, unref as p, createCommentVNode as h, createTextVNode as b, toDisplayString as _, renderList as Z, createBlock as Te, withModifiers as ee } from "vue";
import { Icon as g } from "@iconify/vue";
import { a as $e, s as ze } from "./index-CG8BrS0R.js";
import { host as w, on as te, api as Ae } from "@wippy-fe/proxy";
import { d as Pe, u as Re } from "./useSessionsApi-BIuCYu5K.js";
import Ee from "markdown-it";
import { i as Le } from "./hostRoute-BJSD5zt1.js";
import { C as ae, d as ne, g as E, a as re, h as Ie, b as oe } from "./chatStart-CkrD1wpS.js";
var Ve = `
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
`, He = {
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
}, Be = ve.extend({
  name: "textarea",
  style: Ve,
  classes: He
}), Ne = {
  name: "BaseTextarea",
  extends: $e,
  props: {
    autoResize: Boolean
  },
  style: Be,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function L(e) {
  "@babel/helpers - typeof";
  return L = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, L(e);
}
function Me(e, n, o) {
  return (n = Oe(n)) in e ? Object.defineProperty(e, n, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[n] = o, e;
}
function Oe(e) {
  var n = Ue(e, "string");
  return L(n) == "symbol" ? n : n + "";
}
function Ue(e, n) {
  if (L(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var d = o.call(e, n);
    if (L(d) != "object") return d;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(e);
}
var ie = {
  name: "Textarea",
  extends: Ne,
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
        var n = this.$el.style.height, o = parseInt(n) || 0, d = this.$el.scrollHeight, x = !o || d > o, u = o && d < o;
        u ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : x && (this.$el.style.height = "".concat(d, "px"));
      }
    },
    onInput: function(n) {
      this.autoResize && this.resize(), this.writeValue(n.target.value, n);
    }
  },
  computed: {
    attrs: function() {
      return se(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return me(Me({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, qe = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Ke(e, n, o, d, x, u) {
  return r(), s("textarea", se({
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.invalid || void 0,
    "data-p": u.dataP,
    onInput: n[0] || (n[0] = function() {
      return u.onInput && u.onInput.apply(u, arguments);
    })
  }, u.attrs), null, 16, qe);
}
ie.render = Ke;
const q = new Ee({ html: !1, linkify: !0 }), De = q.validateLink.bind(q);
q.validateLink = (e) => {
  if (e.startsWith("//") || e.includes("\\") || !De(e)) return !1;
  const n = /^[a-z][a-z0-9+.-]*:/i.exec(e)?.[0].toLowerCase();
  return n === void 0 || n === "http:" || n === "https:" || n === "mailto:";
};
function je(e) {
  return q.render(e);
}
function We(e, n) {
  if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const d = (e.target instanceof Element ? e.target.closest("a[href]") : null)?.getAttribute("href");
  d?.startsWith("/") && !d.startsWith("//") && (e.preventDefault(), n(d));
}
const Fe = { class: "kx-chat-start-body" }, Ge = {
  key: 0,
  class: "kx-chat-start-intro"
}, Qe = {
  key: 0,
  class: "kx-chat-start-title"
}, Ye = { class: "kx-chat-start-icon" }, Je = ["data-alignment", "innerHTML"], Xe = { class: "kx-chat-start-compose" }, Ze = {
  key: 0,
  class: "kx-chat-start-field"
}, et = { class: "kx-chat-start-controls" }, tt = {
  key: 0,
  class: "kx-chat-start-agent"
}, at = ["aria-expanded", "disabled"], nt = {
  key: 0,
  id: "chat-start-agents",
  class: "kx-chat-start-menu"
}, rt = { class: "kx-chat-start-search" }, ot = { class: "kx-chat-start-list" }, st = {
  key: 0,
  class: "kx-chat-start-group"
}, it = ["aria-current", "onClick"], lt = { class: "kx-chat-start-item-title" }, ut = {
  key: 0,
  class: "kx-chat-start-item-comment"
}, dt = {
  key: 0,
  class: "kx-chat-start-empty"
}, ct = {
  key: 1,
  class: "kx-chat-start-default"
}, pt = ["disabled"], ft = {
  key: 2,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, ht = {
  key: 3,
  class: "kx-chat-start-note",
  role: "status"
}, vt = {
  key: 4,
  class: "kx-chat-start-note",
  role: "status"
}, mt = {
  key: 5,
  class: "kx-chat-start-note",
  role: "status"
}, yt = {
  key: 6,
  class: "kx-chat-start-note",
  role: "status"
}, gt = {
  key: 7,
  class: "kx-chat-start-note is-error",
  role: "alert"
}, xt = /* @__PURE__ */ be({
  __name: "ChatEmptyState",
  setup(e) {
    const n = Re(), o = ye(), d = ge(), x = k(() => d.value?.surface === "sessions" ? "sessions" : "sidebar"), u = c(Pe(x.value)), le = k(() => u.value.intro === "markdown" ? je(u.value.markdown) : ""), I = c(""), C = c([]), V = c(""), T = c(!0), $ = c(""), m = c(!1), H = c(""), z = c(""), j = c(!1), W = c(!1), F = c(!1), B = k(() => !!z.value || j.value || F.value), A = c(""), N = c(null), G = c(null);
    let P = 0;
    const M = [], f = k(() => C.value.flatMap((a) => a.agents).find((a) => a.name === (u.value.show_agent_picker ? V.value : u.value.default_agent))), Q = k(() => !!f.value && !T.value && !$.value && W.value && !B.value), R = k(() => C.value.length > 0), K = c(!1);
    async function ue() {
      try {
        const { data: a } = await Ae.get("/api/v1/user/me");
        K.value = a?.security?.is_admin === !0;
      } catch {
        K.value = !1;
      }
    }
    const Y = k(() => {
      const a = H.value.trim().toLowerCase();
      return a ? C.value.map((t) => ({
        title: t.title,
        agents: t.agents.filter((l) => l.title.toLowerCase().includes(a) || (l.comment || "").toLowerCase().includes(a))
      })).filter((t) => t.agents.length > 0) : C.value;
    });
    async function O() {
      const a = ++P;
      T.value = !R.value, $.value = "";
      try {
        const t = await n.chatAgents(x.value);
        a === P && (C.value = t.groups, u.value = t.screen, t.screen.show_agent_picker || S(), t.groups.length === 0 && ue(), t.groups.some((l) => l.agents.some((v) => v.name === V.value)) || (V.value = ""));
      } catch (t) {
        a === P && ($.value = t.message || "Could not load agents");
      } finally {
        a === P && (T.value = !1);
      }
    }
    function de() {
      B.value || !R.value || (m.value ? S() : m.value = !0);
    }
    function S(a = !1) {
      m.value && (m.value = !1, H.value = "", a && X(() => G.value?.focus()));
    }
    function ce(a) {
      V.value = a.name, S(!0);
    }
    function pe() {
      window.location.reload();
    }
    function fe() {
      const a = f.value?.start_token;
      if (!Q.value || !a) return;
      const t = crypto.getRandomValues(new Uint32Array(4)).join("-");
      z.value = t, A.value = "", S();
      const l = { id: t, token: a, message: u.value.show_message ? I.value : "" };
      o ? o.send(E, oe, l) : w.layout.send(E, oe, l);
    }
    function D(a) {
      a.sourcePanelId !== E || !Le(a.payload) || (a.channel === ae && (W.value = a.payload.ready === !0, j.value = a.payload.pending === !0), !(a.channel !== ne || a.payload.id !== z.value) && a.payload.state !== "accepted" && (z.value = "", a.payload.state === "finished" && (F.value = !0, I.value = ""), typeof a.payload.error == "string" && (A.value = a.payload.error)));
    }
    function J(a) {
      m.value && N.value && !a.composedPath().includes(N.value) && S();
    }
    function he(a) {
      a.key === "Escape" && m.value && (a.stopPropagation(), S(!0));
    }
    return _e(m, (a) => {
      a && X(() => N.value?.querySelector("#chat-start-search")?.focus());
    }), xe(O), we(() => {
      o ? M.push(o.subscribe(D)) : M.push(w.layout.on(ae, D), w.layout.on(ne, D)), o ? o.send(E, re, {}) : w.layout.send(E, re, {}), M.push(te("nav.changed", () => {
        O();
      }), te("welcome", () => {
        O();
      })), document.addEventListener("pointerdown", J, !0);
    }), Se(() => {
      P++, M.forEach((a) => a()), document.removeEventListener("pointerdown", J, !0);
    }), (a, t) => (r(), s("section", {
      ref_key: "root",
      ref: N,
      class: Ce(["kx-chat-start", { "kx-chat-start--sessions": x.value === "sessions" }]),
      "aria-label": "Start a chat",
      onKeydown: he
    }, [
      i("div", Fe, [
        u.value.intro === "default" ? (r(), s("div", Ge, [
          x.value === "sessions" ? (r(), s("h2", Qe, "What can I help you with?")) : (r(), s(U, { key: 1 }, [
            i("span", Ye, [
              y(p(g), {
                icon: "tabler:message-circle",
                "aria-hidden": "true"
              })
            ]),
            t[5] || (t[5] = i("h2", { class: "kx-chat-start-title" }, "Start a chat", -1)),
            t[6] || (t[6] = i("p", { class: "kx-chat-start-text" }, "You can also open a previous session above.", -1))
          ], 64))
        ])) : u.value.intro === "markdown" ? (r(), s("div", {
          key: 1,
          class: "kx-chat-start-intro kx-chat-intro-markdown",
          "data-alignment": u.value.markdown_alignment,
          innerHTML: le.value,
          onClick: t[0] || (t[0] = (l) => p(We)(l, p(w).navigate))
        }, null, 8, Je)) : h("", !0),
        i("div", Xe, [
          u.value.show_message ? (r(), s("label", Ze, [
            t[7] || (t[7] = i("span", null, [
              b("Message "),
              i("span", { class: "kx-chat-start-optional" }, "(optional)")
            ], -1)),
            y(p(ie), {
              modelValue: I.value,
              "onUpdate:modelValue": t[1] || (t[1] = (l) => I.value = l),
              placeholder: "Type a message…",
              readonly: !!z.value,
              rows: "3",
              fluid: ""
            }, null, 8, ["modelValue", "readonly"])
          ])) : h("", !0),
          i("div", et, [
            u.value.show_agent_picker ? (r(), s("div", tt, [
              i("button", {
                ref_key: "trigger",
                ref: G,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-chat-start-picker",
                "aria-controls": "chat-start-agents",
                "aria-expanded": m.value,
                disabled: T.value || B.value || !R.value,
                onClick: de
              }, [
                y(p(g), {
                  icon: f.value?.icon || "wippy:agent",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                i("span", null, _(f.value ? f.value.title : "Select agent"), 1),
                y(p(g), {
                  icon: "tabler:chevron-down",
                  "aria-hidden": "true"
                })
              ], 8, at),
              m.value ? (r(), s("div", nt, [
                i("div", rt, [
                  t[8] || (t[8] = i("label", {
                    class: "sr-only",
                    for: "chat-start-search"
                  }, "Search agents", -1)),
                  y(p(ze), {
                    id: "chat-start-search",
                    modelValue: H.value,
                    "onUpdate:modelValue": t[2] || (t[2] = (l) => H.value = l),
                    type: "search",
                    placeholder: "Search agents…",
                    autocomplete: "off",
                    fluid: ""
                  }, null, 8, ["modelValue"])
                ]),
                i("div", ot, [
                  (r(!0), s(U, null, Z(Y.value, (l) => (r(), s(U, {
                    key: l.title
                  }, [
                    l.title ? (r(), s("div", st, _(l.title), 1)) : h("", !0),
                    (r(!0), s(U, null, Z(l.agents, (v) => (r(), s("button", {
                      key: `${l.title}:${v.name}`,
                      type: "button",
                      class: "kx-chat-start-item",
                      "aria-current": f.value?.name === v.name ? "true" : void 0,
                      onClick: (kt) => ce(v)
                    }, [
                      i("span", lt, [
                        y(p(g), {
                          icon: v.icon || "wippy:agent",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        i("span", null, _(v.title || v.name), 1)
                      ]),
                      v.comment ? (r(), s("span", ut, _(v.comment), 1)) : h("", !0)
                    ], 8, it))), 128))
                  ], 64))), 128)),
                  Y.value.length === 0 ? (r(), s("p", dt, "No agents match.")) : h("", !0)
                ])
              ])) : h("", !0)
            ])) : f.value ? (r(), s("div", ct, [
              y(p(g), {
                icon: f.value.icon || "wippy:agent",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              i("span", null, _(f.value.title || f.value.name), 1)
            ])) : h("", !0),
            i("button", {
              type: "button",
              class: "kx-btn kx-btn-primary kx-chat-start-submit",
              disabled: !Q.value,
              onClick: fe
            }, [
              B.value ? (r(), Te(p(g), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : h("", !0),
              t[9] || (t[9] = i("span", null, "Start chat", -1))
            ], 8, pt)
          ])
        ]),
        $.value ? (r(), s("p", ft, [
          b(_($.value) + " ", 1),
          i("button", {
            type: "button",
            class: "kx-chat-start-retry",
            onClick: O
          }, "Retry")
        ])) : T.value ? (r(), s("p", ht, "Loading agents…")) : !u.value.show_agent_picker && !f.value ? (r(), s("p", vt, " The default agent is unavailable for your account. ")) : !R.value && K.value ? (r(), s("p", mt, [
          y(p(g), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          i("span", null, [
            t[10] || (t[10] = b(" No agents yet. Set up a model in ", -1)),
            i("a", {
              href: "/system/models",
              onClick: t[3] || (t[3] = ee((l) => p(w).navigate("/system/models"), ["prevent"]))
            }, "System → Models"),
            t[11] || (t[11] = b(", then create an agent in ", -1)),
            i("a", {
              href: "/agents",
              onClick: t[4] || (t[4] = ee((l) => p(w).navigate("/agents"), ["prevent"]))
            }, "Agents"),
            t[12] || (t[12] = b(". ", -1))
          ])
        ])) : R.value ? h("", !0) : (r(), s("p", yt, [
          y(p(g), {
            icon: "tabler:alert-circle",
            "aria-hidden": "true"
          }),
          t[13] || (t[13] = b(" No agents available. Please contact your administrator. ", -1))
        ])),
        A.value ? (r(), s("p", gt, [
          b(_(A.value) + " ", 1),
          A.value === p(Ie) ? (r(), s("button", {
            key: 0,
            type: "button",
            class: "kx-chat-start-retry kx-chat-start-reload",
            onClick: pe
          }, "Reload")) : h("", !0)
        ])) : h("", !0)
      ])
    ], 34));
  }
}), Pt = {
  rootComponent: xt,
  plugins: [ke]
};
export {
  Pt as mountConfig
};
//# sourceMappingURL=chat_empty_state-mount-D2iWRmDR.js.map
