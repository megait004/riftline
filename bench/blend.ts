// Straight-line array work, the shape WASM is actually good at: transform a
// packed f32 buffer the way instanced particles or a vertex bake would.
export function blend(aPtr: usize, bPtr: usize, outPtr: usize, count: i32): void {
  for (let i: i32 = 0; i < count; i++) {
    const p: usize = <usize>i * 4
    const a: f32 = load<f32>(aPtr + p)
    const b: f32 = load<f32>(bPtr + p)
    store<f32>(outPtr + p, a * b + a * 0.5 - b * 0.25)
  }
}
