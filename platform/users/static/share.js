import { u as lr, a as dr, W as ur, P as vr } from "./wc-runtime-Bo5yC9Bh.js";
import { defineComponent as xr, computed as Y, ref as l, useId as gr, watch as G, onMounted as mr, openBlock as t, createBlock as H, unref as v, withKeys as hr, withModifiers as U, withCtx as J, createElementVNode as n, createVNode as f, normalizeClass as N, createTextVNode as E, createElementBlock as p, Fragment as L, renderList as V, toDisplayString as x, createCommentVNode as b, nextTick as fr } from "vue";
import { Icon as k } from "@iconify/vue";
import { api as B, host as K, define as br } from "@wippy-fe/proxy";
import { s as kr, e as wr } from "./errMsg-_IkyNJO0.js";
import { _ as yr, r as _r } from "./PrincipalPicker.vue_vue_type_script_setup_true_lang-CoSxbp_M.js";
const zr = { class: "kxs-head-text" }, Cr = { class: "kxs-title" }, jr = { key: 0 }, Sr = { class: "kxs" }, Er = { class: "kxs-pick" }, Mr = ["disabled"], Nr = ["aria-pressed", "aria-describedby", "onClick"], Pr = ["id"], $r = {
  key: 1,
  class: "kxs-err"
}, Ir = {
  key: 2,
  class: "kxs-err"
}, Rr = {
  key: 3,
  class: "kxs-loading"
}, Ar = {
  key: 4,
  class: "kxs-empty"
}, Ur = {
  key: 5,
  class: "kxs-list"
}, Lr = { class: "kxs-row-text" }, Vr = { class: "kxs-row-name" }, Br = ["title"], Kr = {
  key: 0,
  class: "kxs-id"
}, Or = {
  key: 0,
  class: "kxs-owner"
}, Tr = {
  key: 0,
  class: "kxs-row-sub"
}, Dr = { class: "kxs-caps" }, Fr = ["disabled", "title", "aria-pressed", "aria-describedby", "onClick"], Wr = ["aria-label", "onClick"], qr = {
  key: 1,
  class: "kxs-icon-btn kxs-icon-locked",
  title: "The owner can't be removed"
}, Yr = /* @__PURE__ */ xr({
  __name: "share",
  setup(X) {
    const Z = lr(), O = dr();
    function rr(r) {
      return r === "group" ? "Unknown group" : "Unknown user";
    }
    const g = Y(() => Z.value.config || {}), w = l([]), C = l(""), P = Y(() => w.value.find((r) => r.key === "admin")?.bit ?? 8), ar = gr();
    function $(r) {
      return r.description ? `${ar}-permission-${r.bit}` : void 0;
    }
    function m(r, a) {
      return (r & a) === a;
    }
    function T(r, a) {
      return r ^ a;
    }
    function or(r) {
      return m(r.access_mask, P.value) ? z.value.filter((a) => m(a.access_mask, P.value)).length <= 1 : !1;
    }
    const I = l(!1), y = l(""), z = l([]);
    function er(r) {
      return r.includes(":") && !r.includes("@");
    }
    function R(r, a) {
      if (r && typeof r == "object") {
        const o = r;
        o.response?.status === 401 && K.handleError?.("auth-expired", o);
      }
      return wr(r, a);
    }
    async function tr() {
      C.value = "";
      try {
        const { data: r } = await B.get("/api/v1/components/access-model");
        if (r?.success && Array.isArray(r.capabilities) && r.capabilities.length) {
          w.value = r.capabilities;
          return;
        }
        w.value = [], C.value = "could not load permissions";
      } catch (r) {
        w.value = [], C.value = R(r, "could not load permissions");
      }
    }
    async function D() {
      const r = g.value.access_url;
      if (!r) {
        z.value = [];
        return;
      }
      I.value = !0, y.value = "";
      try {
        const { data: a } = await B.get(r), o = a?.success ? a.access || [] : [], i = a?.owner, s = o.map((e) => {
          const u = e.subject_id || e.user_id || e.id, c = e.subject_type || (er(u) ? "group" : "user");
          return { id: u, type: c, label: e.full_name || e.email || "", sublabel: e.email || "", access_mask: Number(e.access_mask) || 0, owner: e.owner === !0 || !!i && u === i, resolved: !0 };
        }), h = s.filter((e) => !e.label);
        if (h.length)
          try {
            const e = await _r(h.map((c) => ({ type: c.type, id: c.id }))), u = new Map(e.map((c) => [c.id, c]));
            for (const c of s)
              if (!c.label) {
                const q = u.get(c.id);
                c.label = q?.label || "", c.sublabel = c.sublabel || q?.sublabel || "";
              }
          } catch {
          }
        for (const e of s)
          e.label || (e.label = rr(e.type), e.resolved = !1);
        s.sort((e, u) => Number(u.owner) - Number(e.owner) || u.access_mask - e.access_mask || e.label.localeCompare(u.label)), z.value = s;
      } catch (a) {
        z.value = [], y.value = R(a, "could not load access");
      } finally {
        I.value = !1;
      }
    }
    const j = l(!0), M = l(!1);
    G(j, (r) => {
      r || O("close", void 0);
    });
    function ir() {
      j.value = !1;
    }
    mr(tr), G(() => g.value.access_url, () => D(), { immediate: !0 });
    const _ = l(null), d = l(1), S = l(!1), F = l(0);
    function pr(r) {
      _.value = { ...r };
    }
    function nr(r) {
      d.value = T(d.value, r);
    }
    async function A(r, a, o, i) {
      const s = g.value.share_url;
      if (!s) return !1;
      y.value = "";
      try {
        const h = i ? { subject_id: r, subject_type: a, action: "revoke" } : { subject_id: r, subject_type: a, access_mask: o }, { data: e } = await B.post(s, h);
        if (!e?.success) throw new Error(e?.error || "failed");
        return await D(), O("changed", { resource_id: g.value.resource_id }), !0;
      } catch (h) {
        return y.value = R(h, "change failed"), !1;
      }
    }
    async function cr() {
      if (!_.value || d.value === 0) return;
      S.value = !0;
      const r = _.value.label;
      await A(_.value.id, _.value.type, d.value) && (K.toast?.({ severity: "success", summary: "Shared", detail: r }), _.value = null, F.value += 1, d.value = 1), S.value = !1;
    }
    async function sr(r, a) {
      if (r.owner) return;
      if (m(r.access_mask, a) && a === P.value && or(r)) {
        y.value = "At least one admin is required.";
        return;
      }
      const i = T(r.access_mask, a);
      if (i === 0) {
        await W(r);
        return;
      }
      await A(r.id, r.type, i);
    }
    async function W(r) {
      const { share_url: a, resource_id: o, title: i } = g.value;
      if (r.owner || !a) return;
      const s = i?.trim() || o, h = s ? `“${s}”` : "this resource";
      M.value = !0;
      try {
        await fr(), await K.confirm({
          header: "Remove access",
          message: `Remove ${r.label}’s access to ${h}?`,
          acceptLabel: "Remove access",
          rejectLabel: "Cancel",
          acceptClass: "p-button-danger kxs-revoke-accept",
          defaultFocus: "reject"
        }) && j.value && g.value.share_url === a && await A(r.id, r.type, 0, !0);
      } finally {
        M.value = !1;
      }
    }
    return (r, a) => (t(), H(v(kr), {
      visible: j.value,
      "onUpdate:visible": a[2] || (a[2] = (o) => j.value = o),
      modal: "",
      "dismissable-mask": !0,
      "close-on-escape": !1,
      "append-to": M.value ? "self" : "body",
      "auto-z-index": !M.value,
      style: { width: "560px", maxWidth: "calc(100vw - 48px)" },
      "aria-label": "Share",
      class: "kxs-dialog",
      onKeydown: hr(U(ir, ["stop"]), ["esc"])
    }, {
      header: J(() => [
        f(v(k), {
          icon: "tabler:user-share",
          class: "kxs-head-ico",
          "aria-hidden": "true"
        }),
        n("div", zr, [
          n("div", Cr, [
            a[3] || (a[3] = E("Share", -1)),
            g.value.title ? (t(), p("span", jr, " · " + x(g.value.title), 1)) : b("", !0)
          ]),
          a[4] || (a[4] = n("div", { class: "kxs-sub" }, "Choose people or groups and exactly what they can do.", -1))
        ])
      ]),
      default: J(() => [
        n("div", Sr, [
          n("div", {
            class: "kxs-add",
            onClick: a[0] || (a[0] = U(() => {
            }, ["stop"]))
          }, [
            n("div", Er, [
              (t(), H(yr, {
                key: F.value,
                kinds: "user,group",
                onChange: pr
              }))
            ]),
            n("button", {
              class: "kxs-btn kxs-btn-primary",
              disabled: !_.value || d.value === 0 || S.value,
              onClick: cr
            }, [
              f(v(k), {
                icon: S.value ? "tabler:loader-2" : "tabler:plus",
                class: N(S.value && "spin"),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              a[5] || (a[5] = E(" Share ", -1))
            ], 8, Mr)
          ]),
          w.value.length ? (t(), p("div", {
            key: 0,
            class: "kxs-caps-new",
            role: "group",
            "aria-label": "Permissions",
            onClick: a[1] || (a[1] = U(() => {
            }, ["stop"]))
          }, [
            (t(!0), p(L, null, V(w.value, (o) => (t(), p("div", {
              key: o.key,
              class: "kxs-cap-choice"
            }, [
              n("button", {
                type: "button",
                class: N(["kxs-cap", m(d.value, o.bit) && "kxs-cap-on"]),
                "aria-pressed": m(d.value, o.bit),
                "aria-describedby": $(o),
                onClick: (i) => nr(o.bit)
              }, [
                f(v(k), {
                  icon: m(d.value, o.bit) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                n("span", null, x(o.label), 1)
              ], 10, Nr),
              o.description ? (t(), p("span", {
                key: 0,
                id: $(o),
                class: "kxs-cap-description"
              }, x(o.description), 9, Pr)) : b("", !0)
            ]))), 128))
          ])) : b("", !0),
          C.value ? (t(), p("div", $r, x(C.value), 1)) : b("", !0),
          y.value ? (t(), p("div", Ir, x(y.value), 1)) : b("", !0),
          a[8] || (a[8] = n("div", { class: "kxs-list-head" }, "People with access", -1)),
          I.value ? (t(), p("div", Rr, [
            f(v(k), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            a[6] || (a[6] = E(" Loading…", -1))
          ])) : z.value.length ? (t(), p("div", Ur, [
            (t(!0), p(L, null, V(z.value, (o) => (t(), p("div", {
              key: o.type + ":" + o.id,
              class: "kxs-row"
            }, [
              n("span", {
                class: N(["kxs-ava", o.type === "group" && "kxs-ava-group"])
              }, [
                f(v(k), {
                  icon: o.type === "group" ? "tabler:users-group" : "tabler:user",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 2),
              n("div", Lr, [
                n("div", Vr, [
                  n("span", {
                    class: "kxs-row-label",
                    title: o.label
                  }, [
                    E(x(o.label), 1),
                    o.resolved ? b("", !0) : (t(), p("span", Kr, x(o.id), 1))
                  ], 8, Br),
                  o.owner ? (t(), p("span", Or, "Owner")) : b("", !0)
                ]),
                o.sublabel ? (t(), p("span", Tr, x(o.sublabel), 1)) : b("", !0)
              ]),
              n("div", Dr, [
                (t(!0), p(L, null, V(w.value, (i) => (t(), p("button", {
                  key: i.key,
                  type: "button",
                  class: N(["kxs-cap kxs-cap-sm", [m(o.access_mask, i.bit) && "kxs-cap-on", o.owner && "kxs-cap-locked"]]),
                  disabled: o.owner,
                  title: o.owner ? "The owner has full access" : i.description,
                  "aria-pressed": m(o.access_mask, i.bit),
                  "aria-describedby": $(i),
                  onClick: (s) => sr(o, i.bit)
                }, x(i.label), 11, Fr))), 128))
              ]),
              o.owner ? (t(), p("span", qr, [
                f(v(k), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                })
              ])) : (t(), p("button", {
                key: 0,
                class: "kxs-icon-btn",
                title: "Remove access",
                "aria-label": `Remove ${o.label}`,
                onClick: (i) => W(o)
              }, [
                f(v(k), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ], 8, Wr))
            ]))), 128))
          ])) : (t(), p("div", Ar, [
            f(v(k), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            a[7] || (a[7] = E(" Not shared with anyone yet.", -1))
          ]))
        ])
      ]),
      _: 1
    }, 8, ["visible", "append-to", "auto-z-index", "onKeydown"]));
  }
}), Gr = ':host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}.spin{animation:kx-spin 1s linear infinite}@keyframes kx-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spin{animation:none}}.anchored-panel{position:fixed;min-width:0;overflow:auto}@tailwind base;*,*:before,*:after{box-sizing:border-box}:host(wc-principal-picker)>div:empty,:host(wc-principal-picker)>div:has(>[data-lazy-state]){min-height:36px}.kpp-control{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:6px 10px;border:1px solid var(--p-content-border-color);border-radius:8px;background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kpp-control:hover,.kpp-control.is-open{border-color:var(--p-primary-color)}.kpp-control>svg{width:16px;height:16px;flex:none;color:var(--p-text-muted-color)}.kpp-control>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}.kpp-control .is-placeholder{color:var(--p-text-muted-color)}.kpp-panel{display:flex;flex-direction:column;min-height:0;max-height:var(--anchored-panel-available-height,320px);padding:6px;overflow:hidden;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);box-shadow:0 14px 36px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kpp-search{display:flex;align-items:center;gap:7px;padding:5px 7px;border-bottom:1px solid var(--p-content-border-color)}.kpp-search svg{width:15px;height:15px;flex:none;color:var(--p-text-muted-color)}.kpp-search input{width:100%;min-width:0;border:0;outline:0;padding:6px 2px;color:var(--p-text-color);background:transparent;font:inherit;font-size:13px}.kpp-state{padding:18px;text-align:center;color:var(--p-text-muted-color);font-size:12.5px}.kpp-state.is-error{color:var(--kx-ink-danger)}.kpp-list{display:flex;flex-direction:column;min-height:0;overflow-y:auto}.kpp-row{display:flex;align-items:center;gap:8px;width:100%;padding:8px;border:0;border-radius:8px;background:transparent;color:var(--p-text-color);font:inherit;text-align:left;cursor:pointer}.kpp-row:hover,.kpp-row.is-active{background:color-mix(in srgb,var(--p-primary-color) 10%,transparent)}.kpp-row.is-selected{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kpp-row>svg{width:16px;height:16px;flex:none;color:var(--p-text-muted-color)}.kpp-copy{display:flex;flex:1;min-width:0;flex-direction:column}.kpp-copy strong,.kpp-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kpp-copy strong{font-size:13px}.kpp-copy small,.kpp-kind{color:var(--p-text-muted-color);font-size:11px}.kpp-kind{flex:none}.kpp-clear{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:4px;padding:8px;border:1px solid var(--p-content-border-color);border-radius:8px;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12px;font-weight:650;cursor:pointer}.kpp-clear:hover,.kpp-clear:focus-visible{color:var(--p-text-color)}.kpp-clear svg{width:14px;height:14px}@media(max-width:360px){.kpp-kind{display:none}.kpp-panel{max-width:calc(100vw - 16px)}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block}.kxs{width:100%;container-type:inline-size;display:flex;flex-direction:column;gap:12px;font-family:Inter,system-ui,sans-serif;color:var(--p-text-color)}.kxs *,.kxs *:before,.kxs *:after{box-sizing:border-box}.kxs-head-text{display:flex;flex-direction:column}.kxs-head-ico{width:22px;height:22px;color:var(--p-primary-color);flex:none;margin-top:1px}.kxs-title{font-size:14px;font-weight:800;letter-spacing:-.01em}.kxs-sub{font-size:12px;color:var(--p-text-muted-color);margin-top:1px}.kxs-add{display:flex;gap:8px;align-items:stretch}.kxs-pick{position:relative;flex:1;min-width:0}.kxs-search{position:relative}.kxs-search-ico{position:absolute;left:9px;top:50%;transform:translateY(-50%);width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kxs-input{width:100%;height:34px;padding:0 10px 0 30px;font-size:13px;background:var(--p-content-background);color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:8px;outline:none;transition:border-color .15s,box-shadow .15s}.kxs-input::placeholder{color:var(--p-text-muted-color)}.kxs-menu{width:100%;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:8px;box-shadow:var(--p-popover-shadow);padding:4px;max-height:240px;overflow-y:auto}.kxs-menu-empty{padding:10px;font-size:12px;color:var(--p-text-muted-color);text-align:center}.kxs-opt{display:flex;align-items:center;gap:9px;width:100%;padding:6px 8px;border:0;background:transparent;border-radius:6px;cursor:pointer;text-align:left}.kxs-opt:hover{background:color-mix(in srgb,var(--p-text-color) 6%,transparent)}.kxs-opt-ava,.kxs-ava{width:28px;height:28px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color)}.kxs-ava svg{width:15px;height:15px}.kxs-ava-group{background:color-mix(in srgb,var(--p-text-color) 10%,transparent);color:var(--p-text-color)}.kxs-caps{display:flex;gap:5px;flex-wrap:wrap;align-items:center}.kxs-caps-new{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,68px),1fr));gap:8px;margin-top:-4px}.kxs-cap-choice{display:grid;align-content:start;gap:4px}.kxs-cap-description{font-size:12px;line-height:1.5;color:var(--p-text-muted-color);overflow-wrap:anywhere}.kxs-cap{height:26px;padding:0 9px;font-size:11.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:4px;white-space:nowrap;background:transparent;color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color);border-radius:6px;transition:background .12s,color .12s,border-color .12s}.kxs-cap svg{width:12px;height:12px}.kxs-cap-choice .kxs-cap{justify-self:start;height:auto;min-height:28px;padding:3px 4px;gap:3px;white-space:normal;overflow-wrap:anywhere;text-align:start}.kxs-cap-choice svg{flex:none}.kxs-cap-choice .kxs-cap span{min-width:0}.kxs-cap:hover:not(:disabled){border-color:var(--p-text-muted-color);color:var(--p-text-color)}.kxs-cap-on{background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);border-color:color-mix(in srgb,var(--p-primary-color) 45%,transparent);color:var(--p-primary-color)}.kxs-cap:not(:disabled):focus-visible{border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow);outline:none}.kxs-cap-sm{height:24px;padding:0 8px;font-size:11px}.kxs-cap-locked,.kxs-cap:disabled{cursor:default;opacity:.85}.kxs-cap-locked.kxs-cap-on{opacity:1}.kxs-owner{flex:none;margin-left:7px;font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);padding:1px 5px;border-radius:6px;vertical-align:middle}.kxs-icon-locked{color:var(--p-text-muted-color);cursor:default}.kxs-icon-locked:hover{background:transparent;color:var(--p-text-muted-color)}.kxs-btn{height:34px;padding:0 13px;font-size:13px;font-weight:700;border-radius:8px;border:1px solid transparent;display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex:none;font-family:Outfit,Inter,sans-serif;transition:background .15s,transform .12s}.kxs-btn svg{width:15px;height:15px}.kxs-btn:disabled{opacity:.5;cursor:not-allowed}.kxs-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color)}.kxs-btn-primary:not(:disabled):hover{background:var(--p-primary-hover-color);transform:translateY(-1px)}.kxs-err{font-size:12px;color:var(--kx-ink-danger);background:color-mix(in srgb,var(--p-danger-500) 8%,transparent);border-radius:6px;padding:6px 9px}.kxs-list-head{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--p-text-muted-color)}.kxs-loading,.kxs-empty{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--p-text-muted-color);padding:8px 0}.kxs-loading svg,.kxs-empty svg{width:15px;height:15px}.kxs-list{display:flex;flex-direction:column;gap:6px}.kxs-row{display:grid;grid-template-columns:auto minmax(11rem,1fr) minmax(0,auto) auto;align-items:center;gap:9px;padding:6px 8px;border-radius:8px;background:color-mix(in srgb,var(--p-text-color) 3.5%,transparent)}.kxs-row-text{display:flex;flex-direction:column;min-width:0}.kxs-row-name{display:flex;align-items:center}.kxs-row-label{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxs-id{font-family:ui-monospace,Menlo,monospace;font-size:11px;font-weight:400;color:var(--p-text-muted-color)}.kxs-row-sub{font-size:11px;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxs-icon-btn{width:28px;height:28px;border-radius:8px;border:0;background:transparent;color:var(--p-text-muted-color);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:none;transition:background .15s,color .15s}.kxs-icon-btn svg{width:15px;height:15px}.kxs-icon-btn:hover{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}@container (max-width: 27rem){.kxs-add{flex-direction:column}.kxs-pick{flex:none}.kxs-add .kxs-btn{justify-content:center}.kxs-row{grid-template-columns:auto minmax(0,1fr) auto;row-gap:4px}.kxs-row-text{grid-column:2 / -1}.kxs-row>.kxs-caps{grid-column:2}}', Hr = {
  type: "object",
  properties: {
    config: {
      type: "object",
      description: "Share target: { resource_id, access_url, share_url, title }"
    }
  }
};
class Q extends ur {
  static get wippyConfig() {
    return {
      propsSchema: Hr,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Gr
    };
  }
  static get vueConfig() {
    return { rootComponent: Yr, plugins: [vr] };
  }
}
async function oa() {
  return Q;
}
br(import.meta.url, Q);
export {
  oa as webComponent
};
//# sourceMappingURL=share.js.map
