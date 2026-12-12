import { u as $, a as G, W as J, P as Q } from "./wc-runtime-Bo5yC9Bh.js";
import { defineComponent as X, computed as m, ref as d, onMounted as Z, onUnmounted as ee, openBlock as i, createBlock as te, unref as x, withCtx as re, createElementBlock as l, createVNode as g, createTextVNode as v, toDisplayString as s, createElementVNode as t, normalizeClass as A, Fragment as L, createCommentVNode as f, withDirectives as k, vModelText as h } from "vue";
import { Icon as y } from "@iconify/vue";
import { api as N, host as _, define as oe } from "@wippy-fe/proxy";
import { s as ae } from "./index-3UmdaoAP.js";
import { e as ne } from "./errMsg-CxKGcp1F.js";
import { f as ie } from "./datetime--PfqsqnZ.js";
const se = {
  key: 0,
  class: "kxp-state"
}, le = {
  key: 1,
  class: "kxp-state kxp-state-err"
}, pe = {
  key: 2,
  class: "kxp-body"
}, de = { class: "kxp-id" }, ue = { class: "kxp-avatar" }, ce = { class: "kxp-id-text" }, fe = { class: "kxp-name" }, we = { class: "kxp-email" }, me = { class: "kxp-fields" }, xe = { class: "kxp-field" }, be = { class: "kxp-field" }, ge = { class: "kxp-field" }, ve = {
  key: 0,
  class: "kxp-field"
}, ke = { class: "kxp-cap" }, he = {
  key: 1,
  class: "kxp-field"
}, ye = { class: "kxp-foot" }, _e = { class: "kxp-form" }, ze = { class: "kxp-input-group" }, Ce = { class: "kxp-input-group" }, Ee = ["value"], je = {
  key: 0,
  class: "kxp-input-group"
}, Se = { class: "kxp-input-group" }, Pe = { class: "kxp-input-group" }, Ue = {
  key: 0,
  class: "kxp-err"
}, Ve = { class: "kxp-foot" }, Me = ["disabled"], qe = ["disabled"], Ae = /* @__PURE__ */ X({
  __name: "profile",
  setup(D) {
    const I = $(), b = G(), E = m(() => !!(I.value.config || {}).readonly), o = d(null), z = d(!0), w = d(""), u = d(!1), c = d(!1), p = d(""), n = d({ full_name: "", current: "", password: "", confirm: "" }), j = m(() => o.value?.full_name?.trim() || o.value?.email || "Your account"), T = m(() => {
      const r = o.value?.full_name?.trim();
      return r ? r.split(/\s+/).map((e) => e[0]).join("").toUpperCase().slice(0, 2) : (o.value?.email || "?").charAt(0).toUpperCase();
    }), S = m(() => o.value?.is_admin ? "Administrator" : "Member"), B = {
      active: "Active",
      inactive: "Inactive",
      suspended: "Suspended",
      pending: "Pending"
    }, F = m(() => {
      const r = o.value?.status || "";
      return B[r] ?? r;
    }), P = (r) => ie(r, { year: "numeric", month: "long", day: "numeric" });
    function U(r, e) {
      if (r && typeof r == "object") {
        const a = r;
        a.response?.status === 401 && _.handleError?.("auth-expired", a);
      }
      return ne(r, e);
    }
    function O(r) {
      const a = r?.response?.data?.error;
      return a === "current password is incorrect" ? "Current password is incorrect." : a === "current_password is required to change your password" ? (o.value && (o.value.current_password_required = !0), "Enter your current password.") : "";
    }
    async function K() {
      z.value = !0, w.value = "";
      try {
        const { data: r } = await N.get("/api/v1/user/me");
        if (!r?.success || !r.user) throw new Error(r?.error || "could not load profile");
        o.value = {
          full_name: r.user.full_name || "",
          email: r.user.email || "",
          status: r.user.status || "",
          created_at: r.user.created_at ?? null,
          is_admin: !!r.security?.is_admin,
          groups: Array.isArray(r.security?.groups) ? r.security.groups : [],
          current_password_required: r.user.current_password_required !== !1
        }, b("load", void 0);
      } catch (r) {
        w.value = U(r, "could not load profile"), b("error", { message: w.value, error: r });
      } finally {
        z.value = !1;
      }
    }
    function W() {
      E.value || !o.value || (n.value = { full_name: o.value.full_name, current: "", password: "", confirm: "" }, p.value = "", u.value = !0);
    }
    function V() {
      u.value = !1, p.value = "";
    }
    async function Y() {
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
        u.value = !1;
        return;
      }
      c.value = !0;
      try {
        const { data: a } = await N.put("/api/v1/user/me", e);
        if (!a?.success) throw new Error(a?.error || "save failed");
        e.full_name && (o.value.full_name = e.full_name), u.value = !1, b("updated", { full_name: o.value.full_name }), e.password ? (o.value.current_password_required = !0, _.toast?.({ severity: "success", summary: "Password changed", detail: "Sign in again with your new password." }), _.logout?.()) : _.toast?.({ severity: "success", summary: "Profile updated", detail: j.value });
      } catch (a) {
        p.value = O(a) || U(a, "save failed");
      } finally {
        c.value = !1;
      }
    }
    const C = d(!0);
    function M() {
      b("close", void 0);
    }
    function H(r) {
      r || M();
    }
    function q(r) {
      r.key === "Escape" && (u.value ? V() : C.value = !1);
    }
    return Z(() => {
      K(), window.addEventListener("keydown", q);
    }), ee(() => {
      window.removeEventListener("keydown", q);
    }), (r, e) => (i(), te(x(ae), {
      visible: C.value,
      "onUpdate:visible": [
        e[4] || (e[4] = (a) => C.value = a),
        H
      ],
      modal: "",
      header: u.value ? "Edit profile" : "Profile",
      "dismissable-mask": !0,
      "close-on-escape": !1,
      style: { width: "460px", maxWidth: "calc(100vw - 48px)" },
      "aria-label": "Profile",
      class: "kxp-dialog"
    }, {
      default: re(() => [
        z.value ? (i(), l("div", se, [
          g(x(y), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          e[5] || (e[5] = v(" Loading…", -1))
        ])) : w.value ? (i(), l("div", le, [
          g(x(y), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          v(" " + s(w.value), 1)
        ])) : o.value ? (i(), l("div", pe, [
          t("div", de, [
            t("span", ue, s(T.value), 1),
            t("div", ce, [
              t("div", fe, s(j.value), 1),
              t("div", we, s(o.value.email), 1)
            ]),
            t("span", {
              class: A(["kxp-role", o.value.is_admin && "kxp-role-admin"])
            }, s(S.value), 3)
          ]),
          u.value ? (i(), l(L, { key: 1 }, [
            t("div", _e, [
              t("label", ze, [
                e[12] || (e[12] = t("span", { class: "kxp-label" }, "Full name", -1)),
                k(t("input", {
                  "onUpdate:modelValue": e[0] || (e[0] = (a) => n.value.full_name = a),
                  class: "kxp-input",
                  type: "text",
                  placeholder: "Your name"
                }, null, 512), [
                  [h, n.value.full_name]
                ])
              ]),
              t("label", Ce, [
                e[13] || (e[13] = t("span", { class: "kxp-label" }, "Email", -1)),
                t("input", {
                  value: o.value.email,
                  class: "kxp-input",
                  type: "email",
                  disabled: ""
                }, null, 8, Ee),
                e[14] || (e[14] = t("span", { class: "kxp-hint" }, "Email is managed by an administrator.", -1))
              ]),
              e[18] || (e[18] = t("div", { class: "kxp-divider" }, [
                t("span", null, "Change password")
              ], -1)),
              o.value.current_password_required ? (i(), l("label", je, [
                e[15] || (e[15] = t("span", { class: "kxp-label" }, "Current password", -1)),
                k(t("input", {
                  "onUpdate:modelValue": e[1] || (e[1] = (a) => n.value.current = a),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "current-password",
                  placeholder: "Required to set a new password"
                }, null, 512), [
                  [h, n.value.current]
                ])
              ])) : f("", !0),
              t("label", Se, [
                e[16] || (e[16] = t("span", { class: "kxp-label" }, "New password", -1)),
                k(t("input", {
                  "onUpdate:modelValue": e[2] || (e[2] = (a) => n.value.password = a),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Leave blank to keep current"
                }, null, 512), [
                  [h, n.value.password]
                ])
              ]),
              t("label", Pe, [
                e[17] || (e[17] = t("span", { class: "kxp-label" }, "Confirm password", -1)),
                k(t("input", {
                  "onUpdate:modelValue": e[3] || (e[3] = (a) => n.value.confirm = a),
                  class: "kxp-input",
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Re-enter new password"
                }, null, 512), [
                  [h, n.value.confirm]
                ])
              ])
            ]),
            p.value ? (i(), l("div", Ue, s(p.value), 1)) : f("", !0),
            t("div", Ve, [
              t("button", {
                class: "kxp-btn kxp-btn-ghost",
                disabled: c.value,
                onClick: V
              }, "Cancel", 8, Me),
              t("button", {
                class: "kxp-btn kxp-btn-primary",
                disabled: c.value,
                onClick: Y
              }, [
                g(x(y), {
                  icon: c.value ? "tabler:loader-2" : "tabler:check",
                  class: A(c.value && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                e[19] || (e[19] = v(" Save changes ", -1))
              ], 8, qe)
            ])
          ], 64)) : (i(), l(L, { key: 0 }, [
            t("dl", me, [
              t("div", xe, [
                e[6] || (e[6] = t("dt", null, "Full name", -1)),
                t("dd", null, s(o.value.full_name || "—"), 1)
              ]),
              t("div", be, [
                e[7] || (e[7] = t("dt", null, "Email", -1)),
                t("dd", null, s(o.value.email), 1)
              ]),
              t("div", ge, [
                e[8] || (e[8] = t("dt", null, "Role", -1)),
                t("dd", null, s(S.value), 1)
              ]),
              o.value.status ? (i(), l("div", ve, [
                e[9] || (e[9] = t("dt", null, "Status", -1)),
                t("dd", ke, s(F.value), 1)
              ])) : f("", !0),
              P(o.value.created_at) ? (i(), l("div", he, [
                e[10] || (e[10] = t("dt", null, "Member since", -1)),
                t("dd", null, s(P(o.value.created_at)), 1)
              ])) : f("", !0)
            ]),
            t("div", ye, [
              t("button", {
                class: "kxp-btn kxp-btn-ghost",
                onClick: M
              }, "Close"),
              E.value ? f("", !0) : (i(), l("button", {
                key: 0,
                class: "kxp-btn kxp-btn-primary",
                onClick: W
              }, [
                g(x(y), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                }),
                e[11] || (e[11] = v(" Edit profile ", -1))
              ]))
            ])
          ], 64))
        ])) : f("", !0)
      ]),
      _: 1
    }, 8, ["visible", "header"]));
  }
}), Le = '.spin{animation:kx-spin 1s linear infinite}@keyframes kx-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spin{animation:none}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;font-family:Inter,system-ui,sans-serif;color:var(--p-text-color)}:host *,:host *:before,:host *:after{box-sizing:border-box}.kxp-state{display:flex;align-items:center;justify-content:center;gap:8px;padding:40px 16px;color:var(--p-text-muted-color);font-size:13px}.kxp-state-err{color:var(--p-danger-600, var(--p-danger-500))}.kxp-body{padding:18px;display:flex;flex-direction:column;gap:16px}.kxp-id{display:flex;align-items:center;gap:12px}.kxp-avatar{width:48px;height:48px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kxp-id-text{min-width:0;flex:1}.kxp-name{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxp-email{font-size:12.5px;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxp-role{flex:none;font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 8%,transparent);color:var(--p-text-muted-color)}.kxp-role-admin{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kxp-fields{margin:0;display:flex;flex-direction:column;gap:2px}.kxp-field{display:flex;align-items:baseline;gap:12px;padding:9px 0;border-bottom:1px solid color-mix(in srgb,var(--p-content-border-color) 60%,transparent)}.kxp-field:last-child{border-bottom:none}.kxp-field dt{flex:none;width:110px;font-size:12.5px;color:var(--p-text-muted-color)}.kxp-field dd{margin:0;flex:1;min-width:0;font-size:13.5px;color:var(--p-text-color);word-break:break-word}.kxp-cap{text-transform:capitalize}.kxp-form{display:flex;flex-direction:column;gap:12px}.kxp-input-group{display:flex;flex-direction:column;gap:5px}.kxp-label{font-size:12.5px;font-weight:600;color:var(--p-text-color)}.kxp-input{width:100%;height:36px;padding:0 11px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:8px;outline:none;transition:border-color .15s,box-shadow .15s}.kxp-input:disabled{opacity:.6;cursor:not-allowed}.kxp-hint{font-size:11.5px;color:var(--p-text-muted-color)}.kxp-divider{display:flex;align-items:center;gap:10px;margin:4px 0 0;color:var(--p-text-muted-color);font-size:11.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}.kxp-divider:before,.kxp-divider:after{content:"";flex:1;height:1px;background:var(--p-content-border-color)}.kxp-err{padding:9px 12px;border-radius:8px;font-size:12.5px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-600, var(--p-danger-500))}.kxp-foot{display:flex;justify-content:flex-end;gap:8px;padding-top:4px}.kxp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px;border-radius:8px;border:1px solid transparent;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:filter .15s,background .15s,opacity .15s}.kxp-btn:disabled{opacity:.55;cursor:default}.kxp-btn svg{width:15px;height:15px}.kxp-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color)}.kxp-btn-primary:hover:not(:disabled){filter:brightness(1.05)}.kxp-btn-ghost{background:transparent;border-color:var(--p-content-border-color);color:var(--p-text-color)}.kxp-btn-ghost:hover:not(:disabled){background:color-mix(in srgb,var(--p-text-color) 8%,transparent)}', Ne = {
  type: "object",
  properties: {
    config: {
      type: "object",
      description: "Optional: { readonly } to force the read-only view."
    }
  }
};
class R extends J {
  static get wippyConfig() {
    return {
      propsSchema: Ne,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Le
    };
  }
  static get vueConfig() {
    return { rootComponent: Ae, plugins: [Q] };
  }
}
async function Ke() {
  return R;
}
oe(import.meta.url, R);
export {
  Ke as webComponent
};
//# sourceMappingURL=profile.js.map
