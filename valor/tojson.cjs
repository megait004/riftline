const fs = require("fs");
const src = fs.readFileSync(process.argv[2], "utf8");
let value;
try {
  value = new Function("return (" + src + ")")();
} catch (e) {
  console.error("eval failed: " + e.message);
  process.exit(1);
}
fs.writeFileSync(process.argv[3], JSON.stringify(value, null, 1));
console.log(JSON.stringify({ keys: Object.keys(value), guns: value.guns ? Object.keys(value.guns) : null }));
