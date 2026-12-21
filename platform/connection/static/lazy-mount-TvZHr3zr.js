import { B as Le, s as De, b as Ue, P as Be } from "./wc-runtime-P07ojyjC.js";
import { openBlock as v, createElementBlock as h, mergeProps as de, createElementVNode as l, defineComponent as ve, computed as Y, withModifiers as se, Fragment as J, createTextVNode as P, toDisplayString as M, createCommentVNode as R, createVNode as $, unref as a, watch as Ve, onBeforeUnmount as he, ref as w, onMounted as Ie, createBlock as pe, withCtx as re, renderList as fe, withDirectives as O, vModelRadio as ue, withKeys as Ke, vModelText as be, normalizeClass as oe, nextTick as He } from "vue";
import { s as Z, a as ze, v as F, _ as Je } from "./ConnectionPicker.vue_vue_type_script_setup_true_lang-CyXmsBkI.js";
import { on as ye, api as H, loadByTagName as We } from "@wippy-fe/proxy";
import { Icon as N } from "@iconify/vue";
import { a as z, C as qe, b as Fe, r as Ge, c as Ye } from "./status-D3GQbQc5.js";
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
  extends: De,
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
function nt(i, o, m, _, f, p) {
  return v(), h("div", de({
    class: i.cx("root"),
    role: "progressbar"
  }, i.ptmi("root")), [(v(), h("svg", de({
    class: i.cx("spin"),
    viewBox: "25 25 50 50",
    style: p.svgStyle
  }, i.ptm("spin")), [l("circle", de({
    class: i.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: i.fill,
    "stroke-width": i.strokeWidth,
    strokeMiterlimit: "10"
  }, i.ptm("circle")), null, 16, tt)], 16))], 16);
}
ke.render = nt;
const ot = { key: 0 }, st = /* @__PURE__ */ ve({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(i) {
    const o = i, m = Y(() => o.state.deletion_job === null || ["dead", "cancelled"].includes(o.state.deletion_job?.status || ""));
    return (_, f) => i.state.deleting_at ? (v(), h("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: f[1] || (f[1] = se(() => {
      }, ["stop"])),
      onKeydown: f[2] || (f[2] = se(() => {
      }, ["stop"]))
    }, [
      m.value ? (v(), h(J, { key: 0 }, [
        l("span", null, [
          f[3] || (f[3] = P("Deletion failed", -1)),
          i.state.deletion_job?.last_error ? (v(), h("span", ot, ": " + M(i.state.deletion_job.last_error), 1)) : R("", !0)
        ]),
        $(a(Z), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: f[0] || (f[0] = se((p) => _.$emit("retry"), ["stop"]))
        })
      ], 64)) : (v(), h(J, { key: 1 }, [
        $(a(ke), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        f[4] || (f[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : R("", !0);
  }
});
function G(i) {
  return !!i && typeof i == "object" && !Array.isArray(i);
}
function rt(i, o) {
  if (o == null) return o;
  switch (i) {
    case "boolean":
    case "checkbox":
      return typeof o == "boolean" ? o : o === "true" ? !0 : o === "false" ? !1 : o;
    case "number":
    case "integer": {
      if (typeof o == "number") return o;
      if (typeof o == "string" && o.trim() !== "") {
        const m = Number(o);
        if (!Number.isNaN(m)) return m;
      }
      return o;
    }
    case "object":
    case "array":
      if (typeof o == "string")
        try {
          const m = JSON.parse(o);
          if (m && typeof m == "object") return m;
        } catch {
        }
      return o;
    default:
      return o;
  }
}
function it(i, o) {
  if (!o) return i;
  const m = {};
  for (const [_, f] of Object.entries(i))
    m[_] = rt(o[_], f);
  return m;
}
function Ce(i, o, m) {
  if (o !== void 0 && !o) return null;
  const _ = G(i) ? i : {}, f = [
    _,
    G(_.data) ? _.data : null,
    G(_.payload) ? _.payload : null,
    G(_.detail) ? _.detail : null
  ].filter(Boolean);
  for (const p of f) {
    if (p.event !== "component.meta.changed" && p.event !== "component.deleting" && p.event !== "component.deleted") continue;
    const E = String(p.component_id || ""), k = String(_.topic || p.topic || "");
    if (o === void 0) {
      if (!E && (!k.startsWith("component.") || k === "component.")) continue;
    } else if (E && E !== o || !E && k !== `component.${o}`) continue;
    const x = E || o || k.slice(10);
    return p.event === "component.deleting" && typeof p.deletion_job_id == "string" && p.deletion_job_id ? { event: p.event, component_id: x, deletion_job_id: p.deletion_job_id } : p.event !== "component.meta.changed" ? { event: p.event, component_id: x } : {
      event: "component.meta.changed",
      component_id: x,
      meta: it(G(p.meta) ? p.meta : {}, m),
      deleted: Array.isArray(p.deleted) ? p.deleted.map(String) : []
    };
  }
  return null;
}
function at(i, o, m) {
  const _ = Ce(i, o, m);
  return _?.event === "component.meta.changed" ? _ : null;
}
function lt(i, o) {
  const m = Ce(i, o);
  return m && m.event !== "component.meta.changed" ? m : null;
}
function ct(i, o, m) {
  if (!i) return null;
  const _ = ye(`component.${i}`, (f) => {
    const p = at(f, i, m);
    p && o(p);
  });
  return typeof _ == "function" ? _ : null;
}
function dt(i, o, m, _) {
  const f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
  function E(C, S) {
    const y = i.value.find((T) => o(T) === C), c = p.get(C), g = S?.job_id || c?.state.deletion_job_id || y?.deletion_job_id, d = c ? c.state.deletion_job_id : y?.deleting_at ? y.deletion_job_id : void 0;
    if ((c || y?.deleting_at) && g === d || g && c?.superseded.has(g)) return;
    const r = {
      deleting_at: c?.state.deleting_at || y?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: g
    }, A = new Set(c?.superseded);
    for (const T of [c?.state.deletion_job_id, y?.deletion_job_id])
      T && T !== g && A.add(T);
    p.set(C, { state: r, superseded: A }), y && (Object.assign(y, r), y.deletion_job = void 0);
  }
  const k = Ve(() => i.value, (C, S = []) => {
    const y = C.filter((c) => !f.has(o(c)));
    for (const c of S)
      f.has(o(c)) || y.some((g) => o(g) === o(c)) || c.deleting_at && _?.(o(c));
    if (y.length !== C.length) {
      i.value = y;
      return;
    }
    for (const c of C) {
      c.deleting_at && c.deletion_job === void 0 && !S.includes(c) && (c.deletion_job = null);
      const g = p.get(o(c));
      if (g) {
        const r = c.deletion_job_id;
        c.deleting_at && r && r !== g.state.deletion_job_id && !g.superseded.has(r) && (g.state.deletion_job_id && g.superseded.add(g.state.deletion_job_id), g.state.deletion_job_id = r), r !== g.state.deletion_job_id && (c.deletion_job = void 0), Object.assign(c, g.state);
      }
      const d = S.find((r) => o(r) === o(c));
      c.deletion_job === void 0 && d?.deletion_job_id === c.deletion_job_id && (c.deletion_job = d?.deletion_job);
    }
  }, { immediate: !0 }), x = ye("@message", (C) => {
    const S = lt(C);
    if (!S) return;
    const y = i.value.find((c) => o(c) === S.component_id);
    S.event === "component.deleted" ? (y && !f.has(S.component_id) && _?.(S.component_id), f.add(S.component_id), p.delete(S.component_id), i.value = i.value.filter((c) => o(c) !== S.component_id)) : y && E(S.component_id, { job_id: S.deletion_job_id });
  });
  return he(() => {
    k(), typeof x == "function" && x();
  }), { acceptDeletion: E };
}
const ut = { class: "credential-editor" }, pt = {
  key: 0,
  role: "status"
}, ft = {
  key: 1,
  role: "alert"
}, vt = { key: 2 }, ht = ["disabled"], _t = { class: "kx-field-lbl" }, mt = { class: "credential-editor-actions" }, gt = ["onUpdate:modelValue", "name"], bt = ["onUpdate:modelValue", "name"], yt = ["onUpdate:modelValue", "name"], kt = ["onUpdate:modelValue", "aria-label", "onKeydown"], Ct = /* @__PURE__ */ ve({
  __name: "SecretsEditor",
  props: {
    connection: {}
  },
  emits: ["close", "saved"],
  setup(i, { emit: o }) {
    const m = i, _ = o, f = w([]), p = w(0), E = w(!0), k = w(!1), x = w(""), C = Y(() => f.value.some((g) => g.mode !== "keep"));
    function S(g, d) {
      let r = g;
      for (const A of d) {
        if (!r || typeof r != "object" || Array.isArray(r)) throw new Error("Credential presence is unavailable");
        r = r[A];
      }
      if (!r || typeof r != "object" || Array.isArray(r) || typeof r.set != "boolean") throw new Error("Credential presence is unavailable");
      return r.set;
    }
    function y() {
      for (const g of f.value) g.value = "";
    }
    he(y), Ie(async () => {
      try {
        const d = (await H.get(`/api/v1/connections/${encodeURIComponent(m.connection.component_id)}`)).data;
        if (!d.success || !Number.isInteger(d.context_revision) || !Array.isArray(d.secret_fields)) throw new Error("Credential presence is unavailable");
        f.value = d.secret_fields.map((r) => {
          if (!r || r.type !== "string" || !Array.isArray(r.path) || !r.path.length || r.path.some((A) => typeof A != "string" || !A)) throw new Error("Credential presence is unavailable");
          return { path: r.path, set: S(d.secrets, r.path), mode: "keep", value: "" };
        }), p.value = d.context_revision;
      } catch (g) {
        x.value = z(g);
      } finally {
        E.value = !1;
      }
    });
    async function c() {
      if (k.value || !C.value) return;
      if (x.value = "", f.value.some((d) => d.mode === "replace" && !d.value)) {
        x.value = "Enter a replacement or choose Clear.";
        return;
      }
      const g = f.value.filter((d) => d.mode !== "keep").map((d) => d.mode === "clear" ? { path: d.path, clear: !0 } : { path: d.path, value: d.value });
      k.value = !0;
      try {
        const { data: d } = await H.put(`/api/v1/connections/${encodeURIComponent(m.connection.component_id)}`, {
          secrets: g,
          expected_revision: p.value
        });
        if (!d?.success) throw new Error("Credential update failed");
        y(), _("saved"), _("close");
      } catch (d) {
        x.value = z(d);
      } finally {
        k.value = !1;
      }
    }
    return (g, d) => (v(), pe(a(ze), {
      visible: !0,
      modal: "",
      "append-to": "self",
      draggable: !1,
      class: "kx-modal",
      header: `${i.connection.name || "Connection"} credentials`,
      pt: { header: { class: "kx-modal-head" }, content: { class: "kx-dialog-content" }, footer: { class: "kx-modal-foot" } },
      "onUpdate:visible": d[1] || (d[1] = (r) => _("close"))
    }, {
      footer: re(() => [
        $(a(Z), {
          label: "Cancel",
          severity: "secondary",
          disabled: k.value,
          onClick: d[0] || (d[0] = (r) => _("close"))
        }, null, 8, ["disabled"]),
        $(a(Z), {
          "data-action": "save-secrets",
          label: k.value ? "Saving…" : "Save credentials",
          disabled: E.value || k.value || !C.value,
          onClick: c
        }, null, 8, ["label", "disabled"])
      ]),
      default: re(() => [
        l("div", ut, [
          E.value ? (v(), h("p", pt, "Loading credential status…")) : R("", !0),
          x.value ? (v(), h("p", ft, M(x.value), 1)) : R("", !0),
          !E.value && !x.value && !f.value.length ? (v(), h("p", vt, "This connection has no declared credentials.")) : R("", !0),
          (v(!0), h(J, null, fe(f.value, (r, A) => (v(), h("fieldset", {
            key: JSON.stringify(r.path),
            class: "kx-field",
            disabled: k.value
          }, [
            l("legend", _t, M(r.path.join(".")) + " — " + M(r.set ? "Set" : "Not set"), 1),
            l("div", mt, [
              l("label", null, [
                O(l("input", {
                  "onUpdate:modelValue": (T) => r.mode = T,
                  type: "radio",
                  name: `secret-${A}`,
                  value: "keep"
                }, null, 8, gt), [
                  [ue, r.mode]
                ]),
                d[2] || (d[2] = P(" Keep", -1))
              ]),
              l("label", null, [
                O(l("input", {
                  "onUpdate:modelValue": (T) => r.mode = T,
                  type: "radio",
                  name: `secret-${A}`,
                  value: "replace"
                }, null, 8, bt), [
                  [ue, r.mode]
                ]),
                d[3] || (d[3] = P(" Replace", -1))
              ]),
              l("label", null, [
                O(l("input", {
                  "onUpdate:modelValue": (T) => r.mode = T,
                  type: "radio",
                  name: `secret-${A}`,
                  value: "clear"
                }, null, 8, yt), [
                  [ue, r.mode]
                ]),
                d[4] || (d[4] = P(" Clear", -1))
              ])
            ]),
            r.mode === "replace" ? O((v(), h("input", {
              key: 0,
              "onUpdate:modelValue": (T) => r.value = T,
              type: "password",
              autocomplete: "new-password",
              class: "kx-input",
              "aria-label": `Replace ${r.path.join(".")}`,
              onKeydown: Ke(se(c, ["prevent"]), ["enter"])
            }, null, 40, kt)), [
              [be, r.value]
            ]) : R("", !0)
          ], 8, ht))), 128))
        ])
      ]),
      _: 1
    }, 8, ["header"]));
  }
});
function $t() {
  let i = 0;
  return () => {
    const o = ++i;
    return () => o === i;
  };
}
function St({ providers: i, connections: o, search: m, confirmId: _ }) {
  const f = (n) => n.provider ?? "", p = (n) => n.title ?? n.name ?? n.oauth_provider ?? "Provider", E = (n) => n.icon || "tabler:plug", k = Y(() => {
    const n = {};
    for (const u of i.value) {
      const j = f(u);
      j && (n[j] = u);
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
    return new Set((n.scopes_granted ?? []).filter((u) => typeof u == "string" && u.length > 0));
  }
  function c(n) {
    return new Set((n?.default_scopes ?? []).filter((u) => typeof u == "string" && u.length > 0));
  }
  function g(n) {
    return (n?.available_scopes ?? []).map((u) => u.scope).filter((u) => typeof u == "string" && u.length > 0);
  }
  function d(n) {
    const u = c(n);
    return g(n).some((j) => !u.has(j));
  }
  function r(n) {
    if (!n.oauth) return !1;
    const u = C(n);
    if (!d(u)) return !1;
    const j = y(n), U = c(u);
    if (j.size === 0 || U.size === 0) return !1;
    for (const ie of j)
      if (!U.has(ie)) return !1;
    return !0;
  }
  function A(n) {
    return Ge(n.connection_state, n.expires_at);
  }
  function T(n) {
    const u = A(n);
    return u === "connected" && r(n) ? "warn" : Fe[u];
  }
  function Q(n) {
    const u = A(n);
    return u === "connected" && r(n) ? "Limited access" : qe[u];
  }
  function X(n) {
    const u = Number(n.expires_at || 0);
    if (!u) return "";
    const j = u - Math.floor(Date.now() / 1e3);
    return j <= 0 ? "token expired" : j < 3600 ? `expires in ${Math.max(1, Math.floor(j / 60))}m` : j < 86400 ? `expires in ${Math.floor(j / 3600)}h` : `expires in ${Math.floor(j / 86400)}d`;
  }
  function ee(n) {
    const u = [];
    if (n.provider && u.push(n.provider), n.oauth) {
      r(n) && u.push("sign-in only");
      const j = X(n);
      j && u.push(j), Number(n.scope_count || 0) > 0 && u.push(`${n.scope_count} scope${n.scope_count === 1 ? "" : "s"}`);
    }
    return u.join(" · ");
  }
  function W(n) {
    if (_.value === n.component_id) return "Click the check again to remove this connection.";
    switch (A(n)) {
      case "connected":
        return r(n) ? `This connection is limited to sign-in. ${S(n) ? "Reconnect to grant service access." : "Ask the connection owner to grant service access."}` : n.oauth ? "OAuth connection available for agents and automations." : "Connection available for agents and automations.";
      case "expired":
        return `The stored access token has expired. ${L(n)}`;
      case "needs_reauth":
        return ["This connection must be reauthorized.", L(n), n.reauth_reason].filter(Boolean).join(" ");
      case "disabled":
        return "This connection is disabled and will not be used.";
      case "error":
        return `This connection is unavailable. ${L(n, "Ask the connection owner to check it.")}`;
      case "unknown":
        return "Connection availability could not be verified.";
    }
  }
  function L(n, u = "Ask the connection owner to reconnect.") {
    return S(n) ? "Reconnect to restore access." : n.can_edit === !0 ? "Check the provider configuration." : u;
  }
  function D(n) {
    const u = m.value.trim().toLowerCase();
    return !u || n.toLowerCase().includes(u);
  }
  const B = Y(() => i.value.filter((n) => D(`${p(n)} ${n.description ?? ""} ${(n.classes ?? []).join(" ")}`))), te = Y(() => o.value.filter((n) => D(`${n.name ?? ""} ${n.provider ?? ""}`)));
  return {
    providerKey: f,
    providerLabel: p,
    providerIcon: E,
    connIcon: x,
    providerForConnection: C,
    canReconnect: S,
    grantedScopeSet: y,
    defaultScopeSet: c,
    availableScopeValues: g,
    hasOptionalProviderScopes: d,
    hasSignInOnlyScopes: r,
    connectionState: A,
    statusClass: T,
    statusLabel: Q,
    expiryText: X,
    statusDetail: ee,
    connectionDescription: W,
    filteredProviders: B,
    filteredConnections: te
  };
}
const xt = { class: "conn-page" }, wt = { class: "kx-head" }, jt = { class: "kx-head-icon" }, Et = { class: "kx-head-actions" }, At = {
  class: "kx-search kx-search-bar",
  role: "search"
}, Nt = { class: "conn-body" }, Rt = {
  key: 0,
  class: "conn-loading"
}, Tt = {
  key: 1,
  class: "conn-empty au d1"
}, Mt = { class: "lt-empty-hero is-danger" }, Pt = { class: "e-sub" }, Ot = {
  key: 0,
  class: "msg err au"
}, Lt = {
  key: 1,
  class: "block au d1"
}, Dt = { class: "live-grid" }, Ut = { class: "lc-top" }, Bt = { class: "lc-ico" }, Vt = { class: "lc-top-r" }, It = ["title", "aria-label", "onClick", "disabled"], Kt = ["aria-label", "title", "disabled", "onClick"], Ht = ["title", "aria-label", "onClick", "disabled"], zt = ["title", "aria-label", "onClick", "disabled"], Jt = { class: "lc-name kx-cut" }, Wt = { class: "lc-desc" }, qt = { class: "lc-primary" }, Ft = {
  key: 0,
  class: "lc-secondary kx-cut"
}, Gt = {
  key: 0,
  class: "list-foot"
}, Yt = ["disabled"], Zt = {
  key: 2,
  class: "conn-empty au d1"
}, Qt = { class: "lt-empty-hero is-success" }, Xt = {
  key: 3,
  class: "block au d2"
}, en = { class: "block-head" }, tn = { class: "lt-section-header" }, nn = { class: "setup-grid" }, on = ["data-provider-key", "onClick"], sn = { class: "setup-ico" }, rn = { class: "setup-text" }, an = { class: "setup-name kx-cut" }, ln = { class: "setup-desc kx-cut" }, cn = {
  key: 4,
  class: "conn-empty au d1"
}, dn = { class: "lt-empty-hero is-info" }, un = { class: "e-title" }, pn = {
  key: 5,
  class: "conn-empty au d2"
}, fn = { class: "lt-empty-hero is-info" }, vn = 100, hn = /* @__PURE__ */ ve({
  __name: "connections",
  setup(i) {
    const o = w([]), m = w([]), _ = w(!0), f = w(!1), p = w(""), E = w(""), k = w(""), x = w(null), C = w(""), S = St({ providers: m, connections: o, search: C, confirmId: k }), {
      providerKey: y,
      providerLabel: c,
      providerIcon: g,
      connIcon: d,
      canReconnect: r,
      statusClass: A,
      statusLabel: T,
      statusDetail: Q,
      connectionDescription: X,
      filteredProviders: ee,
      filteredConnections: W
    } = S, L = w(0), D = w(!1), B = w(!1), te = w(void 0), n = w(void 0), u = w(!1), j = w(null), U = w(null);
    function ie(s) {
      return `/api/v1/connections?${new URLSearchParams({
        limit: String(vn),
        offset: String(s)
      }).toString()}`;
    }
    async function _e(s) {
      const { data: e } = await H.get(ie(s));
      if (!e?.success) throw Object.assign(new Error("Could not load connections."), { response: { data: e } });
      return e;
    }
    const me = $t();
    async function V() {
      const s = me();
      _.value = !0, f.value = !1, p.value = "", E.value = "";
      try {
        const [e, t, b] = await Promise.all([
          _e(0),
          H.get("/api/v1/oauth/providers/discover"),
          H.get("/api/v1/connections/providers/discover")
        ]);
        if (!s()) return;
        o.value = e.connections ?? [], L.value = Number(e.total_count ?? o.value.length), D.value = !!e.has_more, le(), m.value = Se([
          ...t.data?.providers ?? [],
          ...b.data?.providers ?? []
        ]);
      } catch (e) {
        if (!s()) return;
        o.value.length ? p.value = z(e) : E.value = z(e), le();
      } finally {
        s() && (_.value = !1);
      }
    }
    async function $e() {
      if (_.value || f.value || !D.value) return;
      const s = me();
      f.value = !0, p.value = "";
      try {
        const e = await _e(o.value.length);
        if (!s()) return;
        const t = e.connections ?? [];
        o.value = [...o.value, ...t], L.value = Number(e.total_count ?? L.value), D.value = !!e.has_more, le();
      } catch (e) {
        s() && (p.value = z(e));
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
        const q = xe(e.scopes_granted);
        b.scopes_granted = q, b.scope_count = q.length;
      }
      typeof e.oauth_connection == "boolean" && (b.oauth = e.oauth_connection);
      const K = { ...s, ...b };
      for (const q of t) {
        const Oe = q === "title" ? "name" : q;
        delete K[Oe];
      }
      return K;
    }
    const I = /* @__PURE__ */ new Map(), ne = /* @__PURE__ */ new Set();
    let ae = 0;
    function je(s, e) {
      o.value = o.value.map((t) => t.component_id === s ? we(t, e.meta || {}, e.deleted || []) : t);
    }
    function Ee() {
      ae++, ne.clear();
      for (const s of I.values()) s();
      I.clear();
    }
    function le() {
      const s = new Set(o.value.map((t) => t.component_id).filter(Boolean));
      for (const [t, b] of I)
        s.has(t) || (b(), I.delete(t));
      const e = ae;
      for (const t of s) {
        if (I.has(t) || ne.has(t)) continue;
        ne.add(t);
        const b = ct(t, (K) => je(t, K), Ye);
        if (ne.delete(t), !!b) {
          if (e !== ae || !o.value.some((K) => K.component_id === t)) {
            b();
            continue;
          }
          I.set(t, b);
        }
      }
    }
    function ce(s, e) {
      te.value = s, n.value = e, B.value = !0;
    }
    async function Ae(s) {
      j.value = s, u.value = !0, await He(), await Re();
    }
    function Ne() {
      u.value = !1, j.value = null;
    }
    async function Re() {
      const s = j.value;
      if (!U.value || !s) return;
      if (U.value.innerHTML = "", !customElements.get("kickside-share"))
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
      })), e.style.display = "block", e.addEventListener("close", Ne), U.value.appendChild(e);
    }
    function Te(s) {
      if (!s.provider || !r(s) || s.deleting_at) return;
      const e = m.value.find((t) => y(t) === s.provider);
      if (e?.credential_schema && !s.oauth && !e.create_ui_id) {
        x.value = s;
        return;
      }
      ce(s.provider, s.oauth || e?.create_ui_id ? { componentId: s.component_id, name: s.name } : void 0);
    }
    function Me() {
      B.value = !1, n.value = void 0, o.value = [], V();
    }
    async function ge(s) {
      if (k.value !== s.component_id) {
        k.value = s.component_id;
        return;
      }
      k.value = "", p.value = "";
      try {
        const { data: e } = await H.delete(`/api/v1/connections/${encodeURIComponent(s.component_id)}`);
        if (!e?.success) throw new Error(e?.error || "delete failed");
        Pe(s.component_id, e), await V();
      } catch (e) {
        p.value = z(e);
      }
    }
    Ue(V), he(Ee);
    const { acceptDeletion: Pe } = dt(o, (s) => s.component_id, void 0, V);
    return (s, e) => (v(), h("div", xt, [
      l("header", wt, [
        l("div", jt, [
          $(a(N), {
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
            $(a(N), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            O(l("input", {
              "onUpdate:modelValue": e[0] || (e[0] = (t) => C.value = t),
              class: "kx-search-input",
              type: "search",
              placeholder: "Search services",
              "aria-label": "Search services"
            }, null, 512), [
              [be, C.value]
            ]),
            C.value ? (v(), h("button", {
              key: 0,
              class: "kx-search-clear",
              onClick: e[1] || (e[1] = (t) => C.value = ""),
              "aria-label": "Clear search"
            }, [
              $(a(N), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])) : R("", !0)
          ]),
          $(a(Z), {
            label: "Connect app",
            onClick: e[2] || (e[2] = (t) => ce())
          }, {
            icon: re(() => [
              $(a(N), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])
      ]),
      l("div", Nt, [
        _.value && !o.value.length ? (v(), h("div", Rt, "Loading…")) : E.value ? (v(), h("section", Tt, [
          l("div", Mt, [
            $(a(N), { icon: "tabler:plug-x" })
          ]),
          e[6] || (e[6] = l("div", { class: "e-title" }, "Couldn't load connections", -1)),
          l("div", Pt, M(E.value), 1),
          $(a(Z), {
            label: "Try again",
            class: "conn-retry",
            onClick: V
          }, {
            icon: re(() => [
              $(a(N), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])) : (v(), h(J, { key: 2 }, [
          p.value ? (v(), h("div", Ot, [
            $(a(N), { icon: "tabler:alert-circle" }),
            P(M(p.value), 1)
          ])) : R("", !0),
          a(W).length ? (v(), h("section", Lt, [
            e[9] || (e[9] = l("div", { class: "block-head" }, [
              l("h2", { class: "lt-section-header" }, "Your connections")
            ], -1)),
            l("div", Dt, [
              (v(!0), h(J, null, fe(a(W), (t) => (v(), h("div", {
                key: t.component_id,
                class: oe(["live-card s-live", `state-${a(A)(t)}`])
              }, [
                $(st, {
                  state: t,
                  onRetry: (b) => {
                    k.value = t.component_id, ge(t);
                  }
                }, null, 8, ["state", "onRetry"]),
                l("div", Ut, [
                  l("div", Bt, [
                    $(a(N), {
                      icon: a(d)(t),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Vt, [
                    l("button", {
                      class: "lc-add",
                      title: `Share ${t.name || t.provider}`,
                      "aria-label": `Share ${t.name || t.provider}`,
                      onClick: (b) => Ae(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(a(N), { icon: "tabler:share" })
                    ], 8, It),
                    t.oauth ? R("", !0) : (v(), h("button", {
                      key: 0,
                      class: "lc-add",
                      "aria-label": `Credentials ${t.name || t.provider}`,
                      title: `Credentials ${t.name || t.provider}`,
                      disabled: !!t.deleting_at,
                      onClick: (b) => x.value = t
                    }, [
                      $(a(N), {
                        icon: "tabler:key",
                        "aria-hidden": "true"
                      })
                    ], 8, Kt)),
                    a(r)(t) ? (v(), h("button", {
                      key: 1,
                      class: "lc-add",
                      title: `Reconnect ${t.name || t.provider}`,
                      "aria-label": `Reconnect ${t.name || t.provider}`,
                      onClick: (b) => Te(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(a(N), { icon: "tabler:refresh" })
                    ], 8, Ht)) : R("", !0),
                    l("button", {
                      class: oe(["lc-add lc-danger", k.value === t.component_id && "armed"]),
                      title: k.value === t.component_id ? "Click again to remove" : `Remove ${t.name || t.provider}`,
                      "aria-label": `Remove ${t.name || t.provider}`,
                      onClick: (b) => ge(t),
                      disabled: !!t.deleting_at
                    }, [
                      $(a(N), {
                        icon: k.value === t.component_id ? "tabler:check" : "tabler:trash"
                      }, null, 8, ["icon"])
                    ], 10, zt)
                  ])
                ]),
                O((v(), h("div", Jt, [
                  P(M(t.name || t.provider || "Connection"), 1)
                ])), [
                  [a(F)]
                ]),
                O((v(), h("div", Wt, [
                  P(M(a(X)(t)), 1)
                ])), [
                  [a(F)]
                ]),
                l("div", {
                  class: oe(["lc-status", `state-${a(A)(t)}`])
                }, [
                  e[7] || (e[7] = l("span", { class: "dot" }, null, -1)),
                  l("span", qt, M(a(T)(t)), 1),
                  a(Q)(t) ? O((v(), h("span", Ft, [
                    P("· " + M(a(Q)(t)), 1)
                  ])), [
                    [a(F)]
                  ]) : R("", !0)
                ], 2)
              ], 2))), 128))
            ]),
            L.value || D.value ? (v(), h("div", Gt, [
              l("span", null, M(o.value.length) + " of " + M(L.value || o.value.length) + " loaded", 1),
              D.value ? (v(), h("button", {
                key: 0,
                class: "ghost-action",
                disabled: _.value || f.value,
                onClick: $e
              }, [
                $(a(N), {
                  icon: f.value ? "tabler:loader-2" : "tabler:chevron-down",
                  class: oe(f.value && "spin")
                }, null, 8, ["icon", "class"]),
                e[8] || (e[8] = P(" Load more ", -1))
              ], 8, Yt)) : R("", !0)
            ])) : R("", !0)
          ])) : !C.value && m.value.length ? (v(), h("section", Zt, [
            l("div", Qt, [
              $(a(N), { icon: "tabler:plug-connected" })
            ]),
            e[10] || (e[10] = l("div", { class: "e-title" }, "Connect your first app", -1)),
            e[11] || (e[11] = l("div", { class: "e-sub" }, "Pick a service below — your agents and automations will read events and act through it.", -1))
          ])) : R("", !0),
          a(ee).length ? (v(), h("section", Xt, [
            l("div", en, [
              l("h2", tn, M(a(W).length ? "Add another" : "Available services"), 1)
            ]),
            l("div", nn, [
              (v(!0), h(J, null, fe(a(ee), (t) => (v(), h("button", {
                key: a(y)(t),
                "data-provider-key": a(y)(t),
                class: "setup-card",
                onClick: (b) => ce(a(y)(t))
              }, [
                l("div", sn, [
                  $(a(N), {
                    icon: a(g)(t),
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("div", rn, [
                  O((v(), h("div", an, [
                    P(M(a(c)(t)), 1)
                  ])), [
                    [a(F)]
                  ]),
                  O((v(), h("div", ln, [
                    P(M(t.description || `Set up ${a(c)(t)}`), 1)
                  ])), [
                    [a(F)]
                  ])
                ]),
                $(a(N), {
                  icon: "tabler:arrow-right",
                  class: "setup-arrow",
                  "aria-hidden": "true"
                })
              ], 8, on))), 128))
            ])
          ])) : C.value ? (v(), h("section", cn, [
            l("div", dn, [
              $(a(N), { icon: "tabler:search-off" })
            ]),
            l("div", un, "No services match “" + M(C.value) + "”", 1)
          ])) : !m.value.length && !o.value.length ? (v(), h("section", pn, [
            l("div", fn, [
              $(a(N), { icon: "tabler:plug-x" })
            ]),
            e[12] || (e[12] = l("div", { class: "e-title" }, "No providers available", -1)),
            e[13] || (e[13] = l("div", { class: "e-sub" }, "Install a provider module to add a connection here.", -1))
          ])) : R("", !0)
        ], 64))
      ]),
      x.value ? (v(), pe(Ct, {
        key: 0,
        connection: x.value,
        onClose: e[3] || (e[3] = (t) => x.value = null),
        onSaved: V
      }, null, 8, ["connection"])) : R("", !0),
      B.value ? (v(), pe(Je, {
        key: 1,
        providers: m.value,
        provider: te.value,
        reauth: n.value,
        onClose: e[4] || (e[4] = (t) => B.value = !1),
        onConnected: Me
      }, null, 8, ["providers", "provider", "reauth"])) : R("", !0),
      u.value ? (v(), h("div", {
        key: 2,
        ref_key: "shareHost",
        ref: U
      }, null, 512)) : R("", !0)
    ]));
  }
}), Cn = {
  rootComponent: hn,
  plugins: [Be]
};
export {
  Cn as mountConfig
};
//# sourceMappingURL=lazy-mount-TvZHr3zr.js.map
