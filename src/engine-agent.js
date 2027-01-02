// Thân đặc vụ lấy từ dữ liệu game (assets/engine/*.json, bóc bằng tools/dump của ValEngine).
// Bộ xương thật 84–114 xương; game cũ chỉ có 3 khớp (thân + 2 chân) nên phần chạy
// được chép từ hai nhóm chân cũ sang L_Hip/R_Hip và đầu gối, còn tay giữ tư thế cầm súng.
import * as T from 'three'
import { engineModel } from './engine-model.js'

const HIP = ['L_Hip', 'R_Hip'],
  KNEE = ['L_Knee', 'R_Knee'],
  SHOULDER = ['L_Shoulder', 'R_Shoulder'],
  ELBOW = ['L_Elbow', 'R_Elbow']
const euler = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z))

// packs: { 0: gói Jett, 1: gói Neon, 2: gói Chamber }
export function engineAgent(packs, rig, border) {
  // Model trong file là cm, trục -Z là chiều cao và mặt hướng ±X; đổi sang mét,
  // dựng thẳng theo +Y và quay mặt về +Z như rig của game.
  const q = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -Math.PI / 2)
  q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), Math.PI / 2))
  const actors = []
  // Chỉ dựng thân của đặc vụ đang được chọn: mỗi gói tốn vài giây lúc vào trận.
  const build = (id) => {
    const pack = packs[id]
    if (!pack) return null
    const mesh = engineModel(pack, 'body')
    if (!mesh) return null
    mesh.scale.setScalar(0.01)
    mesh.quaternion.copy(q)
    const find = (name) => mesh.skeleton.bones.find((b) => b.name === name)
    const rest = new Map()
    for (const name of [...HIP, ...KNEE]) {
      const bone = find(name)
      if (bone) rest.set(name, bone.quaternion.clone())
    }
    for (const [side, sign] of [[0, 1], [1, -1]]) {
      const shoulder = find(SHOULDER[side]),
        elbow = find(ELBOW[side])
      if (!shoulder || !elbow) continue
      shoulder.quaternion.multiply(euler(0.35, 0, -sign * 1.15))
      elbow.quaternion.multiply(euler(0, 0, sign * 1.35))
    }
    const outline = new T.SkinnedMesh(mesh.geometry, border)
    outline.bind(mesh.skeleton, mesh.bindMatrix)
    outline.scale.setScalar(0.01)
    outline.quaternion.copy(q)
    outline.boundingSphere = new T.Sphere(new T.Vector3(0, 0.95, 0), 1.4)
    outline.renderOrder = 100
    outline.visible = false
    mesh.visible = false
    rig.add(mesh)
    rig.add(outline)
    const actor = { id, mesh, outline, find, rest }
    actors.push(actor)
    return actor
  }
  let current = null
  const show = (actor) => {
    current = actor
    for (const a of actors) a.mesh.visible = a === actor
  }
  const pick = (id) => actors.find((a) => a.id === id) ?? build(id)
  function select(id) {
    const actor = pick(id === 2 ? 2 : id ? 1 : 0)
    if (actor && actor !== current) show(actor)
  }
  function sync(legs) {
    if (!current) return
    const { find, rest } = current
    for (let i = 0; i < 2; i++) {
      const hip = find(HIP[i]),
        knee = find(KNEE[i])
      if (!hip || !knee) continue
      const swing = legs?.[i]?.rotation.x ?? 0
      hip.quaternion.copy(rest.get(HIP[i])).multiply(euler(swing, 0, 0))
      knee.quaternion.copy(rest.get(KNEE[i])).multiply(euler(Math.max(0, -swing) * 1.4, 0, 0))
    }
  }
  // outline của game gắn với thân đang hiện; select đổi thân thì đổi cả hull.
  const outline = new T.Object3D()
  const outlineOf = () => current?.outline
  Object.defineProperty(outline, 'visible', {
    get: () => !!outlineOf()?.visible,
    set: (on) => {
      const hull = outlineOf()
      if (hull) hull.visible = !!on
    },
  })
  return { select, sync, outline }
}
