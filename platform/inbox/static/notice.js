import { a as J } from "./wc-runtime-DwoJldyZ.js";
import { api as q, host as X, define as Y, loadByTagName as Q } from "@wippy-fe/proxy";
const ee = `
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

  .rows { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--p-content-border-color, currentColor); }
  .row { display: flex; align-items: flex-start; gap: 4px; padding: 8px 0; border-bottom: 1px solid var(--p-content-border-color, currentColor); }
  .tick { flex: none; display: grid; place-items: center; width: 32px; height: 32px; margin: -4px 0 0 -6px; cursor: pointer; }
  .tick input { width: 17px; height: 17px; margin: 0; accent-color: var(--p-primary-color, currentColor); cursor: pointer; }
  .row-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
  .row-text { display: block; font-size: 13.5px; line-height: 1.5; overflow-wrap: anywhere; }
  .row.done .row-text { opacity: .6; text-decoration: line-through; }

  .buttons { display: flex; flex-wrap: wrap; gap: 8px; }
  .button { display: inline-flex; align-items: center; max-width: 100%; min-height: 30px; padding: 4px 11px; border: 1px solid var(--p-content-border-color, currentColor); border-radius: 8px; background: var(--p-content-background, transparent); color: var(--p-text-color, currentColor); font: inherit; font-size: 12.5px; font-weight: 600; line-height: 1.35; text-decoration: none; overflow-wrap: anywhere; cursor: pointer; }
  .button:hover { border-color: var(--p-primary-color, currentColor); color: var(--kx-ink-primary, currentColor); }
  .text-button { align-self: flex-start; padding: 2px 0; border: 0; background: none; color: var(--kx-ink-primary, currentColor); font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; }
  .button:focus-visible { border-color: var(--p-focus-ring-color, var(--p-primary-color, currentColor)); outline: none; box-shadow: var(--p-focus-ring-shadow, none); }
  .text-button:focus-visible, summary:focus-visible, .tick input:focus-visible { outline: var(--p-focus-ring-width, 2px) var(--p-focus-ring-style, solid) var(--p-focus-ring-color, var(--p-primary-color, currentColor)); outline-offset: var(--p-focus-ring-offset, 2px); }

  details > summary { padding: 4px 0; font-size: 13.5px; font-weight: 700; cursor: pointer; }
  details[open] > summary { margin-bottom: 6px; }
  .original > summary { color: var(--p-text-muted-color, currentColor); font-size: 12.5px; font-weight: 600; }

  .message { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px 0 12px; border-top: 1px solid var(--p-content-border-color, currentColor); }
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
  .reply { padding: 10px 0 12px 14px; border-top: 0; border-left: 3px solid var(--p-primary-color, currentColor); }
  .note { margin: 0; color: var(--p-text-muted-color, currentColor); font-size: 12px; }

  .fields { border: 1px solid var(--p-content-border-color, currentColor); border-radius: 10px; overflow: hidden; }
  .field { display: flex; justify-content: space-between; gap: 18px; padding: 10px 12px; border-bottom: 1px solid var(--p-content-border-color, currentColor); font-size: 13px; }
  .field:last-child { border-bottom: 0; }
  .label { color: var(--p-text-muted-color, currentColor); flex: none; }
  .value { font-weight: 600; text-align: right; white-space: pre-wrap; word-break: break-word; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

  @media (max-width: 640px) {
    .field { flex-direction: column; gap: 4px; }
    .field .value { text-align: left; }
  }
`, D = "/api/v1/profile", R = "inbox", B = "ticked_rows", te = 100;
async function P() {
  const { data: e } = await q.get(`${D}?namespace=${R}&key=${B}`), t = e;
  if (t?.success !== !0) throw new Error("Could not read ticked rows.");
  return t.value && typeof t.value == "object" && !Array.isArray(t.value) ? t.value : {};
}
let C = Promise.resolve();
function ne(e) {
  const t = C.catch(() => {
  }).then(async () => {
    const n = await P(), r = Object.hasOwn(n, e) ? n[e]?.keys : void 0;
    return Array.isArray(r) ? r.filter((o) => typeof o == "string") : [];
  });
  return C = t.then(() => {
  }, () => {
  }), t;
}
function re(e, t) {
  const n = new Set(e.filter((r) => typeof r == "string"));
  for (const [r, o] of Object.entries(t))
    r && (n.delete(r), n.delete(`!${r}`), o === "on" ? n.add(r) : o === "off" && n.add(`!${r}`));
  return [...n];
}
function oe(e, t) {
  const n = C.then(async () => {
    const r = await P(), o = Object.hasOwn(r, e) && Array.isArray(r[e]?.keys) ? r[e].keys : [], i = t(o);
    i.length ? r[e] = { at: Math.floor(Date.now() / 1e3), keys: i } : delete r[e];
    const s = Object.entries(r).sort(([, d], [, c]) => (c?.at || 0) - (d?.at || 0)).slice(0, te), { data: p } = await q.put(D, { namespace: R, key: B, value: Object.fromEntries(s) });
    if (p?.success !== !0) throw new Error("Could not save ticked rows.");
  });
  return C = n.catch(() => {
  }), n;
}
function ie(e, t) {
  return oe(e, (n) => re(n, t));
}
const z = /^ {0,3}(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/, M = /^ {0,3}\*\*([^*]+?):?\*\*:?[ \t]*$/, k = /^( {0,3})(\d{1,9}[.)]|[-*+])[ \t]+(.*)$/, F = /^ {0,3}(`{3,}|~{3,})/, W = /^\[([ xX])\][ \t]+/, se = /\b(actions?|to[- ]?dos?|tasks?|next steps?|follow[- ]?ups?|do (today|now|next|first)|needs? (you|reply|an answer|your))\b/i, ce = 600;
function le(e) {
  let t = 5381;
  for (let n = 0; n < e.length; n += 1) t = (t * 33 ^ e.charCodeAt(n)) >>> 0;
  return t.toString(36);
}
function S(e) {
  return e.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*`~]+/g, "").replace(/(^|\W)_+|_+(?=\W|$)/g, "$1").replace(/\s+/g, " ").trim();
}
const j = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/, ae = /^\/(?!\/)[A-Za-z][\w\-./:%]*(?:\?[\w\-./:%=&+]*)?(?:#[\w\-./:%=&]*)?$/;
function v(e) {
  const t = e.trim();
  if (/^mailto:/i.test(t)) {
    const n = t.slice(7).split("?")[0];
    return new RegExp(`^${j.source}$`).test(n) ? { kind: "email", href: t } : null;
  }
  if (ae.test(t)) {
    const n = t.split(/[?#]/, 1)[0] ?? "";
    if (n.includes("//")) return null;
    let r;
    try {
      r = decodeURIComponent(n);
    } catch {
      return null;
    }
    return r.includes("\\") || r.includes("//") || /[\u0000-\u001f\u007f-\u009f]/.test(r) || n.split("/").includes("..") || r.split("/").includes("..") ? null : { kind: "app", href: t };
  }
  if (!/^https?:\/\//i.test(t)) return null;
  try {
    return { kind: "web", href: new URL(t).href };
  } catch {
    return null;
  }
}
function $(e) {
  return new URL(e).hostname.replace(/^www\./, "");
}
const de = new RegExp([
  String.raw`!?\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)`,
  String.raw`<?(https?:\/\/[^\s<>()\[\]` + "`" + String.raw`]+)>?`,
  `(?:mailto:)?(${j.source})`,
  String.raw`(?<![\w./:)])(\/[a-z][\w-]*(?:\/[\w:%-]+)+)(?![\w/.])`
].join("|"), "g"), ue = /\u0001([^\u0001]*)\u0001/g, pe = /[ \t]*[:(<-]?[ \t]*\u0001[^\u0001]*\u0001[ \t]*[.)>]?[ \t]*$/gm;
function fe(e) {
  const t = [];
  let n = 0, r = 0;
  for (; r < e.length; ) {
    if (e[r] !== "`") {
      r += 1;
      continue;
    }
    let o = 1;
    for (; r + o < e.length && e[r + o] === "`"; ) o += 1;
    const i = "`".repeat(o);
    let s = e.indexOf(i, r + o);
    for (; s !== -1; ) {
      const p = s === 0 || e[s - 1] !== "`", d = s + o >= e.length || e[s + o] !== "`";
      if (p && d) break;
      s = e.indexOf(i, s + 1);
    }
    s !== -1 ? (r > n && t.push({ code: !1, text: e.slice(n, r) }), t.push({ code: !0, text: e.slice(r, s + o) }), r = s + o, n = r) : r += o;
  }
  return n < e.length && t.push({ code: !1, text: e.slice(n) }), t;
}
function he(e) {
  const t = [], n = (i) => {
    t.some((s) => s.href === i.href) || t.push(i);
  }, r = fe(e).map((i) => i.code ? i.text : i.text.replace(de, (s, p, d, c, b, a) => {
    if (d !== void 0) {
      if (s.startsWith("!")) return s;
      const u = v(d);
      if (!u) return s;
      const f = S(p || ""), g = !f || /^(https?:|mailto:)/i.test(f), h = g ? u.kind === "web" ? $(u.href) : u.kind === "email" ? u.href.slice(7).split("?")[0] : "the page" : f;
      return n({ ...u, label: u.kind === "email" ? `Email ${h}` : `Open ${h}` }), g ? h : p || "";
    }
    if (c !== void 0) {
      const u = /[.,;:!?*_]+$/.exec(c)?.[0] || "", f = v(c.slice(0, c.length - u.length));
      return f ? (n({ ...f, label: `Open ${$(f.href)}` }), `${$(f.href)}${u}`) : s;
    }
    if (b !== void 0)
      return n({ kind: "email", href: `mailto:${b}`, label: `Email ${b}` }), b;
    if (a !== void 0) {
      const u = v(a);
      if (!u) return s;
      n({ ...u, label: "Open the page" });
    }
    return s;
  })).join(""), o = r.replace(pe, "");
  return { text: (o.trim() ? o : r).replace(ue, "$1"), links: t };
}
function ge(e) {
  const t = e.filter((r) => r.trim()).map((r) => /^[ \t]*/.exec(r)[0].length), n = t.length ? Math.min(...t) : 0;
  return e.map((r) => r.slice(Math.min(n, /^[ \t]*/.exec(r)[0].length)));
}
function me(e, t) {
  const [n, ...r] = e.lines, o = W.exec(n), i = [o ? n.slice(o[0].length) : n, ...ge(r)].join(`
`).trim(), { text: s, links: p } = he(i), d = le(S(i).toLowerCase()), c = t.get(d) || 0;
  return t.set(d, c + 1), { key: c ? `${d}.${c}` : d, text: s, label: S(s), links: p, done: !!o && o[1] !== " " };
}
function be(e, t, n) {
  return e.some((r) => !r.lines[0].trim()) ? !1 : e.every((r) => W.test(r.lines[0])) ? !0 : /^\d/.test(e[0].marker) ? e.length > 1 || n : se.test(t);
}
function ye(e, t = "") {
  const n = String(e ?? "").replace(/\r\n?/g, `
`).split(`
`), r = [{ heading: "", blocks: [], collapsed: !1 }], o = /* @__PURE__ */ new Map();
  let i = [], s = 0;
  const p = () => r[r.length - 1], d = () => {
    const a = i.join(`
`).replace(/^\s*\n/, "").trimEnd();
    a.trim() && p().blocks.push({ kind: "markdown", text: a }), i = [];
  };
  let c = 0;
  for (; c < n.length; ) {
    const a = n[c], u = F.exec(a);
    if (u) {
      do
        i.push(n[c]), c += 1;
      while (c < n.length && !n[c].trimStart().startsWith(u[1]));
      c < n.length && (i.push(n[c]), c += 1);
      continue;
    }
    const f = z.exec(a)?.[2] ?? M.exec(a)?.[1];
    if (f !== void 0) {
      d(), r.push({ heading: S(f), blocks: [], collapsed: !1 }), c += 1;
      continue;
    }
    if (!k.test(a)) {
      i.push(a), c += 1;
      continue;
    }
    const g = c, h = [], x = /^\s*\d/.test(a);
    for (; c < n.length; ) {
      const m = k.exec(n[c]);
      if (m && /^\d/.test(m[2]) === x && m[1].length <= k.exec(a)[1].length + 1) {
        h.push({ marker: m[2], lines: [m[3]] }), c += 1;
        continue;
      }
      const E = !n[c].trim(), L = /^[ \t]{2,}\S/.test(n[c]);
      if (E) {
        const w = n.slice(c).find((Z) => Z.trim());
        if (!(w !== void 0 && (/^[ \t]{2,}\S/.test(w) || k.test(w) && /^\s*\d/.test(w) === x))) break;
      } else {
        if (!L && (m || z.test(n[c]) || M.test(n[c]) || F.test(n[c]))) break;
        if (!L && !n[c - 1].trim()) break;
      }
      h[h.length - 1].lines.push(n[c]), c += 1;
    }
    const H = i.every((m) => !m.trim());
    if (be(h, p().heading || t, H)) {
      d();
      const m = h.map((E) => me(E, o));
      s += m.length, p().blocks.push({ kind: "actions", rows: m });
    } else i.push(...n.slice(g, c));
  }
  d();
  const b = r.filter((a) => a.heading || a.blocks.length);
  for (const a of b) {
    const u = a.blocks.reduce((f, g) => f + (g.kind === "markdown" ? g.text.length : 0), 0);
    a.collapsed = !!a.heading && u > ce && a.blocks.every((f) => f.kind === "markdown");
  }
  return { sections: b, rowCount: s, structured: s > 0 || b.some((a) => a.collapsed) };
}
const y = (e) => typeof e == "string" ? e.trim() : "";
function O(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e) ? e : null;
}
function I(e) {
  const t = v(y(e));
  return t && t.kind !== "email" ? t.href : "";
}
const xe = 1500;
function we(e, t, n) {
  const r = e.split(/[,;]/).map((i) => j.exec(i)?.[0]).filter(Boolean);
  if (!r.length) return "";
  const o = [t && `subject=${encodeURIComponent(t)}`, n && n.length <= xe && `body=${encodeURIComponent(n)}`].filter(Boolean);
  return `mailto:${r.join(",")}${o.length ? `?${o.join("&")}` : ""}`;
}
function ke(e) {
  const t = O(e), n = (Array.isArray(t?.thread) ? t.thread : []).flatMap((d) => {
    const c = O(d);
    return !c || !y(c.body) ? [] : [{ from: y(c.from), date: y(c.date), subject: y(c.subject), body: y(c.body), href: I(c.url) }];
  });
  n.map((d) => Date.parse(d.date)).every((d) => !Number.isNaN(d)) && n.sort((d, c) => Date.parse(d.date) - Date.parse(c.date));
  const o = O(t?.draft), i = y(o?.body);
  if (!o || !i) return { thread: n, draft: null };
  const s = y(o.to), p = y(o.subject);
  return { thread: n, draft: { to: s, subject: p, body: i, href: I(o.url), mailto: we(s, p, i) } };
}
function l(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, i);
  return r.append(...n.filter((o) => !!o)), r;
}
function A(e, t = "content") {
  const n = document.createElement("wc-render-markdown");
  return n.className = t, n.setAttribute("source", e), n;
}
function N(e) {
  if (e.kind !== "app") {
    const n = l("a", { class: "button", href: e.href }, e.label);
    return e.kind === "web" && (n.target = "_blank", n.rel = "noopener noreferrer"), n;
  }
  const t = l("a", { class: "button", href: e.href }, e.label);
  return t.addEventListener("click", (n) => {
    n.metaKey || n.ctrlKey || n.shiftKey || n.altKey || n.button !== 0 || (n.preventDefault(), X.navigate(e.href));
  }), t;
}
function V(e, t) {
  return N({ kind: e.startsWith("/") ? "app" : "web", href: e, label: t });
}
function T(e, t, n) {
  return n.has(e.key) ? !1 : t.has(e.key) ? !0 : e.done;
}
function ve(e, t, n, r, o) {
  const i = l("input", { type: "checkbox", "aria-label": `Done: ${e.label}` });
  i.checked = T(e, t.ticked, n);
  const s = l(
    "li",
    { class: "row" },
    l("label", { class: "tick", title: "Mark as done" }, i),
    l(
      "div",
      { class: "row-main" },
      A(e.text, "row-text"),
      e.links.length > 0 && l("div", { class: "buttons" }, ...e.links.map(N))
    )
  );
  return s.classList.toggle("done", i.checked), r.push({ row: e, item: s, box: i }), i.addEventListener("change", () => {
    s.classList.toggle("done", i.checked), t.unticked || (!i.checked && e.done ? n.add(e.key) : n.delete(e.key)), t.onTick(e.key, i.checked, e.done), o();
  }), s;
}
function K(e, t, n, r, o) {
  const i = e.blocks.map((s) => s.kind === "markdown" ? A(s.text) : l("ul", { class: "rows" }, ...s.rows.map((p) => ve(p, t, n, r, o))));
  return e.collapsed ? l("details", { class: "fold" }, l("summary", {}, e.heading), ...i) : l("section", {}, e.heading !== "" && l("h3", {}, e.heading), ...i);
}
const Ce = 1200;
function Se(e) {
  const t = new Date(e);
  return !e || Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function U(e) {
  const t = l("p", { class: "letter" }, e);
  if (e.length <= Ce) return [t];
  t.classList.add("cut");
  const n = l("button", { type: "button", class: "text-button", "aria-expanded": "false" }, "Show all");
  return n.addEventListener("click", () => {
    const r = t.classList.toggle("cut") === !1;
    n.textContent = r ? "Show less" : "Show all", n.setAttribute("aria-expanded", String(r));
  }), [t, n];
}
function Ae(e, t) {
  const n = l("strong", {}, e.from || "Unknown sender"), r = l("time", e.date ? { datetime: e.date } : {}, Se(e.date)), o = [
    ...U(e.body),
    e.href !== "" && l("div", { class: "buttons" }, V(e.href, "Open the email"))
  ];
  return t ? l(
    "article",
    { class: "message" },
    l("header", {}, n, r),
    e.subject !== "" && l("p", { class: "subject" }, e.subject),
    ...o
  ) : l("details", { class: "message" }, l("summary", {}, n, r), ...o);
}
function Ee(e) {
  const t = l("button", { type: "button", class: "button" }, "Copy reply"), n = l("span", { class: "sr-only", role: "status", "aria-live": "polite" });
  let r, o = 0;
  return t.addEventListener("click", async () => {
    const i = ++o;
    clearTimeout(r), n.textContent = "";
    let s;
    try {
      await navigator.clipboard.writeText(e), s = "Copied";
    } catch {
      s = "Could not copy";
    }
    i === o && (t.textContent = s, n.textContent = s, clearTimeout(r), r = setTimeout(() => {
      i === o && (t.textContent = "Copy reply", n.textContent = "");
    }, 2e3));
  }), [t, n];
}
function $e({ thread: e, draft: t }) {
  const n = [];
  if (e.length) {
    const r = [...e].reverse().map((o, i) => Ae(o, i === 0));
    n.push(l("section", { class: "thread" }, l("h3", {}, e.length > 1 ? `Last email, and ${e.length - 1} before it` : "Last email"), ...r));
  }
  return t && n.push(l(
    "section",
    { class: "draft" },
    l("h3", {}, "Suggested reply"),
    l(
      "article",
      { class: "message reply" },
      t.to !== "" && l("p", { class: "line" }, l("span", { class: "label" }, "To"), t.to),
      t.subject !== "" && l("p", { class: "line" }, l("span", { class: "label" }, "Subject"), t.subject),
      ...U(t.body),
      l(
        "div",
        { class: "buttons" },
        t.href !== "" && V(t.href, "Open the draft"),
        t.mailto !== "" && N({ kind: "email", href: t.mailto, label: "Write it in my mail app" }),
        ...Ee(t.body)
      )
    ),
    l("p", { class: "note" }, "Not sent. Inbox never sends email.")
  )), n;
}
function Oe(e) {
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
function Te(e) {
  const t = e?.fields;
  return !Array.isArray(t) || !t.length ? null : l("div", { class: "fields" }, ...t.map((n) => {
    const r = n ?? {};
    return l(
      "div",
      { class: "field" },
      l("span", { class: "label" }, String(r.label ?? "")),
      l("span", { class: "value" }, Oe(r.value))
    );
  }));
}
function je(e, t, n, r) {
  const o = l("div", { class: "notice" }), i = ye(e, t), s = r.unticked ?? /* @__PURE__ */ new Set(), p = [];
  let d = () => {
  };
  if (!i.structured)
    e && o.append(A(e));
  else {
    const a = i.sections.flatMap((u) => u.blocks.flatMap((f) => f.kind === "actions" ? f.rows : []));
    if (a.length) {
      const u = l("p", { class: "progress", role: "status" }), f = l("progress", { max: String(a.length), "aria-hidden": "true" }), g = l("span");
      u.append(g, f), d = () => {
        const h = a.filter((x) => T(x, r.ticked, s)).length;
        g.textContent = h === a.length ? `All ${a.length} done` : `${h} of ${a.length} done`, f.value = h;
      }, d(), o.append(u, ...i.sections.map((h) => K(h, r, s, p, d)));
    } else o.append(...i.sections.map((u) => K(u, r, s, p, () => {
    })));
  }
  o.append(...$e(ke(n)));
  const c = Te(n);
  if (c && o.append(c), i.structured) {
    const a = l("details", { class: "fold original" }, l("summary", {}, "Original text"));
    a.addEventListener("toggle", () => {
      a.open && a.childElementCount === 1 && a.append(A(e));
    }), o.append(a);
  }
  return { element: o, syncTicks: () => {
    for (const { row: a, item: u, box: f } of p) {
      const g = T(a, r.ticked, s);
      f.checked = g, u.classList.toggle("done", g);
    }
    d();
  } };
}
const _ = "Could not save your checklist change. It stays on this page until you leave.";
function Ne(e) {
  try {
    return e ? JSON.parse(e) : null;
  } catch {
    return null;
  }
}
class G extends J {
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
      inlineCss: ee
    };
  }
  container = null;
  ticked = /* @__PURE__ */ new Set();
  unticked = /* @__PURE__ */ new Set();
  touched = /* @__PURE__ */ new Set();
  failedKeys = /* @__PURE__ */ new Set();
  ticksFor = "";
  restoringFor = "";
  restoreSeq = 0;
  shown = "";
  note = null;
  syncTicks = null;
  onMount(t, n, r) {
    this.container = n, this.draw(r), Q("wc-render-markdown", { timeoutMs: 8e3 }).catch((o) => this.onError(o));
  }
  onPropsChanged(t) {
    this.draw(t);
  }
  onUnmount() {
    this.container = null, this.syncTicks = null, this.note = null, this.ticksFor = "", this.restoringFor = "", this.restoreSeq += 1, this.ticked.clear(), this.unticked.clear(), this.touched.clear(), this.failedKeys.clear(), this.shown = "";
  }
  draw(t) {
    if (!this.container) return;
    const n = t.content ?? "", r = t.itemId ?? "";
    r !== this.ticksFor && (this.ticksFor = r, this.restoringFor = "", this.restoreSeq += 1, this.ticked = /* @__PURE__ */ new Set(), this.unticked = /* @__PURE__ */ new Set(), this.touched = /* @__PURE__ */ new Set(), this.failedKeys = /* @__PURE__ */ new Set(), this.shown = "");
    const o = JSON.stringify([n, t.itemTitle ?? "", t.dataMeta ?? ""]);
    if (o === this.shown) return;
    this.shown = o, this.note = null;
    const i = je(n, t.itemTitle ?? "", Ne(t.dataMeta ?? ""), {
      ticked: this.ticked,
      unticked: this.unticked,
      onTick: (s, p, d) => this.tick(s, p, d)
    });
    this.syncTicks = i.syncTicks, this.container.replaceChildren(i.element), this.failedKeys.size > 0 && this.say(_), r && this.restoringFor !== r && this.container.querySelector(".row") && (this.restoringFor = r, this.restore(r));
  }
  async restore(t) {
    const n = this.restoreSeq;
    let r;
    try {
      r = await ne(t);
    } catch {
      n === this.restoreSeq && this.restoringFor === t && (this.restoringFor = "");
      return;
    }
    if (!(n !== this.restoreSeq || t !== this.ticksFor || !this.container || !r.length)) {
      for (const o of r)
        if (o.startsWith("!")) {
          const i = o.slice(1);
          i && !this.touched.has(i) && (this.unticked.add(i), this.ticked.delete(i));
        } else o && !this.touched.has(o) && (this.ticked.add(o), this.unticked.delete(o));
      this.syncTicks?.();
    }
  }
  tick(t, n, r) {
    this.touched.add(t), n === r ? (this.ticked.delete(t), this.unticked.delete(t)) : n ? (this.ticked.add(t), this.unticked.delete(t)) : (this.ticked.delete(t), this.unticked.add(t));
    const o = this.ticksFor;
    if (!o) return;
    const i = n === r ? "default" : n ? "on" : "off";
    ie(o, { [t]: i }).then(
      () => {
        o !== this.ticksFor || !this.container || (this.failedKeys.delete(t), this.failedKeys.size === 0 && this.say(""));
      },
      () => {
        o !== this.ticksFor || !this.container || (this.failedKeys.add(t), this.say(_));
      }
    );
  }
  say(t) {
    if (this.container) {
      if (!t) {
        this.note?.remove(), this.note = null;
        return;
      }
      if (!this.note) {
        this.note = document.createElement("p"), this.note.className = "note", this.note.setAttribute("role", "status");
        const n = this.container.querySelector(".progress");
        n ? n.after(this.note) : this.container.prepend(this.note);
      }
      this.note.textContent = t;
    }
  }
}
async function Fe() {
  return G;
}
Y(import.meta.url, G);
export {
  Fe as webComponent
};
//# sourceMappingURL=notice.js.map
