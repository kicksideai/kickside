import { B as Oe, s as Le, b as Ue, P as De } from "./wc-runtime-P07ojyjC.js";
import { openBlock as v, createElementBlock as h, mergeProps as fe, createElementVNode as l, defineComponent as _e, computed as te, withModifiers as ne, Fragment as I, createTextVNode as O, toDisplayString as R, createCommentVNode as M, createVNode as $, unref as c, watch as Ve, onBeforeUnmount as me, ref as j, onMounted as Be, createBlock as he, withCtx as ae, renderList as ie, withDirectives as U, vModelRadio as ve, withKeys as Ie, vModelDynamic as Ke, vModelText as He, normalizeClass as re, nextTick as ze } from "vue";
import { s as oe, a as Je, v as X, _ as We } from "./ConnectionPicker.vue_vue_type_script_setup_true_lang-BLAdCXpU.js";
import { on as be, api as J, loadByTagName as qe } from "@wippy-fe/proxy";
import { Icon as P } from "@iconify/vue";
import { a as W, C as Fe, b as Ge, r as Ye, c as Ze } from "./status-D3GQbQc5.js";
var Qe = `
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
`, Xe = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, et = Oe.extend({
  name: "progressspinner",
  style: Qe,
  classes: Xe
}), tt = {
  name: "BaseProgressSpinner",
  extends: Le,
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
  style: et,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, ye = {
  name: "ProgressSpinner",
  extends: tt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, nt = ["fill", "stroke-width"];
function ot(i, o, g, _, f, u) {
  return v(), h("div", fe({
    class: i.cx("root"),
    role: "progressbar"
  }, i.ptmi("root")), [(v(), h("svg", fe({
    class: i.cx("spin"),
    viewBox: "25 25 50 50",
    style: u.svgStyle
  }, i.ptm("spin")), [l("circle", fe({
    class: i.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: i.fill,
    "stroke-width": i.strokeWidth,
    strokeMiterlimit: "10"
  }, i.ptm("circle")), null, 16, nt)], 16))], 16);
}
ye.render = ot;
const st = { key: 0 }, rt = /* @__PURE__ */ _e({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(i) {
    const o = i, g = te(() => o.state.deletion_job === null || ["dead", "cancelled"].includes(o.state.deletion_job?.status || ""));
    return (_, f) => i.state.deleting_at ? (v(), h("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: f[1] || (f[1] = ne(() => {
      }, ["stop"])),
      onKeydown: f[2] || (f[2] = ne(() => {
      }, ["stop"]))
    }, [
      g.value ? (v(), h(I, { key: 0 }, [
        l("span", null, [
          f[3] || (f[3] = O("Deletion failed", -1)),
          i.state.deletion_job?.last_error ? (v(), h("span", st, ": " + R(i.state.deletion_job.last_error), 1)) : M("", !0)
        ]),
        $(c(oe), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: f[0] || (f[0] = ne((u) => _.$emit("retry"), ["stop"]))
        })
      ], 64)) : (v(), h(I, { key: 1 }, [
        $(c(ye), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        f[4] || (f[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : M("", !0);
  }
});
function ee(i) {
  return !!i && typeof i == "object" && !Array.isArray(i);
}
function it(i, o) {
  if (o == null) return o;
  switch (i) {
    case "boolean":
    case "checkbox":
      return typeof o == "boolean" ? o : o === "true" ? !0 : o === "false" ? !1 : o;
    case "number":
    case "integer": {
      if (typeof o == "number") return o;
      if (typeof o == "string" && o.trim() !== "") {
        const g = Number(o);
        if (!Number.isNaN(g)) return g;
      }
      return o;
    }
    case "object":
    case "array":
      if (typeof o == "string")
        try {
          const g = JSON.parse(o);
          if (g && typeof g == "object") return g;
        } catch {
        }
      return o;
    default:
      return o;
  }
}
function at(i, o) {
  if (!o) return i;
  const g = {};
  for (const [_, f] of Object.entries(i))
    g[_] = it(o[_], f);
  return g;
}
function ke(i, o, g) {
  if (o !== void 0 && !o) return null;
  const _ = ee(i) ? i : {}, f = [
    _,
    ee(_.data) ? _.data : null,
    ee(_.payload) ? _.payload : null,
    ee(_.detail) ? _.detail : null
  ].filter(Boolean);
  for (const u of f) {
    if (u.event !== "component.meta.changed" && u.event !== "component.deleting" && u.event !== "component.deleted") continue;
    const A = String(u.component_id || ""), k = String(_.topic || u.topic || "");
    if (o === void 0) {
      if (!A && (!k.startsWith("component.") || k === "component.")) continue;
    } else if (A && A !== o || !A && k !== `component.${o}`) continue;
    const x = A || o || k.slice(10);
    return u.event === "component.deleting" && typeof u.deletion_job_id == "string" && u.deletion_job_id ? { event: u.event, component_id: x, deletion_job_id: u.deletion_job_id } : u.event !== "component.meta.changed" ? { event: u.event, component_id: x } : {
      event: "component.meta.changed",
      component_id: x,
      meta: at(ee(u.meta) ? u.meta : {}, g),
      deleted: Array.isArray(u.deleted) ? u.deleted.map(String) : []
    };
  }
  return null;
}
function lt(i, o, g) {
  const _ = ke(i, o, g);
  return _?.event === "component.meta.changed" ? _ : null;
}
function ct(i, o) {
  const g = ke(i, o);
  return g && g.event !== "component.meta.changed" ? g : null;
}
function dt(i, o, g) {
  if (!i) return null;
  const _ = be(`component.${i}`, (f) => {
    const u = lt(f, i, g);
    u && o(u);
  });
  return typeof _ == "function" ? _ : null;
}
function ut(i, o, g, _) {
  const f = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  function A(C, S) {
    const y = i.value.find((w) => o(w) === C), d = u.get(C), m = S?.job_id || d?.state.deletion_job_id || y?.deletion_job_id, p = d ? d.state.deletion_job_id : y?.deleting_at ? y.deletion_job_id : void 0;
    if ((d || y?.deleting_at) && m === p || m && d?.superseded.has(m)) return;
    const s = {
      deleting_at: d?.state.deleting_at || y?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: m
    }, N = new Set(d?.superseded);
    for (const w of [d?.state.deletion_job_id, y?.deletion_job_id])
      w && w !== m && N.add(w);
    u.set(C, { state: s, superseded: N }), y && (Object.assign(y, s), y.deletion_job = void 0);
  }
  const k = Ve(() => i.value, (C, S = []) => {
    const y = C.filter((d) => !f.has(o(d)));
    for (const d of S)
      f.has(o(d)) || y.some((m) => o(m) === o(d)) || d.deleting_at && _?.(o(d));
    if (y.length !== C.length) {
      i.value = y;
      return;
    }
    for (const d of C) {
      d.deleting_at && d.deletion_job === void 0 && !S.includes(d) && (d.deletion_job = null);
      const m = u.get(o(d));
      if (m) {
        const s = d.deletion_job_id;
        d.deleting_at && s && s !== m.state.deletion_job_id && !m.superseded.has(s) && (m.state.deletion_job_id && m.superseded.add(m.state.deletion_job_id), m.state.deletion_job_id = s), s !== m.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, m.state);
      }
      const p = S.find((s) => o(s) === o(d));
      d.deletion_job === void 0 && p?.deletion_job_id === d.deletion_job_id && (d.deletion_job = p?.deletion_job);
    }
  }, { immediate: !0 }), x = be("@message", (C) => {
    const S = ct(C);
    if (!S) return;
    const y = i.value.find((d) => o(d) === S.component_id);
    S.event === "component.deleted" ? (y && !f.has(S.component_id) && _?.(S.component_id), f.add(S.component_id), u.delete(S.component_id), i.value = i.value.filter((d) => o(d) !== S.component_id)) : y && A(S.component_id, { job_id: S.deletion_job_id });
  });
  return me(() => {
    k(), typeof x == "function" && x();
  }), { acceptDeletion: A };
}
const pt = { class: "credential-editor" }, ft = {
  key: 0,
  role: "status"
}, vt = {
  key: 1,
  role: "alert"
}, ht = { key: 2 }, _t = ["disabled"], mt = { class: "kx-field-lbl" }, gt = { class: "credential-editor-actions" }, bt = ["onUpdate:modelValue", "name"], yt = ["onUpdate:modelValue", "name"], kt = ["onUpdate:modelValue", "name"], Ct = {
  key: 0,
  class: "kx-pw-wrap"
}, $t = ["onUpdate:modelValue", "type", "aria-label", "onKeydown"], St = ["disabled", "aria-label", "aria-pressed", "onClick"], xt = /* @__PURE__ */ _e({
  __name: "SecretsEditor",
  props: {
    connection: {}
  },
  emits: ["close", "saved"],
  setup(i, { emit: o }) {
    const g = i, _ = o, f = j([]), u = j(0), A = j(!0), k = j(!1), x = j(""), C = te(() => f.value.some((m) => m.mode !== "keep"));
    function S(m, p) {
      let s = m;
      for (const N of p) {
        if (!s || typeof s != "object" || Array.isArray(s)) throw new Error("Credential presence is unavailable");
        s = s[N];
      }
      if (!s || typeof s != "object" || Array.isArray(s) || typeof s.set != "boolean") throw new Error("Credential presence is unavailable");
      return s.set;
    }
    function y() {
      for (const m of f.value)
        m.value = "", m.revealed = !1;
    }
    me(y), Be(async () => {
      try {
        const p = (await J.get(`/api/v1/connections/${encodeURIComponent(g.connection.component_id)}`)).data;
        if (!p.success || !Number.isInteger(p.context_revision) || !Array.isArray(p.secret_fields)) throw new Error("Credential presence is unavailable");
        f.value = p.secret_fields.map((s) => {
          if (!s || s.type !== "string" || !Array.isArray(s.path) || !s.path.length || s.path.some((N) => typeof N != "string" || !N)) throw new Error("Credential presence is unavailable");
          return { path: s.path, set: S(p.secrets, s.path), mode: "keep", value: "", revealed: !1 };
        }), u.value = p.context_revision;
      } catch (m) {
        x.value = W(m);
      } finally {
        A.value = !1;
      }
    });
    async function d() {
      if (k.value || !C.value) return;
      if (x.value = "", f.value.some((p) => p.mode === "replace" && !p.value)) {
        x.value = "Enter a replacement or choose Clear.";
        return;
      }
      const m = f.value.filter((p) => p.mode !== "keep").map((p) => p.mode === "clear" ? { path: p.path, clear: !0 } : { path: p.path, value: p.value });
      k.value = !0;
      try {
        const { data: p } = await J.put(`/api/v1/connections/${encodeURIComponent(g.connection.component_id)}`, {
          secrets: m,
          expected_revision: u.value
        });
        if (!p?.success) throw new Error("Credential update failed");
        y(), _("saved"), _("close");
      } catch (p) {
        x.value = W(p);
      } finally {
        k.value = !1;
      }
    }
    return (m, p) => (v(), he(c(Je), {
      visible: !0,
      modal: "",
      "append-to": "self",
      draggable: !1,
      class: "kx-modal",
      header: `${i.connection.name || "Connection"} credentials`,
      pt: { header: { class: "kx-modal-head" }, content: { class: "kx-dialog-content" }, footer: { class: "kx-modal-foot" } },
      "onUpdate:visible": p[1] || (p[1] = (s) => _("close"))
    }, {
      footer: ae(() => [
        $(c(oe), {
          label: "Cancel",
          severity: "secondary",
          disabled: k.value,
          onClick: p[0] || (p[0] = (s) => _("close"))
        }, null, 8, ["disabled"]),
        $(c(oe), {
          "data-action": "save-secrets",
          label: k.value ? "Saving…" : "Save credentials",
          disabled: A.value || k.value || !C.value,
          onClick: d
        }, null, 8, ["label", "disabled"])
      ]),
      default: ae(() => [
        l("div", pt, [
          A.value ? (v(), h("p", ft, "Loading credential status…")) : M("", !0),
          x.value ? (v(), h("p", vt, R(x.value), 1)) : M("", !0),
          !A.value && !x.value && !f.value.length ? (v(), h("p", ht, "This connection has no declared credentials.")) : M("", !0),
          (v(!0), h(I, null, ie(f.value, (s, N) => (v(), h("fieldset", {
            key: JSON.stringify(s.path),
            class: "kx-field",
            disabled: k.value
          }, [
            l("legend", mt, R(s.path.join(".")) + " — " + R(s.set ? "Set" : "Not set"), 1),
            l("div", gt, [
              l("label", null, [
                U(l("input", {
                  "onUpdate:modelValue": (w) => s.mode = w,
                  type: "radio",
                  name: `secret-${N}`,
                  value: "keep"
                }, null, 8, bt), [
                  [ve, s.mode]
                ]),
                p[2] || (p[2] = O(" Keep", -1))
              ]),
              l("label", null, [
                U(l("input", {
                  "onUpdate:modelValue": (w) => s.mode = w,
                  type: "radio",
                  name: `secret-${N}`,
                  value: "replace"
                }, null, 8, yt), [
                  [ve, s.mode]
                ]),
                p[3] || (p[3] = O(" Replace", -1))
              ]),
              l("label", null, [
                U(l("input", {
                  "onUpdate:modelValue": (w) => s.mode = w,
                  type: "radio",
                  name: `secret-${N}`,
                  value: "clear"
                }, null, 8, kt), [
                  [ve, s.mode]
                ]),
                p[4] || (p[4] = O(" Clear", -1))
              ])
            ]),
            s.mode === "replace" ? (v(), h("span", Ct, [
              U(l("input", {
                "onUpdate:modelValue": (w) => s.value = w,
                type: s.revealed ? "text" : "password",
                autocomplete: "new-password",
                class: "kx-input kx-pw-input",
                "aria-label": `Replace ${s.path.join(".")}`,
                onKeydown: Ie(ne(d, ["prevent"]), ["enter"])
              }, null, 40, $t), [
                [Ke, s.value]
              ]),
              l("button", {
                type: "button",
                class: "kx-pw-toggle",
                disabled: k.value,
                "aria-label": s.revealed ? `Hide ${s.path.join(".")}` : `Show ${s.path.join(".")}`,
                "aria-pressed": s.revealed,
                onClick: ne((w) => s.revealed = !s.revealed, ["prevent"])
              }, [
                $(c(P), {
                  icon: s.revealed ? "tabler:eye-off" : "tabler:eye",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, St)
            ])) : M("", !0)
          ], 8, _t))), 128))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
});
function jt() {
  let i = 0;
  return () => {
    const o = ++i;
    return () => o === i;
  };
}
function wt({ providers: i, connections: o, search: g, confirmId: _ }) {
  const f = (n) => n.provider ?? "", u = (n) => n.title ?? n.name ?? n.oauth_provider ?? "Provider", A = (n) => n.icon || "tabler:plug", k = te(() => {
    const n = {};
    for (const a of i.value) {
      const E = f(a);
      E && (n[E] = a);
    }
    return n;
  });
  function x(n) {
    return n.icon || k.value[n.provider || ""]?.icon || "tabler:plug-connected";
  }
  function C(n) {
    return n.provider ? k.value[n.provider] : void 0;
  }
  function S(n) {
    return n.can_edit === !0 && !!C(n);
  }
  function y(n) {
    return new Set((n.scopes_granted ?? []).filter((a) => typeof a == "string" && a.length > 0));
  }
  function d(n) {
    return new Set((n?.default_scopes ?? []).filter((a) => typeof a == "string" && a.length > 0));
  }
  function m(n) {
    return (n?.available_scopes ?? []).map((a) => a.scope).filter((a) => typeof a == "string" && a.length > 0);
  }
  function p(n) {
    const a = d(n);
    return m(n).some((E) => !a.has(E));
  }
  function s(n) {
    const a = C(n), E = d(a), L = y(n);
    return m(a).filter((T) => !E.has(T) && L.has(T)).length;
  }
  function N(n) {
    if (!n.oauth) return !1;
    const a = C(n);
    if (!p(a)) return !1;
    const E = y(n), L = d(a);
    if (E.size === 0 || L.size === 0) return !1;
    for (const T of E)
      if (!L.has(T)) return !1;
    return !0;
  }
  function w(n) {
    return Ye(n.connection_state, n.expires_at);
  }
  function le(n) {
    const a = w(n);
    return a === "connected" && N(n) ? "warn" : Ge[a];
  }
  function ce(n) {
    const a = w(n);
    return a === "connected" && N(n) ? "Limited access" : Fe[a];
  }
  function q(n) {
    const a = Number(n.expires_at || 0);
    if (!a) return "";
    const E = a - Math.floor(Date.now() / 1e3);
    return E <= 0 ? "token expired" : E < 3600 ? `expires in ${Math.max(1, Math.floor(E / 60))}m` : E < 86400 ? `expires in ${Math.floor(E / 3600)}h` : `expires in ${Math.floor(E / 86400)}d`;
  }
  function F(n) {
    const a = [], E = C(n);
    if (E ? a.push(u(E)) : n.provider && a.push(n.provider), n.oauth) {
      N(n) && a.push("sign-in only");
      const L = q(n);
      L && a.push(L);
      const T = s(n);
      T > 0 && a.push(`${T} permission${T === 1 ? "" : "s"}`);
    }
    return a;
  }
  function V(n) {
    if (_.value === n.component_id) return "Click the check again to remove this connection.";
    switch (w(n)) {
      case "connected":
        return N(n) ? `This connection is limited to sign-in. ${S(n) ? "Reconnect to grant service access." : "Ask the connection owner to grant service access."}` : n.oauth ? "OAuth connection available for agents and automations." : "Connection available for agents and automations.";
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
    const a = n.charAt(0).toUpperCase() + n.slice(1);
    return /[.!?]$/.test(a) ? a : `${a}.`;
  }
  function D(n, a = "Ask the connection owner to reconnect.") {
    return S(n) ? "Reconnect to restore access." : n.can_edit === !0 ? "Check the provider configuration." : a;
  }
  function G(n) {
    const a = g.value.trim().toLowerCase();
    return !a || n.toLowerCase().includes(a);
  }
  const Y = te(() => i.value.filter((n) => G(`${u(n)} ${n.description ?? ""} ${(n.classes ?? []).join(" ")}`))), Z = te(() => o.value.filter((n) => G(`${n.name ?? ""} ${n.provider ?? ""}`)));
  return {
    providerKey: f,
    providerLabel: u,
    providerIcon: A,
    connIcon: x,
    providerForConnection: C,
    canReconnect: S,
    grantedScopeSet: y,
    defaultScopeSet: d,
    availableScopeValues: m,
    hasOptionalProviderScopes: p,
    hasSignInOnlyScopes: N,
    connectionState: w,
    statusClass: le,
    statusLabel: ce,
    expiryText: q,
    statusParts: F,
    connectionDescription: V,
    filteredProviders: Y,
    filteredConnections: Z
  };
}
const Et = { class: "conn-page" }, At = { class: "kx-head" }, Nt = { class: "kx-head-icon" }, Pt = { class: "kx-head-actions" }, Mt = {
  class: "kx-search kx-search-bar",
  role: "search"
}, Rt = { class: "conn-body" }, Tt = {
  key: 0,
  class: "conn-loading"
}, Ot = {
  key: 1,
  class: "conn-empty au d1"
}, Lt = { class: "lt-empty-hero is-danger" }, Ut = { class: "e-sub" }, Dt = {
  key: 0,
  class: "msg err au"
}, Vt = {
  key: 1,
  class: "block au d1"
}, Bt = { class: "live-grid" }, It = { class: "lc-top" }, Kt = { class: "lc-ico" }, Ht = { class: "lc-top-r" }, zt = ["title", "aria-label", "onClick", "disabled"], Jt = ["aria-label", "title", "disabled", "onClick"], Wt = ["title", "aria-label", "onClick", "disabled"], qt = ["title", "aria-label", "onClick", "disabled"], Ft = { class: "lc-name kx-cut" }, Gt = { class: "lc-desc" }, Yt = { class: "lc-primary" }, Zt = {
  key: 0,
  class: "list-foot"
}, Qt = ["disabled"], Xt = {
  key: 2,
  class: "conn-empty au d1"
}, en = { class: "lt-empty-hero is-success" }, tn = {
  key: 3,
  class: "block au d2"
}, nn = { class: "block-head" }, on = { class: "lt-section-header" }, sn = { class: "setup-grid" }, rn = ["data-provider-key", "onClick"], an = { class: "setup-ico" }, ln = { class: "setup-text" }, cn = { class: "setup-name kx-cut" }, dn = { class: "setup-desc kx-cut" }, un = {
  key: 4,
  class: "conn-empty au d1"
}, pn = { class: "lt-empty-hero is-info" }, fn = { class: "e-title" }, vn = {
  key: 5,
  class: "conn-empty au d2"
}, hn = { class: "lt-empty-hero is-info" }, _n = 100, mn = /* @__PURE__ */ _e({
  __name: "connections",
  setup(i) {
    const o = j([]), g = j([]), _ = j(!0), f = j(!1), u = j(""), A = j(""), k = j(""), x = j(null), C = j(""), S = wt({ providers: g, connections: o, search: C, confirmId: k }), {
      providerKey: y,
      providerLabel: d,
      providerIcon: m,
      connIcon: p,
      canReconnect: s,
      statusClass: N,
      statusLabel: w,
      statusParts: le,
      connectionDescription: ce,
      filteredProviders: q,
      filteredConnections: F
    } = S, V = j(0), B = j(!1), D = j(!1), G = j(void 0), Y = j(void 0), Z = j(!1), n = j(null), a = j(null);
    function E(r) {
      return `/api/v1/connections?${new URLSearchParams({
        limit: String(_n),
        offset: String(r)
      }).toString()}`;
    }
    async function L(r) {
      const { data: e } = await J.get(E(r));
      if (!e?.success) throw Object.assign(new Error("Could not load connections."), { response: { data: e } });
      return e;
    }
    const T = jt();
    async function K() {
      const r = T();
      _.value = !0, f.value = !1, u.value = "", A.value = "";
      try {
        const [e, t, b] = await Promise.all([
          L(0),
          J.get("/api/v1/oauth/providers/discover"),
          J.get("/api/v1/connections/providers/discover")
        ]);
        if (!r()) return;
        o.value = e.connections ?? [], V.value = Number(e.total_count ?? o.value.length), B.value = !!e.has_more, ue(), g.value = $e([
          ...t.data?.providers ?? [],
          ...b.data?.providers ?? []
        ]);
      } catch (e) {
        if (!r()) return;
        o.value.length ? u.value = W(e) : A.value = W(e), ue();
      } finally {
        r() && (_.value = !1);
      }
    }
    async function Ce() {
      if (_.value || f.value || !B.value) return;
      const r = T();
      f.value = !0, u.value = "";
      try {
        const e = await L(o.value.length);
        if (!r()) return;
        const t = e.connections ?? [];
        o.value = [...o.value, ...t], V.value = Number(e.total_count ?? V.value), B.value = !!e.has_more, ue();
      } catch (e) {
        r() && (u.value = W(e));
      } finally {
        r() && (f.value = !1);
      }
    }
    function $e(r) {
      const e = {};
      for (const t of r) {
        const b = y(t);
        b && (e[b] = e[b] ? { ...t, ...e[b] } : t);
      }
      return Object.values(e);
    }
    function Se(r) {
      return Array.isArray(r) ? r.filter((e) => typeof e == "string" && e.length > 0) : typeof r != "string" ? [] : r.split(/\s+/).filter(Boolean);
    }
    function xe(r, e, t = []) {
      const b = {};
      if (typeof e.title == "string" && (b.name = e.title), typeof e.provider == "string" && (b.provider = e.provider), typeof e.icon == "string" && (b.icon = e.icon), typeof e.connection_state == "string" && (b.connection_state = e.connection_state), typeof e.reauth_reason == "string" && (b.reauth_reason = e.reauth_reason), typeof e.expires_at == "number" && (b.expires_at = e.expires_at), typeof e.refresh_expires_at == "number" && (b.refresh_expires_at = e.refresh_expires_at), typeof e.last_token_refresh == "string" && (b.last_token_refresh = e.last_token_refresh), typeof e.scopes_granted == "string") {
        const Q = Se(e.scopes_granted);
        b.scopes_granted = Q, b.scope_count = Q.length;
      }
      typeof e.oauth_connection == "boolean" && (b.oauth = e.oauth_connection);
      const z = { ...r, ...b };
      for (const Q of t) {
        const Te = Q === "title" ? "name" : Q;
        delete z[Te];
      }
      return z;
    }
    const H = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Set();
    let de = 0;
    function je(r, e) {
      o.value = o.value.map((t) => t.component_id === r ? xe(t, e.meta || {}, e.deleted || []) : t);
    }
    function we() {
      de++, se.clear();
      for (const r of H.values()) r();
      H.clear();
    }
    function ue() {
      const r = new Set(o.value.map((t) => t.component_id).filter(Boolean));
      for (const [t, b] of H)
        r.has(t) || (b(), H.delete(t));
      const e = de;
      for (const t of r) {
        if (H.has(t) || se.has(t)) continue;
        se.add(t);
        const b = dt(t, (z) => je(t, z), Ze);
        if (se.delete(t), !!b) {
          if (e !== de || !o.value.some((z) => z.component_id === t)) {
            b();
            continue;
          }
          H.set(t, b);
        }
      }
    }
    function pe(r, e) {
      G.value = r, Y.value = e, D.value = !0;
    }
    async function Ee(r) {
      n.value = r, Z.value = !0, await ze(), await Ne();
    }
    function Ae() {
      Z.value = !1, n.value = null;
    }
    async function Ne() {
      const r = n.value;
      if (!a.value || !r) return;
      if (a.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await qe("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const e = document.createElement("kickside-share");
      e.setAttribute("config", JSON.stringify({
        resource_id: r.component_id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(r.component_id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(r.component_id)}`,
        title: r.name || r.provider || "Connection"
      })), e.style.display = "block", e.addEventListener("close", Ae), a.value.appendChild(e);
    }
    function Pe(r) {
      if (!r.provider || !s(r) || r.deleting_at) return;
      const e = g.value.find((t) => y(t) === r.provider);
      if (e?.credential_schema && !r.oauth && !e.create_ui_id) {
        x.value = r;
        return;
      }
      pe(r.provider, r.oauth || e?.create_ui_id ? { componentId: r.component_id, name: r.name, scopes: r.scopes_granted } : void 0);
    }
    function Me() {
      D.value = !1, Y.value = void 0, o.value = [], K();
    }
    async function ge(r) {
      if (k.value !== r.component_id) {
        k.value = r.component_id;
        return;
      }
      k.value = "", u.value = "";
      try {
        const { data: e } = await J.delete(`/api/v1/connections/${encodeURIComponent(r.component_id)}`);
        if (!e?.success) throw new Error(e?.error || "delete failed");
        Re(r.component_id, e), await K();
      } catch (e) {
        u.value = W(e);
      }
    }
    Ue(K), me(we);
    const { acceptDeletion: Re } = ut(o, (r) => r.component_id, void 0, K);
    return (r, e) => (v(), h("div", Et, [
      l("header", At, [
        l("div", Nt, [
          $(c(P), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          })
        ]),
        e[5] || (e[5] = l("div", { class: "kx-head-text" }, [
          l("h1", { class: "kx-title" }, "Connections"),
          l("p", { class: "kx-head-sub" }, "Connect external services and manage them here.")
        ], -1)),
        l("div", Pt, [
          l("label", Mt, [
            $(c(P), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            U(l("input", {
              "onUpdate:modelValue": e[0] || (e[0] = (t) => C.value = t),
              class: "kx-search-input",
              type: "search",
              placeholder: "Search services",
              "aria-label": "Search services"
            }, null, 512), [
              [He, C.value]
            ]),
            C.value ? (v(), h("button", {
              key: 0,
              class: "kx-search-clear",
              onClick: e[1] || (e[1] = (t) => C.value = ""),
              "aria-label": "Clear search"
            }, [
              $(c(P), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])) : M("", !0)
          ]),
          $(c(oe), {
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
      l("div", Rt, [
        _.value && !o.value.length ? (v(), h("div", Tt, "Loading…")) : A.value ? (v(), h("section", Ot, [
          l("div", Lt, [
            $(c(P), { icon: "tabler:plug-x" })
          ]),
          e[6] || (e[6] = l("div", { class: "e-title" }, "Couldn't load connections", -1)),
          l("div", Ut, R(A.value), 1),
          $(c(oe), {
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
          u.value ? (v(), h("div", Dt, [
            $(c(P), { icon: "tabler:alert-circle" }),
            O(R(u.value), 1)
          ])) : M("", !0),
          c(F).length ? (v(), h("section", Vt, [
            e[9] || (e[9] = l("div", { class: "block-head" }, [
              l("h2", { class: "lt-section-header" }, "Your connections")
            ], -1)),
            l("div", Bt, [
              (v(!0), h(I, null, ie(c(F), (t) => (v(), h("div", {
                key: t.component_id,
                class: re(["live-card s-live", `state-${c(N)(t)}`])
              }, [
                $(rt, {
                  state: t,
                  onRetry: (b) => {
                    k.value = t.component_id, ge(t);
                  }
                }, null, 8, ["state", "onRetry"]),
                l("div", It, [
                  l("div", Kt, [
                    $(c(P), {
                      icon: c(p)(t),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Ht, [
                    l("button", {
                      class: "lc-add",
                      title: `Share ${t.name || t.provider}`,
                      "aria-label": `Share ${t.name || t.provider}`,
                      onClick: (b) => Ee(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(c(P), { icon: "tabler:share" })
                    ], 8, zt),
                    t.oauth ? M("", !0) : (v(), h("button", {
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
                    ], 8, Jt)),
                    c(s)(t) ? (v(), h("button", {
                      key: 1,
                      class: "lc-add",
                      title: `Reconnect ${t.name || t.provider}`,
                      "aria-label": `Reconnect ${t.name || t.provider}`,
                      onClick: (b) => Pe(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(c(P), { icon: "tabler:refresh" })
                    ], 8, Wt)) : M("", !0),
                    l("button", {
                      class: re(["lc-add lc-danger", k.value === t.component_id && "armed"]),
                      title: k.value === t.component_id ? "Click again to remove" : `Remove ${t.name || t.provider}`,
                      "aria-label": `Remove ${t.name || t.provider}`,
                      onClick: (b) => ge(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(c(P), {
                        icon: k.value === t.component_id ? "tabler:check" : "tabler:trash"
                      }, null, 8, ["icon"])
                    ], 10, qt)
                  ])
                ]),
                U((v(), h("div", Ft, [
                  O(R(t.name || t.provider || "Connection"), 1)
                ])), [
                  [c(X)]
                ]),
                U((v(), h("div", Gt, [
                  O(R(c(ce)(t)), 1)
                ])), [
                  [c(X)]
                ]),
                l("div", {
                  class: re(["lc-status", `state-${c(N)(t)}`])
                }, [
                  e[7] || (e[7] = l("span", { class: "dot" }, null, -1)),
                  l("span", Yt, R(c(w)(t)), 1),
                  (v(!0), h(I, null, ie(c(le)(t), (b) => U((v(), h("span", {
                    key: b,
                    class: "lc-secondary kx-cut"
                  }, [
                    O("· " + R(b), 1)
                  ])), [
                    [c(X)]
                  ])), 128))
                ], 2)
              ], 2))), 128))
            ]),
            V.value || B.value ? (v(), h("div", Zt, [
              l("span", null, R(o.value.length) + " of " + R(V.value || o.value.length) + " loaded", 1),
              B.value ? (v(), h("button", {
                key: 0,
                class: "ghost-action",
                disabled: _.value || f.value,
                onClick: Ce
              }, [
                $(c(P), {
                  icon: f.value ? "tabler:loader-2" : "tabler:chevron-down",
                  class: re(f.value && "spin")
                }, null, 8, ["icon", "class"]),
                e[8] || (e[8] = O(" Load more ", -1))
              ], 8, Qt)) : M("", !0)
            ])) : M("", !0)
          ])) : !C.value && g.value.length ? (v(), h("section", Xt, [
            l("div", en, [
              $(c(P), { icon: "tabler:plug-connected" })
            ]),
            e[10] || (e[10] = l("div", { class: "e-title" }, "Connect your first app", -1)),
            e[11] || (e[11] = l("div", { class: "e-sub" }, "Pick a service below — your agents and automations will read events and act through it.", -1))
          ])) : M("", !0),
          c(q).length ? (v(), h("section", tn, [
            l("div", nn, [
              l("h2", on, R(c(F).length ? "Add another" : "Available services"), 1)
            ]),
            l("div", sn, [
              (v(!0), h(I, null, ie(c(q), (t) => (v(), h("button", {
                key: c(y)(t),
                "data-provider-key": c(y)(t),
                class: "setup-card",
                onClick: (b) => pe(c(y)(t))
              }, [
                l("div", an, [
                  $(c(P), {
                    icon: c(m)(t),
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("div", ln, [
                  U((v(), h("div", cn, [
                    O(R(c(d)(t)), 1)
                  ])), [
                    [c(X)]
                  ]),
                  U((v(), h("div", dn, [
                    O(R(t.description || `Set up ${c(d)(t)}`), 1)
                  ])), [
                    [c(X)]
                  ])
                ]),
                $(c(P), {
                  icon: "tabler:arrow-right",
                  class: "setup-arrow",
                  "aria-hidden": "true"
                })
              ], 8, rn))), 128))
            ])
          ])) : C.value ? (v(), h("section", un, [
            l("div", pn, [
              $(c(P), { icon: "tabler:search-off" })
            ]),
            l("div", fn, "No services match “" + R(C.value) + "”", 1)
          ])) : !g.value.length && !o.value.length ? (v(), h("section", vn, [
            l("div", hn, [
              $(c(P), { icon: "tabler:plug-x" })
            ]),
            e[12] || (e[12] = l("div", { class: "e-title" }, "No providers available", -1)),
            e[13] || (e[13] = l("div", { class: "e-sub" }, "Install a provider module to add a connection here.", -1))
          ])) : M("", !0)
        ], 64))
      ]),
      x.value ? (v(), he(xt, {
        key: 0,
        connection: x.value,
        onClose: e[3] || (e[3] = (t) => x.value = null),
        onSaved: K
      }, null, 8, ["connection"])) : M("", !0),
      D.value ? (v(), he(We, {
        key: 1,
        providers: g.value,
        provider: G.value,
        reauth: Y.value,
        onClose: e[4] || (e[4] = (t) => D.value = !1),
        onConnected: Me
      }, null, 8, ["providers", "provider", "reauth"])) : M("", !0),
      Z.value ? (v(), h("div", {
        key: 2,
        ref_key: "shareHost",
        ref: a
      }, null, 512)) : M("", !0)
    ]));
  }
}), Sn = {
  rootComponent: mn,
  plugins: [De]
};
export {
  Sn as mountConfig
};
//# sourceMappingURL=lazy-mount-Bv8sNOjR.js.map
