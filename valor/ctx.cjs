const fs = require("fs");
const f = process.argv[2], kw = process.argv[3];
const n = Number(process.argv[4] || 3), pad = Number(process.argv[5] || 300);
const s = fs.readFileSync(f, "utf8");
let i = -1, c = 0;
const out = [];
while ((i = s.indexOf(kw, i + 1)) !== -1 && c < n) {
  out.push(s.slice(Math.max(0, i - pad), i + pad));
  c++;
}
console.log(out.join("\n\n=====\n\n"));
