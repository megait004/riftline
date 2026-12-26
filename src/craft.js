import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { V, pack, mesh, tube, tex, decal } from './mesh.js'
const bevels = new Map(),
  sphere = new T.SphereGeometry(1, 14, 9)
export function bevel(g, x, y, z, w, h, d, color, r = 0.004) {
  const key = [w, h, d, r].join('/')
  if (!bevels.has(key)) bevels.set(key, new RoundedBoxGeometry(w, h, d, 1, r))
  return mesh(g, bevels.get(key), color, x, y, z)
}
export function oval(g, x, y, z, w, h, d, color) {
  const m = mesh(g, sphere, color, x, y, z)
  m.scale.set(w, h, d)
  return m
}
export function rod(g, x, y, z, r, d, col, n = 16) {
  const m = tube(g, x, y, z, r, r, d, col, n)
  m.rotation.x = Math.PI / 2
  return m
}
// Extrude a bevelled side silhouette in the receiver's local Z/Y plane.
export function plate(g, x, outline, width, c, bevel = 0.001) {
  const shape = new T.Shape(outline.map(([z, y]) => new T.Vector2(z, y)))
  const geo = new T.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: !!bevel,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
  })
  geo.rotateY(-Math.PI / 2)
  return mesh(g, geo, c, x + width * 0.5, 0, 0)
}
// Fine woven fabric and a quieter speckle on painted metal.
function grain(fabric) {
  let seed = 91328
  const m = tex(256, 256, (ctx, w, h) => {
    const im = ctx.createImageData(w, h)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
        const thread = fabric ? ((x + y) % 5 < 2 ? 18 : 3) + ((x - y + 256) % 4 === 0 ? 19 : 0) : 0
        const tone = 255 - (seed >>> 24) * 0.071 - thread
        const off = (x + y * w) * 4
        im.data[off] = im.data[off + 1] = im.data[off + 2] = tone
        im.data[off + 3] = 255
      }
    ctx.putImageData(im, 0, 0)
  })
  m.wrapS = m.wrapT = T.RepeatWrapping
  return m
}
const satin = new T.MeshPhongMaterial({
  vertexColors: true,
  map: grain(false),
  specular: 0x494b5e,
  shininess: 31,
})
const fabric = new T.MeshPhongMaterial({
  vertexColors: true,
  map: grain(true),
  specular: 0x212736,
  shininess: 14,
})
export function finish(g, soft = false) {
  pack(g, false, false)
  g.children.forEach((m) => {
    if (!m.isMesh || !m.material.vertexColors || m.material.isMeshBasicMaterial) return
    const { position: p, normal: n } = m.geometry.attributes
    const uv = new Float32Array(p.count * 2)
    const tile = soft ? 6 : 8
    // Pack produces a triangle list. Keep each triangle on a single projection.
    for (let i = 0; i < p.count; i += 3) {
      const x = Math.abs(n.getX(i)),
        y = Math.abs(n.getY(i)),
        z = Math.abs(n.getZ(i))
      for (let j = i; j < i + 3; j++) {
        uv[2 * j] = (x >= Math.max(y, z) ? p.getZ(j) : p.getX(j)) * tile
        uv[2 * j + 1] = (y > x && y >= z ? p.getZ(j) : p.getY(j)) * tile
      }
    }
    m.geometry.setAttribute('uv', new T.BufferAttribute(uv, 2))
    m.material = soft ? fabric : satin
  })
  return g
}
export function joint(g, a, b, start, end, c, n = 12) {
  const v = V(...b).sub(V(...a)),
    p = V(...a).lerp(V(...b), 0.5)
  const mesh = tube(g, p.x, p.y, p.z, end, start, v.length(), c, n)
  mesh.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize())
  return mesh
}
export function badge(g, x, y, z, w, h, text, ink = '#fff5db', rot = -Math.PI / 2) {
  const map = tex(512, 100, (c, w, h) => {
    c.fillStyle = ink
    c.font = '900 78px Arial'
    c.textAlign = 'center'
    c.fillText(text, 256, 79, 494)
  })
  const m = decal(
    g,
    x,
    y,
    z,
    w,
    h,
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    rot,
  )
  m.receiveShadow = false
  return m
}
