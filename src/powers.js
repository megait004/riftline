import { ChamberKit } from './chamber.js'
import { CHAMBER, chamber } from './abilities.js'
import * as T from 'three'
import { V, group, pack, mesh } from './mesh.js'
import { clamp, elevation, obstacle } from './arena.js'
import { rod } from './craft.js'
import { halo } from './impact.js'
import { fx } from './sound.js'
import { jet, neon, stock, award, killPoints, ultCostFor, cooldownOf, chargesOf } from './abilities.js'

const tint = 0x73f9ff

const clock = () => ({ value: 0 })
// Seamless, repeatable turbulence shared by all active clouds. Bake the
// octaves once so the fragment shader only needs a pair of filtered samples.
let wisps
function smokeNoise() {
  if (wisps) return wisps
  const side = 256,
    data = new Uint8Array(side * side)
  let seed = 2027
  for (const scale of [8, 16, 32, 64]) {
    const grid = Float32Array.from({ length: scale * scale }, () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed / 4294967296
    })
    const size = side / scale,
      mask = scale - 1
    for (let y = 0; y < side; y++) {
      const v = y / size,
        j = v | 0,
        ty = v - j,
        b = ty * ty * (3 - 2 * ty)
      for (let x = 0; x < side; x++) {
        const u = x / size,
          i = u | 0,
          tx = u - i,
          a = tx * tx * (3 - 2 * tx)
        const k = (i + 1) & mask,
          m = j * scale,
          n = ((j + 1) & mask) * scale
        const sample =
          (grid[m + i] * (1 - a) + grid[m + k] * a) * (1 - b) + (grid[n + i] * (1 - a) + grid[n + k] * a) * b
        data[y * side + x] += Math.round(sample * (1080 / scale))
      }
    }
  }
  wisps = new T.DataTexture(data, side, side, T.RedFormat)
  wisps.wrapS = wisps.wrapT = T.RepeatWrapping
  wisps.minFilter = wisps.magFilter = T.LinearFilter
  wisps.needsUpdate = true
  return wisps
}
function electricWall() {
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    forceSinglePass: true,
    uniforms: { time: clock(), opacity: clock() },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;uniform float time,opacity;
 void main(){
 float x=v.x*6.283185,y=v.y,t=time;
 float a=sin(4.*x+t*2.+sin(y*11.-t))*.05+sin(x*11.-t*5.+y*14.)*.024;
 float p=y+a;
 float rise=x*7.+.55*sin(y*6.-t*4.);
 float crest=.93+.025*sin(rise*1.6+t*5.)+.034*sin(rise*3.-t*2.);
 float flame=.07+.14*pow(max(0.,sin(rise*1.6+sin(t*4.+rise*3.))),3.)+.026*sin(rise*5.-t*5.);
 vec3 rgb=mix(vec3(.015,.22,.76),vec3(.01,.69,.98),1.-smoothstep(.15,.99,clamp(p,0.,1.)));
 float wave=sin(rise*1.7-5.*p+t*3.+sin(rise+y*8.+t*4.));
 rgb+=vec3(.09,.18,.13)*smoothstep(.48,1.,wave)*(.15+.78*(1.-y));
 rgb=mix(rgb,vec3(.24,.95,1.),1.-smoothstep(flame,flame+.105,y));
 rgb=mix(rgb,vec3(.99,1.,.44),1.-smoothstep(.1*flame,flame,y));
 rgb+=vec3(1.,1.,.83)*(1.-smoothstep(.02,.052,y));
 gl_FragColor=vec4(rgb,opacity*(1.-smoothstep(crest-.008,crest,y)));
 }`,
  })
  return new T.Mesh(new T.PlaneGeometry(1, 1), material)
}

// The surface blocks vision in either direction. Intersect the camera
// ray with the actual sphere, including when the boundary is closer than
// the camera near plane. Write entry depth outside, exit depth inside.
function cloudShell() {
  const material = new T.ShaderMaterial({
    uniforms: { time: clock(), wisps: { value: smokeNoise() }, inside: { value: false } },
    vertexShader: `
      varying vec3 ray;
      varying vec4 sphere;
      varying vec2 depth;
      void main() {
        vec3 c = modelViewMatrix[3].xyz;
        float r = length(modelViewMatrix[0].xyz);
        sphere = vec4(c, r);
        vec2 f = vec2(projectionMatrix[0].x, projectionMatrix[1].y);
        depth = vec2(-projectionMatrix[2].z, projectionMatrix[3].z);
        vec2 clip = position.xy;
        // Restrict distant clouds to the projected bounds of their box.
        if (-c.z > r + .001) {
          vec2 lo = (c.xy - r) * f, hi = (c.xy + r) * f;
          vec2 a = min(lo / (-c.z - r), lo / (-c.z + r));
          vec2 b = max(hi / (-c.z - r), hi / (-c.z + r));
          clip = mix(a, b, uv);
        }
        ray = vec3(clip / f, -1.);
        gl_Position = vec4(clip, 0., 1.);
      }`,
    fragmentShader: `
      varying vec3 ray;
      varying vec4 sphere;
      varying vec2 depth;
      uniform bool inside;
      uniform float time;
      uniform sampler2D wisps;
      void main() {
        vec3 c = sphere.xyz;
        float r = sphere.w;
        float a = dot(ray, ray), b = dot(ray, c);
        float d = b*b - a*(dot(c,c) - r*r);
        if (!inside && (b <= 0. || d < 0.)) discard;
        float h = sqrt(max(0.,d));
        float z = (b + (inside ? h : -h)) / a;
        gl_FragDepth = clamp(.5 + .5*(depth.x + depth.y/max(.00001,z)),0.,1.);
        vec3 n = transpose(mat3(viewMatrix)) * ((z * ray - c) / max(r,.00001));
        float t = time;
        if (inside) {
          // Diffuse blue inner lining. No tint or overlay on nearer objects.
          vec2 p = vec2(n.x + .37*n.z,n.y) * .55;
          float ripple = texture2D(wisps, p + vec2(.045*t,.12*sin(3.*p.x+t*.38))).r;
          float light = .55 + .30*n.y + .32*(ripple-.5);
          gl_FragColor = vec4(mix(vec3(.30,.43,.56),vec3(.66,.80,.85),light),1.);
          return;
        }
        float x = atan(n.z,-n.x), y = .5 + asin(clamp(n.y,-1.,1.))*.318309886;
        float curl = sin(4.*x+t*2.+sin(y*11.-t))*.05+sin(x*11.-t*5.+y*14.)*.024;
        float edge = 1.-h/(max(r,.00001)*sqrt(a));
        vec2 coord=vec2(x*.318309886+t*.14,y*1.58);
        float a1=texture2D(wisps,coord).r;
        float a2=texture2D(wisps,coord*2.+vec2(-t*.20,a1*.29)).r;
        float wispy=(a1-.5)*.68+(a2-.5)*.34;
        float band=sin(y*29.+x*2.+wispy*4.-t*4.+curl*6.);
        float lit=clamp(.25+y*.44+wispy+band*.108,0.,1.);
        vec3 rgb=mix(vec3(.18,.30,.48),vec3(.74,.87,.94),lit);
        rgb+=vec3(.105,.135,.137)*smoothstep(.78,.96,band)*smoothstep(.28,.62,a2);
        rgb+=vec3(.25,.29,.25)*smoothstep(.42,.99,edge);
        gl_FragColor=vec4(rgb,1.);
      }`,
  })
  const shell = new T.Mesh(new T.PlaneGeometry(2, 2), material)
  shell.renderOrder = -5
  return shell
}

function contains(z, point) {
  return point.distanceToSquared(z.mesh.position) <= z.mesh.scale.x ** 2
}
// Grow an opaque boundary and contract it on expiry. The gameplay radius,
// radar mask and renderer must always use the same value.
function sizeSmoke(z) {
  const grow = clamp(z.age / jet.smoke.deploy, 0, 1)
  const radius = jet.smoke.radius * (1 - (1 - grow) ** 3) * clamp((z.life - z.age) / 0.09, 0, 1)
  z.mesh.scale.setScalar(radius)
  z.mesh.visible = radius > 0
  z.mesh.material.uniforms.time.value = z.age
}
// Batch the solids and share the meshes among the five viewmodel blades.
let knife
function shard(root) {
  if (!knife) {
    knife = group()
    const prism = new T.OctahedronGeometry(1)
    mesh(knife, prism, 0xdce7ee, 0, 0, -0.052).scale.set(0.034, 0.011, 0.095)
    mesh(knife, prism, 0x233644, 0, 0, -0.035).scale.set(0.023, 0.012, 0.072)
    mesh(knife, prism, 0x77faff, 0, 0, -0.019).scale.set(0.009, 0.014, 0.025)
    rod(knife, 0, 0, 0.065, 0.011, 0.087, 0x192a35, 8)
    for (let i = 0; i < 4; i++) rod(knife, 0, 0, 0.046 + 0.015 * i, 0.012, 0.004, 0x4e5963, 8)
    mesh(knife, new T.TorusGeometry(0.017, 0.005, 5, 14), 0xd2dade, 0, 0, 0.121)
    pack(knife, false, false)
  }
  const b = knife.clone()
  root.add(b)
  halo(b, tint, 0.092).material.opacity = 0.64
  return b
}
function warningField(parent) {
  const glow = new T.Mesh(
    new T.CylinderGeometry(1, 1, 1, 48, 1, true),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { phase: clock() },
      vertexShader:
        'varying vec2 coords;void main(){coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 coords;uniform float phase;
      void main(){
       float x=coords.x*6.2831853, y=coords.y;
       float stripe=pow(max(0.,cos(12.*x)),18.);
       float pulse=max(0.,phase-.87)*6.;
       float edge=abs(y-.88+.04*sin(x*12.+phase*15.));
       float energy=.12+.3*stripe+.24*exp(-20.*edge)+.28*exp(-13.*y);
       gl_FragColor=vec4(mix(vec3(.17,.62,1.),vec3(1.,1.,.35),min(1.,pulse)),energy*(1.-smoothstep(.86,1.,y))*(1.-smoothstep(1.,1.35,phase)));
      }`,
    }),
  )
  glow.rotation.x = Math.PI / 2
  glow.position.z = 0.26
  glow.scale.y = 0.52
  parent.add(glow)
}
// View-space taper ends at the reticle. The world arcs still end at the
// simulated hit and are occluded by the scene.
function beamCore(view) {
  const glow = new T.Mesh(
    new T.PlaneGeometry(0.134, 0.069),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader:
        'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;void main(){
      float w=abs(2.*v.y-1.)/(.14+.86*v.x);
      float a=(1.-smoothstep(.05,.99,w))*smoothstep(.01,.29,v.x);
      vec3 color=mix(vec3(.08,.36,1.),vec3(.78,1.,1.),1.-smoothstep(.1,.39,w));
      gl_FragColor=vec4(color,a*(1.-smoothstep(.9,1.,v.x)));
    }`,
    }),
  )
  glow.position.set(0.066, -0.026, -0.61)
  glow.rotation.z = -0.39
  view.add(glow)
  return glow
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
    this.kit = new ChamberKit(this)
    this.zones = []
    this.pool = []
    this.knives = group(g.view)
    this.blades = Array.from({ length: jet.knives.count }, () => shard(this.knives))
    this.arcs = [bolt(g.scene), bolt(g.scene), bolt(g.scene)]
    this.core = beamCore(g.view)
    this.spark = halo(g.view, tint, 0.19)
    this.spark.position.set(0.127, -0.046, -0.51)
    this.reset()
  }
  reset(keepWorld = false) {
    this.kit.reset(keepWorld)
    if (!keepWorld) {
      for (const z of this.zones) z.mesh.visible = false
      this.pool.push(...this.zones)
      this.zones.length = 0
    }
    this.core.visible = this.knives.visible = this.spark.visible = false
    for (const arc of this.arcs) arc.visible = false
    Object.assign(this, {
      stock: stock(this.g.agent),
      energy: 100,
      ult: 0,
      ammo: 0,
      shock: 0,
      cast: 0,
      gesture: '',
      lastHand: 1,
      castDuration: 1,
      arc: 0,
      volley: false,
      clock: 0,
      regen: 0,
      prime: 0,
      window: 0,
      ascent: 0,
      sprintDelay: 0,
      steering: null,
      beamActive: false,
      suspended: 0,
      slideLock: 0,
    })
    this.g.boost = 0
  }
  windup(duration) {
    this.cast = this.castDuration = duration
    this.g.buffered = false
  }
  get sprinting() {
    return !!(this.g.agent === 1 && (this.g.boost || this.ult))
  }
  get canSlideFire() {
    return !!(this.g.agent && this.g.dash && !this.slideLock)
  }
  credit(kill, gun, burst) {
    award(this.stock, kill ? killPoints : 0)
    if (!kill) return
    if (this.g.agent === 1 && (this.ult || this.suspended)) {
      this.energy = 100
      if (this.ult) this.ult = neon.beam.duration
      else this.suspended = neon.beam.duration
    }
    if (!this.g.agent && gun === 3 && !burst) {
      this.ammo = jet.knives.count
      // A confirmation for the last blade can arrive after local exhaustion.
      if (!this.suspended) {
        if (!this.ult) {
          this.windup(0.5)
          this.g.dm?.emit('power', { key: 'resume' })
        }
        this.ult = Infinity
      }
    }
  }
  holster() {
    this.kit.stow()
    this.steering = null
    if (this.ult) {
      this.suspended = this.ult
      this.g.dm?.emit('power', { key: 'stow' })
    }
    this.ult = 0
    this.beamActive = false
  }
  action(key) {
    const g = this.g
    if (g.end || g.dm?.blocked) return true
    if (g.agent === CHAMBER && (key !== 'AltFire' || this.kit.busy)) return this.kit.action(key)
    if (!['KeyC', 'KeyQ', 'KeyE', 'KeyX', 'AltFire'].includes(key)) return false
    if (key === 'AltFire' && this.cast) return true
    const agent = g.agent
    if (key === 'AltFire') {
      if (this.sprinting) {
        const dir = g.direction()
        if (
          this.stock.timers.e <= 0 &&
          !this.sprintDelay &&
          !this.cast &&
          !g.dash &&
          !g.jump &&
          !g.vy &&
          !(this.ult && g.fire) &&
          dir.lengthSq() > 0.05 &&
          dir.dot(V(-Math.sin(g.yaw), 0, -Math.cos(g.yaw))) >= -0.001
        ) {
          this.stock.timers.e = cooldownOf(agent, 'e')
          g.dash = neon.sprint.slide
          this.slideLock = this.ult ? 0 : 0.2
          g.dir = dir.normalize()
          g.boost = 0
          g.dm?.emit('power', { key: 'slide' })
          fx.dash()
        }
        return true
      }
      if (this.ult) {
        if (!agent && !g.shotDelay && !g.dash && !this.cast) {
          this.volley = true
          g.syncCamera()
          this.fire()
        }
        return true
      }
      if (g.gun !== 2) return false
      if (!g.shotDelay && !g.swap && !g.dash && !this.cast) {
        g.heavyRequested = true
        g.syncCamera()
        g.shoot()
      }
      return true
    }
    // A prepared Tailwind can carry Jett across cover during Updraft.
    const windAction = key === 'KeyE' && !agent && (!this.window || this.ascent > 0)
    if ((this.cast && !windAction) || g.dash) return true
    if (key === 'KeyX') {
      if (this.ult) return true
      this.gesture = key
      const resume = !!this.suspended
      if (this.suspended) {
        this.ult = this.suspended
        this.suspended = 0
        this.windup(agent ? 0.333 : 0.5)
        g.dm?.emit('power', { key: 'resume' })
      } else {
        if (this.stock.points < ultCostFor(this.g.agent)) return true
        this.stock.points = 0
        this.ult = agent ? neon.beam.duration : Infinity
        this.ammo = agent ? neon.beam.count : jet.knives.count
        if (agent) this.energy = 100
        this.windup(agent ? neon.beam.windup : jet.knives.windup)
        g.dm?.emit('power', { key })
      }
      g.zoom = false
      g.boost = g.shotDelay = g.reload = g.swap = 0
      if (agent || resume) fx.pulse(agent, true)
      else fx.jett('blades')
    } else if (key === 'KeyE') {
      if (agent) {
        if (this.ult) return true
        if (g.boost) g.boost = 0
        else if (this.energy >= 10 && !this.suspended) {
          g.boost = 1
          this.sprintDelay = neon.sprint.windup
          if (g.reload) g.dm?.emit('cancelReload')
          g.reload = 0
          g.zoom = false
          fx.pulse(true, true)
        }
      } else if (this.window) {
        this.window = 0
        g.dir = g.direction()
        if (g.dir.lengthSq() < 0.05) g.dir.set(-Math.sin(g.yaw), 0, -Math.cos(g.yaw))
        g.dir.normalize()
        g.dash = jet.dash.time
        this.stock.timers.e = cooldownOf(g.agent, 'e')
        g.buffered = false
        g.dm?.emit('power', { key: 'dash' })
        fx.jett('dash')
      } else {
        if (this.prime || this.stock.timers.e > 0) return true
        this.prime = jet.dash.prepare
        g.dm?.emit('power', { key: 'prime' })
        fx.pulse(false)
      }
    } else {
      const field = key === 'KeyC' ? 'c' : 'q'
      if (!this.stock[field]) return true
      this.gesture = key
      this.stock[field]--
      this.stock.timers[field] = cooldownOf(g.agent, field)
      g.syncCamera()
      const dir = V(0, 0, -1).applyQuaternion(g.aimQuaternion())
      if (!agent && key === 'KeyQ') {
        this.ascent = jet.lift.time
        g.vy = 0
        g.boost = jet.lift.time
        this.windup(jet.lift.time)
        fx.jett('lift')
      } else {
        this.project(key, agent, g.p, dir, false, g.dm?.me?.id)
        this.windup(!agent ? jet.smoke.cast : key === 'KeyC' ? neon.wall.cast : neon.stun.cast)
      }
      g.dm?.emit('power', { key, p: g.p.toArray(), dir: dir.toArray() })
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
      if (kind === 'wall') mesh = electricWall()
      else if (kind === 'smoke') mesh = cloudShell()
      else if (kind === 'stun') {
        mesh = new T.Mesh(
          new T.RingGeometry(0.982, 1, 48),
          new T.MeshBasicMaterial({
            color: 0x80edff,
            transparent: true,
            side: T.DoubleSide,
            depthWrite: false,
          }),
        )
        mesh.rotation.x = -Math.PI / 2
        warningField(mesh)
      } else {
        mesh = new T.Mesh(
          new T.SphereGeometry(0.098, 12, 8),
          new T.MeshBasicMaterial({ color: kind === 'orb' ? 0xfffe70 : tint }),
        )
        halo(mesh, 0x54abff, 0.76)
      }
      this.g.scene.add(mesh)
      z = { mesh, kind }
    }
    z.nextTurn = 0
    z.mesh.position.copy(p)
    z.mesh.visible = false
    if (kind === 'smoke') this.g.radarIn = 0
    Object.assign(z, { age: -delay, life, activated: false })
    if (kind === 'smoke') sizeSmoke(z)
    this.zones.push(z)
    return z
  }
  project(key, agent, p, dir, remote, owner) {
    if (remote || agent) fx.pulse(agent, true)
    else fx.jett('cloud')
    if (!agent) {
      const cloud = this.zone('cloud', p, jet.smoke.flight)
      cloud.owner = owner
      cloud.dir = dir.clone()
      if (!remote) this.steering = cloud
      return
    }
    if (key === 'KeyC') {
      const forward = dir.clone().setY(0).normalize()
      const right = V(-forward.z, 0, forward.x)
      const wall = neon.wall
      for (const sign of [-1, 1]) {
        const start = p.clone().addScaledVector(right, (sign * wall.width) / 2)
        start.y = elevation(start.z) + 1
        const behind = obstacle(start, forward.clone().negate(), wall.behind)
        const length = obstacle(start, forward, wall.length) + behind
        start.addScaledVector(forward, -behind)
        const z = this.zone('wall', start, wall.duration + wall.dissolve / 2)
        z.start = start
        z.dir = forward
        z.len = length
        z.side = right
        z.mesh.rotation.y = Math.atan2(-forward.z, forward.x)
      }
      return
    }
    // One reflection. Emit a warning at each actual impact, never at a
    // fabricated point in midair if the projectile runs out of flight time.
    let elapsed = 0,
      origin = p.clone(),
      heading = dir.clone()
    for (let i = 0; i < 2; i++) {
      const surface = { normal: V(0, 1, 0) }
      const max = (neon.stun.flight - elapsed) * neon.stun.speed
      const distance = obstacle(origin, heading, max, surface)
      const point = origin.clone().addScaledVector(heading, Math.max(0, distance - 0.04))
      const travel = distance / neon.stun.speed
      const orb = this.zone('orb', origin, travel + 0.001, elapsed)
      orb.from = origin
      orb.to = point
      if (distance >= max) break
      elapsed += travel
      const ground = point.clone()
      ground.y -= obstacle(point, V(0, -1, 0), point.y)
      ground.y += 0.055
      this.zone('stun', ground, neon.stun.windup + 0.35, elapsed)
      origin = point
      heading.reflect(surface.normal)
    }
  }
  steer(owner, dir) {
    for (let i = this.zones.length - 1; i >= 0; i--) {
      const z = this.zones[i]
      if (z.kind === 'cloud' && z.owner === owner) {
        z.dir.copy(dir)
        return
      }
    }
  }
  advanceCloud(z, dt) {
    const g = this.g
    if (this.steering === z) {
      if (!g.keys.has('KeyC') || !g.hp) this.steering = null
      else if (z.age >= z.nextTurn) {
        z.nextTurn = z.age + 0.05
        const direction = V(0, 0, -1).applyQuaternion(g.aimQuaternion())
        if (direction.dot(z.dir) < 0.99999) {
          z.dir.copy(direction)
          g.dm?.emit('steer', { dir: z.dir.toArray() })
        }
      }
    }
    const pos = z.mesh.position,
      travel = jet.smoke.speed * dt
    const distance = obstacle(pos, z.dir, travel + 0.05)
    pos.addScaledVector(z.dir, Math.min(travel, Math.max(0, distance - 0.05)))
    if (distance < travel + 0.05 || z.age >= z.life) {
      if (this.steering === z) this.steering = null
      this.zone('smoke', pos, jet.smoke.duration)
      z.age = z.life
    }
  }
  // Late joins receive only active world effects. Damage and charges remain
  // under the match host's control.
  snapshot() {
    return this.zones.map((z) => ({
      kind: z.kind,
      point: z.mesh.position.toArray(),
      age: z.age,
      life: z.life,
      ...(z.kind === 'wall' ? { dir: z.dir.toArray(), start: z.start.toArray(), len: z.len } : {}),
      ...(z.kind === 'cloud' ? { owner: z.owner, dir: z.dir.toArray() } : {}),
      ...(z.kind === 'orb' ? { from: z.from.toArray(), to: z.to.toArray() } : {}),
    }))
  }
  restore(rows) {
    for (const row of rows) {
      if (
        !['wall', 'stun', 'cloud', 'orb', 'smoke'].includes(row?.kind) ||
        !Array.isArray(row.point) ||
        !Number.isFinite(row.age) ||
        !Number.isFinite(row.life)
      )
        continue
      if ((row.kind === 'wall' || row.kind === 'cloud') && !Array.isArray(row.dir)) continue
      if (row.kind === 'wall' && !Array.isArray(row.start)) continue
      if (row.kind === 'orb' && (!Array.isArray(row.from) || !Array.isArray(row.to))) continue
      const z = this.zone(row.kind, V(...row.point), row.life)
      z.age = row.age
      if (z.kind === 'smoke') sizeSmoke(z)
      z.activated = z.age >= neon.stun.windup
      if (row.kind === 'wall') {
        z.start = V(...row.start)
        z.dir = V(...row.dir)
        z.len = row.len
        z.side = V(-z.dir.z, 0, z.dir.x)
        z.mesh.rotation.y = Math.atan2(-z.dir.z, z.dir.x)
      } else if (row.kind === 'cloud') {
        z.dir = V(...row.dir)
        z.owner = row.owner
      } else if (row.kind === 'orb') {
        z.from = V(...row.from)
        z.to = V(...row.to)
      }
    }
  }
  inSmoke(eye) {
    return this.zones.some((z) => z.kind === 'smoke' && z.mesh.visible && contains(z, eye))
  }
  // Per-cloud membership matters when two domes overlap.
  prepareSmoke(eye) {
    let enclosing = null
    for (const z of this.zones) {
      if (z.kind !== 'smoke' || !z.mesh.visible) continue
      const inside = contains(z, eye)
      z.mesh.material.uniforms.inside.value = inside
      if (inside && (!enclosing || z.mesh.scale.x < enclosing.scale.x)) enclosing = z.mesh
    }
    return enclosing
  }
  separated(a, b) {
    for (const z of this.zones) {
      if (z.kind === 'smoke' && z.mesh.visible && contains(z, a) !== contains(z, b)) return true
    }
    return false
  }
  blocks(a, b) {
    for (const z of this.zones) {
      if (!z.mesh.visible) continue
      if (z.kind === 'smoke') {
        // A sphere is convex. Two points inside never cross its surface.
        const fromInside = contains(z, a)
        if (fromInside !== contains(z, b)) return true
        if (fromInside) continue
        const dx = b.x - a.x,
          dy = b.y - a.y,
          dz = b.z - a.z
        const center = z.mesh.position
        const x = center.x - a.x,
          y = center.y - a.y,
          h = center.z - a.z
        const t = clamp((dx * x + dy * y + dz * h) / (dx * dx + dy * dy + dz * dz || 1), 0, 1)
        if ((x - dx * t) ** 2 + (y - dy * t) ** 2 + (h - dz * t) ** 2 <= z.mesh.scale.x ** 2) return true
      } else if (z.kind === 'wall') {
        const u = a.clone().sub(z.edge),
          v = b.clone().sub(z.edge)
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
    for (const k of ['cast', 'shock', 'arc', 'regen', 'sprintDelay', 'slideLock', 'window'])
      this[k] = Math.max(0, this[k] - dt)
    for (const field of ['c', 'q']) {
      const left = this.stock.timers[field]
      if (left <= 0) continue
      this.stock.timers[field] = Math.max(0, left - dt)
      if (!this.stock.timers[field]) {
        if (g.agent === CHAMBER && field === 'q') {
          this.stock.q = Math.min(8, this.stock.q + 1)
          if (this.stock.q < 8) this.stock.timers.q = chamber.q.cooldown
        } else this.stock[field] = chargesOf(g.agent, field)
      }
    }
    this.stock.timers.e = Math.max(0, this.stock.timers.e - dt)
    this.kit.step(dt)
    if (this.prime > 0) {
      this.prime = Math.max(0, this.prime - dt)
      if (!this.prime) this.window = jet.dash.window
    }
    if (g.agent === 1) {
      if (this.ult || this.suspended) {
        const k = this.ult ? 'ult' : 'suspended'
        this[k] = Math.max(0, this[k] - dt)
        this.energy = (100 * this[k]) / neon.beam.duration
        if (!this[k]) g.dm?.emit('power', { key: 'stow' })
        if (!this.regen) this.ammo = Math.min(neon.beam.count, this.ammo + dt * neon.beam.regen)
      } else if (g.boost) {
        this.energy = Math.max(0, this.energy - dt * neon.sprint.drain)
        if (!this.energy) g.boost = 0
      } else this.energy = Math.min(100, this.energy + dt * neon.sprint.regen)
      if (!g.fire) this.beamActive = false
    }
    for (let i = this.zones.length - 1; i >= 0; i--) {
      const z = this.zones[i],
        m = z.mesh
      const t = (z.age += dt)
      if (t < 0) continue
      if (z.kind === 'cloud') this.advanceCloud(z, dt)
      if (z.age >= z.life) {
        m.visible = false
        this.pool.push(z)
        this.zones.splice(i, 1)
        continue
      }
      m.visible = true
      if (z.kind === 'cloud') continue
      if (z.kind === 'orb') {
        m.position.lerpVectors(z.from, z.to, t / z.life)
        continue
      }
      if (z.kind === 'stun') {
        m.children[0].material.uniforms.phase.value = t
        m.scale.setScalar(neon.stun.radius * Math.min(1, 0.3 + t * 4))
        m.material.opacity =
          t < neon.stun.windup ? 0.55 + 0.4 * Math.sin(t * 11) ** 2 : Math.max(0, (z.life - t) / 0.35)
        if (!z.activated && t >= neon.stun.windup) {
          z.activated = true
          fx.pop()
          g.effects.spark(m.position, tint, 18)
          if (
            g.hp &&
            Math.hypot(g.p.x - m.position.x, g.p.z - m.position.z) <= neon.stun.radius &&
            Math.abs(g.p.y - m.position.y) < 5
          )
            this.shock = neon.stun.duration
        }
        continue
      }
      m.material.uniforms.time.value = g.options.reduced ? 0 : t
      if (z.kind === 'smoke') {
        sizeSmoke(z)
        if (g.options.reduced) m.material.uniforms.time.value = 0
      } else {
        const tail = Math.max(0, (t - neon.wall.duration) / (neon.wall.dissolve / 2))
        const growth = Math.min(1, t / neon.wall.deploy)
        m.material.uniforms.opacity.value =
          1 - 0.22 * Math.max(0, t - (neon.wall.duration - neon.wall.dissolve / 2))
        z.edge ??= V()
        z.edge.copy(z.start).addScaledVector(z.dir, tail * z.len)
        m.position.copy(z.edge).addScaledVector(z.dir, 0.5 * z.len * (growth - tail))
        m.position.y = 2
        m.scale.set(z.len * (growth - tail), 4.1, 1)
      }
    }
    for (const line of this.arcs) line.visible = this.arc > 0
  }
  fire() {
    const g = this.g,
      electric = !!g.agent
    if (this.cast || !this.ult || this.ammo < 1 || g.shotDelay > 0 || g.dm?.blocked) return
    if (electric) {
      if (!this.beamActive && this.ammo < neon.beam.min) return
      this.beamActive = true
    }
    const burst = this.volley
    const n = burst ? this.ammo : 1
    this.volley = false
    this.ammo -= n
    if (!electric) this.lastHand = this.ammo % 2 ? 1 : -1
    this.regen = neon.beam.regenDelay
    if (this.ammo < 1) this.beamActive = false
    g.shotDelay = electric ? 1 / neon.beam.rate : burst ? jet.knives.volley : 1 / jet.knives.rate

    const dir = V(0, 0, -1).applyQuaternion(g.aimQuaternion())
    if (electric) fx.pulse(true)
    else fx.jett(burst ? 'volley' : 'knife')
    for (let i = 0; i < n; i++) {
      let ray = dir
      if (electric && (g.vy || g.jump)) {
        const r = Math.sqrt(Math.random()) * Math.tan((neon.beam.airSpread * Math.PI) / 180),
          a = Math.random() * Math.PI * 2
        ray = V(r * Math.cos(a), r * Math.sin(a), -1)
          .normalize()
          .applyQuaternion(g.aimQuaternion())
      }
      if (i) {
        const a = i * 2.4
        ray = V(0.043 * Math.cos(a), 0.043 * Math.sin(a), -1)
          .normalize()
          .applyQuaternion(g.aimQuaternion())
      }
      const { part, target, end } = g.trace(g.p, ray, g.rivals)
      const origin = V(electric ? 0.16 : this.ammo % 2 ? 0.27 : -0.27, -0.1, -0.55)
        .applyQuaternion(g.aimQuaternion())
        .add(g.p)
      g.effects.trail(origin, end, tint)
      if (electric) {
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
      g.dm?.shot(ray, part, end, electric ? 4 : 3, false, burst)
      if (!target) g.effects.spark(end, tint, 3)
      if (g.end) break
    }
    if (!electric && !this.ammo) {
      this.ult = 0
      g.dm?.emit('power', { key: 'stow' })
    }
  }
  remotePose(p, dt) {
    if (p.agent === CHAMBER) {
      p.slot.glow.visible = false
      return
    }
    const g = this.g
    p.wind = Math.max(0, p.wind - dt)
    p.rush = Math.max(0, p.rush - dt)
    if (p.agent && p.aura > 0) {
      p.aura = Math.max(0, p.aura - dt)
      if (!p.aura && p.wielding) {
        p.wielding = false
        p.m.equip(p.gun)
      }
    }
    const glow = p.slot.glow
    glow.visible = !!(p.wind || p.rush || p.wielding)
    if (!glow.visible) return
    glow.material.color.setHex(p.agent ? 0x1acaff : 0xc9fff8)
    glow.position.set(p.wielding ? -0.16 : 0, p.wielding ? 1.36 : 0.25, p.wielding ? 0.58 : 0)
    glow.scale.setScalar((p.rush ? 1.75 : p.wind ? 1.1 : 0.84) * (1 + 0.13 * Math.sin(this.clock * 17)))
    glow.material.opacity = g.options.reduced ? 0.25 : 0.85
    if (p.rush && !g.options.reduced && (p.trailClock -= dt) <= 0) {
      p.trailClock = 0.033
      const point = p.pos.clone().setY(elevation(p.pos.z) + 0.16)
      g.effects.spark(point, p.agent ? 0x29baff : 0xc9fff8, 3)
    }
  }
  pose() {
    const g = this.g
    if (g.agent === CHAMBER) return this.kit.pose()
    const neon = g.agent
    const sprint = neon && g.boost && !this.ult
    const lift = !neon && this.ascent > 0
    const aimingCloud = !neon && !!this.steering && !g.dash && !this.ult
    const gesture = lift ? 'KeyQ' : aimingCloud ? 'KeyC' : this.cast ? this.gesture : ''
    const travel = (!neon && !!g.dash) || lift
    this.knives.visible = !!this.ult && !neon && !travel
    this.core.visible = !!(neon && this.arc && this.ult && !g.options.reduced)
    this.spark.visible = !!((neon && this.ult) || (gesture && gesture !== 'KeyX' && !lift))
    if (!this.ult && !gesture && !sprint && !travel) return false
    for (const m of g.models) m.root.visible = false
    g.effects.flashlight.intensity = 0
    const progress = this.cast ? this.cast / this.castDuration : 0
    if (this.knives.visible) {
      const aspect = Math.min(1.9, g.camera.aspect)
      const drawing = gesture === 'KeyX' ? progress : 0
      for (let i = 0; i < 5; i++) {
        const b = this.blades[i]
        const side = i === 0 ? 0 : i % 2 ? 1 : -1
        const dy = i === 0 ? -0.209 : i < 3 ? -0.083 : -0.015
        const sway = g.options.reduced ? 0 : Math.sin(this.clock * 3 + i) * 0.007
        b.visible = i < this.ammo && drawing < 0.89
        b.scale.setScalar(0.8)
        b.position.set(side * aspect * (0.242 + drawing * 0.065), dy + sway - drawing * 0.12, -0.524)
        b.rotation.set(side ? 0.08 : 0.26, side * 0.37, side * (0.69 + drawing * 5) + sway * 4, 'YXZ')
      }
    }
    if (this.spark.visible) {
      const x = neon ? (this.ult ? 0.125 : 0.081) : -0.11
      this.spark.position.set(x, -0.048, -0.551)
      this.spark.material.opacity = this.arc ? 0.88 : 0.39
    }
    g.grasp.cast(
      neon,
      !!sprint,
      progress,
      this.clock,
      g.shotDelay,
      !!this.ult,
      gesture,
      g.dash,
      this.lastHand,
    )
    return true
  }
}
