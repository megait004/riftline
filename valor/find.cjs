const fs = require("fs");
const j = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const needle = process.argv[3];
const hits = [];
for (const r of j.records) {
  if (!r) continue;
  const fields = { url: r.url || "", reqBody: JSON.stringify(r.request?.body ?? ""), resBody: JSON.stringify(r.response?.body ?? "") };
  const where = Object.entries(fields).filter(([, v]) => v.includes(needle)).map(([k]) => k);
  if (where.length) hits.push({ id: r.id, url: r.url, where, code: r.response?.code });
}
console.log(JSON.stringify(hits, null, 1));
