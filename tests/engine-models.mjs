import assert from 'node:assert/strict'
import fs from 'node:fs'
import { engineModel } from '../src/engine-model.js'

// Gói do tools/glb-to-riftline.mjs sinh từ .glb của tools/dump (ValEngine đọc từ VALORANT trên máy).
const want = {
  Vandal: { body: 6383, hands: 11178, magazine: 953 },
  AK_Ashen_Standard_Chroma: { body: 6383, magazine: 953 },
  Sheriff: { body: 4789, hands: 11178 },
  Operator: { body: 3907, hands: 11178, magazine: 386 },
  Wushu: { body: 9500 },
  Sprinter: { body: 9000 },
  Deadeye: { body: 9000 },
}
for (const [name, models] of Object.entries(want)) {
  const pack = JSON.parse(fs.readFileSync('assets/engine/' + name + '.json', 'utf8'))
  for (const [part, least] of Object.entries(models)) {
    const mesh = engineModel(pack, part)
    assert.ok(mesh, name + ' thiếu ' + part)
    const verts = mesh.geometry.getAttribute('position').count
    // số đỉnh lấy từ log của ValEngine; agent chỉ cần đủ lớn và có xương
    assert.ok(verts >= least * 0.5, name + '/' + part + ' chỉ có ' + verts + ' đỉnh')
    assert.ok(mesh.skeleton.bones.length > 0, name + '/' + part + ' không có xương')
    assert.equal(mesh.geometry.groups.length, pack.models[part].sections.length)
    for (const group of mesh.geometry.groups) assert.ok(mesh.material[group.materialIndex], name + ' thiếu vật liệu ' + group.materialIndex)
  }
  const uniforms = engineModel(pack, 'body').material[0].uniforms
  assert.ok(uniforms.tint && uniforms.uses, name + ' thiếu tint/uses')
  for (const m of pack.materials)
    if (m.options & 64) {
      const i = pack.materials.indexOf(m)
      assert.equal(+engineModel(pack, 'body').material[i].uniforms.tint.value.w, -1, name + ' tint.a phải là -1 khi options&64')
    }
}
console.log('PASS model của súng và đặc vụ dựng được, đúng vật liệu và tint/uses')
