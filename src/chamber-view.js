import * as T from 'three'
import { group, box, mesh, mat, tube, pack, tex } from './mesh.js'
import { halo } from './impact.js'
import { chamber, HEADHUNTER, TOUR } from './abilities.js'
import { gunMotion } from './viewmodel.js'
import data from '../assets/chamber.json'

const gold = 0xffb538,
  indigo = 0x2c183a,
  cyan = 0x48efff
const shapes = new Map()
const bytes = (s, Type) => new Type(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer)
function firearm(id) {
  if (!shapes.has(id)) {
    const raw = data.gear[id === TOUR ? 'tour' : 'pistol']
    const geo = new T.BufferGeometry()
    geo.setAttribute(
      'position',
      new T.BufferAttribute(
        Float32Array.from(bytes(raw.p, Int16Array), (n) => n / 20000),
        3,
      ),
    )
    geo.setAttribute('color', new T.BufferAttribute(bytes(raw.color, Uint8Array), 3, true))
    geo.setIndex(new T.BufferAttribute(bytes(raw.index, Uint16Array), 1))
    geo.computeVertexNormals()
    const paint = new T.MeshPhongMaterial({
      vertexColors: true,
      shininess: 35,
      specular: 0x6d4920,
      side: T.DoubleSide,
    })
    shapes.set(id, new T.Mesh(geo, paint))
  }
  return shapes.get(id).clone()
}
export function chamberWeapons(parent) {
  const rigs = {}
  for (const id of [HEADHUNTER, TOUR]) {
    const pistol = id === HEADHUNTER
    const root = group(parent),
      body = firearm(id)
    root.add(body)
    const clip = group(root),
      bolt = group(root),
      muzzle = group(root, 0, 0, pistol ? -0.34 : -1.06)
    const flare = halo(muzzle, 0xffb736, pistol ? 0.35 : 0.58)
    const barrel = group(root, 0, 0, pistol ? -0.18 : -0.52)
    // Golden tracery grows out from the wrist as the weapon materializes.
    for (const sign of [-1, 1]) {
      box(
        barrel,
        sign * (pistol ? 0.032 : 0.055),
        0.024,
        0,
        0.002,
        0.005,
        pistol ? 0.3 : 0.8,
        mat(gold, true),
      )
      box(
        barrel,
        sign * (pistol ? 0.033 : 0.056),
        0.009,
        0.014,
        0.002,
        0.002,
        pistol ? 0.19 : 0.5,
        mat(0xfff7bd, true),
      )
    }
    pack(barrel, false, false)
    let optic
    if (!pistol) {
      optic = group(root, 0, 0.066, -0.072)
      for (const [r, z, d, col] of [
        [0.047, 0, 0.31, indigo],
        [0.052, 0.113, 0.086, gold],
        [0.055, -0.145, 0.059, gold],
        [0.044, 0.158, 0.01, 0x211421],
        [0.036, 0.165, 0.004, mat(0xf68322, true)],
      ]) {
        tube(optic, 0, 0, z, r, r, d, col, 16).rotation.x = Math.PI / 2
      }
      for (const z of [-0.121, -0.092, 0.043, 0.06, 0.08, 0.114, 0.147]) {
        tube(optic, 0, 0, z, 0.053, 0.053, 0.007, z > 0.075 ? indigo : gold, 20).rotation.x = Math.PI / 2
      }
      for (const side of [1, -1]) {
        box(optic, 0.048 * side, 0, -0.035, 0.006, 0.016, 0.11, gold)
        box(optic, 0.045 * side, 0.018, 0.035, 0.011, 0.004, 0.065, mat(0xffcf69, true))
      }
      box(optic, 0, -0.047, 0, 0.04, 0.041, 0.076, gold)
      pack(optic, false, false)
      const lens = tex(128, 128, (c) => {
        const g = c.createRadialGradient(49, 42, 4, 64, 64, 68)
        for (const [t, color] of [
          [0, '#fff9c6'],
          [0.19, '#ffb32f'],
          [0.54, '#b03810'],
          [0.83, '#340d22'],
          [1, '#070919'],
        ])
          g.addColorStop(t, color)
        c.fillStyle = g
        c.fillRect(0, 0, 128, 128)
        c.strokeStyle = '#ffc549'
        c.lineWidth = 2
        c.beginPath()
        c.arc(64, 64, 53, 0, Math.PI * 2)
        c.stroke()
        c.beginPath()
        c.moveTo(12, 64)
        c.lineTo(116, 64)
        c.moveTo(64, 12)
        c.lineTo(64, 116)
        c.stroke()
        c.fillStyle = '#fff5d785'
        c.beginPath()
        c.ellipse(80, 32, 23, 6, 0.37, 0, Math.PI * 2)
        c.fill()
      })
      mesh(optic, new T.CircleGeometry(0.037, 32), new T.MeshBasicMaterial({ map: lens }), 0, 0, 0.169)
    }
    rigs[id] = { root, clip, bolt, flare, barrel, muzzle, body, sniper: !pistol }
  }
  return rigs
}
export function remoteSpecial(parent) {
  const guns = {}
  for (const id of [HEADHUNTER, TOUR]) {
    const gun = firearm(id)
    gun.rotation.y = Math.PI
    gun.position.set(-0.105, 0.45, 0.3)
    gun.visible = false
    parent.add(gun)
    guns[id] = gun
  }
  return guns
}
export function equipment(type) {
  const root = group(),
    anchor = type === 'e'
  tube(root, 0, 0.047, 0, 0.21, 0.235, 0.089, indigo, 8)
  tube(root, 0, 0.094, 0, 0.2, 0.205, 0.033, gold, 8)
  tube(root, 0, 0.22, 0, 0.082, 0.125, 0.24, 0x322345, 6)
  for (let i = 0; i < 4; i++) {
    const face = group(root)
    face.rotation.y = (i * Math.PI) / 2
    box(face, 0, 0.19, 0.125, 0.058, 0.228, 0.034, gold).rotation.x = -0.31
    box(face, 0, 0.17, 0.154, 0.024, 0.14, 0.009, mat(0xffefa0, true)).rotation.x = -0.31
  }
  const core = mesh(root, new T.OctahedronGeometry(0.105), mat(anchor ? cyan : 0xff587a, true), 0, 0.39, 0)
  core.scale.y = anchor ? 1.56 : 1
  if (!anchor) tube(root, 0, 0.46, 0, 0.104, 0.155, 0.082, indigo, 8)
  else
    for (const sign of [-1, 1])
      box(root, sign * 0.09, 0.41, 0, 0.045, 0.32, 0.045, gold).rotation.z = sign * -0.28
  pack(root, false, false)
  return root
}
export function fieldMesh() {
  const plate = new T.Mesh(
    new T.CircleGeometry(chamber.slow.radius, 64),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { age: { value: 0 } },
      vertexShader: `varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 p;uniform float age; void main(){
    float d=length(p)/6.;
    vec2 s=mat2(.707,.707,-.707,.707)*p;
    vec2 uv=abs(fract(s*1.8)-.5);
    float line=1.-smoothstep(.01,.038,min(uv.x,uv.y));
    float pulse=.5+.5*sin(d*29.-age*6.);
    float facets=step(.6,fract(dot(floor(s*1.8),vec2(.27,.63))));
    vec3 rgb=mix(vec3(.105,.048,.18),vec3(.40,.113,.22),facets*.83+pulse*.18);
    float light=max(line*(.47+.24*pulse),smoothstep(.946,.965,d));
    gl_FragColor=vec4(mix(rgb,vec3(1.,.55,.10),light),min(1.,(4.-age)*4.)*(.77+.22*light));
   }`,
    }),
  )
  plate.rotation.x = -Math.PI / 2
  return plate
}
export function placementRing() {
  const m = new T.Mesh(
    new T.RingGeometry(0.34, 0.385, 48),
    new T.MeshBasicMaterial({ color: cyan, side: T.DoubleSide }),
  )
  m.rotation.x = -Math.PI / 2
  return m
}
export function card(parent) {
  const g = group(parent)
  box(g, 0, 0, 0, 0.093, 0.139, 0.008, indigo)
  for (const sign of [1, -1]) {
    box(g, 0.043 * sign, 0, 0.005, 0.002, 0.136, 0.003, gold)
    box(g, 0, 0.067 * sign, 0.005, 0.089, 0.003, 0.003, gold)
    box(g, 0, 0.014 * sign, 0.005, 0.035, 0.035, 0.003, mat(sign === 1 ? gold : cyan, true)).rotation.z =
      Math.PI * 0.25
    for (let j = 0; j < 3; j++)
      box(g, 0.021 * sign, 0.051 * sign - j * 0.004 * sign, 0.005, 0.019 - j * 0.004, 0.001, 0.002, gold)
  }
  pack(g, false, false)
  return g
}
export function poseChamber(g, kit) {
  const { active, placing, lock } = kit
  if (!kit.rigs && !active && !placing && !lock) return false
  kit.ensure()
  const tourScoped = active === TOUR && g.aim > 0.5 && !lock
  for (const id of [HEADHUNTER, TOUR])
    kit.rigs[id].root.visible = active === id && !lock && !(id === TOUR && tourScoped)
  kit.card.visible = !!(placing || lock)
  if (!active && !placing && !lock) return false
  for (const model of g.models) model.root.visible = false
  g.gunArms.visible = !tourScoped
  g.gunArms.scale.setScalar(1)
  g.effects.flashlight.intensity = 0
  if (tourScoped) return true
  const t = g.power.cast / (g.power.castDuration || 1)
  if (placing || lock) {
    kit.card.position.set(0.164, -0.086 - 0.11 * t, -0.407)
    kit.card.rotation.set(-0.18, -0.71 + 1.45 * t, -0.27 + 0.41 * t)
    kit.card.rotation.z += 0.013 * Math.sin(g.power.clock * 6)
    g.grasp.cast(false, false, t, g.power.clock, 0, false, 'card', 0, 0)
    return true
  }
  const pistol = active === HEADHUNTER,
    m = kit.rigs[active],
    a = g.aim
  const r = kit.shotAge,
    kick = Math.exp(-r * (pistol ? 13 : 8)) * (g.options.reduced ? 0.15 : 1)
  const draw = T.MathUtils.smootherstep(t, 0, 1)
  m.root.position.set(
    (pistol ? 0.18 : 0.243) * Math.min(1, g.camera.aspect) * (1 - a),
    -(pistol ? 0.095 : 0.163) - draw * 0.12 + a * (pistol ? -0.1 : 0.078),
    (pistol ? -0.44 : -0.62) + kick * 0.044,
  )
  m.root.rotation.set(
    (pistol ? 0.035 : 0.087) * (1 - a) + kick * (pistol ? 0.42 : 0.18) + draw * 0.52,
    (pistol ? 0.105 : 0.123) * (1 - a) + draw * 0.4,
    -0.025 - draw * 0.7,
    'YXZ',
  )
  gunMotion(g, m.root, 1 - a, g.options.reduced ? 0.1 : 1)
  m.barrel.scale.z = 0.98 + draw * 0.64
  m.flare.visible = r < 0.07
  m.flare.material.opacity = Math.max(0, 1 - r / 0.07)
  m.body.scale.z = 1 - 0.65 * draw
  if (pistol) {
    m.withdraw = 1
    m.loose = 0
  }
  g.grasp(m, pistol, 0, kick, 0, 0, 0)
  return true
}
