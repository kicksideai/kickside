import { defineComponent as I, ref as m, computed as $, onUnmounted as K, openBlock as a, createElementBlock as i, createVNode as x, unref as r, createElementVNode as s, toDisplayString as f, createCommentVNode as z, Fragment as w, withModifiers as A, normalizeClass as N, renderList as Q, createBlock as E, withDirectives as W, createTextVNode as Y, reactive as j } from "vue";
import { v as G } from "./cutTitle-D7TT1NGn.js";
import { Icon as p } from "@iconify/vue";
import { api as B } from "@wippy-fe/proxy";
import { b as H, s as J } from "./constants-CBuugbZG.js";
const X = { class: "kn-ob" }, Z = {
  key: 0,
  class: "kn-ob-err"
}, ee = {
  key: 1,
  class: "kn-ob-done"
}, te = { class: "kn-ob-done-ico" }, ne = { class: "kn-ob-done-text" }, se = { class: "kn-ob-done-title" }, oe = { class: "kn-ob-done-sub" }, ae = {
  key: 0,
  class: "kn-files"
}, re = { class: "kn-file-ico" }, le = { class: "kn-file-name kx-cut" }, ie = { class: "kn-file-meta" }, ue = ["onClick"], de = { class: "kn-ob-foot" }, ce = ["disabled"], fe = 4, ye = /* @__PURE__ */ I({
  __name: "Onboard",
  setup(pe) {
    const C = H(), D = {
      uploading: "Uploading",
      processing: "Processing",
      ready: "Ready",
      error: "Error"
    }, o = m([]), g = m(!1), k = m(!1), v = m(""), c = m(null);
    let h = "", d = null, b = null, y = !1, u = !1;
    const _ = $(() => o.value.filter((e) => e.status === "ready")), R = $(() => o.value.some((e) => e.status === "uploading" || e.status === "processing"));
    async function P(e) {
      if (!(u || !o.value.includes(e) || !e.upload_id || e.status !== "processing"))
        try {
          const { data: t } = await B.get(`/api/v1/uploads/${encodeURIComponent(e.upload_id)}`);
          if (u || !o.value.includes(e)) return;
          const n = String(t?.upload?.status || "");
          if (n === "completed") {
            e.status = "ready";
            return;
          }
          (n === "error" || n === "failed") && (e.status = "error", e.error = t?.upload?.error || "extraction failed");
        } catch (t) {
          if (u || !o.value.includes(e)) return;
          e.status = "error", e.error = t instanceof Error ? t.message : "failed to read upload status";
        }
    }
    function T() {
      return u ? Promise.resolve() : (y = !0, b || (b = Promise.resolve().then(async () => {
        try {
          for (; y && !u; ) {
            y = !1;
            const e = o.value.filter((l) => l.status === "processing");
            let t = 0;
            const n = async () => {
              for (; !u && t < e.length; ) await P(e[t++]);
            };
            await Promise.all(Array.from({ length: Math.min(fe, e.length) }, n));
          }
        } finally {
          b = null;
        }
      }), b));
    }
    function S(e) {
      !e || h === e || (d && d(), d = null, h = "", d = J(e, () => {
        T();
      }), d && (h = e));
    }
    async function F(e) {
      const t = j({ name: e.name, size: e.size, status: "uploading" });
      o.value.push(t);
      try {
        const n = new FormData();
        n.append("file", e);
        const { data: l } = await B.post("/api/v1/uploads", n, { headers: { "Content-Type": "multipart/form-data" } });
        if (u || !o.value.includes(t)) return;
        if (!l?.success || !l.uuid) {
          t.status = "error", t.error = l?.error || "upload failed";
          return;
        }
        t.upload_id = l.uuid, S(typeof l.component_id == "string" ? l.component_id : void 0), t.status = "processing", await T();
      } catch (n) {
        if (u || !o.value.includes(t)) return;
        t.status = "error", t.error = n instanceof Error ? n.message : "upload failed";
      }
    }
    function U(e) {
      v.value = "", c.value = null;
      for (const t of Array.from(e)) F(t);
    }
    function M(e) {
      e.preventDefault(), g.value = !1, e.dataTransfer?.files?.length && U(e.dataTransfer.files);
    }
    function q() {
      const e = document.createElement("input");
      e.type = "file", e.multiple = !0, e.onchange = () => {
        e.files?.length && U(e.files);
      }, e.click();
    }
    function L(e) {
      o.value = o.value.filter((t) => t !== e);
    }
    async function O() {
      const e = _.value.map((t) => t.upload_id).filter(Boolean);
      if (!(!e.length || k.value)) {
        k.value = !0, v.value = "";
        try {
          const { data: t } = await B.post("/api/v1/knowledge/organize", { upload_ids: e });
          if (!t?.success || !t.kb_id) {
            v.value = t?.error || "could not build the knowledge base";
            return;
          }
          c.value = { kb_id: t.kb_id, kb_name: t.kb_name, queued: t.queued, total: t.total };
        } catch (t) {
          v.value = t instanceof Error ? t.message : "could not build the knowledge base";
        } finally {
          k.value = !1;
        }
      }
    }
    function V(e) {
      return e >= 1024 * 1024 ? (e / 1024 / 1024).toFixed(1) + " MB" : e >= 1024 ? Math.round(e / 1024) + " KB" : e + " B";
    }
    return K(() => {
      u = !0, y = !1, d && d(), d = null, h = "";
    }), (e, t) => (a(), i("div", X, [
      v.value ? (a(), i("div", Z, [
        x(r(p), { icon: "tabler:alert-triangle" }),
        s("span", null, f(v.value), 1)
      ])) : z("", !0),
      c.value ? (a(), i("div", ee, [
        s("span", te, [
          x(r(p), {
            icon: "tabler:circle-check",
            "aria-hidden": "true"
          })
        ]),
        s("div", ne, [
          s("div", se, "“" + f(c.value.kb_name) + "” is building", 1),
          s("div", oe, f(c.value.queued) + " of " + f(c.value.total) + " files queued — they’ll finish embedding in the background.", 1)
        ])
      ])) : (a(), i(w, { key: 2 }, [
        s("button", {
          type: "button",
          class: N(["kn-drop", { over: g.value }]),
          onClick: q,
          onDragover: t[0] || (t[0] = A((n) => g.value = !0, ["prevent"])),
          onDragleave: t[1] || (t[1] = A((n) => g.value = !1, ["prevent"])),
          onDrop: M
        }, [
          x(r(p), {
            icon: "tabler:cloud-upload",
            class: "kn-drop-ico",
            "aria-hidden": "true"
          }),
          t[5] || (t[5] = s("span", { class: "kn-drop-title" }, "Drop files here, or click to choose", -1)),
          t[6] || (t[6] = s("span", { class: "kn-drop-sub" }, "PDFs, Word docs, spreadsheets, text. A fast model organizes them into a knowledge base.", -1))
        ], 34),
        o.value.length ? (a(), i("div", ae, [
          (a(!0), i(w, null, Q(o.value, (n, l) => (a(), i("div", {
            key: l,
            class: N(["kn-file", n.status])
          }, [
            s("span", re, [
              n.status === "ready" ? (a(), E(r(p), {
                key: 0,
                icon: "tabler:circle-check",
                "aria-hidden": "true"
              })) : n.status === "error" ? (a(), E(r(p), {
                key: 1,
                icon: "tabler:circle-x",
                "aria-hidden": "true"
              })) : (a(), E(r(p), {
                key: 2,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }))
            ]),
            W((a(), i("span", le, [
              Y(f(n.name), 1)
            ])), [
              [r(G)]
            ]),
            s("span", ie, f(n.status === "error" ? n.error || D.error : n.status === "ready" ? V(n.size) : D[n.status]), 1),
            s("button", {
              class: "kn-file-x",
              "aria-label": "Remove",
              onClick: (ve) => L(n)
            }, [
              x(r(p), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ], 8, ue)
          ], 2))), 128))
        ])) : z("", !0)
      ], 64)),
      s("div", de, [
        s("button", {
          type: "button",
          class: "kx-btn kx-btn-ghost",
          onClick: t[2] || (t[2] = (n) => r(C)("back", void 0))
        }, "‹ Back"),
        t[7] || (t[7] = s("span", { class: "kn-foot-sp" }, null, -1)),
        c.value ? (a(), i("button", {
          key: 0,
          type: "button",
          class: "kx-btn kx-btn-primary",
          onClick: t[3] || (t[3] = (n) => r(C)("done", void 0))
        }, "Continue ›")) : (a(), i(w, { key: 1 }, [
          s("button", {
            type: "button",
            class: "kx-btn kx-btn-ghost",
            onClick: t[4] || (t[4] = (n) => r(C)("done", void 0))
          }, "Skip for now"),
          s("button", {
            class: "kx-btn kx-btn-primary",
            disabled: !_.value.length || R.value || k.value,
            onClick: O
          }, f(k.value ? "Building…" : R.value ? "Processing…" : `Build knowledge base${_.value.length ? " (" + _.value.length + ")" : ""}`), 9, ce)
        ], 64))
      ])
    ]));
  }
});
export {
  ye as default
};
//# sourceMappingURL=Onboard-BLRWSeEi.js.map
