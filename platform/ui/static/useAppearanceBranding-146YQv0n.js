import { ref as g } from "vue";
import { api as y } from "@wippy-fe/proxy";
function v(o) {
  if (!o || typeof o != "object" || !("response" in o)) return;
  const { response: e } = o;
  if (!(!e || typeof e != "object" || !("status" in e) || typeof e.status != "number"))
    return { status: e.status, data: "data" in e ? e.data : void 0 };
}
function b(o, e) {
  const t = v(o)?.data;
  return !t || typeof t != "object" ? e : "error" in t && typeof t.error == "string" && t.error.trim() ? t.error.trim() : "message" in t && typeof t.message == "string" && t.message.trim() ? t.message.trim() : e;
}
class x extends Error {
  constructor(e, t) {
    super(b({ response: e }, t)), this.response = e;
  }
}
const h = 1024 * 1024;
function f(o) {
  return `${Number((o / h).toFixed(1))} MB`;
}
function M(o) {
  return o?.formats.flatMap((e) => [e.mime, ...e.extensions.map((t) => `.${t}`)]).join(",");
}
function A(o) {
  return o ? `${o.formats.map((e) => e.label).join(", ")} · up to ${f(o.max_bytes)}.` : "";
}
function j(o, e) {
  return e.formats.some((t) => t.mime === o.type) ? o.size > e.max_bytes ? `Choose an image up to ${f(e.max_bytes)}.` : "" : `Choose a ${e.formats.map((t) => t.label).join(", ")} image.`;
}
function B({ logoUrl: o, limits: e, error: t, apiError: l }) {
  const n = g(!1);
  async function m(d) {
    const r = d.target, s = r.files && r.files[0];
    if (!s) return;
    const i = e.value ? j(s, e.value) : "";
    if (i) {
      t.value = i, r.value = "";
      return;
    }
    n.value = !0, t.value = "";
    try {
      const a = new FormData();
      a.append("logo", s);
      const p = await y.post("/api/v1/nav/logo", a, { headers: { "Content-Type": "multipart/form-data" } }), { data: u } = p;
      if (!u?.success || !u.url) throw new x(p, "upload failed");
      o.value = u.url;
    } catch (a) {
      t.value = l(a, "upload failed");
    } finally {
      n.value = !1, r.value = "";
    }
  }
  function c() {
    o.value = "";
  }
  return { uploadingLogo: n, uploadLogo: m, removeLogo: c };
}
export {
  A as a,
  b,
  M as l,
  B as u
};
//# sourceMappingURL=useAppearanceBranding-146YQv0n.js.map
