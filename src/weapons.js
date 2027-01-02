import { finishSelector } from './finishes.js'
import { OP } from './gun-stats.js'
import { OP_BOLT_END, operator } from './operator.js'
import { carbon } from './carbon.js'
import { gaia } from './imported.js'
import * as T from 'three'
import { group, mat, tube, tex } from './mesh.js'
import { finish, rod } from './craft.js'
import { sheriff, cycleSheriff } from './sheriff.js'
import { engineGun } from './engine-gun.js'
import gaiaPack from '../assets/engine/AK_Ashen_Standard_Chroma.json'
import vandalPack from '../assets/engine/Vandal.json'
import sheriffPack from '../assets/engine/Sheriff.json'
import operatorPack from '../assets/engine/Operator.json'
const amber = mat(0xffb43a, true)
// The short four-point flare is fixed to the muzzle. Keep the thin vertical
// streak legible at small viewmodel sizes with a single transparent sprite.
function revolverFlash(flash) {
  const map = tex(128, 128, (ctx) => {
    ctx.translate(64, 64)
    const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, 61)
    glow.addColorStop(0, '#fffffd')
    glow.addColorStop(0.16, '#ffdc9d')
    glow.addColorStop(0.46, '#ff732780')
    glow.addColorStop(1, '#ed260000')
    ctx.fillStyle = glow
    ctx.fillRect(-64, -64, 128, 128)
    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      ctx.moveTo(-10, 0)
      ctx.quadraticCurveTo(-2, -4, 0, i % 2 ? -42 : -64)
      ctx.quadraticCurveTo(2, -4, 10, 0)
      ctx.fillStyle = '#fff9de'
      ctx.fill()
      ctx.rotate(Math.PI / 2)
    }
  })
  const flare = new T.Sprite(
    new T.SpriteMaterial({
      map,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  )
  flare.scale.setScalar(0.24)
  flare.position.z = -0.02
  flash.add(flare)
}
export function weapon(parent, id) {
  const pistol = id === 1,
    sniper = id === OP
  const root = group(parent),
    chassis = group(root),
    bolt = group(root)
  let clip,
    detail = {}
  if (pistol) {
    detail = sheriff(chassis)
    clip = detail.clip
  } else {
    clip = group(root)
    if (sniper) {
      operator(chassis, clip, bolt)
      const finish = finishSelector(2, [chassis, clip, bolt])
      detail.select = (i) => finish(i === 1)
      detail.select(1)
    } else {
      const gaiaFrame = group(chassis),
        gaiaMag = group(clip)
      detail = gaia(gaiaFrame, gaiaMag)
      const dark = carbon(chassis, clip, bolt)
      const finish = finishSelector(0, dark)
      detail.wood = [gaiaFrame, gaiaMag]
      detail.dark = dark
      detail.select = (skin) => {
        if (detail.skin === skin) return
        detail.skin = skin
        finish(skin === 2)
        gaiaFrame.visible = gaiaMag.visible = skin === 1
        for (const part of dark) part.visible = skin !== 1
      }
      detail.select(2)
    }
  }
  // Súng thật của game, thay cho model dựng tay / Sketchfab ở trên.
  const muzzle = sniper ? -1.012 : pistol ? -0.302 : -0.623
  const palette = pistol
    ? [[sheriffPack, id]]
    : sniper
      ? [[operatorPack, id]]
      : [
          [gaiaPack, 0],
          [vandalPack, 0],
        ]
  const engines = palette.map(([pack, gunId]) => {
    const model = engineGun(pack, gunId, muzzle)
    root.add(model)
    return model
  })
  chassis.visible = false
  for (const c of clip.children) c.visible = false
  chassis.children.forEach((c) => (c.visible = false))
  if (!pistol && !sniper) {
    const pick = detail.select
    detail.select = (skin) => {
      engines[0].visible = skin === 1
      engines[1].visible = skin !== 1
      pick(skin)
    }
    detail.select(detail.skin)
  }
  const flash = group(root, 0, pistol ? 0 : 0.002, sniper ? -1.012 : pistol ? -0.302 : -0.623)
  if (pistol) revolverFlash(flash)
  else {
    for (let i = 0; i < 7; i++) {
      const ray = group(flash)
      ray.rotation.z = (i * Math.PI * 2) / 7
      tube(ray, 0, 0.042, -0.059, 0.002, 0.029, 0.163, i % 2 ? amber : mat(0xfff2b9, true), 4).rotation.x =
        -0.94
    }
    rod(flash, 0, 0, -0.086, 0.028, 0.197, mat(0xfff8ce, true))
    finish(flash)
  }
  flash.visible = false
  return { root, clip, bolt, flash, sniper, ...detail }
}
const smooth = (a, b, x) => T.MathUtils.smootherstep(x, a, b)
export function manipulate(game, m, t, gunKick, aspect) {
  const pistol = game.gun === 1,
    sniper = m.sniper
  if (pistol) return cycleSheriff(game, m, t, gunKick)
  const compact = Math.min(1, aspect / 0.95)
  const draw = game.swap / (game.swapDuration || 1)
  const flip = smooth(0.03, 0.64, draw)
  m.root.position.x += 0.056 * flip * compact
  m.root.rotation.z -= 0.24 * flip
  m.root.rotation.x += 0.72 * flip
  if (m.glow) m.glow.color.setScalar(1 + game.ribbon * 1.45 + gunKick * 0.4)
  // Separate keyframes for reach, extraction, the replacement mag, seat, rack and recovery.
  const present = smooth(0, 0.23, t) - smooth(0.76, 1, t)
  const travel = smooth(0.035, 0.24, t) - smooth(0.81, 0.985, t)
  const out = smooth(0.265, 0.482, t),
    incoming = smooth(0.505, 0.724, t)
  const pull = out - incoming,
    seat = smooth(0.705, 0.738, t) - smooth(0.738, 0.805, t)
  const rack = smooth(0.724, 0.822, t) - smooth(0.863, 0.971, t)
  const back = smooth(0.817, 0.864, t) - smooth(0.864, 0.893, t)
  const cant = smooth(0.19, 0.415, t) - smooth(0.65, 0.73, t)
  const lift = smooth(0.07, 0.26, t) - smooth(0.745, 0.98, t)
  m.root.position.x += present * 0.136 * compact + cant * 0.027 * compact - 0.038 * rack
  m.root.position.y += present * 0.084 + 0.018 * seat - 0.023 * rack
  m.root.position.z += present * 0.024 + 0.019 * back
  m.root.rotation.x += lift * 0.55 - 0.19 * cant + 0.047 * seat - 0.17 * rack
  m.root.rotation.y += present * 0.074 * compact - 0.103 * cant + 0.06 * rack
  m.root.rotation.z -= present * 0.72 + cant * 0.29 - 0.46 * rack
  const bend = sniper ? 0 : 0.128
  m.clip.rotation.set(bend - 0.25 * pull, -0.25 * pull, 0.19 * pull)
  m.clip.position.set(
    -0.059 * pull,
    (sniper ? -0.121 : -0.151) - pull * 0.738 + 0.015 * seat,
    (sniper ? -0.115 : -0.084) - pull * 0.58 * bend + (-0.03 + 0.07 * smooth(0.435, 0.54, t)) * pull,
  )
  m.bolt.position.z = back * 0.085 + gunKick * 0.055
  if (sniper) {
    const elapsed = game.recoilTime
    const lift = smooth(0.48, 0.69, elapsed) - smooth(1.14, OP_BOLT_END, elapsed)
    const stroke = smooth(0.68, 0.85, elapsed) - smooth(1.01, 1.17, elapsed)
    m.bolt.rotation.z = 0.96 * (lift + rack)
    m.bolt.position.z = 0.105 * (stroke + back)
    m.root.rotation.z -= 0.13 * lift
    m.root.position.y -= 0.014 * stroke
  }
  const charge = game.options.reduced ? 0 : game.ribbon * 0.55
  game.grasp(
    m,
    false,
    travel,
    gunKick,
    sniper ? rack : Math.max(rack, Math.sin(draw * Math.PI)),
    m.bolt.position.z,
    charge,
  )
}
