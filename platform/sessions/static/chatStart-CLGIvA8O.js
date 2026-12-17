import { ws as r, on as u } from "@wippy-fe/proxy";
const p = "@COORDINATOR/chat", m = "kickside:chat-start-request", E = "kickside:chat-start-result", S = "kickside:chat-start", d = 15e3, T = "The connection to KickSide was lost. Reload the page to continue.";
class h extends Error {
  constructor() {
    super(T), this.name = "ConnectionLostError";
  }
}
function f(e) {
  return e.throwIfAborted(), new Promise((n, s) => {
    const t = u("welcome", () => {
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
async function w(e, n) {
  const s = { type: "session_open", start_token: e }, t = await r.sendWithResponse(s).catch(async (o) => {
    if (!(o instanceof Error) || o.message !== "WebSocket is not connected") throw o;
    return await f(n), n.throwIfAborted(), r.sendWithResponse(s);
  });
  if (t.topic === "session.opened" && t.data.session_id) return t.data.session_id;
  throw new Error("The start request did not return a chat session");
}
function A(e) {
  r.send({ type: "session_close", session_id: e });
}
async function R(e, n) {
  try {
    const s = await r.sendWithResponse({ type: "session_message", session_id: e, data: { text: n } }), t = s.data, o = t && "type" in t ? t.type : void 0;
    if (s.topic.startsWith("session:" + e + ":message:") && o === "received") return "sent";
    if (s.topic === "error" || o === "error" || t && o === "command_response" && "success" in t && t.success === !1) return "rejected";
  } catch {
  }
  return "unconfirmed";
}
export {
  m as C,
  E as a,
  S as b,
  A as c,
  h as d,
  w as e,
  T as f,
  p as g,
  R as s
};
//# sourceMappingURL=chatStart-CLGIvA8O.js.map
