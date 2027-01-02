// Gói model do tools/glb-to-riftline.mjs sinh ra, build.mjs nhúng thẳng vào bản một tệp
// hoặc tách thành dist/engine-data.js cho bản web (mỗi tệp phải dưới 25 MiB).
import { PACKS } from './engine-packs.generated.js'

export const enginePack = (name) => PACKS[name]
