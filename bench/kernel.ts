// Ray against axis-aligned hitboxes, the same shape as a bullet or knife sweep
// in src/hitboxes.js. Boxes and rays sit in linear memory as f32 triples:
// rays [ox, oy, oz, dx, dy, dz], boxes [minx, miny, minz, maxx, maxy, maxz].
export function nearest(rayPtr: usize, rayCount: i32, boxPtr: usize, boxCount: i32, outPtr: usize): void {
  for (let r: i32 = 0; r < rayCount; r++) {
    const o: usize = rayPtr + <usize>r * 24
    const ox: f32 = load<f32>(o)
    const oy: f32 = load<f32>(o + 4)
    const oz: f32 = load<f32>(o + 8)
    const dx: f32 = load<f32>(o + 12)
    const dy: f32 = load<f32>(o + 16)
    const dz: f32 = load<f32>(o + 20)
    let best: f32 = -1
    for (let b: i32 = 0; b < boxCount; b++) {
      const k: usize = boxPtr + <usize>b * 24
      let tmin: f32 = -1e9
      let tmax: f32 = 1e9
      let miss: bool = false
      for (let axis: i32 = 0; axis < 3; axis++) {
        const origin: f32 = axis == 0 ? ox : axis == 1 ? oy : oz
        const dir: f32 = axis == 0 ? dx : axis == 1 ? dy : dz
        const lo: f32 = load<f32>(k + <usize>axis * 4)
        const hi: f32 = load<f32>(k + 12 + <usize>axis * 4)
        if (abs<f32>(dir) < 1e-6) {
          if (origin < lo || origin > hi) {
            miss = true
            break
          }
        } else {
          const inv: f32 = 1 / dir
          let t1: f32 = (lo - origin) * inv
          let t2: f32 = (hi - origin) * inv
          if (t1 > t2) {
            const swap: f32 = t1
            t1 = t2
            t2 = swap
          }
          if (t1 > tmin) tmin = t1
          if (t2 < tmax) tmax = t2
        }
      }
      if (!miss && tmax >= tmin && tmax > 0 && (best < 0 || tmin < best)) best = tmin < 0 ? 0 : tmin
    }
    store<f32>(outPtr + <usize>r * 4, best)
  }
}
