const d = 25, g = 20;
function l(i, s, t) {
  return Math.max(0, Math.min(Number.isFinite(i) ? Math.floor(i) : 0, Math.max(0, Math.ceil(s / t) - 1)));
}
class w {
  markdown = null;
  sheets = [];
  sizes = [];
  pages = [];
  active = 0;
  async handle(s) {
    if (s.action === "markdown") {
      const { MarkdownPreview: e } = await import("./markdownPreview-CcdcpMKG.js");
      this.markdown = new e(s.source), this.sheets = [];
    } else if (s.action === "workbook") {
      const e = await import("./xlsx-W52I8oHK.js"), n = e.read(s.bytes, { type: "array" });
      this.markdown = null, this.sheets = n.SheetNames.map((o) => e.utils.sheet_to_json(n.Sheets[o], { header: 1, raw: !1, defval: "", blankrows: !0 }).map((r) => r.map((h) => String(h ?? "")))), this.sizes = n.SheetNames.map((o, r) => ({
        name: o,
        rows: this.sheets[r].length,
        columns: this.sheets[r].reduce((h, m) => Math.max(h, m.length), 0)
      })), this.pages = this.sizes.map(() => ({ row: 0, column: 0 })), this.active = 0;
    } else if (this.markdown)
      this.markdown.setPage(s.table, s.page);
    else {
      const e = this.sizes[s.table];
      if (!e) throw new Error("Unknown sheet");
      this.active = s.table, this.pages[this.active] = {
        row: l(s.page.row, e.rows, 25),
        column: l(s.page.column, e.columns, 20)
      };
    }
    if (this.markdown) {
      const e = this.markdown;
      return {
        kind: "markdown",
        tables: e.sizes,
        pages: e.pages,
        html: e.html,
        tableHtml: e.sizes.map((n, o) => e.renderTable(o))
      };
    }
    const t = this.pages[this.active] || { row: 0, column: 0 }, a = t.column * 20;
    return {
      kind: "workbook",
      tables: this.sizes,
      pages: this.pages,
      active: this.active,
      cells: (this.sheets[this.active] || []).slice(t.row * 25, (t.row + 1) * 25).map((e) => e.slice(a, a + 20))
    };
  }
}
const p = new w();
let c = Promise.resolve();
self.onmessage = (i) => {
  c = c.then(async () => {
    const s = i.data;
    let t;
    try {
      t = { id: s.id, result: await p.handle(s) };
    } catch (a) {
      t = { id: s.id, error: a instanceof Error ? a.message : String(a) };
    }
    self.postMessage(t);
  });
};
export {
  g as C,
  d as R,
  l as p
};
//# sourceMappingURL=preview.worker-Mk12iqSt.js.map
