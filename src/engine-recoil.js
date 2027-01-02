// Độ giật lấy từ dữ liệu thật của game (ValEngine đọc từ VALORANT đang cài):
// valor-engine/guns.json, sinh bằng tools/engine-stats.mjs.
// Mỗi đường cong là các bộ 5 số (kiểu, t, giá trị, tiếp tuyến ra, tiếp tuyến vào),
// giống curveValue() trong src/game/weapons/weapon_stats.cpp của ValEngine.
import ground from '../valor-engine/guns.json'

export const DEG = Math.PI / 180
export const GUN_KEY = { 0: 'Vandal', 1: 'Sheriff', 3: 'Operator' }
const gun = (id) => ground.guns[GUN_KEY[id]]

export function curve(points, t, missing = 0) {
  const n = Math.floor(points.length / 5)
  if (!n) return missing
  const at = (i) => points.slice(i * 5, i * 5 + 5)
  if (t <= at(0)[1]) return at(0)[2]
  if (t >= at(n - 1)[1]) return at(n - 1)[2]
  let i = 0
  while (t >= at(i + 1)[1]) i++
  const a = at(i),
    b = at(i + 1),
    d = b[1] - a[1],
    x = (t - a[1]) / d
  if (a[0] === 1) return a[2]
  if (a[0] === 0) return a[2] + (b[2] - a[2]) * x
  const x2 = x * x,
    x3 = x2 * x
  return (
    (2 * x3 - 3 * x2 + 1) * a[2] +
    (x3 - 2 * x2 + x) * a[4] * d +
    (3 * x2 - 2 * x3) * b[2] +
    (x3 - x2) * b[3] * d
  )
}

// Độ cao/thấp luỹ kế của viên thứ n (1..băng), đơn vị độ.
export const recoilAt = (id, n) => ({
  pitch: curve(gun(id).vertical ?? [], n),
  yaw: curve(gun(id).lateral ?? [], n),
})

// Vandal đổi bên sau mỗi troca.balas viên. Cú đổi kéo dài troca.tempo giây
// (0,6 s ~ gần 6 viên), giống sideNow() trong recoil.cpp, nên không có cú giật ngang.
function side(id, n) {
  const g = gun(id)
  const every = g['troca.balas']?.[0] ?? 0
  if (!every) return 1
  const blend = (g['troca.tempo']?.[0] ?? 0) * (g.cadencia?.[0] ?? 0) || every
  const group = Math.floor((n - 1) / every)
  const from = group % 2 ? -1 : 1
  const to = -from
  const x = Math.min(1, ((n - 1) % every) / blend)
  return from + (to - from) * (1 - (1 - x) * (1 - x))
}

// Độ lệch thêm vào camera của một viên, radian: [yaw, pitch].
export function step(id, n, ads = false) {
  const s = side(id, n)
  const before = side(id, n - 1)
  const pitch = recoilAt(id, n).pitch - recoilAt(id, n - 1).pitch
  const yaw = recoilAt(id, n).yaw * s - recoilAt(id, n - 1).yaw * before
  return [yaw * DEG * (ads ? 0.7 : 1), pitch * DEG * (ads ? 0.7 : 1)]
}

// Số giây để độ giật trở về 0 sau khi ngừng bắn (volta/voltaFixa).
export function returnTime(id, n) {
  const g = gun(id)
  return curve(g.volta ?? [], n, g.voltaFixa?.[0] ?? 0)
}

// Độ tản (độ) của viên thứ n, gồm cả hệ số theo trạng thái và theo tốc chạy.
export function errorAt(id, n, state = {}) {
  const g = gun(id)
  const e = g.erro
  if (!e?.length) return 0
  let v = curve(e, n)
  const estado = g['erro.estado'] ?? [1, 1, 1, 1]
  const walk = estado[0] ?? 1,
    run = estado[1] ?? 1,
    air = estado[2] ?? 1
  if (state.aiming) {
    const mira = g['erro.mira'] ?? [1, 1, 1, 1],
      soma = g['erro.miraSoma'] ?? [0, 0, 0, 0]
    v = Math.max(0, v * mira[0] + soma[0])
  }
  const crouch = g['erro.estado']?.[3] ?? 1
  v *= state.crouch >= 0.5 ? crouch : state.speed >= 0.6 ? run : walk
  if (!state.onGround) v += air - 1
  return Math.max(0, v)
}
