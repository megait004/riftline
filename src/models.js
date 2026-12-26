import { OP, remoteOperator } from './operator.js'
import { agent, gaia } from './imported.js'
import * as T from 'three'
import { group, box, mat, tube, mesh, shade, V } from './mesh.js'
import { bevel, oval, rod, joint, finish } from './craft.js'
const suit = 0x282d41,
  seam = 0x171b2c,
  armor = 0x465067,
  red = 0xd82642,
  rose = 0xff4657,
  trim = 0x91233e
const light = mat(0xffc96e, true),
  edge = mat(0xff3851, true)
export function avatar(parent, index, border) {
  const root = group(parent),
    rig = group(root),
    body = group(rig, 0, 0.943, 0)
  const legs = [group(rig, -0.096, 0.98, 0), group(rig, 0.096, 0.98, 0)]
  shade(root, 0, 0.024, 0, 1.48, 1.29)
  const { select, outline } = agent(rig, body, legs, border)
  select(index % 2)
  const rifle = group(body),
    pistol = group(body),
    knife = group(body)
  const sniper = remoteOperator(body)
  const clip = group(rifle, 0, -0.151, -0.084)
  clip.rotation.x = 0.128
  gaia(rifle, clip)
  rifle.position.set(-0.095, 0.43, 0.185)
  rifle.rotation.y = Math.PI
  rifle.scale.setScalar(0.86)
  bevel(pistol, -0.105, 0.483, 0.403, 0.089, 0.081, 0.32, seam, 0.012)
  bevel(pistol, -0.105, 0.505, 0.43, 0.095, 0.07, 0.28, red, 0.012)
  rod(pistol, -0.105, 0.478, 0.57, 0.022, 0.041, seam)
  bevel(pistol, -0.105, 0.371, 0.308, 0.065, 0.188, 0.08, armor, 0.012)
  finish(pistol, true)
  joint(knife, [-0.09, 0.41, 0.46], [-0.09, 0.48, 0.61], 0.024, 0.025, seam, 10)
  joint(knife, [-0.09, 0.48, 0.61], [-0.19, 0.477, 0.77], 0.036, 0.026, 0xffcf63, 6)
  joint(knife, [-0.19, 0.477, 0.77], [-0.319, 0.427, 0.83], 0.027, 0.001, 0xffefbe, 6)
  finish(knife, true)
  pistol.visible = knife.visible = false
  const flare = mesh(body, new T.OctahedronGeometry(0.108), light, -0.105, 0.48, 0.93)
  const dazed = group(root, 0, 2.046, 0)
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3
    mesh(dazed, new T.OctahedronGeometry(0.059), light, 0.235 * Math.cos(a), 0, 0.235 * Math.sin(a)).scale.y =
      1.7
  }
  mesh(dazed, new T.TorusGeometry(0.235, 0.009, 4, 24), light, 0, 0, 0).rotation.x = Math.PI / 2
  finish(dazed)
  flare.visible = dazed.visible = false
  function equip(id) {
    sniper.visible = id === OP
    rifle.visible = id === 0
    pistol.visible = id === 1
    knife.visible = id === 2
    flare.position.z = id === OP ? 1.055 : id === 1 ? 0.599 : 0.725
    flare.position.y = id === 1 ? 0.48 : 0.43
    flare.visible = false
  }
  return { root, rig, body, legs, sniper, flare, dazed, equip, knife, select, outline }
}
