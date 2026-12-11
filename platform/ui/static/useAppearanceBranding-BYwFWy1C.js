import { ref as d } from "vue";
import { api as v } from "@wippy-fe/proxy";
const g = 1024 * 1024;
function p(a) {
  return `${Number((a / g).toFixed(1))} MB`;
}
function $(a) {
  return a?.formats.flatMap((e) => [e.mime, ...e.extensions.map((o) => `.${o}`)]).join(",");
}
function h(a) {
  return a ? `${a.formats.map((e) => e.label).join(", ")} · up to ${p(a.max_bytes)}.` : "";
}
function b(a, e) {
  return e.formats.some((o) => o.mime === a.type) ? a.size > e.max_bytes ? `Choose an image up to ${p(e.max_bytes)}.` : "" : `Choose a ${e.formats.map((o) => o.label).join(", ")} image.`;
}
function w({ logoUrl: a, limits: e, error: o, apiError: f }) {
  const u = d(!1);
  async function i(m) {
    const t = m.target, l = t.files && t.files[0];
    if (!l) return;
    const s = e.value ? b(l, e.value) : "";
    if (s) {
      o.value = s, t.value = "";
      return;
    }
    u.value = !0, o.value = "";
    try {
      const n = new FormData();
      n.append("logo", l);
      const { data: r } = await v.post("/api/v1/nav/logo", n, { headers: { "Content-Type": "multipart/form-data" } });
      if (!r.success || !r.url) throw new Error(r.error || "upload failed");
      a.value = r.url;
    } catch (n) {
      o.value = f(n, "upload failed");
    } finally {
      u.value = !1, t.value = "";
    }
  }
  function c() {
    a.value = "";
  }
  return { uploadingLogo: u, uploadLogo: i, removeLogo: c };
}
export {
  h as a,
  $ as l,
  w as u
};
//# sourceMappingURL=useAppearanceBranding-BYwFWy1C.js.map
