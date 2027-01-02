import { CHAMBER, HEADHUNTER, TOUR, chamber } from './abilities.js'
import { ArenaVisibility } from './visibility.js'
import { jet, neon } from './abilities.js'
import { keyLabel } from './keymap.js'
import { Deathmatch } from './deathmatch.js'
import { OP_BOLT_END, scopeStrength } from './operator.js'
import { guns, OP, OP_HIT, SHERIFF, interval, drawTime, movementSpeed, spreadDegrees } from './gun-stats.js'
import {
  DEG,
  absorb,
  advanceADS,
  worldFov,
  updateAccuracy,
  rifleBloom,
  rifleSpread,
  recoverAngle,
  settleOperator,
  movementError,
  RESET_TIME,
  weaponPulse,
} from './skirmish.js'
import { movePlayer } from './movement.js'
import { gaitRate, gunMotion, inspectDuration, inspectGun, setViewFov, settleSway } from './viewmodel.js'
import { Powers } from './powers.js'
import { Resolution } from './resolution.js'
import { blade, wield } from './blade.js'
import * as T from 'three'
import { V } from './mesh.js'
import { Effects, halo } from './impact.js'
import { elevation, clamp, spawn, throughCover, drawMap } from './arena.js'
import { harbor } from './harbor.js'
import { avatar } from './models.js'
import { outlineMaterial, updateOutlines } from './outline.js'
import { weapon, manipulate } from './weapons.js'
import { arms } from './arms.js'
import { fx } from './sound.js'
import { regions, stance } from './hitboxes.js'
import { skillBar } from './skill-bar.js'
import { spray, settleSheriff } from './spray.js'
import { returnTime } from './engine-recoil.js'
import { publish, steer } from './api.js'

const $ = (id) => document.getElementById(id),
  lerp = T.MathUtils.lerp
const random = (a, b) => lerp(a, b, Math.random())
const up = V(0, 1, 0)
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
    // three checks every program's COMPILE_STATUS and reads the info log right
    // after linking (WebGLProgram.getShaderErrors). On ANGLE/D3D11 that blocks
    // until the driver finishes the link, which is the classic way to blow the
    // 2 s TDR budget on Intel. Keep it only for deliberate shader debugging.
    this.renderer.debug.checkShaderErrors = location.search.includes('shaderdebug')
    this.resolution = new Resolution(this.renderer)
    this.renderer.autoClear = false
    this.renderer.info.autoReset = false
    this.renderer.shadowMap.type = T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.scene = new T.Scene()
    this.scene.background = new T.Color(0x9ad2ee)
    this.sun = harbor(this.scene)
    this.visibility = new ArenaVisibility(this.scene)
    this.camera = new T.PerspectiveCamera(worldFov(1, 1, 0), 1, 0.035, 220)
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
    this.pool = []
    this.rivals = []
    this.radarSpots = []
    this.effects = new Effects(this.scene, this.view)
    this.power = new Powers(this)
    for (const gun of this.models) {
      gun.glare = halo(gun.flash, 0xff9b40, 0.48)
      gun.glare.position.z = -0.062
    }
    this.p = V()
    this.lastHud = {}
    this.clearControls()
    this.resize()
  }
  resize() {
    const q = this.options.quality
    const aspect = innerWidth / innerHeight
    this.resolution.resize(q, innerWidth, innerHeight, devicePixelRatio)
    this.renderer.shadowMap.enabled = q > 0 && q !== 3 && this.options.shadows !== 0
    this.renderer.shadowMap.type = q === 3 ? T.BasicShadowMap : T.PCFShadowMap
    this.renderer.shadowMap.needsUpdate = true
    this.camera.aspect = this.hands.aspect = aspect
    if (this.p && this.gun !== undefined) this.syncCamera()
    this.hands.updateProjectionMatrix()
    this.camera.updateProjectionMatrix()
    this.optionsQuality = q
  }
  prepare() {
    if (this.pool.length) return
    for (let i = 0; i < 7; i++) {
      const m = avatar(this.scene, i, this.border)
      m.root.visible = false
      this.pool.push({ m })
    }
    this.ready = false
  }
  warmup() {
    if (this.ready) return
    if (this.agent === CHAMBER) this.power.kit.ensure()
    if (!this.power.zones.length) {
      for (const kind of ['wall', 'smoke', 'orb', 'cloud', 'stun']) this.power.zone(kind, V(), 1)
      this.power.reset()
    }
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
    // The idle warmup runs on the home screen, before a match fills in the
    // magazine and viewmodel state poseWeapon reads.
    if (!this.ammo) this.ammo = guns.map((g) => ({ mag: g.size, reserve: g.stock }))
    this.swapDuration = this.swapDuration || 1
    const gun = this.gun,
      aim = this.aim || 0,
      zoom = this.zoom
    try {
      r.render(this.scene, this.camera)
      r.render(this.view, this.hands)
      // Every skin, the knife and the scope pose compile here instead of on the
      // first swap or the first right click inside a match.
      for (const [index, model] of this.models.entries()) {
        this.gun = index
        for (const skin of model.select ? [0, 1, 2] : [0]) {
          model.select?.(skin)
          this.aim = index === OP ? 1 : 0
          this.pose()
          r.render(this.view, this.hands)
        }
      }
      this.aim = 1
      this.gun = OP
      this.pose()
      r.render(this.view, this.hands)
      this.ready = true
    } catch (err) {
      console.warn('Warmup bỏ qua:', err)
    } finally {
      this.gun = gun
      this.aim = aim
      this.zoom = zoom
      r.shadowMap.needsUpdate = true
      r.setViewport(viewport)
      for (const o of hidden) o.visible = false
      for (const o of culled) o.frustumCulled = true
      this.effects.streaks.count = this.effects.scars.count = 0
    }
  }
  // A rival that appears later still needs its skinning and outline programs; the
  // first render of that pair would otherwise land in the middle of a fight.
  warmSpawn(agent) {
    this.spawnWarm ??= new Set()
    if (this.spawnWarm.has(agent)) return
    this.spawnWarm.add(agent)
    const r = this.renderer,
      viewport = r.getViewport(new T.Vector4()),
      hidden = []
    this.scene.traverse((o) => {
      if (!o.visible) {
        hidden.push(o)
        o.visible = true
      }
    })
    const shadows = r.shadowMap.enabled
    r.shadowMap.enabled = false
    r.setViewport(0, 0, 2, 2)
    try {
      r.render(this.scene, this.camera)
    } catch (err) {
      console.warn('Warmup nhân vật bỏ qua:', err)
    } finally {
      r.shadowMap.enabled = shadows
      r.setViewport(viewport)
      for (const o of hidden) o.visible = false
    }
  }
  cancelInspect() {
    this.inspectPending = false
    this.inspectGun = this.inspectKnife = 0
    fx.stopInspect()
  }
  cancelOperatorCycle() {
    // The shared recoil clock drives the bolt, hands and casing. The separate
    // opDelay still governs the next shot, even if the gun is holstered. The
    // shot sample keeps ringing: a swap must not cut the blast short.
    this.recoilTime = 10
    const { bolt } = this.models[OP]
    bolt.position.z = bolt.rotation.z = 0
  }
  clearControls() {
    this.cancelInspect()
    this.jumpBuffer = 0
    this.keys = new Set()
    this.fire = this.zoom = false
    this.buffered = false
    this.stick = { x: 0, y: 0 }
  }
  start(room = null) {
    this.primary = this.options.primary === OP ? OP : 0
    this.dm?.hide()
    this.rivals = []
    // Prepared avatars are hidden until a real peer joins.
    if (room) this.prepare()
    for (const slot of this.pool) {
      slot.busy = slot.m.root.visible = false
    }
    this.agent = this.options.agent || 0
    $('hud').classList.add('deathmatch')
    $('hud').classList.remove('respawning')
    $('wind').classList.toggle('neon', this.agent === 1)
    if (this.agent === CHAMBER) this.power.kit.ensure()
    $('countIn').textContent = ''
    $('feed').replaceChildren()
    $('roundMsg').hidden = $('ribbon').hidden = true
    this.gaiaCount = this.gaiaTime = 0
    this.stats = { kills: 0, head: 0, shots: 0, hits: 0 }
    this.resetLife()
    this.time = 540
    this.effects.reset()
    this.lastHud = {}
    this.syncCamera()
    this.warmup()
    this.dm = room ? new Deathmatch(this, room) : null
    this.hud(0)
  }
  resetLife(keepWorld = false) {
    fx.stopMechanism()
    this.cancelOperatorCycle()
    this.p.set(spawn[0], 1.63, spawn[1])
    this.clearControls()
    Object.assign(this, {
      pitch: 0,
      aimTime: 0,
      aimDirection: false,
      moveError: 0,
      movePenalty: 0,
      lastCone: null,
      lastMove: 0,
      contactAge: 1,
      idleAge: 0,
      turnYaw: 0,
      turnPitch: 0,
      swingYaw: 0,
      swingPitch: 0,
      velocity: V(),
      stride: 0,
      turnX: 0,
      turnY: 0,
      inspectGun: 0,
      yaw: 0,
      hp: 100,
      armor: 50,
      jump: 0,
      ground: elevation(this.p.z),
      vy: 0,
      crouch: 0,
      kick: 0,
      kickSide: 0,
      shotCount: 0,
      shove: 0,
      unseen: false,
      land: 0,
      lean: 0,
      spread: 0,
      damage: 0,
      aim: 0,
      zoomLevel: 0,
      dash: 0,
      boost: 0,
      heavy: false,
      heavyRequested: false,
      slash: 1,
      drawKnife: 0,
      inspectKnife: 0,
      reload: 0,
      swap: 0,
      swapDuration: 1,
      gun: this.primary,
      opDelay: 0,
      holster: this.primary,
      walkTime: 0,
      step: 0,
      stepIdle: 0.25,
      speed: 0,
      end: 0,
      shotDelay: 0,
      hit: 0,
      ribbon: 0,
      radarIn: 0,
      repath: 0,
      swayX: 0,
      swayY: 0,
      viewPunch: 0,
      viewRoll: 0,
    })
    this.ammo = guns.map((g) => ({ mag: g.size, reserve: g.stock }))
    this.power.reset(keepWorld)
  }
  currentZoom() {
    const kit = this.power.kit
    return kit.active
      ? kit.zoom
      : (guns[this.gun].ads?.zoom[this.zoomLevel] ?? guns[this.gun].ads?.zoom[0] ?? 1)
  }
  look(dx, dy) {
    if (this.end) return
    const zoom = this.currentZoom()
    const rate = this.options.sens * 0.000022 * (1 + (1 / zoom - 1) * this.aim)
    const yaw = dx * rate,
      pitch = -dy * rate
    const cancelYaw = this.gun === 0 ? absorb(this.kickSide, yaw) : 0
    const cancelPitch = this.gun === 0 ? absorb(this.kick, pitch) : 0
    this.kickSide += cancelYaw
    this.kick += cancelPitch
    this.yaw -= yaw - cancelYaw
    this.pitch = clamp(this.pitch + pitch - cancelPitch, -89 * DEG, 89 * DEG)
    this.turnYaw += yaw / DEG
    this.turnPitch += pitch / DEG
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
    return !this.end && !this.dm?.finished
  }
  selectPrimary(id) {
    if (!this.canEquip() || (id !== 0 && id !== OP)) return
    this.primary = this.options.primary = id
    this.action('Digit1')
  }
  action(key) {
    const equip = ['Digit1', 'Digit2', 'Digit3', 'KeyV'].includes(key)
    if (!this.canEquip() || (this.dm?.blocked && !equip && !(key === 'KeyY' && this.hp > 0))) return
    if (this.power.kit.busy && (key === 'KeyY' || key === 'KeyR')) return
    if (key === 'KeyZ' && this.gun === OP && !this.power.ult && !this.power.kit.busy) {
      this.zoomLevel = 1 - this.zoomLevel
      fx.click()
      return
    }
    if (key === 'KeyY') {
      if (this.gun === SHERIFF && (this.swap || this.shotDelay || this.reload) && !this.power.ult) {
        this.inspectPending = true
        return
      }
      if (
        this.reload ||
        this.swap ||
        this.shotDelay ||
        this.fire ||
        this.zoom ||
        this.dash ||
        this.power.cast ||
        this.power.ult ||
        (this.agent && this.boost)
      )
        return
      this.inspectPending = false
      this.power.steering = null
      if (this.gun === 2) {
        this.inspectKnife = 4.08
        this.drawKnife = 0
        fx.slice(true)
      } else if (!this.inspectGun) {
        this.inspectGun = inspectDuration[this.gun]
        fx.playInspect(this.gun === SHERIFF)
      }
      return
    }
    if (this.power.action(key)) return
    if (this.power.ult && key === 'KeyR') return
    const a = this.ammo[this.gun],
      g = guns[this.gun]
    if (key === 'KeyR' && !this.reload && a.mag < g.size && a.reserve > 0 && !this.swap) {
      this.buffered = false
      this.cancelInspect()
      if (this.gun === OP) this.cancelOperatorCycle()
      this.power.steering = null
      this.reload = g.reload
      this.dm?.emit('reload', { gun: this.gun })
      if (this.gun === SHERIFF) fx.sheriffAction('reload', g.reload)
      else fx.reload()
    }
    if (key === 'Space' && !this.power.ascent) {
      if (this.jump <= 0.001 && this.vy === 0) this.vy = 5.2
      else if (this.vy < 0) this.jumpBuffer = 0.09
    }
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
      this.power.holster()
      this.boost = 0
      if (this.gun !== i) {
        fx.stopMechanism()
        if (this.gun === OP) this.cancelOperatorCycle()
        this.drawKnife = i === 2 ? 1.16 : 0
        this.cancelInspect()
        this.shotDelay = i === OP ? this.opDelay : 0
        this.heavy = false
        if (i === 2) this.holster = this.gun
        const quick = key === 'KeyV'
        this.swapDuration = drawTime(i, this.gun, quick)
        this.gun = i
        this.dm?.emit('equip', { gun: i, quick })
        this.reload = 0
        this.swap = this.swapDuration
        this.spread = this.shotCount = this.kick = this.kickSide = 0
        if (i === SHERIFF) this.zoom = false
        this.aim = this.aimTime = this.movePenalty = this.moveError = 0
        this.lastCone = null
        this.aimDirection = false
        this.shove = 0
        this.unseen = false
        this.recoilTime = 10
        this.buffered = false
        if (i === 2) fx.slice(true)
        else if (i === SHERIFF) fx.sheriffAction('draw', this.swapDuration)
        else if (i === OP) fx.drawOperator()
        else fx.reload()
      }
    }
  }
  move(dt) {
    this.power.update(dt)
    fx.checkMechanism(this)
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
    const kit = this.power.kit
    if (kit.busy) {
      if (kit.active === HEADHUNTER) {
        this.kick = settleSheriff(this.kick, this.recoilTime, dt, this.recoilDamp || 1)
        this.kickSide *= Math.exp(-dt * 10)
        if (this.recoilTime > 0.32) kit.shot = 0
        this.spread = Math.max(0, this.spread - dt * (this.recoilTime > 0.26 ? 3.45 : 2.6))
      } else this.spread = Math.max(0, this.spread - dt * 2.6)
      this.viewPunch *= Math.exp(-dt * 12)
    } else if (this.gun === 0) {
      const period = interval(guns[0], this.aim === 1)
      const firing =
        !this.power.ult &&
        !this.power.cast &&
        !this.dash &&
        (this.fire || this.buffered) &&
        this.shotDelay <= dt &&
        !this.swap &&
        !this.reload &&
        this.ammo[0].mag
      if (!firing) {
        // Độ giật thật của Vandal trở về 0 trong volta (0.375 s) sau viên cuối.
        const lasts = Math.max(1e-3, returnTime(0, Math.max(1, this.shotCount)))
        const t = this.recoilTime - period
        if (t >= lasts) this.kick = this.kickSide = 0
        else if (t > 0) {
          const back = Math.max(0, 1 - dt / lasts)
          this.kick *= back
          this.kickSide *= back
        }
      }
      if (this.recoilTime >= RESET_TIME) this.shotCount = 0
      this.spread = rifleBloom(this.shotCount, this.recoilTime, period) / 3
    } else {
      this.kick =
        this.gun === SHERIFF
          ? settleSheriff(this.kick, this.recoilTime, dt, this.recoilDamp)
          : this.gun === OP
            ? settleOperator(this.kick, this.recoilTime, dt)
            : this.kick * Math.exp(-dt * 10)
      this.kickSide *= Math.exp(-dt * 10)
      if (this.recoilTime > 0.32) this.shotCount = 0
      if (this.recoilTime > (this.gun === SHERIFF ? 0.26 : 0.13))
        this.spread = Math.max(0, this.spread - dt * 3.45)
    }
    this.land *= Math.exp(-dt * 13)
    this.idleAge += dt
    this.contactAge += dt
    settleSway(this, dt)
    if (this.zoom) this.cancelInspect()
    // Preserve the fraction of the current step past the scheduled fire time.
    // Reset it while idle so a new trigger press never inherits a burst.
    const overshoot = this.shotDelay > 0 ? Math.max(0, dt - this.shotDelay) : 0
    for (const name of [
      'drawKnife',
      'inspectKnife',
      'inspectGun',
      'damage',
      'swap',
      'hit',
      'shotDelay',
      'opDelay',
      'ribbon',
      'jumpBuffer',
    ])
      this[name] = Math.max(0, this[name] - dt)
    const k = this.keys,
      quiet = k.has('ShiftLeft') || k.has('ShiftRight')
    this.crouch = lerp(
      this.crouch,
      +(k.has('ControlLeft') || !!(this.agent && this.dash)),
      1 - Math.exp(-dt * 19),
    )
    const wantAim = kit.busy
      ? !!(
          kit.active &&
          this.zoom &&
          !kit.lock &&
          !this.power.cast &&
          (kit.active !== TOUR || kit.shotAge > 0.82)
        )
      : !!(
          !this.power.ult &&
          !!guns[this.gun].ads &&
          this.zoom &&
          (this.gun !== OP || (this.options.opAds !== 0 && this.recoilTime >= OP_BOLT_END)) &&
          !this.reload &&
          !this.swap &&
          !this.dash &&
          !this.power.cast &&
          !this.power.sprinting
        )
    this.aim =
      this.gun === 0 && !kit.busy
        ? advanceADS(this, wantAim, dt)
        : lerp(this.aim, +wantAim, 1 - Math.exp(-dt * 21))
    const dir = this.direction(),
      speed =
        (this.power.sprinting
          ? this.jump || this.vy
            ? guns[2].run
            : neon.sprint.speed
          : movementSpeed(kit.spec ?? guns[this.gun], this.aim)) *
        (kit.slow ? chamber.slow.speed : 1) *
        (this.power.shock ? 0.44 : 1) *
        (this.gun === 0
          ? k.has('ControlLeft')
            ? 0.34
            : quiet
              ? 0.52
              : 1
          : (quiet ? 0.54 : 1) * (1 - this.crouch * 0.51))
    movePlayer(this, dir, speed, dt)
    if (this.gun === 0) updateAccuracy(this, dt)
    if (this.power.ascent > 0) {
      const t = this.power.ascent / jet.lift.time
      this.power.ascent = Math.max(0, this.power.ascent - dt)
      const u = this.power.ascent / jet.lift.time
      this.jump += jet.lift.height * (t * t - u * u)
      this.vy = 0
    } else if (this.jump > 0 || this.vy > 0) {
      this.vy -= 14.7 * dt
      if (!this.agent && k.has('Space') && this.vy < -2.25) this.vy = -2.25
      this.jump = Math.max(0, this.jump + this.vy * dt)
      if (!this.jump) {
        this.land = 1
        this.vy = this.jumpBuffer > 0 ? 5.2 : 0
        this.jumpBuffer = 0
        fx.step()
      }
    }
    if (!this.jump) {
      const mode = this.options.vmStyle === 2
      if (mode && this.speed < 0.05) this.stepIdle += dt
      if (mode && this.speed >= 0.05) {
        if (this.stepIdle >= 0.25) {
          this.step = Math.PI * (1 - 0.35 / 1.7)
          this.walkTime = 0
        }
        this.stepIdle = 0
      }
      const phase = dt * gaitRate(this.speed, this.options)
      this.walkTime = (this.walkTime + phase) % (2 * Math.PI)
      this.step += phase
      if (this.step >= Math.PI) {
        this.step -= Math.PI
        this.contactAge = 0
        if (!quiet && this.crouch < 0.5 && (!mode || this.speed > guns[this.gun].run * 0.61)) fx.step()
      }
    }
    this.p.y = 1.63 + this.ground + this.jump - this.crouch * 0.51
    if (this.reload) {
      const g = guns[this.gun]
      if (this.gun !== SHERIFF)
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
    if (
      this.inspectPending &&
      !this.swap &&
      !this.shotDelay &&
      !this.reload &&
      !this.fire &&
      !this.buffered &&
      !this.dash &&
      !this.power.cast &&
      !this.power.ult
    )
      this.action('KeyY')
    this.syncCamera()
    if (
      !kit.busy &&
      ((this.fire && (guns[this.gun].auto || this.power.ult)) || this.buffered) &&
      !this.shotDelay &&
      !this.reload &&
      !this.swap &&
      (!this.dash || this.power.canSlideFire)
    ) {
      this.buffered = false
      this.shoot()
      this.shotDelay = Math.max(0, this.shotDelay - overshoot)
      if (this.gun === OP && !this.power.ult) this.opDelay = Math.min(this.opDelay, this.shotDelay)
    }
  }
  syncCamera() {
    const c = this.camera
    steer(this)
    c.position.copy(this.p)
    c.rotation.set(clamp(this.pitch + this.kick, -89 * DEG, 89 * DEG), this.yaw - this.kickSide, 0, 'YXZ')
    const fov =
      worldFov(c.aspect, this.currentZoom(), this.aim) +
      (this.dash && !this.options.reduced
        ? Math.sin((Math.PI * this.dash) / (this.agent ? neon.sprint.slide : jet.dash.time)) * 5
        : 0)
    if (c.fov !== fov) {
      c.fov = fov
      c.updateProjectionMatrix()
    }
    c.updateMatrixWorld()
  }
  // Where the bullet actually goes: aim recoil only, never the camera punch.
  aimQuaternion(out = new T.Quaternion()) {
    return out.setFromEuler(
      new T.Euler(clamp(this.pitch + this.kick, -89 * DEG, 89 * DEG), this.yaw - this.kickSide, 0, 'YXZ'),
    )
  }
  trace(origin, dir, targets, spec = null) {
    const ray = new T.Ray(origin, dir),
      bb = new T.Box3(),
      point = V()
    const surface = { normal: V(0, 1, 0), kind: 'ground' }
    let closest = 80,
      target,
      part
    // Regions follow each player's stance. Walls and nearer players absorb the ray.
    for (let b of targets)
      if (b.hp > 0 && !b.shield) {
        const x = b.pos.x,
          z = b.pos.z,
          [base, scale] = stance(b.pos.y, b.crouch)
        for (let [where, h, w, d] of regions) {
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
    const { distance, retained } = throughCover(origin, dir, closest, surface, spec?.penetration)
    if (distance < closest - 1e-6) {
      closest = distance
      target = part = undefined
    }
    const end = ray.at(Math.max(0.05, closest - 0.015), V())
    return { ray, closest, target, part, surface, end, retained }
  }
  confirmHit(target, head, end, index) {
    this.hit = 0.19
    this.stats.hits++
    target.stun = 0.115
    target.marked = 1.1
    target.flinch = 0.15
    target.hitSide = Math.random() < 0.5 ? -1 : 1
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
    }
  }
  // One trigger path for the mouse, touch and the coach API.
  pull() {
    if (this.dm?.blocked || !this.hp) return
    this.fire = true
    if (this.power.kit.busy) {
      this.shoot()
      return
    }
    if (this.end || this.reload || this.swap || (this.dash && !this.power.canSlideFire)) return
    if (this.shotDelay > 0 && this.shotDelay <= 0.041) this.buffered = true
    if (this.shotDelay) return
    this.syncCamera()
    this.buffered = false
    this.shoot()
  }
  shoot() {
    if (!this.end && !this.dm?.blocked && this.hp > 0 && this.power.kit.fire()) return
    if (
      this.dm?.blocked ||
      this.end ||
      this.power.cast ||
      this.hp <= 0 ||
      (this.dash && !this.power.canSlideFire)
    )
      return
    this.cancelInspect()
    this.power.steering = null
    if (this.power.ult) return this.power.fire()
    if (this.swap || this.reload || this.shotDelay > 0 || (this.gun === OP && this.opDelay > 0)) return
    if (this.agent && this.boost) {
      this.boost = 0
      this.swap = this.swapDuration = guns[this.gun].equip[2]
      this.buffered = true
      return
    }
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
    if (this.dm?.me) this.dm.me.shield = 0
    if (this.gun === 2) {
      this.inspectKnife = this.drawKnife = 0
      this.heavy = this.heavyRequested || false
      this.heavyRequested = false
      this.slash = this.heavy ? 1 : -this.slash
      this.shotDelay = this.heavy ? 0.79 : g.rate
      this.stats.shots++
      fx.slice()
      const dir = V(0, 0, -1).applyQuaternion(this.aimQuaternion())
      const { closest, target, part, end } = this.trace(this.p, dir, this.rivals)
      const reach = closest <= 2.18
      this.dm?.shot(dir, reach ? part : null, end, this.heavy ? 5 : 2)
      if (reach && !target) {
        this.effects.spark(end, 0xffcc69, 6)
        fx.glance(true)
      }
      return
    }
    a.mag--
    this.stats.shots++
    const ads = !!g.ads && (this.gun === 0 ? this.aim === 1 : this.aim >= 0.82)
    this.shotDelay = interval(g, ads)
    const sniper = this.gun === OP
    if (sniper) {
      this.opDelay = this.shotDelay
      fx.operator(this)
    } else fx.trigger(this.gun === 1)
    const cone = (this.gun === 0 ? rifleSpread(this, ads) : spreadDegrees(g, this, ads)) * DEG
    this.lastCone = cone / DEG
    this.lastMove = this.gun === 0 ? Math.min(this.lastCone, movementError(this)) : 0
    const radius = Math.sqrt(Math.random()) * cone,
      angle = Math.random() * 2 * Math.PI
    const dir = V(Math.tan(radius * Math.cos(angle)), Math.tan(radius * Math.sin(angle)), -1)
      .normalize()
      .applyQuaternion(this.aimQuaternion())
    const { ray, closest, target, part, surface, end } = this.trace(this.p, dir, this.rivals, g)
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
    publish('flash', { id: this.dm?.me?.id ?? 0, pos: gun.flash.getWorldPosition(V()).toArray(), v: 1 })
    if (this.gun === 0 && !this.options.reduced)
      this.effects.eject(gun.root.localToWorld(V(0.044, 0.054, -0.095)), false)
    const shotId = sniper ? OP_HIT : this.gun
    this.dm?.shot(dir, part, end, shotId, ads)
    if (!target && closest < 72) {
      const normal = surface.normal,
        hard = ['cargo', 'box', 'rail'].includes(surface.kind)
      const offset = { cargo: 0.085, planter: 0.08, box: 0.111, hall: 0.157, rail: 0.047, ground: 0.013 }[
        surface.kind
      ]
      this.effects.mark(ray.at(closest, V()), normal, offset)
      this.effects.spark(end, hard ? 0xffba44 : 0xb2a797, hard ? 10 : 6, normal)
      fx.glance(hard)
    }
    const [side, up] = spray(
      this.gun,
      this.shotCount++,
      g.recoil,
      this.spread,
      this.kick,
      this.movePenalty === 6 ? this.moveError : 0,
      ads,
    )
    const damp = this.gun !== SHERIFF ? 1 : (1 - this.aim * 0.18) * (1 - this.crouch * 0.34)
    this.recoilDamp = damp
    this.kick += up * damp
    this.kickSide += side * damp
    this.shove = 1
    this.roll = Math.max(-1, Math.min(1, side * 80))
    this.viewPunch = Math.min(1.8, this.viewPunch + 0.42 + up * 5.2)
    this.viewRoll = Math.max(-1.1, Math.min(1.1, this.viewRoll + side * 3.4))
    // Move the crosshair with the aim recoil in the same frame as the shot.
    this.syncCamera()
    this.spread =
      this.gun === 0
        ? rifleBloom(this.shotCount, 0, interval(g, ads)) / 3
        : Math.min(1, this.spread + (this.gun === SHERIFF ? 0.5 : 0.25))
  }
  fall(b, dt) {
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
      m.engine?.sync(m.legs)
      if (b.death > 1.1) m.root.visible = false
      return
    }
  }
  hud(dt) {
    this.dm?.hud()
    const feed = $('feed')
    for (let i = feed.childElementCount - 1; i >= 0; i--) {
      const node = feed.children[i]
      if ((node.life -= dt) < 0) node.remove()
    }
    this.radarIn -= dt
    if (this.radarIn <= 0) {
      const spots = this.radarSpots
      spots.length = 0
      for (const b of this.rivals) {
        if (b.hp > 0 && (b.marked || this.dm?.me?.shield > 0) && !this.power.blocks(this.p, b.pos))
          spots.push(b.pos)
      }
      if (!this.dm?.practice)
        drawMap($('radar'), { x: this.p.x, z: this.p.z, yaw: this.yaw }, spots, this.power.kit)
      const place =
        Math.abs(this.p.z) > 16
          ? this.p.z > 0
            ? 'Bến Nam'
            : 'Bến Bắc'
          : Math.abs(this.p.x) < 5
            ? 'Đường giữa'
            : this.p.x < 0
              ? 'Khu A'
              : 'Khu B'
      if ($('location').textContent !== place) $('location').textContent = place
      this.radarIn = 0.048
    }
    const a = this.ammo[this.gun],
      g = guns[this.gun],
      low = this.hp < 35
    const prev = this.lastHud,
      p = this.power
    const stock = p.stock
    this.skills ??= skillBar($('agentSkill'))
    this.skills(this)
    const shock = Math.min(1, p.shock)
    if (prev.shock !== shock) $('shock').style.opacity = prev.shock = shock
    const intensity = this.options.reduced
      ? 0
      : Math.min(1, this.boost * 2 + this.dash * 5 + (this.agent && p.ult ? 1 : 0))
    if (prev.wind !== intensity) {
      $('wind').style.opacity = prev.wind = intensity
      $('wind').classList.toggle('moving', intensity > 0)
    }
    const time = Math.ceil(this.time)
    if (prev.time !== time) {
      $('clock').textContent = countdown(time)
      $('clock').style.color = time <= 10 ? '#ff6956' : 'white'
      prev.time = time
    }
    if (prev.hp !== this.hp) {
      $('hp').textContent = prev.hp = this.hp
      $('readout').classList.toggle('danger', low)
      $('ownPortrait').style.setProperty('--health', Math.max(0, this.hp) + '%')
    }
    if (prev.armor !== this.armor) $('shield').textContent = prev.armor = this.armor
    const kit = p.kit
    if (kit.active) {
      const count = kit.active === HEADHUNTER ? p.stock.q : kit.tour
      if (prev.gun !== -kit.active || prev.mag !== count) {
        prev.gun = -kit.active
        prev.mag = count
        $('hud').classList.remove('blade')
        $('gun').textContent = kit.spec.name
        $('mag').textContent = count
        $('reserve').textContent = ''
        $('mag').style.color = count === 1 ? '#ffb453' : 'white'
      }
    } else if (p.ult) {
      const count = Math.floor(p.ammo)
      if (prev.weaponCount !== count || prev.gun !== -1 || prev.ultTime !== Math.ceil(p.ult)) {
        prev.ultTime = Math.ceil(p.ult)
        prev.gun = -1
        prev.weaponCount = count
        $('hud').classList.remove('blade')
        $('gun').textContent = this.agent ? 'TIA ĐIỆN' : 'PHI DAO'
        $('mag').textContent = count
        $('reserve').textContent = this.agent ? Math.ceil(p.ult) + 's' : ''
        $('mag').style.color = 'white'
      }
    } else if (
      prev.gun !== this.gun ||
      prev.skin !== this.options.rifleSkin ||
      prev.mag !== a.mag ||
      prev.reserve !== a.reserve
    ) {
      prev.gun = this.gun
      $('hud').classList.toggle('blade', this.gun === 2)
      prev.skin = this.options.rifleSkin
      $('gun').textContent = this.gun === 0 && prev.skin === 1 ? 'GAIA' : g.name
      $('mag').textContent = prev.mag = a.mag
      $('reserve').textContent = prev.reserve = a.reserve
      $('mag').style.color = a.mag <= Math.max(1, Math.floor(g.size * 0.2)) ? '#ff745c' : 'white'
    }
    const hint =
      this.end || this.hp <= 0
        ? ''
        : kit.noticeTime || kit.lock || kit.placing
          ? kit.hint()
          : p.shock
            ? 'CHOÁNG'
            : kit.slow
              ? 'CHẬM'
              : this.agent === CHAMBER && kit.hint()
                ? kit.hint()
                : p.prime
                  ? 'Đang chuẩn bị lướt'
                  : p.window
                    ? keyLabel('KeyE') + ' · Lướt   ' + p.window.toFixed(1) + ' s'
                    : p.ult
                      ? this.agent
                        ? 'Giữ chuột trái · Tia điện'
                        : 'Chuột phải · Phóng hết dao'
                      : this.agent && this.boost
                        ? stock.needed
                          ? 'Trượt · Cần hạ thêm ' + stock.needed + ' mạng'
                          : p.sprintDelay
                            ? 'Đang tăng tốc'
                            : 'Chuột phải · Trượt'
                        : this.gun === 2 || this.reload || a.mag
                          ? ''
                          : a.reserve
                            ? keyLabel('KeyR') + ' · Nạp đạn'
                            : 'Hết đạn · ' + keyLabel('KeyV') + ' đổi súng'
    if ($('hint').textContent !== hint) $('hint').textContent = hint
    const inReach = this.agent === CHAMBER && kit.inRange && !p.stock.timers.e && this.hp > 0
    if (prev.reach !== inReach) {
      prev.reach = inReach
      $('hud').classList.toggle('anchorReach', inReach)
    }
    if (prev.warp !== !!kit.lock) {
      prev.warp = !!kit.lock
      $('hud').classList.toggle('warp', prev.warp)
    }
    if (prev.slow !== !!kit.slow) {
      prev.slow = !!kit.slow
      $('hud').classList.toggle('slowed', prev.slow)
    }
    if (prev.tour !== (kit.active === TOUR)) {
      prev.tour = kit.active === TOUR
      $('scope').classList.toggle('goldScope', prev.tour)
      prev.opZoom = -1
    }
    const hhScope = kit.active === HEADHUNTER ? T.MathUtils.smoothstep(this.aim, 0.48, 0.82) : 0
    if (prev.hhScope !== hhScope) {
      prev.hhScope = hhScope
      $('headhunterScope').hidden = !hhScope
      $('headhunterScope').style.opacity = hhScope
      const on = hhScope > 0.5
      $('hud').classList.toggle('hhScope', on && kit.active === HEADHUNTER)
      if (kit.active === HEADHUNTER && prev.hhOn !== on) {
        prev.hhOn = on
        fx.headhunterScope(on)
      }
    }
    const tourScope = kit.active === TOUR ? T.MathUtils.smoothstep(this.aim, 0.48, 0.82) : 0
    if (prev.tourScope !== tourScope) {
      prev.tourScope = tourScope
      $('tourScope').hidden = !tourScope
      $('tourScope').style.opacity = tourScope
      $('hud').classList.toggle('tourScope', tourScope > 0.5)
    }
    const level = kit.active === TOUR ? kit.level : this.zoomLevel
    const scope = kit.busy ? 0 : scopeStrength(this)
    if (prev.opZoom !== level || prev.zoomKey !== keyLabel('KeyZ')) {
      prev.zoomKey = keyLabel('KeyZ')
      prev.opZoom = level
      $('zoomLabel').textContent = guns[OP].ads.zoom[level] + '×   ·   ' + prev.zoomKey
    }
    $('zoomTouch').hidden =
      (kit.active ? kit.active !== TOUR : this.gun !== OP) || !this.zoom || !!this.power.ult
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
    if (
      this.gun === OP &&
      !this.end &&
      !this.options.reduced &&
      this.recoilTime < 0.79 &&
      this.recoilTime + dt >= 0.79
    )
      this.effects.eject(this.models[OP].root.localToWorld(V(0.047, 0, -0.051)), false)
    this.recoilTime += dt
    this.viewPunch *= Math.exp(-dt * 16)
    this.viewRoll *= Math.exp(-dt * 11)
    if (this.end) {
      this.end = Math.max(0, this.end - dt)
      this.shove = 0
      this.damage = Math.max(0, this.damage - dt)
      this.hit = Math.max(0, this.hit - dt)
      this.ribbon = Math.max(0, this.ribbon - dt)
      this.kick *= Math.exp(-dt * 10)
      this.syncCamera()
      if (!this.end) this.finish()
    } else {
      this.dm?.step(dt)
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
    if (this.gun === 0) m.select(this.options.rifleSkin)
    if (sniper) m.select(this.options.opSkin)
    this.gunArms.scale.setScalar(this.gun === 2 ? 0.86 : 1)
    if (this.gun === 2) return wield(this, m, this.options.reduced ? 0 : 1)
    const t = 1 - this.reload / guns[this.gun].reload
    const drop = pistol ? 0 : T.MathUtils.smootherstep(this.swap / this.swapDuration, 0.53, 1) * 0.425
    const weight = this.options.reduced ? 0.1 : 1
    const r = this.unseen ? 0.015 : this.recoilTime
    this.shove =
      Math.exp(-r * (pistol ? 13 : 19)) *
      (1.28 * Math.cos(r * (pistol ? 20 : 28)) + 0.13) *
      (0.26 + 0.74 * weight) *
      (1 - a * 0.36)
    if (!pistol && !sniper) this.shove = weaponPulse(r) * (this.options.reduced ? 0.5 : 1)
    if (pistol) {
      // The hand fans the hammer at ignition. The barrel lifts after the flash.
      this.shove =
        (T.MathUtils.smootherstep(r, 0.03, 0.085) - T.MathUtils.smootherstep(r, 0.105, 0.3)) *
        (0.26 + 0.74 * weight)
    }
    const roll = (this.roll || 0) * this.shove * 0.014
    const x = lerp((sniper ? 0.239 : pistol ? 0.18 : 0.274) * Math.min(1, this.camera.aspect), 0, a)
    const y = lerp(sniper ? -0.172 : pistol ? -0.082 : -0.166, sniper ? -0.063 : pistol ? -0.079 : -0.125, a)
    m.root.position.set(
      x,
      y - drop,
      lerp(sniper ? -0.648 : pistol ? -0.451 : -0.481, sniper ? -0.555 : pistol ? -0.345 : -0.74, a) +
        this.shove * (sniper ? 0.078 : pistol ? 0.046 : 0.055),
    )
    m.root.rotation.set(
      this.shove * (sniper ? 0.122 : pistol ? 0.54 : 3.5 * DEG) +
        (this.gun === 0 ? 0.131 * (1 - a) + 0.24 * a : -0.008 * (1 - a)) -
        drop,
      sniper ? 0.157 * (1 - a) : pistol ? 0.071 * (1 - a) : 0.12 * (1 - a) - 0.06 * a,
      -0.026 * (1 - a) + roll - (this.gun === 0 ? 1.2 * DEG * this.shove : 0),
      'YXZ',
    )
    gunMotion(this, m.root, 1 - a, weight)
    inspectGun(this, m.root)
    manipulate(this, m, t, Math.max(0, this.shove), this.camera.aspect)
    const intensity = this.unseen ? 1 : Math.max(0, 1 - r / (this.gun === 0 ? 0.07 : pistol ? 3 / 60 : 0.042))
    m.flash.visible = intensity > 0
    if (m.flash.visible) {
      m.flash.rotation.z = random(0, Math.PI)
      m.flash.scale.setScalar(
        (pistol ? 0.72 : 1) * (0.5 + 0.69 * intensity) * (this.options.reduced ? 0.24 : 1),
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
    probe?.hud()
    const skipHands = this.lastHud.scope === 1 || (this.dm && this.hp <= 0)
    if (!skipHands) this.pose()
    this.unseen = false
    this.effects.draw(this.options.reduced)
    updateOutlines(this.border, this.rivals, this.options.outline, innerWidth, innerHeight)
    const r = this.renderer
    r.info.reset()
    probe?.drawnPose()
    // The scene background color already clears color and depth in Three.
    this.visibility.draw(r, this.scene, this.camera, this.rivals, this.power)
    probe?.world(r.info.render)
    if (skipHands) return
    r.clearDepth()
    r.render(this.view, this.hands)
  }
}
