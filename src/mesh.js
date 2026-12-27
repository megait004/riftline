import * as T from 'three'

export const V = (...p) => new T.Vector3(...p)
// Three updates hidden subtrees before draw-list construction. Defer those
// matrix multiplications until the next visible traversal. Explicit queries
// (localToWorld, getWorldPosition) still use updateWorldMatrix as usual.
class RenderGroup extends T.Group {
  updateMatrixWorld(force) {
    if (this.visible) super.updateMatrixWorld(force)
  }
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new RenderGroup()
  if (parent) parent.add(g)
  g.position.set(x, y, z)
  return g
}
const solid = new Map(),
  unlit = new Map(),
  cubes = new T.BoxGeometry(),
  tubes = new Map()
export function mat(paint, basic = false) {
  if (paint?.isMaterial) return paint
  const list = basic ? unlit : solid
  if (!list.has(paint))
    list.set(
      paint,
      basic
        ? new T.MeshBasicMaterial({ color: paint })
        : new T.MeshLambertMaterial({ color: paint, flatShading: true }),
    )
  return list.get(paint)
}
export function mesh(g, geom, color, x, y, z) {
  const m = new T.Mesh(geom, mat(color))
  m.position.set(x, y, z)
  g.add(m)
  m.castShadow = m.receiveShadow = true
  return m
}
export function box(g, x, y, z, w, h, d, color) {
  let m = mesh(g, cubes, color, x, y, z)
  m.scale.set(w, h, d)
  return m
}
export function tube(g, x, y, z, r1, r2, h, color, sides = 8) {
  const key = [r1 / r2, sides].join(':')
  if (!tubes.has(key)) tubes.set(key, new T.CylinderGeometry(r1 / r2, 1, 1, sides, 1, false, Math.PI / sides))
  const m = mesh(g, tubes.get(key), color, x, y, z)
  m.scale.set(r2, h, r2)
  return m
}
export function pole(g, a, b, r, color, n = 6) {
  const axis = V().subVectors(b, a),
    p = V().lerpVectors(a, b, 0.5)
  const m = tube(g, p.x, p.y, p.z, r, r, axis.length(), color, n)
  m.quaternion.setFromUnitVectors(V(0, 1, 0), axis.normalize())
  return m
}
const flat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })
const bright = new T.MeshBasicMaterial({ vertexColors: true })
// Keep small articulated parts as triangle lists for craft.finish's per-face UVs.
// Static scenery uses indexed, spatial batches. A single map-wide batch would
// force even buildings behind the camera through the vertex shader.
export function pack(g, cast = true, receive = true, shadeBase = false, cell = 0) {
  g.updateWorldMatrix(true, true)
  const inv = g.matrixWorld.clone().invert(),
    batches = new Map()
  const pt = V(),
    n = V(),
    matrix = new T.Matrix4(),
    normal = new T.Matrix3()
  g.traverse((o) => {
    if (!o.isMesh || o.material.map || o.material.transparent || o.material.vertexColors || !o.material.color)
      return
    const basic = o.material.isMeshBasicMaterial
    pt.setFromMatrixPosition(o.matrixWorld).applyMatrix4(inv)
    const key =
      cell && !basic ? Math.floor(pt.x / cell) + ',' + Math.floor(pt.z / cell) : basic ? 'glow' : 'solid'
    let b = batches.get(key)
    if (!b) batches.set(key, (b = { list: [], count: 0, indices: 0, basic }))
    const geo = o.geometry,
      count = geo.attributes.position.count,
      num = geo.index?.count ?? count
    b.list.push(o)
    b.count += cell ? count : num
    b.indices += num
  })
  for (const b of batches.values()) {
    const geo = new T.BufferGeometry()
    const p = new Float32Array(b.count * 3),
      normals = new Float32Array(p.length),
      colors = new Float32Array(p.length)
    const indices = cell ? (b.count > 65535 ? new Uint32Array(b.indices) : new Uint16Array(b.indices)) : null
    let offset = 0,
      index = 0
    for (const o of b.list) {
      const {
        attributes: { position, normal: srcNormal },
        index: idx,
      } = o.geometry
      matrix.multiplyMatrices(inv, o.matrixWorld)
      normal.getNormalMatrix(matrix)
      const num = idx?.count ?? position.count
      if (cell) for (let j = 0; j < num; j++) indices[index++] = offset + (idx ? idx.getX(j) : j)
      const { r, g: green, b: blue } = o.material.color
      const count = cell ? position.count : num
      for (let j = 0; j < count; j++) {
        const source = cell || !idx ? j : idx.getX(j),
          k = 3 * offset++
        pt.fromBufferAttribute(position, source).applyMatrix4(matrix).toArray(p, k)
        n.fromBufferAttribute(srcNormal, source).applyNormalMatrix(normal).toArray(normals, k)
        const f = shadeBase && !b.basic ? Math.min(1, 0.62 + pt.y * 0.132) : 1
        colors[k] = r * f
        colors[k + 1] = green * f
        colors[k + 2] = blue * (0.15 + 0.85 * f)
      }
      o.removeFromParent()
    }
    geo.setAttribute('position', new T.BufferAttribute(p, 3))
    geo.setAttribute('normal', new T.BufferAttribute(normals, 3))
    geo.setAttribute('color', new T.BufferAttribute(colors, 3))
    if (indices) geo.setIndex(new T.BufferAttribute(indices, 1))
    const m = mesh(g, geo, b.basic ? bright : flat, 0, 0, 0)
    m.castShadow = cast
    m.receiveShadow = receive
  }
  return g
}
export function tex(w, h, draw) {
  let canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const t = new T.CanvasTexture(canvas)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
const shadowMat = new T.MeshBasicMaterial({
  map: tex(64, 64, (c) => {
    let f = c.createRadialGradient(32, 32, 2, 32, 32, 32)
    f.addColorStop(0, '#09132dcc')
    f.addColorStop(1, '#07153400')
    c.fillStyle = f
    c.fillRect(0, 0, 64, 64)
  }),
  depthWrite: false,
  transparent: true,
})
const tile = new T.PlaneGeometry()
export function decal(g, x, y, z, w, h, m, rot = 0) {
  const plane = mesh(g, tile, m, x, y, z)
  plane.rotation.y = rot
  plane.scale.set(w, h, 1)
  plane.castShadow = false
  return plane
}
export function shade(g, x, y, z, w, h) {
  const p = decal(g, x, y, z, w, h, shadowMat)
  p.rotation.x = -Math.PI / 2
  return p
}
