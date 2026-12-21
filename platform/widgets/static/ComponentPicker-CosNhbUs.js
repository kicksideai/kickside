import { openBlock as f, createElementBlock as _, mergeProps as ce, createElementVNode as k, defineComponent as $e, computed as p, withModifiers as O, Fragment as K, createTextVNode as xe, toDisplayString as W, createCommentVNode as z, createVNode as y, unref as $, watch as re, onBeforeUnmount as ze, ref as S, withKeys as Se, normalizeClass as ae, withCtx as Je, renderList as Qe, createBlock as qe } from "vue";
import { Icon as E } from "@iconify/vue";
import { on as Ge, api as ue } from "@wippy-fe/proxy";
import { u as He, a as Xe, B as Ye, s as Ze } from "./wc-runtime-Bm6CmkcG.js";
import { p as et } from "./pickerValue-SPnnNBeX.js";
import { _ as tt } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
import { s as nt } from "./index-C0XqM6a5.js";
import { _ as ot } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
const at = () => He(), rt = () => Xe();
var lt = `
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
}, st = Ye.extend({
  name: "progressspinner",
  style: lt,
  classes: it
}), ct = {
  name: "BaseProgressSpinner",
  extends: Ze,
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
  style: st,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ie = {
  name: "ProgressSpinner",
  extends: ct,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, ut = ["fill", "stroke-width"];
function dt(l, o, g, a, i, c) {
  return f(), _("div", ce({
    class: l.cx("root"),
    role: "progressbar"
  }, l.ptmi("root")), [(f(), _("svg", ce({
    class: l.cx("spin"),
    viewBox: "25 25 50 50",
    style: c.svgStyle
  }, l.ptm("spin")), [k("circle", ce({
    class: l.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: l.fill,
    "stroke-width": l.strokeWidth,
    strokeMiterlimit: "10"
  }, l.ptm("circle")), null, 16, ut)], 16))], 16);
}
Ie.render = dt;
const pt = { key: 0 }, ft = /* @__PURE__ */ $e({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(l) {
    const o = l, g = p(() => o.state.deletion_job === null || ["dead", "cancelled"].includes(o.state.deletion_job?.status || ""));
    return (a, i) => l.state.deleting_at ? (f(), _("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: i[1] || (i[1] = O(() => {
      }, ["stop"])),
      onKeydown: i[2] || (i[2] = O(() => {
      }, ["stop"]))
    }, [
      g.value ? (f(), _(K, { key: 0 }, [
        k("span", null, [
          i[3] || (i[3] = xe("Deletion failed", -1)),
          l.state.deletion_job?.last_error ? (f(), _("span", pt, ": " + W(l.state.deletion_job.last_error), 1)) : z("", !0)
        ]),
        y($(nt), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = O((c) => a.$emit("retry"), ["stop"]))
        })
      ], 64)) : (f(), _(K, { key: 1 }, [
        y($(Ie), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = k("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : z("", !0);
  }
});
function ee(l) {
  return !!l && typeof l == "object" && !Array.isArray(l);
}
function vt(l, o) {
  return l;
}
function mt(l, o, g) {
  const a = ee(l) ? l : {}, i = [
    a,
    ee(a.data) ? a.data : null,
    ee(a.payload) ? a.payload : null,
    ee(a.detail) ? a.detail : null
  ].filter(Boolean);
  for (const c of i) {
    if (c.event !== "component.meta.changed" && c.event !== "component.deleting" && c.event !== "component.deleted") continue;
    const F = String(c.component_id || ""), R = String(a.topic || c.topic || "");
    if (!F && (!R.startsWith("component.") || R === "component.")) continue;
    const P = F || o || R.slice(10);
    return c.event === "component.deleting" && typeof c.deletion_job_id == "string" && c.deletion_job_id ? { event: c.event, component_id: P, deletion_job_id: c.deletion_job_id } : c.event !== "component.meta.changed" ? { event: c.event, component_id: P } : {
      event: "component.meta.changed",
      component_id: P,
      meta: vt(ee(c.meta) ? c.meta : {}),
      deleted: Array.isArray(c.deleted) ? c.deleted.map(String) : []
    };
  }
  return null;
}
function _t(l, o) {
  const g = mt(l, o);
  return g && g.event !== "component.meta.changed" ? g : null;
}
function ht(l, o, g, a) {
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  function F(j, d) {
    const v = l.value.find((U) => o(U) === j), r = c.get(j), u = d?.job_id || r?.state.deletion_job_id || v?.deletion_job_id, x = r ? r.state.deletion_job_id : v?.deleting_at ? v.deletion_job_id : void 0;
    if ((r || v?.deleting_at) && u === x || u && r?.superseded.has(u)) return;
    const b = {
      deleting_at: r?.state.deleting_at || v?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: u
    }, J = new Set(r?.superseded);
    for (const U of [r?.state.deletion_job_id, v?.deletion_job_id])
      U && U !== u && J.add(U);
    c.set(j, { state: b, superseded: J }), v && (Object.assign(v, b), v.deletion_job = void 0);
  }
  const R = re(() => l.value, (j, d = []) => {
    const v = j.filter((r) => !i.has(o(r)));
    for (const r of d)
      i.has(o(r)) || v.some((u) => o(u) === o(r)) || r.deleting_at && a?.(o(r));
    if (v.length !== j.length) {
      l.value = v;
      return;
    }
    for (const r of j) {
      r.deleting_at && r.deletion_job === void 0 && !d.includes(r) && (r.deletion_job = null);
      const u = c.get(o(r));
      if (u) {
        const b = r.deletion_job_id;
        r.deleting_at && b && b !== u.state.deletion_job_id && !u.superseded.has(b) && (u.state.deletion_job_id && u.superseded.add(u.state.deletion_job_id), u.state.deletion_job_id = b), b !== u.state.deletion_job_id && (r.deletion_job = void 0), Object.assign(r, u.state);
      }
      const x = d.find((b) => o(b) === o(r));
      r.deletion_job === void 0 && x?.deletion_job_id === r.deletion_job_id && (r.deletion_job = x?.deletion_job);
    }
  }, { immediate: !0 }), P = Ge("@message", (j) => {
    const d = _t(j);
    if (!d) return;
    const v = l.value.find((r) => o(r) === d.component_id);
    d.event === "component.deleted" ? (v && !i.has(d.component_id) && a?.(d.component_id), i.add(d.component_id), c.delete(d.component_id), l.value = l.value.filter((r) => o(r) !== d.component_id)) : v && F(d.component_id, { job_id: d.deletion_job_id });
  });
  return ze(() => {
    R(), typeof P == "function" && P();
  }), { acceptDeletion: F };
}
const bt = ["aria-expanded", "onKeydown"], gt = { class: "cp-pop" }, yt = {
  key: 0,
  class: "cp-state"
}, kt = {
  key: 1,
  class: "cp-create"
}, jt = {
  key: 2,
  class: "cp-state cp-state--stack"
}, wt = { class: "cp-list" }, Ct = ["disabled", "onClick"], St = { class: "cp-label" }, $t = ["disabled", "onClick"], xt = ["onClick"], It = {
  key: 0,
  class: "cp-del-err",
  "data-test": "cp-del-err"
}, At = /* @__PURE__ */ $e({
  __name: "ComponentPicker",
  setup(l) {
    const o = at(), g = rt();
    function a(e) {
      return typeof e == "string" ? e : e == null ? "" : String(e);
    }
    function i(e) {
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
    function F(e) {
      const t = i(e.attrs), n = i(e.meta);
      return a(
        e.label || e.title || e.name || e.component_title || t && (t.label || t.title || t.name) || n && (n.label || n.title || n.name)
      ).trim();
    }
    function R(e) {
      const t = i(e.meta);
      return a(e.icon || e.component_icon || t && t.icon).trim() || "tabler:message-circle";
    }
    const P = p(() => {
      const e = i(o.value?.schema);
      if (!e) return null;
      const t = i(e.properties);
      if (!t) return { key: "", field: e };
      const n = Object.entries(t).flatMap(([C, L]) => {
        const Z = i(L);
        return Z ? [{ key: C, field: Z }] : [];
      }), s = n.filter(({ field: C }) => C.picker === "wc-component-picker");
      if (s.length === 1) return s[0];
      const m = n.filter(({ field: C }) => typeof C.value_field == "string" && C.value_field);
      return m.length === 1 ? m[0] : s.length === 0 && m.length === 0 ? n.find(({ key: C, field: L }) => C === "thread_id" && !L.picker && typeof L.source == "string" && L.source.trim()) ?? null : null;
    });
    function j(e) {
      return a(P.value?.field[e]).trim();
    }
    const d = p(() => {
      const e = P.value;
      return e?.key ? { key: e.key, valueField: typeof e.field.value_field == "string" && e.field.value_field ? e.field.value_field : "" } : null;
    });
    function v(e, t) {
      const n = d.value;
      if (!n) return { thread_id: t };
      if (!n.valueField) return { [n.key]: t };
      if (!(n.valueField in e)) throw new Error("Catalog item is missing its declared selection value.");
      return { [n.key]: e[n.valueField] };
    }
    function r(e) {
      const t = d.value;
      if (!t) return et(e, "thread_id");
      const n = i(e), s = n && Object.hasOwn(n, t.key) ? n[t.key] : t.valueField ? void 0 : n?.thread_id;
      if (typeof s == "string") return s;
      const m = i(s);
      return typeof m?.id == "string" ? m.id : "";
    }
    const u = p(() => a(o.value?.source).trim() || j("source") || "/api/v1/threads"), x = p(() => u.value.split("?")[0] === "/api/v1/threads"), b = p(() => {
      const e = a(o.value?.meta).trim();
      if (e.startsWith("{"))
        try {
          return JSON.parse(e);
        } catch {
          return {};
        }
      return {};
    }), J = p(() => a(o.value?.threadClass).trim() || a(b.value.thread_class).trim() || j("class")), U = p(() => a(o.value?.implId).trim() || a(b.value.impl_id).trim() || j("impl_id")), de = p(() => a(o.value?.deleteEndpoint).trim() || a(b.value.delete_endpoint).trim()), le = p(() => {
      if (!x.value) return null;
      const e = b.value?.component?.create_ui;
      return e && typeof e == "object" ? e : null;
    }), T = S(null), te = p(() => a(le.value?.tag_name).trim() || a(T.value?.tag_name).trim()), De = p(() => a(le.value?.title).trim() || a(T.value?.title).trim()), V = p(() => (a(o.value?.title).trim() || a(b.value.title).trim()).toLowerCase()), pe = p(() => o.value?.placeholder || (V.value ? `Select a ${V.value}…` : "Select…")), Ee = p(() => V.value || De.value.toLowerCase() || "one"), fe = p(() => `Create new ${Ee.value}`), ie = p(() => V.value ? `Untitled ${V.value}` : "Untitled"), Pe = p(() => V.value ? `No ${V.value} available yet — create one first, then return here.` : "Nothing available yet — create one first, then return here."), I = S([]), Q = S(!1), q = S(!1), D = S(!1), ne = S(!1), w = S(""), X = S(""), G = S(""), A = S(""), ve = S(null);
    async function Le() {
      if (!x.value) {
        T.value = null;
        return;
      }
      if (le.value) {
        T.value = null;
        return;
      }
      const e = J.value;
      if (!e) {
        T.value = null;
        return;
      }
      try {
        const { data: t } = await ue.get(`/api/v1/component-kinds/create-view?class=${encodeURIComponent(e)}`), n = t?.create_view;
        T.value = n && a(n.tag_name).trim() ? n : null;
      } catch {
        T.value = null;
      }
    }
    async function Y() {
      if (!q.value) {
        q.value = !0;
        try {
          const [e, t = ""] = u.value.split("?"), n = new URLSearchParams(t);
          x.value && (J.value && n.set("thread_class", J.value), U.value && n.set("impl_id", U.value)), x.value && n.set("limit", "100");
          const s = x.value ? `${e}?${n}` : u.value, m = [];
          let C = s, L = 0;
          const Z = /* @__PURE__ */ new Set();
          for (; ; ) {
            const { data: h } = await ue.get(C);
            if (h?.success === !1) throw new Error(String(h.error || "Could not load components"));
            const B = Array.isArray(h?.items) ? h.items : Array.isArray(h?.threads) ? h.threads : [];
            m.push(...B);
            const N = h?.next_offset;
            if (N != null) {
              if (typeof N != "number" || !Number.isSafeInteger(N) || N <= L)
                throw new Error("The server returns an invalid component offset.");
              L = N;
              const [We, Ke = ""] = s.split("?"), Ce = new URLSearchParams(Ke);
              Ce.set("offset", String(L)), C = `${We}?${Ce}`;
              continue;
            }
            if (x.value) break;
            const H = h?.next_cursor;
            if (H == null) break;
            if (typeof H != "string" || H === "" || Z.has(H))
              throw new Error("The server returns an invalid component cursor.");
            Z.add(H);
            const [Ve, Me = ""] = s.split("?"), we = new URLSearchParams(Me);
            we.set("cursor", H), C = `${Ve}?${we}`;
          }
          const ke = /* @__PURE__ */ new Set(), je = [];
          for (const h of m) {
            const B = c(h);
            if (!B || ke.has(B)) continue;
            ke.add(B);
            const N = F(h);
            je.push({
              id: B,
              label: N && N !== B ? N : ie.value,
              icon: R(h),
              selection: v(h, B),
              deleting_at: typeof h.deleting_at == "string" ? h.deleting_at : void 0,
              deletion_job_id: typeof h.deletion_job_id == "string" ? h.deletion_job_id : void 0,
              deletion_job: h.deletion_job
            });
          }
          I.value = je, Q.value = !0, g("load", void 0);
        } catch (e) {
          g("error", { message: "failed to list options", error: e });
        } finally {
          q.value = !1;
        }
        Le();
      }
    }
    const oe = p(() => I.value.find((e) => e.id === w.value) || null), M = S(null);
    function me(e, t) {
      e && t && (M.value = { id: e, label: t });
    }
    const Ne = p(() => {
      const e = oe.value;
      return e ? e.label : M.value && M.value.id === w.value ? M.value.label : q.value || !Q.value ? pe.value : ie.value;
    });
    re([oe, w], ([e, t]) => {
      e ? me(t, e.label) : M.value && M.value.id !== t && (M.value = null);
    }, { immediate: !0 });
    async function Oe() {
      !w.value || oe.value || q.value || await Y();
    }
    function _e(e) {
      w.value = e.id, me(e.id, e.label), g("change", e.selection), g("config-changed", e.selection), D.value = !1;
    }
    function Ue(e) {
      A.value = "", X.value = e.id;
    }
    function Te() {
      X.value = "", A.value = "";
    }
    function he(e, t) {
      const n = e && typeof e == "object" ? e : t && typeof t == "object" && t.response?.data && typeof t.response.data == "object" ? t.response.data : null;
      if (n) {
        const s = a(n.error).trim();
        if (s) return s;
        const m = Number(n.subscriber_count);
        if (m > 0) return `In use by ${m} — remove those first.`;
      }
      return t instanceof Error && t.message ? t.message : "Could not delete.";
    }
    async function be(e) {
      const t = de.value;
      if (!(!t || G.value)) {
        G.value = e.id, A.value = "";
        try {
          const n = `${t.replace(/\/+$/, "")}/${encodeURIComponent(e.id)}`, { data: s } = await ue.delete(n);
          if (s && typeof s == "object" && s.success === !1) {
            A.value = he(s, null);
            return;
          }
          Re(e.id, s), X.value = "", Q.value = !1, await Y();
        } catch (n) {
          A.value = he(null, n);
        } finally {
          G.value = "";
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
    function ge() {
      te.value && (ne.value = !0);
    }
    function ye() {
      ne.value = !1;
    }
    async function Fe(e) {
      const t = Ae(e);
      if (ne.value = !1, Q.value = !1, await Y(), t) {
        const n = I.value.find((m) => m.id === t);
        if (!n && d.value?.valueField) {
          const m = "The created item has no published selection value in the catalog.";
          g("error", { message: m, error: new Error(m) });
          return;
        }
        const s = n || { id: t, label: Be(e) || ie.value, icon: "tabler:components", selection: v({ id: t }, t) };
        I.value.find((m) => m.id === t) || (I.value = [s, ...I.value]), _e(s), g("created", { thread_id: t });
      }
    }
    re(() => [o.value?.value, o.value?.config, o.value?.schema], () => {
      w.value = r(o.value?.config) || r(o.value?.value), Oe();
    }, { immediate: !0 }), re(() => [o.value?.threadClass, o.value?.implId, o.value?.meta, o.value?.source, o.value?.schema], () => {
      Q.value = !1, I.value = [], T.value = null, X.value = "", A.value = "", ye(), D.value && Y();
    });
    function se() {
      D.value = !D.value, D.value && !Q.value && Y();
    }
    const { acceptDeletion: Re } = ht(I, (e) => e.id, void 0, (e) => {
      e === w.value && (w.value = "");
    });
    return (e, t) => (f(), _(K, null, [
      k("div", {
        ref_key: "ctrl",
        ref: ve,
        class: ae(["cp", D.value && "cp-open"]),
        role: "button",
        tabindex: "0",
        "aria-expanded": D.value,
        onClick: se,
        onKeydown: [
          Se(se, ["enter"]),
          Se(O(se, ["prevent"]), ["space"])
        ]
      }, [
        y($(E), {
          icon: oe.value?.icon || "tabler:message-circle",
          class: "cp-lead",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        k("span", {
          class: ae(["cp-value", !w.value && "cp-ph"])
        }, W(w.value ? Ne.value : pe.value), 3),
        y($(E), {
          icon: D.value ? "tabler:chevron-up" : "tabler:chevron-down",
          class: "cp-caret",
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 42, bt),
      y(ot, {
        open: D.value,
        "onUpdate:open": t[0] || (t[0] = (n) => D.value = n),
        anchor: ve.value,
        "min-width": 260,
        "max-height": 320
      }, {
        default: Je(() => [
          k("div", gt, [
            q.value && !I.value.length ? (f(), _("div", yt, [
              y($(E), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              t[1] || (t[1] = xe(" Loading…", -1))
            ])) : ne.value ? (f(), _("div", kt, [
              y(tt, {
                tag: te.value,
                onCreated: Fe,
                onClose: ye
              }, null, 8, ["tag"])
            ])) : I.value.length ? (f(), _(K, { key: 3 }, [
              k("div", wt, [
                (f(!0), _(K, null, Qe(I.value, (n) => (f(), _("div", {
                  key: n.id,
                  class: ae(["cp-row cp-row--compound", n.id === w.value && "cp-row-on"])
                }, [
                  k("button", {
                    type: "button",
                    class: "cp-row-main",
                    disabled: !!n.deleting_at,
                    onClick: (s) => _e(n)
                  }, [
                    y($(E), {
                      icon: n.icon,
                      class: "cp-ico",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    k("span", St, W(n.label), 1),
                    n.id === w.value ? (f(), qe($(E), {
                      key: 0,
                      icon: "tabler:check",
                      class: "cp-check",
                      "aria-hidden": "true"
                    })) : z("", !0)
                  ], 8, Ct),
                  y(ft, {
                    state: n,
                    onRetry: (s) => be(n)
                  }, null, 8, ["state", "onRetry"]),
                  de.value && !n.deleting_at ? (f(), _(K, { key: 0 }, [
                    X.value === n.id ? (f(), _(K, { key: 0 }, [
                      k("button", {
                        type: "button",
                        class: "cp-row-del cp-row-del-yes",
                        disabled: G.value === n.id,
                        title: "Confirm delete",
                        "aria-label": "Confirm delete",
                        "data-test": "cp-del-confirm",
                        onClick: O((s) => be(n), ["stop"])
                      }, [
                        y($(E), {
                          icon: G.value === n.id ? "tabler:loader-2" : "tabler:check",
                          class: ae(G.value === n.id && "spin"),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, $t),
                      k("button", {
                        type: "button",
                        class: "cp-row-del",
                        title: "Cancel",
                        "aria-label": "Cancel delete",
                        onClick: O(Te, ["stop"])
                      }, [
                        y($(E), {
                          icon: "tabler:x",
                          "aria-hidden": "true"
                        })
                      ])
                    ], 64)) : (f(), _("button", {
                      key: 1,
                      type: "button",
                      class: "cp-row-del",
                      title: "Delete",
                      "aria-label": "Delete",
                      "data-test": "cp-del",
                      onClick: O((s) => Ue(n), ["stop"])
                    }, [
                      y($(E), {
                        icon: "tabler:trash",
                        "aria-hidden": "true"
                      })
                    ], 8, xt))
                  ], 64)) : z("", !0)
                ], 2))), 128)),
                A.value ? (f(), _("div", It, W(A.value), 1)) : z("", !0)
              ]),
              te.value ? (f(), _("button", {
                key: 0,
                type: "button",
                class: "cp-create-foot",
                "data-test": "cp-create-foot",
                onClick: O(ge, ["stop"])
              }, [
                y($(E), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                k("span", null, W(fe.value), 1)
              ])) : z("", !0)
            ], 64)) : (f(), _("div", jt, [
              k("span", null, W(Pe.value), 1),
              te.value ? (f(), _("button", {
                key: 0,
                type: "button",
                class: "cp-create-btn",
                "data-test": "cp-create",
                onClick: O(ge, ["stop"])
              }, [
                y($(E), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                k("span", null, W(fe.value), 1)
              ])) : z("", !0)
            ]))
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
export {
  At as default
};
//# sourceMappingURL=ComponentPicker-CosNhbUs.js.map
