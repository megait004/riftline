const fs = require("fs");
const path = require("path");
const dir = process.argv[2];
const pats = process.argv.slice(3).map(p => [p, new RegExp(p, "g")]);
const rows = [];
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith(".js")) continue;
  const s = fs.readFileSync(path.join(dir, f), "utf8");
  const counts = pats.map(([p, re]) => [p, (s.match(re) || []).length]);
  if (counts.some(c => c[1] > 0)) rows.push([f, counts]);
}
rows.sort((a, b) => b[1].reduce((x, y) => x + y[1], 0) - a[1].reduce((x, y) => x + y[1], 0));
for (const [f, counts] of rows.slice(0, 25)) console.log(f, "|", counts.filter(c => c[1]).map(c => c[0] + "=" + c[1]).join(" "));
