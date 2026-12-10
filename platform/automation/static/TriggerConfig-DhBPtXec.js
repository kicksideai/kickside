import { defineComponent as ke, computed as l, openBlock as a, createElementBlock as o, Fragment as ae, normalizeClass as $, toDisplayString as I, createCommentVNode as d, createVNode as p, createElementVNode as n, unref as y, ref as h, watch as Re, onMounted as Fe, createTextVNode as he, createBlock as K, withDirectives as ee, vModelText as te } from "vue";
import { Icon as S } from "@iconify/vue";
import { loadByTagName as Ue, api as Le } from "@wippy-fe/proxy";
import { u as We, a as Ke } from "./wc-runtime-CFU5M_Nd.js";
import { _ as q, e as qe } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { e as ge, S as be, a as ze, c as Ge, o as Je, b as ye, i as xe, g as me, T as Ye, h as le, _ as Qe, d as Xe, r as Ze, C as et } from "./source-instance-DaC5MV_D.js";
import { b as tt } from "./index-BSqkwqpC.js";
const lt = {
  key: 0,
  class: "kx-tc-field",
  "data-test": "tc-instance"
}, at = ["inert"], st = {
  key: 0,
  class: "kx-tc-lbl"
}, nt = ["inert"], ot = {
  key: 1,
  class: "kx-tc-field",
  "data-test": "tc-scope"
}, ut = {
  key: 2,
  class: "kx-tc-detail",
  "data-test": "tc-detail"
}, it = /* @__PURE__ */ ke({
  __name: "SourceInstance",
  props: {
    source: {},
    config: {},
    locked: { type: Boolean },
    editScope: { type: Boolean }
  },
  emits: ["change"],
  setup(A, { emit: B }) {
    const m = A, T = B, v = l(() => ge(m.source)), H = l(() => v.value?.tag || be), E = l(() => v.value?.schema), R = l(() => ze(m.source, v.value));
    function k(i) {
      return m.editScope && m.source.scopeNarrowing?.fields?.[i]?.narrows_when !== void 0;
    }
    const M = l(() => m.locked && !k(v.value?.key ?? "")), D = l(() => Ge(Je(m.source))?.properties ?? {}), j = l(() => Object.fromEntries(Object.entries(D.value).filter(([i]) => k(i)))), F = l(() => ({ type: "object", properties: j.value })), N = l(() => ({ type: "object", properties: Object.fromEntries(Object.entries(D.value).filter(([i]) => !Object.hasOwn(j.value, i))) })), x = l(() => !!v.value && ye(N.value)), g = l(() => v.value?.detail || ""), s = l(() => {
      const i = v.value?.key || "", u = xe(v.value, m.config);
      return i && u ? { [i]: u } : null;
    });
    return (i, u) => (a(), o(ae, null, [
      v.value || x.value ? (a(), o("div", lt, [
        v.value ? (a(), o("div", {
          key: 0,
          class: $(["kx-tc-field", M.value && "kx-tc-locked"]),
          inert: M.value || void 0
        }, [
          v.value.title ? (a(), o("span", st, I(v.value.title), 1)) : d("", !0),
          p(q, {
            tag: H.value,
            schema: E.value,
            config: A.config,
            meta: R.value,
            provider: A.source.provider,
            onChange: u[0] || (u[0] = (f) => T("change", f))
          }, null, 8, ["tag", "schema", "config", "meta", "provider"])
        ], 10, at)) : d("", !0),
        x.value ? (a(), o("div", {
          key: 1,
          class: $(["kx-tc-opts", A.locked && "kx-tc-locked"]),
          inert: A.locked || void 0
        }, [
          u[3] || (u[3] = n("span", { class: "kx-tc-lbl" }, "Options", -1)),
          p(q, {
            tag: "wc-schema-form",
            schema: N.value,
            config: A.config,
            onChange: u[1] || (u[1] = (f) => T("change", f))
          }, null, 8, ["schema", "config"])
        ], 10, nt)) : d("", !0)
      ])) : d("", !0),
      y(ye)(F.value) ? (a(), o("div", ot, [
        u[4] || (u[4] = n("span", { class: "kx-tc-lbl" }, "Source scope", -1)),
        p(q, {
          tag: "wc-schema-form",
          schema: F.value,
          config: A.config,
          onChange: u[2] || (u[2] = (f) => T("change", f))
        }, null, 8, ["schema", "config"])
      ])) : d("", !0),
      g.value && s.value ? (a(), o("div", ut, [
        p(q, {
          tag: g.value,
          config: s.value
        }, null, 8, ["tag", "config"])
      ])) : d("", !0)
    ], 64));
  }
}), rt = {
  key: 0,
  class: "kx-tc-note",
  "aria-live": "polite"
}, ct = {
  key: 1,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-load-error"
}, vt = {
  class: "kx-tc-field",
  "data-test": "tc-when"
}, dt = { class: "kx-tc-lbl" }, pt = {
  key: 0,
  class: "kx-tc-static",
  "data-test": "tc-when-locked"
}, ft = {
  key: 2,
  class: "kx-tc-desc"
}, ht = {
  key: 0,
  class: "kx-tc-note",
  "data-test": "tc-catalog-empty"
}, yt = {
  key: 1,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-source-missing"
}, mt = {
  key: 2,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-unsupported"
}, kt = {
  key: 1,
  class: "kx-tc-note",
  "data-test": "tc-live-note"
}, gt = { class: "kx-tc-lbl" }, bt = {
  key: 0,
  class: "kx-tc-static",
  "data-test": "tc-history-locked"
}, xt = {
  class: "kx-tc-hint",
  "data-test": "tc-history-hint"
}, _t = {
  key: 2,
  class: "kx-tc-sub"
}, wt = ["disabled"], St = {
  key: 3,
  class: "kx-tc-sub"
}, Ct = ["disabled"], Ot = ["open"], At = { class: "kx-tc-sub" }, Tt = ["disabled"], jt = {
  key: 4,
  class: "kx-tc-gate",
  "data-test": "tc-gate",
  "aria-live": "polite"
}, b = "__schedule__", $t = /* @__PURE__ */ ke({
  __name: "TriggerConfig",
  setup(A) {
    const B = We(), m = Ke();
    function T(e) {
      return B.value?.[e];
    }
    function v(e) {
      const t = T(e);
      return t === !0 || t === "true" || t === "";
    }
    function H(e) {
      const t = T(e);
      return typeof t == "string" ? t.split(",").map((c) => c.trim()).filter(Boolean) : [];
    }
    const E = l(() => v("disabled")), R = l(() => v("reconfigure")), k = l(() => E.value || R.value), M = l(() => {
      const e = H("allowed");
      return e.length ? e : ["timer", "source"];
    }), D = l(() => M.value.includes("timer")), j = l(() => M.value.includes("source")), F = l(() => H("sourceClasses")), N = h([]), x = h(!0), g = h(""), s = h(""), i = h({}), u = h(null), f = h(""), _e = l(() => {
      const e = T("historyDefault");
      return e === "none" || e === "all" ? e : null;
    }), r = h(null), U = h(null), P = h(""), z = h(!1), we = l(() => j.value ? me(N.value, F.value) : []), Se = l(() => me(N.value)), _ = l(() => s.value && s.value !== b && Se.value.find((e) => e.id === s.value) || null), Ce = l(() => !!s.value && s.value !== b && !_.value && !x.value && !g.value), se = l(() => {
      const e = [];
      D.value && e.push({ id: b, title: "On a schedule", icon: "tabler:clock", group: "Schedule", subtitle: "Run at times you choose" });
      for (const t of we.value)
        e.push({ id: t.id, title: t.title, icon: t.icon || "tabler:plug", group: t.group || "Sources", subtitle: t.description || t.provider });
      return e;
    }), Oe = l(() => j.value && !x.value && !g.value && !s.value && !se.value.length), C = l(() => {
      if (!s.value) return "none";
      if (s.value === b) return "timer";
      const e = _.value;
      return e ? e.hasTrigger ? "watch" : e.hasPull ? "poll" : "unsupported" : "none";
    }), ne = l(() => C.value === "timer" || C.value === "poll"), Ae = l(() => C.value === "poll" || C.value === "watch"), oe = l(() => C.value === "watch"), G = l(() => _e.value), Te = l(() => !!_.value && C.value !== "unsupported"), ue = l(() => {
      const e = [
        { label: "All", value: "all" },
        { label: "Only new", value: "none" }
      ];
      return oe.value || (e.push({ label: "Last N days", value: "last_days" }), e.push({ label: "Since a date", value: "since" })), e;
    }), je = l(() => s.value === b ? "On a schedule" : _.value?.title || s.value || "Not set"), Ie = l(() => ue.value.find((e) => e.value === r.value)?.label || "Not set"), J = l(() => ge(_.value)), Ne = l(() => xe(J.value, i.value));
    function Ee() {
      if (!r.value) return null;
      if (r.value === "all") return "all";
      if (r.value === "none") return "none";
      if (r.value === "last_days") {
        const e = Math.floor(Number(U.value));
        return Number.isInteger(e) && e > 0 ? { last_days: e } : null;
      }
      return r.value === "since" && P.value ? { since: new Date(P.value).toISOString() } : null;
    }
    const Y = h(null), Q = h(null);
    function ie() {
      const e = { v: 2 }, t = u.value;
      if (s.value === b)
        return t && (e.schedule = t), e;
      e.source = s.value, Object.keys(i.value).length && (e.config = { ...i.value }), f.value.trim() && (e.filter = { expr: f.value.trim() }), ne.value && t && (e.schedule = t), C.value === "poll" && Y.value && (e.poll = Y.value), Q.value && (e.delivery = Q.value);
      const c = s.value !== b ? Ee() : null;
      return c != null && (e.backfill = c), e;
    }
    function re() {
      const e = ie();
      if (!s.value) return { spec: e, valid: !1, error: "Pick when this runs." };
      const t = Ze(e, N.value);
      return t.error ? { spec: e, valid: !1, error: t.error.message } : s.value !== b && J.value && !Ne.value ? { spec: e, valid: !1, error: `${J.value.title || "Instance"} is required.` } : { spec: e, valid: !0 };
    }
    const X = l(() => x.value ? null : re()), ce = l(() => s.value === b ? Ye : _.value?.outputSchema);
    let Z = "";
    function O() {
      const e = re();
      ce.value !== void 0 && (e.output_schema = ce.value), Z = le(e.spec), m("change", e);
    }
    function ve(e) {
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
    function de(e) {
      const t = typeof e.source == "string" ? e.source.trim() : "";
      s.value = t || b, i.value = typeof e.config == "object" && e.config && !Array.isArray(e.config) ? { ...e.config } : {};
      const c = e.schedule;
      if (c && typeof c == "object") {
        const w = String(c.type || ""), Be = w === "once" || w === "interval" || w === "ticker" || w === "cron" ? w : et, He = typeof c.expression == "string" ? c.expression : "";
        u.value = { type: Be, expression: He };
      } else
        u.value = null;
      const L = e.poll;
      Y.value = L && typeof L == "object" && !Array.isArray(L) ? L : null;
      const W = e.delivery;
      Q.value = W && typeof W == "object" && !Array.isArray(W) ? W : null;
      const fe = e.filter;
      f.value = typeof fe?.expr == "string" ? fe.expr : "", z.value = !!f.value;
      const V = e.backfill;
      if (V === "none") r.value = "none";
      else if (V === "all") r.value = "all";
      else if (V && typeof V == "object" && !Array.isArray(V)) {
        const w = V;
        typeof w.last_days == "number" ? (r.value = "last_days", U.value = w.last_days) : typeof w.since == "string" ? (r.value = "since", P.value = w.since.slice(0, 10)) : r.value = G.value;
      } else r.value = G.value;
    }
    Re(() => B.value?.value, (e) => {
      const t = ve(e);
      t && le(t) !== Z && (de(t), Z = le(ie()));
    });
    function Ve(e) {
      e !== s.value && (s.value = e, i.value = {}, f.value = "", r.value = G.value, u.value = null, O());
    }
    function Me(e) {
      u.value = e, O();
    }
    function De(e) {
      e && typeof e == "object" && (i.value = { ...i.value, ...e }, O());
    }
    function Pe(e) {
      r.value = e, O();
    }
    async function pe() {
      x.value = !0, g.value = "";
      try {
        const { data: e } = await Le.get("/api/v1/automations/sources");
        N.value = e?.sources || [];
      } catch (e) {
        j.value && (g.value = qe(e, "could not load sources"), m("error", { message: g.value, error: e }));
      } finally {
        x.value = !1;
      }
    }
    function $e() {
      pe().then(() => O());
    }
    return Fe(async () => {
      Ue(be, { timeoutMs: 8e3 }).catch(() => {
      }), j.value ? await pe() : x.value = !1;
      const e = ve(T("value"));
      e ? de(e) : D.value && !j.value && (s.value = b, u.value = null), g.value || m("load", void 0), O();
    }), (e, t) => (a(), o("div", {
      class: $(["kx-tc", E.value && "kx-tc-off"])
    }, [
      x.value ? (a(), o("div", rt, [
        p(y(S), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        t[4] || (t[4] = n("span", null, "Loading sources…", -1))
      ])) : g.value ? (a(), o("div", ct, [
        p(y(S), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        n("span", null, I(g.value), 1),
        n("button", {
          type: "button",
          class: "kx-tc-retry",
          onClick: $e
        }, "Retry")
      ])) : (a(), o(ae, { key: 2 }, [
        n("div", vt, [
          n("span", dt, [
            p(y(S), {
              icon: "tabler:calendar-bolt",
              "aria-hidden": "true"
            }),
            t[5] || (t[5] = he(" When", -1))
          ]),
          k.value ? (a(), o("p", pt, I(je.value), 1)) : (a(), K(Qe, {
            key: 1,
            items: se.value,
            "model-value": s.value,
            placeholder: "Pick when this runs…",
            "aria-label": "When this runs",
            "onUpdate:modelValue": Ve
          }, null, 8, ["items", "model-value"])),
          _.value?.description ? (a(), o("p", ft, I(_.value.description), 1)) : d("", !0)
        ]),
        Oe.value ? (a(), o("div", ht, [
          p(y(S), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          t[6] || (t[6] = n("span", null, "No sources are available to trigger on yet.", -1))
        ])) : d("", !0),
        Ce.value ? (a(), o("div", yt, [
          p(y(S), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          n("span", null, 'The source "' + I(s.value) + '" is not available. It may have been removed or you no longer have access to it.', 1)
        ])) : C.value === "unsupported" ? (a(), o("div", mt, [
          p(y(S), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          t[7] || (t[7] = n("span", null, "This source can't start anything yet — it announces no events and can't be checked for items.", -1))
        ])) : (a(), o(ae, { key: 3 }, [
          _.value ? (a(), K(it, {
            key: 0,
            source: _.value,
            config: i.value,
            locked: k.value,
            "edit-scope": R.value && !E.value && v("editScope"),
            onChange: De
          }, null, 8, ["source", "config", "locked", "edit-scope"])) : d("", !0),
          C.value === "watch" ? (a(), o("div", kt, [
            p(y(S), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            }),
            t[8] || (t[8] = n("span", null, "Runs on each incoming event — no schedule to set. Choose an explicit history boundary.", -1))
          ])) : d("", !0),
          ne.value ? (a(), K(Xe, {
            key: 2,
            "model-value": u.value,
            disabled: E.value,
            "onUpdate:modelValue": Me
          }, null, 8, ["model-value", "disabled"])) : d("", !0),
          Ae.value ? (a(), o("div", {
            key: 3,
            class: $(["kx-tc-field", k.value && "kx-tc-locked"]),
            "data-test": "tc-history"
          }, [
            n("span", gt, [
              p(y(S), {
                icon: "tabler:history",
                "aria-hidden": "true"
              }),
              t[9] || (t[9] = he(" History", -1))
            ]),
            k.value ? (a(), o("p", bt, I(Ie.value), 1)) : (a(), K(y(tt), {
              key: 1,
              class: "kx-tc-select",
              "data-test": "tc-history-kind",
              "model-value": r.value,
              options: ue.value,
              "option-label": "label",
              "option-value": "value",
              "onUpdate:modelValue": Pe
            }, null, 8, ["model-value", "options"])),
            n("span", xt, I(oe.value ? r.value === "all" ? "Replays this thread's history from the start, then continues live." : `How much of this thread's history to replay on the first run. "Only new" starts from now.` : `How much of the source's existing items to bring in on the first run. "Only new" starts from now.`), 1),
            r.value === "last_days" ? (a(), o("label", _t, [
              t[10] || (t[10] = n("span", { class: "kx-tc-lbl" }, "Days", -1)),
              ee(n("input", {
                "onUpdate:modelValue": t[0] || (t[0] = (c) => U.value = c),
                class: "kx-tc-input",
                "data-test": "tc-history-days",
                type: "number",
                disabled: k.value,
                onChange: O
              }, null, 40, wt), [
                [
                  te,
                  U.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])) : d("", !0),
            r.value === "since" ? (a(), o("label", St, [
              t[11] || (t[11] = n("span", { class: "kx-tc-lbl" }, "Since", -1)),
              ee(n("input", {
                "onUpdate:modelValue": t[1] || (t[1] = (c) => P.value = c),
                class: "kx-tc-input",
                "data-test": "tc-history-since",
                type: "date",
                disabled: k.value,
                onChange: O
              }, null, 40, Ct), [
                [te, P.value]
              ])
            ])) : d("", !0)
          ], 2)) : d("", !0),
          Te.value ? (a(), o("details", {
            key: 4,
            class: "kx-tc-adv",
            open: z.value,
            onToggle: t[3] || (t[3] = (c) => z.value = c.target.open)
          }, [
            n("summary", null, [
              p(y(S), {
                class: "kx-tc-caret",
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              }),
              t[12] || (t[12] = n("span", null, "Advanced", -1))
            ]),
            n("div", {
              class: $(["kx-tc-adv-body", k.value && "kx-tc-locked"])
            }, [
              n("label", At, [
                t[13] || (t[13] = n("span", { class: "kx-tc-lbl" }, "Only when this matches", -1)),
                ee(n("textarea", {
                  "onUpdate:modelValue": t[2] || (t[2] = (c) => f.value = c),
                  class: "kx-tc-input kx-tc-textarea",
                  "data-test": "tc-expr",
                  rows: "2",
                  placeholder: "item.status == 'active'",
                  spellcheck: "false",
                  disabled: k.value,
                  onChange: O
                }, null, 40, Tt), [
                  [te, f.value]
                ]),
                t[14] || (t[14] = n("span", { class: "kx-tc-hint" }, "An expression over each incoming item; items that don't match are skipped.", -1))
              ])
            ], 2)
          ], 40, Ot)) : d("", !0)
        ], 64)),
        X.value && !X.value.valid ? (a(), o("div", jt, [
          p(y(S), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          n("span", null, I(X.value.error), 1)
        ])) : d("", !0)
      ], 64))
    ], 2));
  }
});
export {
  $t as default
};
//# sourceMappingURL=TriggerConfig-DhBPtXec.js.map
