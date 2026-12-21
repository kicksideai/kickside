import { B as Ae, L as et, i as de, j as le, o as tt, U as nt, q as Be, g as st, r as at, t as Ne, w as ot, c as rt, b as it, f as lt, x as _e, y as ut, l as ct, P as dt } from "./wc-runtime-D-UdhneU.js";
import { defineComponent as De, ref as $, computed as S, onMounted as Te, onBeforeUnmount as Ke, openBlock as c, createElementBlock as m, normalizeClass as M, createElementVNode as i, createVNode as v, unref as p, withDirectives as he, withKeys as $e, withModifiers as Ce, vModelText as ze, toDisplayString as F, createTextVNode as X, createCommentVNode as L, withCtx as T, nextTick as Se, resolveComponent as Me, resolveDirective as ft, createBlock as be, mergeProps as V, Transition as pt, renderSlot as ae, Fragment as Q, resolveDynamicComponent as mt, renderList as Ee, watch as Re } from "vue";
import { Icon as y } from "@iconify/vue";
import { s as oe, d as vt, u as ht, a as bt, b as yt, e as kt, f as wt, g as gt } from "./useInventoryRefresh-DU_o_JEV.js";
import { on as ve, host as xt } from "@wippy-fe/proxy";
import { u as _t } from "./useSessionsApi-BIuCYu5K.js";
import { v as $t } from "./cutTitle-D7TT1NGn.js";
import { s as Ct } from "./index-DiVT_d-J.js";
const St = ["title", "aria-label"], Lt = {
  key: 0,
  class: "kx-row-main kx-row-main-edit"
}, Et = ["onKeydown"], Dt = ["aria-current"], Ft = ["title"], Ot = { class: "kx-row-meta" }, Pt = {
  key: 0,
  class: "kx-row-agent kx-cut"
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
    const s = e, a = t, d = $(!1), l = $(""), k = $(null), w = $(null), x = $(null), B = $(null), E = $(!1), _ = S(() => s.session.title?.trim() || "Untitled chat"), O = S(() => {
      const f = s.session.meta, u = f && typeof f == "object" ? f.provider : void 0, h = typeof u == "string" ? u.trim().toLowerCase() : "", C = s.providers;
      return h && C && Object.hasOwn(C, h) ? C[h] : h ? { icon: "tabler:plug-connected", label: h } : (s.session.kind || "").toUpperCase() === "DM" ? { icon: "tabler:message-dots", label: "Direct message" } : { icon: "tabler:message-circle", label: "Chat" };
    }), I = S(() => (s.session.status || "idle").toLowerCase()), J = S(() => I.value === "failed" || I.value === "error"), P = S(() => {
      const f = s.session.meta?.tokens;
      if (!f || typeof f != "object") return null;
      const u = (U) => typeof f[U] == "number" ? f[U] : 0, h = u("total_tokens") || u("prompt_tokens") + u("completion_tokens") + u("thinking_tokens");
      if (!h) return null;
      const C = [];
      return u("prompt_tokens") && C.push(`${u("prompt_tokens").toLocaleString()} in`), u("completion_tokens") && C.push(`${u("completion_tokens").toLocaleString()} out`), u("thinking_tokens") && C.push(`${u("thinking_tokens").toLocaleString()} thinking`), {
        label: ee(h),
        title: `${h.toLocaleString()} tokens${C.length ? ` (${C.join(" · ")})` : ""}`
      };
    });
    function ee(f) {
      return f >= 1e6 ? `${(f / 1e6).toFixed(f >= 1e7 ? 0 : 1)}M` : f >= 1e3 ? `${(f / 1e3).toFixed(f >= 1e4 ? 0 : 1)}k` : String(f);
    }
    const K = S(() => {
      const f = s.session.last_message_date || s.session.start_date;
      if (!f) return "";
      const u = new Date(f).getTime();
      if (Number.isNaN(u)) return "";
      const h = Date.now() - u, C = 6e4, U = 36e5, re = 864e5;
      return h < C ? "just now" : h < U ? `${Math.floor(h / C)}m ago` : h < re ? `${Math.floor(h / U)}h ago` : h < 7 * re ? `${Math.floor(h / re)}d ago` : new Date(f).toLocaleDateString();
    });
    async function A() {
      E.value = !1, l.value = s.session.title || "", d.value = !0, await Se(), k.value?.focus(), k.value?.select();
    }
    function H() {
      const f = l.value.trim();
      d.value = !1, f && f !== (s.session.title || "") && a("rename", f);
    }
    function q() {
      d.value = !1;
    }
    function G() {
      d.value || a("resume");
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
      let C = h;
      if (f.key === "ArrowDown") C = (h + 1) % u.length;
      else if (f.key === "ArrowUp") C = (h - 1 + u.length) % u.length;
      else if (f.key === "Home") C = 0;
      else if (f.key === "End") C = u.length - 1;
      else if (f.key === "Escape") {
        f.preventDefault(), Y(!0);
        return;
      } else return;
      f.preventDefault(), u[C]?.focus();
    }
    function D(f) {
      Y(), a(f === "restart" ? "restart" : f === "preview" ? "preview" : "delete");
    }
    function Z(f) {
      E.value && w.value && !f.composedPath().includes(w.value) && Y();
    }
    return Te(() => document.addEventListener("click", Z)), Ke(() => document.removeEventListener("click", Z)), (f, u) => (c(), m("div", {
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
        v(p(y), {
          icon: O.value.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 8, St),
      d.value ? (c(), m("div", Lt, [
        he(i("input", {
          ref_key: "inputEl",
          ref: k,
          "onUpdate:modelValue": u[0] || (u[0] = (h) => l.value = h),
          class: "kx-edit",
          "aria-label": "Rename chat",
          onKeydown: [
            $e(Ce(H, ["prevent"]), ["enter"]),
            $e(Ce(q, ["prevent"]), ["esc"])
          ],
          onBlur: H
        }, null, 40, Et), [
          [ze, l.value]
        ])
      ])) : (c(), m("button", {
        key: 1,
        type: "button",
        class: "kx-row-main",
        "aria-current": e.active ? "page" : void 0,
        onClick: G
      }, [
        i("span", {
          class: "kx-name",
          title: _.value
        }, F(_.value), 9, Ft),
        i("span", Ot, [
          e.agent ? he((c(), m("span", Pt, [
            X(F(e.agent), 1)
          ])), [
            [p($t)]
          ]) : L("", !0),
          K.value ? (c(), m("span", Bt, F(K.value), 1)) : L("", !0),
          P.value ? (c(), m("span", {
            key: 2,
            class: "kx-tok",
            title: P.value.title
          }, [
            v(p(y), {
              icon: "tabler:coins",
              "aria-hidden": "true"
            }),
            X(F(P.value.label), 1)
          ], 8, Mt)) : L("", !0),
          J.value ? (c(), m("span", Rt, "failed")) : L("", !0)
        ])
      ], 8, Dt)),
      i("div", It, [
        v(p(oe), {
          type: "button",
          severity: "secondary",
          text: "",
          class: M(["kx-fav", { "kx-fav-on": e.favorite }]),
          title: e.favorite ? "Remove from favorites" : "Add to favorites",
          "aria-label": e.favorite ? "Remove from favorites" : "Add to favorites",
          "aria-pressed": e.favorite,
          onClick: u[1] || (u[1] = (h) => a("favorite"))
        }, {
          icon: T(({ class: h }) => [
            v(p(y), {
              icon: e.favorite ? "tabler:star-filled" : "tabler:star",
              class: M(h),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          _: 1
        }, 8, ["class", "title", "aria-label", "aria-pressed"]),
        v(p(oe), {
          ref_key: "menuTrigger",
          ref: x,
          type: "button",
          severity: "secondary",
          text: "",
          class: "kx-menu-trigger",
          title: "Session actions",
          "aria-label": "Session actions",
          "aria-haspopup": "menu",
          "aria-expanded": E.value,
          onClick: te,
          onKeydown: $e(Ce(z, ["prevent"]), ["arrow-down"])
        }, {
          icon: T(({ class: h }) => [
            v(p(y), {
              icon: "tabler:dots-vertical",
              class: M(h),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["aria-expanded", "onKeydown"]),
        E.value ? (c(), m("div", {
          key: 0,
          ref_key: "menuEl",
          ref: B,
          class: "kx-row-menu",
          role: "menu",
          "aria-label": "Session actions",
          onKeydown: N
        }, [
          i("button", {
            type: "button",
            class: "kx-menu-item",
            role: "menuitem",
            onClick: u[2] || (u[2] = (h) => D("restart"))
          }, [
            v(p(y), {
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
            v(p(y), {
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
            v(p(y), {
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
            v(p(y), {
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
  var s = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(d) {
      return Object.getOwnPropertyDescriptor(e, d).enumerable;
    })), s.push.apply(s, a);
  }
  return s;
}
function je(e) {
  for (var t = 1; t < arguments.length; t++) {
    var s = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ie(Object(s), !0).forEach(function(a) {
      Kt(e, a, s[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(s)) : Ie(Object(s)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(s, a));
    });
  }
  return e;
}
function Kt(e, t, s) {
  return (t = zt(t)) in e ? Object.defineProperty(e, t, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = s, e;
}
function zt(e) {
  var t = Ut(e, "string");
  return fe(t) == "symbol" ? t : t + "";
}
function Ut(e, t) {
  if (fe(e) != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var a = s.call(e, t);
    if (fe(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Vt = Tt.extend("focustrap", {
  mounted: function(t, s) {
    var a = s.value || {}, d = a.disabled;
    d || (this.createHiddenFocusableElements(t, s), this.bind(t, s), this.autoElementFocus(t, s)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, s) {
    var a = s.value || {}, d = a.disabled;
    d && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, s) {
      var a = this, d = s.value || {}, l = d.onFocusIn, k = d.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(w) {
        w.forEach(function(x) {
          if (x.type === "childList" && !t.contains(document.activeElement)) {
            var B = function(_) {
              var O = Be(_) ? Be(_, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? _ : le(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : le(_);
              return st(O) ? O : _.nextSibling && B(_.nextSibling);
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
    autoElementFocus: function(t, s) {
      var a = s.value || {}, d = a.autoFocusSelector, l = d === void 0 ? "" : d, k = a.firstFocusableSelector, w = k === void 0 ? "" : k, x = a.autoFocus, B = x === void 0 ? !1 : x, E = le(t, "[autofocus]".concat(this.getComputedSelector(l)));
      B && !E && (E = le(t, this.getComputedSelector(w))), de(E);
    },
    onFirstHiddenElementFocus: function(t) {
      var s, a = t.currentTarget, d = t.relatedTarget, l = d === a.$_pfocustrap_lasthiddenfocusableelement || !((s = this.$el) !== null && s !== void 0 && s.contains(d)) ? le(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      de(l);
    },
    onLastHiddenElementFocus: function(t) {
      var s, a = t.currentTarget, d = t.relatedTarget, l = d === a.$_pfocustrap_firsthiddenfocusableelement || !((s = this.$el) !== null && s !== void 0 && s.contains(d)) ? et(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      de(l);
    },
    createHiddenFocusableElements: function(t, s) {
      var a = this, d = s.value || {}, l = d.tabIndex, k = l === void 0 ? 0 : l, w = d.firstFocusableSelector, x = w === void 0 ? "" : w, B = d.lastFocusableSelector, E = B === void 0 ? "" : B, _ = function(P) {
        return nt("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: k,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(a)
        });
      }, O = _(this.onFirstHiddenElementFocus), I = _(this.onLastHiddenElementFocus);
      O.$_pfocustrap_lasthiddenfocusableelement = I, O.$_pfocustrap_focusableselector = x, O.setAttribute("data-pc-section", "firstfocusableelement"), I.$_pfocustrap_firsthiddenfocusableelement = O, I.$_pfocustrap_focusableselector = E, I.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(O), t.append(I);
    }
  }
});
function Ht() {
  ot({
    variableName: Ne("scrollbar.width").name
  });
}
function qt() {
  at({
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
    var s = t.position, a = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: s === "left" ? "flex-start" : s === "right" ? "flex-end" : "center",
      alignItems: s === "top" ? "flex-start" : s === "bottom" ? "flex-end" : "center",
      pointerEvents: a ? "auto" : "none"
    };
  },
  root: {
    pointerEvents: "auto"
  }
}, Jt = {
  mask: function(t) {
    var s = t.instance, a = t.props, d = ["left", "right", "top", "bottom"], l = d.find(function(k) {
      return k === a.position;
    });
    return ["p-drawer-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": a.modal,
      "p-drawer-open": s.containerVisible,
      "p-drawer-full": s.fullScreen
    }, l ? "p-drawer-".concat(l) : ""];
  },
  root: function(t) {
    var s = t.instance;
    return ["p-drawer p-component", {
      "p-drawer-full": s.fullScreen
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
function Le(e, t, s) {
  return (t = Qt(t)) in e ? Object.defineProperty(e, t, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = s, e;
}
function Qt(e) {
  var t = Xt(e, "string");
  return pe(t) == "symbol" ? t : t + "";
}
function Xt(e, t) {
  if (pe(e) != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var a = s.call(e, t);
    if (pe(a) != "object") return a;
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
      }, s = this.$slots.header && t(this.headerContainer);
      s || (s = this.$slots.default && t(this.container), s || (s = this.$slots.footer && t(this.footerContainer), s || (s = this.closeButton))), s && de(s);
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
      this.outsideClickListener || (this.outsideClickListener = function(s) {
        t.isOutsideClicked(s) && t.hide();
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
    Button: oe,
    Portal: rt,
    TimesIcon: Ct
  }
}, en = ["data-p"], tn = ["role", "aria-modal", "data-p"];
function nn(e, t, s, a, d, l) {
  var k = Me("Button"), w = Me("Portal"), x = ft("focustrap");
  return c(), be(w, null, {
    default: T(function() {
      return [d.containerVisible ? (c(), m("div", V({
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
          return [e.visible ? he((c(), m("div", V({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? ae(e.$slots, "container", {
            key: 0,
            closeCallback: l.hide
          }) : (c(), m(Q, {
            key: 1
          }, [i("div", V({
            ref: l.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [ae(e.$slots, "header", {
            class: M(e.cx("title"))
          }, function() {
            return [e.header ? (c(), m("div", V({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), F(e.header), 17)) : L("", !0)];
          }), e.showCloseIcon ? ae(e.$slots, "closebutton", {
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
                return [ae(e.$slots, "closeicon", {}, function() {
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
          }, e.ptm("content")), [ae(e.$slots, "default")], 16), e.$slots.footer ? (c(), m("div", V({
            key: 0,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ae(e.$slots, "footer")], 16)) : L("", !0)], 64))], 16, tn)), [[x]]) : L("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, en)) : L("", !0)];
    }),
    _: 3
  });
}
Ue.render = nn;
const sn = "Details hidden";
function an(e) {
  if (e.data === null || e.data === void 0)
    return { text: sn, hidden: !0 };
  if (!e.data)
    return { text: "", hidden: !1 };
  try {
    const t = JSON.parse(e.data);
    if (typeof t == "string")
      return { text: t, hidden: !1 };
    if (t && typeof t == "object") {
      const s = t, a = s.text ?? s.content ?? s.message;
      return typeof a == "string" ? { text: a, hidden: !1 } : { text: JSON.stringify(t, null, 2), hidden: !1 };
    }
  } catch {
  }
  return { text: e.data, hidden: !1 };
}
const on = { class: "kx-drawer-title" }, rn = { class: "kx-drawer-b" }, ln = {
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
    const s = e, a = t;
    function d(k) {
      k || a("close");
    }
    const l = S(
      () => s.messages.map((k) => {
        const w = an(k);
        return {
          id: k.message_id,
          role: (k.type || "message").replace(/_/g, " "),
          body: w.text,
          hidden: w.hidden,
          user: /user/i.test(k.type || "")
        };
      })
    );
    return (k, w) => (c(), be(p(Ue), {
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
        i("span", on, [
          v(p(y), {
            icon: "tabler:messages",
            "aria-hidden": "true"
          }),
          X(F(e.title), 1)
        ])
      ]),
      default: T(() => [
        i("div", rn, [
          e.loading ? (c(), m("div", ln, [
            v(p(y), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            w[0] || (w[0] = X(" Loading messages… ", -1))
          ])) : e.error ? (c(), m("div", un, F(e.error), 1)) : l.value.length ? (c(), m("ol", dn, [
            (c(!0), m(Q, null, Ee(l.value, (x) => (c(), m("li", {
              key: x.id,
              class: M(["kx-msg", { "kx-msg-user": x.user }])
            }, [
              i("span", fn, F(x.role), 1),
              i("pre", {
                class: M(["kx-msg-body", { "kx-msg-hidden": x.hidden }])
              }, F(x.body), 3)
            ], 2))), 128))
          ])) : (c(), m("div", cn, "No messages yet."))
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
}, yn = { class: "kx-head-icon" }, kn = { class: "kx-head-actions" }, wn = { class: "kx-search" }, gn = ["aria-pressed", "disabled", "title"], xn = { class: "kx-body" }, _n = {
  key: 0,
  class: "kx-side-section-title"
}, $n = {
  key: 1,
  class: "kx-err"
}, Cn = {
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
    const t = (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl+") + "Shift+O", s = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, a = _t(), d = vt(), l = ht(), k = S(() => d.value?.mode === "sidebar"), w = S(() => d.value?.mode === "navigation"), x = S(() => k.value || w.value), B = S(() => d.value?.activeSessionId || ""), E = S(() => !!d.value?.artifactsActive), _ = $([]), O = $({}), I = $({}), J = $(!1), P = $(""), ee = $(""), K = $(""), A = $(!1), H = [], q = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Set();
    function z(o) {
      return !!o.public_meta?.favorite;
    }
    function Y(o) {
      const n = o.current_agent || "";
      if (!n) return "";
      const r = n.replace(/^user_agent:/, "");
      if (O.value[r]) return O.value[r];
      if (n.startsWith("user_agent:")) return "";
      const b = n.includes(":") ? n.split(":").pop() || "" : r;
      return s.test(b) ? "" : b;
    }
    const te = S(() => _.value.filter(z).length), N = S(() => {
      const o = K.value.trim().toLowerCase();
      return [..._.value.filter((r) => A.value && !z(r) ? !1 : o ? (r.title || "").toLowerCase().includes(o) || Y(r).toLowerCase().includes(o) : !0)].sort((r, b) => Number(z(b)) - Number(z(r)));
    }), D = $(1);
    Re([K, A], () => {
      D.value = 1;
    });
    const Z = S(() => Math.max(1, Math.ceil(N.value.length / ce)));
    Re(Z, (o) => {
      D.value > o && (D.value = o);
    });
    const f = S(() => {
      const o = (D.value - 1) * ce;
      return N.value.slice(o, o + ce);
    }), u = S(() => N.value.length ? (D.value - 1) * ce + 1 : 0), h = S(() => Math.min(N.value.length, D.value * ce)), C = S(() => re(D.value, Z.value));
    function U(o) {
      D.value = Math.max(1, Math.min(Z.value, o));
    }
    function re(o, n) {
      if (n <= 7) return Array.from({ length: n }, (W, g) => g + 1);
      const r = [1], b = Math.max(2, o - 1), R = Math.min(n - 1, o + 1);
      b > 2 && r.push("…");
      for (let W = b; W <= R; W++) r.push(W);
      return R < n - 1 && r.push("…"), r.push(n), r;
    }
    async function Ve() {
      P.value = "";
      try {
        const [{ sessions: o }, n, r] = await Promise.all([
          a.list(ue, 0),
          a.agentTitles(),
          a.providerBadges()
        ]);
        _.value = o.filter((b) => !G.has(b.session_id)), O.value = n, I.value = r, J.value = !0;
      } catch (o) {
        P.value = o.message;
      }
    }
    function ne(o, n = {}, r = !1, b = !1) {
      const R = q.get(o);
      q.set(o, {
        patch: { ...R?.patch, ...n },
        read: r || R?.read === !0,
        deleted: b || R?.deleted === !0
      }), qe();
    }
    async function He() {
      const o = [...q];
      q.clear();
      const n = new Set(_.value.map((g) => g.session_id)), r = /* @__PURE__ */ new Map();
      await Promise.all(o.map(async ([g, j]) => {
        if (!(j.deleted || G.has(g) || !j.read && n.has(g)))
          try {
            r.set(g, await a.session(g));
          } catch (ie) {
            se(ie);
          }
      }));
      const b = new Map(_.value.map((g) => [g.session_id, g]));
      let R = !1, W = !1;
      for (const [g, j] of o) {
        const ie = r.get(g);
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
          const { sessions: g } = await a.list(ue - b.size, b.size);
          for (const j of g)
            b.has(j.session_id) || b.set(j.session_id, j);
        } catch (g) {
          se(g);
        }
      !R && !W || (_.value = [...b.values()].filter((g) => !G.has(g.session_id) && !q.get(g.session_id)?.deleted).sort(gt).slice(0, ue));
    }
    const { refreshing: Fe, refresh: me, queueUpdates: qe } = bt(Ve, He);
    function se(o) {
      ee.value = o.message;
    }
    async function Ze(o) {
      const n = !z(o);
      o.public_meta = { ...o.public_meta || {}, favorite: n };
      try {
        await a.setFavorite(o.session_id, n);
      } catch (r) {
        o.public_meta = { ...o.public_meta || {}, favorite: !n }, se(r);
      } finally {
        ne(o.session_id, {}, !0);
      }
    }
    function We(o) {
      l("session-select", { sessionId: o.session_id }), l("kickside-chat-open", { kind: "session", sessionId: o.session_id });
    }
    async function Je(o) {
      try {
        const n = await a.startToken(o.current_agent, o.current_model);
        l("kickside-chat-open", { kind: "start", startToken: n });
      } catch (n) {
        se(n);
      }
    }
    function Oe() {
      l("new-chat", void 0);
    }
    function Ge() {
      l("artifacts-open", void 0);
    }
    async function Ye(o, n) {
      const r = o.title;
      o.title = n;
      try {
        await a.rename(o.session_id, n);
      } catch (b) {
        o.title = r, se(b);
      } finally {
        ne(o.session_id, {}, !0);
      }
    }
    async function Qe(o) {
      if (await xt.confirm({
        header: "Delete session",
        message: `Delete “${o.title?.trim() || "Untitled chat"}” and its messages? This can’t be undone.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))
        try {
          await a.remove(o.session_id), G.add(o.session_id), ne(o.session_id, {}, !1, !0);
        } catch (r) {
          se(r);
        }
    }
    const ye = $(!1), Pe = $(""), ke = $([]), we = $(!1), ge = $("");
    async function Xe(o) {
      ye.value = !0, Pe.value = o.title?.trim() || "Untitled chat", ke.value = [], ge.value = "", we.value = !0;
      try {
        ke.value = await a.messages(o.session_id);
      } catch (n) {
        ge.value = n.message;
      } finally {
        we.value = !1;
      }
    }
    return Te(() => {
      H.push(ve("session:*", (o) => {
        const n = yt(o);
        n && (n.deleted || n.refresh || Object.keys(n.patch).length) && ne(n.sessionId, n.patch, n.refresh === !0, n.deleted);
      })), H.push(ve("session.opened", (o) => {
        const n = kt(o);
        n && !_.value.some((r) => r.session_id === n) && ne(n);
      })), H.push(ve("session:*:message:*", (o) => {
        const n = wt(o);
        n && ne(n, {}, !0);
      })), H.push(ve("@reconnect", me));
    }), ct(me), Ke(() => {
      H.forEach((o) => o());
    }), (o, n) => (c(), m("div", {
      class: M(["kx", { "kx-sidebar": x.value }])
    }, [
      k.value ? (c(), m("header", mn, [
        n[8] || (n[8] = i("h1", { class: "kx-side-title" }, "Chats", -1)),
        i("button", {
          type: "button",
          class: "kx-side-new",
          "aria-label": "New chat",
          title: `New chat (${t})`,
          onClick: Oe
        }, [
          v(p(y), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, vn)
      ])) : L("", !0),
      k.value ? (c(), m("button", {
        key: 1,
        type: "button",
        class: M(["kx-side-artifacts", { "is-active": E.value }]),
        "aria-current": E.value ? "page" : void 0,
        onClick: Ge
      }, [
        v(p(y), {
          icon: "tabler:binary-tree-2",
          "aria-hidden": "true"
        }),
        n[9] || (n[9] = i("span", null, "Artifacts", -1)),
        v(p(y), {
          icon: "tabler:chevron-right",
          class: "kx-side-artifacts-caret",
          "aria-hidden": "true"
        })
      ], 10, hn)) : w.value ? L("", !0) : (c(), m("header", bn, [
        i("span", yn, [
          v(p(y), {
            icon: "tabler:messages",
            "aria-hidden": "true"
          })
        ]),
        n[12] || (n[12] = i("div", { class: "kx-head-text" }, [
          i("h1", { class: "kx-title" }, "Chats"),
          i("p", { class: "kx-head-sub" }, "Resume, restart, rename, and review your chats.")
        ], -1)),
        i("div", kn, [
          v(p(oe), {
            type: "button",
            size: "small",
            label: "New chat",
            onClick: Oe
          }, {
            icon: T(({ class: r }) => [
              v(p(y), {
                icon: "tabler:plus",
                class: M(r),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }),
          i("label", wn, [
            n[10] || (n[10] = i("span", { class: "sr-only" }, "Search sessions", -1)),
            v(p(y), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            he(i("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (r) => K.value = r),
              class: "kx-search-input",
              type: "search",
              placeholder: "Search sessions"
            }, null, 512), [
              [ze, K.value]
            ]),
            K.value ? (c(), m("button", {
              key: 0,
              class: "kx-search-clear",
              "aria-label": "Clear search",
              onClick: n[1] || (n[1] = (r) => K.value = "")
            }, [
              v(p(y), {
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
            onClick: n[2] || (n[2] = (r) => A.value = !A.value)
          }, [
            v(p(y), {
              icon: A.value ? "tabler:star-filled" : "tabler:star",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            i("span", null, [
              n[11] || (n[11] = X("Favorites", -1)),
              te.value ? (c(), m(Q, { key: 0 }, [
                X(" · " + F(te.value), 1)
              ], 64)) : L("", !0)
            ])
          ], 10, gn),
          v(p(oe), {
            type: "button",
            severity: "secondary",
            outlined: "",
            title: "Refresh",
            "aria-label": "Refresh",
            loading: p(Fe),
            disabled: p(Fe),
            onClick: p(me)
          }, {
            icon: T(({ class: r }) => [
              v(p(y), {
                icon: "tabler:refresh",
                class: M(r),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled", "onClick"])
        ])
      ])),
      i("div", xn, [
        x.value ? (c(), m("div", _n, "Chats and tasks")) : L("", !0),
        ee.value ? (c(), m("div", $n, [
          v(p(y), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          i("span", null, F(ee.value), 1),
          i("button", {
            class: "kx-err-x",
            "aria-label": "Dismiss",
            onClick: n[3] || (n[3] = (r) => ee.value = "")
          }, [
            v(p(y), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ])) : L("", !0),
        J.value && P.value ? (c(), m("div", Cn, [
          v(p(y), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          i("span", null, F(P.value), 1),
          i("button", {
            class: "kx-err-x",
            "aria-label": "Dismiss",
            onClick: n[4] || (n[4] = (r) => P.value = "")
          }, [
            v(p(y), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ])) : L("", !0),
        !J.value && !P.value ? (c(), m("div", Sn, [
          v(p(y), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[13] || (n[13] = X(" Loading… ", -1))
        ])) : !J.value && P.value ? (c(), m("div", Ln, [
          i("div", En, [
            v(p(y), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            })
          ]),
          n[14] || (n[14] = i("div", { class: "kx-empty-title" }, "Couldn’t load sessions", -1)),
          i("div", Dn, F(P.value), 1),
          v(p(oe), {
            type: "button",
            label: "Retry",
            onClick: p(me)
          }, {
            icon: T(({ class: r }) => [
              v(p(y), {
                icon: "tabler:refresh",
                class: M(r),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["onClick"])
        ])) : _.value.length ? A.value && !N.value.length ? (c(), m("div", Pn, [...n[17] || (n[17] = [
          i("div", { class: "kx-empty-title" }, "No favorites", -1),
          i("div", { class: "kx-empty-sub" }, "Star a session to pin it to the top and find it here.", -1)
        ])])) : N.value.length ? (c(), m(Q, { key: 8 }, [
          i("div", Mn, [
            (c(!0), m(Q, null, Ee(x.value ? N.value : f.value, (r) => (c(), be(At, {
              key: r.session_id,
              session: r,
              agent: Y(r),
              providers: I.value,
              favorite: z(r),
              active: r.session_id === B.value,
              onResume: (b) => We(r),
              onRestart: (b) => Je(r),
              onPreview: (b) => Xe(r),
              onFavorite: (b) => Ze(r),
              onRename: (b) => Ye(r, b),
              onDelete: (b) => Qe(r)
            }, null, 8, ["session", "agent", "providers", "favorite", "active", "onResume", "onRestart", "onPreview", "onFavorite", "onRename", "onDelete"]))), 128))
          ]),
          !x.value && Z.value > 1 ? (c(), m("nav", Rn, [
            i("span", In, F(u.value) + "–" + F(h.value) + " of " + F(N.value.length), 1),
            i("div", jn, [
              i("button", {
                class: "kx-pager-btn",
                disabled: D.value <= 1,
                "aria-label": "Previous page",
                onClick: n[5] || (n[5] = (r) => U(D.value - 1))
              }, [
                v(p(y), {
                  icon: "tabler:chevron-left",
                  "aria-hidden": "true"
                })
              ], 8, An),
              (c(!0), m(Q, null, Ee(C.value, (r, b) => (c(), m(Q, { key: b }, [
                r === "…" ? (c(), m("span", Nn, "…")) : (c(), m("button", {
                  key: 1,
                  class: M(["kx-pager-num", { "kx-pager-cur": r === D.value }]),
                  onClick: (R) => U(r)
                }, F(r), 11, Tn))
              ], 64))), 128)),
              i("button", {
                class: "kx-pager-btn",
                disabled: D.value >= Z.value,
                "aria-label": "Next page",
                onClick: n[6] || (n[6] = (r) => U(D.value + 1))
              }, [
                v(p(y), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ], 8, Kn)
            ])
          ])) : L("", !0)
        ], 64)) : (c(), m("div", Bn, [...n[18] || (n[18] = [
          i("div", { class: "kx-empty-title" }, "No matches", -1),
          i("div", { class: "kx-empty-sub" }, "No sessions match the current search.", -1)
        ])])) : (c(), m("div", Fn, [
          i("div", On, [
            v(p(y), {
              icon: "tabler:message-plus",
              "aria-hidden": "true"
            })
          ]),
          n[15] || (n[15] = i("div", { class: "kx-empty-title" }, "No sessions yet", -1)),
          n[16] || (n[16] = i("div", { class: "kx-empty-sub" }, "Chats you start will show up here, ready to resume or restart.", -1))
        ]))
      ]),
      v(pn, {
        open: ye.value,
        title: Pe.value,
        messages: ke.value,
        loading: we.value,
        error: ge.value,
        onClose: n[7] || (n[7] = (r) => ye.value = !1)
      }, null, 8, ["open", "title", "messages", "loading", "error"])
    ], 2));
  }
}), Yn = {
  rootComponent: zn,
  plugins: [dt]
};
export {
  Yn as mountConfig
};
//# sourceMappingURL=index-mount-CvPCFPP-.js.map
