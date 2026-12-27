const fs = require("fs");
const file = process.argv[2];
const name = process.argv[3];
const out = process.argv[4];
const s = fs.readFileSync(file, "utf8");
const re = new RegExp("(?<![\\w$.])" + name.replace(/\$/g, "\\$") + "\\s*=\\s*\\{", "g");
let m, best = null;
while ((m = re.exec(s))) {
  const open = s.indexOf("{", m.index);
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
  if (end > 0 && (!best || end - open > best.size)) best = { start: open, end, size: end - open };
}
if (!best) { console.error("no match for " + name); process.exit(1); }
console.log(name + " -> " + best.size + " bytes");
if (out) fs.writeFileSync(out, s.slice(best.start, best.end + 1));
