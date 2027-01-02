// Súng trong tay người chơi, dựng từ chính dữ liệu game (assets/engine/*.json do
// tools/dump của ValEngine bóc ra). Toạ độ của ValEngine là cm, +Z hướng nòng;
// three.js dùng mét và -Z, nên quay 180° rồi thu theo chiều dài thật trong gun-stats.
import * as T from 'three'
import { engineModel } from './engine-model.js'
import { guns } from './gun-stats.js'

export function engineGun(pack, id, muzzleZ) {
  const holder = new T.Group()
  const body = engineModel(pack, 'body')
  const magazine = engineModel(pack, 'magazine')
  if (magazine) body.add(magazine)
  const box = new T.Box3().setFromObject(body)
  const length = box.max.z - box.min.z
  if (!(length > 0)) return holder
  const s = guns[id].length / 100 / length
  holder.add(body)
  holder.scale.setScalar(s)
  holder.rotation.y = Math.PI
  // Va chạm đã quay: đầu nòng nằm ở -box.max.z * s, đưa nó về muzzleZ.
  holder.position.set(0, 0, muzzleZ + box.max.z * s)
  return holder
}
