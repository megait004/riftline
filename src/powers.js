import * as T from 'three'
import { V, group } from './mesh.js'
import { clamp, elevation, obstacle, visible } from './arena.js'
import { halo } from './impact.js'
import { fx } from './sound.js'

const tint = 0x73f9ff

const clock = () => ({ value: 0 })
// Flowing surface coordinates stay attached to the wall and the smoke sphere.
function veil(wall) {
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: { time: clock(), opacity: clock() },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;uniform float time,opacity;
 void main(){
 float x=v.x*6.283185,y=v.y,t=time;
 float a=sin(4.*x+t*2.+sin(y*11.-t))*.05+sin(x*11.-t*5.+y*14.)*.024;
 float p=y+a;
 ${
   wall
     ? `
 float arc=abs(p-.18-.04*sin(x*12.+t*9.));
 vec3 rgb=mix(vec3(.06,.21,.77),vec3(.08,.87,1.),.43+.26*sin(13.*p-3.*t)+.12*sin(22.*x+5.*t));
 rgb+=vec3(.9,1.,.45)*(.76*exp(-18.*arc)+.97*exp(-80.*arc))+vec3(.45,.85,1.)*smoothstep(.84,1.,p);
 gl_FragColor=vec4(rgb,opacity*(1.-smoothstep(.89,1.,p))); `
     : `
 float f=sin(p*18.+x*2.-t*3.+sin(x*2.+t));
 vec3 rgb=mix(vec3(.28,.47,.61),vec3(.72,.91,.96),.52+.19*f+.24*sin(p*9.+x*2.-t));
 rgb+=.18*smoothstep(.8,1.,f);
 gl_FragColor=vec4(rgb,opacity);`
 }
 }`,
  })
  const o = new T.Mesh(wall ? new T.PlaneGeometry(1, 1) : new T.SphereGeometry(1, 32, 20), material)
  return o
}
function shard(root, i) {
  const b = group(root)
  const metal = new T.Mesh(
    new T.OctahedronGeometry(1),
    new T.MeshPhongMaterial({ color: 0xcfeeff, emissive: 0x237092, flatShading: true, shininess: 90 }),
  )
  metal.scale.set(0.017, 0.008, 0.112)
  b.add(metal)
  const inset = new T.Mesh(new T.OctahedronGeometry(1), new T.MeshBasicMaterial({ color: 0x79ffff }))
  inset.scale.set(0.009, 0.011, 0.091)
  b.add(inset)
  const ring = new T.Mesh(new T.TorusGeometry(0.013, 0.003, 6, 16), inset.material)
  ring.position.z = 0.097
  b.add(ring)
  halo(b, tint, 0.15).material.opacity = 0.62
  b.position.set(i * 0.147, -0.014 + 0.054 * (Math.abs(i) - 1), -0.63)
  b.rotation.set(-0.62, -i * 0.46, i * 0.72)
  return b
}
function bolt(scene) {
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(new Float32Array(13 * 3), 3))
  const line = new T.Line(geo, new T.LineBasicMaterial({ color: 0x93fffe, transparent: true, opacity: 0.98 }))
  line.frustumCulled = false
  line.visible = false
  scene.add(line)
  return line
}
export class Powers {
  constructor(g) {
    this.g = g
    this.zones = []
    this.pool = []
    this.knives = group(g.view)
    this.blades = [-2, -1, 0, 1, 2].map((i) => shard(this.knives, i))
    this.arcs = [bolt(g.scene), bolt(g.scene), bolt(g.scene)]
    this.spark = halo(g.view, tint, 0.19)
    this.spark.position.set(0.127, -0.046, -0.51)
    this.reset()
  }
  reset() {
    for (const z of this.zones) z.mesh.visible = false
    this.pool.push(...this.zones)
    this.zones.length = 0
    this.knives.visible = this.spark.visible = false
    for (const arc of this.arcs) arc.visible = false
    Object.assign(this, {
      c: 0,
      q: 0,
      energy: 100,
      ult: 0,
      used: false,
      ammo: 0,
      shock: 0,
      cast: 0,
      arc: 0,
      volley: false,
      clock: 0,
      regen: 0,
    })
    this.g.boost = 0
  }
  action(key) {
    const g = this.g
    if (g.end || g.duel?.blocked) return true
    if (!['KeyC', 'KeyQ', 'KeyE', 'KeyX', 'AltFire'].includes(key)) return false
    if (g.nade.motion) return true
    const neon = g.agent
    if (key === 'AltFire') {
      if (neon && g.boost) {
        if (!g.ability && !g.jump && g.direction().lengthSq() > 0.05) {
          g.dash = 0.37
          g.ability = 6
          g.dir = g.direction().normalize()
          g.boost = 0
          fx.dash()
        }
        return true
      }
      if (this.ult) {
        if (!neon && !g.shotDelay && !g.dash && !this.cast) {
          this.volley = true
          g.syncCamera()
          this.fire()
        }
        return true
      }
      if (g.gun !== 2) return false
      if (!g.shotDelay && !g.swap && !g.dash) {
        g.heavyRequested = true
        g.syncCamera()
        g.shoot()
      }
      return true
    }
    if (key === 'KeyX') {
      if (this.used || g.dash) return true
      this.used = true
      this.ult = neon ? 12 : 75
      this.ammo = neon ? 40 : 5
      this.cast = 0.32
      g.zoom = false
      g.shotDelay = 0
      g.reload = g.swap = 0
      fx.pulse(neon, true)
      g.duel?.emit('power', { key })
    } else if (key === 'KeyE') {
      if (neon) {
        if (!g.boost && this.energy >= 12) {
          g.boost = 1
          g.reload = 0
          g.zoom = false
          fx.pulse(true, true)
        } else g.boost = 0
      } else if (!g.ability) {
        g.dir = g.direction()
        if (g.dir.lengthSq() < 0.05) g.dir = g.camera.getWorldDirection(V()).setY(0)
        g.dir.normalize()
        g.dash = 0.165
        g.buffered = false
        g.ability = 8
        fx.dash()
      }
    } else if (key === 'KeyQ' && !neon) {
      if (!this.q) {
        this.q = 9
        g.vy = 8.2
        g.boost = 0.68
        this.cast = 0.265
        fx.dash()
      }
    } else {
      const field = key === 'KeyC' ? 'c' : 'q'
      if (this[field] || g.dash) return true
      this[field] = key === 'KeyC' ? (neon ? 13 : 7) : 10
      g.syncCamera()
      const dir = g.camera.getWorldDirection(V())
      this.project(key, neon, g.p, dir, false)
      g.duel?.emit('power', { key, p: g.p.toArray(), dir: dir.toArray() })
      this.cast = 0.36
      g.reload = 0
    }
    g.cancelInspect()
    g.drawKnife = 0
    return true
  }
  zone(kind, p, life, delay = 0) {
    const i = this.pool.findIndex((z) => z.kind === kind)
    let z
    if (i !== -1) z = this.pool.splice(i, 1)[0]
    else {
      let mesh
      if (kind === 'wall' || kind === 'smoke') mesh = veil(kind === 'wall')
      else if (kind === 'stun') {
        mesh = new T.Mesh(
          new T.RingGeometry(0.84, 1, 48),
          new T.MeshBasicMaterial({
            color: 0x80edff,
            transparent: true,
            side: T.DoubleSide,
            depthWrite: false,
          }),
        )
        mesh.rotation.x = -Math.PI / 2
      } else {
        mesh = new T.Mesh(new T.SphereGeometry(0.098, 12, 8), new T.MeshBasicMaterial({ color: tint }))
        halo(mesh, 0x54abff, 0.76)
      }
      this.g.scene.add(mesh)
      z = { mesh, kind }
    }
    z.mesh.position.copy(p)
    z.mesh.visible = false
    Object.assign(z, { age: -delay, life, activated: false })
    this.zones.push(z)
    return z
  }
  project(key, neon, p, dir, remote) {
    fx.pulse(neon, true)
    if (key === 'KeyC' && neon) {
      const forward = dir.clone().setY(0).normalize()
      const right = V(-forward.z, 0, forward.x)
      for (const sign of [-1, 1]) {
        const start = p.clone().addScaledVector(right, sign * 1.96)
        start.y = elevation(start.z) + 1
        const length = obstacle(start, forward, 21)
        const z = this.zone('wall', start, 5.5)
        z.start = start
        z.dir = forward
        z.len = length
        z.side = right
        z.mesh.rotation.y = Math.atan2(-forward.z, forward.x)
      }
      return
    }
    const surface = { normal: V(0, 1, 0) }
    const d = obstacle(p, dir, neon ? 23 : 15, surface)
    const point = p.clone().addScaledVector(dir, Math.max(0, d - 0.12))
    const travel = d / 36
    const orb = this.zone('orb', p, travel + 0.001)
    orb.from = p.clone()
    orb.to = point
    if (!neon) {
      this.zone('smoke', point, 4.2, travel)
    } else {
      this.zone('stun', point, 0.98, travel).remote = remote
      const reflect = dir.clone().reflect(surface.normal).normalize()
      const distance = obstacle(point, reflect, 5.6)
      const next = point.clone().addScaledVector(reflect, Math.max(0, distance - 0.1))
      const bounce = this.zone('orb', point, 0.23, travel)
      bounce.from = point
      bounce.to = next
      this.zone('stun', next, 0.98, travel + 0.23).remote = remote
    }
  }
  blocks(a, b) {
    for (const z of this.zones) {
      if (!z.mesh.visible) continue
      if (z.kind === 'smoke') {
        const d = b.clone().sub(a),
          v = z.mesh.position.clone().sub(a)
        const t = clamp(v.dot(d) / (d.lengthSq() || 1), 0, 1)
        if (v.addScaledVector(d, -t).length() < z.mesh.scale.x) return true
      } else if (z.kind === 'wall') {
        const u = a.clone().sub(z.start),
          v = b.clone().sub(z.start)
        const p = u.dot(z.side),
          q = v.dot(z.side)
        if (p * q > 0 || p === q) continue
        const s = u.lerp(v, p / (p - q)).dot(z.dir)
        if (s >= 0 && s <= z.mesh.scale.x) return true
      }
    }
    return false
  }
  update(dt) {
    const g = this.g
    this.clock += dt
    for (const k of ['cast', 'shock', 'arc', 'q', 'c', 'ult', 'regen']) this[k] = Math.max(0, this[k] - dt)
    if (g.agent) {
      if (g.boost) {
        this.energy = Math.max(0, this.energy - dt * 13)
        if (!this.energy) g.boost = 0
      } else this.energy = Math.min(100, this.energy + dt * 8)
      if (this.ult && !this.regen) this.ammo = Math.min(40, this.ammo + dt * 27)
    }
    for (let i = this.zones.length - 1; i >= 0; i--) {
      const z = this.zones[i],
        m = z.mesh
      const t = (z.age += dt)
      if (t < 0) continue
      if (t >= z.life) {
        m.visible = false
        this.pool.push(z)
        this.zones.splice(i, 1)
        continue
      }
      m.visible = true
      if (z.kind === 'orb') {
        m.position.lerpVectors(z.from, z.to, t / z.life)
        continue
      }
      if (z.kind === 'stun') {
        m.position.y = elevation(m.position.z) + 0.065
        m.scale.setScalar(3.8 * Math.min(1, 0.14 + t * 2.5))
        m.material.opacity = t < 0.4 ? 0.63 : 1 - (t - 0.4) / 0.58
        if (!z.activated && t >= 0.4) {
          z.activated = true
          fx.pop()
          g.effects.spark(m.position, tint, 18)
          const inRange = (p) => p.distanceTo(m.position) < 4.25 && visible(m.position, p)
          if (!g.duel)
            for (const b of g.bots) if (b.hp > 0 && inRange(b.pos)) b.blinded = Math.max(b.blinded, 1.85)
          if ((!g.duel || z.remote) && inRange(g.p)) this.shock = 1.55
        }
        continue
      }
      m.material.uniforms.time.value = t
      m.material.uniforms.opacity.value = Math.min(1, (z.life - t) * 4)
      const growth = Math.min(1, t * 4.2)
      if (z.kind === 'smoke') m.scale.setScalar(2.55 * growth)
      else {
        m.position.copy(z.start).addScaledVector(z.dir, 0.5 * z.len * growth)
        m.position.y = 1.94
        m.scale.set(z.len * growth, 4.1, 1)
      }
    }
    for (const line of this.arcs) line.visible = this.arc > 0
  }
  fire() {
    const g = this.g,
      neon = !!g.agent
    if (this.cast || !this.ult || this.ammo < 1) return
    const burst = this.volley
    const n = burst ? this.ammo : 1
    this.volley = false
    this.ammo -= n
    this.regen = 0.36
    g.shotDelay = neon ? 0.053 : burst ? 0.56 : 0.205

    const dir = g.camera.getWorldDirection(V())
    let kill = false
    fx.pulse(neon)
    for (let i = 0; i < n; i++) {
      let ray = dir
      if (i) {
        const a = i * 2.4
        ray = V(0.043 * Math.cos(a), 0.043 * Math.sin(a), -1)
          .normalize()
          .applyQuaternion(g.camera.quaternion)
      }
      const { part, target, end } = g.trace(g.p, ray, g.bots)
      const origin = V(neon ? 0.16 : this.ammo % 2 ? 0.27 : -0.27, -0.1, -0.55)
        .applyQuaternion(g.camera.quaternion)
        .add(g.p)
      g.effects.trail(origin, end, tint)
      if (neon) {
        this.arc = 0.066
        for (const line of this.arcs) {
          const pos = line.geometry.attributes.position
          const v = V()
          for (let j = 0; j < 13; j++) {
            v.lerpVectors(origin, end, j / 12)
            if (j && j < 12) v.addScalar((Math.random() - 0.5) * 0.118)
            pos.setXYZ(j, v.x, v.y, v.z)
          }
          pos.needsUpdate = true
        }
      }
      g.stats.shots++
      if (g.duel) g.duel.shot(ray, part, end, neon ? 4 : 3)
      else if (target) {
        target.hp -= neon ? (part === 'head' ? 36 : 16) : part === 'head' ? 150 : 50
        g.confirmHit(target, part === 'head', end, neon ? 4 : 3)
        if (target.hp <= 0) kill = true
      } else g.effects.spark(end, tint, 3)
      if (g.end) break
    }
    if (!neon && kill && !burst) this.ammo = 5
    if (!neon && !this.ammo) this.ult = 0
  }
  pose() {
    const g = this.g
    const neon = g.agent
    const sprint = neon && g.boost && !this.ult
    this.knives.visible = !!this.ult && !neon
    this.spark.visible = !!((neon && this.ult) || this.cast)
    if (!this.ult && !this.cast && !sprint && !(g.dash && !neon)) return false
    for (const m of g.models) m.root.visible = false
    g.effects.flashlight.intensity = 0
    if (this.knives.visible)
      for (let i = 0; i < 5; i++) {
        const b = this.blades[i]
        b.visible = i < this.ammo
        b.position.y = -0.12 + Math.abs(i - 2) * 0.072 + Math.sin(this.clock * 3 + i) * 0.009
        b.position.x = (i - 2) * 0.153 + (i === 2 ? 0.105 : 0)
        b.rotation.z = this.clock * 1.3 + i
      }
    g.grasp.cast(neon, !!sprint, this.cast, this.clock, g.shotDelay, !!this.ult)
    return true
  }
}
