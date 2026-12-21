import { host as t } from "@wippy-fe/proxy";
function o(n) {
  if (!n) return null;
  let e;
  if (typeof n == "number")
    e = n;
  else {
    const s = n.trim();
    if (/^\d+$/.test(s))
      e = Number(s);
    else {
      const r = Date.parse(s);
      return Number.isNaN(r) ? null : r;
    }
  }
  return Number.isFinite(e) ? e < 1e12 ? e * 1e3 : e : null;
}
function i(n, e) {
  const s = o(n);
  return s === null ? "" : new Date(s).toLocaleDateString(void 0, e);
}
function u() {
  return t.confirm({
    header: "Change your password?",
    message: "Every session of this account is signed out, this one included. Sign in again with the new password.",
    icon: "tabler:lock",
    acceptLabel: "Change password",
    rejectLabel: "Cancel",
    rejectProps: { severity: "secondary", outlined: !0 }
  });
}
function c() {
  t.toast?.({ severity: "success", summary: "Password changed", detail: "Sign in again with your new password." }), t.logout?.();
}
export {
  u as c,
  c as e,
  i as f
};
//# sourceMappingURL=sessionEnd-Uo7onM6a.js.map
