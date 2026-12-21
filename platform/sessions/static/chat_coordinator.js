import { u as je, a as Ue, W as We } from "./wc-runtime-D-UdhneU.js";
import { defineComponent as ze, onMounted as Je, onBeforeUnmount as Qe, openBlock as Ve, createElementBlock as Xe, nextTick as Ge } from "vue";
import { getLayoutManager as Ye, on as oe, config as Ze, define as et } from "@wippy-fe/proxy";
import { f as P, p as be, g as ve, A as ae, C as i, l as tt, d as nt, h as N, j as Ce, k as Se, n as ke, o as ie, M as q, i as M, m as ce, q as F, r as Ae, c as ue, s as Te } from "./hostRoute-BJSD5zt1.js";
import { C as st, a as rt, b as ot, d as at, e as it, f as ct, c as ut, s as lt } from "./chatStart-CkrD1wpS.js";
import { u as ft } from "./useSessionsApi-BIuCYu5K.js";
function dt(p, g, r) {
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
const pt = 100;
function ht(p) {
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
      if (u() && (c.delete(l), w && c.set(l, w), c.size > pt)) {
        const y = c.keys().next().value;
        y && c.delete(y);
      }
    }
  };
}
function gt(p, g) {
  return g && !P(p);
}
async function yt(p) {
  const { groups: g } = await p();
  return g.some((r) => r.agents.length > 0);
}
const mt = { "aria-hidden": "true" }, Ie = "chat-tab", _e = "kickside:chat-draft", wt = '[data-wippy-panel-mount="chat"] .layout-chat-wrapper', bt = /* @__PURE__ */ ze({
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
    }, r = je(), c = Ue(), u = r ? Ye(r) : null, l = ht(() => Ze.auth?.token);
    let w = null, y, C;
    const b = [], D = () => window.location.pathname + window.location.search + window.location.hash;
    let d = D(), f = be(d), B = "", v = null, E = "default", S = "|", Pe = 0, J = !1, Q = !1, V = "", o = null, L = null;
    const x = /* @__PURE__ */ new Map(), De = ft();
    let X = !1, G = null;
    function k(e) {
      return typeof e == "string" ? e : "";
    }
    function m() {
      return tt(r);
    }
    function T() {
      if (!u) throw new Error("[kickside-chat-coordinator] used before it started");
      return u;
    }
    function I(e) {
      const t = nt(e);
      return be(t ?? d);
    }
    function K(e) {
      return `${e.path}${e.search}${e.hash}`;
    }
    function Y(e) {
      const t = N(e, i);
      return `${k(t.sessionId)}|${t.startRequest ?? ""}`;
    }
    function _(e) {
      "sessionId" in e && (L = k(e.sessionId)), r?.layout.updatePanel(i, { props: e });
    }
    function Ee(e) {
      const t = N(e, i);
      o && t.startRequest === o.request && !k(t.sessionId) && (o.seen = !0), L !== null && k(t.sessionId) === L && (L = null);
    }
    function Z(e) {
      if (!e) return;
      const t = T();
      Ce(Se(e, t.activeBreakpoint, i)) ? t.openDrawer(i) : t.expandPanel(i);
    }
    function H(e) {
      if (!e) return;
      const t = T();
      Ce(Se(e, t.activeBreakpoint, i)) ? t.closeDrawer(i) : t.collapsePanel(i);
    }
    function ee(e) {
      const t = T().activeBreakpoint;
      return {
        chat: ke(e, t, i),
        artifact: ke(e, t, ae)
      };
    }
    function Oe(e) {
      const { chat: t, artifact: n } = ee(e);
      if (t && n) {
        const s = !J;
        !Q && !s ? T().closeDrawer(i) : s && T().closeDrawer(ae);
      }
      J = t, Q = n;
    }
    function qe(e) {
      for (const [t, n] of Object.entries(e?.floating ?? {}))
        !M(n) || !M(n.props) || n.props.target !== i || x.has(t) || (x.set(t, JSON.parse(JSON.stringify(n))), r?.layout.removeFloating(t));
    }
    function le() {
      for (const [e, t] of x) r?.layout.addFloating(e, t);
      x.clear();
    }
    function te(e) {
      gt(f.path, X) ? le() : qe(e);
    }
    function j() {
      X || G || (G = yt(() => De.chatAgents("sidebar")).then((e) => {
        X = e, e && te(m());
      }).catch((e) => {
        console.error("[kickside-chat-coordinator] the chat agent list could not be read; the chat tab stays hidden", e);
      }).finally(() => {
        G = null;
      }));
    }
    function fe(e, t) {
      v = { sessionId: e, from: t }, U();
    }
    function U() {
      if (!v) return;
      const { sessionId: e, from: t } = v, n = K(t);
      D() !== n || B !== n || (v = null, r?.navigate(`${ue(e)}${t.search}${t.hash}`, { replace: !0 }));
    }
    function de(e, t) {
      !e || !M(e.context) || r?.setContext(e.context, t, e.source);
    }
    function pe(e, t) {
      return P(t.path) || e.sidebar === !1;
    }
    function ne(e, t, n) {
      c?.send(e.target, at, { id: e.id, state: t, error: n });
    }
    function W(e = !0) {
      c?.broadcast(st, { ready: e, pending: e && o !== null });
    }
    function R(e, t = "failed", n = "Chat start was cancelled.") {
      const s = o !== null != (e !== null), a = o;
      a?.controller.abort(), o = e, a?.screen && ne(a.screen, t, t === "failed" ? n : void 0), s && W();
    }
    function $(e) {
      const t = o;
      t && (R(null, "failed", e), _({ startRequest: null, sessionId: t.previousSessionId || null }));
    }
    function Me(e, t) {
      const n = m(), s = I(n);
      if (de(e.context, t), pe(e, s)) {
        $(), r?.navigate(ue(t));
        return;
      }
      R(null), _({ sessionId: t, startRequest: null }), Z(n);
    }
    async function Be(e) {
      let t;
      try {
        t = await it(e.token, e.controller.signal);
      } catch (s) {
        if (o !== e) return;
        if (s instanceof ct) {
          $(s.message), e.screen || r?.toast({ severity: "error", summary: s.message });
          return;
        }
        $("Could not start chat. Please try again."), e.screen || r?.toast({ severity: "error", summary: "Could not start chat" });
        return;
      }
      if (o !== e) {
        ut(t);
        return;
      }
      if (de(e.context, t), e.screen?.firstMessage) {
        const s = e.screen.firstMessage, a = await lt(t, s);
        if (o !== e) return;
        a === "rejected" ? (l.write(t, s), r?.toast({ severity: "error", summary: "Could not send the first message", detail: "The text is still in your draft." })) : a === "unconfirmed" && r?.toast({ severity: "warn", summary: "First message delivery is unconfirmed", detail: "Check the chat history before sending it again." });
      }
      if (R(null, "finished"), e.fullPage) {
        _({ sessionId: e.previousSessionId || null, startRequest: null }), r?.navigate(ue(t));
        return;
      }
      _({ sessionId: t, startRequest: null });
      const n = I(m());
      F(n) && fe(t, n);
    }
    function he(e, t, n) {
      const s = m(), a = I(s), h = pe(e, a), A = Ae(a.path);
      if (h && s && ie(s, T().activeBreakpoint, i) && H(s), !n && !o?.screen && o?.token === t && o)
        Object.assign(o, { fullPage: h, context: e.context, section: A });
      else {
        const z = o?.previousSessionId ?? L ?? k(N(s, i).sessionId), O = {
          token: t,
          controller: new AbortController(),
          request: ++Pe,
          fullPage: h,
          context: e.context,
          section: A,
          previousSessionId: z,
          screen: n,
          seen: !1
        };
        R(O), n && ne(n, "accepted"), _({ startRequest: O.request, sessionId: null }), Be(O);
      }
      h || Z(s);
    }
    function Le() {
      return k(N(m(), i).sessionId);
    }
    function se(e) {
      const t = ie(e, T().activeBreakpoint, i), n = t ? document.querySelector(wt) : null;
      n !== w && (C?.dispose(), w = n, C = n ? dt(n, Le, l) : void 0), !t || n ? (y?.disconnect(), y = void 0) : y || (y = new MutationObserver(() => {
        const s = m();
        s && se(s);
      }), y.observe(document.body, { childList: !0, subtree: !0 })), C?.sync();
    }
    function ge(e) {
      const t = m();
      return ce(t) && Te(I(t).path) === e;
    }
    async function xe(e) {
      if (e.sourcePanelId !== q || !M(e.payload)) return;
      const { kind: t, sessionId: n, requestId: s, draft: a } = e.payload;
      if (!(typeof n != "string" || !n || !ge(n)) && (t === "write" && typeof a == "string" && l.write(n, a), t === "read" && typeof s == "number")) {
        const h = await l.read(n);
        ge(n) && c?.send(q, _e, { requestId: s, draft: h });
      }
    }
    function He(e) {
      if (e.channel === rt) {
        W();
        return;
      }
      if (e.channel === ot) {
        const a = e.sourcePanelId;
        if (a !== q && a !== i || !M(e.payload)) return;
        const { id: h, token: A, message: re } = e.payload;
        if (typeof h != "string" || !h || typeof A != "string" || !A || typeof re != "string") return;
        const z = { id: h, target: a, firstMessage: re.trim() }, O = m(), we = I(O), Ke = a === q ? ce(O) && F(we) : !P(we.path);
        if (o || !Ke) {
          ne(z, "failed", o ? "Another chat is starting." : "This chat screen is no longer active.");
          return;
        }
        he({ sidebar: a === i }, A, z);
        return;
      }
      if (e.channel === _e) {
        xe(e);
        return;
      }
      if (e.channel !== "@HOST/intent" || !M(e.payload)) return;
      if (e.payload.intent === "routeChanged" && e.sourcePanelId === q && ce(m()) && typeof e.payload.route == "string") {
        B = e.payload.route, U();
        return;
      }
      const t = e.payload, n = k(t.uuid), s = k(t.startToken);
      if (t.intent === "openSession" && n) {
        e.sourcePanelId === i ? (o && (R(null), _({ sessionId: n, startRequest: null })), Ge(() => C?.sync())) : Me(t, n);
        return;
      }
      t.intent === "startChat" && s && he(t, s);
    }
    function $e(e, t, n) {
      v && (F(t) ? v.from = t : v = null);
      let s = k(N(n, i).sessionId);
      o?.fullPage && (Ae(t.path) !== o.section || o.screen?.target === q && !F(t)) && (s = o.previousSessionId, $());
      const a = P(e.path), h = P(t.path);
      if (h && !a)
        H(n), s && F(t) && fe(s, t);
      else if (!h && a) {
        const A = Te(e.path);
        A && (R(null), _({ sessionId: A, startRequest: null })), H(n);
      }
      te(n), j();
    }
    function Ne(e) {
      const t = Y(e);
      t !== S && (t === "|" && (o?.seen && R(null), v = null), S = t), Oe(e);
    }
    function ye(e) {
      const { chat: t, artifact: n } = ee(e);
      return `${K(I(e))}#${Y(e)}#${t}#${n}`;
    }
    function me() {
      const e = m();
      if (!e) return;
      Ee(e), se(e);
      const t = ye(e);
      if (t === V) {
        U();
        return;
      }
      V = t;
      const n = f;
      f = I(e), K(n) !== K(f) && $e(n, f, e), Ne(e), U();
    }
    function Fe() {
      const e = m();
      if (!e) return;
      const t = ve(e, T().activeBreakpoint), n = E;
      t !== n && (E = t, ie(e, n, i) && !P(f.path) ? Z(e) : H(e));
    }
    return Je(() => {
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
      f = I(e), E = ve(e, u.activeBreakpoint), S = Y(e);
      const { chat: t, artifact: n } = ee(e);
      t && n && u.closeDrawer(ae), J = t, Q = n && !t, V = ye(e), e.floating?.[Ie] || x.set(Ie, g), P(f.path) && H(e), te(e), j(), se(e), b.push(c.subscribe(He)), W(), b.push(u.on("change", me)), b.push(u.on("breakpoint", Fe)), b.push(oe("@history", ({ path: s }) => {
        d = s === window.location.pathname ? D() : s, me();
      })), b.push(oe("nav.changed", j), oe("welcome", j));
    }), Qe(() => {
      b.forEach((e) => e()), b.length = 0, W(!1), y?.disconnect(), C?.dispose(), $(), le();
    }), (e, t) => (Ve(), Xe("span", mt));
  }
});
class Re extends We {
  static get wippyConfig() {
    return { propsSchema: { type: "object", properties: {} } };
  }
  static get vueConfig() {
    return { rootComponent: bt };
  }
}
async function It() {
  return Re;
}
et(import.meta.url, Re);
export {
  It as webComponent
};
//# sourceMappingURL=chat_coordinator.js.map
