import { a as Ue, b as We, W as ze } from "./wc-runtime-BBSBE2tV.js";
import { defineComponent as Je, onMounted as Qe, onBeforeUnmount as Ve, openBlock as Xe, createElementBlock as Ge, nextTick as Ye } from "vue";
import { getLayoutManager as Ze, on as ae, config as et, define as tt } from "@wippy-fe/proxy";
import { f as R, p as ve, g as Ce, A as ie, C as i, l as nt, d as st, h as N, j as Se, k as ke, n as Ae, o as ce, M as q, i as M, m as ue, q as F, r as Ie, c as le, s as Te } from "./hostRoute-BJSD5zt1.js";
import { C as rt, a as ot, b as at, d as it, e as ct, f as ut, c as lt, s as ft } from "./chatStart-CUMN3V3C.js";
import { u as dt } from "./useSessionsApi-BIuCYu5K.js";
import { r as pt } from "./hostIcons-BLvs-uct.js";
function ht(p, g, r) {
  let c = null, u = "", l = "", w = 0;
  function y() {
    !c || !u || u !== g() || l === c.value || (l = c.value, w++, r.write(u, l));
  }
  function C() {
    const d = p.querySelector("textarea.chat-input__textarea"), f = g();
    if (d === c && f === u) {
      y();
      return;
    }
    const B = u;
    c = d, u = f;
    const v = ++w;
    if (!d || !f) return;
    l = d.value, B && B !== f && E(""), r.read(f).then((S) => {
      v === w && f === g() && S !== void 0 && E(S);
    });
    function E(S) {
      !d || d.value === S || (l = d.value = S, d.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })));
    }
  }
  const b = (d) => {
    d.target === c && y();
  };
  p.addEventListener("input", b);
  const D = new MutationObserver(C);
  return D.observe(p, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["disabled"] }), C(), {
    sync: C,
    dispose() {
      w++, D.disconnect(), p.removeEventListener("input", b);
    }
  };
}
const gt = 100;
function yt(p) {
  const g = p();
  let r = !!g;
  const c = /* @__PURE__ */ new Map();
  function u() {
    return r && g !== p() && (c.clear(), r = !1), r;
  }
  return {
    async read(l) {
      return u() ? c.get(l) ?? "" : void 0;
    },
    write(l, w) {
      if (u() && (c.delete(l), w && c.set(l, w), c.size > gt)) {
        const y = c.keys().next().value;
        y && c.delete(y);
      }
    }
  };
}
function mt(p, g) {
  return g && !R(p);
}
async function wt(p) {
  const { groups: g } = await p();
  return g.some((r) => r.agents.length > 0);
}
const bt = { "aria-hidden": "true" }, _e = "chat-tab", Pe = "kickside:chat-draft", vt = '[data-wippy-panel-mount="chat"] .layout-chat-wrapper', Ct = /* @__PURE__ */ Je({
  __name: "ChatCoordinator",
  setup(p) {
    const g = {
      kind: "builtin",
      id: "@HOST/panel-tab",
      chrome: !1,
      anchor: { right: 0, top: "50%" },
      position: { x: 0, y: 0 },
      size: { width: 48, height: 80 },
      props: { target: i, mode: "auto", label: "Open chat" }
    }, r = Ue(), c = We(), u = r ? Ze(r) : null, l = yt(() => et.auth?.token);
    let w = null, y, C;
    const b = [], D = () => window.location.pathname + window.location.search + window.location.hash;
    let d = D(), f = ve(d), B = "", v = null, E = "default", S = "|", De = 0, V = !1, X = !1, G = "", o = null, L = null;
    const x = /* @__PURE__ */ new Map(), Ee = dt();
    let K = !1, Y = null, j = !1;
    function k(e) {
      return typeof e == "string" ? e : "";
    }
    function m() {
      return nt(r);
    }
    function I() {
      if (!u) throw new Error("[kickside-chat-coordinator] used before it started");
      return u;
    }
    function T(e) {
      const t = st(e);
      return ve(t ?? d);
    }
    function U(e) {
      return `${e.path}${e.search}${e.hash}`;
    }
    function Z(e) {
      const t = N(e, i);
      return `${k(t.sessionId)}|${t.startRequest ?? ""}`;
    }
    function _(e) {
      "sessionId" in e && (L = k(e.sessionId)), r?.layout.updatePanel(i, { props: e });
    }
    function Oe(e) {
      const t = N(e, i);
      o && t.startRequest === o.request && !k(t.sessionId) && (o.seen = !0), L !== null && k(t.sessionId) === L && (L = null);
    }
    function ee(e) {
      if (!e) return;
      const t = I();
      Se(ke(e, t.activeBreakpoint, i)) ? t.openDrawer(i) : t.expandPanel(i);
    }
    function H(e) {
      if (!e) return;
      const t = I();
      Se(ke(e, t.activeBreakpoint, i)) ? t.closeDrawer(i) : t.collapsePanel(i);
    }
    function te(e) {
      const t = I().activeBreakpoint;
      return {
        chat: Ae(e, t, i),
        artifact: Ae(e, t, ie)
      };
    }
    function qe(e) {
      const { chat: t, artifact: n } = te(e);
      if (t && n) {
        const s = !V;
        !X && !s ? I().closeDrawer(i) : s && I().closeDrawer(ie);
      }
      V = t, X = n;
    }
    function Me(e) {
      for (const [t, n] of Object.entries(e?.floating ?? {}))
        !M(n) || !M(n.props) || n.props.target !== i || x.has(t) || (x.set(t, JSON.parse(JSON.stringify(n))), r?.layout.removeFloating(t));
    }
    function fe() {
      for (const [e, t] of x) r?.layout.addFloating(e, t);
      x.clear();
    }
    function ne(e) {
      mt(f.path, K) ? fe() : Me(e);
    }
    function W() {
      K || Y || (Y = wt(() => Ee.chatAgents("sidebar")).then((e) => {
        K = e, e && ne(m());
      }).catch((e) => {
        console.error("[kickside-chat-coordinator] the chat agent list could not be read; the chat tab stays hidden", e);
      }).finally(() => {
        Y = null;
      }));
    }
    function de(e, t) {
      v = { sessionId: e, from: t }, z();
    }
    function z() {
      if (!v) return;
      const { sessionId: e, from: t } = v, n = U(t);
      D() !== n || B !== n || (v = null, r?.navigate(`${le(e)}${t.search}${t.hash}`, { replace: !0 }));
    }
    function pe(e, t) {
      !e || !M(e.context) || r?.setContext(e.context, t, e.source);
    }
    function he(e, t) {
      return R(t.path) || e.sidebar === !1;
    }
    function se(e, t, n) {
      c?.send(e.target, it, { id: e.id, state: t, error: n });
    }
    function J() {
      c?.broadcast(rt, { ready: j, pending: j && o !== null });
    }
    function P(e, t = "failed", n = "Chat start was cancelled.") {
      const s = o !== null != (e !== null), a = o;
      a?.controller.abort(), o = e, a?.screen && se(a.screen, t, t === "failed" ? n : void 0), s && J();
    }
    function $(e) {
      const t = o;
      t && (P(null, "failed", e), _({ startRequest: null, sessionId: t.previousSessionId || null }));
    }
    function Be(e, t) {
      const n = m(), s = T(n);
      if (pe(e.context, t), he(e, s)) {
        $(), r?.navigate(le(t));
        return;
      }
      P(null), _({ sessionId: t, startRequest: null }), ee(n);
    }
    async function Le(e) {
      let t;
      try {
        t = await ct(e.token, e.controller.signal);
      } catch (s) {
        if (o !== e) return;
        if (s instanceof ut) {
          $(s.message), e.screen || r?.toast({ severity: "error", summary: s.message });
          return;
        }
        $("Could not start chat. Please try again."), e.screen || r?.toast({ severity: "error", summary: "Could not start chat" });
        return;
      }
      if (o !== e) {
        lt(t);
        return;
      }
      if (pe(e.context, t), e.screen?.firstMessage) {
        const s = e.screen.firstMessage, a = await ft(t, s);
        if (o !== e) return;
        a === "rejected" ? (l.write(t, s), r?.toast({ severity: "error", summary: "Could not send the first message", detail: "The text is still in your draft." })) : a === "unconfirmed" && r?.toast({ severity: "warn", summary: "First message delivery is unconfirmed", detail: "Check the chat history before sending it again." });
      }
      if (P(null, "finished"), e.fullPage) {
        _({ sessionId: e.previousSessionId || null, startRequest: null }), r?.navigate(le(t));
        return;
      }
      _({ sessionId: t, startRequest: null });
      const n = T(m());
      F(n) && de(t, n);
    }
    function ge(e, t, n) {
      const s = m(), a = T(s), h = he(e, a), A = Ie(a.path);
      if (h && s && ce(s, I().activeBreakpoint, i) && H(s), !n && !o?.screen && o?.token === t && o)
        Object.assign(o, { fullPage: h, context: e.context, section: A });
      else {
        const Q = o?.previousSessionId ?? L ?? k(N(s, i).sessionId), O = {
          token: t,
          controller: new AbortController(),
          request: ++De,
          fullPage: h,
          context: e.context,
          section: A,
          previousSessionId: Q,
          screen: n,
          seen: !1
        };
        P(O), n && se(n, "accepted"), _({ startRequest: O.request, sessionId: null }), Le(O);
      }
      h || ee(s);
    }
    function xe() {
      return k(N(m(), i).sessionId);
    }
    function re(e) {
      const t = ce(e, I().activeBreakpoint, i), n = t ? document.querySelector(vt) : null;
      n !== w && (C?.dispose(), w = n, C = n ? ht(n, xe, l) : void 0), !t || n ? (y?.disconnect(), y = void 0) : y || (y = new MutationObserver(() => {
        const s = m();
        s && re(s);
      }), y.observe(document.body, { childList: !0, subtree: !0 })), C?.sync();
    }
    function ye(e) {
      const t = m();
      return ue(t) && Te(T(t).path) === e;
    }
    async function He(e) {
      if (e.sourcePanelId !== q || !M(e.payload)) return;
      const { kind: t, sessionId: n, requestId: s, draft: a } = e.payload;
      if (!(typeof n != "string" || !n || !ye(n)) && (t === "write" && typeof a == "string" && l.write(n, a), t === "read" && typeof s == "number")) {
        const h = await l.read(n);
        ye(n) && c?.send(q, Pe, { requestId: s, draft: h });
      }
    }
    function $e(e) {
      if (e.channel === ot) {
        J();
        return;
      }
      if (e.channel === at) {
        const a = e.sourcePanelId;
        if (a !== q && a !== i || !M(e.payload)) return;
        const { id: h, token: A, message: oe } = e.payload;
        if (typeof h != "string" || !h || typeof A != "string" || !A || typeof oe != "string") return;
        const Q = { id: h, target: a, firstMessage: oe.trim() }, O = m(), be = T(O), je = a === q ? ue(O) && F(be) : !R(be.path);
        if (o || !je) {
          se(Q, "failed", o ? "Another chat is starting." : "This chat screen is no longer active.");
          return;
        }
        ge({ sidebar: a === i }, A, Q);
        return;
      }
      if (e.channel === Pe) {
        He(e);
        return;
      }
      if (e.channel !== "@HOST/intent" || !M(e.payload)) return;
      if (e.payload.intent === "routeChanged" && e.sourcePanelId === q && ue(m()) && typeof e.payload.route == "string") {
        B = e.payload.route, z();
        return;
      }
      const t = e.payload, n = k(t.uuid), s = k(t.startToken);
      if (t.intent === "openSession" && n) {
        e.sourcePanelId === i ? (o && (P(null), _({ sessionId: n, startRequest: null })), Ye(() => C?.sync())) : Be(t, n);
        return;
      }
      t.intent === "startChat" && s && ge(t, s);
    }
    function Ne(e, t, n) {
      v && (F(t) ? v.from = t : v = null);
      let s = k(N(n, i).sessionId);
      o?.fullPage && (Ie(t.path) !== o.section || o.screen?.target === q && !F(t)) && (s = o.previousSessionId, $());
      const a = R(e.path), h = R(t.path);
      if (h && !a)
        H(n), s && F(t) && de(s, t);
      else if (!h && a) {
        const A = Te(e.path);
        A && (P(null), _({ sessionId: A, startRequest: null })), H(n);
      }
      ne(n), W();
    }
    function Fe(e) {
      const t = Z(e);
      t !== S && (t === "|" && (o?.seen && P(null), v = null), S = t), qe(e);
    }
    function me(e) {
      const { chat: t, artifact: n } = te(e);
      return `${U(T(e))}#${Z(e)}#${t}#${n}`;
    }
    function we() {
      const e = m();
      if (!e) return;
      Oe(e), re(e);
      const t = me(e);
      if (t === G) {
        z();
        return;
      }
      G = t;
      const n = f;
      f = T(e), U(n) !== U(f) && Ne(n, f, e), Fe(e), z();
    }
    function Ke() {
      const e = m();
      if (!e) return;
      const t = Ce(e, I().activeBreakpoint), n = E;
      t !== n && (E = t, ce(e, n, i) && !R(f.path) ? ee(e) : H(e));
    }
    return Qe(() => {
      const e = m();
      if (!r || !u || !c || !e) {
        console.error("[kickside-chat-coordinator] not started: needs a managed layout host with a layout manager, a layout bus and a layout snapshot", {
          host: !!r,
          manager: !!u,
          bus: !!c,
          snapshot: !!e
        });
        return;
      }
      f = T(e), E = Ce(e, u.activeBreakpoint), S = Z(e);
      const { chat: t, artifact: n } = te(e);
      t && n && u.closeDrawer(ie), V = t, X = n && !t, G = me(e), e.floating?.[_e] || x.set(_e, g), R(f.path) && H(e), ne(e), W(), re(e), b.push(c.subscribe($e)), j = !0, J(), b.push(u.on("change", we)), b.push(u.on("breakpoint", Ke)), b.push(ae("@history", ({ path: s }) => {
        d = s === window.location.pathname ? D() : s, we();
      })), b.push(ae("nav.changed", W), ae("welcome", W));
    }), Ve(() => {
      b.forEach((t) => t()), b.length = 0, j = !1, y?.disconnect(), C?.dispose();
      const e = o !== null;
      $(), e || J(), K && fe();
    }), (e, t) => (Xe(), Ge("span", bt));
  }
});
pt();
class Re extends ze {
  static get wippyConfig() {
    return { propsSchema: { type: "object", properties: {} } };
  }
  static get vueConfig() {
    return { rootComponent: Ct };
  }
}
async function Rt() {
  return Re;
}
tt(import.meta.url, Re);
export {
  Rt as webComponent
};
//# sourceMappingURL=chat_coordinator.js.map
