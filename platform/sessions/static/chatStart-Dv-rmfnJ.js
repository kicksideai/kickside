import { ws as u, on as _ } from "@wippy-fe/proxy";
const R = "@COORDINATOR/chat", C = "kickside:chat-start-request", k = "kickside:chat-start-result", v = "kickside:chat-start", b = "kickside:chat-start-probe", h = 15e3, m = 1500, E = 150, l = "The connection to KickSide was lost. Reload the page to continue.";
class S extends Error {
  constructor() {
    super(l), this.name = "ConnectionLostError";
  }
}
function A(t) {
  return t.throwIfAborted(), new Promise((n, s) => {
    const e = _("welcome", () => {
      r(), n();
    }), o = setTimeout(() => {
      r();
      const a = new S();
      console.error("[chat start] the Host socket did not announce itself within " + h + " ms", a), s(a);
    }, h);
    function r() {
      clearTimeout(o), e(), t.removeEventListener("abort", c);
    }
    function c() {
      r(), s(t.reason);
    }
    t.addEventListener("abort", c, { once: !0 });
  });
}
async function y(t, n) {
  const s = { type: "session_open", start_token: t }, e = await u.sendWithResponse(s).catch(async (o) => {
    if (!(o instanceof Error) || o.message !== "WebSocket is not connected") throw o;
    return await A(n), n.throwIfAborted(), u.sendWithResponse(s);
  });
  if (e.topic === "session.opened" && e.data.session_id) return e.data.session_id;
  throw new Error("The start request did not return a chat session");
}
function O(t) {
  u.send({ type: "session_close", session_id: t });
}
function L(t, n) {
  let s = !1, e = 0, o, r, c, a;
  const i = () => {
    s || (s = !0, r !== void 0 && clearTimeout(r), c !== void 0 && clearTimeout(c), a?.(), n?.removeEventListener("abort", i), o());
  }, T = new Promise((d) => {
    o = d;
  });
  return n?.aborted ? (i(), { wait: () => T, cancel: i }) : (a = _("session:" + t, (d) => {
    if (!d || typeof d != "object") return;
    const f = d.data;
    if (!f || typeof f != "object") return;
    const p = f;
    if (!(p.type !== "command_response" || p.success !== !0)) {
      if (e += 1, e >= 2) {
        i();
        return;
      }
      c === void 0 && (c = setTimeout(i, E));
    }
  }), n?.addEventListener("abort", i, { once: !0 }), {
    wait: () => (!s && r === void 0 && (r = setTimeout(i, m)), T),
    cancel: i
  });
}
async function W(t, n) {
  try {
    const s = await u.sendWithResponse({
      type: "session_message",
      session_id: t,
      data: { text: n }
    }), e = s.data, o = e && "type" in e ? e.type : void 0;
    if (s.topic.startsWith("session:" + t + ":message:") && o === "received") return "sent";
    if (s.topic === "error" || o === "error" || e && o === "command_response" && "success" in e && e.success === !1) return "rejected";
  } catch {
  }
  return "unconfirmed";
}
export {
  v as C,
  b as a,
  C as b,
  O as c,
  k as d,
  y as e,
  S as f,
  R as g,
  l as h,
  W as s,
  L as w
};
//# sourceMappingURL=chatStart-Dv-rmfnJ.js.map
