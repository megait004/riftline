import * as T from 'three'
import { V, tex, group, tube, pack } from './mesh.js'
import { clamp } from './arena.js'
const axis = V(0, 0, 1),
  tmp = new T.Object3D(),
  color = new T.Color()
function burstTexture() {
  return tex(128, 128, (c) => {
    const glow = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    glow.addColorStop(0, '#fff')
    glow.addColorStop(0.12, '#fff9')
    glow.addColorStop(0.4, '#fff3')
    glow.addColorStop(1, '#fff0')
    c.fillStyle = glow
    c.fillRect(0, 0, 128, 128)
  })
}
export function halo(parent, paint, size) {
  const sprite = new T.Sprite(
    new T.SpriteMaterial({
      map: lightMap,
      color: paint,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  )
  sprite.scale.set(size, size, 1)
  parent.add(sprite)
  return sprite
}
const lightMap = burstTexture()
function marks() {
  return tex(128, 128, (c) => {
    c.translate(64, 64)
    const g = c.createRadialGradient(0, 0, 2, 0, 0, 62)
    g.addColorStop(0, '#11151b')
    g.addColorStop(0.28, '#19222b')
    g.addColorStop(0.37, '#a38b72')
    g.addColorStop(0.48, '#4e392ccc')
    g.addColorStop(1, '#584b3500')
    c.fillStyle = g
    c.fillRect(-64, -64, 128, 128)
    c.fillStyle = '#272532a8'
    for (let i = 0; i < 18; i++) {
      c.rotate(2.4)
      c.fillRect(18 + Math.random() * 22, 0, Math.random() * 13 + 3, 3)
    }
  })
}
// One instanced draw for moving fragments, one for all scorch marks.
function instances(parent, geometry, material, count) {
  const m = new T.InstancedMesh(geometry, material, count)
  m.frustumCulled = false
  m.instanceMatrix.setUsage(T.DynamicDrawUsage)
  m.count = 0
  parent.add(m)
  return m
}
export class Effects {
  constructor(scene, view) {
    this.pool = Array.from({ length: 128 }, () => ({ p: V(), v: V(), life: 0 }))
    this.at = 0
    this.streaks = instances(
      scene,
      new T.OctahedronGeometry(),
      new T.MeshBasicMaterial({ toneMapped: false }),
      this.pool.length,
    )
    // Allocate the instanced color attribute before compiling the shader.
    this.streaks.setColorAt(0, color.set(0xffffff))
    this.streaks.instanceColor.setUsage(T.DynamicDrawUsage)
    this.scars = instances(
      scene,
      new T.PlaneGeometry(1, 1),
      new T.MeshBasicMaterial({
        map: marks(),
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
      48,
    )
    this.casings = Array.from({ length: 6 }, () => {
      const o = group(view)
      tube(o, 0, 0, 0, 0.006, 0.006, 0.04, 0xfbb94e, 10)
      tube(o, 0, -0.02, 0, 0.007, 0.007, 0.003, 0xd59033, 10)
      tube(o, 0, 0.0205, 0, 0.005, 0.005, 0.001, 0x543721, 10)
      pack(o, false, false)
      o.visible = false
      return { o, life: 0, v: V() }
    })
    this.cas = 0
    this.hitGlow = halo(scene, 0xffffff, 1)
    this.hitGlow.visible = false
    this.flashlight = new T.PointLight(0xffb35b, 0, 1.55, 2)
    view.add(this.flashlight)
    this.reset()
  }
  reset() {
    this.particleTime = 0
    this.scars.count = this.nextMark = this.streaks.count = 0
    for (const e of this.pool) e.life = 0
    for (const c of this.casings) {
      c.life = 0
      c.o.visible = false
    }
    this.hitGlow.visible = this.streaks.visible = this.scars.visible = false
    this.glowTime = 0
  }
  eject(pos, pistol) {
    const c = this.casings[this.cas++ % this.casings.length]
    c.life = 0.45
    c.o.position.copy(pos)
    c.o.visible = true
    c.o.scale.setScalar(pistol ? 0.74 : 1)
    c.v.set(0.98 + Math.random() * 0.52, 1.4 + Math.random() * 0.52, -0.4 + Math.random() * 0.3)
    c.o.rotation.set(1, 0.45, 0.9)
  }
  mark(pos, normal, offset) {
    tmp.position.copy(pos).addScaledVector(normal, offset + 0.005)
    tmp.quaternion.setFromUnitVectors(axis, normal)
    tmp.rotateZ(Math.random() * 6.28)
    tmp.scale.setScalar(0.165 + Math.random() * 0.065)
    tmp.updateMatrix()
    this.scars.setMatrixAt(this.nextMark++ % 48, tmp.matrix)
    this.scars.count = Math.min(48, this.nextMark)
    this.scars.visible = true
    this.scars.instanceMatrix.needsUpdate = true
  }
  particle(p, life, tint) {
    const e = this.pool[this.at++ % this.pool.length]
    e.p.copy(p)
    this.particleTime = Math.max(this.particleTime, life)
    e.life = e.full = life
    e.tint = tint
    return e
  }
  trail(a, b, tint) {
    const e = this.particle(a, 0.064, tint)
    e.v.subVectors(b, a)
    e.ray = true
  }
  spark(pt, tint, count = 5, normal = null) {
    for (let i = 0; i < count; i++) {
      const e = this.particle(pt, 0.085 + Math.random() * 0.18, i % 3 ? tint : 0xfff3ba)
      e.ray = false
      e.v.set(Math.random() - 0.5, Math.random() - 0.32, Math.random() - 0.5)
      if (normal && e.v.dot(normal) < 0) e.v.reflect(normal)
      e.v.normalize().multiplyScalar(1.85 + Math.random() * (count > 10 ? 5.9 : 3.6))
    }
  }
  contact(pos, rival, head, dead) {
    this.spark(pos, head ? 0xffc03c : 0xff542c, dead ? 23 : 10)
    // Keep the confirmation attached to the local point on the moving target.
    this.follow = rival.body
    this.local = rival.body.worldToLocal(pos.clone())
    this.glowTime = 0.155
    this.hitGlow.material.color.set(head ? 0xffb22d : 0xff4933)
    this.hitGlow.visible = true
    this.strength = dead ? 1.6 : 1
  }
  update(dt) {
    if (this.glowTime > 0) {
      this.glowTime -= dt
      this.hitGlow.visible = this.glowTime > 0
    }
    for (const c of this.casings)
      if (c.life > 0) {
        c.life -= dt
        c.v.y -= 10 * dt
        c.o.visible = c.life > 0
        c.o.position.addScaledVector(c.v, dt)
        c.o.rotation.z += dt * 25
        c.o.rotation.y += dt * 18
      }
    if (this.particleTime <= 0) return
    this.particleTime -= dt
    for (const e of this.pool)
      if (e.life > 0) {
        e.life -= dt
        if (!e.ray) {
          e.p.addScaledVector(e.v, dt)
          e.v.y -= 13.2 * dt
        }
      }
  }
  draw(reduced) {
    if (this.hitGlow.visible) {
      const f = this.glowTime / 0.155
      this.hitGlow.position.copy(this.local)
      this.follow.localToWorld(this.hitGlow.position)
      this.hitGlow.material.opacity = f * (reduced ? 0.48 : 1)
      this.hitGlow.scale.setScalar(this.strength * (1.9 - f))
    }
    if (this.particleTime <= 0) {
      this.streaks.visible = false
      this.streaks.count = 0
      return
    }
    let n = 0
    for (const e of this.pool)
      if (e.life > 0) {
        const f = e.life / e.full,
          d = e.v.length()
        if (d < 0.001) continue
        tmp.position.copy(e.p)
        if (e.ray) {
          // Short moving segment, never a full laser from the camera to the target.
          const progress = 1 - Math.pow(f, 2.7),
            tail = clamp(progress - 0.41, 0, 1),
            lead = Math.min(progress + 0.37, 1)
          tmp.position.addScaledVector(e.v, (tail + lead) / 2)
          const width = (0.009 + d * 0.00041) * Math.sqrt(f)
          tmp.scale.set(width, width, d * (lead - tail) * 0.5)
        } else {
          const w = (reduced ? 0.016 : 0.027) * Math.sqrt(f)
          tmp.scale.set(w, w, d * 0.039 * f)
        }
        tmp.quaternion.setFromUnitVectors(axis, tmp.up.copy(e.v).normalize())
        tmp.updateMatrix()
        this.streaks.setMatrixAt(n, tmp.matrix)
        this.streaks.setColorAt(n++, color.set(e.tint).multiplyScalar(0.48 + f * 0.95))
      }
    this.streaks.visible = n > 0
    this.streaks.count = n
    if (n) {
      this.streaks.instanceMatrix.needsUpdate = true
      this.streaks.instanceColor.needsUpdate = true
    }
  }
}
