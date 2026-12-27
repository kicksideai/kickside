import { defineComponent as pe, computed as C, ref as f, watch as he, openBlock as a, createElementBlock as c, Fragment as b, createElementVNode as r, withKeys as Q, withModifiers as O, normalizeClass as P, createVNode as k, unref as _, createTextVNode as S, toDisplayString as w, withCtx as fe, renderList as ve, normalizeStyle as W, createBlock as X, createCommentVNode as Y } from "vue";
import { Icon as y } from "@iconify/vue";
import { api as Z } from "@wippy-fe/proxy";
import { u as _e, a as ye } from "./wc-runtime-Bm6CmkcG.js";
import { _ as me } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
const be = () => _e(), ke = () => ye(), ge = ["aria-expanded", "onKeydown"], xe = { class: "cp-value-id" }, Ce = { class: "cp-pop" }, we = {
  key: 0,
  class: "cp-state"
}, $e = {
  key: 1,
  class: "cp-state cp-state--stack",
  role: "alert",
  "data-test": "cp-load-err"
}, Se = { class: "cp-err-text" }, Ee = {
  key: 2,
  class: "cp-state"
}, Ne = {
  key: 3,
  class: "cp-tree"
}, Re = ["onClick"], Le = {
  key: 1,
  class: "cp-twist cp-twist-empty",
  "aria-hidden": "true"
}, Pe = { class: "cp-label" }, Ue = { class: "cp-err-text" }, Ve = ["onClick"], ze = /* @__PURE__ */ pe({
  __name: "ChannelPicker",
  setup(Ae) {
    const g = be(), E = ke(), z = C(() => g.value?.connectionsSource || "/api/v1/connections"), ee = C(() => g.value?.discoverPath || "/api/v1/connections/{id}/discover_resources"), F = C(() => (g.value?.providers || "").split(",").map((e) => e.trim()).filter(Boolean)), ne = C(() => g.value?.childArg || "parent_id"), te = C(() => g.value?.placeholder || "Select a channel…"), N = f([]), U = f(!1), R = f(!1), $ = f(""), d = f(!1), u = f(null), p = f(null), L = f(!1), D = f(null);
    function h(e) {
      return typeof e == "string" ? e : e == null ? "" : String(e);
    }
    function J(e) {
      return Array.isArray(e?.items) ? e.items : [];
    }
    async function V() {
      if (!R.value) {
        R.value = !0, $.value = "";
        try {
          const e = F.value.length ? F.value : [""], t = /* @__PURE__ */ new Set(), n = [];
          for (const l of e) {
            const s = l ? `${z.value}?provider=${encodeURIComponent(l)}&limit=100` : `${z.value}?limit=100`, { data: x } = await Z.get(s);
            if (x?.success === !1) throw new Error(String(x.error || "Could not load connections."));
            for (const m of J(x)) {
              if (m.reply_provider !== !0 || m.deleting_at) continue;
              const o = h(m.id);
              !o || t.has(o) || (t.add(o), n.push({
                key: `c:${o}`,
                kind: "connection",
                label: h(m.label) || o,
                connection_id: o,
                channel_id: "",
                resource_id: "",
                expandable: !0,
                loaded: !1,
                loading: !1,
                expanded: !1,
                error: "",
                children: []
              }));
            }
          }
          N.value = n, U.value = !0, $.value = "", E("load", void 0);
        } catch (e) {
          $.value = e instanceof Error && e.message ? e.message : "Could not load connections.", E("error", { message: "failed to list connections", error: e });
        } finally {
          R.value = !1;
        }
      }
    }
    function oe(e) {
      return ee.value.replace("{id}", encodeURIComponent(e));
    }
    function ae(e, t, n) {
      const l = /* @__PURE__ */ new Map();
      for (const o of n) {
        const v = h(o.id);
        v && l.set(v, o);
      }
      const s = /* @__PURE__ */ new Map(), x = [];
      for (const o of n) {
        const v = h(o.id);
        if (!v) continue;
        const i = h(o.parent_id);
        if (i && l.has(i) && i !== v) {
          const K = s.get(i);
          K ? K.push(o) : s.set(i, [o]);
        } else
          x.push(o);
      }
      const m = (o, v) => {
        const i = h(o.id), q = (s.get(i) || []).map((ue) => m(ue, `${v}/${i}`)), I = q.length > 0, M = o.selectable === !0 && !I, G = o.drillable === !0, H = !M;
        return {
          key: `${v}/${i}`,
          kind: M ? "channel" : "container",
          label: h(o.label) || i,
          connection_id: e,
          channel_id: M ? i : "",
          resource_id: i,
          // A drillable container (a guild) loads its children on expand; a
          // non-drillable one (a category) already has them nested here, so an empty
          // category just shows empty rather than drilling and 404-ing.
          expandable: H && (G || I),
          loaded: I || H && !G,
          loading: !1,
          expanded: !1,
          error: "",
          children: q
        };
      };
      return x.map((o) => m(o, t));
    }
    async function A(e) {
      if (!(e.loaded || e.loading)) {
        e.loading = !0, e.error = "";
        try {
          const t = {};
          e.kind !== "connection" && e.resource_id && (t[ne.value] = e.resource_id);
          const { data: n } = await Z.post(oe(e.connection_id), t);
          if (n?.success === !1) throw new Error(String(n.error || "Could not load channels."));
          e.children = ae(e.connection_id, e.key, J(n)), e.loaded = !0, e.error = "";
        } catch (t) {
          e.error = t instanceof Error && t.message ? t.message : "Could not load channels.", E("error", { message: "failed to load channels", error: t });
        } finally {
          e.loading = !1;
        }
      }
    }
    function le(e) {
      e.expandable && (e.expanded = !e.expanded, e.expanded && !e.loaded && A(e));
    }
    const ce = C(() => {
      const e = [], t = (n, l) => {
        for (const s of n)
          e.push({ node: s, depth: l }), s.expanded && s.children.length && t(s.children, l + 1);
      };
      return t(N.value, 0), e;
    });
    function ie(e) {
      return e === "connection" ? "tabler:plug-connected" : e === "container" ? "tabler:server" : "tabler:hash";
    }
    function T(e) {
      return e.kind === "channel" && !!u.value && u.value.connection_id === e.connection_id && u.value.channel_id === e.channel_id;
    }
    function re(e) {
      e.kind === "channel" ? (u.value = { connection_id: e.connection_id, channel_id: e.channel_id }, p.value = e, E("change", { connection_id: e.connection_id, channel_id: e.channel_id, channel_name: e.label }), d.value = !1) : le(e);
    }
    function se(e) {
      if (typeof e != "string" || !e.trim()) return null;
      try {
        const t = JSON.parse(e);
        if (t && t.channel_id) return { connection_id: h(t.connection_id), channel_id: h(t.channel_id) };
      } catch {
      }
      return null;
    }
    async function j(e, t) {
      e.loaded || await A(e);
      for (const n of e.children) {
        if (n.kind === "channel" && n.channel_id === t) return n;
        if (n.kind === "container") {
          const l = await j(n, t);
          if (l) return l;
        }
      }
      return null;
    }
    async function de() {
      const e = u.value;
      if (!e) {
        p.value = null;
        return;
      }
      if (!(p.value && p.value.connection_id === e.connection_id && p.value.channel_id === e.channel_id) && !L.value) {
        p.value = null, L.value = !0;
        try {
          U.value || await V();
          const t = N.value.find((n) => n.kind === "connection" && n.connection_id === e.connection_id);
          p.value = t ? await j(t, e.channel_id) : null;
        } finally {
          L.value = !1;
        }
      }
    }
    he(() => g.value?.value, (e) => {
      u.value = se(e), de();
    }, { immediate: !0 });
    function B() {
      d.value = !d.value, d.value && !U.value && V();
    }
    return (e, t) => (a(), c(b, null, [
      r("div", {
        ref_key: "ctrl",
        ref: D,
        class: P(["cp", d.value && "cp-open"]),
        role: "button",
        tabindex: "0",
        "aria-expanded": d.value,
        onClick: B,
        onKeydown: [
          Q(B, ["enter"]),
          Q(O(B, ["prevent"]), ["space"])
        ]
      }, [
        k(_(y), {
          icon: "tabler:hash",
          class: "cp-lead",
          "aria-hidden": "true"
        }),
        r("span", {
          class: P(["cp-value", !u.value && "cp-ph"])
        }, [
          u.value ? p.value ? (a(), c(b, { key: 1 }, [
            S(w(p.value.label), 1)
          ], 64)) : L.value ? (a(), c(b, { key: 2 }, [
            S("Resolving…")
          ], 64)) : (a(), c(b, { key: 3 }, [
            t[1] || (t[1] = S("Unknown channel", -1)),
            r("span", xe, w(u.value.channel_id), 1)
          ], 64)) : (a(), c(b, { key: 0 }, [
            S(w(te.value), 1)
          ], 64))
        ], 2),
        k(_(y), {
          icon: d.value ? "tabler:chevron-up" : "tabler:chevron-down",
          class: "cp-caret",
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 42, ge),
      k(me, {
        open: d.value,
        "onUpdate:open": t[0] || (t[0] = (n) => d.value = n),
        anchor: D.value,
        "min-width": 280,
        "max-height": 360
      }, {
        default: fe(() => [
          r("div", Ce, [
            R.value ? (a(), c("div", we, [
              k(_(y), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              t[2] || (t[2] = S(" Loading connections…", -1))
            ])) : $.value ? (a(), c("div", $e, [
              r("span", Se, w($.value), 1),
              r("button", {
                type: "button",
                class: "cp-retry-btn",
                "data-test": "cp-retry",
                onClick: O(V, ["stop"])
              }, [
                k(_(y), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                }),
                t[3] || (t[3] = r("span", null, "Retry", -1))
              ])
            ])) : N.value.length ? (a(), c("div", Ne, [
              (a(!0), c(b, null, ve(ce.value, (n) => (a(), c(b, {
                key: n.node.key
              }, [
                r("button", {
                  type: "button",
                  class: P(["cp-row", [`cp-${n.node.kind}`, T(n.node) && "cp-row-on"]]),
                  style: W({ "--cp-depth": `${n.depth * 16}px` }),
                  onClick: (l) => re(n.node)
                }, [
                  n.node.expandable ? (a(), X(_(y), {
                    key: 0,
                    icon: n.node.loading ? "tabler:loader-2" : n.node.expanded ? "tabler:chevron-down" : "tabler:chevron-right",
                    class: P(["cp-twist", n.node.loading && "spin"]),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])) : (a(), c("span", Le)),
                  k(_(y), {
                    icon: ie(n.node.kind),
                    class: "cp-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", Pe, w(n.node.label), 1),
                  T(n.node) ? (a(), X(_(y), {
                    key: 2,
                    icon: "tabler:check",
                    class: "cp-check",
                    "aria-hidden": "true"
                  })) : Y("", !0)
                ], 14, Re),
                n.node.expanded && n.node.error ? (a(), c("div", {
                  key: 0,
                  class: "cp-state cp-state--stack cp-branch-err",
                  role: "alert",
                  "data-test": "cp-branch-err",
                  style: W({ "--cp-depth": `${(n.depth + 1) * 16}px` })
                }, [
                  r("span", Ue, w(n.node.error), 1),
                  r("button", {
                    type: "button",
                    class: "cp-retry-btn",
                    "data-test": "cp-branch-retry",
                    onClick: O((l) => A(n.node), ["stop"])
                  }, [
                    k(_(y), {
                      icon: "tabler:refresh",
                      "aria-hidden": "true"
                    }),
                    t[4] || (t[4] = r("span", null, "Retry", -1))
                  ], 8, Ve)
                ], 4)) : Y("", !0)
              ], 64))), 128))
            ])) : (a(), c("div", Ee, "No connections."))
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
export {
  ze as default
};
//# sourceMappingURL=ChannelPicker-UoCEDF2U.js.map
