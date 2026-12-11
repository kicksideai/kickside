function s(n) {
  return ["embed", "embedding", "embeddings"].includes(n.toLowerCase());
}
function o(n) {
  return (n.capabilities ?? []).some(s);
}
function u(n) {
  if (n.enabled === !1) return !1;
  const r = n.capabilities ?? [];
  if (n.source !== "discovered")
    return !r.length || !r.every(s);
  const t = r.map((d) => d.toLowerCase());
  return t.includes("generate") || t.includes("tool_use") && !o(n);
}
function f(n, r, t) {
  const d = n.filter((e) => e.enabled !== !1 && e.status !== "unhealthy");
  if (!d.length) return null;
  const l = t.find((e) => e.declared && e.name === "fast")?.models?.[0]?.name;
  if (!l) return null;
  const i = r.find((e) => e.name === l && u(e));
  if (!i) return null;
  const a = i.provider_profile_id ? d.find((e) => e.id === i.provider_profile_id) : d.find((e) => !!i.provider_id && e.provider_id === i.provider_id);
  return !a || i.provider_id && i.provider_id !== a.provider_id ? null : {
    class: "fast",
    model: i.name,
    title: i.title || i.name,
    provider_id: i.provider_id || a.provider_id
  };
}
export {
  u as a,
  o as h,
  f as u
};
//# sourceMappingURL=modelReadiness-kPctytCI.js.map
