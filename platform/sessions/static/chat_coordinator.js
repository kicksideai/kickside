import { u as xe, a as He, W as $e } from "./wc-runtime-D-UdhneU.js";
import { defineComponent as Ne, onMounted as Fe, onBeforeUnmount as Ke, openBlock as je, createElementBlock as Ue, nextTick as We } from "vue";
import { getLayoutManager as ze, on as Je, config as Qe, define as Ve } from "@wippy-fe/proxy";
import { p as ye, f as ge, A as ne, C as i, g as O, l as Xe, d as Ge, h as N, j as me, k as we, n as be, i as q, o as se, M, m as re, q as F, r as ve, c as oe, s as Se } from "./hostRoute-zAgJIcxb.js";
import { C as Ye, a as Ze, b as et, d as tt, e as nt, f as st, c as rt, s as ot } from "./chatStart-CkrD1wpS.js";
function at(w, k, o) {
  let c = null, u = "", l = "", g = 0;
  function h() {
    !c || !u || u !== k() || l === c.value || (l = c.value, g++, o.write(u, l));
  }
  function b() {
    const f = w.querySelector("textarea.chat-input__textarea"), d = k();
    if (f === c && d === u) {
      h();
      return;
    }
    const B = u;
    c = f, u = d;
    const m = ++g;
    if (!f || !d) return;
    l = f.value, B && B !== d && D(""), o.read(d).then((S) => {
      m === g && d === k() && S !== void 0 && D(S);
    });
    function D(S) {
      !f || f.value === S || (l = f.value = S, f.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })));
    }
  }
  const v = (f) => {
    f.target === c && h();
  };
  w.addEventListener("input", v);
  const P = new MutationObserver(b);
  return P.observe(w, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["disabled"] }), b(), {
    sync: b,
    dispose() {
      g++, P.disconnect(), w.removeEventListener("input", v);
    }
  };
}
const it = 100;
function ct(w) {
  const k = w();
  let o = !!k;
  const c = /* @__PURE__ */ new Map();
  function u() {
    return o && k !== w() && (c.clear(), o = !1), o;
  }
  return {
    async read(l) {
      return u() ? c.get(l) ?? "" : void 0;
    },
    write(l, g) {
      if (u() && (c.delete(l), g && c.set(l, g), c.size > it)) {
        const h = c.keys().next().value;
        h && c.delete(h);
      }
    }
  };
}
const ut = { "aria-hidden": "true" }, Ce = "chat-tab", Ie = "kickside:chat-draft", lt = '[data-wippy-panel-mount="chat"] .layout-chat-wrapper', ft = /* @__PURE__ */ Ne({
  __name: "ChatCoordinator",
  setup(w) {
    const k = {
      kind: "builtin",
      id: "@HOST/panel-tab",
      chrome: !1,
      anchor: { right: 0, top: "50%" },
      position: { x: 0, y: 0 },
      size: { width: 48, height: 80 },
      props: { target: i, mode: "auto", label: "Open chat" }
    }, o = xe(), c = He(), u = o ? ze(o) : null, l = ct(() => Qe.auth?.token);
    let g = null, h, b;
    const v = [], P = () => window.location.pathname + window.location.search + window.location.hash;
    let f = P(), d = ye(f), B = "", m = null, D = "default", S = "|", Te = 0, z = !1, J = !1, Q = "", r = null, L = null;
    const x = /* @__PURE__ */ new Map();
    function C(e) {
      return typeof e == "string" ? e : "";
    }
    function y() {
      return Xe(o);
    }
    function T() {
      if (!u) throw new Error("[kickside-chat-coordinator] used before it started");
      return u;
    }
    function A(e) {
      const t = Ge(e);
      return ye(t ?? f);
    }
    function K(e) {
      return `${e.path}${e.search}${e.hash}`;
    }
    function V(e) {
      const t = N(e, i);
      return `${C(t.sessionId)}|${t.startRequest ?? ""}`;
    }
    function _(e) {
      "sessionId" in e && (L = C(e.sessionId)), o?.layout.updatePanel(i, { props: e });
    }
    function Ae(e) {
      const t = N(e, i);
      r && t.startRequest === r.request && !C(t.sessionId) && (r.seen = !0), L !== null && C(t.sessionId) === L && (L = null);
    }
    function X(e) {
      if (!e) return;
      const t = T();
      me(we(e, t.activeBreakpoint, i)) ? t.openDrawer(i) : t.expandPanel(i);
    }
    function H(e) {
      if (!e) return;
      const t = T();
      me(we(e, t.activeBreakpoint, i)) ? t.closeDrawer(i) : t.collapsePanel(i);
    }
    function G(e) {
      const t = T().activeBreakpoint;
      return {
        chat: be(e, t, i),
        artifact: be(e, t, ne)
      };
    }
    function _e(e) {
      const { chat: t, artifact: n } = G(e);
      if (t && n) {
        const s = !z;
        !J && !s ? T().closeDrawer(i) : s && T().closeDrawer(ne);
      }
      z = t, J = n;
    }
    function ae(e) {
      for (const [t, n] of Object.entries(e?.floating ?? {}))
        !q(n) || !q(n.props) || n.props.target !== i || x.has(t) || (x.set(t, JSON.parse(JSON.stringify(n))), o?.layout.removeFloating(t));
    }
    function Y() {
      for (const [e, t] of x) o?.layout.addFloating(e, t);
      x.clear();
    }
    function ie(e, t) {
      m = { sessionId: e, from: t }, j();
    }
    function j() {
      if (!m) return;
      const { sessionId: e, from: t } = m, n = K(t);
      P() !== n || B !== n || (m = null, o?.navigate(`${oe(e)}${t.search}${t.hash}`, { replace: !0 }));
    }
    function ce(e, t) {
      !e || !q(e.context) || o?.setContext(e.context, t, e.source);
    }
    function ue(e, t) {
      return O(t.path) || e.sidebar === !1;
    }
    function Z(e, t, n) {
      c?.send(e.target, tt, { id: e.id, state: t, error: n });
    }
    function U(e = !0) {
      c?.broadcast(Ye, { ready: e, pending: e && r !== null });
    }
    function R(e, t = "failed", n = "Chat start was cancelled.") {
      const s = r !== null != (e !== null), a = r;
      a?.controller.abort(), r = e, a?.screen && Z(a.screen, t, t === "failed" ? n : void 0), s && U();
    }
    function $(e) {
      const t = r;
      t && (R(null, "failed", e), _({ startRequest: null, sessionId: t.previousSessionId || null }));
    }
    function Re(e, t) {
      const n = y(), s = A(n);
      if (ce(e.context, t), ue(e, s)) {
        $(), o?.navigate(oe(t));
        return;
      }
      R(null), _({ sessionId: t, startRequest: null }), X(n);
    }
    async function Pe(e) {
      let t;
      try {
        t = await nt(e.token, e.controller.signal);
      } catch (s) {
        if (r !== e) return;
        if (s instanceof st) {
          $(s.message), e.screen || o?.toast({ severity: "error", summary: s.message });
          return;
        }
        $("Could not start chat. Please try again."), e.screen || o?.toast({ severity: "error", summary: "Could not start chat" });
        return;
      }
      if (r !== e) {
        rt(t);
        return;
      }
      if (ce(e.context, t), e.screen?.firstMessage) {
        const s = e.screen.firstMessage, a = await ot(t, s);
        if (r !== e) return;
        a === "rejected" ? (l.write(t, s), o?.toast({ severity: "error", summary: "Could not send the first message", detail: "The text is still in your draft." })) : a === "unconfirmed" && o?.toast({ severity: "warn", summary: "First message delivery is unconfirmed", detail: "Check the chat history before sending it again." });
      }
      if (R(null, "finished"), e.fullPage) {
        _({ sessionId: e.previousSessionId || null, startRequest: null }), o?.navigate(oe(t));
        return;
      }
      _({ sessionId: t, startRequest: null });
      const n = A(y());
      F(n) && ie(t, n);
    }
    function le(e, t, n) {
      const s = y(), a = A(s), p = ue(e, a), I = ve(a.path);
      if (p && s && se(s, T().activeBreakpoint, i) && H(s), !n && !r?.screen && r?.token === t && r)
        Object.assign(r, { fullPage: p, context: e.context, section: I });
      else {
        const W = r?.previousSessionId ?? L ?? C(N(s, i).sessionId), E = {
          token: t,
          controller: new AbortController(),
          request: ++Te,
          fullPage: p,
          context: e.context,
          section: I,
          previousSessionId: W,
          screen: n,
          seen: !1
        };
        R(E), n && Z(n, "accepted"), _({ startRequest: E.request, sessionId: null }), Pe(E);
      }
      p || X(s);
    }
    function De() {
      return C(N(y(), i).sessionId);
    }
    function ee(e) {
      const t = se(e, T().activeBreakpoint, i), n = t ? document.querySelector(lt) : null;
      n !== g && (b?.dispose(), g = n, b = n ? at(n, De, l) : void 0), !t || n ? (h?.disconnect(), h = void 0) : h || (h = new MutationObserver(() => {
        const s = y();
        s && ee(s);
      }), h.observe(document.body, { childList: !0, subtree: !0 })), b?.sync();
    }
    function fe(e) {
      const t = y();
      return re(t) && Se(A(t).path) === e;
    }
    async function Ee(e) {
      if (e.sourcePanelId !== M || !q(e.payload)) return;
      const { kind: t, sessionId: n, requestId: s, draft: a } = e.payload;
      if (!(typeof n != "string" || !n || !fe(n)) && (t === "write" && typeof a == "string" && l.write(n, a), t === "read" && typeof s == "number")) {
        const p = await l.read(n);
        fe(n) && c?.send(M, Ie, { requestId: s, draft: p });
      }
    }
    function Oe(e) {
      if (e.channel === Ze) {
        U();
        return;
      }
      if (e.channel === et) {
        const a = e.sourcePanelId;
        if (a !== M && a !== i || !q(e.payload)) return;
        const { id: p, token: I, message: te } = e.payload;
        if (typeof p != "string" || !p || typeof I != "string" || !I || typeof te != "string") return;
        const W = { id: p, target: a, firstMessage: te.trim() }, E = y(), he = A(E), Le = a === M ? re(E) && F(he) : !O(he.path);
        if (r || !Le) {
          Z(W, "failed", r ? "Another chat is starting." : "This chat screen is no longer active.");
          return;
        }
        le({ sidebar: a === i }, I, W);
        return;
      }
      if (e.channel === Ie) {
        Ee(e);
        return;
      }
      if (e.channel !== "@HOST/intent" || !q(e.payload)) return;
      if (e.payload.intent === "routeChanged" && e.sourcePanelId === M && re(y()) && typeof e.payload.route == "string") {
        B = e.payload.route, j();
        return;
      }
      const t = e.payload, n = C(t.uuid), s = C(t.startToken);
      if (t.intent === "openSession" && n) {
        e.sourcePanelId === i ? (r && (R(null), _({ sessionId: n, startRequest: null })), We(() => b?.sync())) : Re(t, n);
        return;
      }
      t.intent === "startChat" && s && le(t, s);
    }
    function qe(e, t, n) {
      m && (F(t) ? m.from = t : m = null);
      let s = C(N(n, i).sessionId);
      r?.fullPage && (ve(t.path) !== r.section || r.screen?.target === M && !F(t)) && (s = r.previousSessionId, $());
      const a = O(e.path), p = O(t.path);
      if (p && !a)
        H(n), ae(n), s && F(t) && ie(s, t);
      else if (!p && a) {
        const I = Se(e.path);
        I && (R(null), _({ sessionId: I, startRequest: null })), H(n), Y();
      }
    }
    function Me(e) {
      const t = V(e);
      t !== S && (t === "|" && (r?.seen && R(null), m = null), S = t), _e(e);
    }
    function de(e) {
      const { chat: t, artifact: n } = G(e);
      return `${K(A(e))}#${V(e)}#${t}#${n}`;
    }
    function pe() {
      const e = y();
      if (!e) return;
      Ae(e), ee(e);
      const t = de(e);
      if (t === Q) {
        j();
        return;
      }
      Q = t;
      const n = d;
      d = A(e), K(n) !== K(d) && qe(n, d, e), Me(e), j();
    }
    function Be() {
      const e = y();
      if (!e) return;
      const t = ge(e, T().activeBreakpoint), n = D;
      t !== n && (D = t, se(e, n, i) && !O(d.path) ? X(e) : H(e));
    }
    return Fe(() => {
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
      d = A(e), D = ge(e, u.activeBreakpoint), S = V(e);
      const { chat: t, artifact: n } = G(e);
      t && n && u.closeDrawer(ne), z = t, J = n && !t, Q = de(e), e.floating?.[Ce] || x.set(Ce, k), O(d.path) ? (H(e), ae(e)) : Y(), ee(e), v.push(c.subscribe(Oe)), U(), v.push(u.on("change", pe)), v.push(u.on("breakpoint", Be)), v.push(Je("@history", ({ path: s }) => {
        f = s === window.location.pathname ? P() : s, pe();
      }));
    }), Ke(() => {
      v.forEach((e) => e()), v.length = 0, U(!1), h?.disconnect(), b?.dispose(), $(), Y();
    }), (e, t) => (je(), Ue("span", ut));
  }
});
class ke extends $e {
  static get wippyConfig() {
    return { propsSchema: { type: "object", properties: {} } };
  }
  static get vueConfig() {
    return { rootComponent: ft };
  }
}
async function mt() {
  return ke;
}
Ve(import.meta.url, ke);
export {
  mt as webComponent
};
//# sourceMappingURL=chat_coordinator.js.map
