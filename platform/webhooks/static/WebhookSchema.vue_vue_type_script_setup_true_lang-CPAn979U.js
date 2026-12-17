import { ref as v, defineComponent as _, computed as g, openBlock as n, createElementBlock as c, Fragment as A, renderList as E, createElementVNode as b, toDisplayString as f, createCommentVNode as y, withDirectives as x, createTextVNode as C, unref as S } from "vue";
import { host as R, api as a } from "@wippy-fe/proxy";
function j(e, r) {
  if (e && typeof e == "object") {
    const t = e, o = t.response?.data?.error;
    if (typeof o == "string") return o;
    if (o && typeof o == "object" && typeof o.message == "string")
      return o.message;
    if (typeof t.message == "string" && t.message) return t.message;
  }
  return r;
}
const O = {
  active: "Active",
  revoked: "Revoked"
};
function z(e) {
  return e ? O[e] ?? e : "";
}
const L = {
  "Component not found or insufficient access to delete": "This webhook could not be found — it may already have been removed. Refresh the list."
};
function U(e) {
  return L[e] ?? e;
}
function u(e, r) {
  if (e && typeof e == "object") {
    const t = e;
    t.response?.status === 401 && R.handleError("auth-expired", t);
  }
  return j(e, r);
}
async function N() {
  try {
    const e = [];
    let r;
    do {
      const t = "/api/v1/webhooks" + (r ? "?cursor=" + encodeURIComponent(r) : ""), { data: o } = await a.get(t);
      if (!o?.success) throw new Error(o?.error || "failed to load webhooks");
      e.push(...o.webhooks), r = o.next_cursor;
    } while (r);
    return e;
  } catch (e) {
    throw new Error(u(e, "could not load webhooks"));
  }
}
async function K(e) {
  return (await N()).find((t) => t.webhook_id === e) || null;
}
async function $(e) {
  try {
    const { data: r } = await a.post("/api/v1/webhooks", e);
    if (!r?.success || !r.webhook) throw new Error(r?.error || "create failed");
    return r.webhook;
  } catch (r) {
    throw new Error(u(r, "could not create webhook"));
  }
}
async function G(e) {
  try {
    const { data: r } = await a.post("/api/v1/webhooks/" + encodeURIComponent(e) + "/revoke", {});
    if (!r?.success) throw new Error(r?.error || "revoke failed");
  } catch (r) {
    throw new Error(u(r, "could not revoke webhook"));
  }
}
async function Q(e) {
  try {
    const { data: r } = await a.delete("/api/v1/webhooks/" + encodeURIComponent(e));
    if (!r?.success) throw new Error(r?.error || "delete failed");
  } catch (r) {
    throw new Error(U(u(r, "could not delete webhook")));
  }
}
async function X(e, r) {
  try {
    const { data: t } = await a.patch("/api/v1/webhooks/" + encodeURIComponent(e), r);
    if (!t?.success || !t.webhook) throw new Error(t?.error || "update failed");
    return t.webhook;
  } catch (t) {
    throw new Error(u(t, "could not update webhook"));
  }
}
const k = v("");
let m = !1;
async function W() {
  if (!m) {
    m = !0;
    try {
      const t = (await import("/api/public/env/public.js")).default, o = t && typeof t.PUBLIC_API_URL == "string" ? t.PUBLIC_API_URL : "";
      o && (k.value = o.replace(/\/+$/, ""));
    } catch {
    }
  }
}
function Y(e) {
  W();
  const r = "/api/public/hooks/" + e, t = k.value || window.location.origin;
  try {
    return new URL(r, t).toString();
  } catch {
    return r;
  }
}
const i = "data-kx-cut-title";
function B(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function l(e, r) {
  const t = (r ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (t && B(e))
    e.hasAttribute(i) || e.setAttribute(i, e.getAttribute("title") ?? ""), e.setAttribute("title", t);
  else if (e.hasAttribute(i)) {
    const o = e.getAttribute(i) ?? "";
    o ? e.setAttribute("title", o) : e.removeAttribute("title"), e.removeAttribute(i);
  }
}
const q = {
  mounted(e, r) {
    const t = { observer: null, text: r.value };
    e.__kxCut = t, typeof ResizeObserver < "u" && (t.observer = new ResizeObserver(() => l(e, t.text)), t.observer.observe(e)), l(e, t.text);
  },
  updated(e, r) {
    const t = e.__kxCut;
    t && (t.text = r.value), l(e, r.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, w = {
  type: "object",
  additionalProperties: !0,
  properties: {}
};
function Z(e) {
  try {
    return JSON.stringify(e || w, null, 2);
  } catch {
    return JSON.stringify(w, null, 2);
  }
}
function ee(e) {
  const r = e.trim();
  if (!r) return { schema: w };
  try {
    const t = JSON.parse(r);
    return !t || typeof t != "object" || Array.isArray(t) ? { error: "Schema must be a JSON object." } : { schema: t };
  } catch (t) {
    return { error: t instanceof Error ? t.message : "Invalid JSON schema." };
  }
}
function I(e) {
  if (!e || typeof e != "object") return [];
  const r = e, t = r.properties;
  if (!t || typeof t != "object") return [];
  const o = Array.isArray(r.required) ? r.required.map(String) : [];
  return Object.entries(t).map(([h, s]) => {
    const p = s && typeof s == "object" ? s : {}, d = p.type;
    return {
      key: h,
      type: Array.isArray(d) ? d.join(" | ") : typeof d == "string" ? d : "any",
      required: o.includes(h),
      description: typeof p.description == "string" ? p.description : void 0
    };
  });
}
const T = {
  key: 0,
  class: "wh-schema-fields"
}, J = { class: "wh-field-key" }, P = { class: "wh-field-type" }, D = {
  key: 0,
  class: "wh-field-req"
}, H = ["title"], F = {
  key: 1,
  class: "wh-schema-any"
}, te = /* @__PURE__ */ _({
  __name: "WebhookSchema",
  props: {
    schema: {}
  },
  setup(e) {
    const r = e, t = g(() => I(r.schema || {}));
    return (o, h) => t.value.length ? (n(), c("div", T, [
      (n(!0), c(A, null, E(t.value, (s) => (n(), c("div", {
        key: s.key,
        class: "wh-field-row"
      }, [
        b("span", J, f(s.key), 1),
        b("span", P, f(s.type), 1),
        s.required ? (n(), c("span", D, "required")) : y("", !0),
        s.description ? x((n(), c("span", {
          key: 1,
          class: "wh-field-desc kx-cut",
          title: s.description
        }, [
          C(f(s.description), 1)
        ], 8, H)), [
          [S(q)]
        ]) : y("", !0)
      ]))), 128))
    ])) : (n(), c("div", F, "Accepts any JSON object — no fields are required."));
  }
});
export {
  w as D,
  te as _,
  Z as a,
  N as b,
  $ as c,
  Q as d,
  u as e,
  K as f,
  Y as i,
  ee as p,
  G as r,
  X as u,
  z as w
};
//# sourceMappingURL=WebhookSchema.vue_vue_type_script_setup_true_lang-CPAn979U.js.map
