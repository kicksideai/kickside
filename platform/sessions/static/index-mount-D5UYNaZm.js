import { B as Ue, L as lt, j as ce, l as le, o as ut, U as ct, q as je, h as dt, r as ft, t as Ve, w as pt, d as mt, c as vt, g as ht, x as Se, y as bt, m as yt, P as kt } from "./wc-runtime-BBSBE2tV.js";
import { watch as Fe, onBeforeUnmount as Me, defineComponent as Be, ref as _, computed as E, onMounted as ze, openBlock as d, createElementBlock as p, normalizeClass as R, createElementVNode as i, createVNode as h, unref as v, withDirectives as be, withKeys as Ee, withModifiers as Le, vModelText as He, toDisplayString as F, createTextVNode as J, createCommentVNode as S, withCtx as U, nextTick as Oe, resolveComponent as Ae, resolveDirective as gt, createBlock as ye, mergeProps as H, Transition as wt, renderSlot as ae, Fragment as W, resolveDynamicComponent as xt, renderList as Pe } from "vue";
import { Icon as k } from "@iconify/vue";
import { s as se, b as _t, u as $t, a as Ct } from "./useInventoryRefresh-2dC6325g.js";
import { on as ve, host as St } from "@wippy-fe/proxy";
import { c as Et, f as Lt, g as Ot, h as Ne } from "./inventoryEvents-TxCFf3xo.js";
import { u as Dt } from "./useSessionsApi-BIuCYu5K.js";
import { v as Ft } from "./cutTitle-D7TT1NGn.js";
import { s as Pt } from "./index-CEAAzDaC.js";
function Mt(e, t, a, s) {
  let u;
  Fe([e, a], () => {
    u?.disconnect(), u = void 0, e.value && (u = new IntersectionObserver((l) => {
      l.at(-1)?.isIntersecting && s();
    }, { root: t.value, rootMargin: "200px" }), u.observe(e.value));
  }, { flush: "post" }), Me(() => u?.disconnect());
}
const Bt = ["title", "aria-label"], Rt = {
  key: 0,
  class: "kx-row-main kx-row-main-edit"
}, It = ["onKeydown"], jt = ["aria-current"], At = ["title"], Nt = { class: "kx-row-meta" }, Tt = {
  key: 0,
  class: "kx-row-agent kx-cut"
}, Kt = { key: 1 }, Ut = ["title"], Vt = {
  key: 3,
  class: "kx-sub-bad"
}, zt = { class: "kx-row-end" }, Ht = ["disabled"], qt = /* @__PURE__ */ Be({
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
    const a = e, s = t, u = _(!1), l = _(""), w = _(null), x = _(null), $ = _(null), M = _(null), O = _(!1), g = E(() => a.session.title?.trim() || "Untitled chat"), P = E(() => {
      const f = a.session.meta, c = f && typeof f == "object" ? f.provider : void 0, m = typeof c == "string" ? c.trim().toLowerCase() : "", b = a.providers;
      return m && b && Object.hasOwn(b, m) ? b[m] : m ? { icon: "tabler:plug-connected", label: m } : (a.session.kind || "").toUpperCase() === "DM" ? { icon: "tabler:message-dots", label: "Direct message" } : { icon: "tabler:message-circle", label: "Chat" };
    }), A = E(() => (a.session.status || "idle").toLowerCase()), G = E(() => A.value === "failed" || A.value === "error"), B = E(() => {
      const f = a.session.meta?.tokens;
      if (!f || typeof f != "object") return null;
      const c = (N) => typeof f[N] == "number" ? f[N] : 0, m = c("total_tokens") || c("prompt_tokens") + c("completion_tokens") + c("thinking_tokens");
      if (!m) return null;
      const b = [];
      return c("prompt_tokens") && b.push(`${c("prompt_tokens").toLocaleString()} in`), c("completion_tokens") && b.push(`${c("completion_tokens").toLocaleString()} out`), c("thinking_tokens") && b.push(`${c("thinking_tokens").toLocaleString()} thinking`), {
        label: X(m),
        title: `${m.toLocaleString()} tokens${b.length ? ` (${b.join(" · ")})` : ""}`
      };
    });
    function X(f) {
      return f >= 1e6 ? `${(f / 1e6).toFixed(f >= 1e7 ? 0 : 1)}M` : f >= 1e3 ? `${(f / 1e3).toFixed(f >= 1e4 ? 0 : 1)}k` : String(f);
    }
    const oe = E(() => {
      const f = a.session.last_message_date || a.session.start_date;
      if (!f) return "";
      const c = new Date(f).getTime();
      if (Number.isNaN(c)) return "";
      const m = Date.now() - c, b = 6e4, N = 36e5, re = 864e5;
      return m < b ? "just now" : m < N ? `${Math.floor(m / b)}m ago` : m < re ? `${Math.floor(m / N)}h ago` : m < 7 * re ? `${Math.floor(m / re)}d ago` : new Date(f).toLocaleDateString();
    });
    async function pe() {
      O.value = !1, l.value = a.session.title || "", u.value = !0, await Oe(), w.value?.focus(), w.value?.select();
    }
    function q() {
      const f = l.value.trim();
      u.value = !1, f && f !== (a.session.title || "") && s("rename", f);
    }
    function T() {
      u.value = !1;
    }
    function ee() {
      u.value || s("resume");
    }
    async function V() {
      O.value = !0, await Oe(), M.value?.querySelector('[role="menuitem"]:not(:disabled)')?.focus();
    }
    function I(f = !1) {
      O.value = !1, f && Oe(() => $.value?.focus());
    }
    function Y() {
      O.value ? I() : V();
    }
    function Z(f) {
      const c = [...M.value?.querySelectorAll('[role="menuitem"]:not(:disabled)') || []];
      if (!c.length) return;
      const m = Math.max(0, c.indexOf(document.activeElement));
      let b = m;
      if (f.key === "ArrowDown") b = (m + 1) % c.length;
      else if (f.key === "ArrowUp") b = (m - 1 + c.length) % c.length;
      else if (f.key === "Home") b = 0;
      else if (f.key === "End") b = c.length - 1;
      else if (f.key === "Escape") {
        f.preventDefault(), I(!0);
        return;
      } else return;
      f.preventDefault(), c[b]?.focus();
    }
    function K(f) {
      I(), s(f === "restart" ? "restart" : f === "preview" ? "preview" : "delete");
    }
    function z(f) {
      O.value && x.value && !f.composedPath().includes(x.value) && I();
    }
    return ze(() => document.addEventListener("click", z)), Me(() => document.removeEventListener("click", z)), (f, c) => (d(), p("div", {
      ref_key: "rowEl",
      ref: x,
      class: R(["kx-row", { "kx-row-edit": u.value, "kx-row-active": e.active }])
    }, [
      i("span", {
        class: "kx-src",
        title: P.value.label,
        "aria-label": P.value.label,
        role: "img"
      }, [
        h(v(k), {
          icon: P.value.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 8, Bt),
      u.value ? (d(), p("div", Rt, [
        be(i("input", {
          ref_key: "inputEl",
          ref: w,
          "onUpdate:modelValue": c[0] || (c[0] = (m) => l.value = m),
          class: "kx-edit",
          "aria-label": "Rename chat",
          onKeydown: [
            Ee(Le(q, ["prevent"]), ["enter"]),
            Ee(Le(T, ["prevent"]), ["esc"])
          ],
          onBlur: q
        }, null, 40, It), [
          [He, l.value]
        ])
      ])) : (d(), p("button", {
        key: 1,
        type: "button",
        class: "kx-row-main",
        "aria-current": e.active ? "page" : void 0,
        onClick: ee
      }, [
        i("span", {
          class: "kx-name",
          title: g.value
        }, F(g.value), 9, At),
        i("span", Nt, [
          e.agent ? be((d(), p("span", Tt, [
            J(F(e.agent), 1)
          ])), [
            [v(Ft)]
          ]) : S("", !0),
          oe.value ? (d(), p("span", Kt, F(oe.value), 1)) : S("", !0),
          B.value ? (d(), p("span", {
            key: 2,
            class: "kx-tok",
            title: B.value.title
          }, [
            h(v(k), {
              icon: "tabler:coins",
              "aria-hidden": "true"
            }),
            J(F(B.value.label), 1)
          ], 8, Ut)) : S("", !0),
          G.value ? (d(), p("span", Vt, "failed")) : S("", !0)
        ])
      ], 8, jt)),
      i("div", zt, [
        h(v(se), {
          type: "button",
          severity: "secondary",
          text: "",
          class: R(["kx-fav", { "kx-fav-on": e.favorite }]),
          title: e.favorite ? "Remove from favorites" : "Add to favorites",
          "aria-label": e.favorite ? "Remove from favorites" : "Add to favorites",
          "aria-pressed": e.favorite,
          onClick: c[1] || (c[1] = (m) => s("favorite"))
        }, {
          icon: U(({ class: m }) => [
            h(v(k), {
              icon: e.favorite ? "tabler:star-filled" : "tabler:star",
              class: R(m),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          _: 1
        }, 8, ["class", "title", "aria-label", "aria-pressed"]),
        h(v(se), {
          ref_key: "menuTrigger",
          ref: $,
          type: "button",
          severity: "secondary",
          text: "",
          class: "kx-menu-trigger",
          title: "Session actions",
          "aria-label": "Session actions",
          "aria-haspopup": "menu",
          "aria-expanded": O.value,
          onClick: Y,
          onKeydown: Ee(Le(V, ["prevent"]), ["arrow-down"])
        }, {
          icon: U(({ class: m }) => [
            h(v(k), {
              icon: "tabler:dots-vertical",
              class: R(m),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["aria-expanded", "onKeydown"]),
        O.value ? (d(), p("div", {
          key: 0,
          ref_key: "menuEl",
          ref: M,
          class: "kx-row-menu",
          role: "menu",
          "aria-label": "Session actions",
          onKeydown: Z
        }, [
          i("button", {
            type: "button",
            class: "kx-menu-item",
            role: "menuitem",
            onClick: c[2] || (c[2] = (m) => K("restart"))
          }, [
            h(v(k), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            c[5] || (c[5] = i("span", null, "Restart as new chat", -1))
          ]),
          i("button", {
            type: "button",
            class: "kx-menu-item",
            role: "menuitem",
            onClick: c[3] || (c[3] = (m) => K("preview"))
          }, [
            h(v(k), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            c[6] || (c[6] = i("span", null, "Preview messages", -1))
          ]),
          i("button", {
            type: "button",
            class: "kx-menu-item",
            role: "menuitem",
            disabled: u.value,
            onClick: pe
          }, [
            h(v(k), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            c[7] || (c[7] = i("span", null, "Rename", -1))
          ], 8, Ht),
          i("button", {
            type: "button",
            class: "kx-menu-item kx-menu-item-danger",
            role: "menuitem",
            onClick: c[4] || (c[4] = (m) => K("delete"))
          }, [
            h(v(k), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            }),
            c[8] || (c[8] = i("span", null, "Delete", -1))
          ])
        ], 544)) : S("", !0)
      ])
    ], 2));
  }
});
var Zt = Ue.extend({
  name: "focustrap-directive"
}), Wt = ut.extend({
  style: Zt
});
function de(e) {
  "@babel/helpers - typeof";
  return de = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, de(e);
}
function Te(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(u) {
      return Object.getOwnPropertyDescriptor(e, u).enumerable;
    })), a.push.apply(a, s);
  }
  return a;
}
function Ke(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Te(Object(a), !0).forEach(function(s) {
      Jt(e, s, a[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Te(Object(a)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(a, s));
    });
  }
  return e;
}
function Jt(e, t, a) {
  return (t = Gt(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Gt(e) {
  var t = Yt(e, "string");
  return de(t) == "symbol" ? t : t + "";
}
function Yt(e, t) {
  if (de(e) != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var s = a.call(e, t);
    if (de(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Qt = Wt.extend("focustrap", {
  mounted: function(t, a) {
    var s = a.value || {}, u = s.disabled;
    u || (this.createHiddenFocusableElements(t, a), this.bind(t, a), this.autoElementFocus(t, a)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, a) {
    var s = a.value || {}, u = s.disabled;
    u && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, a) {
      var s = this, u = a.value || {}, l = u.onFocusIn, w = u.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(x) {
        x.forEach(function($) {
          if ($.type === "childList" && !t.contains(document.activeElement)) {
            var M = function(g) {
              var P = je(g) ? je(g, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? g : le(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : le(g);
              return dt(P) ? P : g.nextSibling && M(g.nextSibling);
            };
            ce(M($.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(x) {
        return l && l(x);
      }, t.$_pfocustrap_focusoutlistener = function(x) {
        return w && w(x);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Ke(Ke({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, a) {
      var s = a.value || {}, u = s.autoFocusSelector, l = u === void 0 ? "" : u, w = s.firstFocusableSelector, x = w === void 0 ? "" : w, $ = s.autoFocus, M = $ === void 0 ? !1 : $, O = le(t, "[autofocus]".concat(this.getComputedSelector(l)));
      M && !O && (O = le(t, this.getComputedSelector(x))), ce(O);
    },
    onFirstHiddenElementFocus: function(t) {
      var a, s = t.currentTarget, u = t.relatedTarget, l = u === s.$_pfocustrap_lasthiddenfocusableelement || !((a = this.$el) !== null && a !== void 0 && a.contains(u)) ? le(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      ce(l);
    },
    onLastHiddenElementFocus: function(t) {
      var a, s = t.currentTarget, u = t.relatedTarget, l = u === s.$_pfocustrap_firsthiddenfocusableelement || !((a = this.$el) !== null && a !== void 0 && a.contains(u)) ? lt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      ce(l);
    },
    createHiddenFocusableElements: function(t, a) {
      var s = this, u = a.value || {}, l = u.tabIndex, w = l === void 0 ? 0 : l, x = u.firstFocusableSelector, $ = x === void 0 ? "" : x, M = u.lastFocusableSelector, O = M === void 0 ? "" : M, g = function(B) {
        return ct("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: w,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: B?.bind(s)
        });
      }, P = g(this.onFirstHiddenElementFocus), A = g(this.onLastHiddenElementFocus);
      P.$_pfocustrap_lasthiddenfocusableelement = A, P.$_pfocustrap_focusableselector = $, P.setAttribute("data-pc-section", "firstfocusableelement"), A.$_pfocustrap_firsthiddenfocusableelement = P, A.$_pfocustrap_focusableselector = O, A.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(P), t.append(A);
    }
  }
});
function Xt() {
  pt({
    variableName: Ve("scrollbar.width").name
  });
}
function en() {
  ft({
    variableName: Ve("scrollbar.width").name
  });
}
var tn = `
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
`, nn = {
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
}, an = {
  mask: function(t) {
    var a = t.instance, s = t.props, u = ["left", "right", "top", "bottom"], l = u.find(function(w) {
      return w === s.position;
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
}, sn = Ue.extend({
  name: "drawer",
  style: tn,
  classes: an,
  inlineStyles: nn
}), on = {
  name: "BaseDrawer",
  extends: vt,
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
  style: sn,
  provide: function() {
    return {
      $pcDrawer: this,
      $parentInstance: this
    };
  }
};
function fe(e) {
  "@babel/helpers - typeof";
  return fe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, fe(e);
}
function De(e, t, a) {
  return (t = rn(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function rn(e) {
  var t = ln(e, "string");
  return fe(t) == "symbol" ? t : t + "";
}
function ln(e, t) {
  if (fe(e) != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var s = a.call(e, t);
    if (fe(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var qe = {
  name: "Drawer",
  extends: on,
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
    this.disableDocumentSettings(), this.mask && this.autoZIndex && Se.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && Se.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && bt(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && Se.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
    },
    onMaskClick: function(t) {
      this.dismissable && this.modal && this.mask === t.target && this.hide();
    },
    focus: function() {
      var t = function(u) {
        return u && u.querySelector("[autofocus]");
      }, a = this.$slots.header && t(this.headerContainer);
      a || (a = this.$slots.default && t(this.container), a || (a = this.$slots.footer && t(this.footerContainer), a || (a = this.closeButton))), a && ce(a);
    },
    enableDocumentSettings: function() {
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && Xt();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && en();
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
      return ht(De(De(De({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: Qt
  },
  components: {
    Button: se,
    Portal: mt,
    TimesIcon: Pt
  }
}, un = ["data-p"], cn = ["role", "aria-modal", "data-p"];
function dn(e, t, a, s, u, l) {
  var w = Ae("Button"), x = Ae("Portal"), $ = gt("focustrap");
  return d(), ye(x, null, {
    default: U(function() {
      return [u.containerVisible ? (d(), p("div", H({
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
      }, e.ptm("mask")), [h(wt, H({
        name: "p-drawer",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: U(function() {
          return [e.visible ? be((d(), p("div", H({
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
          }) : (d(), p(W, {
            key: 1
          }, [i("div", H({
            ref: l.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [ae(e.$slots, "header", {
            class: R(e.cx("title"))
          }, function() {
            return [e.header ? (d(), p("div", H({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), F(e.header), 17)) : S("", !0)];
          }), e.showCloseIcon ? ae(e.$slots, "closebutton", {
            key: 0,
            closeCallback: l.hide
          }, function() {
            return [h(w, H({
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
              icon: U(function(M) {
                return [ae(e.$slots, "closeicon", {}, function() {
                  return [(d(), ye(xt(e.closeIcon ? "span" : "TimesIcon"), H({
                    class: [e.closeIcon, M.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : S("", !0)], 16), i("div", H({
            ref: l.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [ae(e.$slots, "default")], 16), e.$slots.footer ? (d(), p("div", H({
            key: 0,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ae(e.$slots, "footer")], 16)) : S("", !0)], 64))], 16, cn)), [[$]]) : S("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, un)) : S("", !0)];
    }),
    _: 3
  });
}
qe.render = dn;
const fn = "Details hidden";
function pn(e) {
  if (e.data === null || e.data === void 0)
    return { text: fn, hidden: !0 };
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
const mn = { class: "kx-drawer-title" }, vn = { class: "kx-drawer-b" }, hn = {
  key: 0,
  class: "kx-drawer-state"
}, bn = {
  key: 1,
  class: "kx-drawer-state err"
}, yn = {
  key: 2,
  class: "kx-drawer-state"
}, kn = {
  key: 3,
  class: "kx-msgs"
}, gn = { class: "kx-msg-role" }, wn = /* @__PURE__ */ Be({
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
    function u(w) {
      w || s("close");
    }
    const l = E(
      () => a.messages.map((w) => {
        const x = pn(w);
        return {
          id: w.message_id,
          role: (w.type || "message").replace(/_/g, " "),
          body: x.text,
          hidden: x.hidden,
          user: /user/i.test(w.type || "")
        };
      })
    );
    return (w, x) => (d(), ye(v(qe), {
      visible: e.open,
      position: "right",
      modal: !0,
      dismissable: !0,
      "close-on-escape": !0,
      style: { width: "min(560px, calc(100vw - 36px))" },
      "aria-label": `Messages — ${e.title}`,
      "onUpdate:visible": u
    }, {
      header: U(() => [
        i("span", mn, [
          h(v(k), {
            icon: "tabler:messages",
            "aria-hidden": "true"
          }),
          J(F(e.title), 1)
        ])
      ]),
      default: U(() => [
        i("div", vn, [
          e.loading ? (d(), p("div", hn, [
            h(v(k), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            x[0] || (x[0] = J(" Loading messages… ", -1))
          ])) : e.error ? (d(), p("div", bn, F(e.error), 1)) : l.value.length ? (d(), p("ol", kn, [
            (d(!0), p(W, null, Pe(l.value, ($) => (d(), p("li", {
              key: $.id,
              class: R(["kx-msg", { "kx-msg-user": $.user }])
            }, [
              i("span", gn, F($.role), 1),
              i("pre", {
                class: R(["kx-msg-body", { "kx-msg-hidden": $.hidden }])
              }, F($.body), 3)
            ], 2))), 128))
          ])) : (d(), p("div", yn, "No messages yet."))
        ])
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), xn = {
  key: 0,
  class: "kx-side-head"
}, _n = ["title"], $n = {
  key: 1,
  class: "kx-head"
}, Cn = { class: "kx-head-icon" }, Sn = { class: "kx-head-actions" }, En = { class: "kx-search" }, Ln = ["aria-pressed", "disabled", "title"], On = {
  key: 0,
  class: "kx-side-section-title"
}, Dn = {
  key: 1,
  class: "kx-err"
}, Fn = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, Pn = {
  key: 3,
  class: "kx-loading"
}, Mn = {
  key: 4,
  class: "kx-empty"
}, Bn = { class: "kx-empty-ico" }, Rn = { class: "kx-empty-sub" }, In = {
  key: 5,
  class: "kx-empty"
}, jn = { class: "kx-empty-ico" }, An = {
  key: 6,
  class: "kx-empty"
}, Nn = {
  key: 7,
  class: "kx-empty"
}, Tn = { class: "kx-list" }, Kn = {
  key: 1,
  class: "kx-pager",
  "aria-label": "Pagination"
}, Un = { class: "kx-pager-info" }, Vn = { class: "kx-pager-ctrls" }, zn = ["disabled"], Hn = {
  key: 0,
  class: "kx-pager-gap"
}, qn = ["onClick"], Zn = ["disabled"], Wn = {
  key: 2,
  class: "kx-side-foot"
}, Jn = ["aria-current"], he = 100, ue = 25, Gn = /* @__PURE__ */ Be({
  __name: "sessions",
  setup(e) {
    const t = (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl+") + "Shift+O", a = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, s = Dt(), u = _t(), l = $t(), w = E(() => u.value?.mode === "sidebar"), x = E(() => u.value?.mode === "navigation"), $ = E(() => w.value || x.value), M = E(() => u.value?.activeSessionId || ""), O = E(() => !!u.value?.artifactsActive), g = _([]), P = _({}), A = _({}), G = _(!1), B = _(0), X = _(!1), oe = _(null), pe = _(null);
    let q = 0;
    const T = _(""), ee = _(""), V = _(""), I = _(!1), Y = [], Z = /* @__PURE__ */ new Map(), K = /* @__PURE__ */ new Set();
    function z(o) {
      return !!o.public_meta?.favorite;
    }
    function f(o) {
      const n = o.current_agent || "";
      if (!n) return "";
      const r = n.replace(/^user_agent:/, "");
      if (P.value[r]) return P.value[r];
      if (n.startsWith("user_agent:")) return "";
      const y = n.includes(":") ? n.split(":").pop() || "" : r;
      return a.test(y) ? "" : y;
    }
    const c = E(() => g.value.filter(z).length), m = E(() => {
      const o = V.value.trim().toLowerCase();
      return [...g.value.filter((r) => I.value && !z(r) ? !1 : o ? (r.title || "").toLowerCase().includes(o) || f(r).toLowerCase().includes(o) : !0)].sort((r, y) => Number(z(y)) - Number(z(r)));
    }), b = _(1);
    Fe([V, I], () => {
      b.value = 1;
    });
    const N = E(() => Math.max(1, Math.ceil(m.value.length / ue)));
    Fe(N, (o) => {
      b.value > o && (b.value = o);
    });
    const re = E(() => {
      const o = (b.value - 1) * ue;
      return m.value.slice(o, o + ue);
    }), Ze = E(() => m.value.length ? (b.value - 1) * ue + 1 : 0), We = E(() => Math.min(m.value.length, b.value * ue)), Je = E(() => Ge(b.value, N.value));
    function ke(o) {
      b.value = Math.max(1, Math.min(N.value, o));
    }
    function Ge(o, n) {
      if (n <= 7) return Array.from({ length: n }, (L, j) => j + 1);
      const r = [1], y = Math.max(2, o - 1), D = Math.min(n - 1, o + 1);
      y > 2 && r.push("…");
      for (let L = y; L <= D; L++) r.push(L);
      return D < n - 1 && r.push("…"), r.push(n), r;
    }
    async function Ye() {
      T.value = "";
      try {
        const o = Math.max(1, Math.ceil(g.value.length / he)), [n, r, y] = await Promise.all([
          Promise.all(Array.from({ length: o }, (L, j) => s.list(he, j * he))),
          s.agentTitles(),
          s.providerBadges()
        ]), D = new Map(n.flatMap((L) => L.sessions).map((L) => [L.session_id, L]));
        g.value = [...D.values()].filter((L) => !K.has(L.session_id)), B.value = Math.max(0, n[0].total - D.size), q++, P.value = r, A.value = y, G.value = !0;
      } catch (o) {
        T.value = o.message;
      }
    }
    async function Qe() {
      if (X.value || ge.value || !B.value) return;
      X.value = !0;
      let o = q;
      try {
        let n = g.value.length, r = [];
        for (; B.value && !r.length; ) {
          const { sessions: y, total: D } = await s.list(he, n);
          if (o !== q) {
            o = q, n = g.value.length;
            continue;
          }
          const L = new Set(g.value.map((j) => j.session_id));
          r = y.filter((j) => !L.has(j.session_id) && !K.has(j.session_id)), n += y.length, B.value = y.length ? Math.max(0, D - n) : 0;
        }
        g.value = [...g.value, ...r].sort(Ne);
      } catch (n) {
        ne(n);
      } finally {
        X.value = !1;
      }
    }
    function te(o, n = {}, r = !1, y = !1) {
      const D = Z.get(o);
      Z.set(o, {
        patch: { ...D?.patch, ...n },
        read: r || D?.read === !0,
        deleted: y || D?.deleted === !0
      }), et();
    }
    async function Xe() {
      const o = [...Z];
      Z.clear();
      const n = new Set(g.value.map((C) => C.session_id)), r = /* @__PURE__ */ new Map();
      await Promise.all(o.map(async ([C, Q]) => {
        if (!(Q.deleted || K.has(C) || !Q.read && n.has(C)))
          try {
            r.set(C, await s.session(C));
          } catch (ie) {
            ne(ie);
          }
      }));
      const y = new Map(g.value.map((C) => [C.session_id, C]));
      let D = !1, L = !1;
      for (const [C, Q] of o) {
        const ie = r.get(C);
        if (Q.deleted || ie === null || K.has(C) || Z.get(C)?.deleted)
          D = y.delete(C) || D;
        else if (ie)
          y.set(C, ie), L = !0;
        else {
          const Ce = y.get(C);
          Ce && (Object.hasOwn(Q.patch, "last_message_date") && Q.patch.last_message_date !== Ce.last_message_date && (L = !0), Object.assign(Ce, Q.patch));
        }
      }
      if (D && q++, !D && !L) return;
      const j = [...y.values()].filter((C) => !K.has(C.session_id) && !Z.get(C.session_id)?.deleted).sort(Ne);
      g.value = B.value ? j.slice(0, j.map((C) => n.has(C.session_id)).lastIndexOf(!0) + 1) : j;
    }
    const { refreshing: ge, refresh: me, queueUpdates: et } = Ct(Ye, Xe);
    Mt(pe, oe, () => g.value, () => void Qe());
    function ne(o) {
      ee.value = o.message;
    }
    async function tt(o) {
      const n = !z(o);
      o.public_meta = { ...o.public_meta || {}, favorite: n };
      try {
        await s.setFavorite(o.session_id, n);
      } catch (r) {
        o.public_meta = { ...o.public_meta || {}, favorite: !n }, ne(r);
      } finally {
        te(o.session_id, {}, !0);
      }
    }
    function nt(o) {
      l("session-select", { sessionId: o.session_id }), l("kickside-chat-open", { kind: "session", sessionId: o.session_id });
    }
    async function at(o) {
      try {
        const n = await s.startToken(o.current_agent, o.current_model);
        l("kickside-chat-open", { kind: "start", startToken: n });
      } catch (n) {
        ne(n);
      }
    }
    function Re() {
      l("new-chat", void 0);
    }
    function st() {
      l("artifacts-open", void 0);
    }
    async function ot(o, n) {
      const r = o.title;
      o.title = n;
      try {
        await s.rename(o.session_id, n);
      } catch (y) {
        o.title = r, ne(y);
      } finally {
        te(o.session_id, {}, !0);
      }
    }
    async function rt(o) {
      if (await St.confirm({
        header: "Delete session",
        message: `Delete “${o.title?.trim() || "Untitled chat"}” and its messages? This can’t be undone.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }))
        try {
          await s.remove(o.session_id), K.add(o.session_id), te(o.session_id, {}, !1, !0);
        } catch (r) {
          ne(r);
        }
    }
    const we = _(!1), Ie = _(""), xe = _([]), _e = _(!1), $e = _("");
    async function it(o) {
      we.value = !0, Ie.value = o.title?.trim() || "Untitled chat", xe.value = [], $e.value = "", _e.value = !0;
      try {
        xe.value = await s.messages(o.session_id);
      } catch (n) {
        $e.value = n.message;
      } finally {
        _e.value = !1;
      }
    }
    return ze(() => {
      Y.push(ve("session:*", (o) => {
        const n = Et(o);
        n && (n.deleted || n.refresh || Object.keys(n.patch).length) && te(n.sessionId, n.patch, n.refresh === !0, n.deleted);
      })), Y.push(ve("session.opened", (o) => {
        const n = Lt(o);
        n && !g.value.some((r) => r.session_id === n) && te(n);
      })), Y.push(ve("session:*:message:*", (o) => {
        const n = Ot(o);
        n && te(n, {}, !0);
      })), Y.push(ve("@reconnect", me));
    }), yt(me), Me(() => {
      Y.forEach((o) => o());
    }), (o, n) => (d(), p("div", {
      class: R(["kx", { "kx-sidebar": $.value }])
    }, [
      w.value ? (d(), p("header", xn, [
        n[8] || (n[8] = i("h1", { class: "kx-side-title" }, "Chats", -1)),
        i("button", {
          type: "button",
          class: "kx-side-new",
          "aria-label": "New chat",
          title: `New chat (${t})`,
          onClick: Re
        }, [
          h(v(k), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, _n)
      ])) : x.value ? S("", !0) : (d(), p("header", $n, [
        i("span", Cn, [
          h(v(k), {
            icon: "tabler:messages",
            "aria-hidden": "true"
          })
        ]),
        n[11] || (n[11] = i("div", { class: "kx-head-text" }, [
          i("h1", { class: "kx-title" }, "Chats"),
          i("p", { class: "kx-head-sub" }, "Resume, restart, rename, and review your chats.")
        ], -1)),
        i("div", Sn, [
          h(v(se), {
            type: "button",
            label: "New chat",
            onClick: Re
          }, {
            icon: U(({ class: r }) => [
              h(v(k), {
                icon: "tabler:plus",
                class: R(r),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }),
          i("label", En, [
            n[9] || (n[9] = i("span", { class: "sr-only" }, "Search sessions", -1)),
            h(v(k), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            be(i("input", {
              "onUpdate:modelValue": n[0] || (n[0] = (r) => V.value = r),
              class: "kx-search-input",
              type: "search",
              placeholder: "Search sessions"
            }, null, 512), [
              [He, V.value]
            ]),
            V.value ? (d(), p("button", {
              key: 0,
              class: "kx-search-clear",
              "aria-label": "Clear search",
              onClick: n[1] || (n[1] = (r) => V.value = "")
            }, [
              h(v(k), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])) : S("", !0)
          ]),
          i("button", {
            class: R(["kx-toggle", { "kx-toggle-on": I.value }]),
            "aria-pressed": I.value,
            disabled: !c.value,
            title: c.value ? "Show only favorites" : "No favorites yet",
            onClick: n[2] || (n[2] = (r) => I.value = !I.value)
          }, [
            h(v(k), {
              icon: I.value ? "tabler:star-filled" : "tabler:star",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            i("span", null, [
              n[10] || (n[10] = J("Favorites", -1)),
              c.value ? (d(), p(W, { key: 0 }, [
                J(" · " + F(c.value), 1)
              ], 64)) : S("", !0)
            ])
          ], 10, Ln),
          h(v(se), {
            type: "button",
            severity: "secondary",
            outlined: "",
            title: "Refresh",
            "aria-label": "Refresh",
            loading: v(ge),
            disabled: v(ge),
            onClick: v(me)
          }, {
            icon: U(({ class: r }) => [
              h(v(k), {
                icon: "tabler:refresh",
                class: R(r),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled", "onClick"])
        ])
      ])),
      i("div", {
        ref_key: "bodyEl",
        ref: oe,
        class: "kx-body"
      }, [
        $.value ? (d(), p("div", On, "Chats and tasks")) : S("", !0),
        ee.value ? (d(), p("div", Dn, [
          h(v(k), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          i("span", null, F(ee.value), 1),
          i("button", {
            class: "kx-err-x",
            "aria-label": "Dismiss",
            onClick: n[3] || (n[3] = (r) => ee.value = "")
          }, [
            h(v(k), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ])) : S("", !0),
        G.value && T.value ? (d(), p("div", Fn, [
          h(v(k), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          i("span", null, F(T.value), 1),
          i("button", {
            class: "kx-err-x",
            "aria-label": "Dismiss",
            onClick: n[4] || (n[4] = (r) => T.value = "")
          }, [
            h(v(k), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ])) : S("", !0),
        !G.value && !T.value ? (d(), p("div", Pn, [
          h(v(k), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          n[12] || (n[12] = J(" Loading… ", -1))
        ])) : !G.value && T.value ? (d(), p("div", Mn, [
          i("div", Bn, [
            h(v(k), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            })
          ]),
          n[13] || (n[13] = i("div", { class: "kx-empty-title" }, "Couldn’t load sessions", -1)),
          i("div", Rn, F(T.value), 1),
          h(v(se), {
            type: "button",
            label: "Retry",
            onClick: v(me)
          }, {
            icon: U(({ class: r }) => [
              h(v(k), {
                icon: "tabler:refresh",
                class: R(r),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["onClick"])
        ])) : g.value.length ? I.value && !m.value.length ? (d(), p("div", An, [...n[16] || (n[16] = [
          i("div", { class: "kx-empty-title" }, "No favorites", -1),
          i("div", { class: "kx-empty-sub" }, "Star a session to pin it to the top and find it here.", -1)
        ])])) : m.value.length ? (d(), p(W, { key: 8 }, [
          i("div", Tn, [
            (d(!0), p(W, null, Pe($.value ? m.value : re.value, (r) => (d(), ye(qt, {
              key: r.session_id,
              session: r,
              agent: f(r),
              providers: A.value,
              favorite: z(r),
              active: r.session_id === M.value,
              onResume: (y) => nt(r),
              onRestart: (y) => at(r),
              onPreview: (y) => it(r),
              onFavorite: (y) => tt(r),
              onRename: (y) => ot(r, y),
              onDelete: (y) => rt(r)
            }, null, 8, ["session", "agent", "providers", "favorite", "active", "onResume", "onRestart", "onPreview", "onFavorite", "onRename", "onDelete"]))), 128))
          ]),
          $.value && B.value ? (d(), p("div", {
            key: 0,
            ref_key: "olderEl",
            ref: pe,
            class: "kx-older",
            role: "status"
          }, [
            X.value ? (d(), p(W, { key: 0 }, [
              J("Loading older chats")
            ], 64)) : S("", !0)
          ], 512)) : S("", !0),
          !$.value && N.value > 1 ? (d(), p("nav", Kn, [
            i("span", Un, F(Ze.value) + "–" + F(We.value) + " of " + F(m.value.length), 1),
            i("div", Vn, [
              i("button", {
                class: "kx-pager-btn",
                disabled: b.value <= 1,
                "aria-label": "Previous page",
                onClick: n[5] || (n[5] = (r) => ke(b.value - 1))
              }, [
                h(v(k), {
                  icon: "tabler:chevron-left",
                  "aria-hidden": "true"
                })
              ], 8, zn),
              (d(!0), p(W, null, Pe(Je.value, (r, y) => (d(), p(W, { key: y }, [
                r === "…" ? (d(), p("span", Hn, "…")) : (d(), p("button", {
                  key: 1,
                  class: R(["kx-pager-num", { "kx-pager-cur": r === b.value }]),
                  onClick: (D) => ke(r)
                }, F(r), 11, qn))
              ], 64))), 128)),
              i("button", {
                class: "kx-pager-btn",
                disabled: b.value >= N.value,
                "aria-label": "Next page",
                onClick: n[6] || (n[6] = (r) => ke(b.value + 1))
              }, [
                h(v(k), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ], 8, Zn)
            ])
          ])) : S("", !0)
        ], 64)) : (d(), p("div", Nn, [...n[17] || (n[17] = [
          i("div", { class: "kx-empty-title" }, "No matches", -1),
          i("div", { class: "kx-empty-sub" }, "No sessions match the current search.", -1)
        ])])) : (d(), p("div", In, [
          i("div", jn, [
            h(v(k), {
              icon: "tabler:message-plus",
              "aria-hidden": "true"
            })
          ]),
          n[14] || (n[14] = i("div", { class: "kx-empty-title" }, "No chats yet", -1)),
          n[15] || (n[15] = i("div", { class: "kx-empty-sub" }, "Chats you start will show up here, ready to resume or restart.", -1))
        ]))
      ], 512),
      w.value ? (d(), p("footer", Wn, [
        i("button", {
          type: "button",
          class: R(["kx-side-artifacts", { "is-active": O.value }]),
          title: "Documents, pages and charts your agents made",
          "aria-current": O.value ? "page" : void 0,
          onClick: st
        }, [
          h(v(k), {
            icon: "tabler:binary-tree-2",
            "aria-hidden": "true"
          }),
          n[18] || (n[18] = i("span", null, "Artifacts", -1)),
          h(v(k), {
            icon: "tabler:chevron-right",
            class: "kx-side-artifacts-caret",
            "aria-hidden": "true"
          })
        ], 10, Jn)
      ])) : S("", !0),
      h(wn, {
        open: we.value,
        title: Ie.value,
        messages: xe.value,
        loading: _e.value,
        error: $e.value,
        onClose: n[7] || (n[7] = (r) => we.value = !1)
      }, null, 8, ["open", "title", "messages", "loading", "error"])
    ], 2));
  }
}), ra = {
  rootComponent: Gn,
  plugins: [kt]
};
export {
  ra as mountConfig
};
//# sourceMappingURL=index-mount-D5UYNaZm.js.map
