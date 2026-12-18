import { a as Z } from "./wc-runtime-DwoJldyZ.js";
import { api as D, host as q, define as X, loadByTagName as Y } from "@wippy-fe/proxy";
const J = `
  :host { display: block; color: inherit; font-family: inherit; }
  *, *::before, *::after { box-sizing: border-box; }
  .notice { display: flex; flex-direction: column; gap: 16px; color: var(--p-text-color, currentColor); }
  .content { display: block; margin: 0; font-size: 13.5px; line-height: 1.6; }
  section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  h3 { margin: 0; font-size: 13.5px; font-weight: 700; line-height: 1.4; }
  .progress { display: flex; align-items: center; gap: 10px; margin: 0; color: var(--p-text-muted-color, currentColor); font-size: 12px; font-variant-numeric: tabular-nums; }
  progress { flex: 0 1 180px; height: 6px; border: 0; border-radius: 3px; overflow: hidden; appearance: none; background: color-mix(in srgb, var(--p-text-color, currentColor) 12%, transparent); }
  progress::-webkit-progress-bar { background: transparent; }
  progress::-webkit-progress-value { background: var(--p-primary-color, currentColor); }
  progress::-moz-progress-bar { background: var(--p-primary-color, currentColor); }

  .rows { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--p-content-border-color); }
  .row { display: flex; align-items: flex-start; gap: 4px; padding: 8px 0; border-bottom: 1px solid var(--p-content-border-color); }
  .tick { flex: none; display: grid; place-items: center; width: 32px; height: 32px; margin: -4px 0 0 -6px; cursor: pointer; }
  .tick input { width: 17px; height: 17px; margin: 0; accent-color: var(--p-primary-color); cursor: pointer; }
  .row-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
  .row-text { display: block; font-size: 13.5px; line-height: 1.5; overflow-wrap: anywhere; }
  .row.done .row-text { opacity: .6; text-decoration: line-through; }

  .buttons { display: flex; flex-wrap: wrap; gap: 8px; }
  .button { display: inline-flex; align-items: center; max-width: 100%; min-height: 30px; padding: 4px 11px; border: 1px solid var(--p-content-border-color); border-radius: 8px; background: var(--p-content-background); color: var(--p-text-color, currentColor); font: inherit; font-size: 12.5px; font-weight: 600; line-height: 1.35; text-decoration: none; overflow-wrap: anywhere; cursor: pointer; }
  .button:hover { border-color: var(--p-primary-color); color: var(--p-primary-color); }
  .text-button { align-self: flex-start; padding: 2px 0; border: 0; background: none; color: var(--p-primary-color); font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; }
  .button:focus-visible, .text-button:focus-visible, summary:focus-visible, .tick input:focus-visible { outline: 2px solid var(--p-focus-ring-color, var(--p-primary-color)); outline-offset: 2px; }

  details > summary { padding: 4px 0; font-size: 13.5px; font-weight: 700; cursor: pointer; }
  details[open] > summary { margin-bottom: 6px; }
  .original > summary { color: var(--p-text-muted-color, currentColor); font-size: 12.5px; font-weight: 600; }

  .message { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px 0 12px; border-top: 1px solid var(--p-content-border-color); }
  details.message { display: block; }
  details.message > .buttons { margin-top: 8px; }
  .message header, .message > summary { font-size: 13px; }
  .message header { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
  .message time { color: var(--p-text-muted-color, currentColor); font-size: 12px; font-weight: 400; }
  .message > summary time { margin-left: 10px; }
  .subject, .line { margin: 0; font-size: 13px; font-weight: 600; overflow-wrap: anywhere; }
  .line .label { display: inline-block; min-width: 58px; font-weight: 400; }
  .letter { margin: 0; font-size: 13.5px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
  .letter.cut { max-height: 12.8em; overflow: hidden; mask-image: linear-gradient(black 70%, transparent); }
  .reply { padding: 10px 0 12px 14px; border-top: 0; border-left: 3px solid var(--p-primary-color); }
  .note { margin: 0; color: var(--p-text-muted-color, currentColor); font-size: 12px; }

  .fields { border: 1px solid var(--p-content-border-color); border-radius: 10px; overflow: hidden; }
  .field { display: flex; justify-content: space-between; gap: 18px; padding: 10px 12px; border-bottom: 1px solid var(--p-content-border-color); font-size: 13px; }
  .field:last-child { border-bottom: 0; }
  .label { color: var(--p-text-muted-color, currentColor); }
  .value { font-weight: 600; text-align: right; }
`, B = "/api/v1/profile", K = "inbox", P = "ticked_rows", Q = 100;
async function R() {
  const { data: e } = await D.get(`${B}?namespace=${K}&key=${P}`), t = e;
  if (t?.success !== !0) throw new Error("Could not read ticked rows.");
  return t.value && typeof t.value == "object" && !Array.isArray(t.value) ? t.value : {};
}
async function tt(e) {
  const t = (await R())[e]?.keys;
  return Array.isArray(t) ? t.filter((n) => typeof n == "string") : [];
}
let O = Promise.resolve();
function et(e, t) {
  const n = O.then(async () => {
    const o = await R();
    t.length ? o[e] = { at: Math.floor(Date.now() / 1e3), keys: t } : delete o[e];
    const r = Object.entries(o).sort(([, u], [, l]) => (l?.at || 0) - (u?.at || 0)).slice(0, Q), { data: a } = await D.put(B, { namespace: K, key: P, value: Object.fromEntries(r) });
    if (a?.success !== !0) throw new Error("Could not save ticked rows.");
  });
  return O = n.catch(() => {
  }), n;
}
const z = /^ {0,3}(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/, T = /^ {0,3}\*\*([^*]+?):?\*\*:?[ \t]*$/, k = /^( {0,3})(\d{1,9}[.)]|[-*+])[ \t]+(.*)$/, I = /^ {0,3}(`{3,}|~{3,})/, W = /^\[([ xX])\][ \t]+/, nt = /\b(actions?|to[- ]?dos?|tasks?|next steps?|follow[- ]?ups?|do (today|now|next|first)|needs? (you|reply|an answer|your))\b/i, ot = 600;
function rt(e) {
  let t = 5381;
  for (let n = 0; n < e.length; n += 1) t = (t * 33 ^ e.charCodeAt(n)) >>> 0;
  return t.toString(36);
}
function C(e) {
  return e.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*`~]+/g, "").replace(/(^|\W)_+|_+(?=\W|$)/g, "$1").replace(/\s+/g, " ").trim();
}
const N = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/, st = /^\/(?!\/)[A-Za-z][\w\-./:%]*(?:\?[\w\-./:%=&+]*)?(?:#[\w\-./:%=&]*)?$/;
function v(e) {
  const t = e.trim();
  if (/^mailto:/i.test(t)) {
    const n = t.slice(7).split("?")[0];
    return new RegExp(`^${N.source}$`).test(n) ? { kind: "email", href: t } : null;
  }
  if (st.test(t)) return t.split(/[/?#]/).includes("..") ? null : { kind: "app", href: t };
  if (!/^https?:\/\//i.test(t)) return null;
  try {
    return { kind: "web", href: new URL(t).href };
  } catch {
    return null;
  }
}
function A(e) {
  return new URL(e).hostname.replace(/^www\./, "");
}
const it = new RegExp([
  String.raw`!?\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)`,
  String.raw`<?(https?:\/\/[^\s<>()\[\]` + "`" + String.raw`]+)>?`,
  `(?:mailto:)?(${N.source})`,
  String.raw`(?<![\w./:)])(\/[a-z][\w-]*(?:\/[\w:%-]+)+)(?![\w/.])`
].join("|"), "g"), at = /\u0001([^\u0001]*)\u0001/g, lt = /[ \t]*[:(<-]?[ \t]*\u0001[^\u0001]*\u0001[ \t]*[.)>]?[ \t]*$/gm;
function ct(e) {
  const t = [], n = (a) => {
    t.some((u) => u.href === a.href) || t.push(a);
  }, o = e.split(/(`[^`]*`)/).map((a, u) => u % 2 === 1 ? a : a.replace(it, (l, c, s, m, d, f) => {
    if (s !== void 0) {
      if (l.startsWith("!")) return l;
      const p = v(s);
      if (!p) return l;
      const h = C(c || ""), x = !h || /^(https?:|mailto:)/i.test(h), w = x ? p.kind === "web" ? A(p.href) : p.kind === "email" ? p.href.slice(7).split("?")[0] : "the page" : h;
      return n({ ...p, label: p.kind === "email" ? `Email ${w}` : `Open ${w}` }), x ? w : c || "";
    }
    if (m !== void 0) {
      const p = /[.,;:!?*_]+$/.exec(m)?.[0] || "", h = v(m.slice(0, m.length - p.length));
      return h ? (n({ ...h, label: `Open ${A(h.href)}` }), `${A(h.href)}${p}`) : l;
    }
    if (d !== void 0)
      return n({ kind: "email", href: `mailto:${d}`, label: `Email ${d}` }), d;
    if (f !== void 0) {
      const p = v(f);
      if (!p) return l;
      n({ ...p, label: "Open the page" });
    }
    return l;
  })).join(""), r = o.replace(lt, "");
  return { text: (r.trim() ? r : o).replace(at, "$1"), links: t };
}
function dt(e) {
  const t = e.filter((o) => o.trim()).map((o) => /^[ \t]*/.exec(o)[0].length), n = t.length ? Math.min(...t) : 0;
  return e.map((o) => o.slice(Math.min(n, /^[ \t]*/.exec(o)[0].length)));
}
function pt(e, t) {
  const [n, ...o] = e.lines, r = W.exec(n), a = [r ? n.slice(r[0].length) : n, ...dt(o)].join(`
`).trim(), { text: u, links: l } = ct(a), c = rt(C(a).toLowerCase()), s = t.get(c) || 0;
  return t.set(c, s + 1), { key: s ? `${c}.${s}` : c, text: u, label: C(u), links: l, done: !!r && r[1] !== " " };
}
function ut(e, t, n) {
  return e.some((o) => !o.lines[0].trim()) ? !1 : e.every((o) => W.test(o.lines[0])) ? !0 : /^\d/.test(e[0].marker) ? e.length > 1 || n : nt.test(t);
}
function ft(e, t = "") {
  const n = String(e ?? "").replace(/\r\n?/g, `
`).split(`
`), o = [{ heading: "", blocks: [], collapsed: !1 }], r = /* @__PURE__ */ new Map();
  let a = [], u = 0;
  const l = () => o[o.length - 1], c = () => {
    const d = a.join(`
`).replace(/^\s*\n/, "").trimEnd();
    d.trim() && l().blocks.push({ kind: "markdown", text: d }), a = [];
  };
  let s = 0;
  for (; s < n.length; ) {
    const d = n[s], f = I.exec(d);
    if (f) {
      do
        a.push(n[s]), s += 1;
      while (s < n.length && !n[s].trimStart().startsWith(f[1]));
      s < n.length && (a.push(n[s]), s += 1);
      continue;
    }
    const p = z.exec(d)?.[2] ?? T.exec(d)?.[1];
    if (p !== void 0) {
      c(), o.push({ heading: C(p), blocks: [], collapsed: !1 }), s += 1;
      continue;
    }
    if (!k.test(d)) {
      a.push(d), s += 1;
      continue;
    }
    const h = s, x = [], w = /^\s*\d/.test(d);
    for (; s < n.length; ) {
      const g = k.exec(n[s]);
      if (g && /^\d/.test(g[2]) === w && g[1].length <= k.exec(d)[1].length + 1) {
        x.push({ marker: g[2], lines: [g[3]] }), s += 1;
        continue;
      }
      const S = !n[s].trim(), L = /^[ \t]{2,}\S/.test(n[s]);
      if (S) {
        const y = n.slice(s).find((V) => V.trim());
        if (!(y !== void 0 && (/^[ \t]{2,}\S/.test(y) || k.test(y) && /^\s*\d/.test(y) === w))) break;
      } else {
        if (!L && (g || z.test(n[s]) || T.test(n[s]) || I.test(n[s]))) break;
        if (!L && !n[s - 1].trim()) break;
      }
      x[x.length - 1].lines.push(n[s]), s += 1;
    }
    const U = a.every((g) => !g.trim());
    if (ut(x, l().heading || t, U)) {
      c();
      const g = x.map((S) => pt(S, r));
      u += g.length, l().blocks.push({ kind: "actions", rows: g });
    } else a.push(...n.slice(h, s));
  }
  c();
  const m = o.filter((d) => d.heading || d.blocks.length);
  for (const d of m) {
    const f = d.blocks.reduce((p, h) => p + (h.kind === "markdown" ? h.text.length : 0), 0);
    d.collapsed = !!d.heading && f > ot && d.blocks.every((p) => p.kind === "markdown");
  }
  return { sections: m, rowCount: u, structured: u > 0 || m.some((d) => d.collapsed) };
}
const b = (e) => typeof e == "string" ? e.trim() : "";
function $(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function M(e) {
  const t = v(b(e));
  return t && t.kind !== "email" ? t.href : "";
}
const ht = 1500;
function mt(e, t, n) {
  const o = e.split(/[,;]/).map((a) => N.exec(a)?.[0]).filter(Boolean);
  if (!o.length) return "";
  const r = [t && `subject=${encodeURIComponent(t)}`, n && n.length <= ht && `body=${encodeURIComponent(n)}`].filter(Boolean);
  return `mailto:${o.join(",")}${r.length ? `?${r.join("&")}` : ""}`;
}
function gt(e) {
  const t = $(e), n = (Array.isArray(t?.thread) ? t.thread : []).flatMap((c) => {
    const s = $(c);
    return !s || !b(s.body) ? [] : [{ from: b(s.from), date: b(s.date), subject: b(s.subject), body: b(s.body), href: M(s.url) }];
  });
  n.map((c) => Date.parse(c.date)).every((c) => !Number.isNaN(c)) && n.sort((c, s) => Date.parse(c.date) - Date.parse(s.date));
  const r = $(t?.draft), a = b(r?.body);
  if (!r || !a) return { thread: n, draft: null };
  const u = b(r.to), l = b(r.subject);
  return { thread: n, draft: { to: u, subject: l, body: a, href: M(r.url), mailto: mt(u, l, a) } };
}
function i(e, t = {}, ...n) {
  const o = document.createElement(e);
  for (const [r, a] of Object.entries(t)) o.setAttribute(r, a);
  return o.append(...n.filter((r) => !!r)), o;
}
function E(e, t = "content") {
  const n = document.createElement("wc-render-markdown");
  return n.className = t, n.setAttribute("source", e), n;
}
function j(e) {
  if (e.kind !== "app") {
    const n = i("a", { class: "button", href: e.href }, e.label);
    return e.kind === "web" && (n.target = "_blank", n.rel = "noopener noreferrer"), n;
  }
  const t = i("a", { class: "button", href: e.href }, e.label);
  return t.addEventListener("click", (n) => {
    n.metaKey || n.ctrlKey || n.shiftKey || n.button !== 0 || (n.preventDefault(), q.navigate(e.href));
  }), t;
}
function F(e, t) {
  return j({ kind: e.startsWith("/") ? "app" : "web", href: e, label: t });
}
function bt(e, t, n) {
  const o = i("input", { type: "checkbox", "aria-label": `Done: ${e.label}` });
  o.checked = t.ticked.has(e.key);
  const r = i(
    "li",
    { class: "row" },
    i("label", { class: "tick", title: "Mark as done" }, o),
    i(
      "div",
      { class: "row-main" },
      E(e.text, "row-text"),
      e.links.length > 0 && i("div", { class: "buttons" }, ...e.links.map(j))
    )
  );
  return r.classList.toggle("done", o.checked), o.addEventListener("change", () => {
    r.classList.toggle("done", o.checked), t.onTick(e.key, o.checked), n();
  }), r;
}
function _(e, t, n) {
  const o = e.blocks.map((r) => r.kind === "markdown" ? E(r.text) : i("ul", { class: "rows" }, ...r.rows.map((a) => bt(a, t, n))));
  return e.collapsed ? i("details", { class: "fold" }, i("summary", {}, e.heading), ...o) : i("section", {}, e.heading !== "" && i("h3", {}, e.heading), ...o);
}
const xt = 1200;
function wt(e) {
  const t = new Date(e);
  return !e || Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function G(e) {
  const t = i("p", { class: "letter" }, e);
  if (e.length <= xt) return [t];
  t.classList.add("cut");
  const n = i("button", { type: "button", class: "text-button", "aria-expanded": "false" }, "Show all");
  return n.addEventListener("click", () => {
    const o = t.classList.toggle("cut") === !1;
    n.textContent = o ? "Show less" : "Show all", n.setAttribute("aria-expanded", String(o));
  }), [t, n];
}
function yt(e, t) {
  const n = i("strong", {}, e.from || "Unknown sender"), o = i("time", e.date ? { datetime: e.date } : {}, wt(e.date)), r = [
    ...G(e.body),
    e.href !== "" && i("div", { class: "buttons" }, F(e.href, "Open the email"))
  ];
  return t ? i(
    "article",
    { class: "message" },
    i("header", {}, n, o),
    e.subject !== "" && i("p", { class: "subject" }, e.subject),
    ...r
  ) : i("details", { class: "message" }, i("summary", {}, n, o), ...r);
}
function kt(e) {
  const t = i("button", { type: "button", class: "button" }, "Copy reply");
  return t.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(e), t.textContent = "Copied";
    } catch {
      t.textContent = "Could not copy";
    }
    setTimeout(() => {
      t.textContent = "Copy reply";
    }, 2e3);
  }), t;
}
function vt({ thread: e, draft: t }) {
  const n = [];
  if (e.length) {
    const o = [...e].reverse().map((r, a) => yt(r, a === 0));
    n.push(i("section", { class: "thread" }, i("h3", {}, e.length > 1 ? `Last email, and ${e.length - 1} before it` : "Last email"), ...o));
  }
  return t && n.push(i(
    "section",
    { class: "draft" },
    i("h3", {}, "Suggested reply"),
    i(
      "article",
      { class: "message reply" },
      t.to !== "" && i("p", { class: "line" }, i("span", { class: "label" }, "To"), t.to),
      t.subject !== "" && i("p", { class: "line" }, i("span", { class: "label" }, "Subject"), t.subject),
      ...G(t.body),
      i(
        "div",
        { class: "buttons" },
        t.href !== "" && F(t.href, "Open the draft"),
        t.mailto !== "" && j({ kind: "email", href: t.mailto, label: "Write it in my mail app" }),
        kt(t.body)
      )
    ),
    i("p", { class: "note" }, "Not sent. Inbox never sends email.")
  )), n;
}
function Ct(e) {
  const t = e?.fields;
  return !Array.isArray(t) || !t.length ? null : i("div", { class: "fields" }, ...t.map((n) => {
    const o = n ?? {};
    return i(
      "div",
      { class: "field" },
      i("span", { class: "label" }, String(o.label ?? "")),
      i("span", { class: "value" }, String(o.value ?? ""))
    );
  }));
}
function Et(e, t, n, o) {
  const r = i("div", { class: "notice" }), a = ft(e, t);
  if (!a.structured)
    e && r.append(E(e));
  else {
    const l = a.sections.flatMap((c) => c.blocks.flatMap((s) => s.kind === "actions" ? s.rows : []));
    for (const c of l) c.done && o.ticked.add(c.key);
    if (l.length) {
      const c = i("p", { class: "progress", role: "status" }), s = i("progress", { max: String(l.length), "aria-hidden": "true" }), m = i("span");
      c.append(m, s);
      const d = () => {
        const f = l.filter((p) => o.ticked.has(p.key)).length;
        m.textContent = f === l.length ? `All ${l.length} done` : `${f} of ${l.length} done`, s.value = f;
      };
      d(), r.append(c, ...a.sections.map((f) => _(f, o, d)));
    } else r.append(...a.sections.map((c) => _(c, o, () => {
    })));
  }
  r.append(...vt(gt(n)));
  const u = Ct(n);
  if (u && r.append(u), a.structured) {
    const l = i("details", { class: "fold original" }, i("summary", {}, "Original text"));
    l.addEventListener("toggle", () => {
      l.open && l.childElementCount === 1 && l.append(E(e));
    }), r.append(l);
  }
  return r;
}
function St(e) {
  try {
    return e ? JSON.parse(e) : null;
  } catch {
    return null;
  }
}
class H extends Z {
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
          "data-meta": { type: "string" },
          "item-id": { type: "string" },
          "item-title": { type: "string" }
        }
      },
      // Self-styled body; no host CSS needed (theme vars have fallbacks).
      hostCssKeys: [],
      inlineCss: J
    };
  }
  container = null;
  ticked = /* @__PURE__ */ new Set();
  ticksFor = "";
  shown = "";
  note = null;
  onMount(t, n, o) {
    this.container = n, this.draw(o), Y("wc-render-markdown", { timeoutMs: 8e3 }).catch((r) => this.onError(r));
  }
  onPropsChanged(t) {
    this.draw(t);
  }
  onUnmount() {
    this.container = null;
  }
  draw(t) {
    if (!this.container) return;
    const n = t.content ?? "", o = t.itemId ?? "";
    o !== this.ticksFor && (this.ticksFor = o, this.ticked = /* @__PURE__ */ new Set(), this.shown = "");
    const r = JSON.stringify([n, t.itemTitle ?? "", t.dataMeta ?? ""]);
    if (r === this.shown) return;
    const a = this.shown === "";
    this.shown = r, this.note = null, this.container.replaceChildren(Et(n, t.itemTitle ?? "", St(t.dataMeta ?? ""), {
      ticked: this.ticked,
      onTick: (u, l) => this.tick(u, l)
    })), a && o && this.container.querySelector(".row") && this.restore(o, t);
  }
  async restore(t, n) {
    let o;
    try {
      o = await tt(t);
    } catch {
      return;
    }
    t !== this.ticksFor || !o.length || (o.forEach((r) => this.ticked.add(r)), this.shown = " ", this.draw(n));
  }
  tick(t, n) {
    n ? this.ticked.add(t) : this.ticked.delete(t);
    const o = this.ticksFor;
    o && et(o, [...this.ticked]).then(() => this.say(""), () => this.say("Could not save what you ticked. It stays ticked until you leave this page."));
  }
  say(t) {
    !this.container || !t && !this.note || (this.note || (this.note = document.createElement("p"), this.note.className = "note", this.note.setAttribute("role", "status"), this.container.querySelector(".progress")?.after(this.note)), this.note.textContent = t);
  }
}
async function jt() {
  return H;
}
X(import.meta.url, H);
export {
  jt as webComponent
};
//# sourceMappingURL=notice.js.map
