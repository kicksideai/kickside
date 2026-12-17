import { defineComponent as we, computed as p, reactive as Ce, ref as A, watch as j, onMounted as xe, onBeforeUnmount as Se, openBlock as a, createElementBlock as n, Fragment as P, createElementVNode as w, renderList as Z, createBlock as J, unref as h, createCommentVNode as m, withDirectives as C, createTextVNode as y, toDisplayString as v, withModifiers as Ie, createVNode as x, vModelText as Ke, withCtx as Ee, normalizeClass as ue, nextTick as $e } from "vue";
import { v as K } from "./cutTitle-D7TT1NGn.js";
import { Icon as _ } from "@iconify/vue";
import { api as Q } from "@wippy-fe/proxy";
import { u as Me, a as Ae } from "./wc-runtime-Vcu3yWjv.js";
import { a as Pe } from "./pickerValue-SPnnNBeX.js";
import { _ as Te } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-BLGE3vC0.js";
const Le = () => Me(), Ne = () => Ae();
function de(l, e) {
  if (l && typeof l == "object") {
    const r = l, i = r.response?.data?.error;
    if (typeof i == "string") return i;
    if (i && typeof i == "object" && typeof i.message == "string")
      return i.message;
    if (typeof r.message == "string" && r.message) return r.message;
  }
  return e;
}
function he(l) {
  return l.drillId || l.value;
}
class Oe {
  constructor(e, r = "server") {
    this.fetchPage = e, this.declared = r, this.serverSearch = r === "server";
  }
  rows = [];
  query = "";
  nextCursor = null;
  loading = !1;
  loaded = !1;
  error = null;
  serverSearch;
  // The containers drilled into, outermost first.
  trail = [];
  generation = 0;
  failedCursor = null;
  get hasMore() {
    return this.nextCursor !== null;
  }
  // The search text is applied to the loaded rows here, not by the source.
  get filtersLocally() {
    return !this.serverSearch && this.query !== "";
  }
  get visible() {
    if (!this.filtersLocally) return this.rows;
    const e = this.query.toLowerCase();
    return this.rows.filter((r) => r.label.toLowerCase().includes(e) || r.value.toLowerCase().includes(e) || r.description.toLowerCase().includes(e));
  }
  get parentId() {
    return this.trail.length ? this.trail[this.trail.length - 1].id : "";
  }
  // Point the pager at another source (or search mode) and forget everything
  // loaded from the previous one.
  configure(e, r) {
    this.fetchPage = e, this.declared = r, this.serverSearch = r === "server", this.trail = [], this.query = "", this.clear();
  }
  // Start over at the current level for a search text (empty lists
  // everything). A source that cannot search keeps its loaded rows and only
  // filters them.
  search(e) {
    return this.query = e.trim(), !this.serverSearch && this.loaded ? Promise.resolve() : this.restart();
  }
  drill(e) {
    return !e.drillable || !e.drillId ? Promise.resolve() : (this.trail = [...this.trail, { id: e.drillId, label: e.label }], this.restart());
  }
  // Go back to the level at `depth` (0 is the top).
  up(e) {
    return e < 0 || e >= this.trail.length ? Promise.resolve() : (this.trail = this.trail.slice(0, e), this.restart());
  }
  loadMore() {
    return this.loading || this.nextCursor === null ? Promise.resolve() : this.load(this.nextCursor);
  }
  // Repeat the request that failed: the next page when rows are already
  // loaded, the first page of the level otherwise.
  retry() {
    return this.failedCursor !== null && this.rows.length ? this.load(this.failedCursor) : this.restart();
  }
  restart() {
    return this.clear(), this.load(null);
  }
  clear() {
    this.generation++, this.rows = [], this.nextCursor = null, this.loaded = !1, this.loading = !1, this.error = null, this.failedCursor = null;
  }
  async load(e) {
    const r = ++this.generation;
    this.loading = !0, this.error = null;
    const i = this.serverSearch && this.query ? this.query : "", d = {};
    i && (d.q = i), e && (d.cursor = e), this.parentId && (d.parentId = this.parentId);
    try {
      const u = await this.fetchPage(d);
      if (r !== this.generation) return;
      const S = new Set(this.rows.map(he)), b = u.rows.filter(($) => !S.has(he($)));
      this.rows = [...this.rows, ...b], this.nextCursor = u.nextCursor || null, this.loaded = !0, this.failedCursor = null, this.loading = !1, typeof u.search == "boolean" && u.search !== this.serverSearch && (this.serverSearch = u.search, u.search && this.query && !i && await this.restart());
    } catch (u) {
      if (r !== this.generation) return;
      this.error = u, this.failedCursor = e, this.loading = !1;
    }
  }
}
function Re(l, e) {
  return l.includes(e) ? l.filter((r) => r !== e) : [...l, e];
}
const qe = ["items", "results", "rows", "data"];
function L(l) {
  return typeof l == "string" ? l : typeof l == "number" ? String(l) : "";
}
function ve(l, e) {
  if (!l || typeof l != "object") return [];
  const r = l;
  if (e && Array.isArray(r[e])) return r[e];
  for (const i of qe)
    if (Array.isArray(r[i])) return r[i];
  return [];
}
function W(l, e, r) {
  const i = L(l[e.idKey]), d = L(l[e.drillKey]), u = L(l[e.labelKey]) || i || d;
  return {
    value: i,
    drillId: d,
    label: u,
    description: L(l[e.descKey]),
    icon: L(l[e.iconKey]),
    meta: e.metaKey ? L(l[e.metaKey]) : "",
    selectable: r.selectable && i !== "",
    drillable: r.drillable && d !== "",
    raw: l
  };
}
function fe(l) {
  const e = l.next_cursor;
  return typeof e == "string" && e !== "" ? e : null;
}
function De(l) {
  return async (e) => {
    const r = new URLSearchParams();
    e.q && r.set("q", e.q), r.set("limit", String(l.pageSize)), e.cursor && r.set("cursor", e.cursor), e.parentId && r.set("parent_id", e.parentId);
    const i = l.source.includes("?") ? "&" : "?", { data: d } = await Q.get(`${l.source}${i}${r.toString()}`), u = d && typeof d == "object" ? d : {};
    return {
      rows: ve(u, l.responseKey).map((b) => W(b, l.keys, {
        selectable: b.selectable !== !1,
        drillable: b.drillable === !0
      })),
      nextCursor: fe(u),
      search: typeof u.search == "boolean" ? u.search : void 0
    };
  };
}
class Ue extends Error {
}
function ze(l) {
  const e = l.discoverPath.replace("{id}", encodeURIComponent(l.connectionId));
  return async (r) => {
    const i = { limit: l.pageSize };
    r.q && (i.q = r.q), r.cursor && (i.cursor = r.cursor), r.parentId && (i.parent_id = r.parentId);
    const { data: d } = await Q.post(e, i), u = d && typeof d == "object" ? d : {}, S = Array.isArray(u.resources) ? u.resources : [], b = Array.isArray(u.items) ? u.items : [];
    if (b.length !== S.length)
      throw new Ue("The connection answered a discovery page whose items do not match its resources.");
    return { rows: S.map((N, q) => W(N, l.keys, {
      selectable: b[q].selectable === !0,
      drillable: b[q].drillable === !0
    })), nextCursor: fe(u) };
  };
}
const je = { class: "ms-chip-label kx-cut" }, Be = ["title", "aria-label", "onClick"], Ve = ["placeholder", "aria-label", "aria-expanded"], Fe = ["aria-busy"], Ge = {
  key: 0,
  class: "ms-crumbs",
  "aria-label": "Location"
}, He = ["onClick"], Ye = {
  key: 1,
  class: "ms-crumb ms-crumb-here kx-cut",
  "aria-current": "location"
}, Ze = {
  key: 1,
  class: "ms-hint",
  role: "status"
}, Je = {
  key: 2,
  class: "ms-alert",
  role: "alert"
}, Qe = { class: "ms-alert-text" }, We = {
  key: 3,
  class: "ms-state"
}, Xe = {
  key: 4,
  class: "ms-state",
  role: "status"
}, et = {
  key: 5,
  class: "ms-state"
}, tt = {
  key: 6,
  class: "ms-list",
  role: "group",
  "aria-label": "Results"
}, st = ["aria-pressed", "onClick", "onMousemove"], rt = { class: "ms-row-main" }, lt = { class: "ms-row-title kx-cut" }, ot = {
  key: 0,
  class: "ms-row-tag"
}, at = {
  key: 0,
  class: "ms-row-sub kx-cut"
}, nt = ["aria-label", "onClick", "onMousemove"], it = { class: "ms-row-main" }, ct = { class: "ms-row-title kx-cut" }, ut = {
  key: 0,
  class: "ms-row-tag"
}, dt = {
  key: 0,
  class: "ms-row-sub kx-cut"
}, ht = {
  key: 2,
  type: "button",
  class: "ms-row ms-row-off",
  disabled: ""
}, vt = { class: "ms-row-main" }, ft = { class: "ms-row-title kx-cut" }, mt = { class: "ms-row-sub kx-cut" }, pt = ["title", "aria-label", "onClick"], yt = {
  key: 7,
  class: "ms-foot"
}, bt = { class: "ms-count" }, gt = ["disabled"], _t = 20, kt = 1e3, wt = 180, Mt = /* @__PURE__ */ we({
  __name: "MultiSelect",
  setup(l) {
    const e = Le(), r = Ne(), i = p(() => e.value?.source || ""), d = p(() => e.value?.connectionId || ""), u = p(() => e.value?.discoverPath || "/api/v1/connections/{id}/discover_resources"), S = p(() => e.value?.search === "local" ? "local" : "server"), b = p(() => {
      const t = Number(e.value?.pageSize);
      return Number.isInteger(t) && t >= 1 ? Math.min(t, kt) : _t;
    }), $ = p(() => ({
      idKey: e.value?.idKey || "id",
      labelKey: e.value?.labelKey || "name",
      descKey: e.value?.descKey || "description",
      iconKey: e.value?.iconKey || "icon",
      metaKey: e.value?.metaKey || "",
      drillKey: e.value?.drillKey || "id"
    })), N = p(() => e.value?.responseKey || (d.value ? "resources" : "")), q = p(() => e.value?.unselectableHint || "This item cannot be selected."), B = p(() => e.value?.multi !== !1), X = p(() => e.value?.placeholder || "Search…"), V = p(() => !!(d.value || i.value));
    function ee() {
      return d.value ? ze({ connectionId: d.value, discoverPath: u.value, pageSize: b.value, keys: $.value }) : De({ source: i.value, responseKey: N.value, pageSize: b.value, keys: $.value });
    }
    const o = Ce(new Oe(ee(), S.value)), f = A([]), T = A({}), I = A(!1), E = A(""), k = A(-1), te = A(null), D = A(null), M = p(() => o.visible), se = p(() => o.error ? de(o.error, "The list could not be loaded.") : ""), me = p(() => {
      if (o.query) return `No matches for “${o.query}”.`;
      const t = o.trail[o.trail.length - 1];
      return t ? `Nothing in ${t.label}.` : "Nothing to choose from.";
    });
    function F(t) {
      t.value && (T.value = { ...T.value, [t.value]: { label: t.label, icon: t.icon } });
    }
    function U(t) {
      return T.value[t]?.label || t;
    }
    function re(t) {
      return T.value[t]?.icon || "";
    }
    function z(t) {
      return f.value.includes(t);
    }
    function pe(t) {
      return t.drillId || t.value;
    }
    function G(t) {
      return !!t && (t.selectable || t.drillable);
    }
    async function ye(t) {
      const c = t.filter((s) => !T.value[s]);
      if (!(d.value || !i.value || !c.length))
        try {
          const { data: s } = await Q.get(`${i.value}?ids=${encodeURIComponent(c.join(","))}`);
          for (const g of ve(s, N.value)) F(W(g, $.value, { selectable: !0, drillable: !1 }));
        } catch (s) {
          r("error", { message: de(s, "The selected items could not be resolved."), error: s });
        }
    }
    j(() => e.value?.selected, (t) => {
      f.value = Pe(t), ye(f.value);
    }, { immediate: !0 }), j(() => o.rows, (t) => {
      for (const c of t) c.value && z(c.value) && !T.value[c.value] && F(c);
    }), j(() => o.error, (t) => {
      t && r("error", { message: se.value, error: t });
    });
    const be = p(() => JSON.stringify([i.value, d.value, u.value, S.value, b.value, $.value, N.value]));
    j(be, () => {
      o.configure(ee(), S.value), E.value = "", k.value = -1, I.value && V.value && o.search("");
    });
    let O = null;
    function ge() {
      ie(), k.value = -1, O && clearTimeout(O), o.serverSearch ? O = setTimeout(() => {
        o.search(E.value);
      }, wt) : o.search(E.value);
    }
    function le(t) {
      t.selectable && (F(t), B.value ? (f.value = Re(f.value, t.value), $e(() => D.value?.focus())) : (f.value = [t.value], E.value = "", I.value = !1), ne());
    }
    function H(t) {
      k.value = -1, o.drill(t);
    }
    function oe(t) {
      k.value = -1, o.up(t);
    }
    function ae(t) {
      f.value = f.value.filter((c) => c !== t), ne(), D.value?.focus();
    }
    function ne() {
      r("change", { selected: [...f.value], labels: f.value.map(U) });
    }
    function ie() {
      I.value || (I.value = !0), V.value && !o.loaded && !o.loading && !o.error && o.search(E.value);
    }
    function Y() {
      ie(), D.value?.focus();
    }
    function ce(t) {
      const c = M.value;
      let s = k.value;
      for (let g = 0; g < c.length; g++)
        if (s = t === 1 ? Math.min(s + 1, c.length - 1) : Math.max(s - 1, 0), G(c[s])) {
          k.value = s;
          return;
        }
    }
    function _e(t) {
      t.selectable ? le(t) : t.drillable && H(t);
    }
    function ke(t) {
      if (t.key === "Escape") {
        I.value = !1;
        return;
      }
      if (t.key === "Backspace" && !E.value && f.value.length) {
        ae(f.value[f.value.length - 1]);
        return;
      }
      if (!I.value && (t.key === "ArrowDown" || t.key === "Enter")) {
        Y();
        return;
      }
      if (t.key === "ArrowDown")
        t.preventDefault(), ce(1);
      else if (t.key === "ArrowUp")
        t.preventDefault(), ce(-1);
      else if (t.key === "Enter") {
        t.preventDefault();
        const c = M.value[k.value] ?? M.value.find(G);
        G(c) && _e(c);
      }
    }
    return xe(() => r("load", void 0)), Se(() => {
      O && clearTimeout(O);
    }), (t, c) => (a(), n(P, null, [
      w("div", {
        ref_key: "ctrl",
        ref: te,
        class: "ms",
        onClick: Y
      }, [
        (a(!0), n(P, null, Z(f.value, (s) => (a(), n("span", {
          key: s,
          class: "ms-chip"
        }, [
          re(s) ? (a(), J(h(_), {
            key: 0,
            icon: re(s),
            class: "ms-chip-ico",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : m("", !0),
          C((a(), n("span", je, [
            y(v(U(s)), 1)
          ])), [
            [h(K)]
          ]),
          w("button", {
            type: "button",
            class: "ms-chip-x",
            title: `Remove ${U(s)}`,
            "aria-label": `Remove ${U(s)}`,
            onClick: Ie((g) => ae(s), ["stop"])
          }, [
            x(h(_), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ], 8, Be)
        ]))), 128)),
        C(w("input", {
          ref_key: "inputEl",
          ref: D,
          "onUpdate:modelValue": c[0] || (c[0] = (s) => E.value = s),
          class: "ms-input",
          type: "text",
          placeholder: f.value.length && B.value ? "" : X.value,
          "aria-label": X.value,
          "aria-expanded": I.value,
          spellcheck: "false",
          autocomplete: "off",
          onFocus: Y,
          onInput: ge,
          onKeydown: ke
        }, null, 40, Ve), [
          [Ke, E.value]
        ])
      ], 512),
      x(Te, {
        open: I.value,
        "onUpdate:open": c[4] || (c[4] = (s) => I.value = s),
        anchor: te.value,
        "min-width": 260,
        "max-height": 340
      }, {
        default: Ee(() => [
          w("div", {
            class: "ms-pop",
            "aria-busy": o.loading
          }, [
            o.trail.length ? (a(), n("nav", Ge, [
              C((a(), n("button", {
                type: "button",
                class: "ms-crumb kx-cut",
                onClick: c[1] || (c[1] = (s) => oe(0))
              }, [...c[5] || (c[5] = [
                y("All", -1)
              ])])), [
                [h(K)]
              ]),
              (a(!0), n(P, null, Z(o.trail, (s, g) => (a(), n(P, {
                key: s.id
              }, [
                x(h(_), {
                  icon: "tabler:chevron-right",
                  class: "ms-crumb-sep",
                  "aria-hidden": "true"
                }),
                g < o.trail.length - 1 ? (a(), n("button", {
                  key: 0,
                  type: "button",
                  class: "ms-crumb",
                  onClick: (R) => oe(g + 1)
                }, v(s.label), 9, He)) : C((a(), n("span", Ye, [
                  y(v(s.label), 1)
                ])), [
                  [h(K)]
                ])
              ], 64))), 128))
            ])) : m("", !0),
            o.filtersLocally ? (a(), n("p", Ze, [
              y(" This source cannot search, so only the " + v(o.rows.length) + " loaded items are filtered.", 1),
              o.hasMore ? (a(), n(P, { key: 0 }, [
                y(" Load more to search further.")
              ], 64)) : m("", !0)
            ])) : m("", !0),
            o.error ? (a(), n("div", Je, [
              x(h(_), {
                icon: "tabler:alert-circle",
                class: "ms-alert-ico",
                "aria-hidden": "true"
              }),
              w("span", Qe, v(se.value), 1),
              w("button", {
                type: "button",
                class: "ms-link",
                onClick: c[2] || (c[2] = (s) => o.retry())
              }, "Try again")
            ])) : m("", !0),
            V.value ? o.loading && !o.rows.length ? (a(), n("div", Xe, [
              x(h(_), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              y(" " + v(o.query && o.serverSearch ? "Searching…" : "Loading…"), 1)
            ])) : o.loaded && !M.value.length && !o.error ? (a(), n("div", et, v(me.value), 1)) : m("", !0) : (a(), n("div", We, "This picker has no source to list from.")),
            M.value.length ? (a(), n("div", tt, [
              (a(!0), n(P, null, Z(M.value, (s, g) => (a(), n("div", {
                key: pe(s),
                class: "ms-item"
              }, [
                s.selectable ? (a(), n("button", {
                  key: 0,
                  type: "button",
                  class: ue(["ms-row", [z(s.value) && "ms-row-on", g === k.value && "ms-row-active"]]),
                  "aria-pressed": z(s.value),
                  onClick: (R) => le(s),
                  onMousemove: (R) => k.value = g
                }, [
                  x(h(_), {
                    icon: s.icon || "tabler:point",
                    class: "ms-row-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  w("span", rt, [
                    C((a(), n("span", lt, [
                      y(v(s.label) + " ", 1),
                      s.meta ? (a(), n("span", ot, v(s.meta), 1)) : m("", !0)
                    ])), [
                      [h(K)]
                    ]),
                    s.description ? C((a(), n("span", at, [
                      y(v(s.description), 1)
                    ])), [
                      [h(K)]
                    ]) : m("", !0)
                  ]),
                  z(s.value) ? (a(), J(h(_), {
                    key: 0,
                    icon: "tabler:check",
                    class: "ms-row-check",
                    "aria-hidden": "true"
                  })) : m("", !0)
                ], 42, st)) : s.drillable ? (a(), n("button", {
                  key: 1,
                  type: "button",
                  class: ue(["ms-row", g === k.value && "ms-row-active"]),
                  "aria-label": `Open ${s.label}`,
                  onClick: (R) => H(s),
                  onMousemove: (R) => k.value = g
                }, [
                  x(h(_), {
                    icon: s.icon || "tabler:folder",
                    class: "ms-row-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  w("span", it, [
                    C((a(), n("span", ct, [
                      y(v(s.label) + " ", 1),
                      s.meta ? (a(), n("span", ut, v(s.meta), 1)) : m("", !0)
                    ])), [
                      [h(K)]
                    ]),
                    s.description ? C((a(), n("span", dt, [
                      y(v(s.description), 1)
                    ])), [
                      [h(K)]
                    ]) : m("", !0)
                  ]),
                  x(h(_), {
                    icon: "tabler:chevron-right",
                    class: "ms-row-go",
                    "aria-hidden": "true"
                  })
                ], 42, nt)) : (a(), n("button", ht, [
                  x(h(_), {
                    icon: s.icon || "tabler:point",
                    class: "ms-row-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  w("span", vt, [
                    C((a(), n("span", ft, [
                      y(v(s.label), 1)
                    ])), [
                      [h(K)]
                    ]),
                    C((a(), n("span", mt, [
                      y(v(q.value), 1)
                    ])), [
                      [h(K)]
                    ])
                  ])
                ])),
                s.selectable && s.drillable ? (a(), n("button", {
                  key: 3,
                  type: "button",
                  class: "ms-row-drill",
                  title: `Open ${s.label}`,
                  "aria-label": `Open ${s.label}`,
                  onClick: (R) => H(s)
                }, [
                  x(h(_), {
                    icon: "tabler:chevron-right",
                    "aria-hidden": "true"
                  })
                ], 8, pt)) : m("", !0)
              ]))), 128))
            ])) : m("", !0),
            o.hasMore ? (a(), n("div", yt, [
              w("span", bt, [
                y(v(M.value.length) + " shown", 1),
                B.value ? (a(), n(P, { key: 0 }, [
                  y(" · " + v(f.value.length) + " selected", 1)
                ], 64)) : m("", !0)
              ]),
              w("button", {
                type: "button",
                class: "ms-more",
                disabled: o.loading,
                onClick: c[3] || (c[3] = (s) => o.loadMore())
              }, [
                o.loading ? (a(), J(h(_), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : m("", !0),
                y(" " + v(o.loading ? "Loading…" : "Load more"), 1)
              ], 8, gt)
            ])) : m("", !0)
          ], 8, Fe)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
export {
  Mt as default
};
//# sourceMappingURL=MultiSelect-CN5qEazW.js.map
