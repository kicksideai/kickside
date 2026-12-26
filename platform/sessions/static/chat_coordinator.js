import { a as We, b as ze, W as Je } from "./wc-runtime-BBSBE2tV.js";
import { defineComponent as Qe, onMounted as Ve, onBeforeUnmount as Xe, openBlock as Ge, createElementBlock as Ye, nextTick as Ze } from "vue";
import { getLayoutManager as et, on as ie, config as tt, define as nt } from "@wippy-fe/proxy";
import { f as E, p as ve, g as Se, A as ce, C as i, l as st, d as rt, h as $, j as Ae, k as ke, n as Ie, o as ue, M as q, i as M, m as le, q as N, r as Te, c as fe, s as _e } from "./hostRoute-BJSD5zt1.js";
import { C as ot, a as at, b as it, d as ct, e as ut, f as lt, c as ft, w as dt, s as pt } from "./chatStart-Dv-rmfnJ.js";
import { u as ht } from "./useSessionsApi-BIuCYu5K.js";
import { r as gt } from "./hostIcons-CevQQneV.js";
function yt(d, h, o) {
  let c = null, u = "", l = "", b = 0;
  function g() {
    !c || !u || u !== h() || l === c.value || (l = c.value, b++, o.write(u, l));
  }
  function S() {
    const f = d.querySelector("textarea.chat-input__textarea"), v = h();
    if (f === c && v === u) {
      g();
      return;
    }
    const m = u;
    c = f, u = v;
    const F = ++b;
    if (!f || !v) return;
    l = f.value, m && m !== v && w(""), o.read(v).then((A) => {
      F === b && v === h() && A !== void 0 && w(A);
    });
    function w(A) {
      !f || f.value === A || (l = f.value = A, f.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })));
    }
  }
  const C = (f) => {
    f.target === c && g();
  };
  d.addEventListener("input", C);
  const P = new MutationObserver(S);
  return P.observe(d, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["disabled"] }), S(), {
    sync: S,
    dispose() {
      b++, P.disconnect(), d.removeEventListener("input", C);
    }
  };
}
const mt = 100;
function wt(d) {
  const h = d();
  let o = !!h;
  const c = /* @__PURE__ */ new Map();
  function u() {
    return o && h !== d() && (c.clear(), o = !1), o;
  }
  return {
    async read(l) {
      return u() ? c.get(l) ?? "" : void 0;
    },
    write(l, b) {
      if (u() && (c.delete(l), b && c.set(l, b), c.size > mt)) {
        const g = c.keys().next().value;
        g && c.delete(g);
      }
    }
  };
}
function bt(d, h) {
  return h && !E(d);
}
async function Ct(d) {
  const { groups: h } = await d();
  return h.some((o) => o.agents.length > 0);
}
const vt = { "aria-hidden": "true" }, Pe = "chat-tab", Re = "kickside:chat-draft", St = '[data-wippy-panel-mount="chat"] .layout-chat-wrapper', At = /* @__PURE__ */ Qe({
  __name: "ChatCoordinator",
  setup(d) {
    const h = {
      kind: "builtin",
      id: "@HOST/panel-tab",
      chrome: !1,
      anchor: { right: 0, top: "50%" },
      position: { x: 0, y: 0 },
      size: { width: 48, height: 80 },
      props: { target: i, mode: "auto", label: "Open chat" }
    }, o = We(), c = ze(), u = o ? et(o) : null, l = wt(() => tt.auth?.token);
    let b = null, g, S;
    const C = [], P = new AbortController(), f = () => window.location.pathname + window.location.search + window.location.hash;
    let v = f(), m = ve(v), F = "", w = null, A = "default", V = "|", Ee = 0, X = !1, G = !1, Y = "", a = null, B = null;
    const L = /* @__PURE__ */ new Map(), Oe = ht();
    let K = !1, Z = null, j = !1;
    function k(e) {
      return typeof e == "string" ? e : "";
    }
    function y() {
      return st(o);
    }
    function T() {
      if (!u) throw new Error("[kickside-chat-coordinator] used before it started");
      return u;
    }
    function _(e) {
      const t = rt(e);
      return ve(t ?? v);
    }
    function U(e) {
      return `${e.path}${e.search}${e.hash}`;
    }
    function ee(e) {
      const t = $(e, i);
      return `${k(t.sessionId)}|${t.startRequest ?? ""}`;
    }
    function R(e) {
      "sessionId" in e && (B = k(e.sessionId)), o?.layout.updatePanel(i, { props: e });
    }
    function qe(e) {
      const t = $(e, i);
      a && t.startRequest === a.request && !k(t.sessionId) && (a.seen = !0), B !== null && k(t.sessionId) === B && (B = null);
    }
    function te(e) {
      if (!e) return;
      const t = T();
      Ae(ke(e, t.activeBreakpoint, i)) ? t.openDrawer(i) : t.expandPanel(i);
    }
    function x(e) {
      if (!e) return;
      const t = T();
      Ae(ke(e, t.activeBreakpoint, i)) ? t.closeDrawer(i) : t.collapsePanel(i);
    }
    function ne(e) {
      const t = T().activeBreakpoint;
      return {
        chat: Ie(e, t, i),
        artifact: Ie(e, t, ce)
      };
    }
    function Me(e) {
      const { chat: t, artifact: n } = ne(e);
      if (t && n) {
        const s = !X;
        !G && !s ? T().closeDrawer(i) : s && T().closeDrawer(ce);
      }
      X = t, G = n;
    }
    function Be(e) {
      for (const [t, n] of Object.entries(e?.floating ?? {}))
        !M(n) || !M(n.props) || n.props.target !== i || L.has(t) || (L.set(t, JSON.parse(JSON.stringify(n))), o?.layout.removeFloating(t));
    }
    function de() {
      for (const [e, t] of L) o?.layout.addFloating(e, t);
      L.clear();
    }
    function se(e) {
      bt(m.path, K) ? de() : Be(e);
    }
    function W() {
      K || Z || (Z = Ct(() => Oe.chatAgents("sidebar")).then((e) => {
        K = e, e && se(y());
      }).catch((e) => {
        console.error("[kickside-chat-coordinator] the chat agent list could not be read; the chat tab stays hidden", e);
      }).finally(() => {
        Z = null;
      }));
    }
    function pe(e, t) {
      w = { sessionId: e, from: t }, z();
    }
    function z() {
      if (!w) return;
      const { sessionId: e, from: t } = w, n = U(t);
      f() !== n || F !== n || (w = null, o?.navigate(`${fe(e)}${t.search}${t.hash}`, { replace: !0 }));
    }
    function he(e, t) {
      !e || !M(e.context) || o?.setContext(e.context, t, e.source);
    }
    function ge(e, t) {
      return E(t.path) || e.sidebar === !1;
    }
    function re(e, t, n) {
      c?.send(e.target, ct, { id: e.id, state: t, error: n });
    }
    function J() {
      c?.broadcast(ot, { ready: j, pending: j && a !== null });
    }
    function D(e, t = "failed", n = "Chat start was cancelled.") {
      const s = a !== null != (e !== null), r = a;
      r?.controller.abort(), a = e, r?.screen && re(r.screen, t, t === "failed" ? n : void 0), s && J();
    }
    function H(e) {
      const t = a;
      t && (D(null, "failed", e), R({ startRequest: null, sessionId: t.previousSessionId || null }));
    }
    function Le(e, t) {
      const n = y(), s = _(n);
      if (he(e.context, t), ge(e, s)) {
        H(), o?.navigate(fe(t));
        return;
      }
      D(null), R({ sessionId: t, startRequest: null }), te(n);
    }
    async function xe(e) {
      let t;
      try {
        t = await ut(e.token, e.controller.signal);
      } catch (r) {
        if (a !== e) return;
        if (r instanceof lt) {
          H(r.message), e.screen || o?.toast({ severity: "error", summary: r.message });
          return;
        }
        H("Could not start chat. Please try again."), e.screen || o?.toast({ severity: "error", summary: "Could not start chat" });
        return;
      }
      if (a !== e) {
        ft(t);
        return;
      }
      he(e.context, t);
      const n = e.screen?.firstMessage, s = n ? dt(t, P.signal) : null;
      if (D(null, "finished"), e.fullPage)
        R({ sessionId: e.previousSessionId || null, startRequest: null }), o?.navigate(fe(t));
      else {
        R({ sessionId: t, startRequest: null });
        const r = _(y());
        N(r) && pe(t, r);
      }
      if (n && s) {
        if (await s.wait(), P.signal.aborted) return;
        const r = await pt(t, n);
        if (P.signal.aborted) return;
        r === "rejected" ? (l.write(t, n), o?.toast({ severity: "error", summary: "Could not send the first message", detail: "The text is still in your draft." })) : r === "unconfirmed" && o?.toast({ severity: "warn", summary: "First message delivery is unconfirmed", detail: "Check the chat history before sending it again." });
      }
    }
    function ye(e, t, n) {
      const s = y(), r = _(s), p = ge(e, r), I = Te(r.path);
      if (p && s && ue(s, T().activeBreakpoint, i) && x(s), !n && !a?.screen && a?.token === t && a)
        Object.assign(a, { fullPage: p, context: e.context, section: I });
      else {
        const Q = a?.previousSessionId ?? B ?? k($(s, i).sessionId), O = {
          token: t,
          controller: new AbortController(),
          request: ++Ee,
          fullPage: p,
          context: e.context,
          section: I,
          previousSessionId: Q,
          screen: n,
          seen: !1
        };
        D(O), n && re(n, "accepted"), R({ startRequest: O.request, sessionId: null }), xe(O);
      }
      p || te(s);
    }
    function He() {
      return k($(y(), i).sessionId);
    }
    function oe(e) {
      const t = ue(e, T().activeBreakpoint, i), n = t ? document.querySelector(St) : null;
      n !== b && (S?.dispose(), b = n, S = n ? yt(n, He, l) : void 0), !t || n ? (g?.disconnect(), g = void 0) : g || (g = new MutationObserver(() => {
        const s = y();
        s && oe(s);
      }), g.observe(document.body, { childList: !0, subtree: !0 })), S?.sync();
    }
    function me(e) {
      const t = y();
      return le(t) && _e(_(t).path) === e;
    }
    async function $e(e) {
      if (e.sourcePanelId !== q || !M(e.payload)) return;
      const { kind: t, sessionId: n, requestId: s, draft: r } = e.payload;
      if (!(typeof n != "string" || !n || !me(n)) && (t === "write" && typeof r == "string" && l.write(n, r), t === "read" && typeof s == "number")) {
        const p = await l.read(n);
        me(n) && c?.send(q, Re, { requestId: s, draft: p });
      }
    }
    function Ne(e) {
      if (e.channel === at) {
        J();
        return;
      }
      if (e.channel === it) {
        const r = e.sourcePanelId;
        if (r !== q && r !== i || !M(e.payload)) return;
        const { id: p, token: I, message: ae } = e.payload;
        if (typeof p != "string" || !p || typeof I != "string" || !I || typeof ae != "string") return;
        const Q = { id: p, target: r, firstMessage: ae.trim() }, O = y(), Ce = _(O), Ue = r === q ? le(O) && N(Ce) : !E(Ce.path);
        if (a || !Ue) {
          re(Q, "failed", a ? "Another chat is starting." : "This chat screen is no longer active.");
          return;
        }
        ye({ sidebar: r === i }, I, Q);
        return;
      }
      if (e.channel === Re) {
        $e(e);
        return;
      }
      if (e.channel !== "@HOST/intent" || !M(e.payload)) return;
      if (e.payload.intent === "routeChanged" && e.sourcePanelId === q && le(y()) && typeof e.payload.route == "string") {
        F = e.payload.route, z();
        return;
      }
      const t = e.payload, n = k(t.uuid), s = k(t.startToken);
      if (t.intent === "openSession" && n) {
        e.sourcePanelId === i ? (a && (D(null), R({ sessionId: n, startRequest: null })), Ze(() => S?.sync())) : Le(t, n);
        return;
      }
      t.intent === "startChat" && s && ye(t, s);
    }
    function Fe(e, t, n) {
      w && (N(t) ? w.from = t : w = null);
      let s = k($(n, i).sessionId);
      a?.fullPage && (Te(t.path) !== a.section || a.screen?.target === q && !N(t)) && (s = a.previousSessionId, H());
      const r = E(e.path), p = E(t.path);
      if (p && !r)
        x(n), s && N(t) && pe(s, t);
      else if (!p && r) {
        const I = _e(e.path);
        I && (D(null), R({ sessionId: I, startRequest: null })), x(n);
      }
      se(n), W();
    }
    function Ke(e) {
      const t = ee(e);
      t !== V && (t === "|" && (a?.seen && D(null), w = null), V = t), Me(e);
    }
    function we(e) {
      const { chat: t, artifact: n } = ne(e);
      return `${U(_(e))}#${ee(e)}#${t}#${n}`;
    }
    function be() {
      const e = y();
      if (!e) return;
      qe(e), oe(e);
      const t = we(e);
      if (t === Y) {
        z();
        return;
      }
      Y = t;
      const n = m;
      m = _(e), U(n) !== U(m) && Fe(n, m, e), Ke(e), z();
    }
    function je() {
      const e = y();
      if (!e) return;
      const t = Se(e, T().activeBreakpoint), n = A;
      t !== n && (A = t, ue(e, n, i) && !E(m.path) ? te(e) : x(e));
    }
    return Ve(() => {
      const e = y();
      if (!o || !u || !c || !e) {
        console.error("[kickside-chat-coordinator] not started: needs a managed layout host with a layout manager, a layout bus and a layout snapshot", {
          host: !!o,
          manager: !!u,
          bus: !!c,
          snapshot: !!e
        });
        return;
      }
      m = _(e), A = Se(e, u.activeBreakpoint), V = ee(e);
      const { chat: t, artifact: n } = ne(e);
      t && n && u.closeDrawer(ce), X = t, G = n && !t, Y = we(e), e.floating?.[Pe] || L.set(Pe, h), E(m.path) && x(e), se(e), W(), oe(e), C.push(c.subscribe(Ne)), j = !0, J(), C.push(u.on("change", be)), C.push(u.on("breakpoint", je)), C.push(ie("@history", ({ path: s }) => {
        v = s === window.location.pathname ? f() : s, be();
      })), C.push(ie("nav.changed", W), ie("welcome", W));
    }), Xe(() => {
      P.abort(), C.forEach((t) => t()), C.length = 0, j = !1, g?.disconnect(), S?.dispose();
      const e = a !== null;
      H(), e || J(), K && de();
    }), (e, t) => (Ge(), Ye("span", vt));
  }
});
gt();
class De extends Je {
  static get wippyConfig() {
    return { propsSchema: { type: "object", properties: {} } };
  }
  static get vueConfig() {
    return { rootComponent: At };
  }
}
async function Et() {
  return De;
}
nt(import.meta.url, De);
export {
  Et as webComponent
};
//# sourceMappingURL=chat_coordinator.js.map
