import { B as Ae, L as et, i as de, j as le, o as tt, U as nt, q as Be, g as at, r as st, t as Ne, w as rt, c as ot, b as it, f as lt, x as _e, y as ut, l as ct, P as dt } from "./wc-runtime-D-UdhneU.js";
import { defineComponent as De, ref as C, computed as S, onMounted as Te, onBeforeUnmount as Ke, openBlock as c, createElementBlock as p, normalizeClass as M, createElementVNode as i, createVNode as v, unref as m, withDirectives as he, withKeys as Ce, withModifiers as $e, vModelText as ze, createTextVNode as X, toDisplayString as F, createCommentVNode as L, withCtx as T, nextTick as Se, resolveComponent as Me, resolveDirective as ft, createBlock as be, mergeProps as V, Transition as pt, renderSlot as se, Fragment as Q, resolveDynamicComponent as mt, renderList as Ee, watch as Re } from "vue";
import { Icon as y } from "@iconify/vue";
import { s as re, d as vt, u as ht, a as bt, b as yt, e as kt, f as wt, g as gt } from "./useInventoryRefresh-DU_o_JEV.js";
import { on as ve, host as xt } from "@wippy-fe/proxy";
import { u as _t } from "./useSessionsApi-BIuCYu5K.js";
import { v as Ct, s as $t } from "./index-D3vZBPeH.js";
const St = ["title", "aria-label"], Lt = {
  key: 0,
  class: "kx-row-main kx-row-main-edit"
}, Et = ["onKeydown"], Dt = ["aria-current"], Ft = ["title"], Ot = { class: "kx-row-meta" }, Pt = {
  key: 0,
  class: "kx-row-agent"
}, Bt = { key: 1 }, Mt = ["title"], Rt = {
  key: 3,
  class: "kx-sub-bad"
}, It = { class: "kx-row-end" }, jt = ["disabled"], At = /* @__PURE__ */ De({
  __name: "SessionRow",
  props: {
    session: {},
    agent: {},
    favorite: { type: Boolean },
    active: { type: Boolean },
    providers: {}
  },
  emits: ["resume", "restart", "preview", "delete", "favorite", "rename"],
  setup(e, { emit: t }) {
    const a = e, s = t, d = C(!1), l = C(""), k = C(null), w = C(null), x = C(null), B = C(null), E = C(!1), _ = S(() => a.session.title?.trim() || "Untitled chat"), O = S(() => {
      const f = a.session.meta, u = f && typeof f == "object" ? f.provider : void 0, h = typeof u == "string" ? u.trim().toLowerCase() : "", $ = a.providers;
      return h && $ && Object.hasOwn($, h) ? $[h] : h ? { icon: "tabler:plug-connected", label: h } : (a.session.kind || "").toUpperCase() === "DM" ? { icon: "tabler:message-dots", label: "Direct message" } : { icon: "tabler:message-circle", label: "Chat" };
    }), I = S(() => (a.session.status || "idle").toLowerCase()), J = S(() => I.value === "failed" || I.value === "error"), P = S(() => {
      const f = a.session.meta?.tokens;
      if (!f || typeof f != "object") return null;
      const u = (U) => typeof f[U] == "number" ? f[U] : 0, h = u("total_tokens") || u("prompt_tokens") + u("completion_tokens") + u("thinking_tokens");
      if (!h) return null;
      const $ = [];
      return u("prompt_tokens") && $.push(`${u("prompt_tokens").toLocaleString()} in`), u("completion_tokens") && $.push(`${u("completion_tokens").toLocaleString()} out`), u("thinking_tokens") && $.push(`${u("thinking_tokens").toLocaleString()} thinking`), {
        label: ee(h),
        title: `${h.toLocaleString()} tokens${$.length ? ` (${$.join(" · ")})` : ""}`
      };
    });
    function ee(f) {
      return f >= 1e6 ? `${(f / 1e6).toFixed(f >= 1e7 ? 0 : 1)}M` : f >= 1e3 ? `${(f / 1e3).toFixed(f >= 1e4 ? 0 : 1)}k` : String(f);
    }
    const K = S(() => {
      const f = a.session.last_message_date || a.session.start_date;
      if (!f) return "";
      const u = new Date(f).getTime();
      if (Number.isNaN(u)) return "";
      const h = Date.now() - u, $ = 6e4, U = 36e5, oe = 864e5;
      return h < $ ? "just now" : h < U ? `${Math.floor(h / $)}m ago` : h < oe ? `${Math.floor(h / U)}h ago` : h < 7 * oe ? `${Math.floor(h / oe)}d ago` : new Date(f).toLocaleDateString();
    });
    async function A() {
      E.value = !1, l.value = a.session.title || "", d.value = !0, await Se(), k.value?.focus(), k.value?.select();
    }
    function H() {
      const f = l.value.trim();
      d.value = !1, f && f !== (a.session.title || "") && s("rename", f);
    }
    function q() {
      d.value = !1;
    }
    function G() {
      d.value || s("resume");
    }
    async function z() {
      E.value = !0, await Se(), B.value?.querySelector('[role="menuitem"]:not(:disabled)')?.focus();
    }
    function Y(f = !1) {
      E.value = !1, f && Se(() => x.value?.focus());
    }
    function te() {
      E.value ? Y() : z();
    }
    function N(f) {
      const u = [...B.value?.querySelectorAll('[role="menuitem"]:not(:disabled)') || []];
      if (!u.length) return;
      const h = Math.max(0, u.indexOf(document.activeElement));
      let $ = h;
      if (f.key === "ArrowDown") $ = (h + 1) % u.length;
      else if (f.key === "ArrowUp") $ = (h - 1 + u.length) % u.length;
      else if (f.key === "Home") $ = 0;
      else if (f.key === "End") $ = u.length - 1;
      else if (f.key === "Escape") {
        f.preventDefault(), Y(!0);
        return;
      } else return;
      f.preventDefault(), u[$]?.focus();
    }
    function D(f) {
      Y(), s(f === "restart" ? "restart" : f === "preview" ? "preview" : "delete");
    }
    function Z(f) {
      E.value && w.value && !f.composedPath().includes(w.value) && Y();
    }
    return Te(() => document.addEventListener("click", Z)), Ke(() => document.removeEventListener("click", Z)), (f, u) => (c(), p("div", {
      ref_key: "rowEl",
      ref: w,
      class: M(["kx-row", { "kx-row-edit": d.value, "kx-row-active": e.active }])
    }, [
      i("span", {
        class: "kx-src",
        title: O.value.label,
        "aria-label": O.value.label,
        role: "img"
      }, [
        v(m(y), {
          icon: O.value.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 8, St),
      d.value ? (c(), p("div", Lt, [
        he(i("input", {
          ref_key: "inputEl",
          ref: k,
          "onUpdate:modelValue": u[0] || (u[0] = (h) => l.value = h),
          class: "kx-edit",
          "aria-label": "Rename chat",
          onKeydown: [
            Ce($e(H, ["prevent"]), ["enter"]),
            Ce($e(q, ["prevent"]), ["esc"])
          ],
          onBlur: H
        }, null, 40, Et), [
          [ze, l.value]
        ])
      ])) : (c(), p("button", {
        key: 1,
        type: "button",
        class: "kx-row-main",
        "aria-current": e.active ? "page" : void 0,
        onClick: G
      }, [
        he((c(), p("span", {
          class: "kx-name kx-cut",
          title: _.value
        }, [
          X(F(_.value), 1)
        ], 8, Ft)), [
          [m(Ct)]
        ]),
        i("span", Ot, [
          e.agent ? (c(), p("span", Pt, F(e.agent), 1)) : L("", !0),
          K.value ? (c(), p("span", Bt, F(K.value), 1)) : L("", !0),
          P.value ? (c(), p("span", {
            key: 2,
            class: "kx-tok",
            title: P.value.title
          }, [
            v(m(y), {
              icon: "tabler:coins",
              "aria-hidden": "true"
            }),
            X(F(P.value.label), 1)
          ], 8, Mt)) : L("", !0),
          J.value ? (c(), p("span", Rt, "failed")) : L("", !0)
        ])
      ], 8, Dt)),
      i("div", It, [
        v(m(re), {
          type: "button",
          severity: "secondary",
          text: "",
          class: M(["kx-fav", { "kx-fav-on": e.favorite }]),
          title: e.favorite ? "Remove from favorites" : "Add to favorites",
          "aria-label": e.favorite ? "Remove from favorites" : "Add to favorites",
          "aria-pressed": e.favorite,
          onClick: u[1] || (u[1] = (h) => s("favorite"))
        }, {
          icon: T(({ class: h }) => [
            v(m(y), {
              icon: e.favorite ? "tabler:star-filled" : "tabler:star",
              class: M(h),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          _: 1
        }, 8, ["class", "title", "aria-label", "aria-pressed"]),
        v(m(re), {
          ref_key: "menuTrigger",
          ref: x,
          type: "button",
          severity: "secondary",
          text: "",
          class: "kx-menu-trigger",
          title: "Chat actions",
          "aria-label": "Chat actions",
          "aria-haspopup": "menu",
          "aria-expanded": E.value,
          onClick: te,
          onKeydown: Ce($e(z, ["prevent"]), ["arrow-down"])
        }, {
          icon: T(({ class: h }) => [
            v(m(y), {
              icon: "tabler:dots-vertical",
              class: M(h),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["aria-expanded", "onKeydown"]),
        E.value ? (c(), p("div", {
          key: 0,
          ref_key: "menuEl",
          ref: B,
          class: "kx-row-menu",
          role: "menu",
          "aria-label": "Chat actions",
          onKeydown: N
        }, [
          i("button", {
            type: "button",
            class: "kx-menu-item",
            role: "menuitem",
            onClick: u[2] || (u[2] = (h) => D("restart"))
          }, [
            v(m(y), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            u[5] || (u[5] = i("span", null, "Restart as new chat", -1))
          ]),
          i("button", {
            type: "button",
            class: "kx-menu-item",
            role: "menuitem",
            onClick: u[3] || (u[3] = (h) => D("preview"))
          }, [
            v(m(y), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            u[6] || (u[6] = i("span", null, "Preview messages", -1))
          ]),
          i("button", {
            type: "button",
            class: "kx-menu-item",
            role: "menuitem",
            disabled: d.value,
            onClick: A
          }, [
            v(m(y), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            u[7] || (u[7] = i("span", null, "Rename", -1))
          ], 8, jt),
          i("button", {
            type: "button",
            class: "kx-menu-item kx-menu-item-danger",
            role: "menuitem",
            onClick: u[4] || (u[4] = (h) => D("delete"))
          }, [
            v(m(y), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            u[8] || (u[8] = i("span", null, "Delete", -1))
          ])
        ], 544)) : L("", !0)
      ])
    ], 2));
  }
});
var Nt = Ae.extend({
  name: "focustrap-directive"
}), Tt = tt.extend({
  style: Nt
});
function fe(e) {
  "@babel/helpers - typeof";
  return fe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, fe(e);
}
function Ie(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(d) {
      return Object.getOwnPropertyDescriptor(e, d).enumerable;
    })), a.push.apply(a, s);
  }
  return a;
}
function je(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ie(Object(a), !0).forEach(function(s) {
      Kt(e, s, a[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Ie(Object(a)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(a, s));
    });
  }
  return e;
}
function Kt(e, t, a) {
  return (t = zt(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function zt(e) {
  var t = Ut(e, "string");
  return fe(t) == "symbol" ? t : t + "";
}
function Ut(e, t) {
  if (fe(e) != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var s = a.call(e, t);
    if (fe(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Vt = Tt.extend("focustrap", {
  mounted: function(t, a) {
    var s = a.value || {}, d = s.disabled;
    d || (this.createHiddenFocusableElements(t, a), this.bind(t, a), this.autoElementFocus(t, a)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, a) {
    var s = a.value || {}, d = s.disabled;
    d && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, a) {
      var s = this, d = a.value || {}, l = d.onFocusIn, k = d.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(w) {
        w.forEach(function(x) {
          if (x.type === "childList" && !t.contains(document.activeElement)) {
            var B = function(_) {
              var O = Be(_) ? Be(_, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? _ : le(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : le(_);
              return at(O) ? O : _.nextSibling && B(_.nextSibling);
            };
            de(B(x.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(w) {
        return l && l(w);
      }, t.$_pfocustrap_focusoutlistener = function(w) {
        return k && k(w);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: je(je({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, a) {
      var s = a.value || {}, d = s.autoFocusSelector, l = d === void 0 ? "" : d, k = s.firstFocusableSelector, w = k === void 0 ? "" : k, x = s.autoFocus, B = x === void 0 ? !1 : x, E = le(t, "[autofocus]".concat(this.getComputedSelector(l)));
      B && !E && (E = le(t, this.getComputedSelector(w))), de(E);
    },
    onFirstHiddenElementFocus: function(t) {
      var a, s = t.currentTarget, d = t.relatedTarget, l = d === s.$_pfocustrap_lasthiddenfocusableelement || !((a = this.$el) !== null && a !== void 0 && a.contains(d)) ? le(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      de(l);
    },
    onLastHiddenElementFocus: function(t) {
      var a, s = t.currentTarget, d = t.relatedTarget, l = d === s.$_pfocustrap_firsthiddenfocusableelement || !((a = this.$el) !== null && a !== void 0 && a.contains(d)) ? et(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      de(l);
    },
    createHiddenFocusableElements: function(t, a) {
      var s = this, d = a.value || {}, l = d.tabIndex, k = l === void 0 ? 0 : l, w = d.firstFocusableSelector, x = w === void 0 ? "" : w, B = d.lastFocusableSelector, E = B === void 0 ? "" : B, _ = function(P) {
        return nt("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: k,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(s)
        });
      }, O = _(this.onFirstHiddenElementFocus), I = _(this.onLastHiddenElementFocus);
      O.$_pfocustrap_lasthiddenfocusableelement = I, O.$_pfocustrap_focusableselector = x, O.setAttribute("data-pc-section", "firstfocusableelement"), I.$_pfocustrap_firsthiddenfocusableelement = O, I.$_pfocustrap_focusableselector = E, I.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(O), t.append(I);
    }
  }
});
function Ht() {
  rt({
    variableName: Ne("scrollbar.width").name
  });
}
function qt() {
  st({
    variableName: Ne("scrollbar.width").name
  });
}
var Zt = `
    .p-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border-style: solid;
        border-color: dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .p-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .p-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .p-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .p-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .p-drawer-full .p-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .p-drawer-left .p-drawer-enter-active {
        animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-left .p-drawer-leave-active {
        animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-right .p-drawer-enter-active {
        animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-right .p-drawer-leave-active {
        animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-top .p-drawer-enter-active {
        animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-top .p-drawer-leave-active {
        animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-bottom .p-drawer-enter-active {
        animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-bottom .p-drawer-leave-active {
        animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-full .p-drawer-enter-active {
        animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-full .p-drawer-leave-active {
        animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    
    .p-drawer-left .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .p-drawer-right .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .p-drawer-top .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .p-drawer-bottom .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .p-drawer-left .p-drawer-content,
    .p-drawer-right .p-drawer-content,
    .p-drawer-top .p-drawer-content,
    .p-drawer-bottom .p-drawer-content {
        width: 100%;
        height: 100%;
    }

    .p-drawer-open {
        display: flex;
    }

    .p-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }

    @keyframes p-animate-drawer-enter-left {
        from {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-left {
        to {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-right {
        from {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-right {
        to {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-top {
        from {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-top {
        to {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-bottom {
        from {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-bottom {
        to {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-full {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-drawer-leave-full {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`, Wt = {
  mask: function(t) {
    var a = t.position, s = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: a === "left" ? "flex-start" : a === "right" ? "flex-end" : "center",
      alignItems: a === "top" ? "flex-start" : a === "bottom" ? "flex-end" : "center",
      pointerEvents: s ? "auto" : "none"
    };
  },
  root: {
    pointerEvents: "auto"
  }
}, Jt = {
  mask: function(t) {
    var a = t.instance, s = t.props, d = ["left", "right", "top", "bottom"], l = d.find(function(k) {
      return k === s.position;
    });
    return ["p-drawer-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": s.modal,
      "p-drawer-open": a.containerVisible,
      "p-drawer-full": a.fullScreen
    }, l ? "p-drawer-".concat(l) : ""];
  },
  root: function(t) {
    var a = t.instance;
    return ["p-drawer p-component", {
      "p-drawer-full": a.fullScreen
    }];
  },
  header: "p-drawer-header",
  title: "p-drawer-title",
  pcCloseButton: "p-drawer-close-button",
  content: "p-drawer-content",
  footer: "p-drawer-footer"
}, Gt = Ae.extend({
  name: "drawer",
  style: Zt,
  classes: Jt,
  inlineStyles: Wt
}), Yt = {
  name: "BaseDrawer",
  extends: it,
  props: {
    visible: {
      type: Boolean,
      default: !1
    },
    position: {
      type: String,
      default: "left"
    },
    header: {
      type: null,
      default: null
    },
    baseZIndex: {
      type: Number,
      default: 0
    },
    autoZIndex: {
      type: Boolean,
      default: !0
    },
    dismissable: {
      type: Boolean,
      default: !0
    },
    showCloseIcon: {
      type: Boolean,
      default: !0
    },
    closeButtonProps: {
      type: Object,
      default: function() {
        return {
          severity: "secondary",
          text: !0,
          rounded: !0
        };
      }
    },
    closeIcon: {
      type: String,
      default: void 0
    },
    modal: {
      type: Boolean,
      default: !0
    },
    blockScroll: {
      type: Boolean,
      default: !1
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    }
  },
  style: Gt,
  provide: function() {
    return {
      $pcDrawer: this,
      $parentInstance: this
    };
  }
};
function pe(e) {
  "@babel/helpers - typeof";
  return pe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, pe(e);
}
function Le(e, t, a) {
  return (t = Qt(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Qt(e) {
  var t = Xt(e, "string");
  return pe(t) == "symbol" ? t : t + "";
}
function Xt(e, t) {
  if (pe(e) != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var s = a.call(e, t);
    if (pe(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ue = {
  name: "Drawer",
  extends: Yt,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "after-show", "hide", "after-hide", "before-hide"],
  data: function() {
    return {
      containerVisible: this.visible
    };
  },
  container: null,
  mask: null,
  content: null,
  headerContainer: null,
  footerContainer: null,
  closeButton: null,
  outsideClickListener: null,
  documentKeydownListener: null,
  watch: {
    dismissable: function(t) {
      t && !this.modal ? this.bindOutsideClickListener() : this.unbindOutsideClickListener();
    }
  },
  updated: function() {
    this.visible && (this.containerVisible = this.visible);
  },
  beforeUnmount: function() {
    this.disableDocumentSettings(), this.mask && this.autoZIndex && _e.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && _e.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && ut(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && _e.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
    },
    onMaskClick: function(t) {
      this.dismissable && this.modal && this.mask === t.target && this.hide();
    },
    focus: function() {
      var t = function(d) {
        return d && d.querySelector("[autofocus]");
      }, a = this.$slots.header && t(this.headerContainer);
      a || (a = this.$slots.default && t(this.container), a || (a = this.$slots.footer && t(this.footerContainer), a || (a = this.closeButton))), a && de(a);
    },
    enableDocumentSettings: function() {
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && Ht();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && qt();
    },
    onKeydown: function(t) {
      t.code === "Escape" && this.closeOnEscape && this.hide();
    },
    containerRef: function(t) {
      this.container = t;
    },
    maskRef: function(t) {
      this.mask = t;
    },
    contentRef: function(t) {
      this.content = t;
    },
    headerContainerRef: function(t) {
      this.headerContainer = t;
    },
    footerContainerRef: function(t) {
      this.footerContainer = t;
    },
    closeButtonRef: function(t) {
      this.closeButton = t ? t.$el : void 0;
    },
    bindDocumentKeyDownListener: function() {
      this.documentKeydownListener || (this.documentKeydownListener = this.onKeydown, document.addEventListener("keydown", this.documentKeydownListener));
    },
    unbindDocumentKeyDownListener: function() {
      this.documentKeydownListener && (document.removeEventListener("keydown", this.documentKeydownListener), this.documentKeydownListener = null);
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(a) {
        t.isOutsideClicked(a) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    isOutsideClicked: function(t) {
      return this.container && !this.container.contains(t.target);
    }
  },
  computed: {
    fullScreen: function() {
      return this.position === "full";
    },
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return lt(Le(Le(Le({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: Vt
  },
  components: {
    Button: re,
    Portal: ot,
    TimesIcon: $t
  }
}, en = ["data-p"], tn = ["role", "aria-modal", "data-p"];
function nn(e, t, a, s, d, l) {
  var k = Me("Button"), w = Me("Portal"), x = ft("focustrap");
  return c(), be(w, null, {
    default: T(function() {
      return [d.containerVisible ? (c(), p("div", V({
        key: 0,
        ref: l.maskRef,
        onMousedown: t[0] || (t[0] = function() {
          return l.onMaskClick && l.onMaskClick.apply(l, arguments);
        }),
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        "data-p": l.dataP
      }, e.ptm("mask")), [v(pt, V({
        name: "p-drawer",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: T(function() {
          return [e.visible ? he((c(), p("div", V({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? se(e.$slots, "container", {
            key: 0,
            closeCallback: l.hide
          }) : (c(), p(Q, {
            key: 1
          }, [i("div", V({
            ref: l.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [se(e.$slots, "header", {
            class: M(e.cx("title"))
          }, function() {
            return [e.header ? (c(), p("div", V({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), F(e.header), 17)) : L("", !0)];
          }), e.showCloseIcon ? se(e.$slots, "closebutton", {
            key: 0,
            closeCallback: l.hide
          }, function() {
            return [v(k, V({
              ref: l.closeButtonRef,
              type: "button",
              class: e.cx("pcCloseButton"),
              "aria-label": l.closeAriaLabel,
              unstyled: e.unstyled,
              onClick: l.hide
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "iconcontainer"
            }), {
              icon: T(function(B) {
                return [se(e.$slots, "closeicon", {}, function() {
                  return [(c(), be(mt(e.closeIcon ? "span" : "TimesIcon"), V({
                    class: [e.closeIcon, B.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : L("", !0)], 16), i("div", V({
            ref: l.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [se(e.$slots, "default")], 16), e.$slots.footer ? (c(), p("div", V({
            key: 0,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [se(e.$slots, "footer")], 16)) : L("", !0)], 64))], 16, tn)), [[x]]) : L("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, en)) : L("", !0)];
    }),
    _: 3
  });
}
Ue.render = nn;
const an = "Details hidden";
function sn(e) {
  if (e.data === null || e.data === void 0)
    return { text: an, hidden: !0 };
  if (!e.data)
    return { text: "", hidden: !1 };
  try {
    const t = JSON.parse(e.data);
    if (typeof t == "string")
      return { text: t, hidden: !1 };
    if (t && typeof t == "object") {
      const a = t, s = a.text ?? a.content ?? a.message;
      return typeof s == "string" ? { text: s, hidden: !1 } : { text: JSON.stringify(t, null, 2), hidden: !1 };
    }
  } catch {
  }
  return { text: e.data, hidden: !1 };
}
const rn = { class: "kx-drawer-title" }, on = { class: "kx-drawer-b" }, ln = {
  key: 0,
  class: "kx-drawer-state"
}, un = {
  key: 1,
  class: "kx-drawer-state err"
}, cn = {
  key: 2,
  class: "kx-drawer-state"
}, dn = {
  key: 3,
  class: "kx-msgs"
}, fn = { class: "kx-msg-role" }, pn = /* @__PURE__ */ De({
  __name: "MessagesDrawer",
  props: {
    open: { type: Boolean },
    title: {},
    messages: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const a = e, s = t;
    function d(k) {
      k || s("close");
    }
    const l = S(
      () => a.messages.map((k) => {
        const w = sn(k);
        return {
          id: k.message_id,
          role: (k.type || "message").replace(/_/g, " "),
          body: w.text,
          hidden: w.hidden,
          user: /user/i.test(k.type || "")
        };
      })
    );
    return (k, w) => (c(), be(m(Ue), {
      visible: e.open,
      position: "right",
      modal: !0,
      dismissable: !0,
      "close-on-escape": !0,
      style: { width: "min(560px, calc(100vw - 36px))" },
      "aria-label": `Messages — ${e.title}`,
      "onUpdate:visible": d
    }, {
      header: T(() => [
        i("span", rn, [
          v(m(y), {
            icon: "tabler:messages",
            "aria-hidden": "true"
          }),
          X(F(e.title), 1)
        ])
      ]),
      default: T(() => [
        i("div", on, [
          e.loading ? (c(), p("div", ln, [
            v(m(y), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            w[0] || (w[0] = X(" Loading messages… ", -1))
          ])) : e.error ? (c(), p("div", un, F(e.error), 1)) : l.value.length ? (c(), p("ol", dn, [
            (c(!0), p(Q, null, Ee(l.value, (x) => (c(), p("li", {
              key: x.id,
              class: M(["kx-msg", { "kx-msg-user": x.user }])
            }, [
              i("span", fn, F(x.role), 1),
              i("pre", {
                class: M(["kx-msg-body", { "kx-msg-hidden": x.hidden }])
              }, F(x.body), 3)
            ], 2))), 128))
          ])) : (c(), p("div", cn, "No messages yet."))
        ])
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), mn = {
  key: 0,
  class: "kx-side-head"
}, vn = ["title"], hn = ["aria-current"], bn = {
  key: 2,
  class: "kx-head"
}, yn = { class: "kx-head-icon" }, kn = { class: "kx-head-actions" }, wn = { class: "kx-search kx-search-bar" }, gn = ["aria-pressed", "disabled", "title"], xn = { class: "kx-body" }, _n = {
  key: 0,
  class: "kx-side-section-title"
}, Cn = {
  key: 1,
  class: "kx-err"
}, $n = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, Sn = {
  key: 3,
  class: "kx-loading"
}, Ln = {
  key: 4,
  class: "kx-empty"
}, En = { class: "kx-empty-ico" }, Dn = { class: "kx-empty-sub" }, Fn = {
  key: 5,
  class: "kx-empty"
}, On = { class: "kx-empty-ico" }, Pn = {
  key: 6,
  class: "kx-empty"
}, Bn = {
  key: 7,
  class: "kx-empty"
}, Mn = { class: "kx-list" }, Rn = {
  key: 0,
  class: "kx-pager",
  "aria-label": "Pagination"
}, In = { class: "kx-pager-info" }, jn = { class: "kx-pager-ctrls" }, An = ["disabled"], Nn = {
  key: 0,
  class: "kx-pager-gap"
}, Tn = ["onClick"], Kn = ["disabled"], ue = 100, ce = 25, zn = /* @__PURE__ */ De({
  __name: "sessions",
  setup(e) {
    const t = (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl+") + "Shift+O", a = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, s = _t(), d = vt(), l = ht(), k = S(() => d.value?.mode === "sidebar"), w = S(() => d.value?.mode === "navigation"), x = S(() => k.value || w.value), B = S(() => d.value?.activeSessionId || ""), E = S(() => !!d.value?.artifactsActive), _ = C([]), O = C({}), I = C({}), J = C(!1), P = C(""), ee = C(""), K = C(""), A = C(!1), H = [], q = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Set();
    function z(r) {
      return !!r.public_meta?.favorite;
    }
    function Y(r) {
      const n = r.current_agent || "";
      if (!n) return "";
      const o = n.replace(/^user_agent:/, "");
      if (O.value[o]) return O.value[o];
      if (n.startsWith("user_agent:")) return "";
      const b = n.includes(":") ? n.split(":").pop() || "" : o;
      return a.test(b) ? "" : b;
    }
    const te = S(() => _.value.filter(z).length), N = S(() => {
      const r = K.value.trim().toLowerCase();
      return [..._.value.filter((o) => A.value && !z(o) ? !1 : r ? (o.title || "").toLowerCase().includes(r) || Y(o).toLowerCase().includes(r) : !0)].sort((o, b) => Number(z(b)) - Number(z(o)));
    }), D = C(1);
    Re([K, A], () => {
      D.value = 1;
    });
    const Z = S(() => Math.max(1, Math.ceil(N.value.length / ce)));
    Re(Z, (r) => {
      D.value > r && (D.value = r);
    });
    const f = S(() => {
      const r = (D.value - 1) * ce;
      return N.value.slice(r, r + ce);
    }), u = S(() => N.value.length ? (D.value - 1) * ce + 1 : 0), h = S(() => Math.min(N.value.length, D.value * ce)), $ = S(() => oe(D.value, Z.value));
    function U(r) {
      D.value = Math.max(1, Math.min(Z.value, r));
    }
    function oe(r, n) {
      if (n <= 7) return Array.from({ length: n }, (W, g) => g + 1);
      const o = [1], b = Math.max(2, r - 1), R = Math.min(n - 1, r + 1);
      b > 2 && o.push("…");
      for (let W = b; W <= R; W++) o.push(W);
      return R < n - 1 && o.push("…"), o.push(n), o;
    }
    async function Ve() {
      P.value = "";
      try {
        const [{ sessions: r }, n, o] = await Promise.all([
          s.list(ue, 0),
          s.agentTitles(),
          s.providerBadges()
        ]);
        _.value = r.filter((b) => !G.has(b.session_id)), O.value = n, I.value = o, J.value = !0;
      } catch (r) {
        P.value = r.message;
      }
    }
    function ne(r, n = {}, o = !1, b = !1) {
      const R = q.get(r);
      q.set(r, {
        patch: { ...R?.patch, ...n },
        read: o || R?.read === !0,
        deleted: b || R?.deleted === !0
      }), qe();
    }
    async function He() {
      const r = [...q];
      q.clear();
      const n = new Set(_.value.map((g) => g.session_id)), o = /* @__PURE__ */ new Map();
      await Promise.all(r.map(async ([g, j]) => {
        if (!(j.deleted || G.has(g) || !j.read && n.has(g)))
          try {
            o.set(g, await s.session(g));
          } catch (ie) {
            ae(ie);
          }
      }));
      const b = new Map(_.value.map((g) => [g.session_id, g]));
      let R = !1, W = !1;
      for (const [g, j] of r) {
        const ie = o.get(g);
        if (j.deleted || ie === null || G.has(g) || q.get(g)?.deleted)
          R = b.delete(g) || R;
        else if (ie)
          b.set(g, ie), W = !0;
        else {
          const xe = b.get(g);
          xe && (Object.hasOwn(j.patch, "last_message_date") && j.patch.last_message_date !== xe.last_message_date && (W = !0), Object.assign(xe, j.patch));
        }
      }
      if (R && n.size === ue && b.size < ue)
        try {
          const { sessions: g } = await s.list(ue - b.size, b.size);
          for (const j of g)
            b.has(j.session_id) || b.set(j.session_id, j);
        } catch (g) {
          ae(g);
        }
      !R && !W || (_.value = [...b.values()].filter((g) => !G.has(g.session_id) && !q.get(g.session_id)?.deleted).sort(gt).slice(0, ue));
    }
    const { refreshing: Fe, refresh: me, queueUpdates: qe } = bt(Ve, He);
    function ae(r) {
      ee.value = r.message;
    }
    async function Ze(r) {
      const n = !z(r);
      r.public_meta = { ...r.public_meta || {}, favorite: n };
      try {
        await s.setFavorite(r.session_id, n);
      } catch (o) {
        r.public_meta = { ...r.public_meta || {}, favorite: !n }, ae(o);
      } finally {
        ne(r.session_id, {}, !0);
      }
    }
    function We(r) {
      l("session-select", { sessionId: r.session_id }), l("kickside-chat-open", { kind: "session", sessionId: r.session_id });
    }
    async function Je(r) {
      try {
        const n = await s.startToken(r.current_agent, r.current_model);
        l("kickside-chat-open", { kind: "start", startToken: n });
      } catch (n) {
        ae(n);
      }
    }
    function Oe() {
      l("new-chat", void 0);
    }
    function Ge() {
      l("artifacts-open", void 0);
    }
    async function Ye(r, n) {
      const o = r.title;
      r.title = n;
      try {
        await s.rename(r.session_id, n);
      } catch (b) {
        r.title = o, ae(b);
      } finally {
        ne(r.session_id, {}, !0);
      }
    }
    async function Qe(r) {
      if (await xt.confirm({
        header: "Delete session",
        message: `Delete “${r.title?.trim() || "Untitled chat"}” and its messages? This can’t be undone.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))
        try {
          await s.remove(r.session_id), G.add(r.session_id), ne(r.session_id, {}, !1, !0);
        } catch (o) {
          ae(o);
        }
    }
    const ye = C(!1), Pe = C(""), ke = C([]), we = C(!1), ge = C("");
    async function Xe(r) {
      ye.value = !0, Pe.value = r.title?.trim() || "Untitled chat", ke.value = [], ge.value = "", we.value = !0;
      try {
        ke.value = await s.messages(r.session_id);
      } catch (n) {
        ge.value = n.message;
      } finally {
        we.value = !1;
      }
    }
    return Te(() => {
      H.push(ve("session:*", (r) => {
        const n = yt(r);
        n && (n.deleted || n.refresh || Object.keys(n.patch).length) && ne(n.sessionId, n.patch, n.refresh === !0, n.deleted);
      })), H.push(ve("session.opened", (r) => {
        const n = kt(r);
        n && !_.value.some((o) => o.session_id === n) && ne(n);
      })), H.push(ve("session:*:message:*", (r) => {
        const n = wt(r);
        n && ne(n, {}, !0);
      })), H.push(ve("@reconnect", me));
    }), ct(me), Ke(() => {
      H.forEach((r) => r());
    }), (r, n) => (c(), p("div", {
      class: M(["kx", { "kx-sidebar": x.value }])
    }, [
      k.value ? (c(), p("header", mn, [
        n[8] || (n[8] = i("h1", { class: "kx-side-title" }, "Chats", -1)),
        i("button", {
          type: "button",
          class: "kx-side-new",
          "aria-label": "New chat",
          title: `New chat (${t})`,
          onClick: Oe
        }, [
          v(m(y), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, vn)
      ])) : L("", !0),
      k.value ? (c(), p("button", {
        key: 1,
        type: "button",
        class: M(["kx-side-artifacts", { "is-active": E.value }]),
        "aria-current": E.value ? "page" : void 0,
        onClick: Ge
      }, [
        v(m(y), {
          icon: "tabler:binary-tree-2",
          "aria-hidden": "true"
        }),
        n[9] || (n[9] = i("span", null, "Artifacts", -1)),
        v(m(y), {
          icon: "tabler:chevron-right",
          class: "kx-side-artifacts-caret",
          "aria-hidden": "true"
        })
      ], 10, hn)) : w.value ? L("", !0) : (c(), p("header", bn, [
        i("span", yn, [
          v(m(y), {
            icon: "tabler:messages",
            "aria-hidden": "true"
          })
        ]),
        n[12] || (n[12] = i("div", { class: "kx-head-text" }, [
          i("h1", { class: "kx-title" }, "Chats"),
          i("p", { class: "kx-head-sub" }, "Resume, restart, rename, and review your chats.")
        ], -1)),
        i("div", kn, [
          v(m(re), {
            type: "button",
            size: "small",
            label: "New chat",
            onClick: Oe
          }, {
            icon: T(({ class: o }) => [
              v(m(y), {
                icon: "tabler:plus",
                class: M(o),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }),
          i("label", wn, [
            n[10] || (n[10] = i("span", { class: "sr-only" }, "Search chats", -1)),
            v(m(y), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            he(i("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (o) => K.value = o),
              class: "kx-search-input",
              type: "search",
              placeholder: "Search chats"
            }, null, 512), [
              [ze, K.value]
            ]),
            K.value ? (c(), p("button", {
              key: 0,
              class: "kx-search-clear",
              "aria-label": "Clear search",
              onClick: n[1] || (n[1] = (o) => K.value = "")
            }, [
              v(m(y), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])) : L("", !0)
          ]),
          i("button", {
            class: M(["kx-toggle", { "kx-toggle-on": A.value }]),
            "aria-pressed": A.value,
            disabled: !te.value,
            title: te.value ? "Show only favorites" : "No favorites yet",
            onClick: n[2] || (n[2] = (o) => A.value = !A.value)
          }, [
            v(m(y), {
              icon: A.value ? "tabler:star-filled" : "tabler:star",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            i("span", null, [
              n[11] || (n[11] = X("Favorites", -1)),
              te.value ? (c(), p(Q, { key: 0 }, [
                X(" · " + F(te.value), 1)
              ], 64)) : L("", !0)
            ])
          ], 10, gn),
          v(m(re), {
            type: "button",
            severity: "secondary",
            outlined: "",
            title: "Refresh",
            "aria-label": "Refresh",
            loading: m(Fe),
            disabled: m(Fe),
            onClick: m(me)
          }, {
            icon: T(({ class: o }) => [
              v(m(y), {
                icon: "tabler:refresh",
                class: M(o),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled", "onClick"])
        ])
      ])),
      i("div", xn, [
        x.value ? (c(), p("div", _n, "Chats and tasks")) : L("", !0),
        ee.value ? (c(), p("div", Cn, [
          v(m(y), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          i("span", null, F(ee.value), 1),
          i("button", {
            class: "kx-err-x",
            "aria-label": "Dismiss",
            onClick: n[3] || (n[3] = (o) => ee.value = "")
          }, [
            v(m(y), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ])) : L("", !0),
        J.value && P.value ? (c(), p("div", $n, [
          v(m(y), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          i("span", null, F(P.value), 1),
          i("button", {
            class: "kx-err-x",
            "aria-label": "Dismiss",
            onClick: n[4] || (n[4] = (o) => P.value = "")
          }, [
            v(m(y), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ])) : L("", !0),
        !J.value && !P.value ? (c(), p("div", Sn, [
          v(m(y), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[13] || (n[13] = X(" Loading… ", -1))
        ])) : !J.value && P.value ? (c(), p("div", Ln, [
          i("div", En, [
            v(m(y), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            })
          ]),
          n[14] || (n[14] = i("div", { class: "kx-empty-title" }, "Couldn’t load chats", -1)),
          i("div", Dn, F(P.value), 1),
          v(m(re), {
            type: "button",
            label: "Retry",
            onClick: m(me)
          }, {
            icon: T(({ class: o }) => [
              v(m(y), {
                icon: "tabler:refresh",
                class: M(o),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["onClick"])
        ])) : _.value.length ? A.value && !N.value.length ? (c(), p("div", Pn, [...n[17] || (n[17] = [
          i("div", { class: "kx-empty-title" }, "No favorites", -1),
          i("div", { class: "kx-empty-sub" }, "Star a chat to pin it to the top and find it here.", -1)
        ])])) : N.value.length ? (c(), p(Q, { key: 8 }, [
          i("div", Mn, [
            (c(!0), p(Q, null, Ee(x.value ? N.value : f.value, (o) => (c(), be(At, {
              key: o.session_id,
              session: o,
              agent: Y(o),
              providers: I.value,
              favorite: z(o),
              active: o.session_id === B.value,
              onResume: (b) => We(o),
              onRestart: (b) => Je(o),
              onPreview: (b) => Xe(o),
              onFavorite: (b) => Ze(o),
              onRename: (b) => Ye(o, b),
              onDelete: (b) => Qe(o)
            }, null, 8, ["session", "agent", "providers", "favorite", "active", "onResume", "onRestart", "onPreview", "onFavorite", "onRename", "onDelete"]))), 128))
          ]),
          !x.value && Z.value > 1 ? (c(), p("nav", Rn, [
            i("span", In, F(u.value) + "–" + F(h.value) + " of " + F(N.value.length), 1),
            i("div", jn, [
              i("button", {
                class: "kx-pager-btn",
                disabled: D.value <= 1,
                "aria-label": "Previous page",
                onClick: n[5] || (n[5] = (o) => U(D.value - 1))
              }, [
                v(m(y), {
                  icon: "tabler:chevron-left",
                  "aria-hidden": "true"
                })
              ], 8, An),
              (c(!0), p(Q, null, Ee($.value, (o, b) => (c(), p(Q, { key: b }, [
                o === "…" ? (c(), p("span", Nn, "…")) : (c(), p("button", {
                  key: 1,
                  class: M(["kx-pager-num", { "kx-pager-cur": o === D.value }]),
                  onClick: (R) => U(o)
                }, F(o), 11, Tn))
              ], 64))), 128)),
              i("button", {
                class: "kx-pager-btn",
                disabled: D.value >= Z.value,
                "aria-label": "Next page",
                onClick: n[6] || (n[6] = (o) => U(D.value + 1))
              }, [
                v(m(y), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ], 8, Kn)
            ])
          ])) : L("", !0)
        ], 64)) : (c(), p("div", Bn, [...n[18] || (n[18] = [
          i("div", { class: "kx-empty-title" }, "No matches", -1),
          i("div", { class: "kx-empty-sub" }, "No chats match the current search.", -1)
        ])])) : (c(), p("div", Fn, [
          i("div", On, [
            v(m(y), {
              icon: "tabler:message-plus",
              "aria-hidden": "true"
            })
          ]),
          n[15] || (n[15] = i("div", { class: "kx-empty-title" }, "No chats yet", -1)),
          n[16] || (n[16] = i("div", { class: "kx-empty-sub" }, "Chats you start will show up here, ready to resume or restart.", -1))
        ]))
      ]),
      v(pn, {
        open: ye.value,
        title: Pe.value,
        messages: ke.value,
        loading: we.value,
        error: ge.value,
        onClose: n[7] || (n[7] = (o) => ye.value = !1)
      }, null, 8, ["open", "title", "messages", "loading", "error"])
    ], 2));
  }
}), Gn = {
  rootComponent: zn,
  plugins: [dt]
};
export {
  Gn as mountConfig
};
//# sourceMappingURL=index-mount-Cr5MW0ev.js.map
