import { u as W, a as ne, b as Z, W as ie, P as se } from "./wc-runtime-Bem8Va8f.js";
import { defineComponent as B, computed as b, openBlock as l, createBlock as F, unref as e, withCtx as A, createCommentVNode as z, renderSlot as ee, createElementBlock as c, normalizeClass as K, useId as te, createElementVNode as t, toDisplayString as x, ref as P, nextTick as le, watch as de, createVNode as w, createTextVNode as V, withModifiers as D, Fragment as Y, renderList as pe, onMounted as ce, onUnmounted as xe, withDirectives as T, vModelText as O } from "vue";
import { Icon as M } from "@iconify/vue";
import { s as ue, e as ke, a as me } from "./index-CGN7vVDP.js";
import { api as H, host as re, define as ge } from "@wippy-fe/proxy";
import { f as be, c as ve, e as he } from "./sessionEnd-Uo7onM6a.js";
const G = /* @__PURE__ */ B({
  __name: "KxButton",
  props: {
    icon: {},
    variant: { default: "primary" },
    type: { default: "button" },
    loading: { type: Boolean },
    disabled: { type: Boolean },
    small: { type: Boolean }
  },
  emits: ["click"],
  setup(o, { emit: a }) {
    const p = o, d = a, v = b(
      () => p.variant === "danger" ? "danger" : p.variant === "primary" ? void 0 : "secondary"
    );
    return (u, s) => (l(), F(e(ue), {
      type: o.type,
      severity: v.value,
      outlined: o.variant === "ghost",
      loading: o.loading,
      disabled: o.disabled || o.loading,
      size: o.small ? "small" : void 0,
      onClick: s[0] || (s[0] = (k) => d("click"))
    }, {
      default: A(() => [
        o.icon && !o.loading ? (l(), F(e(M), {
          key: 0,
          icon: o.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : z("", !0),
        ee(u.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
}), fe = ["type", "value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"], J = /* @__PURE__ */ B({
  __name: "KxTextInput",
  props: {
    modelValue: {},
    type: { default: "text" },
    placeholder: {},
    readonly: { type: Boolean },
    disabled: { type: Boolean },
    autocomplete: {},
    min: {},
    max: {},
    step: {},
    mono: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(o, { emit: a }) {
    const p = a;
    function d(v) {
      p("update:modelValue", v.target.value);
    }
    return (v, u) => (l(), c("input", {
      class: K(["kx-textinput", o.mono && "mono"]),
      type: o.type,
      value: o.modelValue,
      placeholder: o.placeholder,
      readonly: o.readonly,
      disabled: o.disabled,
      autocomplete: o.autocomplete,
      min: o.min,
      max: o.max,
      step: o.step,
      onInput: d
    }, null, 42, fe));
  }
}), we = ["aria-labelledby"], ye = {
  key: 0,
  class: "kx-settings-group-head"
}, _e = ["id"], ze = {
  key: 0,
  class: "kx-settings-group-count"
}, $e = { class: "kx-settings-group-list" }, Q = /* @__PURE__ */ B({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(o) {
    const a = te();
    return (p, d) => (l(), c("section", {
      class: "kx-settings-group",
      "aria-labelledby": o.title ? e(a) : void 0
    }, [
      o.title ? (l(), c("div", ye, [
        t("h2", {
          id: e(a),
          class: "kx-settings-group-title"
        }, x(o.title), 9, _e),
        o.count !== void 0 ? (l(), c("span", ze, x(o.count), 1)) : z("", !0)
      ])) : z("", !0),
      t("div", $e, [
        ee(p.$slots, "default")
      ])
    ], 8, we));
  }
}), Ce = {
  active: "Active",
  inactive: "Inactive",
  suspended: "Suspended",
  pending: "Pending"
};
function X(o, a) {
  if (o && typeof o == "object") {
    const p = o;
    p.response?.status === 401 && re.handleError?.("auth-expired", p);
  }
  return ke(o, a);
}
function oe() {
  const o = W(), a = P(null), p = P(!0), d = P(""), v = P(!1), u = P(""), s = P({ full_name: "", current: "", password: "", confirm: "" }), k = b(() => a.value?.full_name?.trim() || a.value?.email || "Your account"), h = b(() => a.value?.is_admin ? "Administrator" : "Member"), N = b(() => {
    const n = a.value?.status || "";
    return Ce[n] ?? n;
  }), j = b(() => be(a.value?.created_at, { year: "numeric", month: "long", day: "numeric" })), C = b(() => !!a.value && s.value.full_name.trim() !== a.value.full_name.trim()), U = b(() => !!(s.value.current || s.value.password || s.value.confirm));
  function L() {
    s.value = { full_name: a.value?.full_name ?? "", current: "", password: "", confirm: "" }, u.value = "";
  }
  function q(n) {
    const $ = n?.response?.data?.error;
    return $ === "current password is incorrect" ? "Current password is incorrect." : $ === "current_password is required to change your password" ? (a.value && (a.value.current_password_required = !0), "Enter your current password.") : "";
  }
  async function f() {
    p.value = !a.value, d.value = "";
    try {
      const { data: n } = await H.get("/api/v1/user/me");
      if (!n?.success || !n.user) throw new Error(n?.error || "could not load profile");
      const E = C.value;
      a.value = {
        full_name: n.user.full_name || "",
        email: n.user.email || "",
        status: n.user.status || "",
        created_at: n.user.created_at ?? null,
        is_admin: !!n.security?.is_admin,
        groups: Array.isArray(n.security?.groups) ? n.security.groups : [],
        current_password_required: n.user.current_password_required !== !1
      }, E || (s.value.full_name = a.value.full_name), o("load", void 0);
    } catch (n) {
      d.value = X(n, "could not load profile"), o("error", { message: d.value, error: n });
    } finally {
      p.value = !1;
    }
  }
  async function y(...n) {
    if (!a.value) return !1;
    u.value = "";
    const E = { ...s.value }, $ = n.includes("password") ? s.value.password : "", m = {};
    if (n.includes("details")) {
      const g = s.value.full_name.trim();
      if (!g)
        return u.value = "Name cannot be empty.", !1;
      g !== a.value.full_name && (m.full_name = g);
    }
    if ($) {
      if ($ !== s.value.confirm)
        return u.value = "Passwords do not match.", !1;
      if (a.value.current_password_required && !s.value.current)
        return u.value = "Enter your current password.", !1;
      m.password = $, a.value.current_password_required && (m.current_password = s.value.current);
    }
    if (!Object.keys(m).length) return !0;
    if (m.password && !await ve()) return !1;
    v.value = !0;
    try {
      const { data: g } = await H.put("/api/v1/user/me", m);
      if (!g?.success) throw new Error(g?.error || "save failed");
      return g.reauthentication_required ? (L(), await le(), he(), !0) : (m.full_name && (a.value.full_name = m.full_name, s.value.full_name === E.full_name && (s.value.full_name = m.full_name)), o("updated", { full_name: a.value.full_name }), re.toast?.({ severity: "success", summary: "Profile updated", detail: k.value }), !C.value && s.value.password === E.password);
    } catch (g) {
      return u.value = q(g) || X(g, "save failed"), !1;
    } finally {
      v.value = !1;
    }
  }
  return {
    me: a,
    loading: p,
    loadError: d,
    saving: v,
    saveError: u,
    form: s,
    displayName: k,
    roleLabel: h,
    statusLabel: N,
    memberSince: j,
    nameChanged: C,
    passwordTyped: U,
    resetForm: L,
    load: f,
    save: y
  };
}
const Ee = { class: "kxp-page" }, Se = {
  key: 0,
  class: "kxp-state"
}, Pe = {
  key: 1,
  class: "kxp-state kxp-state-err",
  role: "alert"
}, Ve = {
  key: 2,
  class: "kxp-cards"
}, je = { class: "kxp-line" }, Me = ["for"], Ue = { class: "kxp-line" }, Le = { class: "kxp-value" }, qe = { class: "kxp-line" }, Ae = { class: "kxp-value" }, Be = {
  key: 0,
  class: "kxp-line"
}, Ne = { class: "kxp-value" }, Ie = {
  key: 1,
  class: "kxp-line"
}, Fe = { class: "kxp-value" }, Re = { class: "kxp-actions" }, Te = ["id"], Oe = ["for"], Ke = { class: "kxp-actions" }, Ye = ["id"], We = /* @__PURE__ */ B({
  __name: "ProfilePage",
  setup(o) {
    const a = W(), {
      me: p,
      loading: d,
      loadError: v,
      saving: u,
      saveError: s,
      form: k,
      roleLabel: h,
      statusLabel: N,
      memberSince: j,
      nameChanged: C,
      passwordTyped: U,
      load: L,
      save: q
    } = oe(), f = te(), y = P("details"), n = (_) => y.value === _ ? s.value : "", E = b(() => !!k.value.password && !!k.value.confirm && (!p.value?.current_password_required || !!k.value.current)), $ = b(() => [
      ...p.value?.current_password_required ? [{ key: "current", label: "Current password", autocomplete: "current-password" }] : [],
      { key: "password", label: "New password", autocomplete: "new-password" },
      { key: "confirm", label: "Confirm password", autocomplete: "new-password" }
    ]);
    function m(_) {
      u.value || (y.value = _, _ === "password" && C.value ? q("details", "password") : q(_));
    }
    const g = b(() => u.value && y.value === "password"), R = b(() => !!n("details") || !!s.value && !k.value.full_name.trim()), I = b(() => C.value || U.value);
    return de(I, (_) => a("dirty-change", { dirty: _ })), ne(L), (_, i) => (l(), c("div", Ee, [
      e(d) ? (l(), c("div", Se, [
        w(e(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        i[3] || (i[3] = V(" Loading…", -1))
      ])) : e(p) ? (l(), c("div", Ve, [
        t("form", {
          novalidate: "",
          onSubmit: i[1] || (i[1] = D((r) => m("details"), ["prevent"]))
        }, [
          w(Q, { title: "Your details" }, {
            default: A(() => [
              t("div", je, [
                t("label", {
                  for: `${e(f)}-name`
                }, "Full name", 8, Me),
                w(J, {
                  id: `${e(f)}-name`,
                  modelValue: e(k).full_name,
                  "onUpdate:modelValue": i[0] || (i[0] = (r) => e(k).full_name = r),
                  class: "kxp-control",
                  autocomplete: "name",
                  readonly: g.value,
                  "aria-invalid": R.value || void 0,
                  "aria-describedby": `${e(f)}-${y.value}-error`
                }, null, 8, ["id", "modelValue", "readonly", "aria-invalid", "aria-describedby"])
              ]),
              t("div", Ue, [
                i[5] || (i[5] = t("span", { class: "kxp-key" }, "Email", -1)),
                t("div", Le, [
                  V(x(e(p).email), 1),
                  i[4] || (i[4] = t("p", { class: "kxp-hint" }, "Email is managed by an administrator.", -1))
                ])
              ]),
              t("div", qe, [
                i[6] || (i[6] = t("span", { class: "kxp-key" }, "Role", -1)),
                t("span", Ae, x(e(h)), 1)
              ]),
              e(p).status ? (l(), c("div", Be, [
                i[7] || (i[7] = t("span", { class: "kxp-key" }, "Status", -1)),
                t("span", Ne, x(e(N)), 1)
              ])) : z("", !0),
              e(j) ? (l(), c("div", Ie, [
                i[8] || (i[8] = t("span", { class: "kxp-key" }, "Member since", -1)),
                t("span", Fe, x(e(j)), 1)
              ])) : z("", !0),
              t("div", Re, [
                t("p", {
                  id: `${e(f)}-details-error`,
                  class: "kxp-error",
                  role: "alert"
                }, x(n("details")), 9, Te),
                w(G, {
                  type: "submit",
                  disabled: !e(C) || e(u),
                  loading: e(u) && y.value === "details"
                }, {
                  default: A(() => [...i[9] || (i[9] = [
                    V("Save changes", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled", "loading"])
              ])
            ]),
            _: 1
          })
        ], 32),
        t("form", {
          novalidate: "",
          onSubmit: i[2] || (i[2] = D((r) => m("password"), ["prevent"]))
        }, [
          w(Q, { title: "Password" }, {
            default: A(() => [
              (l(!0), c(Y, null, pe($.value, (r) => (l(), c("div", {
                key: r.key,
                class: "kxp-line"
              }, [
                t("label", {
                  for: `${e(f)}-${r.key}`
                }, x(r.label), 9, Oe),
                w(J, {
                  id: `${e(f)}-${r.key}`,
                  modelValue: e(k)[r.key],
                  "onUpdate:modelValue": (S) => e(k)[r.key] = S,
                  class: "kxp-control",
                  type: "password",
                  autocomplete: r.autocomplete,
                  readonly: g.value,
                  "aria-describedby": `${e(f)}-password-error`
                }, null, 8, ["id", "modelValue", "onUpdate:modelValue", "autocomplete", "readonly", "aria-describedby"])
              ]))), 128)),
              t("div", Ke, [
                t("p", {
                  id: `${e(f)}-password-error`,
                  class: "kxp-error",
                  role: "alert"
                }, x(n("password")), 9, Ye),
                w(G, {
                  type: "submit",
                  disabled: !E.value || e(u),
                  loading: e(u) && y.value === "password"
                }, {
                  default: A(() => [...i[10] || (i[10] = [
                    V("Change password", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled", "loading"])
              ])
            ]),
            _: 1
          })
        ], 32)
      ])) : (l(), c("div", Pe, [
        w(e(M), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        V(" " + x(e(v)), 1)
      ]))
    ]));
  }
}), De = {
  key: 0,
  class: "kxp-state"
}, He = {
  key: 1,
  class: "kxp-state kxp-state-err"
}, Ge = {
  key: 2,
  class: "kxp-body"
}, Je = { class: "kxp-id" }, Qe = { class: "kxp-avatar" }, Xe = { class: "kxp-id-text" }, Ze = { class: "kxp-name" }, et = { class: "kxp-email" }, tt = { class: "kxp-fields" }, rt = { class: "kxp-field" }, ot = { class: "kxp-field" }, at = { class: "kxp-field" }, nt = {
  key: 0,
  class: "kxp-field"
}, it = { class: "kxp-cap" }, st = {
  key: 1,
  class: "kxp-field"
}, lt = { class: "kxp-foot" }, dt = { class: "kxp-form" }, pt = { class: "kxp-input-group" }, ct = { class: "kxp-input-group" }, xt = ["value"], ut = {
  key: 0,
  class: "kxp-input-group"
}, kt = { class: "kxp-input-group" }, mt = { class: "kxp-input-group" }, gt = {
  key: 0,
  class: "kxp-err"
}, bt = { class: "kxp-foot" }, vt = ["disabled"], ht = ["disabled"], ft = /* @__PURE__ */ B({
  __name: "ProfilePopup",
  setup(o) {
    const a = Z(), p = W(), {
      me: d,
      loading: v,
      loadError: u,
      saving: s,
      saveError: k,
      form: h,
      displayName: N,
      roleLabel: j,
      statusLabel: C,
      memberSince: U,
      resetForm: L,
      load: q,
      save: f
    } = oe(), y = b(() => !!(a.value.config || {}).readonly), n = P(!1), E = b(() => {
      const i = d.value?.full_name?.trim();
      return i ? i.split(/\s+/).map((r) => r[0]).join("").toUpperCase().slice(0, 2) : (d.value?.email || "?").charAt(0).toUpperCase();
    });
    function $() {
      y.value || !d.value || (L(), n.value = !0);
    }
    function m() {
      n.value = !1, k.value = "";
    }
    async function g() {
      await f("details", "password") && (n.value = !1);
    }
    const R = P(!0);
    function I() {
      R.value = !1, p("close", void 0);
    }
    function _(i) {
      i.key === "Escape" && (n.value ? m() : I());
    }
    return ce(() => {
      q(), window.addEventListener("keydown", _);
    }), xe(() => {
      window.removeEventListener("keydown", _);
    }), (i, r) => (l(), F(e(me), {
      visible: R.value,
      modal: "",
      header: n.value ? "Edit profile" : "Profile",
      "dismissable-mask": !0,
      "close-on-escape": !1,
      style: { width: "460px", maxWidth: "calc(100vw - 48px)" },
      "aria-label": "Profile",
      class: "kxp-dialog",
      "onUpdate:visible": I
    }, {
      default: A(() => [
        e(v) ? (l(), c("div", De, [
          w(e(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          r[4] || (r[4] = V(" Loading…", -1))
        ])) : e(u) ? (l(), c("div", He, [
          w(e(M), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          V(" " + x(e(u)), 1)
        ])) : e(d) ? (l(), c("div", Ge, [
          t("div", Je, [
            t("span", Qe, x(E.value), 1),
            t("div", Xe, [
              t("div", Ze, x(e(N)), 1),
              t("div", et, x(e(d).email), 1)
            ]),
            t("span", {
              class: K(["kxp-role", e(d).is_admin && "kxp-role-admin"])
            }, x(e(j)), 3)
          ]),
          n.value ? (l(), c(Y, { key: 1 }, [
            t("div", dt, [
              t("label", pt, [
                r[11] || (r[11] = t("span", { class: "kxp-label" }, "Full name", -1)),
                T(t("input", {
                  "onUpdate:modelValue": r[0] || (r[0] = (S) => e(h).full_name = S),
                  class: "kxp-input",
                  type: "text",
                  placeholder: "Your name"
                }, null, 512), [
                  [O, e(h).full_name]
                ])
              ]),
              t("label", ct, [
                r[12] || (r[12] = t("span", { class: "kxp-label" }, "Email", -1)),
                t("input", {
                  value: e(d).email,
                  class: "kxp-input",
                  type: "email",
                  disabled: ""
                }, null, 8, xt),
                r[13] || (r[13] = t("span", { class: "kxp-hint" }, "Email is managed by an administrator.", -1))
              ]),
              r[17] || (r[17] = t("div", { class: "kxp-divider" }, [
                t("span", null, "Change password")
              ], -1)),
              e(d).current_password_required ? (l(), c("label", ut, [
                r[14] || (r[14] = t("span", { class: "kxp-label" }, "Current password", -1)),
                T(t("input", {
                  "onUpdate:modelValue": r[1] || (r[1] = (S) => e(h).current = S),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "current-password",
                  placeholder: "Required to set a new password"
                }, null, 512), [
                  [O, e(h).current]
                ])
              ])) : z("", !0),
              t("label", kt, [
                r[15] || (r[15] = t("span", { class: "kxp-label" }, "New password", -1)),
                T(t("input", {
                  "onUpdate:modelValue": r[2] || (r[2] = (S) => e(h).password = S),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Leave blank to keep current"
                }, null, 512), [
                  [O, e(h).password]
                ])
              ]),
              t("label", mt, [
                r[16] || (r[16] = t("span", { class: "kxp-label" }, "Confirm password", -1)),
                T(t("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (S) => e(h).confirm = S),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Re-enter new password"
                }, null, 512), [
                  [O, e(h).confirm]
                ])
              ])
            ]),
            e(k) ? (l(), c("div", gt, x(e(k)), 1)) : z("", !0),
            t("div", bt, [
              t("button", {
                class: "kxp-btn kxp-btn-ghost",
                disabled: e(s),
                onClick: m
              }, "Cancel", 8, vt),
              t("button", {
                class: "kxp-btn kxp-btn-primary",
                disabled: e(s),
                onClick: g
              }, [
                w(e(M), {
                  icon: e(s) ? "tabler:loader-2" : "tabler:check",
                  class: K(e(s) && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                r[18] || (r[18] = V(" Save changes ", -1))
              ], 8, ht)
            ])
          ], 64)) : (l(), c(Y, { key: 0 }, [
            t("dl", tt, [
              t("div", rt, [
                r[5] || (r[5] = t("dt", null, "Full name", -1)),
                t("dd", null, x(e(d).full_name || "—"), 1)
              ]),
              t("div", ot, [
                r[6] || (r[6] = t("dt", null, "Email", -1)),
                t("dd", null, x(e(d).email), 1)
              ]),
              t("div", at, [
                r[7] || (r[7] = t("dt", null, "Role", -1)),
                t("dd", null, x(e(j)), 1)
              ]),
              e(d).status ? (l(), c("div", nt, [
                r[8] || (r[8] = t("dt", null, "Status", -1)),
                t("dd", it, x(e(C)), 1)
              ])) : z("", !0),
              e(U) ? (l(), c("div", st, [
                r[9] || (r[9] = t("dt", null, "Member since", -1)),
                t("dd", null, x(e(U)), 1)
              ])) : z("", !0)
            ]),
            t("div", lt, [
              t("button", {
                class: "kxp-btn kxp-btn-ghost",
                onClick: I
              }, "Close"),
              y.value ? z("", !0) : (l(), c("button", {
                key: 0,
                class: "kxp-btn kxp-btn-primary",
                onClick: $
              }, [
                w(e(M), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                r[10] || (r[10] = V(" Edit profile ", -1))
              ]))
            ])
          ], 64))
        ])) : z("", !0)
      ]),
      _: 1
    }, 8, ["visible", "header"]));
  }
}), wt = /* @__PURE__ */ B({
  __name: "profile",
  setup(o) {
    const a = !!Z().value.basePath;
    return (p, d) => a ? (l(), F(We, { key: 0 })) : (l(), F(ft, { key: 1 }));
  }
}), yt = `:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-primary-darkest: 0;--kx-primary-lightest: .132;--kx-ink-primary: var(--p-primary-color);--kx-tint-ground: var(--p-content-background);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@supports (color: color(from red xyz-d65 calc(x*min(1,1 / max(y,.1))) y z)){:host,:root{--kx-ink-primary: color(from var(--p-primary-color) xyz-d65 calc(.9505 - ((.9505 - (x*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1 - ((1 - (y*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1.0891 - ((1.0891 - (z*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) )}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}.spin{animation:kx-spin 1s linear infinite}@keyframes kx-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spin{animation:none}}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--kx-ink-primary);background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground))}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));border-color:color-mix(in srgb,var(--p-primary-color) 55%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950));border-color:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950))}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary)}.kx-btn-quiet{background:transparent;color:var(--kx-ink-danger);border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--kx-ink-primary);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx:focus{outline:none}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:var(--kx-ink-danger)}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--kx-ink-primary);background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground))}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-settings-group{display:flex;flex-direction:column;min-width:0}.kx-settings-group-head{display:flex;align-items:center;gap:8px;margin:0 0 8px 2px}.kx-settings-group-title{margin:0;font-size:11px;font-weight:700;line-height:1.4;letter-spacing:.5px;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-settings-group-count{padding:2px 7px;border-radius:999px;font-size:10px;font-weight:600;line-height:1;background:color-mix(in srgb,var(--p-text-color) 10%,transparent);color:var(--p-text-muted-color)}.kx-settings-group-list{min-width:0;overflow:hidden;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-settings-item{border-bottom:1px solid var(--p-content-border-color)}.kx-settings-item:last-child{border-bottom:none}.kx-settings-item-head{display:flex;align-items:center;gap:12px 24px;padding:16px}.kx-settings-item-main{flex:1 1 auto;min-width:0}.kx-settings-item-line{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;min-width:0}.kx-settings-item-title{margin:0;font-size:14px;font-weight:600;line-height:1.4;color:var(--p-text-color);overflow-wrap:anywhere}.kx-settings-item-desc{margin:3px 0 0;font-size:12px;line-height:1.45;color:var(--p-text-muted-color)}.kx-settings-item-meta{margin:6px 0 0;font-size:12px;line-height:1.45;color:var(--p-text-muted-color)}.kx-settings-item-actions{display:flex;flex:0 0 auto;align-items:center;gap:12px;margin-inline-start:auto}.kx-settings-item-expand{display:inline-flex;align-items:center;gap:4px;height:32px;padding:0 8px 0 10px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:500;cursor:pointer;transition:background-color .15s,color .15s}.kx-settings-item-expand:hover{background:color-mix(in srgb,var(--p-text-color) 6%,transparent);color:var(--p-text-color)}.kx-settings-item-expand:focus-visible{outline:2px solid var(--p-primary-color);outline-offset:var(--p-focus-ring-offset)}.kx-settings-item-expand>svg{width:16px;height:16px;transition:transform .2s ease}.kx-settings-item-expand[aria-expanded=true]{color:var(--p-text-color)}.kx-settings-item-expand[aria-expanded=true]>svg{transform:rotate(180deg)}.kx-settings-item-body{display:flex;flex-direction:column;gap:16px;padding:16px;border-top:1px solid var(--p-content-border-color)}.kx-settings-item-motion-enter-active,.kx-settings-item-motion-leave-active{display:grid;grid-template-rows:1fr;overflow:hidden;transition:grid-template-rows var(--p-form-field-transition-duration, .2s) ease-in-out}.kx-settings-item-motion-enter-from,.kx-settings-item-motion-leave-to{grid-template-rows:0fr}.kx-settings-item-clip{min-height:0;overflow:hidden}.kx-settings-item-panel:not(.kx-settings-item-motion-enter-active):not(.kx-settings-item-motion-leave-active)>.kx-settings-item-clip{overflow:visible}@media(max-width:640px){.kx-settings-item-head,.kx-settings-item-body{padding:14px}.kx-settings-item-head{gap:12px 16px}.kx-settings-item-actions{gap:8px}.kx-settings-item-expand{width:32px;padding:0;justify-content:center}.kx-settings-item-expand>span{display:none}}@media(prefers-reduced-motion:reduce){.kx-settings-item-expand,.kx-settings-item-expand>svg,.kx-settings-item-motion-enter-active,.kx-settings-item-motion-leave-active{transition:none}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;font-family:Inter,system-ui,sans-serif;color:var(--p-text-color)}:host *,:host *:before,:host *:after{box-sizing:border-box}.kxp-state{display:flex;align-items:center;justify-content:center;gap:8px;padding:40px 16px;color:var(--p-text-muted-color);font-size:13px}.kxp-state-err{color:var(--kx-ink-danger)}.kxp-body{display:flex;flex-direction:column;gap:16px}.kxp-id{display:flex;align-items:center;gap:12px}.kxp-avatar{width:48px;height:48px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary)}.kxp-id-text{min-width:0;flex:1}.kxp-name{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxp-email{font-size:12.5px;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxp-role{flex:none;font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 8%,transparent);color:var(--p-text-muted-color)}.kxp-role-admin{background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary)}.kxp-fields{margin:0;display:flex;flex-direction:column;gap:2px}.kxp-field{display:flex;align-items:baseline;gap:12px;padding:9px 0;border-bottom:1px solid color-mix(in srgb,var(--p-content-border-color) 60%,transparent)}.kxp-field:last-child{border-bottom:none}.kxp-field dt{flex:none;width:110px;font-size:12.5px;color:var(--p-text-muted-color)}.kxp-field dd{margin:0;flex:1;min-width:0;font-size:13.5px;color:var(--p-text-color);word-break:break-word}.kxp-cap{text-transform:capitalize}.kxp-form{display:flex;flex-direction:column;gap:12px}.kxp-input-group{display:flex;flex-direction:column;gap:5px}.kxp-label{font-size:12.5px;font-weight:600;color:var(--p-text-color)}.kxp-input{width:100%;height:36px;padding:0 11px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:8px;outline:none;transition:border-color .15s,box-shadow .15s}.kxp-input:disabled{opacity:.6;cursor:not-allowed}.kxp-hint{font-size:11.5px;color:var(--p-text-muted-color)}.kxp-divider{display:flex;align-items:center;gap:10px;margin:4px 0 0;color:var(--p-text-muted-color);font-size:11.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}.kxp-divider:before,.kxp-divider:after{content:"";flex:1;height:1px;background:var(--p-content-border-color)}.kxp-err{padding:9px 12px;border-radius:8px;font-size:12.5px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kxp-foot{display:flex;justify-content:flex-end;gap:8px;padding-top:4px}.kxp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px;border-radius:8px;border:1px solid transparent;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:filter .15s,background .15s,opacity .15s}.kxp-btn:disabled{opacity:.55;cursor:default}.kxp-btn svg{width:15px;height:15px}.kxp-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color)}.kxp-btn-primary:hover:not(:disabled){filter:brightness(1.05)}.kxp-btn-ghost{background:transparent;border-color:var(--p-content-border-color);color:var(--p-text-color)}.kxp-btn-ghost:hover:not(:disabled){background:color-mix(in srgb,var(--p-text-color) 8%,transparent)}:host([base-path]),:host([base-path])>div{height:100%;min-height:0}.kxp-page{height:100%;overflow-y:auto;padding:18px var(--kickside-system-surface-gutter, 24px) 28px;font-family:var(--kx-font-body);font-size:13px;line-height:1.5}.kxp-cards{display:flex;flex-direction:column;gap:24px;max-width:var(--kx-reading-measure)}.kxp-line{display:grid;grid-template-columns:200px minmax(0,1fr);align-items:center;gap:4px 24px;min-height:46px;padding:8px 16px;border-bottom:1px solid var(--p-content-border-color)}.kxp-line>label,.kxp-key{font-weight:600}.kxp-value{min-width:0;overflow-wrap:anywhere}.kxp-value>.kxp-hint{margin:2px 0 0;font-size:12px;line-height:1.45}.kxp-control{max-width:420px}.kxp-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 16px}.kxp-error{flex:1;margin:0;font-size:12.5px;color:var(--kx-ink-danger)}@media(max-width:767px){.kxp-page{padding-block:16px 24px}.kxp-line{grid-template-columns:minmax(0,1fr);padding:12px 14px}.kxp-control{max-width:none}.kxp-actions{padding-inline:14px}}`, _t = {
  type: "object",
  properties: {
    config: {
      type: "object",
      description: "Optional: { readonly } to force the read-only view of the popup."
    },
    "base-path": {
      type: "string",
      description: "Address of the page the element fills. Without it the element opens as a popup."
    },
    route: { type: "string", description: "Address below base-path." }
  }
};
class ae extends ie {
  static get wippyConfig() {
    return {
      propsSchema: _t,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: yt
    };
  }
  static get vueConfig() {
    return { rootComponent: wt, plugins: [se] };
  }
}
async function Vt() {
  return ae;
}
ge(import.meta.url, ae);
export {
  Vt as webComponent
};
//# sourceMappingURL=profile.js.map
