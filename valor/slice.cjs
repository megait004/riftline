const fs = require("fs");
const [file, startNeedle] = process.argv.slice(2);
const s = fs.readFileSync(file, "utf8");
const at = s.indexOf(startNeedle);
if (at === -1) { console.error("needle not found"); process.exit(1); }
const open = s.indexOf("{", at);
let depth = 0, end = -1, inStr = null, esc = false;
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
console.log(s.slice(at, end + 1));
