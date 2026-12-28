// Text beside a sample document with a small table. Used on the country pages
// (data/countryPages.js "example") and on /ai-apps/ai-consulting ("panel").
module.exports = function samplePanel(x) {
  if (!x) return "";
  const row = (r, t = "td") => `<tr>${r.map((v) => `<${t}>${v}</${t}>`).join("")}</tr>`;
  return `
    <div class="container acc-inv">
      <div>
        <h2>${x.title}</h2>
        ${x.text.map((t) => `<p>${t}</p>`).join("")}
        <p class="lb-links">${x.links.map(([t, h]) => `<a href="${h}">${t} &rarr;</a>`).join("")}</p>
      </div>
      <figure class="inv ct-ex${x.cols.length > 3 ? " ct-ex4" : ""}">
        <div class="inv-top"><div><b>${x.head}</b><span>${x.sub}</span></div><em>${x.badge}</em></div>
        <table><thead>${row(x.cols, "th")}</thead><tbody>${x.rows.map((r) => row(r)).join("")}</tbody>${x.total ? `<tfoot>${row(x.total)}</tfoot>` : ""}</table>
        <figcaption>${x.note}</figcaption>
      </figure>
    </div>`;
};
