const fs = require("fs");
const file = process.argv[2];
const needle = process.argv[3];
const s = fs.readFileSync(file, "utf8");
const target = needle ? s.indexOf(needle) : 0;
const re = /(?:^|[;}])var ([A-Za-z_$][\w$]*)=\{/g;
let m, found = [];
while ((m = re.exec(s))) {
  const open = m.index + m[0].length - 1;
  let depth = 0, inStr = null, esc = false, end = -1;
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === "\\") { esc = true; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { inStr = c; continue; }
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end > 0) found.push({ name: m[1], start: open, end, size: end - open });
}
const hit = found.filter(f => f.start <= target && target <= f.end).sort((a, b) => a.size - b.size)[0] || found.sort((a, b) => b.size - a.size)[0];
console.log(JSON.stringify({ needleAt: target, name: hit.name, size: hit.size, vars: found.length }));
fs.writeFileSync(process.argv[4], s.slice(hit.start, hit.end + 1));
