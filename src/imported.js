import * as T from 'three'
import { outlineGeometry } from './outline.js'
import { sheriffCredit } from './sheriff.js'
import { opCredit } from './operator.js'
import assets from '../assets/models.json'
import chamber from '../assets/chamber.json'
const decode = (s, Type) => new Type(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer)
const library = new Map(),
  textures = new Map()
const paint = { Gold: 0xffca62, Silver: 0xf1f4fe, Graphite: 0x262230, Blue: 0x72daff }
function load(name) {
  if (library.has(name)) return library.get(name)
  const actor = name === 'jett' || name === 'neon' || name === 'chamber'
  const libraryData = name === 'chamber' ? chamber : assets
  const parts = libraryData.parts[name].map(({ id, clip, p, uv, index }) => {
    const g = new T.BufferGeometry()
    const pos = new T.BufferAttribute(decode(p, Float32Array), 3)
    g.setAttribute('position', pos)
    g.setIndex(new T.BufferAttribute(decode(index, Uint16Array), 1))
    g.computeVertexNormals()
    const bright = id.includes('Crystal') || id === 'Blue'
    if (uv) {
      g.setAttribute('uv', new T.BufferAttribute(decode(uv, Float32Array), 2))
      if (libraryData.textures[id] && !textures.has(id)) {
        const tex = new T.TextureLoader().load('data:image/webp;base64,' + libraryData.textures[id])
        tex.flipY = false
        tex.colorSpace = T.SRGBColorSpace
        tex.wrapS = tex.wrapT = T.RepeatWrapping
        textures.set(id, tex)
      }
    }
    const params = { color: id === 'glass' ? 0x563c1a : paint[id] || 0xffffff, map: textures.get(id) ?? null }
    const material = bright
      ? new T.MeshBasicMaterial(params)
      : new T.MeshPhongMaterial({
          ...params,
          specular: actor ? 0x12121a : 0x4b4742,
          shininess: actor ? 6 : 32,
        })
    material.side = T.DoubleSide
    material.name = id
    if (actor) {
      const weights = new Float32Array(pos.count * 4),
        bones = new Uint8Array(weights.length)
      for (let i = 0; i < pos.count; i++) {
        const k = i * 4,
          t = T.MathUtils.smoothstep(pos.getY(i), 0.81, 1.035)
        bones[k + 1] = pos.getX(i) < 0 ? 1 : 2
        weights[k] = t
        weights[k + 1] = 1 - t
      }
      g.setAttribute('skinIndex', new T.Uint8BufferAttribute(bones, 4))
      g.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
    }
    return { g, material, clip, bright }
  })
  library.set(name, parts)
  return parts
}
export function gaia(root, clip) {
  let glow
  for (const part of load('gaia')) {
    const model = new T.Mesh(part.g, part.bright ? part.material.clone() : part.material)
    if (part.clip) {
      clip.add(model)
      model.rotation.x = -0.128
      model.position.set(0, 0.151, 0.084).applyAxisAngle(new T.Vector3(1, 0, 0), -0.128)
    } else root.add(model)
    if (part.bright && !part.clip) glow = model.material
  }
  return { glow }
}
// The supplied GLB joins the handle and the moving blade by material.
// Flood from the tip through shared positions, including UV and normal seams.
function splitEdge(geo) {
  const p = geo.attributes.position
  const ids = Array.from({ length: p.count }, (_, i) =>
    [p.getX(i), p.getY(i), p.getZ(i)].map((n) => Math.round(n * 1e4)).join('/'),
  )
  const blade = new Set(ids.filter((_, i) => p.getY(i) < -0.14))
  const tri = geo.index.array
  let count
  do {
    count = blade.size
    for (let i = 0; i < tri.length; i += 3) {
      const a = ids[tri[i]],
        b = ids[tri[i + 1]],
        c = ids[tri[i + 2]]
      if (blade.has(a) || blade.has(b) || blade.has(c)) blade.add(a).add(b).add(c)
    }
  } while (count !== blade.size)
  return [false, true].map((moving) => {
    const geometry = geo.clone()
    geometry.setIndex(
      new T.BufferAttribute(
        tri.filter((i) => blade.has(ids[i]) === moving),
        1,
      ),
    )
    return geometry
  })
}
export function prime(steel) {
  const hinge = new T.Group(),
    edge = new T.Group()
  hinge.position.set(0.007, -0.093, 0)
  edge.position.copy(hinge.position).negate()
  hinge.add(edge)
  steel.add(hinge)
  for (const part of load('prime')) {
    const surface =
      part.material.name === 'Blue'
        ? new T.MeshPhongMaterial({ color: 0xffdb76, specular: 0xfffcdb, shininess: 32, side: T.DoubleSide })
        : part.material
    if (['Gold', 'Blue'].includes(part.material.name)) {
      const [fixed, blade] = splitEdge(part.g)
      steel.add(new T.Mesh(fixed, surface))
      edge.add(new T.Mesh(blade, surface))
    } else steel.add(new T.Mesh(part.g, surface))
  }
  const path = new T.CatmullRomCurve3(
    [
      [-0.099, -0.191],
      [-0.072, -0.173],
      [-0.042, -0.146],
      [-0.02, -0.102],
    ].map(([x, y]) => new T.Vector3(x, y, 0.005)),
  )
  edge.add(new T.Mesh(new T.TubeGeometry(path, 18, 0.0018, 5), new T.MeshBasicMaterial({ color: 0x93dfff })))
  const rim = edge.children.at(-1).clone()
  rim.position.z = -0.012
  edge.add(rim)
  return { edge, hinge }
}
export function agent(rig, body, legs, border) {
  const skeleton = new T.Skeleton([body, ...legs])
  rig.updateWorldMatrix(true, true)
  skeleton.calculateInverses()
  const slots = []
  let current
  const outline = new T.SkinnedMesh(undefined, border)
  outline.bind(skeleton, rig.matrixWorld)
  outline.boundingSphere = new T.Sphere(new T.Vector3(0, 0.86, 0), 1.35)
  outline.renderOrder = 100
  rig.add(outline)
  function select(id) {
    const name = id === 2 ? 'chamber' : id ? 'neon' : 'jett'
    if (name === current) return
    current = name
    const parts = load(name)
    outline.geometry = outlineGeometry(parts)
    for (let i = 0; i < slots.length; i++) slots[i].visible = i < parts.length
    for (let i = 0; i < parts.length; i++) {
      const { g, material } = parts[i]
      if (!slots[i]) {
        const m = new T.SkinnedMesh(g, material)
        m.bind(skeleton, rig.matrixWorld)
        m.boundingSphere = outline.boundingSphere.clone()
        rig.add(m)
        slots.push(m)
      } else {
        slots[i].geometry = g
        slots[i].material = material
      }
    }
  }
  return { select, outline }
}
export const modelCredits = [...assets.credits, opCredit, sheriffCredit, ...chamber.credits]
