import { keyLabel } from './keymap.js'
import { Deathmatch, DM_BOTS } from './deathmatch.js'
import { OP, OP_HIT, opStats, opDamage, scopeStrength } from './operator.js'
import { movePlayer } from './movement.js'
import { gaitRate, gunMotion, inspectDuration, inspectGun, setViewFov, settleSway } from './viewmodel.js'
import { Powers } from './powers.js'
import { Resolution } from './resolution.js'
import { blade, wield } from './blade.js'
import * as T from 'three'
import { V } from './mesh.js'
import { Effects, halo } from './impact.js'
import {
  elevation,
  clamp,
  spawn,
  nests,
  walk,
  obstacle,
  visible,
  field,
  nextPoint,
  drawMap,
} from './arena.js'
import { harbor } from './harbor.js'
import { robot } from './models.js'
import { outlineMaterial, updateOutlines } from './outline.js'
import { weapon, manipulate } from './weapons.js'
import { arms } from './arms.js'
import { fx } from './sound.js'
import { Flashbang, resetSight, evade } from './flash.js'

const $ = (id) => document.getElementById(id),
  lerp = T.MathUtils.lerp
const guns = [
  { name: 'GAIA', size: 25, stock: 75, rate: 0.104, reload: 1.75, damage: 39, recoil: 0.0095 },
  { name: 'LYNX-12', size: 12, stock: 36, rate: 0.209, reload: 1.28, damage: 32, recoil: 0.021 },
  { name: 'PRIME', size: 1, stock: 0, rate: 0.48, reload: 1, damage: 75, recoil: 0 },
  opStats,
]
const profiles = [
  { delay: 1.32, accuracy: 0.25, speed: 2.38, damage: 10, pause: 1.6 },
  { delay: 0.91, accuracy: 0.36, speed: 3.04, damage: 13, pause: 1.23 },
  { delay: 0.58, accuracy: 0.52, speed: 3.62, damage: 16, pause: 1.02 },
]
const random = (a, b) => lerp(a, b, Math.random())
const formations = [
  nests,
  [
    [-1.88, -6.6],
    [-16, -12],
    [12, -12],
    [0.65, -16],
  ],
  [
    [0.8, -8],
    [-12, -11],
    [17, -17],
    [-10.4, -15.75],
  ],
  [
    [2, -9],
    [-18, -18],
    [13, -10],
    [-0.7, -14],
  ],
  [
    [-1, -7],
    [-13, -11],
    [16, -11],
    [9, -16],
  ],
]
const up = V(0, 1, 0)
function length(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z)
}
function countdown(t) {
  return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')
}

export class Match {
  constructor(options, finish) {
    this.options = options
    this.finish = finish
    this.renderer = new T.WebGLRenderer({
      canvas: $('gl'),
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    })
    this.resolution = new Resolution(this.renderer)
    this.renderer.autoClear = false
    this.renderer.info.autoReset = false
    this.renderer.shadowMap.type = T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.scene = new T.Scene()
    this.scene.background = new T.Color(0x9ad2ee)
    this.sun = harbor(this.scene)
    this.camera = new T.PerspectiveCamera(72, 1, 0.035, 220)
    this.view = new T.Scene()
    this.hands = new T.PerspectiveCamera(58, 1, 0.015, 4)
    this.view.add(new T.HemisphereLight(0xe6feff, 0xb7bddf, 1.56))
    const sun = new T.DirectionalLight(0xfff1d5, 2)
    sun.position.set(-1, 3, 0.4)
    const rim = new T.DirectionalLight(0x90dafa, 1.35)
    rim.position.set(2, 1, -3)
    this.view.add(sun, rim)
    this.gunArms = new T.Group()
    this.view.add(this.gunArms)
    this.grasp = arms(this.gunArms)
    this.models = guns.map((_, i) => (i === 2 ? blade(this.view) : weapon(this.view, i)))
    this.border = outlineMaterial()
    this.pool = nests.map((_, i) => ({ id: i, m: robot(this.scene, i, this.border), pos: V() }))
    this.bots = this.pool
    this.effects = new Effects(this.scene, this.view)
    this.nade = new Flashbang(this)
    this.power = new Powers(this)
    for (const gun of this.models) {
      gun.glare = halo(gun.flash, 0xff9b40, 0.48)
      gun.glare.position.z = -0.062
    }
    this.flanks = [null, field(-13, 10), field(14, 11), null]
    this.p = V()
    this.lastHud = {}
    this.clearControls()
    this.resize()
  }
  resize() {
    const q = this.options.quality
    const aspect = innerWidth / innerHeight
    this.resolution.resize(q, innerWidth, innerHeight, devicePixelRatio)
    this.renderer.shadowMap.enabled = q > 0
    this.renderer.shadowMap.type = q === 3 ? T.BasicShadowMap : T.PCFShadowMap
    this.renderer.shadowMap.needsUpdate = true
    this.camera.aspect = this.hands.aspect = aspect
    this.hands.updateProjectionMatrix()
    this.camera.updateProjectionMatrix()
    this.optionsQuality = q
  }
  warmup() {
    if (this.ready) return
    // Exercise the actual color / texture / instancing variants once. A small
    // viewport keeps the work off the first trigger pull, swap and flash.
    const r = this.renderer,
      hidden = [],
      culled = [],
      viewport = r.getViewport(new T.Vector4())
    for (const scene of [this.scene, this.view])
      scene.traverse((o) => {
        if (!o.visible) {
          hidden.push(o)
          o.visible = true
        }
        if (o.frustumCulled) {
          culled.push(o)
          o.frustumCulled = false
        }
      })
    this.effects.streaks.count = this.effects.scars.count = 1
    r.setViewport(0, 0, 2, 2)
    r.shadowMap.needsUpdate = false
    try {
      r.render(this.scene, this.camera)
      r.render(this.view, this.hands)
      this.ready = true
    } finally {
      r.shadowMap.needsUpdate = true
      r.setViewport(viewport)
      for (const o of hidden) o.visible = false
      for (const o of culled) o.frustumCulled = true
      this.effects.streaks.count = this.effects.scars.count = 0
    }
  }
  cancelInspect() {
    this.inspectGun = this.inspectKnife = 0
    fx.stopInspect()
  }
  clearControls() {
    this.cancelInspect()
    this.keys = new Set()
    this.fire = this.zoom = false
    this.buffered = false
    this.stick = { x: 0, y: 0 }
  }
  start(duel = null, deathmatch = false) {
    this.primary = this.options.primary === OP ? OP : 0
    this.dm?.hide()
    const freeForAll = deathmatch && !duel
    const count = freeForAll ? DM_BOTS : nests.length
    while (this.pool.length < count) {
      const i = this.pool.length
      this.pool.push({ id: i, m: robot(this.scene, i, this.border), pos: V() })
    }
    this.bots = this.pool.slice(0, count)
    this.dm = freeForAll ? (this.dmMode ??= new Deathmatch(this)) : null
    for (let i = count; i < this.pool.length; i++) this.pool[i].m.root.visible = false
    $('hud').classList.toggle('deathmatch', !!this.dm)
    $('hud').classList.remove('respawning')
    this.agent = this.options.agent || 0
    $('wind').classList.toggle('neon', !!this.agent)
    this.duel = duel
    if (duel && !this.incoming) this.incoming = new Flashbang(this)
    $('hud').classList.toggle('dueling', !!duel)
    $('countIn').textContent = ''
    $('dazzle').style.opacity = 0
    this.wins = this.losses = 0
    this.profile = profiles[this.options.difficulty]
    this.gaiaCount = this.gaiaTime = 0
    this.stats = { kills: 0, head: 0, shots: 0, hits: 0 }
    this.round()
    this.warmup()
  }
  resetLife() {
    this.p.set(spawn[0], 1.63, spawn[1])
    this.clearControls()
    Object.assign(this, {
      pitch: 0,
      velocity: V(),
      stride: 0,
      turnX: 0,
      turnY: 0,
      blind: 0,
      inspectGun: 0,
      yaw: 0,
      hp: 100,
      armor: 50,
      jump: 0,
      vy: 0,
      crouch: 0,
      kick: 0,
      shove: 0,
      recoilTime: 10,
      unseen: false,
      land: 0,
      lean: 0,
      spread: 0,
      damage: 0,
      aim: 0,
      dash: 0,
      ability: 0,
      boost: 0,
      heavy: false,
      heavyRequested: false,
      slash: 1,
      drawKnife: 0,
      inspectKnife: 0,
      reload: 0,
      swap: 0,
      gun: this.primary,
      opDelay: 0,
      holster: this.primary,
      walkTime: 0,
      step: 0,
      speed: 0,
      end: 0,
      shotDelay: 0,
      hit: 0,
      ribbon: 0,
      radarIn: 0,
      repath: 0,
      warm: 1.15,
      swayX: 0,
      swayY: 0,
    })
    this.ammo = guns.map((g) => ({ mag: g.size, reserve: g.stock }))
    this.power.reset()
  }
  placeBot(b, x, z) {
    const i = b.id
    b.pos.set(x, 1.58 + elevation(z), z)
    Object.assign(b, {
      hp: 100,
      shield: 0,
      cool: 0,
      seen: 0,
      strafe: i % 2 ? 1 : -1,
      turn: random(0.62, 1.7),
      flash: 0,
      marked: 0,
      burst: 0,
      death: 0,
      flank: null,
      pace: 0,
      stun: 0,
      hasSight: false,
    })
    resetSight(b)
    b.m.root.visible = true
    b.m.root.position.set(x, elevation(z), z)
    b.m.body.position.y = 0.943
    b.m.select(i % 2)
    b.m.equip(0)
    b.m.body.rotation.y = 0
    b.m.body.rotation.z = 0
    b.crouch = undefined
    b.m.rig.scale.setScalar(1)
    b.m.rig.rotation.set(0, 0, 0)
    b.m.body.rotation.x = 0
    b.m.root.rotation.y = 0
    b.m.rig.position.z = 0
    b.m.legs.forEach((l) => (l.rotation.x = 0))
    b.m.rig.position.y = 0
    b.m.flare.visible = false
  }
  round() {
    this.resetLife()
    this.time = 75
    this.effects.reset()
    this.nade.reset()
    this.lastHud = {}
    $('roundMsg').hidden = true
    $('feed').replaceChildren()
    $('ribbon').hidden = true
    $('blue').textContent = this.wins
    $('red').textContent = this.losses
    $('round').textContent = this.wins + this.losses + 1
    if (this.dm) this.dm.start()
    else {
      const roundIndex = this.wins + this.losses
      const formation = formations[roundIndex % formations.length]
      this.bots.forEach((b, i) => {
        let [x, z] = formation[i]
        if (roundIndex > 0) x += random(-0.3, 0.3)
        this.placeBot(b, x, z)
        b.flank = roundIndex > 0 && Math.random() < 0.36 ? null : this.flanks[i]
      })
      this.duel?.spawn(this)
    }
    this.syncCamera()
    this.hud(0)
  }
  look(dx, dy) {
    if (this.end) return
    const rate = this.options.sens * 0.000022 * (1 - (this.gun === OP ? 0.72 : 0.39) * this.aim)
    this.yaw -= dx * rate
    this.pitch = clamp(this.pitch - dy * rate, -1.47, 1.47)
    this.turnX = clamp(this.turnX + dx * rate * 0.089, -0.038, 0.038)
    this.turnY = clamp(this.turnY + dy * rate * 0.073, -0.029, 0.029)
  }
  direction() {
    const k = (s) => Number(this.keys.has(s))
    const x = k('KeyD') - k('KeyA') + this.stick.x,
      z = k('KeyS') - k('KeyW') + this.stick.y
    return V(x, 0, z).clampLength(0, 1).applyAxisAngle(up, this.yaw)
  }
  canEquip() {
    return !this.end && !this.duel?.waiting && !this.duel?.remotePaused
  }
  selectPrimary(id) {
    if (!this.canEquip() || (id !== 0 && id !== OP)) return
    this.primary = this.options.primary = id
    this.action('Digit1')
  }
  action(key) {
    const equip = ['Digit1', 'Digit2', 'Digit3', 'KeyV'].includes(key)
    if (!this.canEquip() || (this.duel?.delay && !equip)) return
    if (this.dm && ((!this.hp && !equip) || ['KeyC', 'KeyQ', 'KeyE', 'KeyX', 'KeyF'].includes(key))) return
    if (key === 'KeyY') {
      if (
        this.reload ||
        this.swap ||
        this.shotDelay ||
        this.fire ||
        this.zoom ||
        this.nade.motion ||
        this.dash ||
        this.power.cast ||
        this.power.ult ||
        (this.agent && this.boost)
      )
        return
      if (this.gun === 2) {
        this.inspectKnife = 4.08
        this.drawKnife = 0
        fx.slice(true)
      } else if (!this.inspectGun) {
        this.inspectGun = inspectDuration[this.gun]
        fx.playInspect()
      }
      return
    }
    if (this.power.action(key)) return
    if (this.power.ult && key === 'KeyR') return
    const a = this.ammo[this.gun],
      g = guns[this.gun]
    if (
      key === 'KeyR' &&
      !this.nade.motion &&
      !this.reload &&
      a.mag < g.size &&
      a.reserve > 0 &&
      !this.swap
    ) {
      this.buffered = false
      this.cancelInspect()
      this.reload = g.reload
      fx.reload()
    }
    if (key === 'Space' && this.jump <= 0.001 && this.vy === 0) {
      this.vy = 5.2
    }
    if (key === 'KeyF' && this.nade.cast()) this.cancelInspect()
    if (equip) {
      const i =
        key === 'KeyV'
          ? this.gun === 2
            ? this.holster
            : this.gun === 1
              ? this.primary
              : 1
          : key === 'Digit1'
            ? this.primary
            : Number(key.slice(-1)) - 1
      this.power.ult = 0
      this.boost = 0
      this.power.cast = 0
      if (this.gun !== i) {
        this.drawKnife = i === 2 ? 1.16 : 0
        this.cancelInspect()
        this.shotDelay = i === OP ? this.opDelay : 0
        this.heavy = false
        if (i === 2) this.holster = this.gun
        this.gun = i
        this.duel?.emit('equip', { gun: i })
        this.reload = 0
        this.swap = 0.32
        this.aim = 0
        this.shove = 0
        this.unseen = false
        this.recoilTime = 10
        this.buffered = false
        if (i === 2) fx.slice(true)
        else fx.reload()
      }
    }
  }
  move(dt) {
    this.power.update(dt)
    if (this.gaiaTime > 0 && this.options.gaiaWindow !== 0) {
      this.gaiaTime = Math.max(0, this.gaiaTime - dt)
      if (!this.gaiaTime) this.gaiaCount = 0
    }
    if (!this.agent) this.boost = Math.max(0, this.boost - dt)
    if (
      (this.drawKnife > 0.63 && this.drawKnife - dt <= 0.63) ||
      (this.inspectKnife > 3.73 && this.inspectKnife - dt <= 3.73)
    )
      fx.latch()
    if (this.inspectKnife > 2.36 && this.inspectKnife - dt <= 2.36) fx.slice(true)
    this.kick *= Math.exp(-dt * 10)
    this.land *= Math.exp(-dt * 13)
    this.spread = Math.max(0, this.spread - dt * 3.45)
    settleSway(this, dt)
    if (this.zoom) this.cancelInspect()
    // Preserve the fraction of the current step past the scheduled fire time.
    // Reset it while idle so a new trigger press never inherits a burst.
    const overshoot = this.shotDelay > 0 ? Math.max(0, dt - this.shotDelay) : 0
    for (const name of [
      'drawKnife',
      'inspectKnife',
      'inspectGun',
      'blind',
      'ability',
      'damage',
      'swap',
      'hit',
      'shotDelay',
      'opDelay',
      'ribbon',
      'warm',
    ])
      this[name] = Math.max(0, this[name] - dt)
    const k = this.keys,
      quiet = k.has('ShiftLeft') || k.has('ShiftRight')
    this.crouch = lerp(
      this.crouch,
      +(k.has('ControlLeft') || !!(this.agent && this.dash)),
      1 - Math.exp(-dt * 19),
    )
    this.aim = lerp(
      this.aim,
      +(
        !this.power.ult &&
        this.gun !== 2 &&
        this.zoom &&
        (this.gun !== OP || this.opDelay < 0.2) &&
        !this.reload &&
        !this.swap &&
        !this.dash &&
        !this.nade.motion
      ),
      1 - Math.exp(-dt * 21),
    )
    const dir = this.direction(),
      speed =
        (this.agent && this.boost ? 8.75 : this.gun === 2 ? 6.38 : 5.65) *
        (this.power.shock ? 0.44 : 1) *
        (quiet ? 0.54 : 1) *
        (1 - this.crouch * 0.51) *
        (1 - this.aim * 0.35)
    movePlayer(this, dir, speed, dt)
    if (this.jump > 0 || this.vy > 0) {
      this.vy -= 14.7 * dt
      if (!this.dm && !this.agent && k.has('Space') && this.vy < -2.25) this.vy = -2.25
      this.jump = Math.max(0, this.jump + this.vy * dt)
      if (!this.jump) {
        this.land = 1
        this.vy = 0
        fx.step()
      }
    }
    if (!this.jump) {
      const phase = dt * gaitRate(this.speed, this.options)
      this.walkTime = (this.walkTime + phase) % (2 * Math.PI)
      this.step += phase
      if (this.step >= Math.PI) {
        this.step -= Math.PI
        if (!quiet && this.crouch < 0.5) fx.step()
      }
    }
    this.p.y = 1.63 + elevation(this.p.z) + this.jump - this.crouch * 0.51
    if (this.reload) {
      const g = guns[this.gun]
      for (const [i, fraction] of [0.26, 0.728, 0.865].entries()) {
        const moment = g.reload * (1 - fraction)
        if (this.reload > moment && this.reload - dt <= moment) fx.mag(i, this.gun === 0 || this.gun === OP)
      }
      this.reload = Math.max(0, this.reload - dt)
      if (!this.reload) {
        let a = this.ammo[this.gun],
          n = Math.min(g.size - a.mag, a.reserve)
        a.mag += n
        a.reserve -= n
      }
    }
    this.syncCamera()
    if (
      (this.fire || this.buffered) &&
      !this.shotDelay &&
      !this.reload &&
      !this.swap &&
      !this.dash &&
      !this.nade.motion
    ) {
      this.buffered = false
      this.shoot()
      this.shotDelay = Math.max(0, this.shotDelay - overshoot)
      if (this.gun === OP && !this.power.ult) this.opDelay = Math.min(this.opDelay, this.shotDelay)
    }
  }
  syncCamera() {
    const c = this.camera
    c.position.copy(this.p)
    c.rotation.set(this.pitch + this.kick, this.yaw, 0, 'YXZ')
    const fov =
      72 -
      this.aim * (this.gun === OP ? 49 : this.gun ? 14 : 23) +
      (this.dash && !this.options.reduced
        ? Math.sin((Math.PI * this.dash) / (this.agent ? 0.37 : 0.165)) * 5
        : 0)
    if (c.fov !== fov) {
      c.fov = fov
      c.updateProjectionMatrix()
    }
    c.updateMatrixWorld()
  }
  trace(origin, dir, targets) {
    const ray = new T.Ray(origin, dir),
      bb = new T.Box3(),
      point = V()
    const surface = { normal: V(0, 1, 0), kind: 'ground' }
    let closest = obstacle(origin, dir, 80, surface),
      target,
      part
    // Regions follow each robot's stance. Walls and nearer robots absorb the ray.
    for (let b of targets)
      if (b.hp > 0 && !b.shield) {
        for (let [where, h, w, d] of [
          ['head', 1.65, 0.169, 0.197],
          ['body', 1.169, 0.309, 0.29],
          ['leg', 0.435, 0.234, 0.44],
        ]) {
          const x = b.pos.x,
            z = b.pos.z
          const scale = 1 - 0.31 * (b.crouch || 0)
          const base = b.crouch == null ? b.pos.y - 1.58 : b.pos.y - 1.63 + 0.51 * b.crouch
          bb.min.set(x - w, base + scale * (h - d), z - w)
          bb.max.set(x + w, base + scale * (h + d), z + w)
          if (ray.intersectBox(bb, point)) {
            const dist = point.distanceTo(origin)
            if (dist < closest) {
              closest = dist
              target = b
              part = where
            }
          }
        }
      }
    const end = ray.at(Math.max(0.05, closest - 0.015), V())
    return { ray, closest, target, part, surface, end }
  }
  confirmHit(target, head, end, index) {
    const g =
      index === OP_HIT
        ? opStats
        : index < 3
          ? guns[index]
          : { name: index === 3 ? 'PHI DAO' : index === 4 ? 'TIA ĐIỆN' : 'PRIME' }
    this.hit = 0.19
    this.stats.hits++
    target.stun = 0.115
    target.marked = 1.1
    const dead = target.hp <= 0
    // Use the weapon that caused the hit, even if a peer's confirmation
    // arrives after the shooter has already switched weapons.
    const gaiaKill = dead && index === 0
    if (gaiaKill) {
      this.gaiaCount++
      this.gaiaTime = 5
    }
    fx.hit(head, dead, gaiaKill ? this.gaiaCount : 0)
    $('hit').className = head ? 'critical' : dead ? 'lethal' : ''
    this.effects.contact(end, target.m, head, dead)
    if (dead) {
      this.stats.kills++
      if (head) this.stats.head++
      this.ribbon = 1.32
      const medal = $('ribbon')
      medal.className = head ? 'critical' : ''
      medal.hidden = false
      const award = head ? 'TRÚNG ĐẦU' : 'HẠ GỤC'
      $('award').textContent = gaiaKill ? award + ' · GAIA ×' + this.gaiaCount : award
      medal.getAnimations({ subtree: true }).forEach((a) => a.cancel())
      medal.animate(
        [
          { opacity: 0, transform: 'translateX(-50%) scale(.47)' },
          { offset: 0.15, opacity: 1, transform: 'translateX(-50%) scale(1.12)' },
          { offset: 0.28, transform: 'translateX(-50%) scale(1)' },
          { offset: 0.85, opacity: 1 },
          { opacity: 0 },
        ],
        { duration: 1320 },
      )
      const line = document.createElement('div')
      line.innerHTML =
        'BẠN<em>' +
        g.name +
        (head ? ' ◉' : '') +
        '</em>' +
        (this.duel ? 'ĐỐI THỦ' : 'BOT 0' + (target.id + 1))
      line.life = 3.3
      $('feed').append(line)
      if (this.dm) this.dm.kill(this.dm.me, target)
      else if (!this.bots.some((b) => b.hp > 0)) this.endRound(true, undefined, gaiaKill)
    }
  }
  shoot() {
    if (this.duel?.blocked || this.end || this.power.cast || this.hp <= 0) return
    this.cancelInspect()
    if (this.power.ult) return this.power.fire()
    if (this.gun === OP && this.opDelay > 0) return
    if (this.agent && this.boost) this.boost = 0
    const g = guns[this.gun],
      a = this.ammo[this.gun]
    if (!a.mag) {
      if (a.reserve) this.action('KeyR')
      else {
        const other = this.gun === 1 ? this.primary : 1
        if (this.ammo[other].mag || this.ammo[other].reserve) this.action(other === 1 ? 'Digit2' : 'Digit1')
      }
      return
    }
    if (this.dm) this.dm.me.shield = 0
    if (this.gun === 2) {
      this.inspectKnife = this.drawKnife = 0
      this.heavy = this.heavyRequested || false
      this.heavyRequested = false
      this.slash = this.heavy ? 1 : -this.slash
      this.shotDelay = this.heavy ? 0.79 : g.rate
      this.stats.shots++
      fx.slice()
      const dir = this.camera.getWorldDirection(V())
      const { closest, target, part, end } = this.trace(this.p, dir, this.bots)
      const reach = closest <= 2.18
      if (this.duel) this.duel.shot(dir, reach ? part : null, end, this.heavy ? 5 : 2)
      else if (reach && target) {
        target.hp -= this.heavy ? 100 : g.damage
        this.confirmHit(target, false, end, this.gun)
      }
      if (reach && !target) {
        this.effects.spark(end, 0xffcc69, 6)
        fx.glance(true)
      }
      return
    }
    a.mag--
    this.stats.shots++
    this.shotDelay = g.rate
    const sniper = this.gun === OP
    if (sniper) {
      this.opDelay = g.rate
      fx.operator()
    } else fx.trigger(this.gun === 1)
    const factor = (1 - 0.63 * this.aim) * (1 - this.crouch * 0.31)
    const moving = (this.speed * 0.0017 + this.jump * 0.042) * factor,
      firing = this.spread * 0.012 * factor
    const error = sniper
      ? 0.047 * (1 - this.aim) ** 2 + this.speed * 0.0038 + this.jump * 0.054
      : moving + firing
    const dir = V(random(-error, error), random(-error, error), -1)
      .normalize()
      .applyQuaternion(this.camera.quaternion)
    const { ray, closest, target, part, surface, end } = this.trace(this.p, dir, this.bots)
    const gun = this.models[this.gun]
    // Project the actual viewmodel muzzle through the world camera so both FOVs agree.
    this.pose()
    const muzzle = sniper && this.aim > 0.8 ? V() : gun.flash.getWorldPosition(V()).project(this.hands)
    muzzle.z = 0
    muzzle
      .unproject(this.camera)
      .sub(this.p)
      .normalize()
      .multiplyScalar(Math.min(0.84, closest * 0.5))
      .add(this.p)
    this.effects.trail(muzzle, end, 0xffe795)
    this.unseen = true
    this.recoilTime = 0
    if (!sniper && !this.options.reduced)
      this.effects.eject(gun.root.localToWorld(V(0.044, 0.054, -0.095)), !!this.gun)
    const shotId = sniper ? OP_HIT : this.gun
    if (this.duel) this.duel.shot(dir, part, end, shotId)
    if (target) {
      if (!this.duel) {
        const head = part === 'head'
        target.hp -= sniper
          ? opDamage(part)
          : head
            ? this.dm
              ? 160
              : 130
            : part === 'body'
              ? g.damage
              : Math.round(g.damage * 0.76)
        this.confirmHit(target, head, end, shotId)
      }
    } else if (closest < 72) {
      const normal = surface.normal,
        hard = ['cargo', 'box', 'rail'].includes(surface.kind)
      const offset = { cargo: 0.085, planter: 0.08, box: 0.111, hall: 0.157, rail: 0.047, ground: 0.013 }[
        surface.kind
      ]
      this.effects.mark(ray.at(closest, V()), normal, offset)
      this.effects.spark(end, hard ? 0xffba44 : 0xb2a797, hard ? 10 : 6, normal)
      fx.glance(hard)
    }
    this.kick += g.recoil * (1 - this.aim * 0.46) * (1 - this.crouch * 0.34) * (1 + this.spread)
    this.shove = 1
    this.roll = random(-1, 1)
    this.spread = Math.min(1, this.spread + 0.515)
  }
  enemyShot(b, dist, victim) {
    const pro = this.profile
    const againstPlayer = !victim || victim === this.dm?.me
    const listenerDist = Math.max(0.1, length(b.pos, this.p))
    const lateral = V(1, 0, 0).applyAxisAngle(up, this.yaw)
    const pan = clamp(lateral.dot(b.pos.clone().sub(this.p)) / listenerDist, -1, 1)
    b.flash = 0.07
    b.marked = 0.88
    fx.trigger(false, true, pan, listenerDist)
    const start = V(-0.105, 1.43, 0.95).applyAxisAngle(up, b.m.root.rotation.y).add(b.m.root.position)
    const luck =
      pro.accuracy *
      clamp(1.44 - dist * 0.029, 0.47, 1.33) *
      (againstPlayer ? 1 - this.speed * 0.046 : 1.07) *
      (againstPlayer && this.crouch > 0.5 ? 0.82 : 1)
    let target = (victim?.pos || this.p).clone()
    target.y -= 0.23
    const hit =
      (!againstPlayer || !this.dash) &&
      !victim?.shield &&
      Math.random() < luck &&
      visible(start, target) &&
      visible(b.pos, target)
    if (!hit) {
      target.addScaledVector(lateral, random(0.7, 2) * (Math.random() < 0.5 ? -1 : 1))
      target.y += random(-1, 0.95)
      const dir = target.sub(start).normalize()
      target = dir
        .clone()
        .multiplyScalar(obstacle(start, dir, 50))
        .add(start)
      this.effects.spark(target, 0xff9a47, 3)
    }
    this.effects.trail(start, target, 0xff773b)
    if (hit) {
      const d = this.dm ? [27, 39, 45][this.options.difficulty] : pro.damage
      if (!againstPlayer) {
        victim.hp = Math.max(0, victim.hp - d)
        victim.stun = 0.055
        this.effects.spark(target, 0xf69362, 3)
        if (!victim.hp) this.dm.kill(b, victim)
        return
      }
      this.hp = Math.max(0, this.hp - Math.max(0, d - this.armor))
      this.armor = Math.max(0, this.armor - d)
      this.damage = 0.49
      fx.hurt()
      this.attackAngle = Math.atan2(b.pos.x - this.p.x, this.p.z - b.pos.z)
      $('damage').style.background =
        'radial-gradient(ellipse at ' + (50 - pan * 41) + '% 53%,transparent 39%,#ef1503cd 88%)'
      if (this.hp === 0) {
        if (this.dm) this.dm.kill(b, this.dm.me)
        else this.endRound(false, 'BOT 0' + (b.id + 1) + ' đã hạ bạn')
      }
    }
  }
  ai(b, dt) {
    const m = b.m
    if (b.hp <= 0) {
      b.death += dt
      m.dazed.visible = m.flare.visible = false
      const fall = Math.min(1, b.death / 0.4)
      m.rig.rotation.x = -1.48 * (1 - (1 - fall) ** 2)
      m.rig.rotation.z = 0.18 * fall * b.strafe
      m.rig.position.z = -0.24 * fall
      m.rig.position.y = 0.12 * Math.sin(Math.PI * fall) - Math.max(0, b.death - 0.58) * 1.15
      m.legs[0].rotation.x = 0.5 * Math.sin(Math.PI * fall)
      m.legs[1].rotation.x = -0.34 * fall
      if (b.death > 1.1) m.root.visible = false
      return
    }
    const victim = this.dm?.target(b, dt)
    if (this.dm && !victim) {
      m.flare.visible = false
      return
    }
    const dest = victim?.pos || this.p
    const p = b.pos,
      pro = this.profile,
      dist = Math.max(0.01, length(dest, p))
    b.marked = Math.max(0, b.marked - dt)
    b.stun = Math.max(0, b.stun - dt)
    b.cool -= dt
    b.flash -= dt
    b.turn -= dt
    const distracted = b.blinded > 0 || b.turning
    const sight = !distracted && visible(p, dest) && !this.power.blocks(p, dest)
    const aligned = Math.cos(b.m.root.rotation.y - Math.atan2(dest.x - p.x, dest.z - p.z)) > 0.92
    b.hasSight = sight && (!this.dm || victim === this.dm.me)
    if (sight) {
      b.seen += dt
      b.flank = null
      if (
        aligned &&
        b.seen > pro.delay * (this.dm ? 0.72 : 1) &&
        !b.shield &&
        !victim?.shield &&
        b.cool <= 0 &&
        !this.warm &&
        !b.stun
      ) {
        this.enemyShot(b, dist, victim)
        b.burst++
        if (b.burst >= 3) {
          b.cool = pro.pause * (this.dm ? 0.67 : 1) * random(0.84, 1.29)
          b.burst = 0
        } else b.cool = random(0.14, 0.23)
      }
    } else {
      b.seen = 0
      b.burst = 0
    }
    if (b.turn <= 0) {
      b.turn = random(0.55, 1.36)
      b.strafe *= -1
    }
    const dx = (dest.x - p.x) / dist,
      dz = (dest.z - p.z) / dist
    let mx = 0,
      mz = 0
    if (distracted) {
      mx = dz * b.strafe * 0.47 - dx * 0.26
      mz = -dx * b.strafe * 0.47 - dz * 0.26
    } else if (!sight) {
      if (b.flank && (p.z > 7 || this.time < 65)) b.flank = null
      const [x, z] = nextPoint(p, this.dm ? this.dm.path(b, dest, dt) : b.flank || this.path)
      let d = Math.hypot(x - p.x, z - p.z) || 1
      mx = (x - p.x) / d
      mz = (z - p.z) / d
    } else {
      const push = dist > 13 ? 0.71 : dist < 5 ? -0.63 : 0.09
      mx = dx * push + dz * b.strafe * 0.47
      mz = dz * push - dx * b.strafe * 0.47
      if (b.burst) {
        mx *= 0.13
        mz *= 0.13
      }
    }
    for (const other of this.bots)
      if (other !== b && other.hp > 0) {
        const d = length(p, other.pos)
        if (d < 1.4 && d > 0.001) {
          mx += ((p.x - other.pos.x) * (1.4 - d)) / d
          mz += ((p.z - other.pos.z) * (1.4 - d)) / d
        }
      }
    const speed = pro.speed * (this.dm ? 1.21 : 1) * (b.stun ? 0.35 : 1)
    walk(p, mx * speed * dt, mz * speed * dt, 0.41)
    p.y = 1.58 + elevation(p.z)
    m.root.position.set(p.x, elevation(p.z), p.z)
    evade(b, Math.atan2(sight ? dx : mx, sight ? dz : mz), dt, this.options.difficulty)
    b.pace += dt * speed * Math.hypot(mx, mz) * 3.6
    const stride = Math.min(1, Math.hypot(mx, mz) * 1.25)
    m.legs[0].rotation.x = Math.sin(b.pace) * 0.57 * stride
    m.legs[1].rotation.x = -m.legs[0].rotation.x
    m.body.position.y = 0.943 + Math.sin(b.pace * 2) * 0.024 * stride
    m.body.rotation.z = b.stun * 1.48 * b.strafe
    m.body.rotation.x = (b.blinded ? 0.24 : 0) - b.stun * 1.52 - Math.max(b.flash, 0) * 0.83
    m.flare.visible = b.flash > 0
  }
  endRound(won, why, gaiaFinish = false) {
    if (this.end) return
    this.end = 2.65
    this.nade.fuse = this.nade.noteTime = 0
    this.nade.shell.visible = false
    this.nade.trail.forEach((m) => (m.visible = false))
    if (won) this.wins++
    else if (won === false) this.losses++
    if (won === false) this.gaiaCount = this.gaiaTime = 0
    if (won != null && !gaiaFinish) fx.win(won)
    if (this.duel) this.incoming.reset()
    this.clearControls()
    const panel = $('roundMsg'),
      last = this.wins === 5 || this.losses === 5
    panel.hidden = false
    panel.children[0].textContent =
      'VÒNG ' + (this.wins + this.losses) + '  /  ' + (last ? 'KẾT THÚC' : 'CẢNG MÂY')
    panel.children[1].textContent = won === null ? 'HÒA' : won ? 'THẮNG VÒNG' : 'THUA VÒNG'
    panel.children[1].style.color = won ? 'var(--aqua)' : '#ff6855'
    panel.children[2].textContent = why || (this.duel ? 'Đã hạ đối thủ' : 'Đã hạ toàn bộ bot')
    $('blue').textContent = this.wins
    $('red').textContent = this.losses
  }
  hud(dt) {
    if (this.dm) this.dm.hud()
    else this.nade.hud()
    const feed = $('feed')
    for (let i = feed.childElementCount - 1; i >= 0; i--) {
      const node = feed.children[i]
      if ((node.life -= dt) < 0) node.remove()
    }
    this.radarIn -= dt
    if (this.radarIn <= 0) {
      const spots = this.bots
        .filter((b) => b.hp > 0 && (b.marked || b.hasSight || this.dm?.me.shield > 0))
        .map((b) => b.pos)
      drawMap($('radar'), { x: this.p.x, z: this.p.z, yaw: this.yaw }, spots)
      this.radarIn = 0.048
    }
    const a = this.ammo[this.gun],
      g = guns[this.gun],
      low = this.hp < 35
    const prev = this.lastHud,
      p = this.power
    const kit = this.agent
      ? ['Tường điện', 'Cầu choáng', 'Tăng tốc', 'Tia điện']
      : ['Khói', 'Bật cao', 'Lướt', 'Phi dao']
    const status = [p.c, p.q, this.agent ? 0 : this.ability, 0]
    const summary = [
      this.agent ? 'NEON  ·  ' + Math.ceil(p.energy) + '%' : 'JETT',
      ...kit.map(
        (name, i) =>
          '[' +
          keyLabel('Key' + 'CQEX'[i]) +
          '] ' +
          name +
          (status[i]
            ? ' ' + Math.ceil(status[i]) + 's'
            : i === 3 && p.used
              ? p.ult
                ? ' ×' + Math.floor(p.ammo)
                : ' —'
              : ''),
      ),
    ].join('\n')
    if (prev.summary !== summary) $('agentSkill').textContent = prev.summary = summary
    const shock = Math.min(1, p.shock)
    if (prev.shock !== shock) $('shock').style.opacity = prev.shock = shock
    const intensity = this.options.reduced
      ? 0
      : Math.min(1, this.boost * 2 + this.dash * 5 + (this.agent && p.ult ? 1 : 0))
    if (prev.wind !== intensity) $('wind').style.opacity = prev.wind = intensity
    const time = Math.ceil(this.time),
      cooldown = Math.ceil(this.ability)
    if (prev.time !== time) {
      $('clock').textContent = countdown(time)
      $('clock').style.color = time <= 10 ? '#ff6956' : 'white'
      prev.time = time
    }
    if (prev.hp !== this.hp) {
      $('hp').textContent = prev.hp = this.hp
      $('hp').style.color = low ? '#ff5946' : 'white'
      $('lifeBar').style.width = this.hp + '%'
      $('lifeBar').style.background = low ? '#ff5946' : 'var(--aqua)'
    }
    if (prev.armor !== this.armor) $('shield').textContent = prev.armor = this.armor
    if (prev.cooldown !== cooldown) {
      prev.cooldown = cooldown
      $('cooldown').textContent = cooldown || ''
      $('cooldown').previousElementSibling.style.opacity = cooldown ? 0.21 : 1
    }
    if (p.ult) {
      const count = Math.floor(p.ammo)
      if (prev.weaponCount !== count || prev.gun !== -1 || prev.ultTime !== Math.ceil(p.ult)) {
        prev.ultTime = Math.ceil(p.ult)
        prev.gun = -1
        prev.weaponCount = count
        $('hud').classList.remove('blade')
        $('gun').textContent = this.agent ? 'TIA ĐIỆN' : 'PHI DAO'
        $('mag').textContent = count
        $('reserve').textContent = this.agent ? Math.ceil(p.ult) + 's' : ''
        $('clipLine').style.width = (100 * count) / (this.agent ? 40 : 5) + '%'
      }
    } else if (prev.gun !== this.gun || prev.mag !== a.mag || prev.reserve !== a.reserve) {
      prev.gun = this.gun
      $('hud').classList.toggle('blade', this.gun === 2)
      $('gun').textContent = g.name
      $('mag').textContent = prev.mag = a.mag
      $('reserve').textContent = prev.reserve = a.reserve
      $('mag').style.color = a.mag <= (this.gun === OP ? 1 : 5) ? '#ff745c' : 'white'
      $('clipLine').style.width = (a.mag / g.size) * 100 + '%'
      $('clipLine').parentNode.style.setProperty('--unit', 100 / g.size + '%')
    }
    const hint = this.end
      ? ''
      : this.blind > 0
        ? 'BỊ CHÓI'
        : p.shock
          ? 'CHOÁNG'
          : p.ult
            ? this.agent
              ? 'Giữ chuột trái · Tia điện'
              : 'Chuột phải · Phóng hết dao'
            : this.agent && this.boost
              ? 'Chuột phải · Trượt'
              : this.gun === 2
                ? this.inspectKnife || this.shotDelay || this.drawKnife
                  ? ''
                  : keyLabel('KeyY') + ' · Xem dao      Chuột phải · Chém mạnh'
                : this.reload || a.mag
                  ? ''
                  : a.reserve
                    ? keyLabel('KeyR') + ' · Nạp đạn'
                    : 'Hết đạn · ' + keyLabel('KeyV') + ' đổi súng'
    if ($('hint').textContent !== hint) $('hint').textContent = hint
    let mask = this.duel ? 16 : 0
    for (let i = 0; i < this.bots.length; i++) if (this.bots[i].hp > 0) mask |= 1 << i
    if (!this.dm && prev.mask !== mask) {
      prev.mask = mask
      const rivals = $('rivals').querySelectorAll('i')
      let left = 0
      for (let i = 0; i < rivals.length; i++) {
        const alive = mask & (1 << i)
        if (alive) left++
        rivals[i].hidden = !!this.duel && i > 0
        rivals[i].style.opacity = alive ? '1' : '.14'
      }
      $('left').textContent = left
    }
    const scope = scopeStrength(this)
    if (prev.scope !== scope) {
      prev.scope = scope
      $('scope').hidden = !scope
      $('scope').style.opacity = scope
    }
    const gap = (2 + this.spread * 2.2 + this.speed * 0.32 + this.jump * 6).toFixed(2)
    if (this.lastGap !== gap) {
      $('aim').style.setProperty('--gap', gap + 'px')
      this.lastGap = gap
    }
    if (prev.aim !== this.aim) {
      prev.aim = this.aim
      $('aim').style.opacity = 1 - this.aim
      $('dot').style.transform = 'translate(-50%,-50%) scale(' + (1 + this.aim * 0.6) + ')'
    }
    if (prev.hit !== this.hit) {
      prev.hit = this.hit
      $('hit').style.opacity = Math.min(1, this.hit * 9)
      $('hit').style.transform =
        'translate(-50%,-50%) rotate(45deg) scale(' + (1 + Math.max(0, this.hit - 0.1) * 6) + ')'
    }
    if ($('loading').hidden !== !this.reload) $('loading').hidden = !this.reload
    if (this.reload) $('loading').style.setProperty('--percent', (1 - this.reload / g.reload) * 100 + '%')
    const aura = this.options.reduced ? 0 : this.ribbon
    if (prev.aura !== aura) {
      prev.aura = aura
      $('aura').style.opacity = Math.min(0.72, aura * 0.86)
      if (aura) $('aura').style.transform = 'scale(' + (1.12 - 0.11 * aura) + ')'
    }
    if (prev.damage !== this.damage) {
      prev.damage = this.damage
      $('damage').style.opacity = Math.min(1, this.damage * 2.6)
      $('bearing').style.opacity = Math.min(1, this.damage * 4.5)
    }
    if (this.damage)
      $('bearing').style.transform = 'translate(-50%,-50%) rotate(' + (this.attackAngle + this.yaw) + 'rad)'
    if (!this.ribbon && !$('ribbon').hidden) $('ribbon').hidden = true
  }
  update(dt) {
    this.uiTime = (this.uiTime || 0) + dt
    this.effects.update(dt)
    if (!this.duel && !this.dm) this.nade.step(dt)
    if (
      this.gun === OP &&
      !this.end &&
      !this.options.reduced &&
      this.recoilTime < 0.79 &&
      this.recoilTime + dt >= 0.79
    )
      this.effects.eject(this.models[OP].root.localToWorld(V(0.047, 0, -0.051)), false)
    this.recoilTime += dt
    if (this.end) {
      this.end = Math.max(0, this.end - dt)
      this.shove = 0
      this.damage = Math.max(0, this.damage - dt)
      this.hit = Math.max(0, this.hit - dt)
      this.ribbon = Math.max(0, this.ribbon - dt)
      this.kick *= Math.exp(-dt * 10)
      this.syncCamera()
      for (let b of this.bots)
        if (b.hp <= 0) this.ai(b, dt)
        else b.m.flare.visible = false
      if (!this.end) {
        if (this.dm || this.wins === 5 || this.losses === 5) {
          this.finish()
          return
        }
        this.round()
      }
    } else if (this.dm) {
      this.dm.step(dt)
    } else if (this.duel) {
      this.duel.update(dt)
    } else {
      this.time = Math.max(0, this.time - dt)
      this.move(dt)
      this.repath -= dt
      if (this.repath <= 0) {
        this.path = field(this.p.x, this.p.z, this.path)
        this.repath = 0.13
      }
      for (let b of this.bots) if (!this.end) this.ai(b, dt)
      if (!this.time && !this.end) this.endRound(false, 'Đã hết thời gian')
    }
  }
  pose() {
    this.gunArms.visible = true
    const casting = this.power.pose()
    setViewFov(this, casting ? 0 : 1 - this.aim)
    if (!casting) this.poseWeapon()
  }
  poseWeapon() {
    this.gunArms.visible = this.gun !== 2
    const a = this.aim,
      m = this.models[this.gun],
      pistol = this.gun === 1,
      sniper = this.gun === OP
    this.models.forEach((v, i) => (v.root.visible = i === this.gun))
    if (this.gun === 2) return wield(this, m, this.options.reduced ? 0 : 1)
    const t = 1 - this.reload / guns[this.gun].reload,
      toss = Math.sin((Math.PI * this.nade.motion) / 0.34)
    const drop = T.MathUtils.smootherstep(this.swap / 0.32, 0.53, 1) * 0.425
    const weight = this.options.reduced ? 0.1 : 1
    const r = this.unseen ? 0.015 : this.recoilTime
    this.shove =
      Math.exp(-r * (pistol ? 13 : 19)) *
      (1.28 * Math.cos(r * (pistol ? 20 : 28)) + 0.13) *
      (0.26 + 0.74 * weight) *
      (1 - a * 0.36)
    const roll = (this.roll || 0) * this.shove * 0.014
    const x = lerp((sniper ? 0.239 : pistol ? 0.158 : 0.244) * Math.min(1, this.camera.aspect), 0, a)
    const y = lerp(sniper ? -0.172 : pistol ? -0.15 : -0.166, sniper ? -0.063 : pistol ? -0.079 : -0.093, a)
    m.root.position.set(
      x,
      y - drop - toss * 0.1,
      lerp(sniper ? -0.648 : pistol ? -0.451 : -0.422, sniper ? -0.555 : pistol ? -0.345 : -0.337, a) +
        this.shove * (sniper ? 0.078 : pistol ? 0.046 : 0.029),
    )
    m.root.rotation.set(
      this.shove * (sniper ? 0.122 : pistol ? 0.087 : 0.027) - 0.008 * (1 - a) - 0.25 * toss - drop,
      (sniper ? 0.157 : pistol ? 0.158 : 0.12) * (1 - a),
      -0.026 * (1 - a) + roll,
      'YXZ',
    )
    gunMotion(this, m.root, 1 - a, weight)
    inspectGun(this, m.root)
    manipulate(this, m, t, Math.max(0, this.shove), this.camera.aspect)
    const intensity = this.unseen ? 1 : Math.max(0, 1 - r / 0.042)
    m.flash.visible = intensity > 0
    if (m.flash.visible) {
      m.flash.rotation.z = random(0, Math.PI)
      m.flash.scale.setScalar(
        (pistol ? 0.85 : 1) * (0.5 + 0.69 * intensity) * (this.options.reduced ? 0.24 : 1),
      )
      m.glare.material.opacity = 0.84 * intensity
    }
    this.effects.flashlight.intensity = this.options.reduced ? 0 : 0.235 * intensity
    m.flash.getWorldPosition(this.effects.flashlight.position)
  }
  render(probe) {
    probe?.renderStart()
    if (this.resolution.target !== this.resolution.scale) this.resolution.apply(performance.now())
    this.hud(this.uiTime || 0)
    this.uiTime = 0
    this.duel?.hud()
    probe?.hud()
    const skipHands = this.lastHud.scope === 1 || (this.dm && this.hp <= 0)
    if (!skipHands) this.pose()
    this.unseen = false
    this.effects.draw(this.options.reduced)
    updateOutlines(this.border, this.bots, this.options.outline, innerWidth, innerHeight)
    const r = this.renderer
    r.info.reset()
    probe?.drawnPose()
    // The scene background color already clears color and depth in Three.
    r.render(this.scene, this.camera)
    probe?.world(r.info.render)
    if (skipHands) return
    r.clearDepth()
    r.render(this.view, this.hands)
  }
}
