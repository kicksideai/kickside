import { defineComponent as me, computed as l, openBlock as a, createElementBlock as o, Fragment as ae, normalizeClass as W, toDisplayString as O, createCommentVNode as c, createBlock as R, createElementVNode as s, createVNode as f, ref as d, watch as He, onMounted as Ue, unref as h, createTextVNode as he, withDirectives as Z, vModelText as ee } from "vue";
import { Icon as x } from "@iconify/vue";
import { loadByTagName as $e, api as Le } from "@wippy-fe/proxy";
import { u as Fe, a as We } from "./wc-runtime-CFU5M_Nd.js";
import { _ as te, e as Ke } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { e as ke, S as ge, a as qe, o as ze, h as Ge, i as be, g as ye, T as Je, j as le, _ as Ye, d as Qe, r as Xe, C as Ze } from "./source-instance-t2y2YbUn.js";
import { b as et } from "./index-BSqkwqpC.js";
const tt = {
  key: 0,
  class: "kx-tc-lbl"
}, lt = {
  key: 2,
  class: "kx-tc-opts"
}, at = {
  key: 1,
  class: "kx-tc-detail",
  "data-test": "tc-detail"
}, st = /* @__PURE__ */ me({
  __name: "SourceInstance",
  props: {
    source: {},
    config: {},
    locked: { type: Boolean }
  },
  emits: ["change"],
  setup(V, { emit: H }) {
    const _ = V, T = H, r = l(() => ke(_.source)), U = l(() => r.value?.tag || ge), M = l(() => r.value?.schema), K = l(() => qe(_.source, r.value)), m = l(() => ze(_.source)), E = l(() => Ge(_.source, r.value)), P = l(() => r.value?.detail || ""), S = l(() => {
      const j = r.value?.key || "", v = be(r.value, _.config);
      return j && v ? { [j]: v } : null;
    });
    return (j, v) => (a(), o(ae, null, [
      r.value || E.value ? (a(), o("div", {
        key: 0,
        class: W(["kx-tc-field", V.locked && "kx-tc-locked"]),
        "data-test": "tc-instance"
      }, [
        r.value?.title ? (a(), o("span", tt, O(r.value.title), 1)) : c("", !0),
        r.value ? (a(), R(te, {
          key: 1,
          tag: U.value,
          schema: M.value,
          config: V.config,
          meta: K.value,
          provider: V.source.provider,
          onChange: v[0] || (v[0] = (p) => T("change", p))
        }, null, 8, ["tag", "schema", "config", "meta", "provider"])) : c("", !0),
        E.value ? (a(), o("div", lt, [
          v[2] || (v[2] = s("span", { class: "kx-tc-lbl" }, "Options", -1)),
          f(te, {
            tag: "wc-schema-form",
            schema: m.value,
            config: V.config,
            onChange: v[1] || (v[1] = (p) => T("change", p))
          }, null, 8, ["schema", "config"])
        ])) : c("", !0)
      ], 2)) : c("", !0),
      P.value && S.value ? (a(), o("div", at, [
        f(te, {
          tag: P.value,
          config: S.value
        }, null, 8, ["tag", "config"])
      ])) : c("", !0)
    ], 64));
  }
}), nt = {
  key: 0,
  class: "kx-tc-note",
  "aria-live": "polite"
}, ot = {
  key: 1,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-load-error"
}, ut = {
  class: "kx-tc-field",
  "data-test": "tc-when"
}, it = { class: "kx-tc-lbl" }, rt = {
  key: 0,
  class: "kx-tc-static",
  "data-test": "tc-when-locked"
}, ct = {
  key: 2,
  class: "kx-tc-desc"
}, vt = {
  key: 0,
  class: "kx-tc-note",
  "data-test": "tc-catalog-empty"
}, dt = {
  key: 1,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-source-missing"
}, ft = {
  key: 2,
  class: "kx-tc-warn",
  role: "alert",
  "data-test": "tc-unsupported"
}, pt = {
  key: 1,
  class: "kx-tc-note",
  "data-test": "tc-live-note"
}, ht = { class: "kx-tc-lbl" }, yt = {
  key: 0,
  class: "kx-tc-static",
  "data-test": "tc-history-locked"
}, mt = {
  class: "kx-tc-hint",
  "data-test": "tc-history-hint"
}, kt = {
  key: 2,
  class: "kx-tc-sub"
}, gt = ["disabled"], bt = {
  key: 3,
  class: "kx-tc-sub"
}, xt = ["disabled"], _t = ["open"], wt = { class: "kx-tc-sub" }, St = ["disabled"], Ct = {
  key: 4,
  class: "kx-tc-gate",
  "data-test": "tc-gate",
  "aria-live": "polite"
}, y = "__schedule__", Mt = /* @__PURE__ */ me({
  __name: "TriggerConfig",
  setup(V) {
    const H = Fe(), _ = We();
    function T(e) {
      return H.value?.[e];
    }
    function r(e) {
      const t = T(e);
      return t === !0 || t === "true" || t === "";
    }
    function U(e) {
      const t = T(e);
      return typeof t == "string" ? t.split(",").map((i) => i.trim()).filter(Boolean) : [];
    }
    const M = l(() => r("disabled")), K = l(() => r("reconfigure")), m = l(() => M.value || K.value), E = l(() => {
      const e = U("allowed");
      return e.length ? e : ["timer", "source"];
    }), P = l(() => E.value.includes("timer")), S = l(() => E.value.includes("source")), j = l(() => U("sourceClasses")), v = d([]), p = d(!0), C = d(""), n = d(""), A = d({}), I = d(null), N = d(""), xe = l(() => {
      const e = T("historyDefault");
      return e === "none" || e === "all" ? e : null;
    }), u = d(null), $ = d(null), B = d(""), q = d(!1), _e = l(() => S.value ? ye(v.value, j.value) : []), we = l(() => ye(v.value)), k = l(() => n.value && n.value !== y && we.value.find((e) => e.id === n.value) || null), Se = l(() => !!n.value && n.value !== y && !k.value && !p.value && !C.value), se = l(() => {
      const e = [];
      P.value && e.push({ id: y, title: "On a schedule", icon: "tabler:clock", group: "Schedule", subtitle: "Run at times you choose" });
      for (const t of _e.value)
        e.push({ id: t.id, title: t.title, icon: t.icon || "tabler:plug", group: t.group || "Sources", subtitle: t.description || t.provider });
      return e;
    }), Ce = l(() => S.value && !p.value && !C.value && !n.value && !se.value.length), g = l(() => {
      if (!n.value) return "none";
      if (n.value === y) return "timer";
      const e = k.value;
      return e ? e.hasTrigger ? "watch" : e.hasPull ? "poll" : "unsupported" : "none";
    }), ne = l(() => g.value === "timer" || g.value === "poll"), Ae = l(() => g.value === "poll" || g.value === "watch"), oe = l(() => r("eventDateBackfill")), z = l(() => xe.value), Oe = l(() => !!k.value && g.value !== "unsupported"), ue = l(() => {
      const e = [
        { label: "All", value: "all" },
        { label: "Only new", value: "none" }
      ];
      return (g.value === "poll" || oe.value) && (e.push({ label: "Last N days", value: "last_days" }), e.push({ label: "Since a date", value: "since" })), e;
    }), Te = l(() => n.value === y ? "On a schedule" : k.value?.title || n.value || "Not set"), Ie = l(() => ue.value.find((e) => e.value === u.value)?.label || "Not set"), G = l(() => ke(k.value)), Ne = l(() => be(G.value, A.value));
    function Ve() {
      if (!u.value) return null;
      if (u.value === "all") return "all";
      if (u.value === "none") return "none";
      if (u.value === "last_days") {
        const e = Math.floor(Number($.value));
        return Number.isInteger(e) && e > 0 ? { last_days: e } : null;
      }
      return u.value === "since" && B.value ? { since: new Date(B.value).toISOString() } : null;
    }
    const J = d(null), Y = d(null);
    function ie() {
      const e = { v: 2 }, t = I.value;
      if (n.value === y)
        return t && (e.schedule = t), e;
      e.source = n.value, Object.keys(A.value).length && (e.config = { ...A.value }), N.value.trim() && (e.filter = { expr: N.value.trim() }), ne.value && t && (e.schedule = t), g.value === "poll" && J.value && (e.poll = J.value), Y.value && (e.delivery = Y.value);
      const i = n.value !== y ? Ve() : null;
      return i != null && (e.backfill = i), e;
    }
    function re() {
      const e = ie();
      if (!n.value) return { spec: e, valid: !1, error: "Pick when this runs." };
      const t = Xe(e, v.value, oe.value);
      return t.error ? { spec: e, valid: !1, error: t.error.message } : n.value !== y && G.value && !Ne.value ? { spec: e, valid: !1, error: `${G.value.title || "Instance"} is required.` } : { spec: e, valid: !0 };
    }
    const Q = l(() => p.value ? null : re()), ce = l(() => n.value === y ? Je : k.value?.outputSchema);
    let X = "";
    function w() {
      const e = re();
      ce.value !== void 0 && (e.output_schema = ce.value), X = le(e.spec), _("change", e);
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
      n.value = t || y, A.value = typeof e.config == "object" && e.config && !Array.isArray(e.config) ? { ...e.config } : {};
      const i = e.schedule;
      if (i && typeof i == "object") {
        const b = String(i.type || ""), Be = b === "once" || b === "interval" || b === "ticker" || b === "cron" ? b : Ze, Re = typeof i.expression == "string" ? i.expression : "";
        I.value = { type: Be, expression: Re };
      } else
        I.value = null;
      const L = e.poll;
      J.value = L && typeof L == "object" && !Array.isArray(L) ? L : null;
      const F = e.delivery;
      Y.value = F && typeof F == "object" && !Array.isArray(F) ? F : null;
      const pe = e.filter;
      N.value = typeof pe?.expr == "string" ? pe.expr : "", q.value = !!N.value;
      const D = e.backfill;
      if (D === "none") u.value = "none";
      else if (D === "all") u.value = "all";
      else if (D && typeof D == "object" && !Array.isArray(D)) {
        const b = D;
        typeof b.last_days == "number" ? (u.value = "last_days", $.value = b.last_days) : typeof b.since == "string" ? (u.value = "since", B.value = b.since.slice(0, 10)) : u.value = z.value;
      } else u.value = z.value;
    }
    He(() => H.value?.value, (e) => {
      const t = ve(e);
      t && le(t) !== X && (de(t), X = le(ie()));
    });
    function De(e) {
      e !== n.value && (n.value = e, A.value = {}, N.value = "", u.value = z.value, I.value = null, w());
    }
    function Me(e) {
      I.value = e, w();
    }
    function Ee(e) {
      e && typeof e == "object" && (A.value = { ...A.value, ...e }, w());
    }
    function Pe(e) {
      u.value = e, w();
    }
    async function fe() {
      p.value = !0, C.value = "";
      try {
        const { data: e } = await Le.get("/api/v1/automations/sources");
        v.value = e?.sources || [];
      } catch (e) {
        S.value && (C.value = Ke(e, "could not load sources"), _("error", { message: C.value, error: e }));
      } finally {
        p.value = !1;
      }
    }
    function je() {
      fe().then(() => w());
    }
    return Ue(async () => {
      $e(ge, { timeoutMs: 8e3 }).catch(() => {
      }), S.value ? await fe() : p.value = !1;
      const e = ve(T("value"));
      e ? de(e) : P.value && !S.value && (n.value = y, I.value = null), C.value || _("load", void 0), w();
    }), (e, t) => (a(), o("div", {
      class: W(["kx-tc", M.value && "kx-tc-off"])
    }, [
      p.value ? (a(), o("div", nt, [
        f(h(x), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        t[4] || (t[4] = s("span", null, "Loading sources…", -1))
      ])) : C.value ? (a(), o("div", ot, [
        f(h(x), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        s("span", null, O(C.value), 1),
        s("button", {
          type: "button",
          class: "kx-tc-retry",
          onClick: je
        }, "Retry")
      ])) : (a(), o(ae, { key: 2 }, [
        s("div", ut, [
          s("span", it, [
            f(h(x), {
              icon: "tabler:calendar-bolt",
              "aria-hidden": "true"
            }),
            t[5] || (t[5] = he(" When", -1))
          ]),
          m.value ? (a(), o("p", rt, O(Te.value), 1)) : (a(), R(Ye, {
            key: 1,
            items: se.value,
            "model-value": n.value,
            placeholder: "Pick when this runs…",
            "aria-label": "When this runs",
            "onUpdate:modelValue": De
          }, null, 8, ["items", "model-value"])),
          k.value?.description ? (a(), o("p", ct, O(k.value.description), 1)) : c("", !0)
        ]),
        Ce.value ? (a(), o("div", vt, [
          f(h(x), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          t[6] || (t[6] = s("span", null, "No sources are available to trigger on yet.", -1))
        ])) : c("", !0),
        Se.value ? (a(), o("div", dt, [
          f(h(x), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          s("span", null, 'The source "' + O(n.value) + '" is not available. It may have been removed or you no longer have access to it.', 1)
        ])) : g.value === "unsupported" ? (a(), o("div", ft, [
          f(h(x), {
            icon: "tabler:plug-x",
            "aria-hidden": "true"
          }),
          t[7] || (t[7] = s("span", null, "This source can't start anything yet — it announces no events and can't be checked for items.", -1))
        ])) : (a(), o(ae, { key: 3 }, [
          k.value ? (a(), R(st, {
            key: 0,
            source: k.value,
            config: A.value,
            locked: m.value,
            onChange: Ee
          }, null, 8, ["source", "config", "locked"])) : c("", !0),
          g.value === "watch" ? (a(), o("div", pt, [
            f(h(x), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            }),
            t[8] || (t[8] = s("span", null, "Runs on each incoming event — no schedule to set. Choose an explicit history boundary.", -1))
          ])) : c("", !0),
          ne.value ? (a(), R(Qe, {
            key: 2,
            "model-value": I.value,
            disabled: M.value,
            "onUpdate:modelValue": Me
          }, null, 8, ["model-value", "disabled"])) : c("", !0),
          Ae.value ? (a(), o("div", {
            key: 3,
            class: W(["kx-tc-field", m.value && "kx-tc-locked"]),
            "data-test": "tc-history"
          }, [
            s("span", ht, [
              f(h(x), {
                icon: "tabler:history",
                "aria-hidden": "true"
              }),
              t[9] || (t[9] = he(" History", -1))
            ]),
            m.value ? (a(), o("p", yt, O(Ie.value), 1)) : (a(), R(h(et), {
              key: 1,
              class: "kx-tc-select",
              "data-test": "tc-history-kind",
              "model-value": u.value,
              options: ue.value,
              "option-label": "label",
              "option-value": "value",
              "onUpdate:modelValue": Pe
            }, null, 8, ["model-value", "options"])),
            s("span", mt, O(g.value === "watch" ? u.value === "all" ? "Replays the events this thread still retains, then continues live." : `How much of this thread's history to replay on the first run. "Only new" starts from now.` : `How much of the source's existing items to bring in on the first run. "Only new" starts from now.`), 1),
            u.value === "last_days" ? (a(), o("label", kt, [
              t[10] || (t[10] = s("span", { class: "kx-tc-lbl" }, "Days", -1)),
              Z(s("input", {
                "onUpdate:modelValue": t[0] || (t[0] = (i) => $.value = i),
                class: "kx-tc-input",
                "data-test": "tc-history-days",
                type: "number",
                disabled: m.value,
                onChange: w
              }, null, 40, gt), [
                [
                  ee,
                  $.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])) : c("", !0),
            u.value === "since" ? (a(), o("label", bt, [
              t[11] || (t[11] = s("span", { class: "kx-tc-lbl" }, "Since", -1)),
              Z(s("input", {
                "onUpdate:modelValue": t[1] || (t[1] = (i) => B.value = i),
                class: "kx-tc-input",
                "data-test": "tc-history-since",
                type: "date",
                disabled: m.value,
                onChange: w
              }, null, 40, xt), [
                [ee, B.value]
              ])
            ])) : c("", !0)
          ], 2)) : c("", !0),
          Oe.value ? (a(), o("details", {
            key: 4,
            class: "kx-tc-adv",
            open: q.value,
            onToggle: t[3] || (t[3] = (i) => q.value = i.target.open)
          }, [
            s("summary", null, [
              f(h(x), {
                class: "kx-tc-caret",
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              }),
              t[12] || (t[12] = s("span", null, "Advanced", -1))
            ]),
            s("div", {
              class: W(["kx-tc-adv-body", m.value && "kx-tc-locked"])
            }, [
              s("label", wt, [
                t[13] || (t[13] = s("span", { class: "kx-tc-lbl" }, "Only when this matches", -1)),
                Z(s("textarea", {
                  "onUpdate:modelValue": t[2] || (t[2] = (i) => N.value = i),
                  class: "kx-tc-input kx-tc-textarea",
                  "data-test": "tc-expr",
                  rows: "2",
                  placeholder: "item.status == 'active'",
                  spellcheck: "false",
                  disabled: m.value,
                  onChange: w
                }, null, 40, St), [
                  [ee, N.value]
                ]),
                t[14] || (t[14] = s("span", { class: "kx-tc-hint" }, "An expression over each incoming item; items that don't match are skipped.", -1))
              ])
            ], 2)
          ], 40, _t)) : c("", !0)
        ], 64)),
        Q.value && !Q.value.valid ? (a(), o("div", Ct, [
          f(h(x), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          s("span", null, O(Q.value.error), 1)
        ])) : c("", !0)
      ], 64))
    ], 2));
  }
});
export {
  Mt as default
};
//# sourceMappingURL=TriggerConfig-t-aK52Kt.js.map
