/** Subratlla les terminacions a les taules de conjugació: la part que canvia després de l'arrel comuna de cada columna. */
export function markEndings(html: string): string {
  if (typeof DOMParser === "undefined" || !html.includes("<table")) return html;
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  doc.querySelectorAll("table").forEach((t) => {
    const rows = Array.from(t.querySelectorAll("tr")).filter((r) => r.querySelectorAll("td").length > 1);
    if (rows.length < 6) return;
    const body = rows.slice(0, 6);
    const cols = Math.min(...body.map((r) => r.querySelectorAll("td").length));
    for (let c = 1; c < cols; c++) {
      const cells = body.map((r) => r.querySelectorAll("td")[c]);
      if (cells.some((x) => x.children.length > 0)) continue;
      const forms = cells.map((x) => (x.textContent ?? "").trim());
      if (forms.some((f) => !f || /[\s/,;]/.test(f))) continue;
      let p = 0;
      while (forms.every((f) => f[p] !== undefined && f[p] === forms[0][p])) p++;
      if (p < 2 || forms.some((f) => f.length - p > 5)) continue;
      cells.forEach((x, i) => { const f = forms[i]; x.innerHTML = `${f.slice(0, p)}<u class="end">${f.slice(p)}</u>`; });
    }
  });
  return doc.body.firstElementChild?.innerHTML ?? html;
}
