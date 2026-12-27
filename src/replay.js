import { clamp } from './arena.js'
import { V } from './mesh.js'

const HZ = 128
const $ = (id) => document.getElementById(id)

// Plays one recorder session back into the live scene: the recorded camera and
// one avatar per other player, sampled between rows so it moves smoothly.
export function createReplay(getGame) {
  let data = null,
    cameras = [],
    tracks = new Map(),
    ghosts = [],
    me = 0,
    duration = 0,
    time = 0,
    speed = 1,
    playing = false,
    last = 0
  const camera = { i: 0 }

  const angle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k

  function frameAt(list, holder, tick) {
    let i = holder.i
    while (i < list.length - 2 && list[i + 1].tick <= tick) i++
    holder.i = i
    const a = list[i],
      b = list[i + 1] || a
    return { a, b, k: clamp((tick - a.tick) / Math.max(1, b.tick - a.tick), 0, 1) }
  }

  function apply() {
    const game = getGame(),
      tick = time * HZ
    const c = game.camera,
      frame = frameAt(cameras, camera, tick),
      a = frame.a,
      b = frame.b,
      k = frame.k
    c.position.set(
      a.pos_x + (b.pos_x - a.pos_x) * k,
      a.pos_y + (b.pos_y - a.pos_y) * k,
      a.pos_z + (b.pos_z - a.pos_z) * k,
    )
    c.rotation.set(a.pitch + (b.pitch - a.pitch) * k, angle(a.yaw, b.yaw, k), 0, 'YXZ')
    c.fov = a.fov + (b.fov - a.fov) * k
    c.aspect = a.aspect + (b.aspect - a.aspect) * k
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
    for (const ghost of ghosts) {
      const track = tracks.get(ghost.id)
      if (!track) continue
      const row = frameAt(track, ghost, tick),
        p = row.a,
        q = row.b,
        j = row.k,
        lerp = (key) => p[key] + (q[key] - p[key]) * j
      const crouch = lerp('duck_amount'),
        pitch = lerp('pitch'),
        m = ghost.m
      ghost.pos.set(lerp('pos_x'), lerp('pos_y'), lerp('pos_z'))
      m.root.visible = p.health > 0 || q.health > 0
      m.root.position.set(ghost.pos.x, ghost.pos.y - 1.63 + 0.51 * crouch, ghost.pos.z)
      m.root.rotation.y = angle(p.yaw, q.yaw, j) + Math.PI
      m.rig.scale.y = 1 - 0.31 * crouch
      m.body.rotation.x = -clamp(pitch * 0.6, -0.5, 0.5)
      const gun = p.active_weapon_id
      if (ghost.gun !== gun) m.equip((ghost.gun = gun))
    }
  }

  function sync() {
    if (!$('replayBar')) return
    $('replaySeek').value = duration ? Math.round((time / duration) * 1000) : 0
    $('replayClock').textContent = stamp(time) + ' / ' + stamp(duration)
    $('replayToggle').textContent = playing ? 'TẠM DỪNG' : 'PHÁT'
  }

  function stamp(seconds) {
    const s = Math.max(0, Math.round(seconds))
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
  }

  function start(next, options = {}) {
    stop()
    const game = getGame()
    data = next
    cameras = (next.cameras || []).slice().sort((a, b) => a.tick - b.tick)
    if (!cameras.length) throw new Error('bản ghi không có khung hình camera')
    me = next.me ?? next.session?.me ?? 0
    tracks = new Map()
    for (const row of next.states || []) {
      let list = tracks.get(row.player_id)
      if (!list) tracks.set(row.player_id, (list = []))
      if (!list.length || row.tick > list.at(-1).tick) list.push(row)
    }
    duration = cameras.at(-1).tick / HZ
    if (!game.pool.length) game.prepare()
    game.warmup()
    for (const slot of game.pool) slot.m.root.visible = false
    ghosts = []
    let slot = 0
    for (const id of tracks.keys()) {
      if (id === me || slot >= game.pool.length) continue
      const model = game.pool[slot++]
      model.m.root.visible = true
      ghosts.push({ id, m: model.m, pos: V(), gun: -1, i: 0 })
    }
    game.rivals = ghosts
    camera.i = 0
    speed = options.speed || 1
    time = clamp(options.t || 0, 0, duration)
    playing = options.playing !== false
    last = performance.now()
    $('replayBar').hidden = false
    $('replaySeek').value = 0
    apply()
    sync()
  }

  function seek(seconds) {
    if (!data) return
    time = clamp(seconds, 0, duration)
    for (const ghost of ghosts) ghost.i = 0
    camera.i = 0
    apply()
    draw()
    sync()
  }

  function draw() {
    const game = getGame()
    game.renderer.info.reset()
    game.visibility.draw(game.renderer, game.scene, game.camera, ghosts)
  }

  function tick(now = performance.now()) {
    if (!data) return
    const dt = Math.min(0.1, (now - last) / 1000)
    last = now
    if (playing) {
      time = Math.min(duration, time + dt * speed)
      if (time >= duration) playing = false
    }
    apply()
    draw()
    sync()
  }

  function stop() {
    if (!data) return
    data = null
    playing = false
    const game = getGame()
    for (const model of game.pool) model.m.root.visible = false
    game.rivals = []
    $('replayBar')?.setAttribute('hidden', '')
  }

  return {
    start,
    stop,
    seek,
    tick,
    toggle: () => (playing = data ? !playing : false),
    setSpeed: (value) => (speed = value > 0 ? value : 1),
    get time() {
      return time
    },
    get duration() {
      return duration
    },
    get playing() {
      return playing
    },
    get active() {
      return !!data
    },
  }
}
