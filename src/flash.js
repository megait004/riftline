import { group, V, tube, box, mat, pack } from './mesh.js'
import { halo } from './impact.js'
import { clamp, visible, obstacle } from './arena.js'
import { fx } from './sound.js'

const $ = (id) => document.getElementById(id)
// A level throw travels just over 17 m before the fuse expires.
const radius = 21
function exposePlayer(g, p) {
  const delta = p.clone().sub(g.p)
  const distance = delta.length()
  if (g.end || distance > radius || !visible(p, g.p) || g.power.blocks(p, g.p)) return false
  // Mouse input can arrive between simulation ticks.
  g.syncCamera()
  const facing = distance < 0.25 ? 1 : g.camera.getWorldDirection(V()).dot(delta.normalize())
  if (facing <= 0.12) return false
  const exposure = clamp((facing - 0.12) / 0.7, 0, 1)
  g.blind = Math.max(g.blind, (2.12 - 0.067 * distance) * (0.3 + 0.7 * exposure))
  return true
}
export class Flashbang {
  constructor(game) {
    this.g = game
    const shell = (this.shell = group(game.scene))
    tube(shell, 0, 0, 0, 0.085, 0.085, 0.24, 0x192437, 12)
    for (const k of [-1, 1]) tube(shell, 0, 0.09 * k, 0, 0.089, 0.089, 0.024, mat(0xffbf45, true), 12)
    for (let i = 0; i < 6; i++) {
      const bar = group(shell)
      bar.rotation.y = (i * Math.PI) / 3
      box(bar, 0, 0, 0.083, 0.028, 0.114, 0.018, mat(0xfff694, true))
    }
    pack(shell, false, false)
    shell.scale.setScalar(0.72)
    this.lamp = halo(shell, 0xffb428, 0.9)
    this.burst = halo(game.scene, 0xffeaab, 2)
    this.velocity = V()
    this.trail = Array.from({ length: 12 }, () => halo(game.scene, 0xffc740, 0.18))
    this.reset()
  }
  reset() {
    this.charges = 2
    this.fuse = this.recover = this.flare = this.noteTime = this.motion = 0
    this.shell.visible = this.burst.visible = false
    this.trail.forEach((m) => (m.visible = false))
    $('flashMessage').textContent = ''
  }
  cast() {
    const g = this.g
    if (!this.charges || g.end || this.fuse || this.recover || g.reload || g.swap || g.dash) return false
    this.charges--
    this.fuse = 0.98
    this.motion = 0.34
    g.syncCamera()
    // Start to the left of the reticle, shortening the offset when throwing near cover.
    const offset = V(-0.214, -0.145, -0.387).applyQuaternion(g.camera.quaternion)
    const distance = offset.length()
    const space = obstacle(g.p, offset.normalize(), distance + 0.1)
    this.shell.position.copy(g.p).addScaledVector(offset, Math.max(0, space - 0.1))
    this.shell.rotation.set(-0.35, 0, -0.42)
    this.lamp.scale.setScalar(0.28)
    this.velocity.copy(g.camera.getWorldDirection(V())).multiplyScalar(17.4)
    this.velocity.y += 4.72
    this.shell.visible = true
    this.trailTimer = 0
    g.dm?.sendFlash(this)
    fx.throw()
    return true
  }
  pop() {
    const g = this.g,
      p = this.shell.position
    this.shell.visible = false
    this.flare = 0.31
    this.recover = 0.84
    this.fuse = 0
    this.burst.visible = true
    this.burst.position.copy(p)
    this.trail.forEach((m) => (m.visible = false))
    g.effects.spark(p, 0xffdf82, 26)
    fx.pop()
    if (g.hp > 0) exposePlayer(g, p)
  }
  step(dt) {
    const g = this.g
    this.motion = Math.max(0, this.motion - dt)
    this.noteTime = Math.max(0, this.noteTime - dt)
    this.recover = Math.max(0, this.recover - dt)
    if (this.flare > 0) {
      this.flare = Math.max(0, this.flare - dt)
      this.burst.visible = this.flare > 0
      this.burst.material.opacity = this.flare * 2.8 * (g.options.reduced ? 0.2 : 1)
      this.burst.scale.setScalar(3 + 10 * (1 - this.flare / 0.31))
    }
    if (!this.fuse) return
    const p = this.shell.position,
      v = this.velocity
    v.y -= 9.81 * dt
    const dir = v.clone().normalize(),
      travel = v.length() * dt,
      surface = { normal: V(0, 1, 0) }
    const distance = obstacle(p, dir, travel + 0.095, surface)
    if (distance < travel + 0.095) {
      p.addScaledVector(dir, Math.max(0, distance - 0.098))
      v.reflect(surface.normal).multiplyScalar(0.58)
      if (v.length() > 2.5) fx.bounce()
    } else p.addScaledVector(dir, travel)
    this.shell.rotation.x += dt * 15
    this.shell.rotation.z += dt * 9
    this.trailTimer -= dt
    if (this.trailTimer <= 0) {
      this.trailTimer = 0.018
      for (let i = this.trail.length - 1; i >= 0; i--) {
        const m = this.trail[i]
        m.visible = i === 0 || this.trail[i - 1].visible
        m.position.copy(i ? this.trail[i - 1].position : p)
        m.material.opacity = 0.84 - i * 0.07
      }
    }
    this.lamp.scale.setScalar(
      (0.9 + Math.sin(this.fuse * 33) * 0.27) * clamp((1.01 - this.fuse) * 9, 0.22, 1),
    )
    this.fuse -= dt
    if (this.fuse <= 0) this.pop()
  }
  hud() {
    const g = this.g
    const fade = g.end ? 0 : clamp(g.blind / 0.62, 0, 1)
    if (this.lastFade !== fade || this.dim !== g.options.reduced) {
      this.lastFade = fade
      this.dim = g.options.reduced
      const screen = $('dazzle')
      screen.style.opacity = fade * fade * (3 - 2 * fade)
      screen.classList.toggle('dim', !!this.dim)
    }
    if ($('nades').textContent !== String(this.charges)) $('nades').textContent = this.charges
    $('utility').classList.toggle('spent', !this.charges || !!this.fuse || !!this.recover)
    if (!this.noteTime && $('flashMessage').textContent) $('flashMessage').textContent = ''
  }
}
