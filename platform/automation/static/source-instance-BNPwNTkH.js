import { defineComponent as G, reactive as se, watch as O, openBlock as u, createElementBlock as d, createElementVNode as m, createVNode as I, unref as b, createTextVNode as U, withDirectives as k, vModelText as M, Fragment as S, renderList as j, toDisplayString as _, vModelSelect as D, vModelCheckbox as ie, createCommentVNode as T, ref as E, useId as le, computed as N, nextTick as q, withCtx as ae, normalizeClass as ce } from "vue";
import { Icon as H } from "@iconify/vue";
import { _ as ue } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
const B = 2, de = ["once", "interval", "ticker", "cron"], pe = /* @__PURE__ */ new Set(["v", "source", "config", "schedule", "backfill", "filter", "poll", "delivery"]), fe = /* @__PURE__ */ new Set(["expr"]);
function V(e) {
  return typeof e == "string" ? e.trim() : "";
}
function me(e) {
  return typeof e == "number" && Number.isInteger(e) && e > 0;
}
function x(e) {
  return { error: { code: "invalid_spec", message: e } };
}
function Q(e, t) {
  const r = [];
  let o = !1, n = !1;
  for (const s of t)
    String(s.id || "") === e && (n = !0, s.surface === "events" && typeof s.event == "string" && s.event ? r.push(s.event) : s.surface === "collection" && (o = !0));
  return n ? { source: e, triggerTypes: r, hasTrigger: r.length > 0, hasPull: o } : null;
}
function gt(e, t = []) {
  const r = /* @__PURE__ */ new Map();
  for (const n of e) {
    const s = String(n.id || "");
    s && (r.has(s) || r.set(s, []), r.get(s).push(n));
  }
  const o = [];
  for (const [n, s] of r) {
    if (t.length && !s.some((a) => t.includes(String(a.class || "")))) continue;
    const c = Q(n, s), l = s[0];
    let i;
    for (const a of s) {
      const C = a.config_schema;
      if (C) {
        i || (i = {});
        for (const [h, $] of Object.entries(C))
          h in i || (i[h] = $);
      }
    }
    o.push({
      ...c,
      id: n,
      title: l.title || l.name || n,
      icon: l.icon || "",
      group: l.group || "",
      description: l.description || "",
      provider: l.provider || "",
      class: String(l.class || ""),
      component: l.component,
      outputSchema: l.output_schema,
      fields: i
    });
  }
  return o;
}
function ye(e) {
  if (e == null) return { out: null };
  if (typeof e != "object" || Array.isArray(e)) return { error: "How often must carry a schedule type and expression." };
  const t = e, r = V(t.type);
  if (!de.includes(r))
    return { error: "How often must be one of: once, interval, ticker, cron." };
  const o = V(t.expression);
  if (!o) return { error: "How often needs an expression." };
  for (const n of Object.keys(t))
    if (n !== "type" && n !== "expression") return { error: `How often has an unknown field: ${n}.` };
  return { out: { type: r, expression: o } };
}
function be(e) {
  if (e == null) return { out: null };
  if (e === "all" || e === "none") return { out: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const t = e, r = V(t.since), o = t.last_days;
    if (o != null && !me(o))
      return { error: 'History "last days" must be a positive whole number.' };
    if (!r && o == null)
      return { error: "History must be all, only new, a number of days, or a start date." };
    const n = {};
    return r && (n.since = r), o != null && (n.last_days = o), { out: n };
  }
  return { error: "History must be all, only new, a number of days, or a start date." };
}
function X(e, t, r) {
  return e == null ? {} : typeof e != "number" || !Number.isSafeInteger(e) || e < r ? { error: `${t} must be an integer of at least ${r}.` } : { value: e };
}
function he(e) {
  if (e == null) return { out: {} };
  if (typeof e != "object" || Array.isArray(e)) return { error: "Poll settings must be an object." };
  const t = e, r = /* @__PURE__ */ new Set(["page_size", "max_pages_per_run", "max_items_per_run"]);
  for (const n of Object.keys(t)) if (!r.has(n)) return { error: `Poll settings have an unknown field: ${n}.` };
  const o = {};
  for (const [n, s, c] of [
    ["page_size", "Page size", 1],
    ["max_pages_per_run", "Pages per run", 1],
    ["max_items_per_run", "Items per run", 0]
  ]) {
    const l = X(t[n], s, c);
    if (l.error) return { error: l.error };
    l.value !== void 0 && (o[n] = l.value);
  }
  return { out: o };
}
function ve(e) {
  if (e == null) return {};
  if (typeof e != "object" || Array.isArray(e)) return { error: "Delivery settings must be an object." };
  const t = e;
  for (const o of Object.keys(t))
    if (o !== "retry_after_ms") return { error: `Delivery settings have an unknown field: ${o}.` };
  const r = X(t.retry_after_ms, "Delivery retry delay", 1);
  return r.error ? { error: r.error } : { out: r.value !== void 0 ? { retry_after_ms: r.value } : {} };
}
function ke(e) {
  if (e == null || typeof e != "object" || Array.isArray(e))
    return { error: "Trigger settings must be an object." };
  const t = e;
  if (t.v !== B) return { error: "Trigger settings require v = 2." };
  for (const i of Object.keys(t))
    if (!pe.has(i)) return { error: `Trigger settings have an unknown field: ${i}.` };
  const r = t.filter;
  if (r != null && (typeof r != "object" || Array.isArray(r)))
    return { error: "The event filter must be an object." };
  const o = r ?? {};
  for (const i of Object.keys(o))
    if (!fe.has(i)) return { error: `The event filter has an unknown field: ${i}.` };
  if (o.expr != null && typeof o.expr != "string")
    return { error: "The filter expression must be text." };
  const n = ye(t.schedule);
  if (n.error) return { error: n.error };
  const s = be(t.backfill);
  if (s.error) return { error: s.error };
  const c = he(t.poll);
  if (c.error) return { error: c.error };
  const l = ve(t.delivery);
  return l.error ? { error: l.error } : {
    spec: {
      v: B,
      source: V(t.source),
      config: typeof t.config == "object" && t.config && !Array.isArray(t.config) ? { ...t.config } : {},
      filter: { expr: V(o.expr) },
      schedule: n.out,
      backfill: s.out,
      poll: t.poll == null ? void 0 : c.out,
      delivery: l.out
    }
  };
}
function ge(e) {
  return e.backfill != null ? x(`History imports a source's existing items — "On a schedule" has no source.`) : e.schedule ? e.poll != null ? x("Poll settings apply only to a collection source.") : { resolution: { mode: "timer", spec: e } } : x("How often is required — pick a schedule.");
}
function xe(e) {
  if (e.schedule)
    return x("This source runs on each incoming event — a schedule does not apply.");
  if (e.poll != null) return x("Poll settings apply only to a collection source.");
  const t = e.backfill;
  return t == null ? x("History is required for this source — choose all or only new.") : t === "all" || t === "none" ? { resolution: { mode: "watch", spec: e } } : x('This is an events source — History can be "All" (from the start) or "Only new".');
}
function _e(e) {
  return e.backfill == null ? x("History is required for this source — choose all, only new, a number of days, or a start date.") : e.schedule ? { resolution: { mode: "poll", spec: e } } : x("How often is required for this source — pick a cadence.");
}
function xt(e, t) {
  const r = ke(e);
  if (r.error || !r.spec) return { error: { code: "invalid_spec", message: r.error || "Invalid trigger settings." } };
  const o = r.spec;
  if (!o.source) return ge(o);
  const n = Q(o.source, t);
  return n ? n.hasTrigger ? xe(o) : n.hasPull ? _e(o) : x("This source announces no events and cannot be checked for items.") : { error: { code: "source_not_found", message: "This source is not available." } };
}
function P(e) {
  return e === null || typeof e != "object" ? JSON.stringify(e) ?? "null" : Array.isArray(e) ? `[${e.map(P).join(",")}]` : `{${Object.keys(e).sort().filter((o) => e[o] !== void 0).map((o) => `${JSON.stringify(o)}:${P(e[o])}`).join(",")}}`;
}
const Z = "ticker", _t = {
  type: "object",
  properties: {
    fired_at: { type: "string", format: "date-time", title: "Fired at" },
    occurred_at: { type: "string", format: "date-time", title: "Occurred at" },
    schedule: {
      type: "object",
      title: "Schedule",
      properties: {
        type: { type: "string" },
        expression: { type: "string" },
        tz: { type: "string" }
      }
    }
  }
}, $e = [
  ["0", "Sunday"],
  ["1", "Monday"],
  ["2", "Tuesday"],
  ["3", "Wednesday"],
  ["4", "Thursday"],
  ["5", "Friday"],
  ["6", "Saturday"]
], Se = $e.map(([e, t]) => ({ label: t, value: e })), Ce = [
  { label: "minutes", value: "m" },
  { label: "hours", value: "h" },
  { label: "days", value: "d" }
], Te = [
  { label: "Daily", value: "daily" },
  { label: "Weekdays", value: "weekdays" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
  { label: "Custom cron expression", value: "custom" }
];
function K(e) {
  const t = Math.floor(Number(e));
  return Number.isFinite(t) && t > 0 ? t : null;
}
function we(e) {
  const t = typeof e == "string" ? e.trim().match(/^([1-9]\d*)([mhd])$/) : null;
  return t ? { n: Number(t[1]), unit: t[2] } : null;
}
function Y(e) {
  return String(e).padStart(2, "0");
}
function ee(e, t) {
  if (!/^\d+$/.test(e) || !/^\d+$/.test(t)) return null;
  const r = Number(e), o = Number(t);
  return r < 0 || r > 59 || o < 0 || o > 23 ? null : `${Y(o)}:${Y(r)}`;
}
function Pe(e) {
  const t = typeof e == "string" ? e.trim() : "", r = t.split(/\s+/);
  if (r.length !== 5) return t ? { preset: "custom", time: "", custom: t } : null;
  const [o, n, s, c, l] = r, i = ee(o, n);
  return !i || c !== "*" ? { preset: "custom", time: "", custom: t } : s === "*" && l === "*" ? { preset: "daily", time: i } : s === "*" && l === "1-5" ? { preset: "weekdays", time: i } : s === "*" && /^[0-6]$/.test(l) ? { preset: "weekly", time: i, weekday: l } : l === "*" && /^(?:[1-9]|[12]\d|3[01])$/.test(s) ? { preset: "monthly", time: i, monthday: Number(s) } : { preset: "custom", time: "", custom: t };
}
function J(e, t = "custom") {
  if (!e || !e.expression)
    return {
      specificTimes: !0,
      periodicEvery: 0,
      periodicUnit: "m",
      cronPreset: t,
      cronTime: "",
      cronWeekday: "",
      cronMonthday: 0,
      customCron: ""
    };
  const r = e.type, o = e.expression, n = we(o);
  if ((r === "interval" || r === "ticker") && n)
    return {
      specificTimes: !1,
      periodicEvery: n.n,
      periodicUnit: n.unit,
      cronPreset: "daily",
      cronTime: "",
      cronWeekday: "",
      cronMonthday: 0,
      customCron: ""
    };
  const s = r === "cron" ? Pe(o) : { preset: "custom", time: "", custom: o };
  return {
    specificTimes: !0,
    periodicEvery: 0,
    periodicUnit: "m",
    cronPreset: s?.preset || "custom",
    cronTime: s?.time || "",
    cronWeekday: s?.weekday || "",
    cronMonthday: s?.monthday || 0,
    customCron: s?.custom || (s?.preset === "custom" ? o : "")
  };
}
function Ee(e) {
  if (!e.specificTimes) {
    const s = K(e.periodicEvery);
    return s == null ? null : {
      type: Z,
      expression: `${s}${e.periodicUnit}`
    };
  }
  if (e.cronPreset === "custom") {
    const s = e.customCron.trim();
    return s ? { type: "cron", expression: s } : null;
  }
  const [t, r] = e.cronTime.split(":");
  if (!ee(r, t)) return null;
  const o = Math.min(23, Math.max(0, Number(t))), n = Math.min(59, Math.max(0, Number(r)));
  if (e.cronPreset === "weekdays") return { type: "cron", expression: `${n} ${o} * * 1-5` };
  if (e.cronPreset === "weekly")
    return e.cronWeekday ? { type: "cron", expression: `${n} ${o} * * ${e.cronWeekday}` } : null;
  if (e.cronPreset === "monthly") {
    const s = K(e.cronMonthday);
    return s == null ? null : { type: "cron", expression: `${n} ${o} ${Math.min(31, s)} * *` };
  }
  return { type: "cron", expression: `${n} ${o} * * *` };
}
function $t(e) {
  return e ? { type: e.type === "interval" ? Z : "cron", expression: e.expression } : null;
}
function St(e) {
  return !e || e.type === "once" ? null : { type: e.type === "cron" ? "cron" : "interval", expression: e.expression };
}
const Ae = {
  class: "kx-tc-field",
  "data-test": "tc-schedule"
}, Oe = { class: "kx-tc-lbl" }, Ie = { class: "kx-tc-row" }, Me = ["disabled"], je = ["disabled"], Ve = ["value"], Ne = { class: "kx-tc-check" }, Ue = ["disabled"], He = {
  key: 0,
  class: "kx-tc-specific"
}, De = ["disabled"], Re = ["value"], Fe = ["disabled"], We = ["value"], Le = ["disabled"], ze = ["disabled"], qe = {
  key: 1,
  class: "kx-tc-sub"
}, Be = ["disabled"], Ct = /* @__PURE__ */ G({
  __name: "ScheduleForm",
  props: {
    modelValue: {},
    disabled: { type: Boolean },
    defaultPreset: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, o = t, n = se(J(r.modelValue, r.defaultPreset));
    let s = P(r.modelValue);
    O(() => r.modelValue, (l) => {
      P(l) !== s && (s = P(l), Object.assign(n, J(l, r.defaultPreset)));
    });
    function c() {
      const l = Ee(n);
      s = P(l), o("update:modelValue", l);
    }
    return (l, i) => (u(), d("div", Ae, [
      m("span", Oe, [
        I(b(H), {
          icon: "tabler:repeat",
          "aria-hidden": "true"
        }),
        i[8] || (i[8] = U(" How often", -1))
      ]),
      m("label", Ie, [
        i[9] || (i[9] = m("span", null, "Runs every", -1)),
        k(m("input", {
          "onUpdate:modelValue": i[0] || (i[0] = (a) => n.periodicEvery = a),
          class: "kx-tc-input kx-tc-num",
          "data-test": "tc-periodic-n",
          "aria-label": "Interval count",
          min: "1",
          step: "1",
          type: "number",
          disabled: e.disabled || n.specificTimes,
          onInput: c
        }, null, 40, Me), [
          [
            M,
            n.periodicEvery,
            void 0,
            { number: !0 }
          ]
        ]),
        k(m("select", {
          "onUpdate:modelValue": i[1] || (i[1] = (a) => n.periodicUnit = a),
          class: "kx-tc-select kx-tc-unit",
          "data-test": "tc-periodic-unit",
          "aria-label": "Interval unit",
          disabled: e.disabled || n.specificTimes,
          onChange: c
        }, [
          (u(!0), d(S, null, j(b(Ce), (a) => (u(), d("option", {
            key: a.value,
            value: a.value
          }, _(a.label), 9, Ve))), 128))
        ], 40, je), [
          [D, n.periodicUnit]
        ])
      ]),
      m("label", Ne, [
        k(m("input", {
          "onUpdate:modelValue": i[2] || (i[2] = (a) => n.specificTimes = a),
          "data-test": "tc-specific-toggle",
          type: "checkbox",
          disabled: e.disabled,
          onChange: c
        }, null, 40, Ue), [
          [ie, n.specificTimes]
        ]),
        i[10] || (i[10] = m("span", null, "At specific times", -1))
      ]),
      n.specificTimes ? (u(), d("div", He, [
        k(m("select", {
          "onUpdate:modelValue": i[3] || (i[3] = (a) => n.cronPreset = a),
          class: "kx-tc-select",
          "data-test": "tc-cron-preset",
          "aria-label": "Cadence",
          disabled: e.disabled,
          onChange: c
        }, [
          (u(!0), d(S, null, j(b(Te), (a) => (u(), d("option", {
            key: a.value,
            value: a.value
          }, _(a.label), 9, Re))), 128))
        ], 40, De), [
          [D, n.cronPreset]
        ]),
        n.cronPreset !== "custom" ? (u(), d(S, { key: 0 }, [
          n.cronPreset === "weekly" ? k((u(), d("select", {
            key: 0,
            "onUpdate:modelValue": i[4] || (i[4] = (a) => n.cronWeekday = a),
            class: "kx-tc-select",
            "data-test": "tc-cron-weekday",
            "aria-label": "Day of week",
            disabled: e.disabled,
            onChange: c
          }, [
            (u(!0), d(S, null, j(b(Se), (a) => (u(), d("option", {
              key: a.value,
              value: a.value
            }, _(a.label), 9, We))), 128))
          ], 40, Fe)), [
            [D, n.cronWeekday]
          ]) : T("", !0),
          n.cronPreset === "monthly" ? k((u(), d("input", {
            key: 1,
            "onUpdate:modelValue": i[5] || (i[5] = (a) => n.cronMonthday = a),
            class: "kx-tc-input",
            "data-test": "tc-cron-monthday",
            type: "number",
            disabled: e.disabled,
            onInput: c
          }, null, 40, Le)), [
            [
              M,
              n.cronMonthday,
              void 0,
              { number: !0 }
            ]
          ]) : T("", !0),
          k(m("input", {
            "onUpdate:modelValue": i[6] || (i[6] = (a) => n.cronTime = a),
            class: "kx-tc-input",
            "data-test": "tc-cron-time",
            "aria-label": "Time (UTC)",
            type: "time",
            disabled: e.disabled,
            onInput: c
          }, null, 40, ze), [
            [M, n.cronTime]
          ])
        ], 64)) : (u(), d("label", qe, [
          i[11] || (i[11] = m("span", { class: "kx-tc-lbl" }, "Custom cron expression", -1)),
          k(m("input", {
            "onUpdate:modelValue": i[7] || (i[7] = (a) => n.customCron = a),
            class: "kx-tc-input kx-tc-code",
            "data-test": "tc-custom-cron",
            "aria-label": "Custom cron expression",
            spellcheck: "false",
            disabled: e.disabled,
            onInput: c
          }, null, 40, Be), [
            [M, n.customCron]
          ])
        ]))
      ])) : T("", !0)
    ]));
  }
}), A = "data-kx-cut-title";
function Ke(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function R(e, t) {
  const r = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (r && Ke(e))
    e.hasAttribute(A) || e.setAttribute(A, e.getAttribute("title") ?? ""), e.setAttribute("title", r);
  else if (e.hasAttribute(A)) {
    const o = e.getAttribute(A) ?? "";
    o ? e.setAttribute("title", o) : e.removeAttribute("title"), e.removeAttribute(A);
  }
}
const F = {
  mounted(e, t) {
    const r = { observer: null, text: t.value };
    e.__kxCut = r, typeof ResizeObserver < "u" && (r.observer = new ResizeObserver(() => R(e, r.text)), r.observer.observe(e)), R(e, r.text);
  },
  updated(e, t) {
    const r = e.__kxCut;
    r && (r.text = t.value), R(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, Ye = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Je = { class: "p-select-label" }, Ge = {
  key: 0,
  class: "kx-ps-val"
}, Qe = { class: "kx-ps-val-label kx-cut" }, Xe = {
  key: 1,
  class: "kx-ps-ph"
}, Ze = { class: "p-select-dropdown" }, et = { class: "p-select-overlay kx-ps-panel" }, tt = { class: "p-select-header" }, rt = ["aria-label", "aria-controls", "aria-activedescendant"], nt = ["id", "aria-label"], ot = {
  class: "p-select-option-group",
  role: "presentation"
}, st = ["id", "aria-selected", "onClick", "onMousemove"], it = { class: "kx-ps-opt-body" }, lt = { class: "kx-ps-opt-title kx-cut" }, at = {
  key: 0,
  class: "kx-ps-opt-sub kx-cut"
}, ct = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, ut = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, dt = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, pt = ["disabled"], Tt = /* @__PURE__ */ G({
  __name: "PickerSelect",
  props: {
    items: {},
    modelValue: {},
    placeholder: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    remote: { type: Boolean },
    loading: { type: Boolean },
    more: { type: Boolean },
    error: {}
  },
  emits: ["update:modelValue", "search", "more"],
  setup(e, { emit: t }) {
    const r = e, o = t, n = E(null), s = E(null), c = E(!1), l = E(""), i = E(0), a = le(), C = N(() => {
      const p = l.value.trim().toLowerCase(), y = /* @__PURE__ */ new Map();
      for (const f of r.items) {
        if (!r.remote && p && ![f.title, f.subtitle, f.id, f.group].some((oe) => oe?.toLowerCase().includes(p))) continue;
        const g = f.group || "Other", w = y.get(g);
        w ? w.push(f) : y.set(g, [f]);
      }
      let v = 0;
      return [...y.entries()].sort((f, g) => f[0].localeCompare(g[0])).map(([f, g]) => ({ group: f, items: g.map((w) => ({ item: w, index: v++ })) }));
    }), h = N(() => C.value.flatMap((p) => p.items)), $ = N(() => r.items.find((p) => p.id === r.modelValue)), W = N(() => h.value[i.value] ? `${a}-${i.value}` : void 0);
    O(l, () => {
      i.value = 0;
    }), O([c, l], ([p, y]) => {
      p && r.remote && o("search", y);
    }), O(() => r.disabled, (p) => {
      p && (c.value = !1);
    }), O(c, async (p) => {
      if (!p) {
        n.value?.focus();
        return;
      }
      l.value = "", i.value = Math.max(0, h.value.findIndex(({ item: y }) => y.id === r.modelValue)), await q(), s.value?.focus();
    });
    function L(p) {
      r.disabled || r.loading || (o("update:modelValue", p.id), c.value = !1);
    }
    async function z(p) {
      if (p.key === "Escape" && c.value) {
        p.preventDefault(), p.stopPropagation(), c.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(p.key)) return;
      if (p.preventDefault(), !c.value) {
        c.value = !0;
        return;
      }
      if (p.key === "Enter") {
        const f = h.value[i.value];
        f && L(f.item);
        return;
      }
      const y = h.value.length - 1;
      i.value = p.key === "Home" ? 0 : p.key === "End" ? y : Math.max(0, Math.min(y, i.value + (p.key === "ArrowDown" ? 1 : -1))), await q(), n.value?.getRootNode()?.querySelector(`[id="${W.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (p, y) => (u(), d(S, null, [
      m("button", {
        ref_key: "anchor",
        ref: n,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": c.value,
        "aria-controls": b(a),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: y[0] || (y[0] = (v) => c.value = !c.value),
        onKeydown: z
      }, [
        m("span", Je, [
          $.value ? (u(), d("span", Ge, [
            I(b(H), {
              icon: $.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            k((u(), d("span", Qe, [
              U(_($.value.title), 1)
            ])), [
              [b(F)]
            ])
          ])) : (u(), d("span", Xe, _(e.placeholder || "Select…"), 1))
        ]),
        m("span", Ze, [
          I(b(H), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Ye),
      I(ue, {
        open: c.value,
        "onUpdate:open": y[3] || (y[3] = (v) => c.value = v),
        anchor: n.value
      }, {
        default: ae(() => [
          m("div", et, [
            m("div", tt, [
              k(m("input", {
                ref_key: "search",
                ref: s,
                "onUpdate:modelValue": y[1] || (y[1] = (v) => l.value = v),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": b(a),
                "aria-activedescendant": W.value,
                onKeydown: z
              }, null, 40, rt), [
                [M, l.value]
              ])
            ]),
            m("ul", {
              id: b(a),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (u(!0), d(S, null, j(C.value, (v) => (u(), d(S, {
                key: v.group
              }, [
                m("li", ot, _(v.group), 1),
                (u(!0), d(S, null, j(v.items, ({ item: f, index: g }) => (u(), d("li", {
                  id: `${b(a)}-${g}`,
                  key: f.id,
                  class: ce(["p-select-option kx-ps-option", { "p-select-option-selected": f.id === e.modelValue, "p-focus": g === i.value }]),
                  role: "option",
                  "aria-selected": f.id === e.modelValue,
                  onClick: (w) => L(f),
                  onMousemove: (w) => i.value = g
                }, [
                  I(b(H), {
                    icon: f.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  m("span", it, [
                    k((u(), d("span", lt, [
                      U(_(f.title), 1)
                    ])), [
                      [b(F)]
                    ]),
                    f.subtitle ? k((u(), d("span", at, [
                      U(_(f.subtitle), 1)
                    ])), [
                      [b(F)]
                    ]) : T("", !0)
                  ])
                ], 42, st))), 128))
              ], 64))), 128)),
              e.loading ? (u(), d("li", ct, "Loading…")) : !h.value.length && !e.error ? (u(), d("li", ut, "No matches")) : T("", !0)
            ], 8, nt),
            e.error ? (u(), d("div", dt, _(e.error), 1)) : T("", !0),
            e.more ? (u(), d("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: y[2] || (y[2] = (v) => o("more"))
            }, "Load more", 8, pt)) : T("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function ft(e) {
  return !!(e && e.role !== "editor" && typeof e.picker == "string" && e.picker && e.picker !== "wc-schema-form");
}
function te(e) {
  return e?.config_schema;
}
function re(e, t = "ports") {
  const r = te(e);
  if (!r) return null;
  const o = [];
  for (const [h, $] of Object.entries(r))
    ft($) && o.push([h, $]);
  if (o.length === 0) return null;
  o.length > 1 && console.error(`${t}: port schema declares multiple picker fields`, o.map(([h]) => h));
  const [n, s] = o[0], c = typeof s.class == "string" ? s.class : "", l = typeof s.title == "string" ? s.title : "", i = typeof s.label == "string" ? s.label : void 0, a = typeof s.detail == "string" ? s.detail : "", C = typeof s.delete_endpoint == "string" ? s.delete_endpoint : "";
  return {
    key: n,
    tag: s.picker ?? "",
    threadClass: c,
    required: s.required !== !1,
    title: l,
    label: i,
    schema: { properties: { [n]: s } },
    detail: a,
    deleteEndpoint: C
  };
}
function mt(e, t = "ports", r = !1) {
  const o = te(e);
  if (!o) return null;
  const n = r ? void 0 : re(e, t)?.key, s = {};
  for (const [c, l] of Object.entries(o))
    c !== n && (!r || l?.role === "editor") && (s[c] = l);
  return Object.keys(s).length ? { type: "object", properties: s } : null;
}
function yt(e) {
  if (!e) return null;
  if (typeof e == "string")
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  return e;
}
function wt(e) {
  const t = yt(e);
  return !!(t && t.properties && Object.keys(t.properties).length);
}
const Pt = "wc-schema-form", bt = "wc-component-picker", ne = "trigger-config";
function Et(e) {
  return e ? re({ config_schema: e.fields }, ne) : null;
}
function At(e, t) {
  const r = e?.key || "";
  return r ? String(t[r] || "") : "";
}
function Ot(e) {
  return e ? mt({ config_schema: e.fields }, ne) : null;
}
function It(e, t) {
  if (t?.tag !== bt) return;
  const r = t.threadClass;
  if (r)
    return {
      type: "thread",
      thread_class: r,
      title: t?.title ?? "",
      component: e?.component,
      delete_endpoint: t?.deleteEndpoint || ""
    };
}
export {
  Z as C,
  Pt as S,
  _t as T,
  Tt as _,
  It as a,
  wt as b,
  yt as c,
  Ct as d,
  Et as e,
  $t as f,
  gt as g,
  P as h,
  At as i,
  Ot as o,
  re as p,
  xt as r,
  mt as s,
  St as t
};
//# sourceMappingURL=source-instance-BNPwNTkH.js.map
