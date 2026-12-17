import { u as y, a as k, W as z, P as C } from "./wc-runtime-BGqR6wyP.js";
import { computed as f, watch as g, defineComponent as S, ref as w, openBlock as u, createElementBlock as j, withModifiers as N, createElementVNode as l, createTextVNode as b, createVNode as E, unref as x, createBlock as I, withCtx as M, toDisplayString as V, createCommentVNode as _ } from "vue";
import q from "primevue/inputtext";
import P from "primevue/message";
import { api as W, define as B } from "@wippy-fe/proxy";
import { e as U } from "./errMsg-CxKGcp1F.js";
function F(i) {
  return f(() => {
    const r = i.value;
    return r ? (typeof r.parentId == "string" ? r.parentId : "").trim() : "";
  });
}
function T(i, r, s) {
  g(
    () => i.value?.submitNonce,
    (o, a) => {
      o == null || o === "" || o === a || s?.value || r();
    }
  );
}
const A = {
  class: "wf-setup-field",
  for: "workflow-setup-name"
}, J = /* @__PURE__ */ S({
  __name: "WorkflowSetup",
  setup(i) {
    const r = y(), s = k(), o = w(""), a = w(!1), n = w(""), m = F(r), v = f(() => o.value.trim() !== ""), p = f(() => n.value === "Name is required.");
    g(a, (e) => s("submit-state", { saving: e })), T(r, c, a);
    async function c() {
      if (!a.value) {
        if (!v.value) {
          n.value = "Name is required.";
          return;
        }
        a.value = !0, n.value = "";
        try {
          const { data: e } = await W.post(
            "/api/v1/workflows",
            { title: o.value.trim(), parent_id: m.value || void 0, source_context: r.value.sourceContext ? JSON.parse(r.value.sourceContext) : void 0 }
          );
          if (!e?.success || !e.flow_id) {
            const t = typeof e?.error == "string" ? e.error : e?.error?.message;
            throw new Error(t || "Workflow creation failed");
          }
          s("created", { id: e.flow_id });
        } catch (e) {
          n.value = U(e, "Workflow creation failed");
        } finally {
          a.value = !1;
        }
      }
    }
    return (e, t) => (u(), j("form", {
      class: "wf-setup",
      onSubmit: N(c, ["prevent"])
    }, [
      l("label", A, [
        t[2] || (t[2] = l("span", { class: "wf-setup-label" }, [
          b("Name "),
          l("span", {
            class: "wf-setup-req",
            "aria-hidden": "true"
          }, "*")
        ], -1)),
        E(x(q), {
          id: "workflow-setup-name",
          modelValue: o.value,
          "onUpdate:modelValue": t[0] || (t[0] = (d) => o.value = d),
          class: "wf-setup-input",
          type: "text",
          placeholder: "Qualify inbound lead",
          required: "",
          "aria-required": "true",
          invalid: p.value,
          "aria-describedby": n.value ? "workflow-setup-hint workflow-setup-error" : "workflow-setup-hint",
          onInput: t[1] || (t[1] = (d) => p.value && (n.value = ""))
        }, null, 8, ["modelValue", "invalid", "aria-describedby"])
      ]),
      t[3] || (t[3] = l("p", {
        id: "workflow-setup-hint",
        class: "wf-setup-hint"
      }, "Create the Workflow first, then define and publish its Blocks in the editor.", -1)),
      n.value ? (u(), I(x(P), {
        key: 0,
        id: "workflow-setup-error",
        class: "wf-setup-error",
        severity: "error",
        closable: !1
      }, {
        default: M(() => [
          b(V(n.value), 1)
        ]),
        _: 1
      })) : _("", !0)
    ], 32));
  }
}), K = '.spin{animation:kx-spin 1s linear infinite}@keyframes kx-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spin{animation:none}}:host{--wf-surface: color-mix(in srgb, var(--p-content-background) 95%, var(--p-text-color));--wf-panel: color-mix(in srgb, var(--p-content-background) 97%, var(--p-text-color));--wf-elevated: color-mix(in srgb, var(--p-content-background) 88%, var(--p-text-color));--wf-line-soft: color-mix(in srgb, var(--p-content-border-color) 55%, transparent);--wf-line-strong: color-mix(in srgb, var(--p-text-color) 34%, transparent);--wf-muted: color-mix(in srgb, var(--p-text-muted-color) 55%, var(--p-text-color));--wf-faint: color-mix(in srgb, var(--p-text-muted-color) 40%, var(--p-text-color));--wf-accent-fg: color-mix(in srgb, var(--p-primary-color) 35%, var(--p-text-color));--wf-danger: color-mix(in srgb, var(--p-danger-500) 50%, var(--p-text-color));--wf-amber: color-mix(in srgb, #f5a623 60%, var(--p-text-color));--wf-violet: color-mix(in srgb, #8b5cf6 60%, var(--p-text-color));--wf-blue: color-mix(in srgb, #3b82f6 60%, var(--p-text-color));--wf-teal: color-mix(in srgb, #14b8a6 60%, var(--p-text-color));--wf-rose: color-mix(in srgb, #f43f5e 60%, var(--p-text-color));--wf-paper: color-mix(in srgb, #b6924a 60%, var(--p-text-color));--wf-contract-in: color-mix(in srgb, #5b8aa6 60%, var(--p-text-color));--wf-contract-out: color-mix(in srgb, #6d78b5 60%, var(--p-text-color));--wf-contract-err: color-mix(in srgb, #a3788f 60%, var(--p-text-color));--wf-dot: color-mix(in srgb, var(--p-text-muted-color) 26%, transparent);--wf-minimap-node: color-mix(in srgb, var(--p-text-muted-color) 40%, transparent);--wf-radius: 14px;--wf-radius-sm: 8px;--wf-mono: ui-monospace, "SF Mono", "JetBrains Mono", monospace;--wf-fs-label: 10.5px;--wf-fs-meta: 11.5px;--wf-fs-body: 13px;--wf-fs-title: 15px;--wf-ease: cubic-bezier(.22, .61, .36, 1);--wf-elev-1: 0 2px 8px color-mix(in srgb, var(--p-text-color) 14%, transparent);--wf-elev-2: 0 6px 18px color-mix(in srgb, var(--p-text-color) 18%, transparent);--wf-elev-3: 0 12px 32px color-mix(in srgb, var(--p-text-color) 22%, transparent);--wf-layer-panel-affordance: 1;--wf-layer-list-header: 1;--wf-layer-selection: 2;--wf-layer-node-label: 3;--wf-layer-edge-annotation: 4;--wf-layer-canvas-status: 5;--wf-layer-palette: 21;--wf-layer-toolbar: 30;--wf-layer-coordinate-hint: 40;--wf-layer-coordinate-trace: 41;--wf-layer-coordinate-editor: 42;--wf-layer-immersive-shell: 50;display:block;position:relative;width:100%;height:100%;color:var(--p-text-color);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}*{box-sizing:border-box}.wf-builder-mount,.wf{height:100%;min-width:0;min-height:0}.wf{position:relative;display:flex;flex-direction:column;background:var(--p-content-background);overflow:hidden}.wfn{--wfn-hue: var(--wf-blue);position:relative;display:flex;align-items:center;gap:12px;width:216px;min-height:62px;padding:11px 14px;box-sizing:border-box;border:1.5px solid color-mix(in srgb,var(--wfn-hue) 52%,var(--p-content-border-color));border-radius:var(--wf-radius);background:color-mix(in srgb,var(--wfn-hue) 4%,var(--wf-panel));box-shadow:var(--wf-elev-1);user-select:none;cursor:grab;transition:box-shadow .16s var(--wf-ease),border-color .16s var(--wf-ease),background-color .16s var(--wf-ease)}.wfn:active{cursor:grabbing}.wfn:hover{border-color:color-mix(in srgb,var(--wfn-hue) 76%,var(--p-content-border-color));background:color-mix(in srgb,var(--wfn-hue) 7%,var(--wf-panel));box-shadow:var(--wf-elev-2)}.wfn--selected{border-color:var(--wfn-hue);box-shadow:0 0 0 3px color-mix(in srgb,var(--wfn-hue) 18%,transparent),var(--wf-elev-2)}.wfn-well{position:relative;display:flex;align-items:center;justify-content:center;width:38px;height:38px;flex:none;border-radius:11px;color:var(--wfn-hue);background:color-mix(in srgb,var(--wfn-hue) 15%,var(--wf-surface));border:1px solid color-mix(in srgb,var(--wfn-hue) 18%,transparent)}.wfn-well svg{width:18px;height:18px}.wfn-body{min-width:0;flex:1}.wfn-kind{font-size:9.5px;font-weight:750;letter-spacing:.11em;line-height:1.2;text-transform:uppercase;color:color-mix(in srgb,var(--wfn-hue) 82%,var(--p-text-color))}.wfn-title{font-size:14px;font-weight:700;line-height:1.2;margin-top:2px}.wfn-sub{font-size:11px;line-height:1.25;color:var(--wf-muted);margin-top:2px}.wfn-status{position:absolute;bottom:-4px;right:-4px;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid var(--wf-panel)}.wfn-status--ok{color:var(--p-button-primary-color);background:var(--p-success-500)}.wfn-status--fail{color:var(--p-button-primary-color);background:var(--wf-danger)}.wfn-status svg{width:9px;height:9px}.wfn-ring{position:absolute;inset:-3px;border-radius:calc(var(--wf-radius) + 2px);pointer-events:none;opacity:0}.wfn.is-running .wfn-ring,.wfn.is-awaiting .wfn-ring{opacity:1;border:2px solid var(--wfn-hue);box-shadow:0 0 color-mix(in srgb,var(--wfn-hue) 55%,transparent);animation:wf-breathe 1.5s var(--wf-ease) infinite}.wfn.is-running,.wfn.is-awaiting{border-color:var(--wfn-hue)}.wfn-await{position:absolute;right:12px;top:-10px;display:inline-flex;align-items:center;gap:5px;max-width:calc(100% - 24px);white-space:nowrap;z-index:var(--wf-layer-node-label);padding:2px 7px;border:1px solid color-mix(in srgb,var(--wfn-hue) 62%,var(--p-content-border-color));border-radius:6px;background:var(--wf-panel);color:color-mix(in srgb,var(--wfn-hue) 82%,var(--p-text-color));font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;box-shadow:var(--wf-elev-1)}.wfn-await>span:last-child{overflow:hidden;text-overflow:ellipsis}.wfn-await-pulse{width:6px;height:6px;border-radius:50%;background:var(--wfn-hue);flex:none;box-shadow:0 0 color-mix(in srgb,var(--wfn-hue) 70%,transparent);animation:wf-await-pulse 1.3s var(--wf-ease) infinite}@keyframes wf-await-pulse{0%{box-shadow:0 0 color-mix(in srgb,var(--wfn-hue) 65%,transparent)}70%{box-shadow:0 0 0 5px color-mix(in srgb,var(--wfn-hue) 0%,transparent)}to{box-shadow:0 0 color-mix(in srgb,var(--wfn-hue) 0%,transparent)}}.wfn.is-completed{border-color:color-mix(in srgb,var(--p-success-500) 58%,var(--p-content-border-color));background:color-mix(in srgb,var(--p-success-500) 5%,var(--wf-panel))}.wfn.is-failed .wfn-ring{opacity:1;border:2px solid var(--wf-danger)}.wfn.is-failed,.wfn--issue{border-color:var(--wf-danger)}.wfn--issue .wfn-ring{opacity:1;border:2px solid color-mix(in srgb,var(--wf-danger) 70%,transparent)}.wfn-issue{position:absolute;top:-8px;left:-8px;z-index:var(--wf-layer-selection);width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--p-button-primary-color);background:var(--wf-danger);box-shadow:0 1px 4px color-mix(in srgb,var(--p-text-color) 25%,transparent)}.wfn-issue svg{width:12px;height:12px}@keyframes wf-breathe{0%{box-shadow:0 0 color-mix(in srgb,var(--wfn-hue) 55%,transparent)}70%{box-shadow:0 0 0 9px color-mix(in srgb,var(--wfn-hue) 0%,transparent)}to{box-shadow:0 0 color-mix(in srgb,var(--wfn-hue) 0%,transparent)}}.wfn-port{width:9px;height:9px;border:2px solid var(--wf-panel);background:var(--wfn-hue);opacity:.72;border-radius:50%;transition:opacity .13s var(--wf-ease),box-shadow .13s var(--wf-ease)}.wfn:hover .wfn-port,.wfn--selected .wfn-port{opacity:.95}.wfn:hover .wfn-port:hover{opacity:1;box-shadow:0 0 0 2px var(--wfn-hue),0 0 0 5px color-mix(in srgb,var(--wfn-hue) 20%,transparent)}.wfn--boundary{border-style:solid;border-color:color-mix(in srgb,var(--wfn-hue) 42%,var(--p-content-border-color));background:color-mix(in srgb,var(--wfn-hue) 7%,var(--wf-panel));box-shadow:var(--wf-elev-1),inset 0 0 0 1px color-mix(in srgb,var(--wfn-hue) 16%,transparent)}.wfn--boundary .wfn-well{border-radius:11px}.wfn--boundary-start .wfn-well{border-radius:50%}.wfn--pinned{cursor:pointer}.wfn-lock{position:absolute;top:11px;right:13px;width:17px;height:17px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:var(--wfn-hue);background:color-mix(in srgb,var(--wfn-hue) 16%,var(--wf-surface));border:1px solid color-mix(in srgb,var(--wfn-hue) 34%,transparent)}.wfn-lock svg{width:10px;height:10px}.wfn--boundary-locked{border-color:color-mix(in srgb,var(--wf-muted) 38%,var(--p-content-border-color));background:linear-gradient(180deg,color-mix(in srgb,var(--wf-muted) 9%,var(--wf-panel)),var(--wf-panel));box-shadow:0 1px 6px color-mix(in srgb,var(--p-text-color) 8%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--wf-muted) 16%,transparent)}.wfn--boundary-locked .wfn-well{color:var(--wf-muted);background:color-mix(in srgb,var(--wf-muted) 14%,var(--wf-surface));border-color:color-mix(in srgb,var(--wf-muted) 28%,transparent)}.wfn--boundary-locked .wfn-kind{color:var(--wf-muted)}.wfn--boundary-locked .wfn-lock{color:var(--wf-muted);background:color-mix(in srgb,var(--wf-muted) 16%,var(--wf-surface));border-color:color-mix(in srgb,var(--wf-muted) 30%,transparent)}.wfn-port--failed{background:var(--wf-danger)}.wfn-port--result{background:var(--p-success-500)}.wfn-failport{position:absolute;right:-5px;bottom:-7px;display:flex;flex-direction:row-reverse;align-items:center;gap:4px;pointer-events:none}.wfn-port--failaff{opacity:0;pointer-events:none;transition:opacity .12s ease}.wfn:hover .wfn-port--failaff,.wfn--selected .wfn-port--failaff,.wfn--failwired .wfn-port--failaff{opacity:1;pointer-events:auto}.wfn-faillabel{font-size:9px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,var(--wf-danger) 82%,var(--p-text-color))}.wf-setup{display:flex;flex-direction:column;gap:14px;min-width:0}.wf-setup-field{display:flex;flex-direction:column;gap:7px;min-width:0}.wf-setup-label{font-size:12px;font-weight:700;color:var(--p-text-color)}.wf-setup-req,.wf-setup-error{color:var(--wf-danger)}.wf-setup-input{width:100%}.wf-setup-seg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px}.wf-setup-hint{margin:0;color:var(--wf-muted);font-size:12px;line-height:1.45}.wf-setup-trigger{border:1px solid var(--p-content-border-color);border-radius:var(--wf-radius);background:color-mix(in srgb,var(--wf-panel) 92%,var(--wf-muted));padding:10px}.wf-setup-trigger-head{display:flex;align-items:center;gap:7px;color:var(--p-text-color);font-size:12px;font-weight:800;margin-bottom:9px}.wf-setup-trigger-ico{width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--wf-accent-fg)}.wf-setup-check{display:inline-flex;align-items:center;gap:8px;color:var(--p-text-color);font-size:13px;cursor:pointer}.wf-setup-error{margin:0;min-width:0;font-size:12px;line-height:1.4;overflow-wrap:anywhere}.wf-hue--amber{--wfn-hue: var(--wf-amber)}.wf-hue--violet{--wfn-hue: var(--wf-violet)}.wf-hue--blue{--wfn-hue: var(--wf-blue)}.wf-hue--teal{--wfn-hue: var(--wf-teal)}.wf-hue--rose{--wfn-hue: var(--wf-rose)}.wf-hue--slate{--wfn-hue: var(--wf-muted)}.wf-hue--ok{--wfn-hue: var(--p-success-500)}.wf-hue--danger{--wfn-hue: var(--wf-danger)}.wf-hue--contract-in{--wfn-hue: var(--wf-contract-in)}.wf-hue--contract-out{--wfn-hue: var(--wf-contract-out)}.wf-hue--contract-err{--wfn-hue: var(--wf-contract-err)}.wfn--agent{--wfn-hue: var(--wf-violet)}.wfn--tool,.wfn--func{--wfn-hue: var(--wf-blue)}.wfn--cycle,.wfn--for_each,.wfn--parallel,.wfn--signal,.wfn--branch,.wfn--combine,.wfn--join,.wfn--merge{--wfn-hue: var(--wf-teal)}.wfn--flow{--wfn-hue: var(--wf-violet)}.wfn-portrow{position:absolute;left:var(--wfn-port-left);right:var(--wfn-port-right);bottom:-22px;display:grid;grid-template-columns:repeat(var(--wfn-port-columns, 1),minmax(var(--wfn-port-min-width),var(--wfn-port-cell-width, 1fr)));grid-auto-rows:var(--wfn-port-row-height);gap:0 var(--wfn-port-gap);align-items:start;pointer-events:none}.wfn-portslot{position:relative;display:flex;width:100%;min-width:var(--wfn-port-min-width);flex-direction:column;align-items:center;pointer-events:auto}.wfn-port--named{opacity:1}.wfn-portlabel{position:absolute;top:-16px;width:100%;max-width:var(--wfn-port-cell-width);text-align:center;font-size:9px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,var(--wfn-hue) 78%,var(--p-text-color))}.wf-note{width:100%;height:100%;overflow:hidden;display:flex;flex-direction:column;border:1px solid color-mix(in srgb,var(--wfnote-hue, var(--wf-amber)) 42%,var(--p-content-border-color));border-radius:var(--wf-radius);background:color-mix(in srgb,var(--wfnote-hue, var(--wf-amber)) 15%,var(--wf-panel));color:var(--p-text-color);transition:box-shadow .13s var(--wf-ease),border-color .13s var(--wf-ease)}.wf-note--amber,.wf-frame--amber{--wfnote-hue: var(--wf-amber)}.wf-note--teal,.wf-frame--teal{--wfnote-hue: var(--wf-teal)}.wf-note--blue,.wf-frame--blue{--wfnote-hue: var(--wf-blue)}.wf-note--violet,.wf-frame--violet{--wfnote-hue: var(--wf-violet)}.wf-note--rose,.wf-frame--rose{--wfnote-hue: var(--wf-rose)}.wf-note--slate,.wf-frame--slate{--wfnote-hue: var(--wf-muted)}.wf-note:before{content:"";flex:none;height:4px;background:color-mix(in srgb,var(--wfnote-hue, var(--wf-amber)) 72%,transparent)}.wf-note--selected{border-color:color-mix(in srgb,var(--wfnote-hue, var(--wf-amber)) 75%,transparent);box-shadow:0 6px 18px color-mix(in srgb,var(--p-text-color) 16%,transparent)}.wf-note-md{flex:1;min-height:0;overflow:auto;padding:10px 13px;font-size:12px;line-height:1.55}.wf-note-md :first-child{margin-top:0}.wf-note-md :last-child{margin-bottom:0}.wf-note-empty{padding:12px 13px;color:var(--wf-faint);font-style:italic;font-size:12px}.wf-note-colors{margin-bottom:10px}.wf-note-color-dot{display:block;width:16px;height:16px;border-radius:999px;background:var(--sw)}.wf-note-color-dot.wf-swatch--amber{--sw: var(--wf-amber)}.wf-note-color-dot.wf-swatch--teal{--sw: var(--wf-teal)}.wf-note-color-dot.wf-swatch--blue{--sw: var(--wf-blue)}.wf-note-color-dot.wf-swatch--violet{--sw: var(--wf-violet)}.wf-note-color-dot.wf-swatch--rose{--sw: var(--wf-rose)}.wf-note-color-dot.wf-swatch--slate{--sw: var(--wf-muted)}.wf-frame{width:100%;height:100%;border:1px solid color-mix(in srgb,var(--wfnote-hue, var(--wf-blue)) 45%,var(--p-content-border-color));border-radius:var(--wf-radius);background:color-mix(in srgb,var(--wfnote-hue, var(--wf-blue)) 9%,transparent);pointer-events:none;transition:border-color .13s var(--wf-ease),box-shadow .13s var(--wf-ease)}.wf-frame--selected{border-color:color-mix(in srgb,var(--wfnote-hue, var(--wf-blue)) 75%,transparent);box-shadow:0 6px 18px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.wf-frame-title{position:absolute;top:-1px;left:-1px;max-width:calc(100% - 2px);padding:3px 10px;border-radius:var(--wf-radius) 0 var(--wf-radius-sm) 0;background:color-mix(in srgb,var(--wfnote-hue, var(--wf-blue)) 22%,var(--wf-panel));color:color-mix(in srgb,var(--wfnote-hue, var(--wf-blue)) 82%,var(--p-text-color));font-size:var(--wf-fs-meta);font-weight:600;line-height:1.4;pointer-events:auto;cursor:grab}@media(prefers-reduced-motion:reduce){:host *,:host *:before,:host *:after{scroll-behavior:auto;animation-duration:.01ms;animation-iteration-count:1;transition-duration:.01ms}}.kx-cut{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-clamp-2{min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}.kx-chipline{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;min-width:0;overflow:hidden}.kx-chipline>*{flex:none;white-space:nowrap}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}', O = {
  type: "object",
  properties: {
    "parent-id": { type: "string" },
    "submit-nonce": { type: "string" },
    "source-context": { type: "string" }
  }
};
class h extends z {
  static get wippyConfig() {
    return {
      propsSchema: O,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: K
    };
  }
  static get vueConfig() {
    return { rootComponent: J, plugins: [C] };
  }
}
async function G() {
  return h;
}
B(import.meta.url, h);
export {
  G as webComponent
};
