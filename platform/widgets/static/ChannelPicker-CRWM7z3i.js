import { defineComponent as de, computed as y, ref as h, watch as ue, openBlock as a, createElementBlock as i, Fragment as k, createElementVNode as E, withKeys as G, withModifiers as pe, normalizeClass as R, createVNode as x, unref as v, withDirectives as H, createTextVNode as g, toDisplayString as L, withCtx as fe, renderList as he, normalizeStyle as ve, createBlock as Q, createCommentVNode as _e } from "vue";
import { v as W } from "./cutTitle-D7TT1NGn.js";
import { Icon as b } from "@iconify/vue";
import { api as X } from "@wippy-fe/proxy";
import { u as me, a as ye } from "./wc-runtime-Vcu3yWjv.js";
import { _ as ke } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-BLGE3vC0.js";
const ge = () => me(), be = () => ye(), xe = ["aria-expanded", "onKeydown"], we = { class: "cp-value-id" }, Ce = { class: "cp-pop" }, $e = {
  key: 0,
  class: "cp-state"
}, Se = {
  key: 1,
  class: "cp-state"
}, Ne = {
  key: 2,
  class: "cp-tree"
}, Re = ["onClick"], Le = {
  key: 1,
  class: "cp-twist cp-twist-empty",
  "aria-hidden": "true"
}, Pe = { class: "cp-label kx-cut" }, Me = /* @__PURE__ */ de({
  __name: "ChannelPicker",
  setup(Ue) {
    const m = ge(), w = be(), K = y(() => m.value?.connectionsSource || "/api/v1/connections"), Y = y(() => m.value?.discoverPath || "/api/v1/connections/{id}/discover_resources"), I = y(() => (m.value?.providers || "").split(",").map((e) => e.trim()).filter(Boolean)), Z = y(() => m.value?.childArg || "parent_id"), ee = y(() => m.value?.placeholder || "Select a channel…"), C = h([]), P = h(!1), $ = h(!1), r = h(!1), d = h(null), u = h(null), S = h(!1), M = h(null);
    function p(e) {
      return typeof e == "string" ? e : e == null ? "" : String(e);
    }
    function O(e) {
      return Array.isArray(e?.items) ? e.items : [];
    }
    async function z() {
      if (!$.value) {
        $.value = !0;
        try {
          const e = I.value.length ? I.value : [""], t = /* @__PURE__ */ new Set(), n = [];
          for (const c of e) {
            const s = c ? `${K.value}?provider=${encodeURIComponent(c)}&limit=100` : `${K.value}?limit=100`, { data: N } = await X.get(s);
            for (const _ of O(N)) {
              if (_.reply_provider !== !0 || _.deleting_at) continue;
              const o = p(_.id);
              !o || t.has(o) || (t.add(o), n.push({
                key: `c:${o}`,
                kind: "connection",
                label: p(_.label) || o,
                connection_id: o,
                channel_id: "",
                resource_id: "",
                expandable: !0,
                loaded: !1,
                loading: !1,
                expanded: !1,
                children: []
              }));
            }
          }
          C.value = n, P.value = !0, w("load", void 0);
        } catch (e) {
          w("error", { message: "failed to list connections", error: e });
        } finally {
          $.value = !1;
        }
      }
    }
    function ne(e) {
      return Y.value.replace("{id}", encodeURIComponent(e));
    }
    function te(e, t, n) {
      const c = /* @__PURE__ */ new Map();
      for (const o of n) {
        const f = p(o.id);
        f && c.set(f, o);
      }
      const s = /* @__PURE__ */ new Map(), N = [];
      for (const o of n) {
        const f = p(o.id);
        if (!f) continue;
        const l = p(o.parent_id);
        if (l && c.has(l) && l !== f) {
          const V = s.get(l);
          V ? V.push(o) : s.set(l, [o]);
        } else
          N.push(o);
      }
      const _ = (o, f) => {
        const l = p(o.id), J = (s.get(l) || []).map((re) => _(re, `${f}/${l}`)), A = J.length > 0, B = o.selectable === !0 && !A, j = o.drillable === !0, q = !B;
        return {
          key: `${f}/${l}`,
          kind: B ? "channel" : "container",
          label: p(o.label) || l,
          connection_id: e,
          channel_id: B ? l : "",
          resource_id: l,
          // A drillable container (a guild) loads its children on expand; a
          // non-drillable one (a category) already has them nested here, so an empty
          // category just shows empty rather than drilling and 404-ing.
          expandable: q && (j || A),
          loaded: A || q && !j,
          loading: !1,
          expanded: !1,
          children: J
        };
      };
      return N.map((o) => _(o, t));
    }
    async function D(e) {
      if (!(e.loaded || e.loading)) {
        e.loading = !0;
        try {
          const t = {};
          e.kind !== "connection" && e.resource_id && (t[Z.value] = e.resource_id);
          const { data: n } = await X.post(ne(e.connection_id), t);
          e.children = te(e.connection_id, e.key, O(n)), e.loaded = !0;
        } catch (t) {
          w("error", { message: "failed to load channels", error: t });
        } finally {
          e.loading = !1;
        }
      }
    }
    function oe(e) {
      e.expandable && (e.expanded = !e.expanded, e.expanded && !e.loaded && D(e));
    }
    const ae = y(() => {
      const e = [], t = (n, c) => {
        for (const s of n)
          e.push({ node: s, depth: c }), s.expanded && s.children.length && t(s.children, c + 1);
      };
      return t(C.value, 0), e;
    });
    function ie(e) {
      return e === "connection" ? "tabler:plug-connected" : e === "container" ? "tabler:server" : "tabler:hash";
    }
    function F(e) {
      return e.kind === "channel" && !!d.value && d.value.connection_id === e.connection_id && d.value.channel_id === e.channel_id;
    }
    function ce(e) {
      e.kind === "channel" ? (d.value = { connection_id: e.connection_id, channel_id: e.channel_id }, u.value = e, w("change", { connection_id: e.connection_id, channel_id: e.channel_id, channel_name: e.label }), r.value = !1) : oe(e);
    }
    function le(e) {
      if (typeof e != "string" || !e.trim()) return null;
      try {
        const t = JSON.parse(e);
        if (t && t.channel_id) return { connection_id: p(t.connection_id), channel_id: p(t.channel_id) };
      } catch {
      }
      return null;
    }
    async function T(e, t) {
      e.loaded || await D(e);
      for (const n of e.children) {
        if (n.kind === "channel" && n.channel_id === t) return n;
        if (n.kind === "container") {
          const c = await T(n, t);
          if (c) return c;
        }
      }
      return null;
    }
    async function se() {
      const e = d.value;
      if (!e) {
        u.value = null;
        return;
      }
      if (!(u.value && u.value.connection_id === e.connection_id && u.value.channel_id === e.channel_id) && !S.value) {
        u.value = null, S.value = !0;
        try {
          P.value || await z();
          const t = C.value.find((n) => n.kind === "connection" && n.connection_id === e.connection_id);
          u.value = t ? await T(t, e.channel_id) : null;
        } finally {
          S.value = !1;
        }
      }
    }
    ue(() => m.value?.value, (e) => {
      d.value = le(e), se();
    }, { immediate: !0 });
    function U() {
      r.value = !r.value, r.value && !P.value && z();
    }
    return (e, t) => (a(), i(k, null, [
      E("div", {
        ref_key: "ctrl",
        ref: M,
        class: R(["cp", r.value && "cp-open"]),
        role: "button",
        tabindex: "0",
        "aria-expanded": r.value,
        onClick: U,
        onKeydown: [
          G(U, ["enter"]),
          G(pe(U, ["prevent"]), ["space"])
        ]
      }, [
        x(v(b), {
          icon: "tabler:hash",
          class: "cp-lead",
          "aria-hidden": "true"
        }),
        H((a(), i("span", {
          class: R(["cp-value kx-cut kx-cut", !d.value && "cp-ph"])
        }, [
          d.value ? u.value ? (a(), i(k, { key: 1 }, [
            g(L(u.value.label), 1)
          ], 64)) : S.value ? (a(), i(k, { key: 2 }, [
            g("Resolving…")
          ], 64)) : (a(), i(k, { key: 3 }, [
            t[1] || (t[1] = g("Unknown channel", -1)),
            E("span", we, L(d.value.channel_id), 1)
          ], 64)) : (a(), i(k, { key: 0 }, [
            g(L(ee.value), 1)
          ], 64))
        ], 2)), [
          [v(W)]
        ]),
        x(v(b), {
          icon: r.value ? "tabler:chevron-up" : "tabler:chevron-down",
          class: "cp-caret",
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 42, xe),
      x(ke, {
        open: r.value,
        "onUpdate:open": t[0] || (t[0] = (n) => r.value = n),
        anchor: M.value,
        "min-width": 280,
        "max-height": 360
      }, {
        default: fe(() => [
          E("div", Ce, [
            $.value ? (a(), i("div", $e, [
              x(v(b), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              t[2] || (t[2] = g(" Loading connections…", -1))
            ])) : C.value.length ? (a(), i("div", Ne, [
              (a(!0), i(k, null, he(ae.value, (n) => (a(), i("button", {
                key: n.node.key,
                type: "button",
                class: R(["cp-row", [`cp-${n.node.kind}`, F(n.node) && "cp-row-on"]]),
                style: ve({ "--cp-depth": `${n.depth * 16}px` }),
                onClick: (c) => ce(n.node)
              }, [
                n.node.expandable ? (a(), Q(v(b), {
                  key: 0,
                  icon: n.node.loading ? "tabler:loader-2" : n.node.expanded ? "tabler:chevron-down" : "tabler:chevron-right",
                  class: R(["cp-twist", n.node.loading && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"])) : (a(), i("span", Le)),
                x(v(b), {
                  icon: ie(n.node.kind),
                  class: "cp-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                H((a(), i("span", Pe, [
                  g(L(n.node.label), 1)
                ])), [
                  [v(W)]
                ]),
                F(n.node) ? (a(), Q(v(b), {
                  key: 2,
                  icon: "tabler:check",
                  class: "cp-check",
                  "aria-hidden": "true"
                })) : _e("", !0)
              ], 14, Re))), 128))
            ])) : (a(), i("div", Se, "No connections."))
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
export {
  Me as default
};
//# sourceMappingURL=ChannelPicker-CRWM7z3i.js.map
