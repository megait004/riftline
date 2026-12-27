const fs = require("fs");
const j = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const needle = process.argv[3];
const full = process.argv[4] === "full";
const recs = j.records.filter(r => r && r.url && r.url.includes(needle));
for (const r of recs.slice(0, 5)) {
  const body = r.response?.body;
  const text = body === undefined || body === null ? "" : typeof body === "string" ? body : JSON.stringify(body);
  console.log("=== " + r.id + " " + r.request.method + " " + r.url);
  console.log("status " + r.response?.code + " | ct " + (r.response?.headers || []).find(h => String(h.name).toLowerCase() === "content-type")?.value);
  console.log(text.slice(0, full ? 200000 : 1500));
  console.log();
}
console.log("matches:", recs.length);
