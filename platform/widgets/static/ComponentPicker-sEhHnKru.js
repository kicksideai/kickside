import { openBlock as u, createElementBlock as p, mergeProps as ue, createElementVNode as b, defineComponent as xe, computed as v, withModifiers as P, Fragment as J, createTextVNode as Ie, toDisplayString as U, createCommentVNode as V, createVNode as k, unref as C, watch as le, onBeforeUnmount as Je, ref as w, withKeys as $e, normalizeClass as re, withCtx as Qe, renderList as qe, createBlock as Ge } from "vue";
import { Icon as D } from "@iconify/vue";
import { on as He, api as de } from "@wippy-fe/proxy";
import { u as Xe, a as Ye, B as Ze, s as et } from "./wc-runtime-Bm6CmkcG.js";
import { p as tt } from "./pickerValue-SPnnNBeX.js";
import { _ as nt } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { s as ot } from "./index-C0XqM6a5.js";
import { _ as at } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
const rt = () => Xe(), lt = () => Ye();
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
}, ct = Ze.extend({
  name: "progressspinner",
  style: st,
  classes: it
}), ut = {
  name: "BaseProgressSpinner",
  extends: et,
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
  style: ct,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, De = {
  name: "ProgressSpinner",
  extends: ut,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, dt = ["fill", "stroke-width"];
function pt(l, o, y, a, s, c) {
  return u(), p("div", ue({
    class: l.cx("root"),
    role: "progressbar"
  }, l.ptmi("root")), [(u(), p("svg", ue({
    class: l.cx("spin"),
    viewBox: "25 25 50 50",
    style: c.svgStyle
  }, l.ptm("spin")), [b("circle", ue({
    class: l.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: l.fill,
    "stroke-width": l.strokeWidth,
    strokeMiterlimit: "10"
  }, l.ptm("circle")), null, 16, dt)], 16))], 16);
}
De.render = pt;
const ft = { key: 0 }, vt = /* @__PURE__ */ xe({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(l) {
    const o = l, y = v(() => o.state.deletion_job === null || ["dead", "cancelled"].includes(o.state.deletion_job?.status || ""));
    return (a, s) => l.state.deleting_at ? (u(), p("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: s[1] || (s[1] = P(() => {
      }, ["stop"])),
      onKeydown: s[2] || (s[2] = P(() => {
      }, ["stop"]))
    }, [
      y.value ? (u(), p(J, { key: 0 }, [
        b("span", null, [
          s[3] || (s[3] = Ie("Deletion failed", -1)),
          l.state.deletion_job?.last_error ? (u(), p("span", ft, ": " + U(l.state.deletion_job.last_error), 1)) : V("", !0)
        ]),
        k(C(ot), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: s[0] || (s[0] = P((c) => a.$emit("retry"), ["stop"]))
        })
      ], 64)) : (u(), p(J, { key: 1 }, [
        k(C(De), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        s[4] || (s[4] = b("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : V("", !0);
  }
});
function te(l) {
  return !!l && typeof l == "object" && !Array.isArray(l);
}
function mt(l, o) {
  return l;
}
function _t(l, o, y) {
  const a = te(l) ? l : {}, s = [
    a,
    te(a.data) ? a.data : null,
    te(a.payload) ? a.payload : null,
    te(a.detail) ? a.detail : null
  ].filter(Boolean);
  for (const c of s) {
    if (c.event !== "component.meta.changed" && c.event !== "component.deleting" && c.event !== "component.deleted") continue;
    const M = String(c.component_id || ""), W = String(a.topic || c.topic || "");
    if (!M && (!W.startsWith("component.") || W === "component.")) continue;
    const L = M || o || W.slice(10);
    return c.event === "component.deleting" && typeof c.deletion_job_id == "string" && c.deletion_job_id ? { event: c.event, component_id: L, deletion_job_id: c.deletion_job_id } : c.event !== "component.meta.changed" ? { event: c.event, component_id: L } : {
      event: "component.meta.changed",
      component_id: L,
      meta: mt(te(c.meta) ? c.meta : {}),
      deleted: Array.isArray(c.deleted) ? c.deleted.map(String) : []
    };
  }
  return null;
}
function ht(l, o) {
  const y = _t(l, o);
  return y && y.event !== "component.meta.changed" ? y : null;
}
function bt(l, o, y, a) {
  const s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  function M(j, f) {
    const m = l.value.find((R) => o(R) === j), r = c.get(j), d = f?.job_id || r?.state.deletion_job_id || m?.deletion_job_id, I = r ? r.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((r || m?.deleting_at) && d === I || d && r?.superseded.has(d)) return;
    const g = {
      deleting_at: r?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: d
    }, Q = new Set(r?.superseded);
    for (const R of [r?.state.deletion_job_id, m?.deletion_job_id])
      R && R !== d && Q.add(R);
    c.set(j, { state: g, superseded: Q }), m && (Object.assign(m, g), m.deletion_job = void 0);
  }
  const W = le(() => l.value, (j, f = []) => {
    const m = j.filter((r) => !s.has(o(r)));
    for (const r of f)
      s.has(o(r)) || m.some((d) => o(d) === o(r)) || r.deleting_at && a?.(o(r));
    if (m.length !== j.length) {
      l.value = m;
      return;
    }
    for (const r of j) {
      r.deleting_at && r.deletion_job === void 0 && !f.includes(r) && (r.deletion_job = null);
      const d = c.get(o(r));
      if (d) {
        const g = r.deletion_job_id;
        r.deleting_at && g && g !== d.state.deletion_job_id && !d.superseded.has(g) && (d.state.deletion_job_id && d.superseded.add(d.state.deletion_job_id), d.state.deletion_job_id = g), g !== d.state.deletion_job_id && (r.deletion_job = void 0), Object.assign(r, d.state);
      }
      const I = f.find((g) => o(g) === o(r));
      r.deletion_job === void 0 && I?.deletion_job_id === r.deletion_job_id && (r.deletion_job = I?.deletion_job);
    }
  }, { immediate: !0 }), L = He("@message", (j) => {
    const f = ht(j);
    if (!f) return;
    const m = l.value.find((r) => o(r) === f.component_id);
    f.event === "component.deleted" ? (m && !s.has(f.component_id) && a?.(f.component_id), s.add(f.component_id), c.delete(f.component_id), l.value = l.value.filter((r) => o(r) !== f.component_id)) : m && M(f.component_id, { job_id: f.deletion_job_id });
  });
  return Je(() => {
    W(), typeof L == "function" && L();
  }), { acceptDeletion: M };
}
const gt = ["aria-expanded", "onKeydown"], yt = { class: "cp-pop" }, kt = {
  key: 0,
  class: "cp-state"
}, jt = {
  key: 1,
  class: "cp-state cp-state--stack",
  role: "alert",
  "data-test": "cp-load-err"
}, wt = { class: "cp-err-text" }, Ct = {
  key: 2,
  class: "cp-create"
}, St = {
  key: 3,
  class: "cp-state cp-state--stack"
}, $t = {
  key: 0,
  class: "cp-del-err",
  role: "alert",
  "data-test": "cp-load-err"
}, xt = { class: "cp-list" }, It = ["disabled", "onClick"], Dt = { class: "cp-label" }, Et = ["disabled", "onClick"], Pt = ["onClick"], Lt = {
  key: 0,
  class: "cp-del-err",
  "data-test": "cp-del-err"
}, Vt = /* @__PURE__ */ xe({
  __name: "ComponentPicker",
  setup(l) {
    const o = rt(), y = lt();
    function a(e) {
      return typeof e == "string" ? e : e == null ? "" : String(e);
    }
    function s(e) {
      if (e && typeof e == "object") return e;
      if (typeof e == "string" && e.trim().startsWith("{"))
        try {
          const t = JSON.parse(e);
          return t && typeof t == "object" ? t : null;
        } catch {
          return null;
        }
      return null;
    }
    function c(e) {
      return a(e.id || e.thread_id || e.component_id || e.webhook_id).trim();
    }
    function M(e) {
      const t = s(e.attrs), n = s(e.meta);
      return a(
        e.label || e.title || e.name || e.component_title || t && (t.label || t.title || t.name) || n && (n.label || n.title || n.name)
      ).trim();
    }
    function W(e) {
      const t = s(e.meta);
      return a(e.icon || e.component_icon || t && t.icon).trim() || "tabler:message-circle";
    }
    const L = v(() => {
      const e = s(o.value?.schema);
      if (!e) return null;
      const t = s(e.properties);
      if (!t) return { key: "", field: e };
      const n = Object.entries(t).flatMap(([x, N]) => {
        const ee = s(N);
        return ee ? [{ key: x, field: ee }] : [];
      }), i = n.filter(({ field: x }) => x.picker === "wc-component-picker");
      if (i.length === 1) return i[0];
      const _ = n.filter(({ field: x }) => typeof x.value_field == "string" && x.value_field);
      return _.length === 1 ? _[0] : i.length === 0 && _.length === 0 ? n.find(({ key: x, field: N }) => x === "thread_id" && !N.picker && typeof N.source == "string" && N.source.trim()) ?? null : null;
    });
    function j(e) {
      return a(L.value?.field[e]).trim();
    }
    const f = v(() => {
      const e = L.value;
      return e?.key ? { key: e.key, valueField: typeof e.field.value_field == "string" && e.field.value_field ? e.field.value_field : "" } : null;
    });
    function m(e, t) {
      const n = f.value;
      if (!n) return { thread_id: t };
      if (!n.valueField) return { [n.key]: t };
      if (!(n.valueField in e)) throw new Error("Catalog item is missing its declared selection value.");
      return { [n.key]: e[n.valueField] };
    }
    function r(e) {
      const t = f.value;
      if (!t) return tt(e, "thread_id");
      const n = s(e), i = n && Object.hasOwn(n, t.key) ? n[t.key] : t.valueField ? void 0 : n?.thread_id;
      if (typeof i == "string") return i;
      const _ = s(i);
      return typeof _?.id == "string" ? _.id : "";
    }
    const d = v(() => a(o.value?.source).trim() || j("source") || "/api/v1/threads"), I = v(() => d.value.split("?")[0] === "/api/v1/threads"), g = v(() => {
      const e = a(o.value?.meta).trim();
      if (e.startsWith("{"))
        try {
          return JSON.parse(e);
        } catch {
          return {};
        }
      return {};
    }), Q = v(() => a(o.value?.threadClass).trim() || a(g.value.thread_class).trim() || j("class")), R = v(() => a(o.value?.implId).trim() || a(g.value.impl_id).trim() || j("impl_id")), pe = v(() => a(o.value?.deleteEndpoint).trim() || a(g.value.delete_endpoint).trim()), se = v(() => {
      if (!I.value) return null;
      const e = g.value?.component?.create_ui;
      return e && typeof e == "object" ? e : null;
    }), T = w(null), ne = v(() => a(se.value?.tag_name).trim() || a(T.value?.tag_name).trim()), Ee = v(() => a(se.value?.title).trim() || a(T.value?.title).trim()), K = v(() => (a(o.value?.title).trim() || a(g.value.title).trim()).toLowerCase()), fe = v(() => o.value?.placeholder || (K.value ? `Select a ${K.value}…` : "Select…")), Pe = v(() => K.value || Ee.value.toLowerCase() || "one"), ve = v(() => `Create new ${Pe.value}`), ie = v(() => K.value ? `Untitled ${K.value}` : "Untitled"), Le = v(() => K.value ? `No ${K.value} available yet — create one first, then return here.` : "Nothing available yet — create one first, then return here."), S = w([]), q = w(!1), G = w(!1), A = w(""), E = w(!1), oe = w(!1), $ = w(""), Z = w(""), H = w(""), B = w(""), me = w(null);
    async function Ne() {
      if (!I.value) {
        T.value = null;
        return;
      }
      if (se.value) {
        T.value = null;
        return;
      }
      const e = Q.value;
      if (!e) {
        T.value = null;
        return;
      }
      try {
        const { data: t } = await de.get(`/api/v1/component-kinds/create-view?class=${encodeURIComponent(e)}`), n = t?.create_view;
        T.value = n && a(n.tag_name).trim() ? n : null;
      } catch {
        T.value = null;
      }
    }
    async function X() {
      if (!G.value) {
        G.value = !0, A.value = "";
        try {
          const [e, t = ""] = d.value.split("?"), n = new URLSearchParams(t);
          I.value && (Q.value && n.set("thread_class", Q.value), R.value && n.set("impl_id", R.value)), I.value && n.set("limit", "100");
          const i = I.value ? `${e}?${n}` : d.value, _ = [];
          let x = i, N = 0;
          const ee = /* @__PURE__ */ new Set();
          for (; ; ) {
            const { data: h } = await de.get(x);
            if (h?.success === !1) throw new Error(String(h.error || "Could not load components"));
            const F = Array.isArray(h?.items) ? h.items : Array.isArray(h?.threads) ? h.threads : [];
            _.push(...F);
            const O = h?.next_offset;
            if (O != null) {
              if (typeof O != "number" || !Number.isSafeInteger(O) || O <= N)
                throw new Error("The server returns an invalid component offset.");
              N = O;
              const [Ke, ze = ""] = i.split("?"), Se = new URLSearchParams(ze);
              Se.set("offset", String(N)), x = `${Ke}?${Se}`;
              continue;
            }
            if (I.value) break;
            const Y = h?.next_cursor;
            if (Y == null) break;
            if (typeof Y != "string" || Y === "" || ee.has(Y))
              throw new Error("The server returns an invalid component cursor.");
            ee.add(Y);
            const [Me, We = ""] = i.split("?"), Ce = new URLSearchParams(We);
            Ce.set("cursor", Y), x = `${Me}?${Ce}`;
          }
          const je = /* @__PURE__ */ new Set(), we = [];
          for (const h of _) {
            const F = c(h);
            if (!F || je.has(F)) continue;
            je.add(F);
            const O = M(h);
            we.push({
              id: F,
              label: O && O !== F ? O : ie.value,
              icon: W(h),
              selection: m(h, F),
              deleting_at: typeof h.deleting_at == "string" ? h.deleting_at : void 0,
              deletion_job_id: typeof h.deletion_job_id == "string" ? h.deletion_job_id : void 0,
              deletion_job: h.deletion_job
            });
          }
          S.value = we, q.value = !0, A.value = "", y("load", void 0);
        } catch (e) {
          A.value = e instanceof Error && e.message ? e.message : "Could not load options.", y("error", { message: "failed to list options", error: e });
        } finally {
          G.value = !1;
        }
        Ne();
      }
    }
    const ae = v(() => S.value.find((e) => e.id === $.value) || null), z = w(null);
    function _e(e, t) {
      e && t && (z.value = { id: e, label: t });
    }
    const Oe = v(() => {
      const e = ae.value;
      return e ? e.label : z.value && z.value.id === $.value ? z.value.label : G.value || !q.value ? fe.value : ie.value;
    });
    le([ae, $], ([e, t]) => {
      e ? _e(t, e.label) : z.value && z.value.id !== t && (z.value = null);
    }, { immediate: !0 });
    async function Ue() {
      !$.value || ae.value || G.value || await X();
    }
    function he(e) {
      $.value = e.id, _e(e.id, e.label), y("change", e.selection), y("config-changed", e.selection), E.value = !1;
    }
    function Re(e) {
      B.value = "", Z.value = e.id;
    }
    function Te() {
      Z.value = "", B.value = "";
    }
    function be(e, t) {
      const n = e && typeof e == "object" ? e : t && typeof t == "object" && t.response?.data && typeof t.response.data == "object" ? t.response.data : null;
      if (n) {
        const i = a(n.error).trim();
        if (i) return i;
        const _ = Number(n.subscriber_count);
        if (_ > 0) return `In use by ${_} — remove those first.`;
      }
      return t instanceof Error && t.message ? t.message : "Could not delete.";
    }
    async function ge(e) {
      const t = pe.value;
      if (!(!t || H.value)) {
        H.value = e.id, B.value = "";
        try {
          const n = `${t.replace(/\/+$/, "")}/${encodeURIComponent(e.id)}`, { data: i } = await de.delete(n);
          if (i && typeof i == "object" && i.success === !1) {
            B.value = be(i, null);
            return;
          }
          Ve(e.id, i), Z.value = "", q.value = !1, await X();
        } catch (n) {
          B.value = be(null, n);
        } finally {
          H.value = "";
        }
      }
    }
    function Ae(e) {
      if (typeof e == "string") return e;
      if (!e || typeof e != "object") return "";
      const t = e;
      return a(t.thread_id || t.webhook_id || t.component_id || t.id).trim();
    }
    function Be(e) {
      if (!e || typeof e != "object") return "";
      const t = e;
      return a(t.label || t.title || t.name).trim();
    }
    function ye() {
      ne.value && (oe.value = !0);
    }
    function ke() {
      oe.value = !1;
    }
    async function Fe(e) {
      const t = Ae(e);
      if (oe.value = !1, q.value = !1, await X(), t) {
        const n = S.value.find((_) => _.id === t);
        if (!n && f.value?.valueField) {
          const _ = "The created item has no published selection value in the catalog.";
          y("error", { message: _, error: new Error(_) });
          return;
        }
        const i = n || { id: t, label: Be(e) || ie.value, icon: "tabler:components", selection: m({ id: t }, t) };
        S.value.find((_) => _.id === t) || (S.value = [i, ...S.value]), he(i), y("created", { thread_id: t });
      }
    }
    le(() => [o.value?.value, o.value?.config, o.value?.schema], () => {
      $.value = r(o.value?.config) || r(o.value?.value), Ue();
    }, { immediate: !0 }), le(() => [o.value?.threadClass, o.value?.implId, o.value?.meta, o.value?.source, o.value?.schema], () => {
      q.value = !1, A.value = "", S.value = [], T.value = null, Z.value = "", B.value = "", ke(), E.value && X();
    });
    function ce() {
      E.value = !E.value, E.value && !q.value && X();
    }
    const { acceptDeletion: Ve } = bt(S, (e) => e.id, void 0, (e) => {
      e === $.value && ($.value = "");
    });
    return (e, t) => (u(), p(J, null, [
      b("div", {
        ref_key: "ctrl",
        ref: me,
        class: re(["cp", E.value && "cp-open"]),
        role: "button",
        tabindex: "0",
        "aria-expanded": E.value,
        onClick: ce,
        onKeydown: [
          $e(ce, ["enter"]),
          $e(P(ce, ["prevent"]), ["space"])
        ]
      }, [
        k(C(D), {
          icon: ae.value?.icon || "tabler:message-circle",
          class: "cp-lead",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        b("span", {
          class: re(["cp-value", !$.value && "cp-ph"])
        }, U($.value ? Oe.value : fe.value), 3),
        k(C(D), {
          icon: E.value ? "tabler:chevron-up" : "tabler:chevron-down",
          class: "cp-caret",
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 42, gt),
      k(at, {
        open: E.value,
        "onUpdate:open": t[0] || (t[0] = (n) => E.value = n),
        anchor: me.value,
        "min-width": 260,
        "max-height": 320
      }, {
        default: Qe(() => [
          b("div", yt, [
            G.value && !S.value.length ? (u(), p("div", kt, [
              k(C(D), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              t[1] || (t[1] = Ie(" Loading…", -1))
            ])) : A.value && !S.value.length ? (u(), p("div", jt, [
              b("span", wt, U(A.value), 1),
              b("button", {
                type: "button",
                class: "cp-retry-btn",
                "data-test": "cp-retry",
                onClick: P(X, ["stop"])
              }, [
                k(C(D), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                t[2] || (t[2] = b("span", null, "Retry", -1))
              ])
            ])) : oe.value ? (u(), p("div", Ct, [
              k(nt, {
                tag: ne.value,
                onCreated: Fe,
                onClose: ke
              }, null, 8, ["tag"])
            ])) : S.value.length ? (u(), p(J, { key: 4 }, [
              A.value ? (u(), p("div", $t, U(A.value), 1)) : V("", !0),
              b("div", xt, [
                (u(!0), p(J, null, qe(S.value, (n) => (u(), p("div", {
                  key: n.id,
                  class: re(["cp-row cp-row--compound", n.id === $.value && "cp-row-on"])
                }, [
                  b("button", {
                    type: "button",
                    class: "cp-row-main",
                    disabled: !!n.deleting_at,
                    onClick: (i) => he(n)
                  }, [
                    k(C(D), {
                      icon: n.icon,
                      class: "cp-ico",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    b("span", Dt, U(n.label), 1),
                    n.id === $.value ? (u(), Ge(C(D), {
                      key: 0,
                      icon: "tabler:check",
                      class: "cp-check",
                      "aria-hidden": "true"
                    })) : V("", !0)
                  ], 8, It),
                  k(vt, {
                    state: n,
                    onRetry: (i) => ge(n)
                  }, null, 8, ["state", "onRetry"]),
                  pe.value && !n.deleting_at ? (u(), p(J, { key: 0 }, [
                    Z.value === n.id ? (u(), p(J, { key: 0 }, [
                      b("button", {
                        type: "button",
                        class: "cp-row-del cp-row-del-yes",
                        disabled: H.value === n.id,
                        title: "Confirm delete",
                        "aria-label": "Confirm delete",
                        "data-test": "cp-del-confirm",
                        onClick: P((i) => ge(n), ["stop"])
                      }, [
                        k(C(D), {
                          icon: H.value === n.id ? "tabler:loader-2" : "tabler:check",
                          class: re(H.value === n.id && "spin"),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, Et),
                      b("button", {
                        type: "button",
                        class: "cp-row-del",
                        title: "Cancel",
                        "aria-label": "Cancel delete",
                        onClick: P(Te, ["stop"])
                      }, [
                        k(C(D), {
                          icon: "tabler:x",
                          "aria-hidden": "true"
                        })
                      ])
                    ], 64)) : (u(), p("button", {
                      key: 1,
                      type: "button",
                      class: "cp-row-del",
                      title: "Delete",
                      "aria-label": "Delete",
                      "data-test": "cp-del",
                      onClick: P((i) => Re(n), ["stop"])
                    }, [
                      k(C(D), {
                        icon: "tabler:trash",
                        "aria-hidden": "true"
                      })
                    ], 8, Pt))
                  ], 64)) : V("", !0)
                ], 2))), 128)),
                B.value ? (u(), p("div", Lt, U(B.value), 1)) : V("", !0)
              ]),
              ne.value ? (u(), p("button", {
                key: 1,
                type: "button",
                class: "cp-create-foot",
                "data-test": "cp-create-foot",
                onClick: P(ye, ["stop"])
              }, [
                k(C(D), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                b("span", null, U(ve.value), 1)
              ])) : V("", !0)
            ], 64)) : (u(), p("div", St, [
              b("span", null, U(Le.value), 1),
              ne.value ? (u(), p("button", {
                key: 0,
                type: "button",
                class: "cp-create-btn",
                "data-test": "cp-create",
                onClick: P(ye, ["stop"])
              }, [
                k(C(D), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                b("span", null, U(ve.value), 1)
              ])) : V("", !0)
            ]))
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
export {
  Vt as default
};
//# sourceMappingURL=ComponentPicker-sEhHnKru.js.map
