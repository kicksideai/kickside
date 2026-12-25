import { B as Ke, s as We, b as qe, P as Ge } from "./wc-runtime-P07ojyjC.js";
import { openBlock as u, createElementBlock as p, mergeProps as fe, createElementVNode as a, defineComponent as $e, computed as D, withModifiers as ve, Fragment as z, createTextVNode as L, toDisplayString as w, createCommentVNode as A, createVNode as k, unref as l, watch as xe, onBeforeUnmount as we, ref as $, withDirectives as H, vModelText as Je, withCtx as Se, normalizeClass as I, renderList as he, createBlock as Ye, nextTick as Ze } from "vue";
import { s as _e, v as Z, _ as Qe } from "./ConnectionPicker.vue_vue_type_script_setup_true_lang-BRvsm6kT.js";
import { on as je, api as ie, loadByTagName as Xe } from "@wippy-fe/proxy";
import { Icon as x } from "@iconify/vue";
import { C as et, b as tt, r as nt, a as re, c as ot } from "./status-D3GQbQc5.js";
var st = `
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
`, it = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, rt = Ke.extend({
  name: "progressspinner",
  style: st,
  classes: it
}), at = {
  name: "BaseProgressSpinner",
  extends: We,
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
  style: rt,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ee = {
  name: "ProgressSpinner",
  extends: at,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, lt = ["fill", "stroke-width"];
function ct(r, s, h, _, v, c) {
  return u(), p("div", fe({
    class: r.cx("root"),
    role: "progressbar"
  }, r.ptmi("root")), [(u(), p("svg", fe({
    class: r.cx("spin"),
    viewBox: "25 25 50 50",
    style: c.svgStyle
  }, r.ptm("spin")), [a("circle", fe({
    class: r.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: r.fill,
    "stroke-width": r.strokeWidth,
    strokeMiterlimit: "10"
  }, r.ptm("circle")), null, 16, lt)], 16))], 16);
}
Ee.render = ct;
const dt = { key: 0 }, ut = /* @__PURE__ */ $e({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(r) {
    const s = r, h = D(() => s.state.deletion_job === null || ["dead", "cancelled"].includes(s.state.deletion_job?.status || ""));
    return (_, v) => r.state.deleting_at ? (u(), p("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: v[1] || (v[1] = ve(() => {
      }, ["stop"])),
      onKeydown: v[2] || (v[2] = ve(() => {
      }, ["stop"]))
    }, [
      h.value ? (u(), p(z, { key: 0 }, [
        a("span", null, [
          v[3] || (v[3] = L("Deletion failed", -1)),
          r.state.deletion_job?.last_error ? (u(), p("span", dt, ": " + w(r.state.deletion_job.last_error), 1)) : A("", !0)
        ]),
        k(l(_e), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: v[0] || (v[0] = ve((c) => _.$emit("retry"), ["stop"]))
        })
      ], 64)) : (u(), p(z, { key: 1 }, [
        k(l(Ee), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        v[4] || (v[4] = a("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : A("", !0);
  }
});
function Q(r) {
  return !!r && typeof r == "object" && !Array.isArray(r);
}
function pt(r, s) {
  if (s == null) return s;
  switch (r) {
    case "boolean":
    case "checkbox":
      return typeof s == "boolean" ? s : s === "true" ? !0 : s === "false" ? !1 : s;
    case "number":
    case "integer": {
      if (typeof s == "number") return s;
      if (typeof s == "string" && s.trim() !== "") {
        const h = Number(s);
        if (!Number.isNaN(h)) return h;
      }
      return s;
    }
    case "object":
    case "array":
      if (typeof s == "string")
        try {
          const h = JSON.parse(s);
          if (h && typeof h == "object") return h;
        } catch {
        }
      return s;
    default:
      return s;
  }
}
function ft(r, s) {
  if (!s) return r;
  const h = {};
  for (const [_, v] of Object.entries(r))
    h[_] = pt(s[_], v);
  return h;
}
function Pe(r, s, h) {
  if (s !== void 0 && !s) return null;
  const _ = Q(r) ? r : {}, v = [
    _,
    Q(_.data) ? _.data : null,
    Q(_.payload) ? _.payload : null,
    Q(_.detail) ? _.detail : null
  ].filter(Boolean);
  for (const c of v) {
    if (c.event !== "component.meta.changed" && c.event !== "component.deleting" && c.event !== "component.deleted") continue;
    const P = String(c.component_id || ""), S = String(_.topic || c.topic || "");
    if (s === void 0) {
      if (!P && (!S.startsWith("component.") || S === "component.")) continue;
    } else if (P && P !== s || !P && S !== `component.${s}`) continue;
    const j = P || s || S.slice(10);
    return c.event === "component.deleting" && typeof c.deletion_job_id == "string" && c.deletion_job_id ? { event: c.event, component_id: j, deletion_job_id: c.deletion_job_id } : c.event !== "component.meta.changed" ? { event: c.event, component_id: j } : {
      event: "component.meta.changed",
      component_id: j,
      meta: ft(Q(c.meta) ? c.meta : {}, h),
      deleted: Array.isArray(c.deleted) ? c.deleted.map(String) : []
    };
  }
  return null;
}
function vt(r, s, h) {
  const _ = Pe(r, s, h);
  return _?.event === "component.meta.changed" ? _ : null;
}
function ht(r, s) {
  const h = Pe(r, s);
  return h && h.event !== "component.meta.changed" ? h : null;
}
function _t(r, s, h) {
  if (!r) return null;
  const _ = je(`component.${r}`, (v) => {
    const c = vt(v, r, h);
    c && s(c);
  });
  return typeof _ == "function" ? _ : null;
}
function mt(r, s, h, _) {
  const v = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  function P(m, C) {
    const b = r.value.find((E) => s(E) === m), d = c.get(m), y = C?.job_id || d?.state.deletion_job_id || b?.deletion_job_id, B = d ? d.state.deletion_job_id : b?.deleting_at ? b.deletion_job_id : void 0;
    if ((d || b?.deleting_at) && y === B || y && d?.superseded.has(y)) return;
    const N = {
      deleting_at: d?.state.deleting_at || b?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: y
    }, R = new Set(d?.superseded);
    for (const E of [d?.state.deletion_job_id, b?.deletion_job_id])
      E && E !== y && R.add(E);
    c.set(m, { state: N, superseded: R }), b && (Object.assign(b, N), b.deletion_job = void 0);
  }
  const S = xe(() => r.value, (m, C = []) => {
    const b = m.filter((d) => !v.has(s(d)));
    for (const d of C)
      v.has(s(d)) || b.some((y) => s(y) === s(d)) || d.deleting_at && _?.(s(d));
    if (b.length !== m.length) {
      r.value = b;
      return;
    }
    for (const d of m) {
      d.deleting_at && d.deletion_job === void 0 && !C.includes(d) && (d.deletion_job = null);
      const y = c.get(s(d));
      if (y) {
        const N = d.deletion_job_id;
        d.deleting_at && N && N !== y.state.deletion_job_id && !y.superseded.has(N) && (y.state.deletion_job_id && y.superseded.add(y.state.deletion_job_id), y.state.deletion_job_id = N), N !== y.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, y.state);
      }
      const B = C.find((N) => s(N) === s(d));
      d.deletion_job === void 0 && B?.deletion_job_id === d.deletion_job_id && (d.deletion_job = B?.deletion_job);
    }
  }, { immediate: !0 }), j = je("@message", (m) => {
    const C = ht(m);
    if (!C) return;
    const b = r.value.find((d) => s(d) === C.component_id);
    C.event === "component.deleted" ? (b && !v.has(C.component_id) && _?.(C.component_id), v.add(C.component_id), c.delete(C.component_id), r.value = r.value.filter((d) => s(d) !== C.component_id)) : b && P(C.component_id, { job_id: C.deletion_job_id });
  });
  return we(() => {
    S(), typeof j == "function" && j();
  }), { acceptDeletion: P };
}
function gt() {
  let r = 0;
  return () => {
    const s = ++r;
    return () => s === r;
  };
}
function bt({ providers: r, connections: s, search: h, confirmId: _ }) {
  const v = (t) => t.provider ?? "", c = (t) => t.title ?? t.name ?? t.oauth_provider ?? "Provider", P = (t) => t.icon || "tabler:plug", S = D(() => {
    const t = {};
    for (const i of r.value) {
      const g = v(i);
      g && (t[g] = i);
    }
    return t;
  });
  function j(t) {
    return t.icon || S.value[t.provider || ""]?.icon || "tabler:plug-connected";
  }
  function m(t) {
    return t.provider ? S.value[t.provider] : void 0;
  }
  function C(t) {
    return t.can_edit === !0 && !!m(t);
  }
  function b(t) {
    return new Set((t.scopes_granted ?? []).filter((i) => typeof i == "string" && i.length > 0));
  }
  function d(t) {
    return new Set((t?.default_scopes ?? []).filter((i) => typeof i == "string" && i.length > 0));
  }
  function y(t) {
    return (t?.available_scopes ?? []).map((i) => i.scope).filter((i) => typeof i == "string" && i.length > 0);
  }
  function B(t) {
    const i = d(t);
    return y(t).some((g) => !i.has(g));
  }
  function N(t) {
    const i = m(t), g = d(i), M = b(t);
    return y(i).filter((T) => !g.has(T) && M.has(T)).length;
  }
  function R(t) {
    if (!t.oauth) return !1;
    const i = m(t);
    if (!B(i)) return !1;
    const g = b(t), M = d(i);
    if (g.size === 0 || M.size === 0) return !1;
    for (const T of g)
      if (!M.has(T)) return !1;
    return !0;
  }
  function E(t) {
    return nt(t.connection_state, t.expires_at);
  }
  function ae(t) {
    const i = E(t);
    return i === "connected" && R(t) ? "warn" : tt[i];
  }
  function K(t) {
    const i = E(t);
    return i === "connected" && R(t) ? "Limited access" : et[i];
  }
  function X(t) {
    const i = Number(t.expires_at || 0);
    if (!i) return "";
    const g = i - Math.floor(Date.now() / 1e3);
    return g <= 0 ? "token expired" : g < 3600 ? `expires in ${Math.max(1, Math.floor(g / 60))}m` : g < 86400 ? `expires in ${Math.floor(g / 3600)}h` : `expires in ${Math.floor(g / 86400)}d`;
  }
  function W(t) {
    const i = [], g = m(t);
    if (g ? i.push(c(g)) : t.provider && i.push(t.provider), t.oauth) {
      R(t) && i.push("sign-in only");
      const M = E(t) === "expired" ? "" : X(t);
      M && i.push(M);
      const T = N(t);
      T > 0 && i.push(`${T} permission${T === 1 ? "" : "s"}`);
    }
    return i;
  }
  function O(t) {
    if (_.value === t.component_id) return "Click the check again to remove this connection.";
    switch (E(t)) {
      case "connected":
        return R(t) ? `This connection is limited to sign-in. ${C(t) ? "Reconnect to grant service access." : "Ask the connection owner to grant service access."}` : t.oauth ? "OAuth connection available for agents and automations." : "Connection available for agents and automations.";
      case "expired":
        return `The stored access token has expired. ${U(t)}`;
      case "needs_reauth":
        return `${ee(t.reauth_reason || "This connection must be reauthorized")} ${U(t)}`;
      case "disabled":
        return "This connection is disabled and will not be used.";
      case "error":
        return `This connection is unavailable. ${U(t, "Ask the connection owner to check it.")}`;
      case "unknown":
        return "Connection availability could not be verified.";
    }
  }
  function ee(t) {
    const i = t.charAt(0).toUpperCase() + t.slice(1);
    return /[.!?]$/.test(i) ? i : `${i}.`;
  }
  function U(t, i = "Ask the connection owner to reconnect.") {
    return C(t) ? "Reconnect to restore access." : t.can_edit === !0 ? "Check the provider configuration." : i;
  }
  function q(t) {
    const i = h.value.trim().toLowerCase();
    return !i || t.toLowerCase().includes(i);
  }
  const G = D(() => r.value.filter((t) => q(`${c(t)} ${t.description ?? ""} ${(t.classes ?? []).join(" ")}`))), te = D(() => s.value.filter((t) => {
    const i = m(t), g = `${t.name ?? ""} ${t.provider ?? ""} ${i ? c(i) : ""} ${K(t)}`;
    return q(g);
  }));
  return {
    providerKey: v,
    providerLabel: c,
    providerIcon: P,
    connIcon: j,
    providerForConnection: m,
    canReconnect: C,
    grantedScopeSet: b,
    defaultScopeSet: d,
    availableScopeValues: y,
    hasOptionalProviderScopes: B,
    hasSignInOnlyScopes: R,
    connectionState: E,
    statusClass: ae,
    statusLabel: K,
    expiryText: X,
    statusParts: W,
    connectionDescription: O,
    filteredProviders: G,
    filteredConnections: te
  };
}
const yt = { class: "conn-page" }, kt = { class: "kx-head" }, Ct = { class: "kx-head-icon" }, St = { class: "kx-head-actions" }, $t = {
  class: "kx-search kx-search-bar",
  role: "search"
}, xt = { class: "conn-body" }, wt = {
  key: 0,
  class: "conn-loading"
}, jt = {
  key: 1,
  class: "conn-empty au d1"
}, Et = { class: "lt-empty-hero is-danger" }, Pt = { class: "e-sub" }, Nt = {
  key: 0,
  class: "msg err au"
}, At = {
  key: 1,
  class: "block au d1"
}, Tt = { class: "block-head" }, Mt = { class: "block-head-title" }, Rt = { class: "conn-count-pill" }, Ot = {
  key: 0,
  class: "conn-filters",
  role: "group",
  "aria-label": "Filter connections by status"
}, Lt = ["aria-pressed"], Bt = { class: "conn-filter-n" }, Dt = ["aria-pressed"], It = { class: "conn-filter-n" }, Ut = ["aria-pressed"], Vt = { class: "conn-filter-n" }, Ft = { class: "live-grid" }, Ht = { class: "lc-top" }, zt = { class: "lc-ico" }, Kt = { class: "lc-top-r" }, Wt = ["title", "aria-label", "onClick", "disabled"], qt = ["title", "aria-label", "onClick", "disabled"], Gt = ["title", "aria-label", "onClick", "disabled"], Jt = ["title", "aria-label", "onClick", "disabled"], Yt = { class: "lc-name kx-cut" }, Zt = { class: "lc-desc" }, Qt = { class: "lc-primary" }, Xt = {
  key: 0,
  class: "lc-secondary-wrap kx-cut"
}, en = {
  key: 0,
  class: "list-foot"
}, tn = ["disabled"], nn = {
  key: 2,
  class: "conn-empty au d1"
}, on = { class: "lt-empty-hero is-success" }, sn = {
  key: 3,
  class: "block au d2"
}, rn = { class: "block-head" }, an = { class: "block-head-title" }, ln = { class: "lt-section-header" }, cn = { class: "conn-count-pill" }, dn = { class: "setup-grid" }, un = ["data-provider-key", "onClick"], pn = { class: "setup-ico" }, fn = { class: "setup-text" }, vn = { class: "setup-name kx-cut" }, hn = { class: "setup-desc kx-cut" }, _n = {
  key: 4,
  class: "conn-empty au d1"
}, mn = { class: "lt-empty-hero is-info" }, gn = { class: "e-title" }, bn = {
  key: 5,
  class: "conn-empty au d2"
}, yn = { class: "lt-empty-hero is-info" }, kn = 100, Cn = /* @__PURE__ */ $e({
  __name: "connections",
  setup(r) {
    const s = $([]), h = $([]), _ = $(!0), v = $(!1), c = $(""), P = $(""), S = $(""), j = $(""), m = $("all"), C = bt({ providers: h, connections: s, search: j, confirmId: S }), {
      providerKey: b,
      providerLabel: d,
      providerIcon: y,
      connIcon: B,
      providerForConnection: N,
      canReconnect: R,
      statusClass: E,
      statusLabel: ae,
      statusParts: K,
      connectionDescription: X,
      filteredProviders: W,
      filteredConnections: O
    } = C;
    function ee(o) {
      const e = E(o);
      return e === "warn" || e === "bad";
    }
    const U = D(() => O.value.filter(ee).length), q = D(() => O.value.filter((o) => E(o) === "ok").length), G = D(() => O.value.length > 1 && U.value > 0), te = D(() => !G.value || m.value === "all" ? O.value : m.value === "attention" ? O.value.filter(ee) : O.value.filter((o) => E(o) === "ok"));
    xe(G, (o) => {
      !o && m.value !== "all" && (m.value = "all");
    });
    const t = $(0), i = $(!1), g = $(!1), M = $(void 0), T = $(void 0), ne = $(void 0), le = $(!1), ce = $(null), oe = $(null);
    function Ne(o) {
      return `/api/v1/connections?${new URLSearchParams({
        limit: String(kn),
        offset: String(o)
      }).toString()}`;
    }
    async function me(o) {
      const { data: e } = await ie.get(Ne(o));
      if (!e?.success) throw Object.assign(new Error("Could not load connections."), { response: { data: e } });
      return e;
    }
    const ge = gt();
    async function J() {
      const o = ge();
      _.value = !0, v.value = !1, c.value = "", P.value = "";
      try {
        const [e, n, f] = await Promise.all([
          me(0),
          ie.get("/api/v1/oauth/providers/discover"),
          ie.get("/api/v1/connections/providers/discover")
        ]);
        if (!o()) return;
        s.value = e.connections ?? [], t.value = Number(e.total_count ?? s.value.length), i.value = !!e.has_more, ue(), h.value = Te([
          ...n.data?.providers ?? [],
          ...f.data?.providers ?? []
        ]);
      } catch (e) {
        if (!o()) return;
        s.value.length ? c.value = re(e) : P.value = re(e), ue();
      } finally {
        o() && (_.value = !1);
      }
    }
    async function Ae() {
      if (_.value || v.value || !i.value) return;
      const o = ge();
      v.value = !0, c.value = "";
      try {
        const e = await me(s.value.length);
        if (!o()) return;
        const n = e.connections ?? [];
        s.value = [...s.value, ...n], t.value = Number(e.total_count ?? t.value), i.value = !!e.has_more, ue();
      } catch (e) {
        o() && (c.value = re(e));
      } finally {
        o() && (v.value = !1);
      }
    }
    function Te(o) {
      const e = {};
      for (const n of o) {
        const f = b(n);
        f && (e[f] = e[f] ? { ...n, ...e[f] } : n);
      }
      return Object.values(e);
    }
    function Me(o) {
      return Array.isArray(o) ? o.filter((e) => typeof e == "string" && e.length > 0) : typeof o != "string" ? [] : o.split(/\s+/).filter(Boolean);
    }
    function Re(o, e, n = []) {
      const f = {};
      if (typeof e.title == "string" && (f.name = e.title), typeof e.provider == "string" && (f.provider = e.provider), typeof e.icon == "string" && (f.icon = e.icon), typeof e.connection_state == "string" && (f.connection_state = e.connection_state), typeof e.reauth_reason == "string" && (f.reauth_reason = e.reauth_reason), typeof e.expires_at == "number" && (f.expires_at = e.expires_at), typeof e.refresh_expires_at == "number" && (f.refresh_expires_at = e.refresh_expires_at), typeof e.last_token_refresh == "string" && (f.last_token_refresh = e.last_token_refresh), typeof e.scopes_granted == "string") {
        const Y = Me(e.scopes_granted);
        f.scopes_granted = Y, f.scope_count = Y.length;
      }
      typeof e.oauth_connection == "boolean" && (f.oauth = e.oauth_connection);
      const F = { ...o, ...f };
      for (const Y of n) {
        const ze = Y === "title" ? "name" : Y;
        delete F[ze];
      }
      return F;
    }
    const V = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Set();
    let de = 0;
    function Oe(o, e) {
      s.value = s.value.map((n) => n.component_id === o ? Re(n, e.meta || {}, e.deleted || []) : n);
    }
    function Le() {
      de++, se.clear();
      for (const o of V.values()) o();
      V.clear();
    }
    function ue() {
      const o = new Set(s.value.map((n) => n.component_id).filter(Boolean));
      for (const [n, f] of V)
        o.has(n) || (f(), V.delete(n));
      const e = de;
      for (const n of o) {
        if (V.has(n) || se.has(n)) continue;
        se.add(n);
        const f = _t(n, (F) => Oe(n, F), ot);
        if (se.delete(n), !!f) {
          if (e !== de || !s.value.some((F) => F.component_id === n)) {
            f();
            continue;
          }
          V.set(n, f);
        }
      }
    }
    function pe(o, e) {
      ne.value = void 0, M.value = o, T.value = e, g.value = !0;
    }
    function be(o) {
      if (!R(o)) return !1;
      const e = N(o);
      return !!(o.oauth || e?.create_ui_id);
    }
    function Be(o) {
      return !be(o) && !o.oauth && o.can_edit === !0;
    }
    function ye(o) {
      o.deleting_at || (M.value = void 0, T.value = void 0, ne.value = o, g.value = !0);
    }
    function ke() {
      g.value = !1, M.value = void 0, T.value = void 0, ne.value = void 0;
    }
    async function De(o) {
      ce.value = o, le.value = !0, await Ze(), await Ue();
    }
    function Ie() {
      le.value = !1, ce.value = null;
    }
    async function Ue() {
      const o = ce.value;
      if (!oe.value || !o) return;
      if (oe.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Xe("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const e = document.createElement("kickside-share");
      e.setAttribute("config", JSON.stringify({
        resource_id: o.component_id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(o.component_id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(o.component_id)}`,
        title: o.name || o.provider || "Connection"
      })), e.style.display = "block", e.addEventListener("close", Ie), oe.value.appendChild(e);
    }
    function Ve(o) {
      if (!o.provider || !R(o) || o.deleting_at) return;
      const e = N(o);
      if (!o.oauth && !e?.create_ui_id) {
        ye(o);
        return;
      }
      pe(o.provider, { componentId: o.component_id, name: o.name, scopes: o.scopes_granted });
    }
    function Fe() {
      ke(), s.value = [], J();
    }
    async function Ce(o) {
      if (S.value !== o.component_id) {
        S.value = o.component_id;
        return;
      }
      S.value = "", c.value = "";
      try {
        const { data: e } = await ie.delete(`/api/v1/connections/${encodeURIComponent(o.component_id)}`);
        if (!e?.success) throw new Error(e?.error || "delete failed");
        He(o.component_id, e), await J();
      } catch (e) {
        c.value = re(e);
      }
    }
    qe(J), we(Le);
    const { acceptDeletion: He } = mt(s, (o) => o.component_id, void 0, J);
    return (o, e) => (u(), p("div", yt, [
      a("header", kt, [
        a("div", Ct, [
          k(l(x), {
            icon: "tabler:plug-connected",
            "aria-hidden": "true"
          })
        ]),
        e[6] || (e[6] = a("div", { class: "kx-head-text" }, [
          a("h1", { class: "kx-title" }, "Connections"),
          a("p", { class: "kx-head-sub" }, "Connect external services and manage them here.")
        ], -1)),
        a("div", St, [
          a("label", $t, [
            k(l(x), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            H(a("input", {
              "onUpdate:modelValue": e[0] || (e[0] = (n) => j.value = n),
              class: "kx-search-input",
              type: "search",
              placeholder: "Search services",
              "aria-label": "Search services"
            }, null, 512), [
              [Je, j.value]
            ]),
            j.value ? (u(), p("button", {
              key: 0,
              class: "kx-search-clear",
              onClick: e[1] || (e[1] = (n) => j.value = ""),
              "aria-label": "Clear search"
            }, [
              k(l(x), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])) : A("", !0)
          ]),
          k(l(_e), {
            label: "Connect app",
            onClick: e[2] || (e[2] = (n) => pe())
          }, {
            icon: Se(() => [
              k(l(x), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])
      ]),
      a("div", xt, [
        _.value && !s.value.length ? (u(), p("div", wt, "Loading…")) : P.value ? (u(), p("section", jt, [
          a("div", Et, [
            k(l(x), { icon: "tabler:plug-x" })
          ]),
          e[7] || (e[7] = a("div", { class: "e-title" }, "Couldn't load connections", -1)),
          a("div", Pt, w(P.value), 1),
          k(l(_e), {
            label: "Try again",
            class: "conn-retry",
            onClick: J
          }, {
            icon: Se(() => [
              k(l(x), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])) : (u(), p(z, { key: 2 }, [
          c.value ? (u(), p("div", Nt, [
            k(l(x), { icon: "tabler:alert-circle" }),
            L(w(c.value), 1)
          ])) : A("", !0),
          l(O).length ? (u(), p("section", At, [
            a("div", Tt, [
              a("div", Mt, [
                e[8] || (e[8] = a("h2", { class: "lt-section-header" }, "Your connections", -1)),
                a("span", Rt, w(te.value.length), 1)
              ]),
              G.value ? (u(), p("div", Ot, [
                a("button", {
                  type: "button",
                  class: I(["conn-filter-pill", { active: m.value === "all" }]),
                  "aria-pressed": m.value === "all",
                  onClick: e[3] || (e[3] = (n) => m.value = "all")
                }, [
                  e[9] || (e[9] = L("All ", -1)),
                  a("span", Bt, w(l(O).length), 1)
                ], 10, Lt),
                a("button", {
                  type: "button",
                  class: I(["conn-filter-pill is-warn", { active: m.value === "attention" }]),
                  "aria-pressed": m.value === "attention",
                  onClick: e[4] || (e[4] = (n) => m.value = "attention")
                }, [
                  e[10] || (e[10] = L("Needs attention ", -1)),
                  a("span", It, w(U.value), 1)
                ], 10, Dt),
                q.value > 0 ? (u(), p("button", {
                  key: 0,
                  type: "button",
                  class: I(["conn-filter-pill", { active: m.value === "connected" }]),
                  "aria-pressed": m.value === "connected",
                  onClick: e[5] || (e[5] = (n) => m.value = "connected")
                }, [
                  e[11] || (e[11] = L("Connected ", -1)),
                  a("span", Vt, w(q.value), 1)
                ], 10, Ut)) : A("", !0)
              ])) : A("", !0)
            ]),
            a("div", Ft, [
              (u(!0), p(z, null, he(te.value, (n) => (u(), p("div", {
                key: n.component_id,
                class: I(["live-card s-live", `state-${l(E)(n)}`])
              }, [
                k(ut, {
                  state: n,
                  onRetry: (f) => {
                    S.value = n.component_id, Ce(n);
                  }
                }, null, 8, ["state", "onRetry"]),
                a("div", Ht, [
                  a("div", zt, [
                    k(l(x), {
                      icon: l(B)(n),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  a("div", Kt, [
                    a("button", {
                      class: "lc-add",
                      title: `Share ${n.name || n.provider}`,
                      "aria-label": `Share ${n.name || n.provider}`,
                      onClick: (f) => De(n),
                      disabled: !!n.deleting_at
                    }, [
                      k(l(x), { icon: "tabler:share" })
                    ], 8, Wt),
                    be(n) ? (u(), p("button", {
                      key: 0,
                      class: "lc-add",
                      title: `Reconnect ${n.name || n.provider}`,
                      "aria-label": `Reconnect ${n.name || n.provider}`,
                      onClick: (f) => Ve(n),
                      disabled: !!n.deleting_at
                    }, [
                      k(l(x), { icon: "tabler:refresh" })
                    ], 8, qt)) : Be(n) ? (u(), p("button", {
                      key: 1,
                      class: "lc-add",
                      title: `Edit ${n.name || n.provider}`,
                      "aria-label": `Edit ${n.name || n.provider}`,
                      onClick: (f) => ye(n),
                      disabled: !!n.deleting_at
                    }, [
                      k(l(x), { icon: "tabler:pencil" })
                    ], 8, Gt)) : A("", !0),
                    a("button", {
                      class: I(["lc-add lc-danger", S.value === n.component_id && "armed"]),
                      title: S.value === n.component_id ? "Click again to remove" : `Remove ${n.name || n.provider}`,
                      "aria-label": `Remove ${n.name || n.provider}`,
                      onClick: (f) => Ce(n),
                      disabled: !!n.deleting_at
                    }, [
                      k(l(x), {
                        icon: S.value === n.component_id ? "tabler:check" : "tabler:trash"
                      }, null, 8, ["icon"])
                    ], 10, Jt)
                  ])
                ]),
                H((u(), p("div", Yt, [
                  L(w(n.name || n.provider || "Connection"), 1)
                ])), [
                  [l(Z)]
                ]),
                H((u(), p("div", Zt, [
                  L(w(l(X)(n)), 1)
                ])), [
                  [l(Z)]
                ]),
                a("div", {
                  class: I(["lc-status", `state-${l(E)(n)}`])
                }, [
                  e[12] || (e[12] = a("span", { class: "dot" }, null, -1)),
                  a("span", Qt, w(l(ae)(n)), 1),
                  l(K)(n).length ? H((u(), p("span", Xt, [
                    (u(!0), p(z, null, he(l(K)(n), (f) => (u(), p("span", {
                      key: f,
                      class: "lc-secondary"
                    }, "· " + w(f), 1))), 128))
                  ])), [
                    [l(Z)]
                  ]) : A("", !0)
                ], 2)
              ], 2))), 128))
            ]),
            t.value || i.value ? (u(), p("div", en, [
              a("span", null, w(s.value.length) + " of " + w(t.value || s.value.length) + " loaded", 1),
              i.value ? (u(), p("button", {
                key: 0,
                class: "ghost-action",
                disabled: _.value || v.value,
                onClick: Ae
              }, [
                k(l(x), {
                  icon: v.value ? "tabler:loader-2" : "tabler:chevron-down",
                  class: I(v.value && "spin")
                }, null, 8, ["icon", "class"]),
                e[13] || (e[13] = L(" Load more ", -1))
              ], 8, tn)) : A("", !0)
            ])) : A("", !0)
          ])) : !j.value && h.value.length ? (u(), p("section", nn, [
            a("div", on, [
              k(l(x), { icon: "tabler:plug-connected" })
            ]),
            e[14] || (e[14] = a("div", { class: "e-title" }, "Connect your first app", -1)),
            e[15] || (e[15] = a("div", { class: "e-sub" }, "Pick a service below — your agents and automations will read events and act through it.", -1))
          ])) : A("", !0),
          l(W).length ? (u(), p("section", sn, [
            a("div", rn, [
              a("div", an, [
                a("h2", ln, w(l(O).length ? "Add another" : "Available services"), 1),
                a("span", cn, w(l(W).length), 1)
              ])
            ]),
            a("div", dn, [
              (u(!0), p(z, null, he(l(W), (n) => (u(), p("button", {
                key: l(b)(n),
                "data-provider-key": l(b)(n),
                class: "setup-card",
                onClick: (f) => pe(l(b)(n))
              }, [
                a("div", pn, [
                  k(l(x), {
                    icon: l(y)(n),
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                a("div", fn, [
                  H((u(), p("div", vn, [
                    L(w(l(d)(n)), 1)
                  ])), [
                    [l(Z)]
                  ]),
                  H((u(), p("div", hn, [
                    L(w(n.description || `Set up ${l(d)(n)}`), 1)
                  ])), [
                    [l(Z)]
                  ])
                ]),
                k(l(x), {
                  icon: "tabler:arrow-right",
                  class: "setup-arrow",
                  "aria-hidden": "true"
                })
              ], 8, un))), 128))
            ])
          ])) : j.value ? (u(), p("section", _n, [
            a("div", mn, [
              k(l(x), { icon: "tabler:search-off" })
            ]),
            a("div", gn, "No services match “" + w(j.value) + "”", 1)
          ])) : !h.value.length && !s.value.length ? (u(), p("section", bn, [
            a("div", yn, [
              k(l(x), { icon: "tabler:plug-x" })
            ]),
            e[16] || (e[16] = a("div", { class: "e-title" }, "No providers available", -1)),
            e[17] || (e[17] = a("div", { class: "e-sub" }, "Install a provider module to add a connection here.", -1))
          ])) : A("", !0)
        ], 64))
      ]),
      g.value ? (u(), Ye(Qe, {
        key: 0,
        providers: h.value,
        provider: M.value,
        reauth: T.value,
        editing: ne.value,
        onClose: ke,
        onConnected: Fe
      }, null, 8, ["providers", "provider", "reauth", "editing"])) : A("", !0),
      le.value ? (u(), p("div", {
        key: 1,
        ref_key: "shareHost",
        ref: oe
      }, null, 512)) : A("", !0)
    ]));
  }
}), Pn = {
  rootComponent: Cn,
  plugins: [Ge]
};
export {
  Pn as mountConfig
};
//# sourceMappingURL=lazy-mount-AVu4P_7l.js.map
