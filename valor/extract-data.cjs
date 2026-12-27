const fs = require("fs");
const dir = "C:/Users/giaphue/Documents/ChatGPT/New project/valor";
const all = dir + "/js/all";

const evalLiteral = (src) => new Function("return (" + src + ")")();

// skins viewmodel table
const wv = fs.readFileSync(all + "/weaponViewmodels-jSz2x8BN.js", "utf8");
const skinsAt = wv.indexOf("skins:[");
let depth = 0, i = wv.indexOf("[", skinsAt), end = -1, inStr = null, esc = false;
for (let k = i; k < wv.length; k++) {
  const c = wv[k];
  if (inStr) { if (esc) { esc = false; continue; } if (c === "\\") { esc = true; continue; } if (c === inStr) inStr = null; continue; }
  if (c === '"' || c === "'" || c === "`") { inStr = c; continue; }
  if (c === "[") depth++;
  else if (c === "]") { depth--; if (depth === 0) { end = k; break; } }
}
const skins = evalLiteral(wv.slice(i, end + 1));
fs.writeFileSync(dir + "/derived/viewmodel-skins.json", JSON.stringify(skins, null, 1));

// alias map (skin family -> weapon class) from clutchBody
const cb = fs.readFileSync(all + "/clutchBody-3MNdlRaQ.js", "utf8");
const aliasAt = cb.indexOf("Object.freeze({rgx:");
const aliasEnd = cb.indexOf("})", aliasAt);
const aliases = evalLiteral(cb.slice(aliasAt + "Object.freeze(".length, aliasEnd + 1));
fs.writeFileSync(dir + "/derived/skin-aliases.json", JSON.stringify(aliases, null, 1));

// base run speed constant used by runSpeed = te * movementRatio
const sc = fs.readFileSync(all + "/skirmishConstants-BvEkFxBP.js", "utf8");
const baseSpeed = [...sc.matchAll(/(?<![\w$.])[A-Za-z_$][\w$]*\s*=\s*(6\.75|6\.5|7)\b/g)].map(m => m[0]);

console.log(JSON.stringify({
  skins: skins.length,
  byWeapon: skins.reduce((a, s) => (a[s.weapon] = (a[s.weapon] || 0) + 1, a), {}),
  aliases: Object.keys(aliases).length,
  aliasWeapons: [...new Set(Object.values(aliases))],
  baseSpeed,
  sample: skins[0],
}));
