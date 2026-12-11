import { u as t } from "./modelReadiness-kPctytCI.js";
async function l(a) {
  const [s, e] = await Promise.all([
    a.get("/api/v1/models/admin"),
    a.get("/api/v1/models/classes")
  ]);
  return t(s.data.profiles ?? [], s.data.models ?? [], e.data.classes ?? []);
}
export {
  l as readFastModel
};
//# sourceMappingURL=model_readiness.js.map
