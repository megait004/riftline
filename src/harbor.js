import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
import { blocks, risers } from './arena.js'
import { group, box, mesh, mat, pole, tube, pack, shade, tex, decal, V } from './mesh.js'
const navy = 0x24354b,
  shadow = 0x293645,
  frame = 0x684036,
  plaster = 0xffefd2,
  stone = 0xb5a493,
  timber = 0x93513b,
  roofRed = 0xbc5136,
  tile = 0x284c5d,
  teal = 0x1a7977,
  gold = 0xf0ae49,
  mint = mat(0x85ffe2, true)
let seed = 5823
const rnd = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
const pick = (xs) => xs[Math.floor(rnd() * xs.length)]
const leafy = new T.IcosahedronGeometry(1, 0)
const colors = [0x275a40, 0x287150, 0x498e4a, 0x80ab45, 0xbed54d]
function image(id) {
  const t = new T.Texture(document.getElementById(id))
  t.colorSpace = T.SRGBColorSpace
  if (t.image.naturalWidth) t.needsUpdate = true
  else t.image.addEventListener('load', () => (t.needsUpdate = true), { once: true })
  return t
}
function bay(scene) {
  const tex = image('panorama')
  const sky = new T.Mesh(
    new T.SphereGeometry(180, 24, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { horizon: { value: tex } },
      vertexShader:
        'varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}',
      fragmentShader: `uniform sampler2D horizon;
    varying vec3 ray;
    void main(){
      vec3 d=normalize(ray);
      float a=atan(d.x,-d.z)*0.318309886+.642;
      float u=1.-abs(mod(a,2.)-1.);
      float v=.114+asin(d.y)*.98;
      vec3 col=texture2D(horizon,vec2(u,clamp(v,0.,1.))).rgb;
      col=mix(col,vec3(.033,.29,.69),smoothstep(.91,1.19,v));
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
    }),
  )
  sky.frustumCulled = false
  // Let depth rejection skip expensive sky shading behind solid geometry.
  sky.renderOrder = 50
  scene.add(sky)
  const paving = image('paving')
  paving.wrapS = paving.wrapT = T.RepeatWrapping
  paving.repeat.set(9, 10)
  paving.anisotropy = 8
  const floor = decal(scene, 0, 0, 0, 44, 48, new T.MeshLambertMaterial({ map: paving, color: 0xeeeef8 }))
  floor.rotation.x = -Math.PI / 2
  const sheet = decal(scene, 0, -2.8, 0, 280, 280, mat(0x47b7c2, true))
  sheet.rotation.x = -Math.PI / 2
}
// Use world-space UVs across merged architecture for weathering and chipped paint.
function masonry(g) {
  const noise = tex(768, 768, (c, w, h) => {
    c.fillStyle = '#f8f7f6'
    c.fillRect(0, 0, w, h)
    for (let i = 0; i < 21000; i++) {
      const size = rnd() ** 6 * 25 + 1
      c.fillStyle = pick(['#715b5f10', '#fff9dc66', '#af807119', '#59497112'])
      c.fillRect(rnd() * w, rnd() * h, size * (rnd() + 0.4), size * 0.38)
    }
    for (let i = 0; i < 95; i++) {
      c.fillStyle = '#6858530a'
      c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 18, 10 + rnd() * 120)
    }
  })
  noise.wrapS = noise.wrapT = T.RepeatWrapping
  noise.anisotropy = 4
  const weather = new T.MeshLambertMaterial({ map: noise, vertexColors: true })
  for (const m of g.children)
    if (m.isMesh && m.material.vertexColors && m.material.isMeshLambertMaterial) {
      const { position: p, normal: n } = m.geometry.attributes
      const uv = new Float32Array(p.count * 2)
      for (let i = 0; i < p.count; i++) {
        uv[2 * i] = (Math.abs(n.getX(i)) > 0.65 ? p.getZ(i) : p.getX(i)) * 0.25
        uv[2 * i + 1] = (Math.abs(n.getY(i)) > 0.65 ? p.getZ(i) : p.getY(i)) * 0.25
      }
      m.geometry.setAttribute('uv', new T.BufferAttribute(uv, 2))
      m.material = weather
    }
}
const signs = new Map()
function lettering(g, x, y, z, w, h, txt, c = '#fff2c9', angle = 0) {
  const key = txt + c
  if (!signs.has(key)) {
    const map = tex(512, 256, (ctx, w, h) => {
      ctx.fillStyle = c
      ctx.font = '900 224px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(txt, w / 2, 207, 502)
    })
    signs.set(key, new T.MeshLambertMaterial({ map, alphaTest: 0.5 }))
  }
  decal(g, x, y, z, w, h, signs.get(key), angle)
}
// Consolidate identical crate labels and signs into one draw per texture.
function mergeSigns(root) {
  root.updateWorldMatrix(true, true)
  const inverse = root.matrixWorld.clone().invert()
  const grouped = new Map()
  root.traverse((o) => {
    if (!o.isMesh || !o.material.map || !o.material.alphaTest) return
    if (!grouped.has(o.material)) grouped.set(o.material, [])
    grouped.get(o.material).push(o)
  })
  for (const [material, labels] of grouped) {
    if (labels.length < 2) continue
    const geometry = mergeGeometries(
      labels.map((label) => {
        label.removeFromParent()
        return label.geometry
          .clone()
          .applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, label.matrixWorld))
      }),
    )
    const batch = new T.Mesh(geometry, material)
    batch.receiveShadow = true
    root.add(batch)
  }
}
function cluster(g, x, y, z, s, c, stretch = 1) {
  const m = mesh(g, leafy, c, x, y, z)
  m.scale.set(s, s * stretch, s * 0.82)
  m.rotation.y = 7 * rnd()
}
function vines(g, x, y, z, span, h, flowers = false) {
  for (let k = 0; k < span * 5; k++) {
    let i = x + (rnd() - 0.5) * span,
      j = z + rnd() * 0.13,
      tail = rnd() ** 2 * h
    for (let q = 0; q <= tail + 0.1; q += 0.195) {
      cluster(g, i + Math.sin(q * 6) * 0.083, y - q, j, 0.13 + rnd() * 0.115, pick(colors.slice(0, 4)), 1.12)
      if (flowers && rnd() > 0.35)
        cluster(g, i, y - q + 0.09, j + 0.14, 0.06 + rnd() * 0.085, pick([0xdd2455, 0xf9608d, 0xff7e92]))
    }
  }
}
function tree(g, x, y, z, s, pink) {
  const distant = Math.abs(x) > 21 || Math.abs(z) > 22
  const tr = group(g, x, y, z)
  tr.scale.setScalar(s)
  const wood = 0x6e463c
  pole(tr, V(0, 0, 0), V(-0.14, 1.4, 0), 0.18, wood)
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4,
      u = Math.sin(a) * 1.28,
      v = Math.cos(a) * 1.28,
      t = 1.83 + rnd() * 1.14
    pole(tr, V(-0.14, 1.3, 0), V(u, t, v), 0.093, wood)
    for (let j = 0; j < (distant ? 7 : 14); j++) {
      const l = rnd() - 0.3
      cluster(
        tr,
        u + rnd() * 1.5 - 0.75,
        t + l,
        v + rnd() * 1.5 - 0.75,
        (distant ? 0.58 : 0.38) + rnd() * 0.68,
        pink
          ? l < 0.14
            ? pick([0x992744, 0xd2355b])
            : pick([0xe54467, 0xf87283, 0xffa481])
          : colors[Math.floor((l + 0.3) * 4.97)],
        0.77,
      )
    }
  }
}
function lantern(g, x, y, z, r, paint = 0xe23a20) {
  const lamp = group(g, x, y, z)
  lamp.scale.setScalar(r)
  const globe = new T.SphereGeometry(1, 10, 8)
  mesh(lamp, globe, paint, 0, -1.25, 0).scale.set(1, 1.25, 1)
  for (const s of [-1, 1]) tube(lamp, 0, -1.25 + s * 1.16, 0, 0.45, 0.45, 0.21, gold)
  tube(lamp, 0, -2.91, 0, 0.1, 0.22, 0.86, 0xf05423)
  tube(lamp, 0, -1.26, 0, 1.01, 1.01, 0.087, mat(0xffb63f, true), 10)
}
function cable(g, a, b, sag, n) {
  let prev = a.clone()
  const segments = 20
  for (let i = 1; i <= segments; i++) {
    const p = a.clone().lerp(b, i / segments)
    p.y -= (4 * sag * i * (segments - i)) / (segments * segments)
    pole(g, prev, p, 0.019, shadow, 5)
    if (n && i % 4 === 2) lantern(g, p.x, p.y, p.z, 0.183, i % 8 === 2 ? 0xf04528 : 0xf68a28)
    prev = p
  }
}
function roof(g, w, d, h, tone) {
  const half = d / 2 + 0.58,
    rise = Math.min(1.58, half * 0.38)
  const angle = Math.atan2(rise, half),
    len = Math.hypot(half, rise)
  for (const k of [-1, 1]) {
    const plane = group(g, 0, h + rise * 0.5, (k * half) / 2)
    plane.rotation.x = k * angle
    box(plane, 0, -0.11, 0, w + 1, 0.19, len, frame)
    box(plane, 0, 0.045, 0, w + 1.14, 0.15, len, tone)
    for (let i = 0; i < len / 0.39; i++)
      box(
        plane,
        0,
        0.126,
        -len / 2 + 0.18 + 0.39 * i,
        w + 1.14,
        0.053,
        0.062,
        tone === tile ? navy : 0x8f3928,
      )
    for (let x = -w / 2 - 0.52; x < w / 2 + 0.57; x += 0.316) {
      box(plane, x, 0.155, 0, 0.062, 0.056, len, tone === tile ? 0x41687a : 0xd75d38)
    }
    box(plane, 0, -0.053, k * len * 0.5, w + 1.24, 0.22, 0.18, tone)
  }
  box(g, 0, h + rise + 0.17, 0, w + 1.57, 0.24, 0.3, tone === tile ? navy : 0x95352b)
  for (const k of [-1, 1]) {
    box(g, k * (w / 2 + 0.82), h + rise + 0.24, 0, 0.5, 0.2, 0.31, tone).rotation.z = k * 0.55
    const p = new T.Shape([
      new T.Vector2(-d / 2, -0.1),
      new T.Vector2(d / 2, -0.1),
      new T.Vector2(0, rise + 0.14),
    ])
    const m = mesh(g, new T.ShapeGeometry(p), plaster, (k * w) / 2, h, 0)
    m.rotation.y = (k * Math.PI) / 2
    box(g, k * (w / 2 + 0.02), h, 0, 0.21, 0.25, d + 0.1, frame)
    const disc = tube(g, k * (w / 2 + 0.074), h + 0.47, 0, 0.266, 0.266, 0.092, frame, 16)
    disc.rotation.z = Math.PI / 2
  }
}
function shutter(g, x, y, z, s = 1) {
  const win = group(g, x, y, z)
  win.scale.setScalar(s)
  box(win, 0, 0, 0.012, 1.23, 1.47, 0.145, frame)
  box(win, 0, 0, 0.086, 1.07, 1.31, 0.07, navy)
  box(win, 0, 0.02, 0.124, 0.048, 1.32, 0.07, timber)
  for (let k of [-1, 1]) {
    box(win, k * 0.87, 0, 0.117, 0.493, 1.39, 0.12, teal)
    for (let i = 0; i < 6; i++)
      box(win, k * 0.87, i * 0.202 - 0.51, 0.182, 0.421, 0.152, 0.048, 0x286367).rotation.x = -0.25
    box(win, k * 0.37, 0, 0.138, 0.041, 1.37, 0.042, timber)
  }
  for (let y of [-0.19, 0.3]) box(win, 0, y, 0.142, 1.15, 0.04, 0.047, timber)
  box(win, 0, -0.75, 0.122, 1.55, 0.133, 0.43, plaster)
  if (rnd() > 0.45) {
    box(win, 0, -0.713, 0.277, 1.13, 0.27, 0.31, timber)
    vines(win, 0, -0.52, 0.436, 1, 0.34, true)
  }
}
function arch(g, x, y, z, s, tone) {
  const a = group(g, x, y, z)
  a.scale.setScalar(s)
  const ring = new T.RingGeometry(1.02, 1.255, 22, 1, 0, Math.PI)
  const top = mesh(a, new T.CircleGeometry(1.04, 22, 0, Math.PI), navy, 0, 1.81, 0.035)
  mesh(a, ring, stone, 0, 1.81, 0.06)
  box(a, 0, 0.913, 0.034, 2.075, 1.826, 0.047, frame)
  for (let j = -5; j <= 5; j++) {
    const x = 0.179 * j,
      h = 1.79 + Math.sqrt(1 - x * x)
    box(a, x, h / 2, 0.068, 0.168, h, 0.066, tone)
  }
  for (const k of [-1, 1]) {
    box(a, k * 1.14, 0.896, 0.071, 0.223, 1.81, 0.15, stone)
    box(a, k * 1.14, 1.82, 0.109, 0.319, 0.17, 0.243, plaster)
    box(a, k * 0.498, 1.13, 0.144, 0.965, 0.077, 0.073, frame)
    for (let y of [0.28, 1.83]) box(a, k * 0.498, y, 0.154, 0.983, 0.117, 0.086, frame)
    tube(a, k * 0.185, 1, 0.169, 0.057, 0.057, 0.09, gold).rotation.x = 1.571
  }
  box(a, 0, 1.36, 0.113, 0.049, 2.72, 0.043, frame)
  box(a, 0, 2.95, 0.1, 0.253, 0.34, 0.167, plaster)
  for (let j = 0; j <= 14; j++) {
    const r = (Math.PI * j) / 14
    box(a, Math.cos(r) * 1.144, 1.81 + Math.sin(r) * 1.144, 0.066, 0.248, 0.019, 0.033, 0x87766b).rotation.z =
      r
  }
}
function hall(g, b, far = false) {
  const { x, z, w, d, h, paint } = b,
    accent = paint === 'blue' ? teal : paint === 'ochre' ? 0xc58338 : 0xb9503a
  const stucco = paint === 'blue' ? 0x97c6be : paint === 'ochre' ? 0xf3bb61 : 0xec9271
  box(g, 0, h / 2, 0, w, h, d, stucco)
  box(g, 0, 0.38, 0, w + 0.03, 0.76, d + 0.03, stone)
  box(g, 0, 0.124, 0, w + 0.085, 0.249, d + 0.085, 0x6f7379)
  box(g, 0, 0.76, 0, w + 0.091, 0.092, d + 0.091, plaster)
  box(g, 0, h - 0.25, 0, w + 0.127, 0.211, d + 0.127, frame)
  if (h > 5) box(g, 0, 3.38, 0, w + 0.135, 0.17, d + 0.135, plaster)
  roof(g, w, d, h, paint === 'blue' ? tile : roofRed)
  for (let i = 0; i < 4; i++) {
    const f = group(g)
    f.rotation.y = (i * Math.PI) / 2
    const a = i % 2 ? d : w,
      off = (i % 2 ? w : d) * 0.5
    const side = group(f, 0, 0, off)
    // Buildings across the water are outside the play area. Keep their
    // silhouettes and window colors without modelling hinges and slats.
    if (far) {
      if (i === (x > 0 ? 1 : 3)) continue
      for (const k of [-1, 1]) {
        box(side, k * (a * 0.5 - 0.098), h / 2, 0.021, 0.186, h, 0.103, frame)
        box(side, k * a * 0.24, h - 1.4, 0.06, 1.35, 1.62, 0.12, frame)
        box(side, k * a * 0.24, h - 1.4, 0.14, 1.17, 1.44, 0.06, navy)
        box(side, k * a * 0.24, h - 1.4, 0.18, 0.065, 1.44, 0.045, timber)
        box(side, k * a * 0.24, h - 2.15, 0.17, 1.47, 0.093, 0.32, plaster)
      }
      box(side, 0, 1.41, 0.05, 2.15, 2.82, 0.13, teal)
      box(side, 0, 2.87, 0.21, 2.72, 0.19, 0.59, frame)
      continue
    }
    for (let k of [-1, 1]) {
      box(side, k * (a * 0.5 - 0.098), h / 2, 0.021, 0.186, h, 0.103, frame)
      for (let j = 0; j < 3; j++)
        box(side, k * (a * 0.5 - 0.145), 0.16 + j * 0.316, 0.082, 0.32, 0.288, 0.115, stone)
    }
    if (a < 2.57) continue
    const tall = h >= 5,
      site = Math.abs(x) < 14 && z > 8 && z < 15
    const mark = site && i === 0
    const gap = a * 0.245
    if (tall)
      for (const u of a > 5.3 ? [-gap, gap] : [0])
        shutter(side, u, h - 1.34, 0.029, Math.min(1, (h - 3.22) * 0.48))
    if (mark) {
      const k = x < 0 ? 1 : -1,
        px = k * (a / 2 - 1.67)
      box(side, px, 1.993, 0.077, 2.28, 2.48, 0.063, accent)
      lettering(side, px, 2.12, 0.122, 3.53, 1.753, x < 0 ? 'A' : 'B')
      box(side, px, 1.136, 0.124, 1.57, 0.049, 0.031, plaster)
      for (let v of [-1, 1]) {
        box(side, px + k * 0.74, 1.136 + v * 0.095, 0.133, 0.32, 0.061, 0.032, plaster).rotation.z =
          -k * v * 0.65
        box(side, px + v * 1.032, 1.99, 0.111, 0.026, 2.47, 0.023, plaster)
        box(side, px, 1.99 + v * 1.133, 0.111, 2.277, 0.028, 0.023, plaster)
      }
      for (let j = 0; j < 6; j++)
        box(side, px - k * 0.67 + j * k * 0.125, 3.012, 0.109, 0.073, 0.159, 0.026, plaster).rotation.z =
          -k * 0.4
      box(side, px + k * 0.63, 3.012, 0.109, 0.54, 0.062, 0.026, plaster)
      arch(side, -k * 1.27, 0, 0.04, 1.04, teal)
      lantern(side, px + k * 1.193, 4.03, 0.398, 0.238)
      box(side, px + k * 1.193, 4.07, 0.202, 0.104, 0.082, 0.63, frame)
      vines(side, px - k * 0.432, 3.44, 0.164, 0.84, 0.456, true)
    } else if (a >= 3.22) {
      arch(side, 0, 0, 0.015, Math.min(1.07, a / 3.75), paint === 'blue' ? timber : teal)
      if (a > 5.8) for (const k of [-1, 1]) shutter(side, k * a * 0.345, 1.78, 0, 0.72)
      if (rnd() < 0.6) {
        const aw = Math.min(3.7, a - 0.56)
        for (let k = 0; k < 9; k++) {
          const fill = k % 2 ? plaster : accent
          box(side, ((k - 4) * aw) / 9, 3.063, 0.51, aw / 9, 0.082, 1.014, fill).rotation.x = 0.33
          box(side, ((k - 4) * aw) / 9, 2.806, 0.98, aw / 9, 0.205, 0.06, fill)
        }
      } else
        for (let k of [-1, 1]) {
          box(side, k * 1.34, 2.78, 0.267, 0.074, 0.083, 0.618, frame)
          lantern(side, k * 1.34, 2.77, 0.51, 0.198)
        }
    }
    if (!far && rnd() > 0.45) vines(side, (rnd() - 0.5) * a * 0.6, h, 0.299, 1.8, 1.09, true)
  }
}
const bone = 0xe8cfaa,
  jade = 0x498989,
  ash = 0x738582,
  patina = 0x295d62,
  bronze = 0xc79b52
function medallion(g, x, y, z, r) {
  const node = group(g, x, y, z)
  node.scale.setScalar(r)
  for (const [radius, depth, color] of [
    [1, 0.04, ash],
    [0.91, 0.082, bone],
    [0.775, 0.119, patina],
    [0.72, 0.129, jade],
    [0.27, 0.157, bronze],
    [0.14, 0.206, mint],
  ]) {
    tube(node, 0, 0, depth, radius, radius, 0.055, color, 36).rotation.x = Math.PI / 2
  }
  for (let i = 0; i < 8; i++) {
    const petal = group(node)
    petal.rotation.z = (i * Math.PI) / 4
    const tip = mesh(petal, new T.OctahedronGeometry(1), bronze, 0, 0.47, 0.16)
    tip.scale.set(0.117, 0.23, 0.064)
  }
}
function temple(g, b) {
  const { w, h, d, x, z } = b,
    paint = x < 0 ? 0xe2b587 : 0xe9c9a2
  box(g, 0, h / 2, 0, w, h, d, paint)
  for (const [y, thick, reach, c] of [
    [0.25, 0.5, 0.086, ash],
    [0.54, 0.085, 0.14, bone],
    [h - 0.61, 0.14, 0.13, bone],
    [h - 0.3, 0.41, 0.21, jade],
    [h, 0.19, 0.58, patina],
    [h + 0.175, 0.176, 0.78, bone],
    [h + 0.4, 0.27, 0.36, ash],
    [h + 0.595, 0.13, 0.51, bronze],
  ]) {
    box(g, 0, y, 0, w + reach, thick, d + reach, c)
  }
  for (let i = 0; i < 4; i++) {
    const side = group(g)
    side.rotation.y = (i * Math.PI) / 2
    const a = i % 2 ? d : w,
      face = group(side, 0, 0, (i % 2 ? w : d) / 2)
    for (const k of [-1, 1]) {
      const p = k * (a / 2 - 0.35)
      box(face, p, h * 0.5, 0.039, 0.63, h, 0.117, bone)
      box(face, p, h * 0.483, 0.103, 0.428, h * 0.839, 0.053, paint)
      box(face, p, 1, 0.071, 0.721, 2, 0.147, ash)
      for (const y of [0.43, 1.74, h - 0.9]) box(face, p, y, 0.105, 0.78, 0.145, 0.122, bone)
      box(face, p, h - 1.38, 0.167, 0.289, 0.76, 0.115, jade)
      box(face, p, h - 1.45, 0.229, 0.037, 0.461, 0.034, mint)
      box(face, p, h - 0.56, 0.24, 0.55, 0.47, 0.54, patina).rotation.x = 0.55
    }
    if (i === 0 && z > 0) {
      const sign = x < 0 ? 'A' : 'B'
      const px = (x < 0 ? 1 : -1) * (a * 0.5 - 1.79)
      lettering(face, px, 2.18, 0.047, 2.95, 1.67, sign, '#936446')
      box(face, px, 1.5, 0.04, 1.06, 0.028, 0.033, bronze)
      medallion(face, -px * 0.58, 2.6, 0.054, 1.39)
      for (let j = 0; j < 6; j++)
        box(face, px - 0.406 + j * 0.16, 3.071, 0.029, 0.073, 0.073, 0.023, bronze).rotation.z = 0.785
    } else {
      const scale = Math.min(1, (a - 1.24) / 3.45)
      const hall = group(face, 0, 0, 0.039)
      hall.scale.set(scale, 1, 1)
      box(hall, 0, 1.32, 0, 2.974, 2.64, 0.074, patina)
      mesh(hall, new T.CircleGeometry(1.488, 40, 0, Math.PI), patina, 0, 2.638, 0.035)
      mesh(hall, new T.RingGeometry(1.469, 1.667, 40, 1, 0, Math.PI), bone, 0, 2.638, 0.081)
      for (const k of [-1, 1]) {
        box(hall, k * 1.558, 1.32, 0.041, 0.194, 2.64, 0.098, bone)
        box(hall, k * 0.97, 1.34, 0.043, 0.069, 2.68, 0.067, jade)
      }
      medallion(hall, 0, 2.475, 0.057, 0.817)
      for (let j = -3; j <= 3; j++) box(hall, j * 0.187, 0.731, 0.062, 0.044, 1.46, 0.041, jade)
    }
    for (let k = 0; k < 4; k++) {
      const px = (rnd() - 0.5) * (a - 0.7)
      vines(face, px, h + 0.53, 0.423, 1.12, 0.68 + rnd() * 1.79, k === 3)
    }
  }
}
function bridge(parent, z, center, span) {
  const g = group(parent, center, 0, z)
  const radius = span * 0.5
  // Curved soffit and mouldings share a common arch profile.
  const curve = new T.Shape()
  curve.moveTo(-radius, 6.16)
  curve.lineTo(-radius, 3.08)
  curve.bezierCurveTo(-radius + 0.18, 4.73, -radius * 0.52, 5.48, 0, 5.48)
  curve.bezierCurveTo(radius * 0.52, 5.48, radius - 0.18, 4.73, radius, 3.08)
  curve.lineTo(radius, 6.16)
  const geo = new T.ExtrudeGeometry(curve, { depth: 1.28, curveSegments: 28, bevelEnabled: false })
  mesh(g, geo, 0xc9ac89, 0, 0, -0.64)
  for (const [y, w, h, c] of [
    [6.12, 1.39, 0.16, jade],
    [6.39, 1.43, 0.38, patina],
    [6.65, 1.66, 0.14, bone],
    [6.76, 1.71, 0.061, bronze],
  ])
    box(g, 0, y, 0, span + 0.66, h, w, c)
  for (const k of [-1, 1]) {
    const f = group(g)
    f.rotation.y = k < 0 ? Math.PI : 0
    for (let i = -1; i <= 1; i += 2) {
      let last = V(0, 5.576, 0.682)
      for (let q = 1; q <= 18; q++) {
        const t = q / 18,
          inv = 1 - t
        const p = V(
          i * (3 * inv * inv * t * radius * 0.52 + 3 * inv * t * t * (radius - 0.18) + t * t * t * radius),
          5.576 * inv * inv * inv + 3 * 5.576 * inv * inv * t + 3 * 4.823 * inv * t * t + 3.15 * t * t * t,
          0.682,
        )
        pole(f, last, p, 0.115, bone, 8)
        last = p
      }
      for (let x = 0.94; x < radius - 0.1; x += 0.7)
        box(f, x * i, 6.388, 0.742, 0.173, 0.173, 0.091, bronze).rotation.z = Math.PI * 0.25
      vines(f, i * (radius - 1.1), 6.82, 0.85, 2.39, 2.14, true)
    }
    medallion(f, 0, 6.072, 0.78, 0.695)
  }
}
function landing(g) {
  for (const { height, extent } of risers) {
    box(g, 0, height * 0.5, 0, 42, height, extent * 2, 0xb6ae9e)
    for (const k of [-1, 1]) {
      box(g, 0, height - 0.028, k * (extent - 0.03), 42, 0.057, 0.098, bone)
      for (const x of [-1.61, 1.61])
        box(g, x, height - 0.053, k * (extent + 0.021), 0.068, 0.108, 0.026, mint)
    }
  }
  const map = image('paving')
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(8, 2.6)
  map.anisotropy = 8
  const top = decal(g, 0, 0.677, 0, 42, 12.72, new T.MeshLambertMaterial({ map, color: 0xe4dfc7 }))
  top.rotation.x = -Math.PI * 0.5
  for (const [r, c] of [
    [2.47, bronze],
    [2.39, patina],
    [1.85, bronze],
    [1.77, ash],
  ]) {
    mesh(g, new T.RingGeometry(r, r + 0.045, 64), c, 0, 0.683, 0).rotation.x = -Math.PI * 0.5
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    box(g, Math.cos(a) * 2.12, 0.682, Math.sin(a) * 2.12, 0.247, 0.013, 0.247, bronze).rotation.y = 0.785 - a
  }
}

function freight(g, b) {
  const { w, d, h, kind } = b,
    large = kind === 'cargo'
  box(g, 0, h / 2, 0, w, h, d, navy)
  box(g, 0, h - 0.147, 0, w + 0.05, 0.164, d + 0.05, 0x465b67)
  for (let i = 0; i < 4; i++) {
    let axis = group(g)
    axis.rotation.y = i * 1.571
    const a = i % 2 ? d : w,
      side = group(axis, 0, 0, (i % 2 ? w : d) * 0.5)
    const n = Math.ceil(a / 2.28),
      u = a / n
    for (let k = 0; k < n; k++) {
      const panel = group(side, -a * 0.5 + u * (k + 0.5), 0, 0)
      box(panel, 0, h * 0.5, 0.018, u - 0.155, h - 0.26, 0.071, large ? 0x657277 : 0xa2866e)
      box(panel, 0, h * 0.5, 0.059, u - 0.383, h - 0.462, 0.031, large ? 0x43515b : 0xd3b48f)
      if (large) {
        for (let j = -2; j < 3; j++)
          box(panel, j * (u - 0.43) * 0.19, h * 0.52, 0.102, 0.065, h * 0.644, 0.065, 0x52727d)
        box(panel, 0, h * 0.55, 0.136, u * 0.7, 0.435, 0.081, navy)
        lettering(panel, 0, h * 0.55, 0.181, u * 0.62, 0.374, 'RFT  07')
      } else {
        for (let k of [-1, 1]) {
          const rail = box(panel, 0, h / 2, 0.102, Math.hypot(u - 0.324, h - 0.397), 0.103, 0.063, navy)
          rail.rotation.z = k * Math.atan2(h - 0.397, u - 0.324)
        }
        box(panel, 0, h / 2, 0.143, 0.466, 0.466, 0.084, navy).rotation.z = 0.785
        box(panel, 0, h / 2, 0.191, 0.235, 0.235, 0.026, mint).rotation.z = 0.785
      }
      for (let s of [-1, 1]) {
        box(panel, s * (u / 2 - 0.072), h / 2, 0.051, 0.134, h, 0.093, 0x1e3045)
        for (let t of [-1, 1])
          box(panel, s * (u * 0.5 - 0.168), h * 0.5 + t * (h / 2 - 0.184), 0.121, 0.23, 0.098, 0.064, gold)
      }
    }
  }
}
function pot(g, b) {
  box(g, 0, b.h * 0.5, 0, b.w, b.h, b.d, 0xcfb398)
  for (let y of [0.1, b.h - 0.15, 0.43])
    box(g, 0, y, 0, b.w + 0.16, 0.183, b.d + 0.16, y === 0.43 ? plaster : 0x8a756c)
  for (let i = 0; i < 34; i++)
    cluster(g, (rnd() - 0.5) * b.w, b.h + 0.078, (rnd() - 0.5) * b.d, 0.22 + rnd() * 0.27, pick(colors))
  tree(g, 0, b.h, 0, b.z === -3.9 ? 1.12 : 0.84, b.z < 0)
}
function streets(g) {
  for (const k of [-1, 1]) {
    for (let i = 0; i < 23; i++) {
      const z = i * 2 - 22
      box(g, k * 2.857, 0.005, z, 0.36, 0.013, 1.975, 0x968780)
      box(g, k * 3.11, 0.006, z, 0.077, 0.012, 1.986, 0x71635c)
      for (let j of [-1, 1])
        box(g, k * 2.857, 0.021, z + 0.55 * j, 0.114, 0.014, 0.114, 0xdfc092).rotation.y = 0.785
      if (i % 3 === 1) {
        box(g, k * 2.853, 0.025, z, 0.29, 0.023, 0.7, shadow)
        for (let q = -3; q <= 3; q++) box(g, k * 2.853, 0.041, z + q * 0.092, 0.243, 0.01, 0.036, 0x8d8882)
      }
    }
  }
  for (let i = 0; i < 230; i++) {
    const x = (rnd() - 0.5) * 39,
      z = (rnd() - 0.5) * 42
    for (let j = 0; j < 3; j++)
      box(
        g,
        x + rnd() * 0.76,
        0.012,
        z + rnd() * 0.7,
        0.036,
        0.009,
        0.103,
        pick([0xd38043, 0xaf6145, 0xdc945e, 0x919141]),
      ).rotation.y = rnd() * 6
  }
}
function sail(g, x, z, s) {
  const boat = group(g, x, -2.12, z)
  boat.scale.setScalar(s)
  boat.rotation.y = rnd() * 2
  tube(boat, 0, 0, 0, 1.06, 0.68, 1.14, timber).scale.x *= 3.92
  box(boat, 0, 2.8, 0, 0.1, 5.9, 0.1, frame)
  const triangle = new T.Shape([
    new T.Vector2(-0.14, 1.02),
    new T.Vector2(-0.14, 5.9),
    new T.Vector2(-3.1, 1.02),
  ])
  const cloth = mesh(boat, new T.ShapeGeometry(triangle), plaster, 0, 0, 0)
  mesh(boat, cloth.geometry, plaster, 0, 0, 0).rotation.y = Math.PI
  box(boat, 0, 6.12, 0, 0.96, 0.45, 0.033, 0xe84b30)
}
export function harbor(scene) {
  bay(scene)
  scene.fog = new T.FogExp2(0xc1e4ee, 0.012)
  const sun = new T.DirectionalLight(0xffe0b8, 2.69)
  sun.position.set(-24, 33, 13)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 90 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.00018
  sun.shadow.normalBias = 0.015
  scene.add(sun, new T.HemisphereLight(0xb3dfef, 0xd8cbe3, 1.47))
  const city = group(scene),
    garden = group(scene),
    isles = group(scene)
  const shadows = []
  for (const b of blocks) {
    const { x, z, w, d, h, kind } = b,
      g = group(city, x, b.lift, z)
    if (kind === 'rail') {
      box(g, 0, 0.573, 0, w, 1.146, d, stone)
      box(g, 0, 1.103, 0, w + 0.06, 0.184, d + 0.06, plaster)
      box(g, 0, 0.13, 0, w + 0.1, 0.26, d + 0.1, 0x937766)
      const a = group(g)
      if (!w || w < d) a.rotation.y = Math.PI / 2
      box(a, 0, 1.477, 0, Math.max(w, d), 0.097, 0.13, frame)
      for (let t = -21; t <= 21; t += 2.8) box(a, t, 1.35, 0, 0.136, 0.442, 0.136, frame)
      continue
    }
    if (kind === 'hall' && Math.abs(x) < 14) temple(g, b)
    else if (kind === 'hall') hall(g, b)
    else if (kind === 'planter') pot(g, b)
    else freight(g, b)
    shadows.push(shade(scene, x, b.lift + 0.027, z, w * 1.78, d * 1.77))
  }
  // All soft contact shadows use the same texture and blend mode.
  const footprints = shadows.map((m) => {
    m.updateMatrix()
    m.removeFromParent()
    return m.geometry.clone().applyMatrix4(m.matrix)
  })
  const contact = new T.Mesh(mergeGeometries(footprints), shadows[0].material)
  scene.add(contact)
  landing(garden)
  bridge(city, 10.72, 0.7, 9.4)
  bridge(city, -12.7, 0, 9.4)
  streets(garden)
  for (const k of [-1, 1]) {
    for (const z of [-17, -5, 2, 18])
      tree(isles, k * (22.3 + rnd() * 2), -1.5, z, 2.15 + rnd() * 0.78, z === 2)
    for (const x of [-15, 16]) tree(isles, x, -1.2, k * 24, 1.9 + rnd() * 0.7, false)
    for (let i = 0; i < 4; i++) sail(isles, (rnd() - 0.5) * 44, k * (28 + rnd() * 14), 0.91 + rnd() * 0.6)
    for (let i = -1; i <= 1; i++) sail(isles, k * (32 + rnd() * 15), i * 11, 1.36)
    for (const z of [-20, 2, 17]) {
      const p = group(isles, k * 28, -2, z)
      const m = tube(p, 0, 0.25, 0, 4.9, 6, 3.2, 0x706762)
      const b = { x: k * 28, z, w: 6.6, d: 5.6, h: 7 + rnd() * 3, paint: pick(['blue', 'ochre', 'coral']) }
      hall(group(p, 0, 1.82, 0), b, true)
    }
  }
  cable(garden, V(-12, 6, -3), V(-19, 5, -6), 0.73, 1)
  cable(garden, V(12, 6, 5), V(19, 6, 1), 0.95, 1)
  mergeSigns(city)
  pack(city, true, true, true, 11)
  masonry(city)
  pack(garden, true, true, false, 64)
  pack(isles, false, false, false, 34)
  // The scenery never moves. Drop empty construction groups and bake
  // world transforms just once, leaving the sun and actors independent.
  function freeze(node) {
    for (const child of [...node.children]) {
      freeze(child)
      if (child.isGroup && !child.children.length) node.remove(child)
    }
    node.matrixAutoUpdate = false
    node.matrixWorldAutoUpdate = false
  }
  for (const root of [city, garden, isles]) {
    root.updateWorldMatrix(true, true)
    freeze(root)
  }
  return sun
}
