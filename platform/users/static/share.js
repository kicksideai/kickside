import { u as dr, a as xr, W as ur, P as vr } from "./wc-runtime-Bo5yC9Bh.js";
import { defineComponent as gr, computed as J, ref as l, useId as mr, watch as Q, onMounted as hr, openBlock as t, createBlock as B, unref as m, withKeys as br, withModifiers as X, withCtx as Y, createElementVNode as i, createVNode as z, normalizeClass as E, createTextVNode as M, createElementBlock as n, Fragment as N, renderList as L, createCommentVNode as d, toDisplayString as x, nextTick as fr } from "vue";
import { Icon as k } from "@iconify/vue";
import { api as V, host as K, define as kr } from "@wippy-fe/proxy";
import { s as wr, e as yr } from "./errMsg-_IkyNJO0.js";
import { _ as _r, r as zr } from "./PrincipalPicker.vue_vue_type_script_setup_true_lang-CoSxbp_M.js";
const Cr = {
  class: "kxs-head-ico",
  "aria-hidden": "true"
}, jr = { class: "kxs-head-text" }, Sr = { class: "kxs-title" }, Er = ["title"], Mr = { class: "kxs" }, Pr = { class: "kxs-add" }, $r = { class: "kxs-pick" }, Nr = ["disabled"], Ir = {
  key: 0,
  class: "kxs-caps-new",
  role: "group",
  "aria-label": "Permissions"
}, Rr = ["aria-pressed", "aria-labelledby", "aria-describedby", "onClick"], Ar = {
  class: "kxs-cap-check",
  "aria-hidden": "true"
}, Ur = { class: "kxs-cap-copy" }, Br = ["id"], Lr = ["id"], Vr = {
  key: 0,
  class: "kxs-err",
  role: "alert"
}, Kr = {
  key: 1,
  class: "kxs-err",
  role: "alert"
}, Or = { class: "kxs-section" }, Tr = { class: "kxs-section-head" }, Dr = {
  key: 0,
  class: "kxs-list-count"
}, Fr = {
  key: 0,
  class: "kxs-loading"
}, Wr = {
  key: 1,
  class: "kxs-empty"
}, qr = {
  key: 2,
  class: "kxs-list"
}, Gr = { class: "kxs-row-text" }, Hr = { class: "kxs-row-name" }, Jr = ["title"], Qr = {
  key: 0,
  class: "kxs-id"
}, Xr = {
  key: 0,
  class: "kxs-owner"
}, Yr = ["title"], Zr = { class: "kxs-caps" }, ro = ["disabled", "title", "aria-pressed", "aria-describedby", "onClick"], oo = ["aria-label", "onClick"], ao = {
  key: 1,
  class: "kxs-icon-btn kxs-icon-locked",
  title: "The owner can't be removed"
}, eo = /* @__PURE__ */ gr({
  __name: "share",
  setup(rr) {
    const or = dr(), O = xr();
    function ar(r) {
      return r === "group" ? "Unknown group" : "Unknown user";
    }
    const u = J(() => or.value.config || {}), w = l([]), C = l(""), I = J(() => w.value.find((r) => r.key === "admin")?.bit ?? 8), T = mr();
    function D(r) {
      return `${T}-label-${r.bit}`;
    }
    function R(r) {
      return r.description ? `${T}-permission-${r.bit}` : void 0;
    }
    function h(r, a) {
      return (r & a) === a;
    }
    function F(r, a) {
      return r ^ a;
    }
    function er(r) {
      return h(r.access_mask, I.value) ? b.value.filter((a) => h(a.access_mask, I.value)).length <= 1 : !1;
    }
    const P = l(!1), y = l(""), b = l([]);
    function tr(r) {
      return r.includes(":") && !r.includes("@");
    }
    function A(r, a) {
      if (r && typeof r == "object") {
        const o = r;
        o.response?.status === 401 && K.handleError?.("auth-expired", o);
      }
      return yr(r, a);
    }
    async function ir() {
      C.value = "";
      try {
        const { data: r } = await V.get("/api/v1/components/access-model");
        if (r?.success && Array.isArray(r.capabilities) && r.capabilities.length) {
          w.value = r.capabilities;
          return;
        }
        w.value = [], C.value = "could not load permissions";
      } catch (r) {
        w.value = [], C.value = A(r, "could not load permissions");
      }
    }
    async function W() {
      const r = u.value.access_url;
      if (!r) {
        b.value = [];
        return;
      }
      P.value = !0, y.value = "";
      try {
        const { data: a } = await V.get(r), o = a?.success ? a.access || [] : [], p = a?.owner, s = o.map((e) => {
          const g = e.subject_id || e.user_id || e.id, c = e.subject_type || (tr(g) ? "group" : "user");
          return { id: g, type: c, label: e.full_name || e.email || "", sublabel: e.email || "", access_mask: Number(e.access_mask) || 0, owner: e.owner === !0 || !!p && g === p, resolved: !0 };
        }), f = s.filter((e) => !e.label);
        if (f.length)
          try {
            const e = await zr(f.map((c) => ({ type: c.type, id: c.id }))), g = new Map(e.map((c) => [c.id, c]));
            for (const c of s)
              if (!c.label) {
                const H = g.get(c.id);
                c.label = H?.label || "", c.sublabel = c.sublabel || H?.sublabel || "";
              }
          } catch {
          }
        for (const e of s)
          e.label || (e.label = ar(e.type), e.resolved = !1);
        s.sort((e, g) => Number(g.owner) - Number(e.owner) || g.access_mask - e.access_mask || e.label.localeCompare(g.label)), b.value = s;
      } catch (a) {
        b.value = [], y.value = A(a, "could not load access");
      } finally {
        P.value = !1;
      }
    }
    const j = l(!0), $ = l(!1);
    Q(j, (r) => {
      r || O("close", void 0);
    });
    function nr() {
      j.value = !1;
    }
    hr(ir), Q(() => u.value.access_url, () => W(), { immediate: !0 });
    const _ = l(null), v = l(1), S = l(!1), q = l(0);
    function pr(r) {
      _.value = { ...r };
    }
    function cr(r) {
      v.value = F(v.value, r);
    }
    async function U(r, a, o, p) {
      const s = u.value.share_url;
      if (!s) return !1;
      y.value = "";
      try {
        const f = p ? { subject_id: r, subject_type: a, action: "revoke" } : { subject_id: r, subject_type: a, access_mask: o }, { data: e } = await V.post(s, f);
        if (!e?.success) throw new Error(e?.error || "failed");
        return await W(), O("changed", { resource_id: u.value.resource_id }), !0;
      } catch (f) {
        return y.value = A(f, "change failed"), !1;
      }
    }
    async function sr() {
      if (!_.value || v.value === 0) return;
      S.value = !0;
      const r = _.value.label;
      await U(_.value.id, _.value.type, v.value) && (K.toast?.({ severity: "success", summary: "Shared", detail: r }), _.value = null, q.value += 1, v.value = 1), S.value = !1;
    }
    async function lr(r, a) {
      if (r.owner) return;
      if (h(r.access_mask, a) && a === I.value && er(r)) {
        y.value = "At least one admin is required.";
        return;
      }
      const p = F(r.access_mask, a);
      if (p === 0) {
        await G(r);
        return;
      }
      await U(r.id, r.type, p);
    }
    async function G(r) {
      const { share_url: a, resource_id: o, title: p } = u.value;
      if (r.owner || !a) return;
      const s = p?.trim() || o, f = s ? `“${s}”` : "this resource";
      $.value = !0;
      try {
        await fr(), await K.confirm({
          header: "Remove access",
          message: `Remove ${r.label}’s access to ${f}?`,
          acceptLabel: "Remove access",
          rejectLabel: "Cancel",
          acceptProps: { severity: "danger" },
          rejectProps: { severity: "secondary", outlined: !0 },
          defaultFocus: "reject"
        }) && j.value && u.value.share_url === a && await U(r.id, r.type, 0, !0);
      } finally {
        $.value = !1;
      }
    }
    return (r, a) => (t(), B(m(wr), {
      visible: j.value,
      "onUpdate:visible": a[1] || (a[1] = (o) => j.value = o),
      modal: "",
      "dismissable-mask": !0,
      "close-on-escape": !1,
      "append-to": $.value ? "self" : "body",
      "auto-z-index": !$.value,
      style: { width: "560px", maxWidth: "calc(100vw - 32px)" },
      pt: { header: { class: "kxs-dialog-head" }, content: { class: "kxs-dialog-content" } },
      "aria-label": "Share",
      class: "kxs-dialog",
      onKeydown: br(X(nr, ["stop"]), ["esc"])
    }, {
      header: Y(() => [
        i("span", Cr, [
          z(m(k), {
            icon: "tabler:user-share",
            "aria-hidden": "true"
          })
        ]),
        i("div", jr, [
          i("div", Sr, [
            a[3] || (a[3] = M("Share", -1)),
            u.value.title ? (t(), n(N, { key: 0 }, [
              a[2] || (a[2] = i("span", {
                class: "kxs-title-sep",
                "aria-hidden": "true"
              }, " · ", -1)),
              i("span", {
                class: "kxs-title-target",
                title: u.value.title
              }, x(u.value.title), 9, Er)
            ], 64)) : d("", !0)
          ]),
          a[4] || (a[4] = i("div", { class: "kxs-sub" }, "Choose people or groups and exactly what they can do.", -1))
        ])
      ]),
      default: Y(() => [
        i("div", Mr, [
          i("div", {
            class: "kxs-invite",
            onClick: a[0] || (a[0] = X(() => {
            }, ["stop"]))
          }, [
            i("div", Pr, [
              i("div", $r, [
                (t(), B(_r, {
                  key: q.value,
                  kinds: "user,group",
                  onChange: pr
                }))
              ]),
              i("button", {
                type: "button",
                class: "kxs-btn kxs-btn-primary",
                disabled: !_.value || v.value === 0 || S.value,
                onClick: sr
              }, [
                z(m(k), {
                  icon: S.value ? "tabler:loader-2" : "tabler:plus",
                  class: E(S.value && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                a[5] || (a[5] = M(" Share ", -1))
              ], 8, Nr)
            ]),
            w.value.length ? (t(), n("div", Ir, [
              (t(!0), n(N, null, L(w.value, (o) => (t(), n("button", {
                key: o.key,
                type: "button",
                class: E(["kxs-cap kxs-cap-card", h(v.value, o.bit) && "kxs-cap-on"]),
                "aria-pressed": h(v.value, o.bit),
                "aria-labelledby": D(o),
                "aria-describedby": R(o),
                onClick: (p) => cr(o.bit)
              }, [
                i("span", Ar, [
                  h(v.value, o.bit) ? (t(), B(m(k), {
                    key: 0,
                    icon: "tabler:check",
                    "aria-hidden": "true"
                  })) : d("", !0)
                ]),
                i("span", Ur, [
                  i("span", {
                    id: D(o),
                    class: "kxs-cap-label"
                  }, x(o.label), 9, Br),
                  o.description ? (t(), n("span", {
                    key: 0,
                    id: R(o),
                    class: "kxs-cap-description"
                  }, x(o.description), 9, Lr)) : d("", !0)
                ])
              ], 10, Rr))), 128))
            ])) : d("", !0)
          ]),
          C.value ? (t(), n("div", Vr, x(C.value), 1)) : d("", !0),
          y.value ? (t(), n("div", Kr, x(y.value), 1)) : d("", !0),
          i("div", Or, [
            i("div", Tr, [
              a[6] || (a[6] = i("div", { class: "kxs-list-head" }, "People with access", -1)),
              !P.value && b.value.length ? (t(), n("span", Dr, x(b.value.length), 1)) : d("", !0)
            ]),
            P.value ? (t(), n("div", Fr, [
              z(m(k), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              a[7] || (a[7] = M(" Loading…", -1))
            ])) : b.value.length ? (t(), n("div", qr, [
              (t(!0), n(N, null, L(b.value, (o) => (t(), n("div", {
                key: o.type + ":" + o.id,
                class: E(["kxs-row", o.owner && "kxs-row-owner"])
              }, [
                i("span", {
                  class: E(["kxs-ava", o.type === "group" && "kxs-ava-group"])
                }, [
                  z(m(k), {
                    icon: o.type === "group" ? "tabler:users-group" : "tabler:user",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ], 2),
                i("div", Gr, [
                  i("div", Hr, [
                    i("span", {
                      class: "kxs-row-label",
                      title: o.label
                    }, [
                      M(x(o.label), 1),
                      o.resolved ? d("", !0) : (t(), n("span", Qr, x(o.id), 1))
                    ], 8, Jr),
                    o.owner ? (t(), n("span", Xr, "Owner")) : d("", !0)
                  ]),
                  o.sublabel ? (t(), n("span", {
                    key: 0,
                    class: "kxs-row-sub",
                    title: o.sublabel
                  }, x(o.sublabel), 9, Yr)) : d("", !0)
                ]),
                i("div", Zr, [
                  (t(!0), n(N, null, L(w.value, (p) => (t(), n("button", {
                    key: p.key,
                    type: "button",
                    class: E(["kxs-cap kxs-cap-sm", [h(o.access_mask, p.bit) && "kxs-cap-on", o.owner && "kxs-cap-locked"]]),
                    disabled: o.owner,
                    title: o.owner ? "The owner has full access" : p.description,
                    "aria-pressed": h(o.access_mask, p.bit),
                    "aria-describedby": R(p),
                    onClick: (s) => lr(o, p.bit)
                  }, x(p.label), 11, ro))), 128))
                ]),
                o.owner ? (t(), n("span", ao, [
                  z(m(k), {
                    icon: "tabler:lock",
                    "aria-hidden": "true"
                  })
                ])) : (t(), n("button", {
                  key: 0,
                  type: "button",
                  class: "kxs-icon-btn",
                  title: "Remove access",
                  "aria-label": `Remove ${o.label}`,
                  onClick: (p) => G(o)
                }, [
                  z(m(k), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ], 8, oo))
              ], 2))), 128))
            ])) : (t(), n("div", Wr, [
              z(m(k), {
                icon: "tabler:lock",
                "aria-hidden": "true"
              }),
              a[8] || (a[8] = M(" Not shared with anyone yet.", -1))
            ]))
          ])
        ])
      ]),
      _: 1
    }, 8, ["visible", "append-to", "auto-z-index", "onKeydown"]));
  }
}), to = ':host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-primary-darkest: 0;--kx-primary-lightest: .132;--kx-ink-primary: var(--p-primary-color);--kx-tint-ground: var(--p-content-background);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@supports (color: color(from red xyz-d65 calc(x*min(1,1 / max(y,.1))) y z)){:host,:root{--kx-ink-primary: color(from var(--p-primary-color) xyz-d65 calc(.9505 - ((.9505 - (x*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1 - ((1 - (y*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1.0891 - ((1.0891 - (z*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) )}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}.spin{animation:kx-spin 1s linear infinite}@keyframes kx-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spin{animation:none}}.anchored-panel{position:fixed;min-width:0;overflow:auto}@tailwind base;*,*:before,*:after{box-sizing:border-box}:host(wc-principal-picker)>div:empty,:host(wc-principal-picker)>div:has(>[data-lazy-state]){min-height:36px}.kpp-control{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:6px 10px;border:1px solid var(--p-content-border-color);border-radius:8px;background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kpp-control:hover,.kpp-control.is-open{border-color:var(--p-primary-color)}.kpp-control>svg{width:16px;height:16px;flex:none;color:var(--p-text-muted-color)}.kpp-control>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}.kpp-control .is-placeholder{color:var(--p-text-muted-color)}.kpp-panel{display:flex;flex-direction:column;min-height:0;max-height:var(--anchored-panel-available-height,320px);padding:6px;overflow:hidden;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);box-shadow:0 14px 36px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kpp-search{display:flex;align-items:center;gap:7px;padding:5px 7px;border-bottom:1px solid var(--p-content-border-color)}.kpp-search svg{width:15px;height:15px;flex:none;color:var(--p-text-muted-color)}.kpp-search input{width:100%;min-width:0;border:0;outline:0;padding:6px 2px;color:var(--p-text-color);background:transparent;font:inherit;font-size:13px}.kpp-state{padding:18px;text-align:center;color:var(--p-text-muted-color);font-size:12.5px}.kpp-state.is-error{color:var(--kx-ink-danger)}.kpp-list{display:flex;flex-direction:column;min-height:0;overflow-y:auto}.kpp-row{display:flex;align-items:center;gap:8px;width:100%;padding:8px;border:0;border-radius:8px;background:transparent;color:var(--p-text-color);font:inherit;text-align:left;cursor:pointer}.kpp-row:hover,.kpp-row.is-active{background:color-mix(in srgb,var(--p-primary-color) 10%,transparent)}.kpp-row.is-selected{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kpp-row>svg{width:16px;height:16px;flex:none;color:var(--p-text-muted-color)}.kpp-copy{display:flex;flex:1;min-width:0;flex-direction:column}.kpp-copy strong,.kpp-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kpp-copy strong{font-size:13px}.kpp-copy small,.kpp-kind{color:var(--p-text-muted-color);font-size:11px}.kpp-kind{flex:none}.kpp-clear{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:4px;padding:8px;border:1px solid var(--p-content-border-color);border-radius:8px;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12px;font-weight:650;cursor:pointer}.kpp-clear:hover,.kpp-clear:focus-visible{color:var(--p-text-color)}.kpp-clear svg{width:14px;height:14px}@media(max-width:360px){.kpp-kind{display:none}.kpp-panel{max-width:calc(100vw - 16px)}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block}.kxs{width:100%;container-type:inline-size;display:flex;flex-direction:column;gap:16px;font-family:var(--kx-font-body);color:var(--p-text-color)}.kxs *,.kxs *:before,.kxs *:after{box-sizing:border-box}.kxs-dialog .kxs-dialog-head{display:flex;align-items:center;gap:12px;padding:16px 20px 14px;border-bottom:1px solid var(--p-content-border-color)}.kxs-dialog .kxs-dialog-content{padding:18px 20px 20px}.kxs-head-ico{width:36px;height:36px;border-radius:10px;flex:none;display:inline-flex;align-items:center;justify-content:center;background:var(--kx-wash-primary);border:1px solid color-mix(in srgb,var(--p-primary-color) 20%,transparent);color:var(--kx-ink-primary)}.kxs-head-ico svg{width:18px;height:18px}.kxs-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kxs-title{display:flex;align-items:baseline;min-width:0;font-family:var(--kx-font-heading);font-size:15.5px;font-weight:700;line-height:1.25;letter-spacing:-.012em;color:var(--p-text-color)}.kxs-title-sep{flex:none;color:var(--p-text-muted-color);font-weight:500;white-space:pre}.kxs-title-target{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kxs-sub{font-size:12.5px;font-weight:400;line-height:1.35;color:var(--p-text-muted-color)}.kxs-invite{display:flex;flex-direction:column;gap:10px}.kxs-add{display:flex;gap:8px;align-items:stretch}.kxs-pick{position:relative;flex:1;min-width:0}.kxs-pick .kpp-control{min-height:36px;padding:0 11px;border-radius:9px;border:1px solid var(--p-content-border-color);background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,background .15s}.kxs-pick .kpp-control:hover{border-color:var(--kx-border-strong)}.kxs-pick .kpp-control:focus-visible{border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow);outline:none}.kxs-btn{height:36px;padding:0 15px;font-size:13px;font-weight:650;border-radius:9px;border:1px solid transparent;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;flex:none;font-family:var(--kx-font-heading);letter-spacing:-.005em;transition:background .15s,box-shadow .15s,opacity .15s}.kxs-btn svg{width:15px;height:15px}.kxs-btn:disabled{opacity:.45;cursor:not-allowed}.kxs-btn-primary{background:var(--p-primary-color);color:var(--p-surface-0, #fff);box-shadow:var(--kx-shadow-sm)}:host(.w-theme-dark) .kxs-btn-primary{color:var(--p-button-primary-color)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)) .kxs-btn-primary{color:var(--p-button-primary-color)}}.kxs-btn-primary:not(:disabled):hover{background:var(--p-primary-hover-color)}.kxs-btn:not(:disabled):focus-visible{border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow);outline:none}.kxs-caps-new{display:flex;flex-direction:column;border:1px solid var(--p-content-border-color);border-radius:10px;overflow:hidden;background:var(--p-content-background)}.kxs-cap{font-family:var(--kx-font-body);cursor:pointer;background:var(--p-content-background);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color);transition:background .14s,color .14s,border-color .14s,box-shadow .14s}.kxs-cap-card{display:grid;grid-template-columns:16px minmax(0,1fr);align-items:center;gap:10px;width:100%;min-height:36px;padding:8px 12px;border:0;border-radius:0;background:transparent;text-align:left}.kxs-cap-card+.kxs-cap-card{border-top:1px solid color-mix(in srgb,var(--p-content-border-color) 65%,transparent)}.kxs-cap-card:hover:not(:disabled){background:var(--kx-surface-1);color:var(--p-text-color)}.kxs-cap-card.kxs-cap-on{background:color-mix(in srgb,var(--p-primary-color) 8%,var(--p-content-background));color:var(--p-text-color)}.kxs-cap-card.kxs-cap-on:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 12%,var(--p-content-background))}.kxs-cap-card:not(:disabled):focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:calc(-1 * var(--p-focus-ring-offset));box-shadow:none;border-color:transparent}.kxs-cap-check{width:16px;height:16px;border-radius:4px;flex:none;display:inline-flex;align-items:center;justify-content:center;border:1.5px solid var(--kx-border-strong);background:var(--p-content-background);color:var(--p-surface-0, #fff);transition:background .14s,border-color .14s}:host(.w-theme-dark) .kxs-cap-check{color:var(--p-primary-contrast-color)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)) .kxs-cap-check{color:var(--p-primary-contrast-color)}}.kxs-cap-check svg{width:11px;height:11px}.kxs-cap-card.kxs-cap-on .kxs-cap-check{background:var(--p-primary-color);border-color:var(--p-primary-color)}.kxs-cap-copy{display:grid;grid-template-columns:4.5rem minmax(0,1fr);align-items:center;column-gap:12px;min-width:0}.kxs-cap-label{font-size:13px;font-weight:600;line-height:1.3;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxs-cap-card.kxs-cap-on .kxs-cap-label{color:var(--kx-ink-primary)}.kxs-cap-description{font-size:12px;font-weight:400;line-height:1.3;color:var(--p-text-muted-color);min-width:0;overflow-wrap:break-word}.kxs-caps{display:flex;gap:4px;flex-wrap:wrap;align-items:center}.kxs-cap-sm{height:24px;padding:0 9px;font-size:11px;font-weight:600;border-radius:999px;display:inline-flex;align-items:center;gap:4px;white-space:nowrap;background:transparent}.kxs-cap-sm:hover:not(:disabled){background:var(--kx-overlay-subtle);border-color:var(--kx-border-strong);color:var(--p-text-color)}.kxs-cap-sm.kxs-cap-on{background:var(--kx-wash-primary);border-color:color-mix(in srgb,var(--p-primary-color) 42%,transparent);color:var(--kx-ink-primary)}.kxs-cap:not(:disabled):focus-visible{border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow);outline:none}.kxs-cap-locked,.kxs-cap:disabled{cursor:default;opacity:.78}.kxs-cap-locked.kxs-cap-on{opacity:.92}.kxs-err{font-size:12px;line-height:1.4;color:var(--kx-ink-danger);background:var(--kx-wash-danger);border:1px solid color-mix(in srgb,var(--p-danger-500) 24%,transparent);border-radius:8px;padding:8px 11px}.kxs-section{display:flex;flex-direction:column;gap:10px;padding-top:14px;border-top:1px solid var(--p-content-border-color)}.kxs-section-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.kxs-list-head{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--p-text-muted-color)}.kxs-list-count{font-size:11px;font-weight:600;color:var(--p-text-muted-color);background:var(--kx-surface-2);padding:1px 7px;border-radius:999px}.kxs-loading,.kxs-empty{display:flex;align-items:center;justify-content:center;gap:8px;font-size:12.5px;color:var(--p-text-muted-color);padding:18px 14px;border-radius:10px;background:var(--kx-surface-1);border:1px dashed var(--p-content-border-color)}.kxs-loading svg,.kxs-empty svg{width:15px;height:15px;flex:none}.kxs-list{display:flex;flex-direction:column;gap:6px}.kxs-row{display:grid;grid-template-columns:auto minmax(10.5rem,1fr) minmax(0,auto) auto;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:var(--kx-surface-1);border:1px solid color-mix(in srgb,var(--p-content-border-color) 75%,transparent);transition:border-color .14s,background .14s}.kxs-row:not(.kxs-row-owner):hover{border-color:var(--kx-border-strong)}.kxs-ava{width:32px;height:32px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;background:var(--kx-wash-primary);color:var(--kx-ink-primary);border:1px solid color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kxs-ava svg{width:15px;height:15px}.kxs-ava-group{background:var(--kx-surface-2);color:var(--p-text-color);border-color:var(--p-content-border-color)}.kxs-row-text{display:flex;flex-direction:column;gap:1px;min-width:0}.kxs-row-name{display:flex;align-items:center;gap:6px;min-width:0}.kxs-row-label{font-size:13px;font-weight:600;line-height:1.3;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxs-id{font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:11px;font-weight:400;color:var(--p-text-muted-color)}.kxs-row-sub{font-size:11.5px;line-height:1.3;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kxs-owner{flex:none;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--kx-ink-primary);background:var(--kx-wash-primary);padding:2px 7px;border-radius:999px}.kxs-icon-btn{width:28px;height:28px;border-radius:8px;border:1px solid transparent;background:transparent;color:var(--p-text-muted-color);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:none;transition:background .14s,color .14s,border-color .14s,box-shadow .14s}.kxs-icon-btn svg{width:15px;height:15px}.kxs-icon-btn:hover{background:var(--kx-wash-danger);color:var(--kx-ink-danger)}.kxs-icon-btn:focus-visible{border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow);outline:none}.kxs-icon-locked{color:var(--p-text-muted-color);cursor:default;opacity:.75}.kxs-icon-locked:hover{background:transparent;color:var(--p-text-muted-color)}@container (max-width: 27rem){.kxs-add{flex-direction:column}.kxs-pick{flex:none}.kxs-add .kxs-btn{width:100%}.kxs-cap-card{padding:7px 10px;gap:8px;min-height:34px}.kxs-cap-copy{grid-template-columns:3.5rem minmax(0,1fr);column-gap:8px}.kxs-cap-label{font-size:12.5px}.kxs-cap-description{font-size:11.5px}.kxs-row{grid-template-columns:auto minmax(0,1fr) auto;row-gap:6px;padding:9px 10px}.kxs-row-text{grid-column:2}.kxs-row>.kxs-icon-btn{grid-column:3;grid-row:1}.kxs-row>.kxs-caps{grid-column:2 / -1}}', io = {
  type: "object",
  properties: {
    config: {
      type: "object",
      description: "Share target: { resource_id, access_url, share_url, title }"
    }
  }
};
class Z extends ur {
  static get wippyConfig() {
    return {
      propsSchema: io,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: to
    };
  }
  static get vueConfig() {
    return { rootComponent: eo, plugins: [vr] };
  }
}
async function uo() {
  return Z;
}
kr(import.meta.url, Z);
export {
  uo as webComponent
};
//# sourceMappingURL=share.js.map
