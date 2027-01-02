import { s as A } from "./wc-runtime-BBSBE2tV.js";
import { openBlock as w, createElementBlock as N, mergeProps as D, createElementVNode as E } from "vue";
var M = {
  name: "SpinnerIcon",
  extends: A
};
function T(t) {
  return x(t) || v(t) || $(t) || F();
}
function F() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $(t, e) {
  if (t) {
    if (typeof t == "string") return m(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(t, e) : void 0;
  }
}
function v(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function x(t) {
  if (Array.isArray(t)) return m(t);
}
function m(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
  return r;
}
function j(t, e, n, r, i, s) {
  return w(), N("svg", D({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), T(e[0] || (e[0] = [E("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
M.render = j;
function h(t) {
  return t.uuid || t.artifact_id;
}
function P(t) {
  const e = t.updated_at || t.created_at;
  if (!e) return "";
  const n = new Date(e).getTime();
  if (Number.isNaN(n)) return "";
  const r = Math.max(0, Date.now() - n), i = 6e4, s = 60 * i, o = 24 * s;
  return r < i ? "just now" : r < s ? `${Math.floor(r / i)}m ago` : r < o ? `${Math.floor(r / s)}h ago` : r < 7 * o ? `${Math.floor(r / o)}d ago` : new Date(e).toLocaleDateString();
}
const k = {
  title: "title",
  status: "status",
  kind: "kind",
  agent: "current_agent",
  model: "current_model"
}, y = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.(\d{1,9}))?(?:Z|[+-]\d{2}:\d{2})$/;
function _(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function d(t) {
  if (!(!_(t) || typeof t.topic != "string" || !_(t.data)))
    return { topic: t.topic, parts: t.topic.split(":"), data: t.data };
}
function f(t) {
  if (!(typeof t != "string" || !t || /[\s\u0000-\u001F\u007F]/.test(t)))
    return t;
}
function c(t) {
  try {
    return f(decodeURIComponent(t));
  } catch {
    return;
  }
}
function a(t, e) {
  return t === void 0 || t === e;
}
function g(t) {
  return typeof t == "string" ? Date.parse(t) : typeof t != "number" || !Number.isFinite(t) ? NaN : Math.abs(t) < 1e11 ? t * 1e3 : t;
}
function O(t) {
  if (t === "" || t === null) return "";
  if (typeof t == "string" && y.test(t) && Number.isFinite(Date.parse(t))) return t;
  if (typeof t == "number") {
    const e = new Date(g(t));
    if (Number.isFinite(e.getTime())) return e.toISOString();
  }
}
function B(t) {
  return _(t) && (t.favorite === void 0 || typeof t.favorite == "boolean");
}
function W(t) {
  const e = d(t);
  if (!e || e.parts.length !== 2 || e.parts[0] !== "session" || e.data.type !== "update")
    return null;
  const n = c(e.parts[1]), { data: r } = e;
  if (!n || !a(r.session_id, n)) return null;
  const i = {};
  for (const [I, S] of Object.entries(k)) {
    const l = r[I];
    (typeof l == "string" || l === null) && (i[S] = l ?? "");
  }
  const s = O(r.last_message_date);
  s !== void 0 && (i.last_message_date = s), B(r.public_meta) && (i.public_meta = r.public_meta);
  const o = r.deleted === !0, p = f(r.artifact_added), C = r.refresh === !0;
  return !o && !p && !C && Object.keys(i).length === 0 ? null : { sessionId: n, patch: i, deleted: o, ...p && { artifactId: p }, ...C && { refresh: !0 } };
}
function Z(t) {
  const e = d(t);
  if (e?.topic === "session.opened") return f(e.data.session_id);
}
function H(t) {
  const e = d(t);
  if (!e || e.parts.length !== 4 || e.parts[0] !== "session" || e.parts[2] !== "message") return;
  const { data: n } = e;
  if (n.type !== "received" && n.type !== "content") return;
  const r = c(e.parts[1]), i = c(e.parts[3]);
  if (!(!r || !i || !a(n.session_id, r)) && !(n.type === "received" && !a(n.message_id, i)))
    return r;
}
function U(t) {
  const e = d(t);
  if (!e || e.parts.length !== 2 || e.parts[0] !== "artifact") return null;
  const n = c(e.parts[1]), { data: r } = e;
  if (!n || !a(r.artifact_id, n) || !a(r.uuid, n)) return null;
  const i = f(r.session_id);
  return { artifactId: n, deleted: r.deleted === !0, ...i && { sessionId: i } };
}
function V(t) {
  const e = d(t);
  if (e?.parts[0] !== "session") return U(t)?.sessionId;
  const n = c(e.parts[1] ?? "");
  return n && a(e.data.session_id, n) ? n : void 0;
}
function u(t, e) {
  return t > e ? -1 : t < e ? 1 : 0;
}
function b(t, e) {
  const n = g(t), r = g(e);
  if (!Number.isFinite(n)) return Number.isFinite(r) ? 1 : 0;
  if (!Number.isFinite(r)) return -1;
  if (n !== r) return u(n, r);
  const i = (typeof t == "string" ? y.exec(t)?.[1] : void 0) ?? "", s = (typeof e == "string" ? y.exec(e)?.[1] : void 0) ?? "";
  return u(i.padEnd(9, "0").slice(3), s.padEnd(9, "0").slice(3));
}
function X(t, e) {
  return b(t.created_at, e.created_at) || u(h(t), h(e));
}
function q(t, e) {
  return b(t.last_message_date, e.last_message_date) || u(t.session_id, e.session_id);
}
export {
  h as a,
  U as b,
  W as c,
  P as d,
  X as e,
  Z as f,
  H as g,
  q as h,
  V as r,
  M as s
};
//# sourceMappingURL=inventoryEvents-TxCFf3xo.js.map
