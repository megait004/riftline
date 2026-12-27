import { Box3, BufferAttribute, FrontSide, Frustum, Matrix4, Vector3 } from 'three'
import { blocks } from './arena.js'

// Only main wall volumes that are also solid meshes. Never assume an arch,
// foliage, railing, decal or the gaps between crates are solid.
const walls = blocks
  .filter((b) => b.kind === 'hall' || b.kind === 'box' || b.kind === 'cargo')
  .map((b) => {
    const box = b.box.clone()
    box.min.y = b.lift
    return box.expandByScalar(-0.006)
  })

// Test the projection of a complete bounding box on one front face of
// an occluder. All four extremal rays per axis must fit on the same wall.
// The margins are intentional: ambiguous silhouettes stay in the draw.
function inside(eye, lo, hi, near, far, a, b) {
  return (
    eye + Math.min((lo - eye) * near, (lo - eye) * far) > a &&
    eye + Math.max((hi - eye) * near, (hi - eye) * far) < b
  )
}
export function occluded(eye, bounds) {
  const { x, y, z } = eye,
    { min: l, max: h } = bounds
  for (const { min: a, max: b } of walls) {
    let plane
    if (x < a.x && l.x > b.x) plane = a.x
    else if (x > b.x && h.x < a.x) plane = b.x
    else plane = null
    if (plane !== null) {
      const n = (plane - x) / (l.x - x),
        f = (plane - x) / (h.x - x)
      if (inside(z, l.z, h.z, n, f, a.z, b.z) && inside(y, l.y, h.y, n, f, a.y, b.y)) return true
    }
    if (z < a.z && l.z > b.z) plane = a.z
    else if (z > b.z && h.z < a.z) plane = b.z
    else continue
    const n = (plane - z) / (l.z - z),
      f = (plane - z) / (h.z - z)
    if (inside(x, l.x, h.x, n, f, a.x, b.x) && inside(y, l.y, h.y, n, f, a.y, b.y)) return true
  }
  return false
}

// A single immutable index buffer holds 16 conservative ground-view lists
// plus the complete mesh for shadows, sky views and airborne players.
// Drop a face only if every eye position in that cell is behind its plane.
// Vertices, UVs, winding, ordering and materials are left untouched.
const axisCells = 4,
  cellSize = 12
function viewCell(p) {
  if (p.y < 0.9 || p.y > 3.15 || Math.abs(p.x) >= 24 || Math.abs(p.z) >= 24) return 0
  return 1 + Math.floor((p.x + 24) / cellSize) + axisCells * Math.floor((p.z + 24) / cellSize)
}
function buildRanges(mesh) {
  const geo = mesh.geometry
  if (
    !geo.index ||
    geo.index.count < 1500 ||
    mesh.material.side !== FrontSide ||
    geo.groups.length ||
    mesh.matrixAutoUpdate
  )
    return null
  const source = geo.index.array
  const all = new source.constructor(source.length * (1 + axisCells ** 2))
  all.set(source)
  const ranges = [{ start: 0, count: source.length }]
  const planes = new Float64Array((source.length / 3) * 3)
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3()
  const pos = geo.attributes.position
  for (let j = 0; j < source.length; j += 3) {
    a.fromBufferAttribute(pos, source[j]).applyMatrix4(mesh.matrixWorld)
    b.fromBufferAttribute(pos, source[j + 1])
      .applyMatrix4(mesh.matrixWorld)
      .sub(a)
    c.fromBufferAttribute(pos, source[j + 2])
      .applyMatrix4(mesh.matrixWorld)
      .sub(a)
    b.cross(c).normalize()
    planes[j] = b.x
    planes[j + 1] = b.z
    // Maximize the facing dot product over all corners at once.
    planes[j + 2] =
      -a.dot(b) + (b.y > 0 ? 3.15 : 0.9) * b.y + cellSize * 0.5 * (Math.abs(b.x) + Math.abs(b.z)) + 0.015
  }
  let at = source.length
  for (let cell = 0; cell < axisCells ** 2; cell++) {
    const x = ((cell % axisCells) + 0.5) * cellSize - 24,
      z = (Math.floor(cell / axisCells) + 0.5) * cellSize - 24,
      start = at
    for (let j = 0; j < source.length; j += 3) {
      if (x * planes[j] + z * planes[j + 1] + planes[j + 2] < 0) continue
      all[at++] = source[j]
      all[at++] = source[j + 1]
      all[at++] = source[j + 2]
    }
    ranges.push({ start, count: at - start })
  }
  geo.setIndex(new BufferAttribute(all.slice(0, at), 1))
  geo.setDrawRange(0, source.length)
  return ranges
}

// Run after scene construction, before players or effects are added.
// A bounding box is much tighter than a sphere for long walls and roofs.
export class ArenaVisibility {
  constructor(scene) {
    this.tiles = []
    this.skipped = []
    this.matrix = new Matrix4()
    this.frustum = new Frustum()
    this.actor = new Box3(new Vector3(), new Vector3())
    scene.updateMatrixWorld(true)
    scene.traverseVisible((o) => {
      if (!o.isMesh || !o.frustumCulled || o.material.transparent) return
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox()
      this.tiles.push({
        mesh: o,
        ranges: buildRanges(o),
        box: o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),
      })
    })
  }
  draw(renderer, scene, camera, rivals, power) {
    const smoke = power?.prepareSmoke(camera.position)
    // Shadow maps include casters outside the current perspective.
    const shadow = renderer.shadowMap.enabled && renderer.shadowMap.needsUpdate
    const cell = shadow ? 0 : viewCell(camera.position)
    const { frustum, skipped, actor } = this
    frustum.setFromProjectionMatrix(
      this.matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    for (const { box, mesh, ranges } of this.tiles) {
      if (ranges) {
        const range = ranges[cell]
        mesh.geometry.setDrawRange(range.start, range.count)
      }
      if (shadow) continue
      if (!mesh.visible) continue
      // No geometry entirely beyond the exit surface can be seen from inside.
      if (
        (smoke && box.distanceToPoint(smoke.position) > smoke.scale.x) ||
        !frustum.intersectsBox(box) ||
        occluded(camera.position, box)
      ) {
        mesh.visible = false
        skipped.push(mesh)
      }
    }
    for (const p of rivals) {
      const root = p.m.root
      if (!root.visible) continue
      // Hide the entire rig across a boundary, including protruding weapons
      // and outlines. Never change the simulation, collision or hitboxes.
      if (power?.separated(camera.position, p.pos)) {
        root.visible = false
        skipped.push(root)
        continue
      }
      if (shadow || !p.hp || p.aura || p.wind || p.rush) continue
      const { x, y, z } = root.position
      // Include the animated limbs, the longest weapon, its muzzle flash,
      // the overhead stun marker and ground indicator.
      actor.min.set(x - 1.7, y - 0.35, z - 1.7)
      actor.max.set(x + 1.7, y + 2.65, z + 1.7)
      if (!frustum.intersectsBox(actor) || occluded(camera.position, actor)) {
        root.visible = false
        skipped.push(root)
      }
    }
    try {
      renderer.render(scene, camera)
    } finally {
      for (const o of skipped) o.visible = true
      if (cell)
        for (const { mesh, ranges } of this.tiles) if (ranges) mesh.geometry.setDrawRange(0, ranges[0].count)
      skipped.length = 0
    }
  }
}
