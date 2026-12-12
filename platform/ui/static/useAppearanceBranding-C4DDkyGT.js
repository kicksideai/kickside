import { ref as g } from "vue";
import { api as d } from "@wippy-fe/proxy";
const y = 1024 * 1024;
function p(e) {
  return `${Number((e / y).toFixed(1))} MB`;
}
function h(e) {
  return e?.formats.flatMap((a) => [a.mime, ...a.extensions.map((o) => `.${o}`)]).join(",");
}
function j(e) {
  return e ? `${e.formats.map((a) => a.label).join(", ")} · up to ${p(e.max_bytes)}.` : "";
}
function b(e, a) {
  return a.formats.some((o) => o.mime === e.type) ? e.size > a.max_bytes ? `Choose an image up to ${p(a.max_bytes)}.` : "" : `Choose a ${a.formats.map((o) => o.label).join(", ")} image.`;
}
function B({ logoUrl: e, limits: a, error: o, apiError: i, uploadFallback: s = "upload failed" }) {
  const r = g(!1);
  async function m(v) {
    const t = v.target, l = t.files && t.files[0];
    if (!l) return;
    const f = a.value ? b(l, a.value) : "";
    if (f) {
      o.value = f, t.value = "";
      return;
    }
    r.value = !0, o.value = "";
    try {
      const n = new FormData();
      n.append("logo", l);
      const { data: u } = await d.post(
        "/api/v1/nav/logo",
        n,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      u?.success && u.url ? e.value = u.url : o.value = u?.error || s;
    } catch (n) {
      o.value = i(n, s);
    } finally {
      r.value = !1, t.value = "";
    }
  }
  function c() {
    e.value = "";
  }
  return { uploadingLogo: r, uploadLogo: m, removeLogo: c };
}
export {
  j as a,
  h as l,
  B as u
};
//# sourceMappingURL=useAppearanceBranding-C4DDkyGT.js.map
