import { host as t } from "@wippy-fe/proxy";
function o(e) {
  if (!e) return null;
  let n;
  if (typeof e == "number")
    n = e;
  else {
    const s = e.trim();
    if (/^\d+$/.test(s))
      n = Number(s);
    else {
      const r = Date.parse(s);
      return Number.isNaN(r) ? null : r;
    }
  }
  return Number.isFinite(n) ? n < 1e12 ? n * 1e3 : n : null;
}
function i(e, n) {
  const s = o(e);
  return s === null ? "" : new Date(s).toLocaleDateString(void 0, n);
}
function u(e = !1) {
  return t.confirm({
    header: "Change your password?",
    message: "Every session of this account is signed out, this one included. Sign in again with the new password." + (e ? " Your new name is saved too." : ""),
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
//# sourceMappingURL=sessionEnd---zSMLhs.js.map
