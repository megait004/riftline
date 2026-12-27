import { abilityDamage, ultCost, TOUR } from './abilities.js'
import { V } from './mesh.js'
import { elevation } from './arena.js'
import { guns, shotSpec, damageAt } from './gun-stats.js'
import { points } from './deathmatch.js'
import { publish } from './api.js'

const $ = (id) => document.getElementById(id)
const spawn = points[0]
const respawn = 0.55
const count = 4

// Local practice session: dummies on the arena's known standing spots, endless
// magazines and a live trace of where the last burst landed.
export class Range {
  constructor(game) {
    this.game = game
    this.practice = true
    game.power.stock.points = ultCost
    this.tick = 0
    this.finished = false
    this.me = {
      id: 0,
      name: 'Bạn',
      agent: game.agent,
      gun: game.gun,
      life: 1,
      kills: 0,
      deaths: 0,
      hp: 150,
      shield: 0,
      pos: game.p,
      yaw: game.yaw,
      pitch: game.pitch,
      crouch: game.crouch,
      vx: 0,
      vz: 0,
    }
    this.stats = { hits: 0, head: 0, streak: 0, best: 0 }
    this.metrics = { received: 0, sent: 0, skipped: 0, buffered: 0, rtt: 0 }
    this.marks = []
    this.errors = []
    game.prepare()
    // The range owns the arena: a previous match or the test fixture may have
    // left avatars behind, and their slots are needed for the dummies.
    game.rivals.length = 0
    for (const slot of game.pool) slot.busy = slot.m.root.visible = false
    this.targets = Array.from({ length: count }, (_, i) => this.add(i + 1))
    this.targets.forEach((p, i) => p && this.place(p, i + 1))
    this.players = [this.me, ...this.targets.filter(Boolean)]
    game.time = 540
    $('hud').classList.remove('deathmatch')
    $('hud').classList.add('practice')
    $('dmLife').hidden = true
    $('dmBoard').hidden = true
    $('feed').replaceChildren()
    $('range').hidden = false
  }
  add(id) {
    const slot = this.game.pool.find((o) => !o.busy)
    if (!slot) return null
    slot.busy = true
    slot.m.select(0)
    const p = {
      id,
      name: 'Bia ' + id,
      agent: 0,
      pos: V(),
      hp: 0,
      shield: 0,
      gun: 0,
      pitch: 0,
      crouch: 0,
      life: 0,
      kills: 0,
      deaths: 0,
      death: 0,
      wait: 0,
      strafe: 1,
      stun: 0,
      marked: 0,
      flash: 0,
      swing: 0,
      pace: 0,
      slot,
      m: slot.m,
    }
    this.game.rivals.push(p)
    return p
  }
  place(p, index) {
    const point = points[index % points.length]
    p.life++
    p.hp = 100
    p.death = 0
    p.wait = 0
    p.pos.copy(point)
    p.yaw = Math.atan2(spawn.x - point.x, spawn.z - point.z)
    const m = p.m
    m.root.visible = true
    m.rig.rotation.set(0, 0, 0)
    m.rig.position.set(0, 0, 0)
    m.body.rotation.set(0, 0, 0)
    m.root.rotation.y = p.yaw + Math.PI
    m.root.position.set(point.x, elevation(point.z), point.z)
    m.flare.visible = m.dazed.visible = false
    publish('respawn', { id: p.id, tick: this.tick, pos: p.pos.toArray() })
  }
  get blocked() {
    return false
  }
  emit(op, data) {
    if (op === 'equip')
      publish('equip', { id: 0, gun: data.gun, quick: data.quick === true, tick: this.tick })
    else if (op === 'power') publish('ability', { id: 0, key: data.key, tick: this.tick })
  }
  hide() {
    for (const p of this.targets) if (p) p.slot.busy = p.m.root.visible = false
    this.game.rivals = this.game.rivals.filter((p) => !this.targets.includes(p))
    $('hud').classList.remove('practice')
    $('range').hidden = true
  }
  shot(dir, part, end, gun, ads, burst = false) {
    const g = this.game
    publish('shot', { id: 0, gun, from: g.p.toArray(), dir: dir.toArray(), tick: this.tick, seen: 0 })
    if (!g.shotCount) {
      this.marks.length = 0
      this.errors.length = 0
    }
    this.errors.push([g.lastCone || 0, g.lastMove || 0])
    if (this.errors.length > 30) this.errors.shift()
    const spec = shotSpec(gun)
    const { target, part: hit, closest, retained } = g.trace(g.p, dir, g.rivals, spec)
    if (g.power.kit.damage(g.p, dir, closest, this.me.id, gun)) return
    if (!target) {
      this.stats.streak = 0
      if (this.marks.length < 40) this.marks.push(end.toArray())
      return
    }
    if ((gun === 2 || gun === 5) && closest > 2.18) return
    const dmg = spec
      ? damageAt(spec, hit, closest, retained)
      : gun === 2
        ? 75
        : gun === 5
          ? 100
          : abilityDamage(gun, hit, closest, burst)
    const dealt = Math.min(dmg, target.hp)
    this.stats.hits++
    if (hit === 'head') this.stats.head++
    this.stats.best = Math.max(this.stats.best, ++this.stats.streak)
    target.hp = Math.max(0, target.hp - dmg)
    g.confirmHit(target, hit === 'head', end, gun)
    publish('hit', {
      attacker: 0,
      victim: target.id,
      part: hit,
      gun,
      dmg: dealt,
      hp: target.hp,
      pos: end.toArray(),
      tick: this.tick,
    })
    if (target.hp) return
    target.wait = respawn
    target.deaths++
    this.me.kills++
    if (gun === TOUR) g.power.kit.slowAt(target.pos)
    g.power.credit(true, gun, burst)
    publish('kill', {
      attacker: 0,
      victim: target.id,
      part: hit,
      gun,
      tick: this.tick,
      kills: this.me.kills,
      deaths: target.deaths,
    })
  }
  step(dt) {
    const g = this.game
    this.tick++
    g.move(dt)
    Object.assign(this.me, {
      yaw: g.yaw,
      pitch: g.pitch,
      crouch: g.crouch,
      gun: g.gun,
      hp: g.hp,
      shield: g.armor,
    })
    for (const p of this.targets) {
      if (!p) continue
      if (!p.hp) {
        g.fall(p, dt)
        p.wait = Math.max(0, p.wait - dt)
        if (!p.wait) this.place(p, p.id)
        continue
      }
      p.marked = Math.max(0, p.marked - dt)
      p.stun = Math.max(0, p.stun - dt)
    }
    const ammo = g.ammo[g.gun]
    if (!ammo.mag) ammo.mag = guns[g.gun].size
    if (ammo.reserve < 40) ammo.reserve = 50
    if (this.tick % 24 === 0) this.draw(ammo)
    publish('tick', { tick: this.tick, time: g.time })
  }
  draw() {
    const g = this.game,
      c = $('rangePattern').getContext('2d'),
      w = c.canvas.width,
      r = w / 2 - 8
    c.clearRect(0, 0, w, w)
    const right = V(1, 0, 0).applyQuaternion(g.camera.quaternion),
      up = V(0, 1, 0).applyQuaternion(g.camera.quaternion)
    const rows = this.marks.map((m) => {
      const v = V(m[0] - g.p.x, m[1] - g.p.y, m[2] - g.p.z)
      return [v.dot(right), v.dot(up)]
    })
    const scale = Math.max(0.5, ...rows.flat().map(Math.abs)) * 1.12
    c.strokeStyle = '#79e7ff66'
    c.lineWidth = 1.2
    c.beginPath()
    rows.forEach(([x, y], i) =>
      i
        ? c.lineTo(w / 2 + (x / scale) * r, w / 2 - (y / scale) * r)
        : c.moveTo(w / 2 + (x / scale) * r, w / 2 - (y / scale) * r),
    )
    c.stroke()
    c.fillStyle = '#5bfae1'
    for (const [x, y] of rows) {
      c.beginPath()
      c.arc(w / 2 + (x / scale) * r, w / 2 - (y / scale) * r, 2.3, 0, Math.PI * 2)
      c.fill()
    }
    const s = this.stats
    $('rangeShots').textContent = g.stats.shots
    $('rangeHits').textContent = s.hits
    $('rangeHead').textContent = s.hits ? Math.round((s.head / s.hits) * 100) + '%' : '0%'
    $('rangeBest').textContent = s.best
    this.strip()
  }
  // One bar per shot: yellow is spray/recoil error, cyan on top is movement.
  strip() {
    const c = $('rangeError').getContext('2d'),
      w = c.canvas.width,
      h = c.canvas.height
    c.clearRect(0, 0, w, h)
    const shots = this.errors.slice(-30)
    const peak = Math.max(0, ...shots.map(([total]) => total))
    // Fixed steps keep a bar's height meaning the same thing across bursts.
    const top = [0.5, 1, 2, 3, 5, 8, 12, 20, 30, 45].find((step) => step >= peak) ?? 45
    c.fillStyle = '#79e7ff33'
    c.fillRect(0, h - 3, w, 1)
    for (let i = 0; i < shots.length; i++) {
      const [total, move] = shots[i],
        x = w - (shots.length - i) * 6 + 1,
        bar = ((h - 6) * total) / top,
        lift = ((h - 6) * move) / top
      c.fillStyle = '#ffd25a'
      c.fillRect(x, h - 3 - bar, 5, bar)
      c.fillStyle = '#5ce1e6'
      c.fillRect(x, h - 3 - bar, 5, lift)
    }
  }
  hud() {}
}
