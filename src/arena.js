import { Vector3, Box3, Ray } from 'three'
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n))
export const spawn = [0, 19]
export const blocks = []
function add(x, z, w, d, h, kind, paint) {
  blocks.push({
    x,
    z,
    w,
    d,
    h,
    kind,
    paint,
    box: new Box3(new Vector3(x - w / 2, 0, z - d / 2), new Vector3(x + w / 2, h, z + d / 2)),
  })
}
// The quays enclose a central street with staggered flank entrances.
for (const k of [-1, 1]) {
  add(0, k * 24, 44, 2, 1.5, 'rail')
  add(k * 22, 0, 2, 46, 1.5, 'rail')
  add(k * 19.15, -10.8, 3.7, 6, 5.7, 'hall', 'coral')
  add(k * 19.65, 11, 2.7, 9, 4.35, 'hall', 'blue')
  add(k * 10.1, 0, 5.6, k === 1 ? 8.4 : 7, k === 1 ? 6 : 5.3, 'hall', k === 1 ? 'blue' : 'coral')
  add(k * 7.1, -12.7, 4.8, 4.6, k === 1 ? 5.5 : 4.6, 'hall', 'ochre')
  add(k * 14.7, -7.3, 3.2, 2.9, 2.3, 'box')
  add(k * 14.5, 4.45, 2.35, 2.4, 2.08, 'box')
  add(k * 16, -0.45, 2.1, 3.6, 2.15, 'planter')
  add(k * 13.5, 17.8, 3.6, 3.15, 2.42, 'cargo')
  add(k * 10.9, -19.7, 3.2, 2.7, 1.98, 'planter')
  add(k * 5.1, -21.25, 4.5, 3.5, 5.4, 'hall', 'blue')
}
add(-8.1, 10.75, 8.2, 4.7, 6.05, 'hall', 'ochre')
add(9.1, 10.65, 7.4, 5.05, 5.17, 'hall', 'coral')
add(4.43, 11.77, 2.04, 2.6, 1.97, 'box')
add(-4.08, 3.4, 3.73, 3.14, 2.1, 'cargo')
add(3.92, -3.9, 3.93, 3.52, 2.25, 'planter')
add(-4, -5.5, 2.75, 2.2, 1.82, 'box')
add(-2.95, -14.1, 3.4, 2.7, 2.12, 'cargo')
add(-7.12, 19.6, 3.1, 2.1, 1.85, 'planter')
add(7.5, 19.8, 3.2, 2.6, 2.18, 'cargo')
// Both sets of stone stairs rise to the same landing. Use the individual
// treads for collision rays and the matching incline for smooth foot travel.
export const risers = Array.from({ length: 5 }, (_, i) => ({
  extent: 8.05 - i * 0.42,
  height: 0.135 * (i + 1),
}))
export function elevation(z) {
  return clamp(((8.26 - Math.abs(z)) * 0.135) / 0.42, 0, 0.675)
}
const collision = blocks.slice()
for (const block of blocks) {
  block.lift = Math.abs(block.z) < 5.9 && block.kind !== 'rail' ? 0.675 : 0
  block.box.max.y += block.lift
}
for (const { extent, height } of risers)
  collision.push({
    box: new Box3(new Vector3(-21, 0, -extent), new Vector3(21, height, extent)),
    kind: 'ground',
  })
// Slice the two vaulted openings along the same cubic curve as the mesh.
for (const [z, center] of [
  [10.72, 0.7],
  [-12.7, 0],
]) {
  const point = (t) => {
    const u = 1 - t
    return [
      4.7 * (3 * u * u * t * 0.52 + t * t * t) + 3 * u * t * t * 4.52,
      5.48 * u * u * (u + 3 * t) + 3 * 4.73 * u * t * t + 3.08 * t * t * t,
    ]
  }
  for (let i = 0; i < 12; i++) {
    const left = point(i / 12)[0],
      right = point((i + 1) / 12)[0],
      y = point((i + 0.5) / 12)[1]
    for (const sign of [1, -1]) {
      const min = center + (sign === 1 ? left : -right),
        max = center + (sign === 1 ? right : -left)
      collision.push({
        box: new Box3(new Vector3(min, y, z - 0.64), new Vector3(max, 6.8, z + 0.64)),
        kind: 'hall',
      })
    }
  }
}
// The painted top is at box.max.y, including the raised central landing.
const crates = blocks.filter((b) => b.kind === 'box' || b.kind === 'cargo')
export const BODY_RADIUS = 0.39
function overlaps(x, z, box, r) {
  const dx = x - clamp(x, box.min.x, box.max.x)
  const dz = z - clamp(z, box.min.z, box.max.z)
  return dx * dx + dz * dz < r * r - 1e-7
}
// Only a surface already below the player's feet may support them.
export function floorAt(x, z, feet = Infinity, r = BODY_RADIUS) {
  let height = elevation(z)
  for (const { box } of crates) {
    if (box.max.y <= feet + 0.00001 && box.max.y > height && overlaps(x, z, box, r)) height = box.max.y
  }
  return height
}
export function walk(p, dx, dz, r = BODY_RADIUS, feet = 0) {
  if (!dx && !dz) return
  // Substeps keep dash and low-frame-rate movement inside the arena.
  const n = Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / 0.19) || 1
  for (let i = 0; i < n; i++) {
    p.x += dx / n
    p.z += dz / n
    for (const { box: b, kind } of blocks) {
      if ((kind === 'box' || kind === 'cargo') && feet + 0.00001 >= b.max.y) continue
      if (p.x <= b.min.x - r || p.x >= b.max.x + r || p.z <= b.min.z - r || p.z >= b.max.z + r) continue
      const qx = p.x - clamp(p.x, b.min.x, b.max.x),
        qz = p.z - clamp(p.z, b.min.z, b.max.z)
      const dist = qx * qx + qz * qz
      if (dist < r * r && dist > 0) {
        let push = r / Math.sqrt(dist) - 1
        p.x += qx * push
        p.z += qz * push
      }
    }
  }
}
const ray = new Ray(),
  hit = new Vector3()
export function obstacle(origin, dir, max = 110, surface) {
  ray.set(origin, dir)
  let d = dir.y < 0 ? Math.min(max, -origin.y / dir.y) : max
  const top = origin.y + dir.y * d
  const minY = Math.min(origin.y, top),
    maxY = Math.max(origin.y, top)
  for (const block of collision)
    if (block.box.min.y <= maxY && block.box.max.y >= minY && ray.intersectBox(block.box, hit)) {
      const distance = hit.distanceTo(origin)
      if (distance >= d) continue
      d = distance
      if (surface) {
        const { box, kind } = block
        surface.kind = kind
        surface.box = box
        const n = surface.normal
        n.set(0, Math.abs(hit.y - box.min.y) < 1e-5 ? -1 : 1, 0)
        for (const axis of ['x', 'z']) {
          if (Math.abs(hit[axis] - box.min[axis]) < 0.0001) n.set(0, 0, 0)[axis] = -1
          if (Math.abs(hit[axis] - box.max[axis]) < 0.0001) n.set(0, 0, 0)[axis] = 1
        }
      }
    }
  return d
}
const sight = new Vector3()
export function visible(a, b) {
  sight.subVectors(b, a)
  const range = sight.length()
  return range < 0.001 || obstacle(a, sight.normalize(), range) >= range - 0.001
}
const charts = new WeakMap()
function chart(canvas) {
  const c = canvas.getContext('2d'),
    w = canvas.width
  c.setTransform(w / 50, 0, 0, w / 50, w / 2, w / 2)
  c.clearRect(-32, -32, 64, 64)
  const small = canvas.id === 'radar'
  if (small) c.setTransform(w / 66, 0, 0, w / 66, w / 2, w / 2)
  c.fillStyle = small ? '#d6d8d4b6' : '#04162585'
  c.fillRect(-22, -24, 44, 48)
  if (small) {
    c.fillStyle = '#fffce6a8'
    for (const step of risers) for (const sign of [-1, 1]) c.fillRect(-3.3, sign * step.extent, 6.6, 0.14)
  }
  c.strokeStyle = '#c8f7ff29'
  c.lineWidth = 0.075
  if (!small)
    for (let i = -20; i <= 20; i += 5) {
      c.beginPath()
      c.moveTo(i, -24)
      c.lineTo(i, 24)
      c.moveTo(-22, i)
      c.lineTo(22, i)
      c.stroke()
    }
  for (let { x, z, w, d, kind } of blocks) {
    c.fillStyle = small
      ? kind === 'hall'
        ? '#17212ce6'
        : kind === 'rail'
          ? '#e4e6dfaa'
          : '#56616ba3'
      : kind === 'hall'
        ? '#516377'
        : '#39566a'
    c.fillRect(x - w / 2, z - d / 2, w, d)
    c.strokeStyle = small ? '#fffff4ea' : '#a3c3d5'
    c.lineWidth = 0.17
    c.strokeRect(x - w / 2, z - d / 2, w, d)
  }
  c.fillStyle = '#faf9e7'
  c.font = 'bold 2.6px Arial'
  c.textAlign = 'center'
  c.fillText('A', -8.1, 11.66)
  c.fillText('B', 9.1, 11.56)
}
export function drawMap(canvas, player, rivals, kit) {
  let layer = charts.get(canvas)
  if (!layer || layer.width !== canvas.width) {
    layer = canvas.cloneNode(false)
    chart(layer)
    charts.set(canvas, layer)
  }
  const c = canvas.getContext('2d'),
    w = canvas.width,
    small = canvas.id === 'radar',
    u = small ? 66 : 50
  c.resetTransform()
  c.clearRect(0, 0, w, w)
  c.translate(w / 2, w / 2)
  if (small) c.rotate(player.yaw)
  c.drawImage(layer, -w / 2, -w / 2)
  c.scale(w / u, w / u)
  if (kit?.devices.size)
    for (const d of kit.devices.values()) {
      if (d.id !== kit.owner) continue
      c.strokeStyle = '#1b1a30'
      c.lineWidth = 0.34
      c.fillStyle = d.type === 'c' ? '#fff388' : '#50ecff'
      c.beginPath()
      c.arc(d.p.x, d.p.z, 1.16, 0, 2 * Math.PI)
      c.fill()
      c.stroke()
      if (d.type === 'e') {
        c.strokeStyle = '#ffcf76ba'
        c.lineWidth = 0.19
        c.beginPath()
        c.arc(d.p.x, d.p.z, 18, 0, 2 * Math.PI)
        c.stroke()
      }
    }
  c.fillStyle = '#ff5751'
  c.strokeStyle = '#ffcbc1'
  c.lineWidth = 0.2
  for (const { x, z } of rivals) {
    c.save()
    c.translate(x, z)
    c.rotate(0.785)
    c.fillRect(-0.8, -0.8, 1.6, 1.6)
    c.strokeRect(-0.8, -0.8, 1.6, 1.6)
    c.restore()
  }
  c.save()
  c.translate(player.x, player.z)
  c.rotate(-player.yaw)
  c.beginPath()
  c.moveTo(0, 0)
  c.arc(0, 0, small ? 12 : 7, -2.28, -0.86)
  c.closePath()
  c.fillStyle = small ? '#ffffff62' : '#61ffe052'
  c.fill()
  c.beginPath()
  if (small) {
    c.arc(0, 0, 1.55, 0, 2 * Math.PI)
    c.fillStyle = '#153541'
    c.fill()
    c.strokeStyle = '#fff'
    c.lineWidth = 0.25
    c.stroke()
    c.beginPath()
  }
  c.moveTo(0, small ? -2.45 : -1.7)
  c.lineTo(1.2, 1.3)
  c.lineTo(0, 0.8)
  c.lineTo(-1.2, 1.3)
  c.closePath()
  c.fillStyle = '#5bffe1'
  c.fill()
  c.restore()
}

// Only bullets may pass through cover. Sight, movement and
// ability rays still use obstacle(). Cost is the actual chord through a box.
const materialCost = { box: 1, cargo: 1.45 }
export function throughCover(origin, dir, limit, surface, penetration) {
  const budget = penetration === 'high' ? 4.2 : 2.6
  let spent = 0,
    distance = 0
  const cursor = origin.clone()
  while (distance < limit) {
    surface.box = null
    surface.kind = 'ground'
    surface.normal.set(0, 1, 0)
    const hit = distance + obstacle(cursor, dir, limit - distance, surface)
    const cost = materialCost[surface.kind]
    if (!cost || !penetration || hit >= limit)
      return { distance: Math.min(hit, limit), retained: 1 - (0.7 * spent) / budget }
    const { box } = surface
    let exit = Infinity
    for (const axis of ['x', 'y', 'z']) {
      const v = dir[axis]
      if (Math.abs(v) < 1e-9) continue
      exit = Math.min(exit, ((v > 0 ? box.max : box.min)[axis] - origin[axis]) / v)
    }
    const thickness = exit - hit
    if (thickness <= 0.00001 || exit >= limit || spent + cost * thickness > budget + 0.00001)
      return { distance: hit, retained: 1 - (0.7 * spent) / budget }
    spent += cost * thickness
    distance = exit + 0.0001
    cursor.copy(origin).addScaledVector(dir, distance)
  }
  return { distance: limit, retained: 1 - (0.7 * spent) / budget }
}
