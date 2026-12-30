import { defineComponent as J, reactive as oe, watch as A, openBlock as u, createElementBlock as p, createElementVNode as m, createVNode as D, unref as k, createTextVNode as se, withDirectives as x, vModelText as O, Fragment as S, renderList as j, toDisplayString as _, vModelSelect as H, vModelCheckbox as ie, createCommentVNode as h, ref as M, useId as le, computed as w, nextTick as W, createBlock as z, withCtx as ae, normalizeClass as ce } from "vue";
import { Icon as U } from "@iconify/vue";
import { _ as ue } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
const q = 2, de = ["once", "interval", "ticker", "cron"], pe = /* @__PURE__ */ new Set(["v", "source", "config", "schedule", "backfill", "filter", "poll", "delivery"]), fe = /* @__PURE__ */ new Set(["expr"]);
function V(e) {
  return typeof e == "string" ? e.trim() : "";
}
function me(e) {
  return typeof e == "number" && Number.isInteger(e) && e > 0;
}
function g(e) {
  return { error: { code: "invalid_spec", message: e } };
}
function G(e, t) {
  const r = [];
  let s = !1, n = !1;
  for (const o of t)
    String(o.id || "") === e && (n = !0, o.surface === "events" && typeof o.event == "string" && o.event ? r.push(o.event) : o.surface === "collection" && (s = !0));
  return n ? { source: e, triggerTypes: r, hasTrigger: r.length > 0, hasPull: s } : null;
}
function gt(e, t = []) {
  const r = /* @__PURE__ */ new Map();
  for (const n of e) {
    const o = String(n.id || "");
    o && (r.has(o) || r.set(o, []), r.get(o).push(n));
  }
  const s = [];
  for (const [n, o] of r) {
    if (t.length && !o.some((a) => t.includes(String(a.class || "")))) continue;
    const c = G(n, o), l = o[0];
    let i;
    for (const a of o) {
      const C = a.config_schema;
      if (C) {
        i || (i = {});
        for (const [$, T] of Object.entries(C))
          $ in i || (i[$] = T);
      }
    }
    s.push({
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
  return s;
}
function ye(e) {
  if (e == null) return { out: null };
  if (typeof e != "object" || Array.isArray(e)) return { error: "How often must carry a schedule type and expression." };
  const t = e, r = V(t.type);
  if (!de.includes(r))
    return { error: "How often must be one of: once, interval, ticker, cron." };
  const s = V(t.expression);
  if (!s) return { error: "How often needs an expression." };
  for (const n of Object.keys(t))
    if (n !== "type" && n !== "expression") return { error: `How often has an unknown field: ${n}.` };
  return { out: { type: r, expression: s } };
}
function be(e) {
  if (e == null) return { out: null };
  if (e === "all" || e === "none") return { out: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const t = e, r = V(t.since), s = t.last_days;
    if (s != null && !me(s))
      return { error: 'History "last days" must be a positive whole number.' };
    if (!r && s == null)
      return { error: "History must be all, only new, a number of days, or a start date." };
    const n = {};
    return r && (n.since = r), s != null && (n.last_days = s), { out: n };
  }
  return { error: "History must be all, only new, a number of days, or a start date." };
}
function Q(e, t, r) {
  return e == null ? {} : typeof e != "number" || !Number.isSafeInteger(e) || e < r ? { error: `${t} must be an integer of at least ${r}.` } : { value: e };
}
function he(e) {
  if (e == null) return { out: {} };
  if (typeof e != "object" || Array.isArray(e)) return { error: "Poll settings must be an object." };
  const t = e, r = /* @__PURE__ */ new Set(["page_size", "max_pages_per_run", "max_items_per_run"]);
  for (const n of Object.keys(t)) if (!r.has(n)) return { error: `Poll settings have an unknown field: ${n}.` };
  const s = {};
  for (const [n, o, c] of [
    ["page_size", "Page size", 1],
    ["max_pages_per_run", "Pages per run", 1],
    ["max_items_per_run", "Items per run", 0]
  ]) {
    const l = Q(t[n], o, c);
    if (l.error) return { error: l.error };
    l.value !== void 0 && (s[n] = l.value);
  }
  return { out: s };
}
function ke(e) {
  if (e == null) return {};
  if (typeof e != "object" || Array.isArray(e)) return { error: "Delivery settings must be an object." };
  const t = e;
  for (const s of Object.keys(t))
    if (s !== "retry_after_ms") return { error: `Delivery settings have an unknown field: ${s}.` };
  const r = Q(t.retry_after_ms, "Delivery retry delay", 1);
  return r.error ? { error: r.error } : { out: r.value !== void 0 ? { retry_after_ms: r.value } : {} };
}
function ve(e) {
  if (e == null || typeof e != "object" || Array.isArray(e))
    return { error: "Trigger settings must be an object." };
  const t = e;
  if (t.v !== q) return { error: "Trigger settings require v = 2." };
  for (const i of Object.keys(t))
    if (!pe.has(i)) return { error: `Trigger settings have an unknown field: ${i}.` };
  const r = t.filter;
  if (r != null && (typeof r != "object" || Array.isArray(r)))
    return { error: "The event filter must be an object." };
  const s = r ?? {};
  for (const i of Object.keys(s))
    if (!fe.has(i)) return { error: `The event filter has an unknown field: ${i}.` };
  if (s.expr != null && typeof s.expr != "string")
    return { error: "The filter expression must be text." };
  const n = ye(t.schedule);
  if (n.error) return { error: n.error };
  const o = be(t.backfill);
  if (o.error) return { error: o.error };
  const c = he(t.poll);
  if (c.error) return { error: c.error };
  const l = ke(t.delivery);
  return l.error ? { error: l.error } : {
    spec: {
      v: q,
      source: V(t.source),
      config: typeof t.config == "object" && t.config && !Array.isArray(t.config) ? { ...t.config } : {},
      filter: { expr: V(s.expr) },
      schedule: n.out,
      backfill: o.out,
      poll: t.poll == null ? void 0 : c.out,
      delivery: l.out
    }
  };
}
function ge(e) {
  return e.backfill != null ? g(`History imports a source's existing items — "On a schedule" has no source.`) : e.schedule ? e.poll != null ? g("Poll settings apply only to a collection source.") : { resolution: { mode: "timer", spec: e } } : g("How often is required — pick a schedule.");
}
function xe(e) {
  if (e.schedule)
    return g("This source runs on each incoming event — a schedule does not apply.");
  if (e.poll != null) return g("Poll settings apply only to a collection source.");
  const t = e.backfill;
  return t == null ? g("History is required for this source — choose all or only new.") : t === "all" || t === "none" ? { resolution: { mode: "watch", spec: e } } : g('This is an events source — History can be "All" (from the start) or "Only new".');
}
function _e(e) {
  return e.backfill == null ? g("History is required for this source — choose all, only new, a number of days, or a start date.") : e.schedule ? { resolution: { mode: "poll", spec: e } } : g("How often is required for this source — pick a cadence.");
}
function xt(e, t) {
  const r = ve(e);
  if (r.error || !r.spec) return { error: { code: "invalid_spec", message: r.error || "Invalid trigger settings." } };
  const s = r.spec;
  if (!s.source) return ge(s);
  const n = G(s.source, t);
  return n ? n.hasTrigger ? xe(s) : n.hasPull ? _e(s) : g("This source announces no events and cannot be checked for items.") : { error: { code: "source_not_found", message: "This source is not available." } };
}
function E(e) {
  return e === null || typeof e != "object" ? JSON.stringify(e) ?? "null" : Array.isArray(e) ? `[${e.map(E).join(",")}]` : `{${Object.keys(e).sort().filter((s) => e[s] !== void 0).map((s) => `${JSON.stringify(s)}:${E(e[s])}`).join(",")}}`;
}
const X = "ticker", _t = {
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
], Se = $e.map(([e, t]) => ({ label: t, value: e })), Te = [
  { label: "minutes", value: "m" },
  { label: "hours", value: "h" },
  { label: "days", value: "d" }
], Ce = [
  { label: "Daily", value: "daily" },
  { label: "Weekdays", value: "weekdays" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
  { label: "Custom cron expression", value: "custom" }
];
function B(e) {
  const t = Math.floor(Number(e));
  return Number.isFinite(t) && t > 0 ? t : null;
}
function Pe(e) {
  const t = typeof e == "string" ? e.trim().match(/^([1-9]\d*)([mhd])$/) : null;
  return t ? { n: Number(t[1]), unit: t[2] } : null;
}
function K(e) {
  return String(e).padStart(2, "0");
}
function Z(e, t) {
  if (!/^\d+$/.test(e) || !/^\d+$/.test(t)) return null;
  const r = Number(e), s = Number(t);
  return r < 0 || r > 59 || s < 0 || s > 23 ? null : `${K(s)}:${K(r)}`;
}
function we(e) {
  const t = typeof e == "string" ? e.trim() : "", r = t.split(/\s+/);
  if (r.length !== 5) return t ? { preset: "custom", time: "", custom: t } : null;
  const [s, n, o, c, l] = r, i = Z(s, n);
  return !i || c !== "*" ? { preset: "custom", time: "", custom: t } : o === "*" && l === "*" ? { preset: "daily", time: i } : o === "*" && l === "1-5" ? { preset: "weekdays", time: i } : o === "*" && /^[0-6]$/.test(l) ? { preset: "weekly", time: i, weekday: l } : l === "*" && /^(?:[1-9]|[12]\d|3[01])$/.test(o) ? { preset: "monthly", time: i, monthday: Number(o) } : { preset: "custom", time: "", custom: t };
}
function Y(e, t = "custom") {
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
  const r = e.type, s = e.expression, n = Pe(s);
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
  const o = r === "cron" ? we(s) : { preset: "custom", time: "", custom: s };
  return {
    specificTimes: !0,
    periodicEvery: 0,
    periodicUnit: "m",
    cronPreset: o?.preset || "custom",
    cronTime: o?.time || "",
    cronWeekday: o?.weekday || "",
    cronMonthday: o?.monthday || 0,
    customCron: o?.custom || (o?.preset === "custom" ? s : "")
  };
}
function Ee(e) {
  if (!e.specificTimes) {
    const o = B(e.periodicEvery);
    return o == null ? null : {
      type: X,
      expression: `${o}${e.periodicUnit}`
    };
  }
  if (e.cronPreset === "custom") {
    const o = e.customCron.trim();
    return o ? { type: "cron", expression: o } : null;
  }
  const [t, r] = e.cronTime.split(":");
  if (!Z(r, t)) return null;
  const s = Math.min(23, Math.max(0, Number(t))), n = Math.min(59, Math.max(0, Number(r)));
  if (e.cronPreset === "weekdays") return { type: "cron", expression: `${n} ${s} * * 1-5` };
  if (e.cronPreset === "weekly")
    return e.cronWeekday ? { type: "cron", expression: `${n} ${s} * * ${e.cronWeekday}` } : null;
  if (e.cronPreset === "monthly") {
    const o = B(e.cronMonthday);
    return o == null ? null : { type: "cron", expression: `${n} ${s} ${Math.min(31, o)} * *` };
  }
  return { type: "cron", expression: `${n} ${s} * * *` };
}
function $t(e) {
  return e ? { type: e.type === "interval" ? X : "cron", expression: e.expression } : null;
}
function St(e) {
  return !e || e.type === "once" ? null : { type: e.type === "cron" ? "cron" : "interval", expression: e.expression };
}
const Ie = {
  class: "kx-tc-field",
  "data-test": "tc-schedule"
}, Me = { class: "kx-tc-lbl" }, Ae = { class: "kx-tc-row" }, Oe = ["disabled"], je = ["disabled"], Ve = ["value"], Ne = { class: "kx-tc-check" }, Ue = ["disabled"], He = {
  key: 0,
  class: "kx-tc-specific"
}, De = ["disabled"], Re = ["value"], Fe = ["disabled"], Le = ["value"], We = ["disabled"], ze = ["disabled"], qe = {
  key: 1,
  class: "kx-tc-sub"
}, Be = ["disabled"], Tt = /* @__PURE__ */ J({
  __name: "ScheduleForm",
  props: {
    modelValue: {},
    disabled: { type: Boolean },
    defaultPreset: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, s = t, n = oe(Y(r.modelValue, r.defaultPreset));
    let o = E(r.modelValue);
    A(() => r.modelValue, (l) => {
      E(l) !== o && (o = E(l), Object.assign(n, Y(l, r.defaultPreset)));
    });
    function c() {
      const l = Ee(n);
      o = E(l), s("update:modelValue", l);
    }
    return (l, i) => (u(), p("div", Ie, [
      m("span", Me, [
        D(k(U), {
          icon: "tabler:repeat",
          "aria-hidden": "true"
        }),
        i[8] || (i[8] = se(" How often", -1))
      ]),
      m("label", Ae, [
        i[9] || (i[9] = m("span", null, "Runs every", -1)),
        x(m("input", {
          "onUpdate:modelValue": i[0] || (i[0] = (a) => n.periodicEvery = a),
          class: "kx-tc-input kx-tc-num",
          "data-test": "tc-periodic-n",
          "aria-label": "Interval count",
          min: "1",
          step: "1",
          type: "number",
          disabled: e.disabled || n.specificTimes,
          onInput: c
        }, null, 40, Oe), [
          [
            O,
            n.periodicEvery,
            void 0,
            { number: !0 }
          ]
        ]),
        x(m("select", {
          "onUpdate:modelValue": i[1] || (i[1] = (a) => n.periodicUnit = a),
          class: "kx-nativeselect kx-tc-select kx-tc-unit",
          "data-test": "tc-periodic-unit",
          "aria-label": "Interval unit",
          disabled: e.disabled || n.specificTimes,
          onChange: c
        }, [
          (u(!0), p(S, null, j(k(Te), (a) => (u(), p("option", {
            key: a.value,
            value: a.value
          }, _(a.label), 9, Ve))), 128))
        ], 40, je), [
          [H, n.periodicUnit]
        ])
      ]),
      m("label", Ne, [
        x(m("input", {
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
      n.specificTimes ? (u(), p("div", He, [
        x(m("select", {
          "onUpdate:modelValue": i[3] || (i[3] = (a) => n.cronPreset = a),
          class: "kx-nativeselect kx-tc-select",
          "data-test": "tc-cron-preset",
          "aria-label": "Cadence",
          disabled: e.disabled,
          onChange: c
        }, [
          (u(!0), p(S, null, j(k(Ce), (a) => (u(), p("option", {
            key: a.value,
            value: a.value
          }, _(a.label), 9, Re))), 128))
        ], 40, De), [
          [H, n.cronPreset]
        ]),
        n.cronPreset !== "custom" ? (u(), p(S, { key: 0 }, [
          n.cronPreset === "weekly" ? x((u(), p("select", {
            key: 0,
            "onUpdate:modelValue": i[4] || (i[4] = (a) => n.cronWeekday = a),
            class: "kx-nativeselect kx-tc-select",
            "data-test": "tc-cron-weekday",
            "aria-label": "Day of week",
            disabled: e.disabled,
            onChange: c
          }, [
            (u(!0), p(S, null, j(k(Se), (a) => (u(), p("option", {
              key: a.value,
              value: a.value
            }, _(a.label), 9, Le))), 128))
          ], 40, Fe)), [
            [H, n.cronWeekday]
          ]) : h("", !0),
          n.cronPreset === "monthly" ? x((u(), p("input", {
            key: 1,
            "onUpdate:modelValue": i[5] || (i[5] = (a) => n.cronMonthday = a),
            class: "kx-tc-input",
            "data-test": "tc-cron-monthday",
            type: "number",
            disabled: e.disabled,
            onInput: c
          }, null, 40, We)), [
            [
              O,
              n.cronMonthday,
              void 0,
              { number: !0 }
            ]
          ]) : h("", !0),
          x(m("input", {
            "onUpdate:modelValue": i[6] || (i[6] = (a) => n.cronTime = a),
            class: "kx-tc-input",
            "data-test": "tc-cron-time",
            "aria-label": "Time (UTC)",
            type: "time",
            disabled: e.disabled,
            onInput: c
          }, null, 40, ze), [
            [O, n.cronTime]
          ])
        ], 64)) : (u(), p("label", qe, [
          i[11] || (i[11] = m("span", { class: "kx-tc-lbl" }, "Custom cron expression", -1)),
          x(m("input", {
            "onUpdate:modelValue": i[7] || (i[7] = (a) => n.customCron = a),
            class: "kx-tc-input kx-tc-code",
            "data-test": "tc-custom-cron",
            "aria-label": "Custom cron expression",
            spellcheck: "false",
            disabled: e.disabled,
            onInput: c
          }, null, 40, Be), [
            [O, n.customCron]
          ])
        ]))
      ])) : h("", !0)
    ]));
  }
}), Ke = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Ye = { class: "p-select-label" }, Je = {
  key: 0,
  class: "kx-ps-val"
}, Ge = { class: "kx-ps-val-label" }, Qe = {
  key: 1,
  class: "kx-ps-ph"
}, Xe = { class: "p-select-dropdown" }, Ze = { class: "p-select-overlay kx-ps-panel" }, et = {
  key: 0,
  class: "p-select-header"
}, tt = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], rt = ["id", "aria-label"], nt = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, ot = ["id", "aria-selected", "onClick", "onMousemove"], st = { class: "kx-ps-opt-body" }, it = { class: "kx-ps-opt-title" }, lt = {
  key: 0,
  class: "kx-ps-opt-sub"
}, at = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, ct = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, ut = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, dt = ["disabled"], pt = 8, Ct = /* @__PURE__ */ J({
  __name: "PickerSelect",
  props: {
    items: {},
    modelValue: {},
    placeholder: {},
    searchPlaceholder: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    remote: { type: Boolean },
    loading: { type: Boolean },
    more: { type: Boolean },
    error: {}
  },
  emits: ["update:modelValue", "search", "more"],
  setup(e, { emit: t }) {
    const r = e, s = t, n = M(null), o = M(null), c = M(!1), l = M(""), i = M(0), a = le(), C = w(() => r.remote || r.items.length > pt), $ = w(() => r.items.some((d) => d.group)), T = w(() => {
      const d = l.value.trim().toLowerCase(), y = /* @__PURE__ */ new Map();
      for (const f of r.items) {
        if (!r.remote && d && ![f.title, f.subtitle, f.id, f.group].some((ne) => ne?.toLowerCase().includes(d))) continue;
        const v = f.group || "Other", P = y.get(v);
        P ? P.push(f) : y.set(v, [f]);
      }
      let b = 0;
      return [...y.entries()].sort((f, v) => f[0].localeCompare(v[0])).map(([f, v]) => ({ group: f, items: v.map((P) => ({ item: P, index: b++ })) }));
    }), I = w(() => T.value.flatMap((d) => d.items)), N = w(() => r.items.find((d) => d.id === r.modelValue)), R = w(() => I.value[i.value] ? `${a}-${i.value}` : void 0);
    A(l, () => {
      i.value = 0;
    }), A([c, l], ([d, y]) => {
      d && r.remote && s("search", y);
    }), A(() => r.disabled, (d) => {
      d && (c.value = !1);
    }), A(c, async (d) => {
      if (!d) {
        n.value?.focus();
        return;
      }
      l.value = "", i.value = Math.max(0, I.value.findIndex(({ item: y }) => y.id === r.modelValue)), await W(), o.value?.focus();
    });
    function F(d) {
      r.disabled || r.loading || (s("update:modelValue", d.id), c.value = !1);
    }
    async function L(d) {
      if (d.key === "Escape" && c.value) {
        d.preventDefault(), d.stopPropagation(), c.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(d.key)) return;
      if (d.preventDefault(), !c.value) {
        c.value = !0;
        return;
      }
      if (d.key === "Enter") {
        const f = I.value[i.value];
        f && F(f.item);
        return;
      }
      const y = I.value.length - 1;
      i.value = d.key === "Home" ? 0 : d.key === "End" ? y : Math.max(0, Math.min(y, i.value + (d.key === "ArrowDown" ? 1 : -1))), await W(), n.value?.getRootNode()?.querySelector(`[id="${R.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (d, y) => (u(), p(S, null, [
      m("button", {
        ref_key: "anchor",
        ref: n,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": c.value,
        "aria-controls": k(a),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: y[0] || (y[0] = (b) => c.value = !c.value),
        onKeydown: L
      }, [
        m("span", Ye, [
          N.value ? (u(), p("span", Je, [
            N.value.icon ? (u(), z(k(U), {
              key: 0,
              icon: N.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : h("", !0),
            m("span", Ge, _(N.value.title), 1)
          ])) : (u(), p("span", Qe, _(e.placeholder || "Select…"), 1))
        ]),
        m("span", Xe, [
          D(k(U), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Ke),
      D(ue, {
        open: c.value,
        "onUpdate:open": y[3] || (y[3] = (b) => c.value = b),
        anchor: n.value
      }, {
        default: ae(() => [
          m("div", Ze, [
            C.value ? (u(), p("div", et, [
              x(m("input", {
                ref_key: "search",
                ref: o,
                "onUpdate:modelValue": y[1] || (y[1] = (b) => l.value = b),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": k(a),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": R.value,
                onKeydown: L
              }, null, 40, tt), [
                [O, l.value]
              ])
            ])) : h("", !0),
            m("ul", {
              id: k(a),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (u(!0), p(S, null, j(T.value, (b) => (u(), p(S, {
                key: b.group
              }, [
                $.value ? (u(), p("li", nt, _(b.group), 1)) : h("", !0),
                (u(!0), p(S, null, j(b.items, ({ item: f, index: v }) => (u(), p("li", {
                  id: `${k(a)}-${v}`,
                  key: f.id,
                  class: ce(["p-select-option kx-ps-option", { "p-select-option-selected": f.id === e.modelValue, "p-focus": v === i.value }]),
                  role: "option",
                  "aria-selected": f.id === e.modelValue,
                  onClick: (P) => F(f),
                  onMousemove: (P) => i.value = v
                }, [
                  f.icon ? (u(), z(k(U), {
                    key: 0,
                    icon: f.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : h("", !0),
                  m("span", st, [
                    m("span", it, _(f.title), 1),
                    f.subtitle ? (u(), p("span", lt, _(f.subtitle), 1)) : h("", !0)
                  ])
                ], 42, ot))), 128))
              ], 64))), 128)),
              e.loading ? (u(), p("li", at, "Loading…")) : !I.value.length && !e.error ? (u(), p("li", ct, "No matches")) : h("", !0)
            ], 8, rt),
            e.error ? (u(), p("div", ut, _(e.error), 1)) : h("", !0),
            e.more ? (u(), p("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: y[2] || (y[2] = (b) => s("more"))
            }, "Load more", 8, dt)) : h("", !0)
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
function ee(e) {
  return e?.config_schema;
}
function te(e, t = "ports") {
  const r = ee(e);
  if (!r) return null;
  const s = [];
  for (const [$, T] of Object.entries(r))
    ft(T) && s.push([$, T]);
  if (s.length === 0) return null;
  s.length > 1 && console.error(`${t}: port schema declares multiple picker fields`, s.map(([$]) => $));
  const [n, o] = s[0], c = typeof o.class == "string" ? o.class : "", l = typeof o.title == "string" ? o.title : "", i = typeof o.label == "string" ? o.label : void 0, a = typeof o.detail == "string" ? o.detail : "", C = typeof o.delete_endpoint == "string" ? o.delete_endpoint : "";
  return {
    key: n,
    tag: o.picker ?? "",
    threadClass: c,
    required: o.required !== !1,
    title: l,
    label: i,
    schema: { properties: { [n]: o } },
    detail: a,
    deleteEndpoint: C
  };
}
function mt(e, t = "ports", r = !1) {
  const s = ee(e);
  if (!s) return null;
  const n = r ? void 0 : te(e, t)?.key, o = {};
  for (const [c, l] of Object.entries(s))
    c !== n && (!r || l?.role === "editor") && (o[c] = l);
  return Object.keys(o).length ? { type: "object", properties: o } : null;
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
function Pt(e) {
  const t = yt(e);
  return !!(t && t.properties && Object.keys(t.properties).length);
}
const wt = "wc-schema-form", bt = "wc-component-picker", re = "trigger-config";
function Et(e) {
  return e ? te({ config_schema: e.fields }, re) : null;
}
function It(e, t) {
  const r = e?.key || "";
  return r ? String(t[r] || "") : "";
}
function Mt(e) {
  return e ? mt({ config_schema: e.fields }, re) : null;
}
function At(e, t) {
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
  X as C,
  wt as S,
  _t as T,
  Ct as _,
  At as a,
  Pt as b,
  yt as c,
  Tt as d,
  Et as e,
  $t as f,
  gt as g,
  E as h,
  It as i,
  Mt as o,
  te as p,
  xt as r,
  mt as s,
  St as t
};
//# sourceMappingURL=source-instance-DW6jab0e.js.map
