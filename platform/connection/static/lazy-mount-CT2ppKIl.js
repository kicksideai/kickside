import { B as Le, s as Ue, b as De, P as Ve } from "./wc-runtime-P07ojyjC.js";
import { openBlock as v, createElementBlock as h, mergeProps as fe, createElementVNode as l, defineComponent as me, computed as te, withModifiers as re, Fragment as I, createTextVNode as O, toDisplayString as T, createCommentVNode as R, createVNode as $, unref as c, watch as Be, onBeforeUnmount as _e, ref as w, onMounted as Ie, createBlock as he, withCtx as ae, renderList as ie, withDirectives as U, vModelRadio as ve, withKeys as Ke, vModelText as be, normalizeClass as se, nextTick as He } from "vue";
import { s as ne, a as ze, v as X, _ as Je } from "./ConnectionPicker.vue_vue_type_script_setup_true_lang-DHVyxgiZ.js";
import { on as ye, api as J, loadByTagName as We } from "@wippy-fe/proxy";
import { Icon as P } from "@iconify/vue";
import { a as W, C as qe, b as Fe, r as Ge, c as Ye } from "./status-D3GQbQc5.js";
var Ze = `
    .p-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .p-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .p-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: p-progressspinner-rotate 2s linear infinite;
    }

    .p-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            p-progressspinner-dash 1.5s ease-in-out infinite,
            p-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes p-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes p-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes p-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`, Qe = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Xe = Le.extend({
  name: "progressspinner",
  style: Ze,
  classes: Qe
}), et = {
  name: "BaseProgressSpinner",
  extends: Ue,
  props: {
    strokeWidth: {
      type: String,
      default: "2"
    },
    fill: {
      type: String,
      default: "none"
    },
    animationDuration: {
      type: String,
      default: "2s"
    }
  },
  style: Xe,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, ke = {
  name: "ProgressSpinner",
  extends: et,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, tt = ["fill", "stroke-width"];
function nt(r, o, _, m, f, u) {
  return v(), h("div", fe({
    class: r.cx("root"),
    role: "progressbar"
  }, r.ptmi("root")), [(v(), h("svg", fe({
    class: r.cx("spin"),
    viewBox: "25 25 50 50",
    style: u.svgStyle
  }, r.ptm("spin")), [l("circle", fe({
    class: r.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: r.fill,
    "stroke-width": r.strokeWidth,
    strokeMiterlimit: "10"
  }, r.ptm("circle")), null, 16, tt)], 16))], 16);
}
ke.render = nt;
const ot = { key: 0 }, st = /* @__PURE__ */ me({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(r) {
    const o = r, _ = te(() => o.state.deletion_job === null || ["dead", "cancelled"].includes(o.state.deletion_job?.status || ""));
    return (m, f) => r.state.deleting_at ? (v(), h("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: f[1] || (f[1] = re(() => {
      }, ["stop"])),
      onKeydown: f[2] || (f[2] = re(() => {
      }, ["stop"]))
    }, [
      _.value ? (v(), h(I, { key: 0 }, [
        l("span", null, [
          f[3] || (f[3] = O("Deletion failed", -1)),
          r.state.deletion_job?.last_error ? (v(), h("span", ot, ": " + T(r.state.deletion_job.last_error), 1)) : R("", !0)
        ]),
        $(c(ne), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: f[0] || (f[0] = re((u) => m.$emit("retry"), ["stop"]))
        })
      ], 64)) : (v(), h(I, { key: 1 }, [
        $(c(ke), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        f[4] || (f[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : R("", !0);
  }
});
function ee(r) {
  return !!r && typeof r == "object" && !Array.isArray(r);
}
function rt(r, o) {
  if (o == null) return o;
  switch (r) {
    case "boolean":
    case "checkbox":
      return typeof o == "boolean" ? o : o === "true" ? !0 : o === "false" ? !1 : o;
    case "number":
    case "integer": {
      if (typeof o == "number") return o;
      if (typeof o == "string" && o.trim() !== "") {
        const _ = Number(o);
        if (!Number.isNaN(_)) return _;
      }
      return o;
    }
    case "object":
    case "array":
      if (typeof o == "string")
        try {
          const _ = JSON.parse(o);
          if (_ && typeof _ == "object") return _;
        } catch {
        }
      return o;
    default:
      return o;
  }
}
function it(r, o) {
  if (!o) return r;
  const _ = {};
  for (const [m, f] of Object.entries(r))
    _[m] = rt(o[m], f);
  return _;
}
function Ce(r, o, _) {
  if (o !== void 0 && !o) return null;
  const m = ee(r) ? r : {}, f = [
    m,
    ee(m.data) ? m.data : null,
    ee(m.payload) ? m.payload : null,
    ee(m.detail) ? m.detail : null
  ].filter(Boolean);
  for (const u of f) {
    if (u.event !== "component.meta.changed" && u.event !== "component.deleting" && u.event !== "component.deleted") continue;
    const E = String(u.component_id || ""), C = String(m.topic || u.topic || "");
    if (o === void 0) {
      if (!E && (!C.startsWith("component.") || C === "component.")) continue;
    } else if (E && E !== o || !E && C !== `component.${o}`) continue;
    const x = E || o || C.slice(10);
    return u.event === "component.deleting" && typeof u.deletion_job_id == "string" && u.deletion_job_id ? { event: u.event, component_id: x, deletion_job_id: u.deletion_job_id } : u.event !== "component.meta.changed" ? { event: u.event, component_id: x } : {
      event: "component.meta.changed",
      component_id: x,
      meta: it(ee(u.meta) ? u.meta : {}, _),
      deleted: Array.isArray(u.deleted) ? u.deleted.map(String) : []
    };
  }
  return null;
}
function at(r, o, _) {
  const m = Ce(r, o, _);
  return m?.event === "component.meta.changed" ? m : null;
}
function lt(r, o) {
  const _ = Ce(r, o);
  return _ && _.event !== "component.meta.changed" ? _ : null;
}
function ct(r, o, _) {
  if (!r) return null;
  const m = ye(`component.${r}`, (f) => {
    const u = at(f, r, _);
    u && o(u);
  });
  return typeof m == "function" ? m : null;
}
function dt(r, o, _, m) {
  const f = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  function E(k, S) {
    const y = r.value.find((N) => o(N) === k), d = u.get(k), g = S?.job_id || d?.state.deletion_job_id || y?.deletion_job_id, p = d ? d.state.deletion_job_id : y?.deleting_at ? y.deletion_job_id : void 0;
    if ((d || y?.deleting_at) && g === p || g && d?.superseded.has(g)) return;
    const a = {
      deleting_at: d?.state.deleting_at || y?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: g
    }, A = new Set(d?.superseded);
    for (const N of [d?.state.deletion_job_id, y?.deletion_job_id])
      N && N !== g && A.add(N);
    u.set(k, { state: a, superseded: A }), y && (Object.assign(y, a), y.deletion_job = void 0);
  }
  const C = Be(() => r.value, (k, S = []) => {
    const y = k.filter((d) => !f.has(o(d)));
    for (const d of S)
      f.has(o(d)) || y.some((g) => o(g) === o(d)) || d.deleting_at && m?.(o(d));
    if (y.length !== k.length) {
      r.value = y;
      return;
    }
    for (const d of k) {
      d.deleting_at && d.deletion_job === void 0 && !S.includes(d) && (d.deletion_job = null);
      const g = u.get(o(d));
      if (g) {
        const a = d.deletion_job_id;
        d.deleting_at && a && a !== g.state.deletion_job_id && !g.superseded.has(a) && (g.state.deletion_job_id && g.superseded.add(g.state.deletion_job_id), g.state.deletion_job_id = a), a !== g.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, g.state);
      }
      const p = S.find((a) => o(a) === o(d));
      d.deletion_job === void 0 && p?.deletion_job_id === d.deletion_job_id && (d.deletion_job = p?.deletion_job);
    }
  }, { immediate: !0 }), x = ye("@message", (k) => {
    const S = lt(k);
    if (!S) return;
    const y = r.value.find((d) => o(d) === S.component_id);
    S.event === "component.deleted" ? (y && !f.has(S.component_id) && m?.(S.component_id), f.add(S.component_id), u.delete(S.component_id), r.value = r.value.filter((d) => o(d) !== S.component_id)) : y && E(S.component_id, { job_id: S.deletion_job_id });
  });
  return _e(() => {
    C(), typeof x == "function" && x();
  }), { acceptDeletion: E };
}
const ut = { class: "credential-editor" }, pt = {
  key: 0,
  role: "status"
}, ft = {
  key: 1,
  role: "alert"
}, vt = { key: 2 }, ht = ["disabled"], mt = { class: "kx-field-lbl" }, _t = { class: "credential-editor-actions" }, gt = ["onUpdate:modelValue", "name"], bt = ["onUpdate:modelValue", "name"], yt = ["onUpdate:modelValue", "name"], kt = ["onUpdate:modelValue", "aria-label", "onKeydown"], Ct = /* @__PURE__ */ me({
  __name: "SecretsEditor",
  props: {
    connection: {}
  },
  emits: ["close", "saved"],
  setup(r, { emit: o }) {
    const _ = r, m = o, f = w([]), u = w(0), E = w(!0), C = w(!1), x = w(""), k = te(() => f.value.some((g) => g.mode !== "keep"));
    function S(g, p) {
      let a = g;
      for (const A of p) {
        if (!a || typeof a != "object" || Array.isArray(a)) throw new Error("Credential presence is unavailable");
        a = a[A];
      }
      if (!a || typeof a != "object" || Array.isArray(a) || typeof a.set != "boolean") throw new Error("Credential presence is unavailable");
      return a.set;
    }
    function y() {
      for (const g of f.value) g.value = "";
    }
    _e(y), Ie(async () => {
      try {
        const p = (await J.get(`/api/v1/connections/${encodeURIComponent(_.connection.component_id)}`)).data;
        if (!p.success || !Number.isInteger(p.context_revision) || !Array.isArray(p.secret_fields)) throw new Error("Credential presence is unavailable");
        f.value = p.secret_fields.map((a) => {
          if (!a || a.type !== "string" || !Array.isArray(a.path) || !a.path.length || a.path.some((A) => typeof A != "string" || !A)) throw new Error("Credential presence is unavailable");
          return { path: a.path, set: S(p.secrets, a.path), mode: "keep", value: "" };
        }), u.value = p.context_revision;
      } catch (g) {
        x.value = W(g);
      } finally {
        E.value = !1;
      }
    });
    async function d() {
      if (C.value || !k.value) return;
      if (x.value = "", f.value.some((p) => p.mode === "replace" && !p.value)) {
        x.value = "Enter a replacement or choose Clear.";
        return;
      }
      const g = f.value.filter((p) => p.mode !== "keep").map((p) => p.mode === "clear" ? { path: p.path, clear: !0 } : { path: p.path, value: p.value });
      C.value = !0;
      try {
        const { data: p } = await J.put(`/api/v1/connections/${encodeURIComponent(_.connection.component_id)}`, {
          secrets: g,
          expected_revision: u.value
        });
        if (!p?.success) throw new Error("Credential update failed");
        y(), m("saved"), m("close");
      } catch (p) {
        x.value = W(p);
      } finally {
        C.value = !1;
      }
    }
    return (g, p) => (v(), he(c(ze), {
      visible: !0,
      modal: "",
      "append-to": "self",
      draggable: !1,
      class: "kx-modal",
      header: `${r.connection.name || "Connection"} credentials`,
      pt: { header: { class: "kx-modal-head" }, content: { class: "kx-dialog-content" }, footer: { class: "kx-modal-foot" } },
      "onUpdate:visible": p[1] || (p[1] = (a) => m("close"))
    }, {
      footer: ae(() => [
        $(c(ne), {
          label: "Cancel",
          severity: "secondary",
          disabled: C.value,
          onClick: p[0] || (p[0] = (a) => m("close"))
        }, null, 8, ["disabled"]),
        $(c(ne), {
          "data-action": "save-secrets",
          label: C.value ? "Saving…" : "Save credentials",
          disabled: E.value || C.value || !k.value,
          onClick: d
        }, null, 8, ["label", "disabled"])
      ]),
      default: ae(() => [
        l("div", ut, [
          E.value ? (v(), h("p", pt, "Loading credential status…")) : R("", !0),
          x.value ? (v(), h("p", ft, T(x.value), 1)) : R("", !0),
          !E.value && !x.value && !f.value.length ? (v(), h("p", vt, "This connection has no declared credentials.")) : R("", !0),
          (v(!0), h(I, null, ie(f.value, (a, A) => (v(), h("fieldset", {
            key: JSON.stringify(a.path),
            class: "kx-field",
            disabled: C.value
          }, [
            l("legend", mt, T(a.path.join(".")) + " — " + T(a.set ? "Set" : "Not set"), 1),
            l("div", _t, [
              l("label", null, [
                U(l("input", {
                  "onUpdate:modelValue": (N) => a.mode = N,
                  type: "radio",
                  name: `secret-${A}`,
                  value: "keep"
                }, null, 8, gt), [
                  [ve, a.mode]
                ]),
                p[2] || (p[2] = O(" Keep", -1))
              ]),
              l("label", null, [
                U(l("input", {
                  "onUpdate:modelValue": (N) => a.mode = N,
                  type: "radio",
                  name: `secret-${A}`,
                  value: "replace"
                }, null, 8, bt), [
                  [ve, a.mode]
                ]),
                p[3] || (p[3] = O(" Replace", -1))
              ]),
              l("label", null, [
                U(l("input", {
                  "onUpdate:modelValue": (N) => a.mode = N,
                  type: "radio",
                  name: `secret-${A}`,
                  value: "clear"
                }, null, 8, yt), [
                  [ve, a.mode]
                ]),
                p[4] || (p[4] = O(" Clear", -1))
              ])
            ]),
            a.mode === "replace" ? U((v(), h("input", {
              key: 0,
              "onUpdate:modelValue": (N) => a.value = N,
              type: "password",
              autocomplete: "new-password",
              class: "kx-input",
              "aria-label": `Replace ${a.path.join(".")}`,
              onKeydown: Ke(re(d, ["prevent"]), ["enter"])
            }, null, 40, kt)), [
              [be, a.value]
            ]) : R("", !0)
          ], 8, ht))), 128))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
});
function $t() {
  let r = 0;
  return () => {
    const o = ++r;
    return () => o === r;
  };
}
function St({ providers: r, connections: o, search: _, confirmId: m }) {
  const f = (n) => n.provider ?? "", u = (n) => n.title ?? n.name ?? n.oauth_provider ?? "Provider", E = (n) => n.icon || "tabler:plug", C = te(() => {
    const n = {};
    for (const i of r.value) {
      const j = f(i);
      j && (n[j] = i);
    }
    return n;
  });
  function x(n) {
    return n.icon || C.value[n.provider || ""]?.icon || "tabler:plug-connected";
  }
  function k(n) {
    return n.provider ? C.value[n.provider] : void 0;
  }
  function S(n) {
    return n.can_edit === !0 && !!k(n);
  }
  function y(n) {
    return new Set((n.scopes_granted ?? []).filter((i) => typeof i == "string" && i.length > 0));
  }
  function d(n) {
    return new Set((n?.default_scopes ?? []).filter((i) => typeof i == "string" && i.length > 0));
  }
  function g(n) {
    return (n?.available_scopes ?? []).map((i) => i.scope).filter((i) => typeof i == "string" && i.length > 0);
  }
  function p(n) {
    const i = d(n);
    return g(n).some((j) => !i.has(j));
  }
  function a(n) {
    const i = k(n), j = d(i), L = y(n);
    return g(i).filter((M) => !j.has(M) && L.has(M)).length;
  }
  function A(n) {
    if (!n.oauth) return !1;
    const i = k(n);
    if (!p(i)) return !1;
    const j = y(n), L = d(i);
    if (j.size === 0 || L.size === 0) return !1;
    for (const M of j)
      if (!L.has(M)) return !1;
    return !0;
  }
  function N(n) {
    return Ge(n.connection_state, n.expires_at);
  }
  function le(n) {
    const i = N(n);
    return i === "connected" && A(n) ? "warn" : Fe[i];
  }
  function ce(n) {
    const i = N(n);
    return i === "connected" && A(n) ? "Limited access" : qe[i];
  }
  function q(n) {
    const i = Number(n.expires_at || 0);
    if (!i) return "";
    const j = i - Math.floor(Date.now() / 1e3);
    return j <= 0 ? "token expired" : j < 3600 ? `expires in ${Math.max(1, Math.floor(j / 60))}m` : j < 86400 ? `expires in ${Math.floor(j / 3600)}h` : `expires in ${Math.floor(j / 86400)}d`;
  }
  function F(n) {
    const i = [], j = k(n);
    if (j ? i.push(u(j)) : n.provider && i.push(n.provider), n.oauth) {
      A(n) && i.push("sign-in only");
      const L = q(n);
      L && i.push(L);
      const M = a(n);
      M > 0 && i.push(`${M} permission${M === 1 ? "" : "s"}`);
    }
    return i;
  }
  function V(n) {
    if (m.value === n.component_id) return "Click the check again to remove this connection.";
    switch (N(n)) {
      case "connected":
        return A(n) ? `This connection is limited to sign-in. ${S(n) ? "Reconnect to grant service access." : "Ask the connection owner to grant service access."}` : n.oauth ? "OAuth connection available for agents and automations." : "Connection available for agents and automations.";
      case "expired":
        return `The stored access token has expired. ${D(n)}`;
      case "needs_reauth":
        return `${B(n.reauth_reason || "This connection must be reauthorized")} ${D(n)}`;
      case "disabled":
        return "This connection is disabled and will not be used.";
      case "error":
        return `This connection is unavailable. ${D(n, "Ask the connection owner to check it.")}`;
      case "unknown":
        return "Connection availability could not be verified.";
    }
  }
  function B(n) {
    const i = n.charAt(0).toUpperCase() + n.slice(1);
    return /[.!?]$/.test(i) ? i : `${i}.`;
  }
  function D(n, i = "Ask the connection owner to reconnect.") {
    return S(n) ? "Reconnect to restore access." : n.can_edit === !0 ? "Check the provider configuration." : i;
  }
  function G(n) {
    const i = _.value.trim().toLowerCase();
    return !i || n.toLowerCase().includes(i);
  }
  const Y = te(() => r.value.filter((n) => G(`${u(n)} ${n.description ?? ""} ${(n.classes ?? []).join(" ")}`))), Z = te(() => o.value.filter((n) => G(`${n.name ?? ""} ${n.provider ?? ""}`)));
  return {
    providerKey: f,
    providerLabel: u,
    providerIcon: E,
    connIcon: x,
    providerForConnection: k,
    canReconnect: S,
    grantedScopeSet: y,
    defaultScopeSet: d,
    availableScopeValues: g,
    hasOptionalProviderScopes: p,
    hasSignInOnlyScopes: A,
    connectionState: N,
    statusClass: le,
    statusLabel: ce,
    expiryText: q,
    statusParts: F,
    connectionDescription: V,
    filteredProviders: Y,
    filteredConnections: Z
  };
}
const xt = { class: "conn-page" }, wt = { class: "kx-head" }, jt = { class: "kx-head-icon" }, Et = { class: "kx-head-actions" }, At = {
  class: "kx-search kx-search-bar",
  role: "search"
}, Nt = { class: "conn-body" }, Pt = {
  key: 0,
  class: "conn-loading"
}, Rt = {
  key: 1,
  class: "conn-empty au d1"
}, Tt = { class: "lt-empty-hero is-danger" }, Mt = { class: "e-sub" }, Ot = {
  key: 0,
  class: "msg err au"
}, Lt = {
  key: 1,
  class: "block au d1"
}, Ut = { class: "live-grid" }, Dt = { class: "lc-top" }, Vt = { class: "lc-ico" }, Bt = { class: "lc-top-r" }, It = ["title", "aria-label", "onClick", "disabled"], Kt = ["aria-label", "title", "disabled", "onClick"], Ht = ["title", "aria-label", "onClick", "disabled"], zt = ["title", "aria-label", "onClick", "disabled"], Jt = { class: "lc-name kx-cut" }, Wt = { class: "lc-desc" }, qt = { class: "lc-primary" }, Ft = {
  key: 0,
  class: "list-foot"
}, Gt = ["disabled"], Yt = {
  key: 2,
  class: "conn-empty au d1"
}, Zt = { class: "lt-empty-hero is-success" }, Qt = {
  key: 3,
  class: "block au d2"
}, Xt = { class: "block-head" }, en = { class: "lt-section-header" }, tn = { class: "setup-grid" }, nn = ["data-provider-key", "onClick"], on = { class: "setup-ico" }, sn = { class: "setup-text" }, rn = { class: "setup-name kx-cut" }, an = { class: "setup-desc kx-cut" }, ln = {
  key: 4,
  class: "conn-empty au d1"
}, cn = { class: "lt-empty-hero is-info" }, dn = { class: "e-title" }, un = {
  key: 5,
  class: "conn-empty au d2"
}, pn = { class: "lt-empty-hero is-info" }, fn = 100, vn = /* @__PURE__ */ me({
  __name: "connections",
  setup(r) {
    const o = w([]), _ = w([]), m = w(!0), f = w(!1), u = w(""), E = w(""), C = w(""), x = w(null), k = w(""), S = St({ providers: _, connections: o, search: k, confirmId: C }), {
      providerKey: y,
      providerLabel: d,
      providerIcon: g,
      connIcon: p,
      canReconnect: a,
      statusClass: A,
      statusLabel: N,
      statusParts: le,
      connectionDescription: ce,
      filteredProviders: q,
      filteredConnections: F
    } = S, V = w(0), B = w(!1), D = w(!1), G = w(void 0), Y = w(void 0), Z = w(!1), n = w(null), i = w(null);
    function j(s) {
      return `/api/v1/connections?${new URLSearchParams({
        limit: String(fn),
        offset: String(s)
      }).toString()}`;
    }
    async function L(s) {
      const { data: e } = await J.get(j(s));
      if (!e?.success) throw Object.assign(new Error("Could not load connections."), { response: { data: e } });
      return e;
    }
    const M = $t();
    async function K() {
      const s = M();
      m.value = !0, f.value = !1, u.value = "", E.value = "";
      try {
        const [e, t, b] = await Promise.all([
          L(0),
          J.get("/api/v1/oauth/providers/discover"),
          J.get("/api/v1/connections/providers/discover")
        ]);
        if (!s()) return;
        o.value = e.connections ?? [], V.value = Number(e.total_count ?? o.value.length), B.value = !!e.has_more, ue(), _.value = Se([
          ...t.data?.providers ?? [],
          ...b.data?.providers ?? []
        ]);
      } catch (e) {
        if (!s()) return;
        o.value.length ? u.value = W(e) : E.value = W(e), ue();
      } finally {
        s() && (m.value = !1);
      }
    }
    async function $e() {
      if (m.value || f.value || !B.value) return;
      const s = M();
      f.value = !0, u.value = "";
      try {
        const e = await L(o.value.length);
        if (!s()) return;
        const t = e.connections ?? [];
        o.value = [...o.value, ...t], V.value = Number(e.total_count ?? V.value), B.value = !!e.has_more, ue();
      } catch (e) {
        s() && (u.value = W(e));
      } finally {
        s() && (f.value = !1);
      }
    }
    function Se(s) {
      const e = {};
      for (const t of s) {
        const b = y(t);
        b && (e[b] = e[b] ? { ...t, ...e[b] } : t);
      }
      return Object.values(e);
    }
    function xe(s) {
      return Array.isArray(s) ? s.filter((e) => typeof e == "string" && e.length > 0) : typeof s != "string" ? [] : s.split(/\s+/).filter(Boolean);
    }
    function we(s, e, t = []) {
      const b = {};
      if (typeof e.title == "string" && (b.name = e.title), typeof e.provider == "string" && (b.provider = e.provider), typeof e.icon == "string" && (b.icon = e.icon), typeof e.connection_state == "string" && (b.connection_state = e.connection_state), typeof e.reauth_reason == "string" && (b.reauth_reason = e.reauth_reason), typeof e.expires_at == "number" && (b.expires_at = e.expires_at), typeof e.refresh_expires_at == "number" && (b.refresh_expires_at = e.refresh_expires_at), typeof e.last_token_refresh == "string" && (b.last_token_refresh = e.last_token_refresh), typeof e.scopes_granted == "string") {
        const Q = xe(e.scopes_granted);
        b.scopes_granted = Q, b.scope_count = Q.length;
      }
      typeof e.oauth_connection == "boolean" && (b.oauth = e.oauth_connection);
      const z = { ...s, ...b };
      for (const Q of t) {
        const Oe = Q === "title" ? "name" : Q;
        delete z[Oe];
      }
      return z;
    }
    const H = /* @__PURE__ */ new Map(), oe = /* @__PURE__ */ new Set();
    let de = 0;
    function je(s, e) {
      o.value = o.value.map((t) => t.component_id === s ? we(t, e.meta || {}, e.deleted || []) : t);
    }
    function Ee() {
      de++, oe.clear();
      for (const s of H.values()) s();
      H.clear();
    }
    function ue() {
      const s = new Set(o.value.map((t) => t.component_id).filter(Boolean));
      for (const [t, b] of H)
        s.has(t) || (b(), H.delete(t));
      const e = de;
      for (const t of s) {
        if (H.has(t) || oe.has(t)) continue;
        oe.add(t);
        const b = ct(t, (z) => je(t, z), Ye);
        if (oe.delete(t), !!b) {
          if (e !== de || !o.value.some((z) => z.component_id === t)) {
            b();
            continue;
          }
          H.set(t, b);
        }
      }
    }
    function pe(s, e) {
      G.value = s, Y.value = e, D.value = !0;
    }
    async function Ae(s) {
      n.value = s, Z.value = !0, await He(), await Pe();
    }
    function Ne() {
      Z.value = !1, n.value = null;
    }
    async function Pe() {
      const s = n.value;
      if (!i.value || !s) return;
      if (i.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await We("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const e = document.createElement("kickside-share");
      e.setAttribute("config", JSON.stringify({
        resource_id: s.component_id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(s.component_id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(s.component_id)}`,
        title: s.name || s.provider || "Connection"
      })), e.style.display = "block", e.addEventListener("close", Ne), i.value.appendChild(e);
    }
    function Re(s) {
      if (!s.provider || !a(s) || s.deleting_at) return;
      const e = _.value.find((t) => y(t) === s.provider);
      if (e?.credential_schema && !s.oauth && !e.create_ui_id) {
        x.value = s;
        return;
      }
      pe(s.provider, s.oauth || e?.create_ui_id ? { componentId: s.component_id, name: s.name, scopes: s.scopes_granted } : void 0);
    }
    function Te() {
      D.value = !1, Y.value = void 0, o.value = [], K();
    }
    async function ge(s) {
      if (C.value !== s.component_id) {
        C.value = s.component_id;
        return;
      }
      C.value = "", u.value = "";
      try {
        const { data: e } = await J.delete(`/api/v1/connections/${encodeURIComponent(s.component_id)}`);
        if (!e?.success) throw new Error(e?.error || "delete failed");
        Me(s.component_id, e), await K();
      } catch (e) {
        u.value = W(e);
      }
    }
    De(K), _e(Ee);
    const { acceptDeletion: Me } = dt(o, (s) => s.component_id, void 0, K);
    return (s, e) => (v(), h("div", xt, [
      l("header", wt, [
        l("div", jt, [
          $(c(P), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          })
        ]),
        e[5] || (e[5] = l("div", { class: "kx-head-text" }, [
          l("h1", { class: "kx-title" }, "Connections"),
          l("p", { class: "kx-head-sub" }, "Connect external services and manage them here.")
        ], -1)),
        l("div", Et, [
          l("label", At, [
            $(c(P), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            U(l("input", {
              "onUpdate:modelValue": e[0] || (e[0] = (t) => k.value = t),
              class: "kx-search-input",
              type: "search",
              placeholder: "Search services",
              "aria-label": "Search services"
            }, null, 512), [
              [be, k.value]
            ]),
            k.value ? (v(), h("button", {
              key: 0,
              class: "kx-search-clear",
              onClick: e[1] || (e[1] = (t) => k.value = ""),
              "aria-label": "Clear search"
            }, [
              $(c(P), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])) : R("", !0)
          ]),
          $(c(ne), {
            label: "Connect app",
            onClick: e[2] || (e[2] = (t) => pe())
          }, {
            icon: ae(() => [
              $(c(P), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])
      ]),
      l("div", Nt, [
        m.value && !o.value.length ? (v(), h("div", Pt, "Loading…")) : E.value ? (v(), h("section", Rt, [
          l("div", Tt, [
            $(c(P), { icon: "tabler:plug-x" })
          ]),
          e[6] || (e[6] = l("div", { class: "e-title" }, "Couldn't load connections", -1)),
          l("div", Mt, T(E.value), 1),
          $(c(ne), {
            label: "Try again",
            class: "conn-retry",
            onClick: K
          }, {
            icon: ae(() => [
              $(c(P), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])) : (v(), h(I, { key: 2 }, [
          u.value ? (v(), h("div", Ot, [
            $(c(P), { icon: "tabler:alert-circle" }),
            O(T(u.value), 1)
          ])) : R("", !0),
          c(F).length ? (v(), h("section", Lt, [
            e[9] || (e[9] = l("div", { class: "block-head" }, [
              l("h2", { class: "lt-section-header" }, "Your connections")
            ], -1)),
            l("div", Ut, [
              (v(!0), h(I, null, ie(c(F), (t) => (v(), h("div", {
                key: t.component_id,
                class: se(["live-card s-live", `state-${c(A)(t)}`])
              }, [
                $(st, {
                  state: t,
                  onRetry: (b) => {
                    C.value = t.component_id, ge(t);
                  }
                }, null, 8, ["state", "onRetry"]),
                l("div", Dt, [
                  l("div", Vt, [
                    $(c(P), {
                      icon: c(p)(t),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Bt, [
                    l("button", {
                      class: "lc-add",
                      title: `Share ${t.name || t.provider}`,
                      "aria-label": `Share ${t.name || t.provider}`,
                      onClick: (b) => Ae(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(c(P), { icon: "tabler:share" })
                    ], 8, It),
                    t.oauth ? R("", !0) : (v(), h("button", {
                      key: 0,
                      class: "lc-add",
                      "aria-label": `Credentials ${t.name || t.provider}`,
                      title: `Credentials ${t.name || t.provider}`,
                      disabled: !!t.deleting_at,
                      onClick: (b) => x.value = t
                    }, [
                      $(c(P), {
                        icon: "tabler:key",
                        "aria-hidden": "true"
                      })
                    ], 8, Kt)),
                    c(a)(t) ? (v(), h("button", {
                      key: 1,
                      class: "lc-add",
                      title: `Reconnect ${t.name || t.provider}`,
                      "aria-label": `Reconnect ${t.name || t.provider}`,
                      onClick: (b) => Re(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(c(P), { icon: "tabler:refresh" })
                    ], 8, Ht)) : R("", !0),
                    l("button", {
                      class: se(["lc-add lc-danger", C.value === t.component_id && "armed"]),
                      title: C.value === t.component_id ? "Click again to remove" : `Remove ${t.name || t.provider}`,
                      "aria-label": `Remove ${t.name || t.provider}`,
                      onClick: (b) => ge(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(c(P), {
                        icon: C.value === t.component_id ? "tabler:check" : "tabler:trash"
                      }, null, 8, ["icon"])
                    ], 10, zt)
                  ])
                ]),
                U((v(), h("div", Jt, [
                  O(T(t.name || t.provider || "Connection"), 1)
                ])), [
                  [c(X)]
                ]),
                U((v(), h("div", Wt, [
                  O(T(c(ce)(t)), 1)
                ])), [
                  [c(X)]
                ]),
                l("div", {
                  class: se(["lc-status", `state-${c(A)(t)}`])
                }, [
                  e[7] || (e[7] = l("span", { class: "dot" }, null, -1)),
                  l("span", qt, T(c(N)(t)), 1),
                  (v(!0), h(I, null, ie(c(le)(t), (b) => U((v(), h("span", {
                    key: b,
                    class: "lc-secondary kx-cut"
                  }, [
                    O("· " + T(b), 1)
                  ])), [
                    [c(X)]
                  ])), 128))
                ], 2)
              ], 2))), 128))
            ]),
            V.value || B.value ? (v(), h("div", Ft, [
              l("span", null, T(o.value.length) + " of " + T(V.value || o.value.length) + " loaded", 1),
              B.value ? (v(), h("button", {
                key: 0,
                class: "ghost-action",
                disabled: m.value || f.value,
                onClick: $e
              }, [
                $(c(P), {
                  icon: f.value ? "tabler:loader-2" : "tabler:chevron-down",
                  class: se(f.value && "spin")
                }, null, 8, ["icon", "class"]),
                e[8] || (e[8] = O(" Load more ", -1))
              ], 8, Gt)) : R("", !0)
            ])) : R("", !0)
          ])) : !k.value && _.value.length ? (v(), h("section", Yt, [
            l("div", Zt, [
              $(c(P), { icon: "tabler:plug-connected" })
            ]),
            e[10] || (e[10] = l("div", { class: "e-title" }, "Connect your first app", -1)),
            e[11] || (e[11] = l("div", { class: "e-sub" }, "Pick a service below — your agents and automations will read events and act through it.", -1))
          ])) : R("", !0),
          c(q).length ? (v(), h("section", Qt, [
            l("div", Xt, [
              l("h2", en, T(c(F).length ? "Add another" : "Available services"), 1)
            ]),
            l("div", tn, [
              (v(!0), h(I, null, ie(c(q), (t) => (v(), h("button", {
                key: c(y)(t),
                "data-provider-key": c(y)(t),
                class: "setup-card",
                onClick: (b) => pe(c(y)(t))
              }, [
                l("div", on, [
                  $(c(P), {
                    icon: c(g)(t),
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("div", sn, [
                  U((v(), h("div", rn, [
                    O(T(c(d)(t)), 1)
                  ])), [
                    [c(X)]
                  ]),
                  U((v(), h("div", an, [
                    O(T(t.description || `Set up ${c(d)(t)}`), 1)
                  ])), [
                    [c(X)]
                  ])
                ]),
                $(c(P), {
                  icon: "tabler:arrow-right",
                  class: "setup-arrow",
                  "aria-hidden": "true"
                })
              ], 8, nn))), 128))
            ])
          ])) : k.value ? (v(), h("section", ln, [
            l("div", cn, [
              $(c(P), { icon: "tabler:search-off" })
            ]),
            l("div", dn, "No services match “" + T(k.value) + "”", 1)
          ])) : !_.value.length && !o.value.length ? (v(), h("section", un, [
            l("div", pn, [
              $(c(P), { icon: "tabler:plug-x" })
            ]),
            e[12] || (e[12] = l("div", { class: "e-title" }, "No providers available", -1)),
            e[13] || (e[13] = l("div", { class: "e-sub" }, "Install a provider module to add a connection here.", -1))
          ])) : R("", !0)
        ], 64))
      ]),
      x.value ? (v(), he(Ct, {
        key: 0,
        connection: x.value,
        onClose: e[3] || (e[3] = (t) => x.value = null),
        onSaved: K
      }, null, 8, ["connection"])) : R("", !0),
      D.value ? (v(), he(Je, {
        key: 1,
        providers: _.value,
        provider: G.value,
        reauth: Y.value,
        onClose: e[4] || (e[4] = (t) => D.value = !1),
        onConnected: Te
      }, null, 8, ["providers", "provider", "reauth"])) : R("", !0),
      Z.value ? (v(), h("div", {
        key: 2,
        ref_key: "shareHost",
        ref: i
      }, null, 512)) : R("", !0)
    ]));
  }
}), kn = {
  rootComponent: vn,
  plugins: [Ve]
};
export {
  kn as mountConfig
};
//# sourceMappingURL=lazy-mount-CT2ppKIl.js.map
