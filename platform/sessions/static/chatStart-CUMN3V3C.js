import { ws as r, on as T } from "@wippy-fe/proxy";
const p = "@COORDINATOR/chat", m = "kickside:chat-start-request", A = "kickside:chat-start-result", E = "kickside:chat-start", S = "kickside:chat-start-probe", d = 15e3, u = "The connection to KickSide was lost. Reload the page to continue.";
class h extends Error {
  constructor() {
    super(u), this.name = "ConnectionLostError";
  }
}
function _(e) {
  return e.throwIfAborted(), new Promise((n, s) => {
    const t = T("welcome", () => {
      c(), n();
    }), o = setTimeout(() => {
      c();
      const a = new h();
      console.error("[chat start] the Host socket did not announce itself within " + d + " ms", a), s(a);
    }, d);
    function c() {
      clearTimeout(o), t(), e.removeEventListener("abort", i);
    }
    function i() {
      c(), s(e.reason);
    }
    e.addEventListener("abort", i, { once: !0 });
  });
}
async function R(e, n) {
  const s = { type: "session_open", start_token: e }, t = await r.sendWithResponse(s).catch(async (o) => {
    if (!(o instanceof Error) || o.message !== "WebSocket is not connected") throw o;
    return await _(n), n.throwIfAborted(), r.sendWithResponse(s);
  });
  if (t.topic === "session.opened" && t.data.session_id) return t.data.session_id;
  throw new Error("The start request did not return a chat session");
}
function w(e) {
  r.send({ type: "session_close", session_id: e });
}
async function k(e, n) {
  try {
    const s = await r.sendWithResponse({
      type: "session_message",
      session_id: e,
      data: { text: n }
    }), t = s.data, o = t && "type" in t ? t.type : void 0;
    if (s.topic.startsWith("session:" + e + ":message:") && o === "received") return "sent";
    if (s.topic === "error" || o === "error" || t && o === "command_response" && "success" in t && t.success === !1) return "rejected";
  } catch {
  }
  return "unconfirmed";
}
export {
  E as C,
  S as a,
  m as b,
  w as c,
  A as d,
  R as e,
  h as f,
  p as g,
  u as h,
  k as s
};
//# sourceMappingURL=chatStart-CUMN3V3C.js.map
