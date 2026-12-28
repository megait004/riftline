// The budget is for GPU work only, leaving time for JS and presentation.
// Only change the canvas between frames. Leave the CSS viewport and HUD alone.
export class Resolution {
  constructor(renderer) {
    this.renderer = renderer
  }
  resize(quality, w, h, dpr) {
    this.quality = quality
    this.width = w
    this.height = h
    this.base = Math.min(
      quality === 2 ? Math.max(1.4, dpr) : dpr,
      [0.7, 1, 1.65, 0.66][quality],
      Math.sqrt(([0.92, 2.2, 4.3, 0.95][quality] * 1e6) / (w * h)),
    )
    this.budget = quality === 1 ? 9.5 : quality === 3 ? 5.2 : 0
    this.scale = 1
    this.target = 1
    this.changes = 0
    this.reset(0)
    this.renderer.setDrawingBufferSize(w, h, this.base)
  }
  reset(time) {
    this.busy = 0
    this.free = 0
    this.lastChange = time
  }
  sample(row) {
    if (!this.budget || row.time <= this.lastChange || row.scale !== this.scale || !row.dt || row.dt > 100)
      return
    // Require sustained pressure. A slow CPU, display sync alone or a single
    // missed frame should never lower resolution.
    const load = row.gpu / this.budget
    this.busy = load > 1.1 && row.gpu > row.cpu && row.dt > this.budget ? this.busy + 1 : 0
    this.free = load < 0.63 ? this.free + 1 : 0
    const elapsed = row.time - this.lastChange
    const floor = this.quality === 1 ? 0.76 : 0.55
    if (this.busy >= 4 && elapsed > 1500) {
      const step = load > 1.35 ? 0.16 : 0.08
      this.target = Math.max(floor, Math.round((this.scale - step) * 100) / 100)
    } else if (this.free >= 12 && elapsed > 6000) {
      this.target = Math.min(1, Math.round((this.scale + 0.08) * 100) / 100)
    }
  }
  apply(time) {
    if (this.scale === this.target) return
    this.scale = this.target
    this.renderer.setDrawingBufferSize(this.width, this.height, this.base * this.scale)
    this.changes++
    this.reset(time)
  }
}
