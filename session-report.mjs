// Reads a session saved from window.riftline.record().save() and prints aim
// stats: trigger pulls, hit groups, damage, aim error at hit time, vertical
// bias and idle crosshair placement.
import { readFile } from 'node:fs/promises'

const file = process.argv[2]
if (!file) {
  console.error('usage: bun session-report.mjs <riftline-session.json>')
  process.exit(1)
}
const { session, states, actions, cameras, events, me } = JSON.parse(await readFile(file, 'utf8'))
const rad = 180 / Math.PI
const forward = (yaw, pitch) => [
  -Math.sin(yaw) * Math.cos(pitch),
  Math.sin(pitch),
  -Math.cos(yaw) * Math.cos(pitch),
]
const angle = (a, b) => {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  return Math.acos(dot) * rad
}
const mean = (list) => (list.length ? list.reduce((s, n) => s + n, 0) / list.length : 0)
const median = (list) => {
  if (!list.length) return 0
  const sorted = [...list].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}
const fixed = (n) => n.toFixed(2)

const camera = cameras
const rows = new Map()
for (const s of states) {
  let row = rows.get(s.tick)
  if (!row) rows.set(s.tick, (row = new Map()))
  row.set(s.player_id, s)
}
const ticks = [...rows.keys()].sort((a, b) => a - b)
function cameraAt(time) {
  let best = camera[0] ?? null
  for (const c of camera) {
    if (c.tick > time) break
    best = c
  }
  return best
}
const nearestRow = (time) => {
  const tick = ticks.find((t) => t >= time)
  return tick == null ? null : rows.get(tick)
}
const dirTo = (from, to) => {
  const d = [to[0] - from[0], to[1] - from[1], to[2] - from[2]]
  const n = Math.hypot(...d) || 1
  return [d[0] / n, d[1] / n, d[2] / n]
}

const pulls = []
actions.forEach((a, i) => {
  if (a.fire && !(actions[i - 1]?.fire)) pulls.push(a.tick)
})
const hurt = events.filter((e) => e.event === 'player_hurt')
const deaths = events.filter((e) => e.event === 'player_death')
const head = hurt.filter((e) => e.headshot)
const parts = {}
for (const e of hurt) parts[e.hitgroup] = (parts[e.hitgroup] || 0) + 1

const errors = []
const vertical = []
for (const e of hurt) {
  const cam = cameraAt(e.tick)
  const victim = rows.get(e.tick)?.get(e.player_id) ?? nearestRow(e.tick)?.get(e.player_id)
  if (!cam || !victim) continue
  const fwd = forward(cam.yaw, cam.pitch)
  const target = [victim.pos_x, victim.pos_y, victim.pos_z]
  const aim = dirTo([cam.pos_x, cam.pos_y, cam.pos_z], target)
  errors.push(angle(fwd, aim))
  vertical.push((fwd[1] - aim[1]) * rad)
}
const idle = []
for (const c of cameras) {
  const row = rows.get(c.tick)
  if (!row) continue
  const fwd = forward(c.yaw, c.pitch)
  let near = Infinity
  for (const [id, s] of row) {
    if (id === me || !s.player_alive) continue
    near = Math.min(near, angle(fwd, dirTo([c.pos_x, c.pos_y, c.pos_z], [s.pos_x, s.pos_y, s.pos_z])))
  }
  if (near < 90) idle.push(near)
}
const seconds = session.ticks / session.hz
console.log(`Session  ${session.mode} · ${session.map} · ${session.hz} Hz · ${fixed(seconds)} s`)
console.log(`Chuột    ${pulls.length} lần bóp cò · ${hurt.length} phát trúng · ${head.length} đầu (${hurt.length ? Math.round((head.length / hurt.length) * 100) : 0}%)`)
console.log(`Sát thương ${hurt.reduce((s, e) => s + e.dmg_health, 0)} · ${deaths.length} hạ gục`)
console.log(`Vùng     ${Object.entries(parts).map(([k, n]) => k + ' ' + n).join(' · ') || '—'}`)
console.log(`Lệch tâm khi trúng  ${fixed(mean(errors))}° (trung vị ${fixed(median(errors))}°)`)
console.log(`Thiên lệch dọc      ${fixed(mean(vertical))}° ${mean(vertical) > 0.05 ? '(ngắm cao)' : mean(vertical) < -0.05 ? '(ngắm thấp)' : '(cân)'}`)
console.log(`Đặt tâm khi rảnh    ${fixed(mean(idle))}° tới địch gần nhất`)
