import { a as c } from "./wc-runtime-DwoJldyZ.js";
import { define as d, loadByTagName as p } from "@wippy-fe/proxy";
const u = `
  :host { display: block; color: inherit; font-family: inherit; }
  .notice { display: flex; flex-direction: column; gap: 14px; }
  .content { display: block; margin: 0; font-size: 13.5px; line-height: 1.6; color: var(--p-text-color, currentColor); }
  .fields { border: 1px solid var(--p-content-border-color, currentColor); border-radius: 10px; overflow: hidden; }
  .field { display: flex; justify-content: space-between; gap: 18px; padding: 10px 12px; border-bottom: 1px solid var(--p-content-border-color, currentColor); font-size: 13px; }
  .field:last-child { border-bottom: 0; }
  .label { color: var(--p-text-muted-color, currentColor); flex: none; }
  .value { color: var(--p-text-color, currentColor); font-weight: 600; text-align: right; white-space: pre-wrap; word-break: break-word; }
`;
function i(e) {
  return String(e ?? "").replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t] || t);
}
function f(e) {
  if (!e) return [];
  try {
    const r = JSON.parse(e)?.fields;
    return Array.isArray(r) ? r : [];
  } catch {
    return [];
  }
}
function m(e) {
  if (e == null) return "";
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
  if (Array.isArray(e) && e.every((t) => typeof t == "string" || typeof t == "number" || typeof t == "boolean"))
    return e.map(String).join(", ");
  try {
    return JSON.stringify(e, null, 2);
  } catch {
    return String(e);
  }
}
function a(e) {
  const t = e.content ?? "", r = f(e.dataMeta ?? ""), n = t ? `<wc-render-markdown class="content" source="${i(t)}"></wc-render-markdown>` : "", o = r.length ? `<div class="fields">${r.map((l) => `<div class="field"><span class="label">${i(l.label)}</span><span class="value">${i(m(l.value))}</span></div>`).join("")}</div>` : "";
  return `<div class="notice">${n}${o}</div>`;
}
class s extends c {
  // Return type is the base's un-parameterized config: the static getter on
  // WippyElement is declared as WippyElementConfig<Record<string, unknown>>, and
  // a narrower WippyElementConfig<NoticeProps> would break static-side variance
  // via the contravariant `validateProps` param (which this component omits).
  static get wippyConfig() {
    return {
      propsSchema: {
        type: "object",
        properties: {
          content: { type: "string" },
          "data-meta": { type: "string" }
        }
      },
      // Self-styled fallback body; no host CSS needed (theme vars have fallbacks).
      hostCssKeys: [],
      inlineCss: u
    };
  }
  container = null;
  onMount(t, r, n) {
    this.container = r, r.innerHTML = a(n), p("wc-render-markdown", { timeoutMs: 8e3 }).catch((o) => this.onError(o));
  }
  onPropsChanged(t) {
    this.container && (this.container.innerHTML = a(t));
  }
  onUnmount() {
    this.container = null;
  }
}
async function b() {
  return s;
}
d(import.meta.url, s);
export {
  b as webComponent
};
//# sourceMappingURL=notice.js.map
