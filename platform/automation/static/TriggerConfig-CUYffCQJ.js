import { defineComponent as ye, computed as l, openBlock as a, createElementBlock as s, Fragment as le, normalizeClass as $, toDisplayString as T, createCommentVNode as c, createVNode as d, ref as v, watch as Re, onMounted as je, unref as h, createElementVNode as n, createTextVNode as pe, createBlock as W, withDirectives as X, vModelText as Z } from "vue";
import { Icon as b } from "@iconify/vue";
import { loadByTagName as He, api as Ue } from "@wippy-fe/proxy";
import { u as Le, a as Fe } from "./wc-runtime-CFU5M_Nd.js";
import { _ as ee, e as We } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { e as me, a as qe, o as Ke, i as ke, g as he, T as ze, h as te, S as Ge, _ as Je, d as Ye, r as Qe, C as Xe } from "./source-instance-BNPwNTkH.js";
import { b as Ze } from "./index-BSqkwqpC.js";
const et = {
  key: 0,
  class: "kx-tc-field",
  "data-test": "tc-instance"
}, tt = ["inert"], lt = {
  key: 0,
  class: "kx-tc-lbl"
}, at = {
  key: 0,
  class: "kx-tc-lbl"
}, st = {
  key: 1,
  class: "kx-tc-detail",
  "data-test": "tc-detail"
}, nt = /* @__PURE__ */ ye({
  __name: "SourceInstance",
  props: {
    source: {},
    config: {},
    locked: { type: Boolean },
    disabled: { type: Boolean }
  },
  emits: ["change"],
  setup(f, { emit: B }) {
    const S = f, I = B, r = l(() => me(S.source)), R = l(() => qe(S.source, r.value)), C = l(() => Ke(S.source)), j = l(() => r.value?.detail || ""), p = l(() => {
      const E = r.value?.key || "", m = ke(r.value, S.config);
      return E && m ? { [E]: m } : null;
    });
    return (E, m) => (a(), s(le, null, [
      r.value || C.value ? (a(), s("div", et, [
        r.value ? (a(), s("div", {
          key: 0,
          class: $(["kx-tc-field", f.locked && "kx-tc-locked"]),
          inert: f.locked || void 0
        }, [
          r.value.title ? (a(), s("span", lt, T(r.value.title), 1)) : c("", !0),
          d(ee, {
            tag: r.value.tag,
            schema: r.value.schema,
            config: f.config,
            meta: R.value,
            provider: f.source.provider,
            attrs: { label: r.value.label },
            onChange: m[0] || (m[0] = (x) => !f.locked && I("change", x))
          }, null, 8, ["tag", "schema", "config", "meta", "provider", "attrs"])
        ], 10, tt)) : c("", !0),
        C.value ? (a(), s("div", {
          key: 1,
          class: $(r.value && "kx-tc-opts")
        }, [
          r.value ? (a(), s("span", at, "Options")) : c("", !0),
          d(ee, {
            tag: "wc-schema-form",
            schema: C.value,
            config: f.config,
            provider: f.source.provider,
            attrs: { disabled: f.disabled || null, "lock-standard-fields": f.locked || null },
            onChange: m[1] || (m[1] = (x) => !f.disabled && I("change", x))
          }, null, 8, ["schema", "config", "provider", "attrs"])
        ], 2)) : c("", !0)
      ])) : c("", !0),
      j.value && p.value ? (a(), s("div", st, [
        d(ee, {
          tag: j.value,
          config: p.value
        }, null, 8, ["tag", "config"])
      ])) : c("", !0)
    ], 64));
  }
}), ot = {
  key: 0,
  class: "kx-tc-note",
  "aria-live": "polite"
}, ut = {
  key: 1,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-load-error"
}, it = {
  class: "kx-tc-field",
  "data-test": "tc-when"
}, rt = { class: "kx-tc-lbl" }, ct = {
  key: 0,
  class: "kx-tc-static",
  "data-test": "tc-when-locked"
}, vt = {
  key: 2,
  class: "kx-tc-desc"
}, dt = {
  key: 0,
  class: "kx-tc-note",
  "data-test": "tc-catalog-empty"
}, ft = {
  key: 1,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-source-missing"
}, pt = {
  key: 2,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-unsupported"
}, ht = {
  key: 1,
  class: "kx-tc-note",
  "data-test": "tc-live-note"
}, yt = { class: "kx-tc-lbl" }, mt = {
  key: 0,
  class: "kx-tc-static",
  "data-test": "tc-history-locked"
}, kt = {
  class: "kx-tc-hint",
  "data-test": "tc-history-hint"
}, gt = {
  key: 2,
  class: "kx-tc-sub"
}, bt = ["disabled"], xt = {
  key: 3,
  class: "kx-tc-sub"
}, _t = ["disabled"], wt = ["open"], St = { class: "kx-tc-sub" }, Ct = ["disabled"], At = {
  key: 4,
  class: "kx-tc-gate",
  "data-test": "tc-gate",
  "aria-live": "polite"
}, y = "__schedule__", Dt = /* @__PURE__ */ ye({
  __name: "TriggerConfig",
  setup(f) {
    const B = Le(), S = Fe();
    function I(e) {
      return B.value?.[e];
    }
    function r(e) {
      const t = I(e);
      return t === !0 || t === "true" || t === "";
    }
    function R(e) {
      const t = I(e);
      return typeof t == "string" ? t.split(",").map((i) => i.trim()).filter(Boolean) : [];
    }
    const C = l(() => r("disabled")), j = l(() => r("reconfigure")), p = l(() => C.value || j.value), E = l(() => {
      const e = R("allowed");
      return e.length ? e : ["timer", "source"];
    }), m = l(() => E.value.includes("timer")), x = l(() => E.value.includes("source")), ge = l(() => R("sourceClasses")), H = v([]), N = v(!0), A = v(""), o = v(""), O = v({}), V = v(null), M = v(""), be = l(() => {
      const e = I("historyDefault");
      return e === "none" || e === "all" ? e : null;
    }), u = v(null), U = v(null), P = v(""), q = v(!1), xe = l(() => x.value ? he(H.value, ge.value) : []), _e = l(() => he(H.value)), k = l(() => o.value && o.value !== y && _e.value.find((e) => e.id === o.value) || null), we = l(() => !!o.value && o.value !== y && !k.value && !N.value && !A.value), ae = l(() => {
      const e = [];
      m.value && e.push({ id: y, title: "On a schedule", icon: "tabler:clock", group: "Schedule", subtitle: "Run at times you choose" });
      for (const t of xe.value)
        e.push({ id: t.id, title: t.title, icon: t.icon || "tabler:plug", group: t.group || "Sources", subtitle: t.description || t.provider });
      return e;
    }), Se = l(() => x.value && !N.value && !A.value && !o.value && !ae.value.length), _ = l(() => {
      if (!o.value) return "none";
      if (o.value === y) return "timer";
      const e = k.value;
      return e ? e.hasTrigger ? "watch" : e.hasPull ? "poll" : "unsupported" : "none";
    }), se = l(() => _.value === "timer" || _.value === "poll"), Ce = l(() => _.value === "poll" || _.value === "watch"), ne = l(() => _.value === "watch"), K = l(() => be.value), Ae = l(() => !!k.value && _.value !== "unsupported"), oe = l(() => {
      const e = [
        { label: "All", value: "all" },
        { label: "Only new", value: "none" }
      ];
      return ne.value || (e.push({ label: "Last N days", value: "last_days" }), e.push({ label: "Since a date", value: "since" })), e;
    }), Oe = l(() => o.value === y ? "On a schedule" : k.value?.title || o.value || "Not set"), Te = l(() => oe.value.find((e) => e.value === u.value)?.label || "Not set"), z = l(() => me(k.value)), Ie = l(() => ke(z.value, O.value));
    function Ne() {
      if (!u.value) return null;
      if (u.value === "all") return "all";
      if (u.value === "none") return "none";
      if (u.value === "last_days") {
        const e = Math.floor(Number(U.value));
        return Number.isInteger(e) && e > 0 ? { last_days: e } : null;
      }
      return u.value === "since" && P.value ? { since: new Date(P.value).toISOString() } : null;
    }
    const G = v(null), J = v(null);
    function ue() {
      const e = { v: 2 }, t = V.value;
      if (o.value === y)
        return t && (e.schedule = t), e;
      e.source = o.value, Object.keys(O.value).length && (e.config = { ...O.value }), M.value.trim() && (e.filter = { expr: M.value.trim() }), se.value && t && (e.schedule = t), _.value === "poll" && G.value && (e.poll = G.value), J.value && (e.delivery = J.value);
      const i = o.value !== y ? Ne() : null;
      return i != null && (e.backfill = i), e;
    }
    function ie() {
      const e = ue();
      if (!o.value) return { spec: e, valid: !1, error: "Pick when this runs." };
      const t = Qe(e, H.value);
      return t.error ? { spec: e, valid: !1, error: t.error.message } : o.value !== y && z.value?.required && !Ie.value ? { spec: e, valid: !1, error: `${z.value.title || "Instance"} is required.` } : { spec: e, valid: !0 };
    }
    const Y = l(() => N.value ? null : ie()), re = l(() => o.value === y ? ze : k.value?.outputSchema);
    let Q = "";
    function w() {
      const e = ie();
      re.value !== void 0 && (e.output_schema = re.value), Q = te(e.spec), S("change", e);
    }
    function ce(e) {
      if (e == null) return null;
      if (typeof e == "string") {
        const t = e.trim();
        if (!t) return null;
        try {
          e = JSON.parse(t);
        } catch {
          return null;
        }
      }
      return typeof e == "object" && e && !Array.isArray(e) ? e : null;
    }
    function ve(e) {
      const t = typeof e.source == "string" ? e.source.trim() : "";
      o.value = t || y, O.value = typeof e.config == "object" && e.config && !Array.isArray(e.config) ? { ...e.config } : {};
      const i = e.schedule;
      if (i && typeof i == "object") {
        const g = String(i.type || ""), $e = g === "once" || g === "interval" || g === "ticker" || g === "cron" ? g : Xe, Be = typeof i.expression == "string" ? i.expression : "";
        V.value = { type: $e, expression: Be };
      } else
        V.value = null;
      const L = e.poll;
      G.value = L && typeof L == "object" && !Array.isArray(L) ? L : null;
      const F = e.delivery;
      J.value = F && typeof F == "object" && !Array.isArray(F) ? F : null;
      const fe = e.filter;
      M.value = typeof fe?.expr == "string" ? fe.expr : "", q.value = !!M.value;
      const D = e.backfill;
      if (D === "none") u.value = "none";
      else if (D === "all") u.value = "all";
      else if (D && typeof D == "object" && !Array.isArray(D)) {
        const g = D;
        typeof g.last_days == "number" ? (u.value = "last_days", U.value = g.last_days) : typeof g.since == "string" ? (u.value = "since", P.value = g.since.slice(0, 10)) : u.value = K.value;
      } else u.value = K.value;
    }
    Re(() => B.value?.value, (e) => {
      const t = ce(e);
      t && te(t) !== Q && (ve(t), Q = te(ue()));
    });
    function Ve(e) {
      e !== o.value && (o.value = e, O.value = {}, M.value = "", u.value = K.value, V.value = null, w());
    }
    function Me(e) {
      V.value = e, w();
    }
    function Ee(e) {
      e && typeof e == "object" && (O.value = { ...O.value, ...e }, w());
    }
    function De(e) {
      u.value = e, w();
    }
    async function de() {
      N.value = !0, A.value = "";
      try {
        const { data: e } = await Ue.get("/api/v1/automations/sources");
        H.value = e?.sources || [];
      } catch (e) {
        x.value && (A.value = We(e, "could not load sources"), S("error", { message: A.value, error: e }));
      } finally {
        N.value = !1;
      }
    }
    function Pe() {
      de().then(() => w());
    }
    return je(async () => {
      He(Ge, { timeoutMs: 8e3 }).catch(() => {
      }), x.value ? await de() : N.value = !1;
      const e = ce(I("value"));
      e ? ve(e) : m.value && !x.value && (o.value = y, V.value = null), A.value || S("load", void 0), w();
    }), (e, t) => (a(), s("div", {
      class: $(["kx-tc", C.value && "kx-tc-off"])
    }, [
      N.value ? (a(), s("div", ot, [
        d(h(b), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        t[4] || (t[4] = n("span", null, "Loading sources…", -1))
      ])) : A.value ? (a(), s("div", ut, [
        d(h(b), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        n("span", null, T(A.value), 1),
        n("button", {
          type: "button",
          class: "kx-tc-retry",
          onClick: Pe
        }, "Retry")
      ])) : (a(), s(le, { key: 2 }, [
        n("div", it, [
          n("span", rt, [
            d(h(b), {
              icon: "tabler:calendar-bolt",
              "aria-hidden": "true"
            }),
            t[5] || (t[5] = pe(" When", -1))
          ]),
          p.value ? (a(), s("p", ct, T(Oe.value), 1)) : (a(), W(Je, {
            key: 1,
            items: ae.value,
            "model-value": o.value,
            placeholder: "Pick when this runs…",
            "aria-label": "When this runs",
            "onUpdate:modelValue": Ve
          }, null, 8, ["items", "model-value"])),
          k.value?.description ? (a(), s("p", vt, T(k.value.description), 1)) : c("", !0)
        ]),
        Se.value ? (a(), s("div", dt, [
          d(h(b), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          t[6] || (t[6] = n("span", null, "No sources are available to trigger on yet.", -1))
        ])) : c("", !0),
        we.value ? (a(), s("div", ft, [
          d(h(b), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          n("span", null, 'The source "' + T(o.value) + '" is not available. It may have been removed or you no longer have access to it.', 1)
        ])) : _.value === "unsupported" ? (a(), s("div", pt, [
          d(h(b), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          t[7] || (t[7] = n("span", null, "This source can't start anything yet — it announces no events and can't be checked for items.", -1))
        ])) : (a(), s(le, { key: 3 }, [
          k.value ? (a(), W(nt, {
            key: 0,
            source: k.value,
            config: O.value,
            locked: p.value,
            disabled: C.value,
            onChange: Ee
          }, null, 8, ["source", "config", "locked", "disabled"])) : c("", !0),
          _.value === "watch" ? (a(), s("div", ht, [
            d(h(b), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            }),
            t[8] || (t[8] = n("span", null, "Runs on each incoming event — no schedule to set. Choose an explicit history boundary.", -1))
          ])) : c("", !0),
          se.value ? (a(), W(Ye, {
            key: 2,
            "model-value": V.value,
            disabled: C.value,
            "onUpdate:modelValue": Me
          }, null, 8, ["model-value", "disabled"])) : c("", !0),
          Ce.value ? (a(), s("div", {
            key: 3,
            class: $(["kx-tc-field", p.value && "kx-tc-locked"]),
            "data-test": "tc-history"
          }, [
            n("span", yt, [
              d(h(b), {
                icon: "tabler:history",
                "aria-hidden": "true"
              }),
              t[9] || (t[9] = pe(" History", -1))
            ]),
            p.value ? (a(), s("p", mt, T(Te.value), 1)) : (a(), W(h(Ze), {
              key: 1,
              class: "kx-tc-select",
              "data-test": "tc-history-kind",
              "model-value": u.value,
              options: oe.value,
              "option-label": "label",
              "option-value": "value",
              "onUpdate:modelValue": De
            }, null, 8, ["model-value", "options"])),
            n("span", kt, T(ne.value ? u.value === "all" ? "Replays this thread's history from the start, then continues live." : `How much of this thread's history to replay on the first run. "Only new" starts from now.` : `How much of the source's existing items to bring in on the first run. "Only new" starts from now.`), 1),
            u.value === "last_days" ? (a(), s("label", gt, [
              t[10] || (t[10] = n("span", { class: "kx-tc-lbl" }, "Days", -1)),
              X(n("input", {
                "onUpdate:modelValue": t[0] || (t[0] = (i) => U.value = i),
                class: "kx-tc-input",
                "data-test": "tc-history-days",
                type: "number",
                disabled: p.value,
                onChange: w
              }, null, 40, bt), [
                [
                  Z,
                  U.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])) : c("", !0),
            u.value === "since" ? (a(), s("label", xt, [
              t[11] || (t[11] = n("span", { class: "kx-tc-lbl" }, "Since", -1)),
              X(n("input", {
                "onUpdate:modelValue": t[1] || (t[1] = (i) => P.value = i),
                class: "kx-tc-input",
                "data-test": "tc-history-since",
                type: "date",
                disabled: p.value,
                onChange: w
              }, null, 40, _t), [
                [Z, P.value]
              ])
            ])) : c("", !0)
          ], 2)) : c("", !0),
          Ae.value ? (a(), s("details", {
            key: 4,
            class: "kx-tc-adv",
            open: q.value,
            onToggle: t[3] || (t[3] = (i) => q.value = i.target.open)
          }, [
            n("summary", null, [
              d(h(b), {
                class: "kx-tc-caret",
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              }),
              t[12] || (t[12] = n("span", null, "Advanced", -1))
            ]),
            n("div", {
              class: $(["kx-tc-adv-body", p.value && "kx-tc-locked"])
            }, [
              n("label", St, [
                t[13] || (t[13] = n("span", { class: "kx-tc-lbl" }, "Only when this matches", -1)),
                X(n("textarea", {
                  "onUpdate:modelValue": t[2] || (t[2] = (i) => M.value = i),
                  class: "kx-tc-input kx-tc-textarea",
                  "data-test": "tc-expr",
                  rows: "2",
                  placeholder: "item.status == 'active'",
                  spellcheck: "false",
                  disabled: p.value,
                  onChange: w
                }, null, 40, Ct), [
                  [Z, M.value]
                ]),
                t[14] || (t[14] = n("span", { class: "kx-tc-hint" }, "An expression over each incoming item; items that don't match are skipped.", -1))
              ])
            ], 2)
          ], 40, wt)) : c("", !0)
        ], 64)),
        Y.value && !Y.value.valid ? (a(), s("div", At, [
          d(h(b), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          n("span", null, T(Y.value.error), 1)
        ])) : c("", !0)
      ], 64))
    ], 2));
  }
});
export {
  Dt as default
};
//# sourceMappingURL=TriggerConfig-CUYffCQJ.js.map
