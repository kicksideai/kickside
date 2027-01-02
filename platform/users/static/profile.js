import { u as D, a as ie, b as ee, W as se, P as le } from "./wc-runtime-Bem8Va8f.js";
import { defineComponent as I, computed as v, openBlock as i, createBlock as R, unref as e, withCtx as N, createCommentVNode as $, renderSlot as te, createElementBlock as c, normalizeClass as Y, useId as re, createElementVNode as t, toDisplayString as x, ref as S, nextTick as de, watch as pe, createVNode as z, createTextVNode as j, withModifiers as H, Fragment as W, renderList as ce, onMounted as xe, onUnmounted as ue, withDirectives as O, vModelText as K } from "vue";
import { Icon as L } from "@iconify/vue";
import { s as ke, e as ge, a as me } from "./index-CGN7vVDP.js";
import { api as G, host as oe, define as be } from "@wippy-fe/proxy";
import { f as he, c as ve, e as fe } from "./sessionEnd---zSMLhs.js";
const J = /* @__PURE__ */ I({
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
    const p = o, d = a, f = v(
      () => p.variant === "danger" ? "danger" : p.variant === "primary" ? void 0 : "secondary"
    );
    return (u, b) => (i(), R(e(ke), {
      type: o.type,
      severity: f.value,
      outlined: o.variant === "ghost",
      loading: o.loading,
      disabled: o.disabled || o.loading,
      size: o.small ? "small" : void 0,
      onClick: b[0] || (b[0] = (s) => d("click"))
    }, {
      default: N(() => [
        o.icon && !o.loading ? (i(), R(e(L), {
          key: 0,
          icon: o.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        te(u.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
}), we = ["type", "value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"], Q = /* @__PURE__ */ I({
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
    function d(f) {
      p("update:modelValue", f.target.value);
    }
    return (f, u) => (i(), c("input", {
      class: Y(["kx-textinput", o.mono && "mono"]),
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
    }, null, 42, we));
  }
}), ye = ["aria-labelledby"], _e = {
  key: 0,
  class: "kx-settings-group-head"
}, ze = ["id"], $e = {
  key: 0,
  class: "kx-settings-group-count"
}, Ce = { class: "kx-settings-group-list" }, X = /* @__PURE__ */ I({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(o) {
    const a = re();
    return (p, d) => (i(), c("section", {
      class: "kx-settings-group",
      "aria-labelledby": o.title ? e(a) : void 0
    }, [
      o.title ? (i(), c("div", _e, [
        t("h2", {
          id: e(a),
          class: "kx-settings-group-title"
        }, x(o.title), 9, ze),
        o.count !== void 0 ? (i(), c("span", $e, x(o.count), 1)) : $("", !0)
      ])) : $("", !0),
      t("div", Ce, [
        te(p.$slots, "default")
      ])
    ], 8, ye));
  }
}), Ee = {
  active: "Active",
  inactive: "Inactive",
  suspended: "Suspended",
  pending: "Pending"
};
function Z(o, a) {
  if (o && typeof o == "object") {
    const p = o;
    p.response?.status === 401 && oe.handleError?.("auth-expired", p);
  }
  return ge(o, a);
}
function ae() {
  const o = D(), a = S(null), p = S(!0), d = S(""), f = S(!1), u = S(""), b = S(!1), s = S({ full_name: "", current: "", password: "", confirm: "" }), m = v(() => a.value?.full_name?.trim() || a.value?.email || "Your account"), w = v(() => a.value?.is_admin ? "Administrator" : "Member"), F = v(() => {
    const n = a.value?.status || "";
    return Ee[n] ?? n;
  }), M = v(() => he(a.value?.created_at, { year: "numeric", month: "long", day: "numeric" })), P = v(() => !!a.value && s.value.full_name.trim() !== a.value.full_name.trim()), q = v(() => !!(s.value.current || s.value.password || s.value.confirm));
  function A() {
    s.value = { full_name: a.value?.full_name ?? "", current: "", password: "", confirm: "" }, u.value = "";
  }
  function B(n) {
    const E = n?.response?.data?.error;
    return E === "current password is incorrect" ? "Current password is incorrect." : E === "current_password is required to change your password" ? (a.value && (a.value.current_password_required = !0), "Enter your current password.") : "";
  }
  async function y() {
    p.value = !a.value, d.value = "";
    try {
      const { data: n } = await G.get("/api/v1/user/me");
      if (!n?.success || !n.user) throw new Error(n?.error || "could not load profile");
      const V = P.value;
      a.value = {
        full_name: n.user.full_name || "",
        email: n.user.email || "",
        status: n.user.status || "",
        created_at: n.user.created_at ?? null,
        is_admin: !!n.security?.is_admin,
        groups: Array.isArray(n.security?.groups) ? n.security.groups : [],
        current_password_required: n.user.current_password_required !== !1
      }, V || (s.value.full_name = a.value.full_name), o("load", void 0);
    } catch (n) {
      d.value = Z(n, "could not load profile"), o("error", { message: d.value, error: n });
    } finally {
      p.value = !1;
    }
  }
  async function C(...n) {
    if (!a.value) return !1;
    u.value = "";
    const V = { ...s.value }, E = n.includes("password") ? s.value.password : "", k = {};
    if (n.includes("details")) {
      const h = s.value.full_name.trim();
      if (!h)
        return u.value = "Name cannot be empty.", !1;
      h !== a.value.full_name && (k.full_name = h);
    }
    if (E) {
      if (E !== s.value.confirm)
        return u.value = "Passwords do not match.", !1;
      if (a.value.current_password_required && !s.value.current)
        return u.value = "Enter your current password.", !1;
      k.password = E, a.value.current_password_required && (k.current_password = s.value.current);
    }
    if (!Object.keys(k).length) return !0;
    if (k.password && !await ve(!!k.full_name)) return !1;
    f.value = !0, b.value = !!k.password;
    try {
      const { data: h } = await G.put("/api/v1/user/me", k);
      if (!h?.success) throw new Error(h?.error || "save failed");
      return h.reauthentication_required ? (A(), await de(), fe(), !0) : (k.full_name && (a.value.full_name = k.full_name, s.value.full_name === V.full_name && (s.value.full_name = k.full_name)), o("updated", { full_name: a.value.full_name }), oe.toast?.({ severity: "success", summary: "Profile updated", detail: m.value }), !P.value && s.value.password === V.password);
    } catch (h) {
      return u.value = B(h) || Z(h, "save failed"), !1;
    } finally {
      f.value = b.value = !1;
    }
  }
  return {
    me: a,
    loading: p,
    loadError: d,
    saving: f,
    endsSession: b,
    saveError: u,
    form: s,
    displayName: m,
    roleLabel: w,
    statusLabel: F,
    memberSince: M,
    nameChanged: P,
    passwordTyped: q,
    resetForm: A,
    load: y,
    save: C
  };
}
const Se = { class: "kxp-page" }, Pe = {
  key: 0,
  class: "kxp-state"
}, Ve = {
  key: 1,
  class: "kxp-state kxp-state-err",
  role: "alert"
}, je = {
  key: 2,
  class: "kxp-cards"
}, Me = { class: "kxp-line" }, Ue = ["for"], Le = { class: "kxp-line" }, qe = { class: "kxp-value" }, Ae = { class: "kxp-line" }, Be = { class: "kxp-value" }, Ne = {
  key: 0,
  class: "kxp-line"
}, Ie = { class: "kxp-value" }, Fe = {
  key: 1,
  class: "kxp-line"
}, Re = { class: "kxp-value" }, Te = { class: "kxp-actions" }, Oe = ["id"], Ke = ["for"], Ye = { class: "kxp-actions" }, We = ["id"], De = /* @__PURE__ */ I({
  __name: "ProfilePage",
  setup(o) {
    const a = D(), {
      me: p,
      loading: d,
      loadError: f,
      saving: u,
      endsSession: b,
      saveError: s,
      form: m,
      roleLabel: w,
      statusLabel: F,
      memberSince: M,
      nameChanged: P,
      passwordTyped: q,
      load: A,
      save: B
    } = ae(), y = re(), C = S("details"), n = (_) => C.value === _ ? s.value : "", V = v(() => !!m.value.password && !!m.value.confirm && (!p.value?.current_password_required || !!m.value.current)), E = v(() => [
      ...p.value?.current_password_required ? [{ key: "current", label: "Current password", autocomplete: "current-password" }] : [],
      { key: "password", label: "New password", autocomplete: "new-password" },
      { key: "confirm", label: "Confirm password", autocomplete: "new-password" }
    ]);
    function k(_) {
      u.value || (C.value = _, _ === "password" && P.value ? B("details", "password") : B(_));
    }
    const h = v(() => !!n("details") || !!s.value && !m.value.full_name.trim()), T = v(() => P.value || q.value);
    return pe(T, (_) => a("dirty-change", { dirty: _ })), ie(A), (_, l) => (i(), c("div", Se, [
      e(d) ? (i(), c("div", Pe, [
        z(e(L), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        l[3] || (l[3] = j(" Loading…", -1))
      ])) : e(p) ? (i(), c("div", je, [
        t("form", {
          novalidate: "",
          onSubmit: l[1] || (l[1] = H((g) => k("details"), ["prevent"]))
        }, [
          z(X, { title: "Your details" }, {
            default: N(() => [
              t("div", Me, [
                t("label", {
                  for: `${e(y)}-name`
                }, "Full name", 8, Ue),
                z(Q, {
                  id: `${e(y)}-name`,
                  modelValue: e(m).full_name,
                  "onUpdate:modelValue": l[0] || (l[0] = (g) => e(m).full_name = g),
                  class: "kxp-control",
                  autocomplete: "name",
                  readonly: e(b),
                  "aria-invalid": h.value || void 0,
                  "aria-describedby": `${e(y)}-${C.value}-error`
                }, null, 8, ["id", "modelValue", "readonly", "aria-invalid", "aria-describedby"])
              ]),
              t("div", Le, [
                l[5] || (l[5] = t("span", { class: "kxp-key" }, "Email", -1)),
                t("div", qe, [
                  j(x(e(p).email), 1),
                  l[4] || (l[4] = t("p", { class: "kxp-hint" }, "Email is managed by an administrator.", -1))
                ])
              ]),
              t("div", Ae, [
                l[6] || (l[6] = t("span", { class: "kxp-key" }, "Role", -1)),
                t("span", Be, x(e(w)), 1)
              ]),
              e(p).status ? (i(), c("div", Ne, [
                l[7] || (l[7] = t("span", { class: "kxp-key" }, "Status", -1)),
                t("span", Ie, x(e(F)), 1)
              ])) : $("", !0),
              e(M) ? (i(), c("div", Fe, [
                l[8] || (l[8] = t("span", { class: "kxp-key" }, "Member since", -1)),
                t("span", Re, x(e(M)), 1)
              ])) : $("", !0),
              t("div", Te, [
                t("p", {
                  id: `${e(y)}-details-error`,
                  class: "kxp-error",
                  role: "alert"
                }, x(n("details")), 9, Oe),
                z(J, {
                  type: "submit",
                  disabled: !e(P) || e(u),
                  loading: e(u) && C.value === "details"
                }, {
                  default: N(() => [...l[9] || (l[9] = [
                    j("Save changes", -1)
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
          onSubmit: l[2] || (l[2] = H((g) => k("password"), ["prevent"]))
        }, [
          z(X, { title: "Password" }, {
            default: N(() => [
              (i(!0), c(W, null, ce(E.value, (g) => (i(), c("div", {
                key: g.key,
                class: "kxp-line"
              }, [
                t("label", {
                  for: `${e(y)}-${g.key}`
                }, x(g.label), 9, Ke),
                z(Q, {
                  id: `${e(y)}-${g.key}`,
                  modelValue: e(m)[g.key],
                  "onUpdate:modelValue": (r) => e(m)[g.key] = r,
                  class: "kxp-control",
                  type: "password",
                  autocomplete: g.autocomplete,
                  readonly: e(b),
                  "aria-describedby": `${e(y)}-password-error`
                }, null, 8, ["id", "modelValue", "onUpdate:modelValue", "autocomplete", "readonly", "aria-describedby"])
              ]))), 128)),
              t("div", Ye, [
                t("p", {
                  id: `${e(y)}-password-error`,
                  class: "kxp-error",
                  role: "alert"
                }, x(n("password")), 9, We),
                z(J, {
                  type: "submit",
                  disabled: !V.value || e(u),
                  loading: e(u) && C.value === "password"
                }, {
                  default: N(() => [...l[10] || (l[10] = [
                    j("Change password", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled", "loading"])
              ])
            ]),
            _: 1
          })
        ], 32)
      ])) : (i(), c("div", Ve, [
        z(e(L), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        j(" " + x(e(f)), 1)
      ]))
    ]));
  }
}), He = {
  key: 0,
  class: "kxp-state"
}, Ge = {
  key: 1,
  class: "kxp-state kxp-state-err"
}, Je = {
  key: 2,
  class: "kxp-body"
}, Qe = { class: "kxp-id" }, Xe = { class: "kxp-avatar" }, Ze = { class: "kxp-id-text" }, et = { class: "kxp-name" }, tt = { class: "kxp-email" }, rt = { class: "kxp-fields" }, ot = { class: "kxp-field" }, at = { class: "kxp-field" }, nt = { class: "kxp-field" }, it = {
  key: 0,
  class: "kxp-field"
}, st = { class: "kxp-cap" }, lt = {
  key: 1,
  class: "kxp-field"
}, dt = { class: "kxp-foot" }, pt = { class: "kxp-form" }, ct = { class: "kxp-input-group" }, xt = ["readonly"], ut = { class: "kxp-input-group" }, kt = ["value"], gt = {
  key: 0,
  class: "kxp-input-group"
}, mt = ["readonly"], bt = { class: "kxp-input-group" }, ht = ["readonly"], vt = { class: "kxp-input-group" }, ft = ["readonly"], wt = {
  key: 0,
  class: "kxp-err"
}, yt = { class: "kxp-foot" }, _t = ["disabled"], zt = ["disabled"], $t = /* @__PURE__ */ I({
  __name: "ProfilePopup",
  setup(o) {
    const a = ee(), p = D(), {
      me: d,
      loading: f,
      loadError: u,
      saving: b,
      endsSession: s,
      saveError: m,
      form: w,
      displayName: F,
      roleLabel: M,
      statusLabel: P,
      memberSince: q,
      resetForm: A,
      load: B,
      save: y
    } = ae(), C = v(() => !!(a.value.config || {}).readonly), n = S(!1), V = v(() => {
      const g = d.value?.full_name?.trim();
      return g ? g.split(/\s+/).map((r) => r[0]).join("").toUpperCase().slice(0, 2) : (d.value?.email || "?").charAt(0).toUpperCase();
    });
    function E() {
      C.value || !d.value || (A(), n.value = !0);
    }
    function k() {
      n.value = !1, m.value = "";
    }
    async function h() {
      await y("details", "password") && (n.value = !1);
    }
    const T = S(!0);
    function _() {
      T.value = !1, p("close", void 0);
    }
    function l(g) {
      g.key === "Escape" && (n.value ? k() : _());
    }
    return xe(() => {
      B(), window.addEventListener("keydown", l);
    }), ue(() => {
      window.removeEventListener("keydown", l);
    }), (g, r) => (i(), R(e(me), {
      visible: T.value,
      modal: "",
      header: n.value ? "Edit profile" : "Profile",
      "dismissable-mask": !0,
      "close-on-escape": !1,
      style: { width: "460px", maxWidth: "calc(100vw - 48px)" },
      "aria-label": "Profile",
      class: "kxp-dialog",
      "onUpdate:visible": _
    }, {
      default: N(() => [
        e(f) ? (i(), c("div", He, [
          z(e(L), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          r[4] || (r[4] = j(" Loading…", -1))
        ])) : e(u) ? (i(), c("div", Ge, [
          z(e(L), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          j(" " + x(e(u)), 1)
        ])) : e(d) ? (i(), c("div", Je, [
          t("div", Qe, [
            t("span", Xe, x(V.value), 1),
            t("div", Ze, [
              t("div", et, x(e(F)), 1),
              t("div", tt, x(e(d).email), 1)
            ]),
            t("span", {
              class: Y(["kxp-role", e(d).is_admin && "kxp-role-admin"])
            }, x(e(M)), 3)
          ]),
          n.value ? (i(), c(W, { key: 1 }, [
            t("div", pt, [
              t("label", ct, [
                r[11] || (r[11] = t("span", { class: "kxp-label" }, "Full name", -1)),
                O(t("input", {
                  "onUpdate:modelValue": r[0] || (r[0] = (U) => e(w).full_name = U),
                  class: "kxp-input",
                  readonly: e(s),
                  type: "text",
                  placeholder: "Your name"
                }, null, 8, xt), [
                  [K, e(w).full_name]
                ])
              ]),
              t("label", ut, [
                r[12] || (r[12] = t("span", { class: "kxp-label" }, "Email", -1)),
                t("input", {
                  value: e(d).email,
                  class: "kxp-input",
                  type: "email",
                  disabled: ""
                }, null, 8, kt),
                r[13] || (r[13] = t("span", { class: "kxp-hint" }, "Email is managed by an administrator.", -1))
              ]),
              r[17] || (r[17] = t("div", { class: "kxp-divider" }, [
                t("span", null, "Change password")
              ], -1)),
              e(d).current_password_required ? (i(), c("label", gt, [
                r[14] || (r[14] = t("span", { class: "kxp-label" }, "Current password", -1)),
                O(t("input", {
                  "onUpdate:modelValue": r[1] || (r[1] = (U) => e(w).current = U),
                  class: "kxp-input",
                  readonly: e(s),
                  type: "password",
                  autocomplete: "current-password",
                  placeholder: "Required to set a new password"
                }, null, 8, mt), [
                  [K, e(w).current]
                ])
              ])) : $("", !0),
              t("label", bt, [
                r[15] || (r[15] = t("span", { class: "kxp-label" }, "New password", -1)),
                O(t("input", {
                  "onUpdate:modelValue": r[2] || (r[2] = (U) => e(w).password = U),
                  class: "kxp-input",
                  readonly: e(s),
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Leave blank to keep current"
                }, null, 8, ht), [
                  [K, e(w).password]
                ])
              ]),
              t("label", vt, [
                r[16] || (r[16] = t("span", { class: "kxp-label" }, "Confirm password", -1)),
                O(t("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (U) => e(w).confirm = U),
                  class: "kxp-input",
                  readonly: e(s),
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Re-enter new password"
                }, null, 8, ft), [
                  [K, e(w).confirm]
                ])
              ])
            ]),
            e(m) ? (i(), c("div", wt, x(e(m)), 1)) : $("", !0),
            t("div", yt, [
              t("button", {
                class: "kxp-btn kxp-btn-ghost",
                disabled: e(b),
                onClick: k
              }, "Cancel", 8, _t),
              t("button", {
                class: "kxp-btn kxp-btn-primary",
                disabled: e(b),
                onClick: h
              }, [
                z(e(L), {
                  icon: e(b) ? "tabler:loader-2" : "tabler:check",
                  class: Y(e(b) && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                r[18] || (r[18] = j(" Save changes ", -1))
              ], 8, zt)
            ])
          ], 64)) : (i(), c(W, { key: 0 }, [
            t("dl", rt, [
              t("div", ot, [
                r[5] || (r[5] = t("dt", null, "Full name", -1)),
                t("dd", null, x(e(d).full_name || "—"), 1)
              ]),
              t("div", at, [
                r[6] || (r[6] = t("dt", null, "Email", -1)),
                t("dd", null, x(e(d).email), 1)
              ]),
              t("div", nt, [
                r[7] || (r[7] = t("dt", null, "Role", -1)),
                t("dd", null, x(e(M)), 1)
              ]),
              e(d).status ? (i(), c("div", it, [
                r[8] || (r[8] = t("dt", null, "Status", -1)),
                t("dd", st, x(e(P)), 1)
              ])) : $("", !0),
              e(q) ? (i(), c("div", lt, [
                r[9] || (r[9] = t("dt", null, "Member since", -1)),
                t("dd", null, x(e(q)), 1)
              ])) : $("", !0)
            ]),
            t("div", dt, [
              t("button", {
                class: "kxp-btn kxp-btn-ghost",
                onClick: _
              }, "Close"),
              C.value ? $("", !0) : (i(), c("button", {
                key: 0,
                class: "kxp-btn kxp-btn-primary",
                onClick: E
              }, [
                z(e(L), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                r[10] || (r[10] = j(" Edit profile ", -1))
              ]))
            ])
          ], 64))
        ])) : $("", !0)
      ]),
      _: 1
    }, 8, ["visible", "header"]));
  }
}), Ct = /* @__PURE__ */ I({
  __name: "profile",
  setup(o) {
    const a = !!ee().value.basePath;
    return (p, d) => a ? (i(), R(De, { key: 0 })) : (i(), R($t, { key: 1 }));
  }
}), Et = `:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-primary-darkest: 0;--kx-primary-lightest: .132;--kx-ink-primary: var(--p-primary-color);--kx-tint-ground: var(--p-content-background);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@supports (color: color(from red xyz-d65 calc(x*min(1,1 / max(y,.1))) y z)){:host,:root{--kx-ink-primary: color(from var(--p-primary-color) xyz-d65 calc(.9505 - ((.9505 - (x*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1 - ((1 - (y*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1.0891 - ((1.0891 - (z*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) )}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}.spin{animation:kx-spin 1s linear infinite}@keyframes kx-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spin{animation:none}}input:where([type=checkbox]:not([role=switch])){appearance:none;-webkit-appearance:none;box-sizing:border-box;display:inline-grid;place-content:center;flex:none;vertical-align:middle;width:18px;height:18px;margin:0;padding:0;cursor:pointer;border:1px solid color-mix(in srgb,var(--p-content-border-color) 50%,var(--p-text-color) 50%);border-radius:var(--kx-radius-6);background:var(--p-content-background);transition:border-color .15s,background-color .15s,opacity .15s}input:where([type=checkbox]:not([role=switch])):before{content:"";width:5px;height:9px;margin-top:-2px;border:solid var(--p-button-primary-color);border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);transition:transform .12s ease-out}input:where([type=checkbox]:not([role=switch]):hover:not(:disabled)){border-color:var(--p-primary-color)}input:where([type=checkbox]:not([role=switch]):checked){border-color:var(--p-primary-color);background:var(--p-primary-color)}input:where([type=checkbox]:not([role=switch]):checked):before{transform:rotate(45deg) scale(1)}input:where([type=checkbox]:not([role=switch]):focus-visible){outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset)}input:where([type=checkbox]:not([role=switch]):disabled){opacity:.55}input:where([type=checkbox]:not([role=switch])):disabled{cursor:not-allowed}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--kx-ink-primary);background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground))}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));border-color:color-mix(in srgb,var(--p-primary-color) 55%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950));border-color:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950))}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary)}.kx-btn-quiet{background:transparent;color:var(--kx-ink-danger);border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--kx-ink-primary);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx:focus{outline:none}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:var(--kx-ink-danger)}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--kx-ink-primary);background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground))}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-settings-group{display:flex;flex-direction:column;min-width:0}.kx-settings-group-head{display:flex;align-items:center;gap:8px;margin:0 0 8px 2px}.kx-settings-group-title{margin:0;font-size:11px;font-weight:700;line-height:1.4;letter-spacing:.5px;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-settings-group-count{padding:2px 7px;border-radius:999px;font-size:10px;font-weight:600;line-height:1;background:color-mix(in srgb,var(--p-text-color) 10%,transparent);color:var(--p-text-muted-color)}.kx-settings-group-list{min-width:0;overflow:hidden;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-settings-item{border-bottom:1px solid var(--p-content-border-color)}.kx-settings-item:last-child{border-bottom:none}.kx-settings-item-head{display:flex;align-items:center;gap:12px 24px;padding:16px}.kx-settings-item-main{flex:1 1 auto;min-width:0}.kx-settings-item-line{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;min-width:0}.kx-settings-item-title{margin:0;font-size:14px;font-weight:600;line-height:1.4;color:var(--p-text-color);overflow-wrap:anywhere}.kx-settings-item-desc{margin:3px 0 0;font-size:12px;line-height:1.45;color:var(--p-text-muted-color)}.kx-settings-item-meta{margin:6px 0 0;font-size:12px;line-height:1.45;color:var(--p-text-muted-color)}.kx-settings-item-actions{display:flex;flex:0 0 auto;align-items:center;gap:12px;margin-inline-start:auto}.kx-settings-item-expand{display:inline-flex;align-items:center;gap:4px;height:32px;padding:0 8px 0 10px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:500;cursor:pointer;transition:background-color .15s,color .15s}.kx-settings-item-expand:hover{background:color-mix(in srgb,var(--p-text-color) 6%,transparent);color:var(--p-text-color)}.kx-settings-item-expand:focus-visible{outline:2px solid var(--p-primary-color);outline-offset:var(--p-focus-ring-offset)}.kx-settings-item-expand>svg{width:16px;height:16px;transition:transform .2s ease}.kx-settings-item-expand[aria-expanded=true]{color:var(--p-text-color)}.kx-settings-item-expand[aria-expanded=true]>svg{transform:rotate(180deg)}.kx-settings-item-body{display:flex;flex-direction:column;gap:16px;padding:16px;border-top:1px solid var(--p-content-border-color)}.kx-settings-item-motion-enter-active,.kx-settings-item-motion-leave-active{display:grid;grid-template-rows:1fr;overflow:hidden;transition:grid-template-rows var(--p-form-field-transition-duration, .2s) ease-in-out}.kx-settings-item-motion-enter-from,.kx-settings-item-motion-leave-to{grid-template-rows:0fr}.kx-settings-item-clip{min-height:0;overflow:hidden}.kx-settings-item-panel:not(.kx-settings-item-motion-enter-active):not(.kx-settings-item-motion-leave-active)>.kx-settings-item-clip{overflow:visible}@media(max-width:640px){.kx-settings-item-head,.kx-settings-item-body{padding:14px}.kx-settings-item-head{gap:12px 16px}.kx-settings-item-actions{gap:8px}.kx-settings-item-expand{width:32px;padding:0;justify-content:center}.kx-settings-item-expand>span{display:none}}@media(prefers-reduced-motion:reduce){.kx-settings-item-expand,.kx-settings-item-expand>svg,.kx-settings-item-motion-enter-active,.kx-settings-item-motion-leave-active{transition:none}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;font-family:Inter,system-ui,sans-serif;color:var(--p-text-color)}:host *,:host *:before,:host *:after{box-sizing:border-box}.kxp-state{display:flex;align-items:center;justify-content:center;gap:8px;padding:40px 16px;color:var(--p-text-muted-color);font-size:13px}.kxp-state-err{color:var(--kx-ink-danger)}.kxp-body{display:flex;flex-direction:column;gap:16px}.kxp-id{display:flex;align-items:center;gap:12px}.kxp-avatar{width:48px;height:48px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary)}.kxp-id-text{min-width:0;flex:1}.kxp-name{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxp-email{font-size:12.5px;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxp-role{flex:none;font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 8%,transparent);color:var(--p-text-muted-color)}.kxp-role-admin{background:color-mix(in srgb,var(--p-primary-color) 13%,var(--kx-tint-ground));color:var(--kx-ink-primary)}.kxp-fields{margin:0;display:flex;flex-direction:column;gap:2px}.kxp-field{display:flex;align-items:baseline;gap:12px;padding:9px 0;border-bottom:1px solid color-mix(in srgb,var(--p-content-border-color) 60%,transparent)}.kxp-field:last-child{border-bottom:none}.kxp-field dt{flex:none;width:110px;font-size:12.5px;color:var(--p-text-muted-color)}.kxp-field dd{margin:0;flex:1;min-width:0;font-size:13.5px;color:var(--p-text-color);word-break:break-word}.kxp-cap{text-transform:capitalize}.kxp-form{display:flex;flex-direction:column;gap:12px}.kxp-input-group{display:flex;flex-direction:column;gap:5px}.kxp-label{font-size:12.5px;font-weight:600;color:var(--p-text-color)}.kxp-input{width:100%;height:36px;padding:0 11px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:8px;outline:none;transition:border-color .15s,box-shadow .15s}.kxp-input:disabled{opacity:.6;cursor:not-allowed}.kxp-hint{font-size:11.5px;color:var(--p-text-muted-color)}.kxp-divider{display:flex;align-items:center;gap:10px;margin:4px 0 0;color:var(--p-text-muted-color);font-size:11.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}.kxp-divider:before,.kxp-divider:after{content:"";flex:1;height:1px;background:var(--p-content-border-color)}.kxp-err{padding:9px 12px;border-radius:8px;font-size:12.5px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kxp-foot{display:flex;justify-content:flex-end;gap:8px;padding-top:4px}.kxp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px;border-radius:8px;border:1px solid transparent;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:filter .15s,background .15s,opacity .15s}.kxp-btn:disabled{opacity:.55;cursor:default}.kxp-btn svg{width:15px;height:15px}.kxp-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color)}.kxp-btn-primary:hover:not(:disabled){filter:brightness(1.05)}.kxp-btn-ghost{background:transparent;border-color:var(--p-content-border-color);color:var(--p-text-color)}.kxp-btn-ghost:hover:not(:disabled){background:color-mix(in srgb,var(--p-text-color) 8%,transparent)}:host([base-path]),:host([base-path])>div{height:100%;min-height:0}.kxp-page{height:100%;overflow-y:auto;padding:18px var(--kickside-system-surface-gutter, 24px) 28px;font-family:var(--kx-font-body);font-size:13px;line-height:1.5}.kxp-cards{display:flex;flex-direction:column;gap:24px;max-width:var(--kx-reading-measure)}.kxp-line{display:grid;grid-template-columns:200px minmax(0,1fr);align-items:center;gap:4px 24px;min-height:46px;padding:8px 16px;border-bottom:1px solid var(--p-content-border-color)}.kxp-line>label,.kxp-key{font-weight:600}.kxp-value{min-width:0;overflow-wrap:anywhere}.kxp-value>.kxp-hint{margin:2px 0 0;font-size:12px;line-height:1.45}.kxp-control{max-width:420px}.kxp-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 16px}.kxp-error{flex:1;margin:0;font-size:12.5px;color:var(--kx-ink-danger)}@media(max-width:767px){.kxp-page{padding-block:16px 24px}.kxp-line{grid-template-columns:minmax(0,1fr);padding:12px 14px}.kxp-control{max-width:none}.kxp-actions{padding-inline:14px}}`, St = {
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
class ne extends se {
  static get wippyConfig() {
    return {
      propsSchema: St,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Et
    };
  }
  static get vueConfig() {
    return { rootComponent: Ct, plugins: [le] };
  }
}
async function qt() {
  return ne;
}
be(import.meta.url, ne);
export {
  qt as webComponent
};
//# sourceMappingURL=profile.js.map
