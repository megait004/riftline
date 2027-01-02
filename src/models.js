import { remoteSpecial } from './chamber-view.js'
import { finishSelector, skinIndex } from './finishes.js'
import { remoteCarbon } from './carbon.js'
import { remoteSheriff } from './sheriff.js'
import { OP, guns } from './gun-stats.js'
import { remoteOperator } from './operator.js'
import { agent, gaia } from './imported.js'
import { engineAgent } from './engine-agent.js'
import jettPack from '../assets/engine/Wushu.json'
import neonPack from '../assets/engine/Sprinter.json'
import chamberPack from '../assets/engine/Deadeye.json'
import * as T from 'three'
import { group, mat, mesh, shade, V } from './mesh.js'
import { joint, finish } from './craft.js'
const light = mat(0xffc96e, true)
const dimensions = new Map()
// The world rig uses meters. Viewmodel scale is intentionally handled separately.
function fitWeapon(mesh, id) {
  if (!dimensions.has(id)) {
    mesh.updateMatrixWorld(true)
    const bounds = new T.Box3().setFromObject(mesh, true)
    const scale = guns[id].length / 100 / (bounds.max.z - bounds.min.z)
    dimensions.set(id, { scale, muzzle: (bounds.max.z - mesh.position.z) * scale })
  }
  const { scale, muzzle } = dimensions.get(id)
  mesh.scale.setScalar(scale)
  return mesh.position.z + muzzle
}
export function avatar(parent, index, border) {
  const root = group(parent),
    rig = group(root),
    body = group(rig, 0, 0.943, 0)
  const legs = [group(rig, -0.096, 0.98, 0), group(rig, 0.096, 0.98, 0)]
  shade(root, 0, 0.024, 0, 1.48, 1.29)
  // Thân đặc vụ thật của game; không có gói thì quay lại model dựng tay.
  const engine = engineAgent({ 0: jettPack, 1: neonPack, 2: chamberPack }, rig, border)
  const { select, outline } = engine ?? agent(rig, body, legs, border)
  select(index % 2)
  const rifle = group(body),
    pistol = remoteSheriff(body),
    knife = group(body)
  const sniper = remoteOperator(body)
  let special = null
  const wood = group(rifle),
    dark = remoteCarbon(rifle)
  const clip = group(wood, 0, -0.151, -0.084)
  clip.rotation.x = 0.128
  gaia(wood, clip)
  const darkFinish = finishSelector(0, [dark]),
    scopeFinish = finishSelector(2, [sniper])
  sniper.setSkin = (i) => {
    sniper.skin = +(i === 1)
    scopeFinish(i === 1)
  }
  sniper.setSkin(1)
  rifle.setSkin = (skin) => {
    rifle.skin = skinIndex(skin)
    darkFinish(rifle.skin === 2)
    wood.visible = skin === 1
    dark.visible = !wood.visible
  }
  rifle.setSkin(2)
  rifle.position.set(-0.095, 0.43, 0.185)
  rifle.rotation.y = Math.PI
  const muzzle = [fitWeapon(rifle, 0), fitWeapon(pistol, 1), 0.93, fitWeapon(sniper, OP)]
  joint(knife, [-0.09, 0.41, 0.46], [-0.09, 0.48, 0.61], 0.024, 0.025, 0x171b2c, 10)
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
    if (id === 7 || id === 8) special ??= remoteSpecial(body)
    if (special) {
      special[7].visible = id === 7
      special[8].visible = id === 8
    }
    flare.position.z = id === 7 ? 0.64 : id === 8 ? 1.36 : (muzzle[id] ?? 0.57)
    flare.position.y = id === 1 ? 0.48 : 0.43
    flare.visible = false
  }
  return { root, rig, body, legs, rifle, pistol, sniper, flare, dazed, equip, knife, select, outline, engine }
}
