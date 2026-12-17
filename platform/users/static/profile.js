import { u as G, a as J, W as Q, P as X } from "./wc-runtime-Bo5yC9Bh.js";
import { defineComponent as Z, computed as g, ref as d, onMounted as ee, onUnmounted as te, openBlock as i, createBlock as re, unref as u, withCtx as oe, createElementBlock as s, createVNode as h, createTextVNode as b, toDisplayString as l, createElementVNode as t, withDirectives as m, normalizeClass as A, Fragment as L, createCommentVNode as f, vModelText as k } from "vue";
import { s as ae, v as N } from "./index-C-jp7hTE.js";
import { Icon as y } from "@iconify/vue";
import { api as R, host as _, define as ne } from "@wippy-fe/proxy";
import { e as ie } from "./errMsg-CxKGcp1F.js";
import { f as se } from "./datetime--PfqsqnZ.js";
const le = {
  key: 0,
  class: "kxp-state"
}, pe = {
  key: 1,
  class: "kxp-state kxp-state-err"
}, de = {
  key: 2,
  class: "kxp-body"
}, ce = { class: "kxp-id" }, ue = { class: "kxp-avatar" }, xe = { class: "kxp-id-text" }, be = { class: "kxp-name kx-cut" }, me = { class: "kxp-email kx-cut" }, fe = { class: "kxp-fields" }, ve = { class: "kxp-field" }, ge = { class: "kxp-field" }, we = { class: "kxp-field" }, he = {
  key: 0,
  class: "kxp-field"
}, ke = { class: "kxp-cap" }, ye = {
  key: 1,
  class: "kxp-field"
}, _e = { class: "kxp-foot" }, ze = { class: "kxp-form" }, Ce = { class: "kxp-input-group" }, Ee = { class: "kxp-input-group" }, je = ["value"], Se = {
  key: 0,
  class: "kxp-input-group"
}, Me = { class: "kxp-input-group" }, Pe = { class: "kxp-input-group" }, Ue = {
  key: 0,
  class: "kxp-err"
}, Ve = { class: "kxp-foot" }, qe = ["disabled"], Ae = ["disabled"], Le = /* @__PURE__ */ Z({
  __name: "profile",
  setup(D) {
    const F = G(), w = J(), E = g(() => !!(F.value.config || {}).readonly), o = d(null), z = d(!0), v = d(""), c = d(!1), x = d(!1), p = d(""), n = d({ full_name: "", current: "", password: "", confirm: "" }), j = g(() => o.value?.full_name?.trim() || o.value?.email || "Your account"), I = g(() => {
      const r = o.value?.full_name?.trim();
      return r ? r.split(/\s+/).map((e) => e[0]).join("").toUpperCase().slice(0, 2) : (o.value?.email || "?").charAt(0).toUpperCase();
    }), S = g(() => o.value?.is_admin ? "Administrator" : "Member"), B = {
      active: "Active",
      inactive: "Inactive",
      suspended: "Suspended",
      pending: "Pending"
    }, O = g(() => {
      const r = o.value?.status || "";
      return B[r] ?? r;
    }), M = (r) => se(r, { year: "numeric", month: "long", day: "numeric" });
    function P(r, e) {
      if (r && typeof r == "object") {
        const a = r;
        a.response?.status === 401 && _.handleError?.("auth-expired", a);
      }
      return ie(r, e);
    }
    function Y(r) {
      const a = r?.response?.data?.error;
      return a === "current password is incorrect" ? "Current password is incorrect." : a === "current_password is required to change your password" ? (o.value && (o.value.current_password_required = !0), "Enter your current password.") : "";
    }
    async function K() {
      z.value = !0, v.value = "";
      try {
        const { data: r } = await R.get("/api/v1/user/me");
        if (!r?.success || !r.user) throw new Error(r?.error || "could not load profile");
        o.value = {
          full_name: r.user.full_name || "",
          email: r.user.email || "",
          status: r.user.status || "",
          created_at: r.user.created_at ?? null,
          is_admin: !!r.security?.is_admin,
          groups: Array.isArray(r.security?.groups) ? r.security.groups : [],
          current_password_required: r.user.current_password_required !== !1
        }, w("load", void 0);
      } catch (r) {
        v.value = P(r, "could not load profile"), w("error", { message: v.value, error: r });
      } finally {
        z.value = !1;
      }
    }
    function W() {
      E.value || !o.value || (n.value = { full_name: o.value.full_name, current: "", password: "", confirm: "" }, p.value = "", c.value = !0);
    }
    function U() {
      c.value = !1, p.value = "";
    }
    async function H() {
      if (!o.value) return;
      p.value = "";
      const r = n.value.full_name.trim();
      if (!r) {
        p.value = "Name cannot be empty.";
        return;
      }
      if (n.value.password && n.value.password !== n.value.confirm) {
        p.value = "Passwords do not match.";
        return;
      }
      if (n.value.password && o.value.current_password_required && !n.value.current) {
        p.value = "Enter your current password.";
        return;
      }
      const e = {};
      if (r !== o.value.full_name && (e.full_name = r), n.value.password && (e.password = n.value.password, o.value.current_password_required && (e.current_password = n.value.current)), !Object.keys(e).length) {
        c.value = !1;
        return;
      }
      x.value = !0;
      try {
        const { data: a } = await R.put("/api/v1/user/me", e);
        if (!a?.success) throw new Error(a?.error || "save failed");
        e.full_name && (o.value.full_name = e.full_name), c.value = !1, w("updated", { full_name: o.value.full_name }), e.password ? (o.value.current_password_required = !0, _.toast?.({ severity: "success", summary: "Password changed", detail: "Sign in again with your new password." }), _.logout?.()) : _.toast?.({ severity: "success", summary: "Profile updated", detail: j.value });
      } catch (a) {
        p.value = Y(a) || P(a, "save failed");
      } finally {
        x.value = !1;
      }
    }
    const C = d(!0);
    function V() {
      w("close", void 0);
    }
    function $(r) {
      r || V();
    }
    function q(r) {
      r.key === "Escape" && (c.value ? U() : C.value = !1);
    }
    return ee(() => {
      K(), window.addEventListener("keydown", q);
    }), te(() => {
      window.removeEventListener("keydown", q);
    }), (r, e) => (i(), re(u(ae), {
      visible: C.value,
      "onUpdate:visible": [
        e[4] || (e[4] = (a) => C.value = a),
        $
      ],
      modal: "",
      header: c.value ? "Edit profile" : "Profile",
      "dismissable-mask": !0,
      "close-on-escape": !1,
      style: { width: "460px", maxWidth: "calc(100vw - 48px)" },
      "aria-label": "Profile",
      class: "kxp-dialog"
    }, {
      default: oe(() => [
        z.value ? (i(), s("div", le, [
          h(u(y), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          e[5] || (e[5] = b(" Loading…", -1))
        ])) : v.value ? (i(), s("div", pe, [
          h(u(y), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          b(" " + l(v.value), 1)
        ])) : o.value ? (i(), s("div", de, [
          t("div", ce, [
            t("span", ue, l(I.value), 1),
            t("div", xe, [
              m((i(), s("div", be, [
                b(l(j.value), 1)
              ])), [
                [u(N)]
              ]),
              m((i(), s("div", me, [
                b(l(o.value.email), 1)
              ])), [
                [u(N)]
              ])
            ]),
            t("span", {
              class: A(["kxp-role", o.value.is_admin && "kxp-role-admin"])
            }, l(S.value), 3)
          ]),
          c.value ? (i(), s(L, { key: 1 }, [
            t("div", ze, [
              t("label", Ce, [
                e[12] || (e[12] = t("span", { class: "kxp-label" }, "Full name", -1)),
                m(t("input", {
                  "onUpdate:modelValue": e[0] || (e[0] = (a) => n.value.full_name = a),
                  class: "kxp-input",
                  type: "text",
                  placeholder: "Your name"
                }, null, 512), [
                  [k, n.value.full_name]
                ])
              ]),
              t("label", Ee, [
                e[13] || (e[13] = t("span", { class: "kxp-label" }, "Email", -1)),
                t("input", {
                  value: o.value.email,
                  class: "kxp-input",
                  type: "email",
                  disabled: ""
                }, null, 8, je),
                e[14] || (e[14] = t("span", { class: "kxp-hint" }, "Email is managed by an administrator.", -1))
              ]),
              e[18] || (e[18] = t("div", { class: "kxp-divider" }, [
                t("span", null, "Change password")
              ], -1)),
              o.value.current_password_required ? (i(), s("label", Se, [
                e[15] || (e[15] = t("span", { class: "kxp-label" }, "Current password", -1)),
                m(t("input", {
                  "onUpdate:modelValue": e[1] || (e[1] = (a) => n.value.current = a),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "current-password",
                  placeholder: "Required to set a new password"
                }, null, 512), [
                  [k, n.value.current]
                ])
              ])) : f("", !0),
              t("label", Me, [
                e[16] || (e[16] = t("span", { class: "kxp-label" }, "New password", -1)),
                m(t("input", {
                  "onUpdate:modelValue": e[2] || (e[2] = (a) => n.value.password = a),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Leave blank to keep current"
                }, null, 512), [
                  [k, n.value.password]
                ])
              ]),
              t("label", Pe, [
                e[17] || (e[17] = t("span", { class: "kxp-label" }, "Confirm password", -1)),
                m(t("input", {
                  "onUpdate:modelValue": e[3] || (e[3] = (a) => n.value.confirm = a),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Re-enter new password"
                }, null, 512), [
                  [k, n.value.confirm]
                ])
              ])
            ]),
            p.value ? (i(), s("div", Ue, l(p.value), 1)) : f("", !0),
            t("div", Ve, [
              t("button", {
                class: "kx-btn kx-btn-ghost",
                disabled: x.value,
                onClick: U
              }, "Cancel", 8, qe),
              t("button", {
                class: "kx-btn kx-btn-primary",
                disabled: x.value,
                onClick: H
              }, [
                h(u(y), {
                  icon: x.value ? "tabler:loader-2" : "tabler:check",
                  class: A(x.value && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                e[19] || (e[19] = b(" Save changes ", -1))
              ], 8, Ae)
            ])
          ], 64)) : (i(), s(L, { key: 0 }, [
            t("dl", fe, [
              t("div", ve, [
                e[6] || (e[6] = t("dt", null, "Full name", -1)),
                t("dd", null, l(o.value.full_name || "—"), 1)
              ]),
              t("div", ge, [
                e[7] || (e[7] = t("dt", null, "Email", -1)),
                t("dd", null, l(o.value.email), 1)
              ]),
              t("div", we, [
                e[8] || (e[8] = t("dt", null, "Role", -1)),
                t("dd", null, l(S.value), 1)
              ]),
              o.value.status ? (i(), s("div", he, [
                e[9] || (e[9] = t("dt", null, "Status", -1)),
                t("dd", ke, l(O.value), 1)
              ])) : f("", !0),
              M(o.value.created_at) ? (i(), s("div", ye, [
                e[10] || (e[10] = t("dt", null, "Member since", -1)),
                t("dd", null, l(M(o.value.created_at)), 1)
              ])) : f("", !0)
            ]),
            t("div", _e, [
              t("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: V
              }, "Close"),
              E.value ? f("", !0) : (i(), s("button", {
                key: 0,
                class: "kx-btn kx-btn-primary",
                onClick: W
              }, [
                h(u(y), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                e[11] || (e[11] = b(" Edit profile ", -1))
              ]))
            ])
          ], 64))
        ])) : f("", !0)
      ]),
      _: 1
    }, 8, ["visible", "header"]));
  }
}), Ne = '.spin{animation:kx-spin 1s linear infinite}@keyframes kx-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spin{animation:none}}.kx-cut{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-clamp-2{min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}.kx-chipline{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;min-width:0;overflow:hidden}.kx-chipline>*{flex:none;white-space:nowrap}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-500);color:var(--p-danger-contrast-color);border-color:var(--p-danger-500)}.kx-btn-danger:hover:not(:disabled){filter:brightness(1.07)}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1;width:auto;max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;font-family:Inter,system-ui,sans-serif;color:var(--p-text-color)}:host *,:host *:before,:host *:after{box-sizing:border-box}.kxp-state{display:flex;align-items:center;justify-content:center;gap:8px;padding:40px 16px;color:var(--p-text-muted-color);font-size:13px}.kxp-state-err{color:var(--p-danger-600, var(--p-danger-500))}.kxp-body{padding:18px;display:flex;flex-direction:column;gap:16px}.kxp-id{display:flex;align-items:center;gap:12px}.kxp-avatar{width:48px;height:48px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kxp-id-text{min-width:0;flex:1}.kxp-name{font-size:16px;font-weight:700}.kxp-email{font-size:12.5px;color:var(--p-text-muted-color)}.kxp-role{flex:none;font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 8%,transparent);color:var(--p-text-muted-color)}.kxp-role-admin{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kxp-fields{margin:0;display:flex;flex-direction:column;gap:2px}.kxp-field{display:flex;align-items:baseline;gap:12px;padding:9px 0;border-bottom:1px solid color-mix(in srgb,var(--p-content-border-color) 60%,transparent)}.kxp-field:last-child{border-bottom:none}.kxp-field dt{flex:none;width:110px;font-size:12.5px;color:var(--p-text-muted-color)}.kxp-field dd{margin:0;flex:1;min-width:0;font-size:13.5px;color:var(--p-text-color);word-break:break-word}.kxp-cap{text-transform:capitalize}.kxp-form{display:flex;flex-direction:column;gap:12px}.kxp-input-group{display:flex;flex-direction:column;gap:5px}.kxp-label{font-size:12.5px;font-weight:600;color:var(--p-text-color)}.kxp-input{width:100%;height:36px;padding:0 11px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:8px;outline:none;transition:border-color .15s,box-shadow .15s}.kxp-input:disabled{opacity:.6;cursor:not-allowed}.kxp-hint{font-size:11.5px;color:var(--p-text-muted-color)}.kxp-divider{display:flex;align-items:center;gap:10px;margin:4px 0 0;color:var(--p-text-muted-color);font-size:11.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}.kxp-divider:before,.kxp-divider:after{content:"";flex:1;height:1px;background:var(--p-content-border-color)}.kxp-err{padding:9px 12px;border-radius:8px;font-size:12.5px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-600, var(--p-danger-500))}.kxp-foot{display:flex;justify-content:flex-end;gap:8px;padding-top:4px}', Re = {
  type: "object",
  properties: {
    config: {
      type: "object",
      description: "Optional: { readonly } to force the read-only view."
    }
  }
};
class T extends Q {
  static get wippyConfig() {
    return {
      propsSchema: Re,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Ne
    };
  }
  static get vueConfig() {
    return { rootComponent: Le, plugins: [X] };
  }
}
async function Ke() {
  return T;
}
ne(import.meta.url, T);
export {
  Ke as webComponent
};
//# sourceMappingURL=profile.js.map
