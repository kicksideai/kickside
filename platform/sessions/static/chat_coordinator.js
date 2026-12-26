import { a as Qe, b as Ve, W as Xe } from "./wc-runtime-BBSBE2tV.js";
import { defineComponent as Ge, onMounted as Ye, onBeforeUnmount as Ze, openBlock as et, createElementBlock as tt, nextTick as nt } from "vue";
import { getLayoutManager as st, on as ue, config as rt, define as ot } from "@wippy-fe/proxy";
import { f as O, p as Ae, g as ke, A as le, C as i, l as at, d as it, h as j, j as Te, k as Pe, n as _e, o as fe, M as B, i as L, m as de, q as H, r as Re, c as pe, s as he } from "./hostRoute-BJSD5zt1.js";
import { C as ct, a as ut, b as lt, d as ft, e as dt, f as pt, c as ht, s as gt, w as yt } from "./chatStart-Dv-rmfnJ.js";
import { u as mt } from "./useSessionsApi-BIuCYu5K.js";
import { r as wt } from "./hostIcons-CevQQneV.js";
function bt(g, y, o) {
  let c = null, l = "", p = "", C = 0;
  function m() {
    !c || !l || l !== y() || p === c.value || (p = c.value, C++, o.write(l, p));
  }
  function T() {
    const h = g.querySelector("textarea.chat-input__textarea"), I = y();
    if (h === c && I === l) {
      m();
      return;
    }
    const b = l;
    c = h, l = I;
    const K = ++C;
    if (!h || !I) return;
    p = h.value, b && b !== I && v(""), o.read(I).then((P) => {
      K === C && I === y() && P !== void 0 && v(P);
    });
    function v(P) {
      !h || h.value === P || (p = h.value = P, h.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })));
    }
  }
  const S = (h) => {
    h.target === c && m();
  };
  g.addEventListener("input", S);
  const q = new MutationObserver(T);
  return q.observe(g, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["disabled"] }), T(), {
    sync: T,
    dispose() {
      C++, q.disconnect(), g.removeEventListener("input", S);
    }
  };
}
const vt = 100;
function Ct(g) {
  const y = g();
  let o = !!y;
  const c = /* @__PURE__ */ new Map();
  function l() {
    return o && y !== g() && (c.clear(), o = !1), o;
  }
  return {
    async read(p) {
      return l() ? c.get(p) ?? "" : void 0;
    },
    write(p, C) {
      if (l() && (c.delete(p), C && c.set(p, C), c.size > vt)) {
        const m = c.keys().next().value;
        m && c.delete(m);
      }
    }
  };
}
function St(g, y) {
  return y && !O(g);
}
async function It(g) {
  const { groups: y } = await g();
  return y.some((o) => o.agents.length > 0);
}
const At = { "aria-hidden": "true" }, De = "chat-tab", Ee = "kickside:chat-draft", kt = '[data-wippy-panel-mount="chat"] .layout-chat-wrapper', Tt = /* @__PURE__ */ Ge({
  __name: "ChatCoordinator",
  setup(g) {
    const y = {
      kind: "builtin",
      id: "@HOST/panel-tab",
      chrome: !1,
      anchor: { right: 0, top: "50%" },
      position: { x: 0, y: 0 },
      size: { width: 48, height: 80 },
      props: { target: i, mode: "auto", label: "Open chat" }
    }, o = Qe(), c = Ve(), l = o ? st(o) : null, p = Ct(() => rt.auth?.token);
    let C = null, m, T;
    const S = [], q = new AbortController(), h = () => window.location.pathname + window.location.search + window.location.hash;
    let I = h(), b = Ae(I), K = "", v = null, P = "default", G = "|", qe = 0, Y = !1, Z = !1, ee = "", a = null, u = null, x = null;
    const $ = /* @__PURE__ */ new Map(), Me = mt();
    let U = !1, te = null, W = !1;
    function A(e) {
      return typeof e == "string" ? e : "";
    }
    function w() {
      return at(o);
    }
    function _() {
      if (!l) throw new Error("[kickside-chat-coordinator] used before it started");
      return l;
    }
    function R(e) {
      const t = it(e);
      return Ae(t ?? I);
    }
    function z(e) {
      return `${e.path}${e.search}${e.hash}`;
    }
    function ne(e) {
      const t = j(e, i);
      return `${A(t.sessionId)}|${t.startRequest ?? ""}`;
    }
    function D(e) {
      "sessionId" in e && (x = A(e.sessionId)), o?.layout.updatePanel(i, { props: e });
    }
    function Be(e) {
      const t = j(e, i);
      a && t.startRequest === a.request && !A(t.sessionId) && (a.seen = !0), u && !u.fullPage && A(t.sessionId) === u.sessionId && (u.seen = !0), x !== null && A(t.sessionId) === x && (x = null);
    }
    function se(e) {
      if (!e) return;
      const t = _();
      Te(Pe(e, t.activeBreakpoint, i)) ? t.openDrawer(i) : t.expandPanel(i);
    }
    function N(e) {
      if (!e) return;
      const t = _();
      Te(Pe(e, t.activeBreakpoint, i)) ? t.closeDrawer(i) : t.collapsePanel(i);
    }
    function re(e) {
      const t = _().activeBreakpoint;
      return {
        chat: _e(e, t, i),
        artifact: _e(e, t, le)
      };
    }
    function Le(e) {
      const { chat: t, artifact: n } = re(e);
      if (t && n) {
        const s = !Y;
        !Z && !s ? _().closeDrawer(i) : s && _().closeDrawer(le);
      }
      Y = t, Z = n;
    }
    function He(e) {
      for (const [t, n] of Object.entries(e?.floating ?? {}))
        !L(n) || !L(n.props) || n.props.target !== i || $.has(t) || ($.set(t, JSON.parse(JSON.stringify(n))), o?.layout.removeFloating(t));
    }
    function ge() {
      for (const [e, t] of $) o?.layout.addFloating(e, t);
      $.clear();
    }
    function oe(e) {
      St(b.path, U) ? ge() : He(e);
    }
    function J() {
      U || te || (te = It(() => Me.chatAgents("sidebar")).then((e) => {
        U = e, e && oe(w());
      }).catch((e) => {
        console.error("[kickside-chat-coordinator] the chat agent list could not be read; the chat tab stays hidden", e);
      }).finally(() => {
        te = null;
      }));
    }
    function ye(e, t) {
      v = { sessionId: e, from: t }, Q();
    }
    function Q() {
      if (!v) return;
      const { sessionId: e, from: t } = v, n = z(t);
      h() !== n || K !== n || (v = null, o?.navigate(`${pe(e)}${t.search}${t.hash}`, { replace: !0 }));
    }
    function me(e, t) {
      !e || !L(e.context) || o?.setContext(e.context, t, e.source);
    }
    function we(e, t) {
      return O(t.path) || e.sidebar === !1;
    }
    function ae(e, t, n) {
      c?.send(e.target, ft, { id: e.id, state: t, error: n });
    }
    function V() {
      c?.broadcast(ct, { ready: W, pending: W && a !== null });
    }
    function E(e, t = "failed", n = "Chat start was cancelled.") {
      const s = a !== null != (e !== null), r = a;
      r?.controller.abort(), a = e, r?.screen && ae(r.screen, t, t === "failed" ? n : void 0), s && V();
    }
    function k() {
      const e = u;
      e && (u = null, e.controller.abort(), e.surface.cancel());
    }
    function xe(e, t) {
      k();
      const n = new AbortController(), s = yt(e, n.signal), r = {
        sessionId: e,
        fullPage: t,
        controller: n,
        surface: s,
        seen: !1
      };
      return u = r, r;
    }
    function F(e) {
      k();
      const t = a;
      t && (E(null, "failed", e), D({ startRequest: null, sessionId: t.previousSessionId || null }));
    }
    function $e(e, t) {
      k();
      const n = w(), s = R(n);
      if (me(e.context, t), we(e, s)) {
        F(), o?.navigate(pe(t));
        return;
      }
      E(null), D({ sessionId: t, startRequest: null }), se(n);
    }
    async function Ne(e) {
      let t;
      try {
        t = await dt(e.token, e.controller.signal);
      } catch (r) {
        if (a !== e) return;
        if (r instanceof pt) {
          F(r.message), e.screen || o?.toast({ severity: "error", summary: r.message });
          return;
        }
        F("Could not start chat. Please try again."), e.screen || o?.toast({ severity: "error", summary: "Could not start chat" });
        return;
      }
      if (a !== e) {
        ht(t);
        return;
      }
      me(e.context, t);
      const n = e.screen?.firstMessage, s = n ? xe(t, e.fullPage) : null;
      try {
        if (E(null, "finished"), e.fullPage)
          D({ sessionId: e.previousSessionId || null, startRequest: null }), o?.navigate(pe(t));
        else {
          D({ sessionId: t, startRequest: null });
          const d = R(w());
          H(d) && ye(t, d);
        }
        if (!n || !s) return;
        const r = () => q.signal.aborted || s.controller.signal.aborted || u !== s;
        if (await s.surface.wait(), r()) return;
        const f = await gt(t, n);
        if (q.signal.aborted || (f === "rejected" && p.write(t, n), r())) return;
        f === "rejected" ? o?.toast({ severity: "error", summary: "Could not send the first message", detail: "The text is still in your draft." }) : f === "unconfirmed" && o?.toast({ severity: "warn", summary: "First message delivery is unconfirmed", detail: "Check the chat history before sending it again." });
      } finally {
        s && (s.surface.cancel(), u === s && (u = null));
      }
    }
    function be(e, t, n) {
      k();
      const s = w(), r = R(s), f = we(e, r), d = Re(r.path);
      if (f && s && fe(s, _().activeBreakpoint, i) && N(s), !n && !a?.screen && a?.token === t && a)
        Object.assign(a, { fullPage: f, context: e.context, section: d });
      else {
        const X = a?.previousSessionId ?? x ?? A(j(s, i).sessionId), M = {
          token: t,
          controller: new AbortController(),
          request: ++qe,
          fullPage: f,
          context: e.context,
          section: d,
          previousSessionId: X,
          screen: n,
          seen: !1
        };
        E(M), n && ae(n, "accepted"), D({ startRequest: M.request, sessionId: null }), Ne(M);
      }
      f || se(s);
    }
    function Fe() {
      return A(j(w(), i).sessionId);
    }
    function ie(e) {
      const t = fe(e, _().activeBreakpoint, i), n = t ? document.querySelector(kt) : null;
      n !== C && (T?.dispose(), C = n, T = n ? bt(n, Fe, p) : void 0), !t || n ? (m?.disconnect(), m = void 0) : m || (m = new MutationObserver(() => {
        const s = w();
        s && ie(s);
      }), m.observe(document.body, { childList: !0, subtree: !0 })), T?.sync();
    }
    function ve(e) {
      const t = w();
      return de(t) && he(R(t).path) === e;
    }
    async function je(e) {
      if (e.sourcePanelId !== B || !L(e.payload)) return;
      const { kind: t, sessionId: n, requestId: s, draft: r } = e.payload;
      if (!(typeof n != "string" || !n || !ve(n)) && (t === "write" && typeof r == "string" && p.write(n, r), t === "read" && typeof s == "number")) {
        const f = await p.read(n);
        ve(n) && c?.send(B, Ee, { requestId: s, draft: f });
      }
    }
    function Ke(e) {
      if (e.channel === ut) {
        V();
        return;
      }
      if (e.channel === lt) {
        const r = e.sourcePanelId;
        if (r !== B && r !== i || !L(e.payload)) return;
        const { id: f, token: d, message: ce } = e.payload;
        if (typeof f != "string" || !f || typeof d != "string" || !d || typeof ce != "string") return;
        const X = { id: f, target: r, firstMessage: ce.trim() }, M = w(), Ie = R(M), Je = r === B ? de(M) && H(Ie) : !O(Ie.path);
        if (a || !Je) {
          ae(X, "failed", a ? "Another chat is starting." : "This chat screen is no longer active.");
          return;
        }
        be({ sidebar: r === i }, d, X);
        return;
      }
      if (e.channel === Ee) {
        je(e);
        return;
      }
      if (e.channel !== "@HOST/intent" || !L(e.payload)) return;
      if (e.payload.intent === "routeChanged" && e.sourcePanelId === B && de(w()) && typeof e.payload.route == "string") {
        K = e.payload.route, Q();
        return;
      }
      const t = e.payload, n = A(t.uuid), s = A(t.startToken);
      if (t.intent === "openSession" && n) {
        e.sourcePanelId === i ? (u && u.sessionId !== n && k(), a && (E(null), D({ sessionId: n, startRequest: null })), nt(() => T?.sync())) : $e(t, n);
        return;
      }
      t.intent === "startChat" && s && be(t, s);
    }
    function Ue(e, t, n) {
      v && (H(t) ? v.from = t : v = null);
      let s = A(j(n, i).sessionId);
      a?.fullPage && (Re(t.path) !== a.section || a.screen?.target === B && !H(t)) && (s = a.previousSessionId, F());
      const r = O(e.path), f = O(t.path);
      if (u) {
        const d = he(t.path);
        u.fullPage ? d !== u.sessionId && k() : f && d !== u.sessionId && !(H(t) && s === u.sessionId) && k();
      }
      if (f && !r)
        N(n), s && H(t) && ye(s, t);
      else if (!f && r) {
        const d = he(e.path);
        d && (u && u.sessionId !== d && k(), E(null), D({ sessionId: d, startRequest: null })), N(n);
      }
      oe(n), J();
    }
    function We(e) {
      const t = ne(e);
      t !== G && (t === "|" && (a?.seen && E(null), u?.seen && k(), v = null), G = t), Le(e);
    }
    function Ce(e) {
      const { chat: t, artifact: n } = re(e);
      return `${z(R(e))}#${ne(e)}#${t}#${n}`;
    }
    function Se() {
      const e = w();
      if (!e) return;
      Be(e), ie(e);
      const t = Ce(e);
      if (t === ee) {
        Q();
        return;
      }
      ee = t;
      const n = b;
      b = R(e), z(n) !== z(b) && Ue(n, b, e), We(e), Q();
    }
    function ze() {
      const e = w();
      if (!e) return;
      const t = ke(e, _().activeBreakpoint), n = P;
      t !== n && (P = t, fe(e, n, i) && !O(b.path) ? se(e) : N(e));
    }
    return Ye(() => {
      const e = w();
      if (!o || !l || !c || !e) {
        console.error("[kickside-chat-coordinator] not started: needs a managed layout host with a layout manager, a layout bus and a layout snapshot", {
          host: !!o,
          manager: !!l,
          bus: !!c,
          snapshot: !!e
        });
        return;
      }
      b = R(e), P = ke(e, l.activeBreakpoint), G = ne(e);
      const { chat: t, artifact: n } = re(e);
      t && n && l.closeDrawer(le), Y = t, Z = n && !t, ee = Ce(e), e.floating?.[De] || $.set(De, y), O(b.path) && N(e), oe(e), J(), ie(e), S.push(c.subscribe(Ke)), W = !0, V(), S.push(l.on("change", Se)), S.push(l.on("breakpoint", ze)), S.push(ue("@history", ({ path: s }) => {
        I = s === window.location.pathname ? h() : s, Se();
      })), S.push(ue("nav.changed", J), ue("welcome", J));
    }), Ze(() => {
      q.abort(), k(), S.forEach((t) => t()), S.length = 0, W = !1, m?.disconnect(), T?.dispose();
      const e = a !== null;
      F(), e || V(), U && ge();
    }), (e, t) => (et(), tt("span", At));
  }
});
wt();
class Oe extends Xe {
  static get wippyConfig() {
    return { propsSchema: { type: "object", properties: {} } };
  }
  static get vueConfig() {
    return { rootComponent: Tt };
  }
}
async function Mt() {
  return Oe;
}
ot(import.meta.url, Oe);
export {
  Mt as webComponent
};
//# sourceMappingURL=chat_coordinator.js.map
