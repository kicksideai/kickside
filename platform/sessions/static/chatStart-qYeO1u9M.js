import { ws as r, on as u } from "@wippy-fe/proxy";
const f = "@COORDINATOR/chat", m = "kickside:chat-start-request", A = "kickside:chat-start-result", E = "kickside:chat-start", S = "kickside:chat-start-probe", d = 15e3, T = "The connection to KickSide was lost. Reload the page to continue.";
class h extends Error {
  constructor() {
    super(T), this.name = "ConnectionLostError";
  }
}
function _(t) {
  return t.throwIfAborted(), new Promise((n, s) => {
    const e = u("welcome", () => {
      c(), n();
    }), o = setTimeout(() => {
      c();
      const a = new h();
      console.error("[chat start] the Host socket did not announce itself within " + d + " ms", a), s(a);
    }, d);
    function c() {
      clearTimeout(o), e(), t.removeEventListener("abort", i);
    }
    function i() {
      c(), s(t.reason);
    }
    t.addEventListener("abort", i, { once: !0 });
  });
}
async function R(t, n) {
  const s = { type: "session_open", start_token: t }, e = await r.sendWithResponse(s).catch(async (o) => {
    if (!(o instanceof Error) || o.message !== "WebSocket is not connected") throw o;
    return await _(n), n.throwIfAborted(), r.sendWithResponse(s);
  });
  if (e.topic === "session.opened" && e.data.session_id) return e.data.session_id;
  throw new Error("The start request did not return a chat session");
}
function w(t) {
  r.send({ type: "session_close", session_id: t });
}
async function k(t, n) {
  try {
    const s = await r.sendWithResponse({
      type: "session_message",
      session_id: t,
      data: { text: n, runtime_context: { tool_approval_ui: 1 } }
    }), e = s.data, o = e && "type" in e ? e.type : void 0;
    if (s.topic.startsWith("session:" + t + ":message:") && o === "received") return "sent";
    if (s.topic === "error" || o === "error" || e && o === "command_response" && "success" in e && e.success === !1) return "rejected";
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
  f as g,
  T as h,
  k as s
};
//# sourceMappingURL=chatStart-qYeO1u9M.js.map
