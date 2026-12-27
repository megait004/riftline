// Layered Web Audio effects and an embedded transient, started on a user gesture.
let ctx, master, buffer, report, op, gaia, killSounds, ringing
const embeddedGaia = '__GAIA_CUES__'.split('|')
let localGaia = {}
let inspectClip, inspecting
// The supplied file contains both the blast and the bolt stroke. Keep a
// separate handle for each shooter so one swap cannot mute anyone else.
const operatorShots = new WeakMap()
function stopOperator(owner) {
  const shot = operatorShots.get(owner)
  if (!shot) return
  operatorShots.delete(owner)
  const { source, gain, start } = shot
  const t = Math.max(start + 0.18, ctx.currentTime)
  gain.gain.setTargetAtTime(0, t, 0.012)
  source.stop(t + 0.07)
}
function stopInspect() {
  if (!inspecting) return
  const { source, gain } = inspecting
  inspecting = null
  if (!source) return
  const t = ctx.currentTime
  gain.gain.setTargetAtTime(0, t, 0.009)
  source.stop(t + 0.05)
}
async function playInspect() {
  if (!ctx || !master.gain.value) return
  stopInspect()
  const request = {}
  inspecting = request
  const clip = await inspectClip
  if (inspecting !== request || !clip) return
  const source = ctx.createBufferSource()
  const gain = ctx.createGain()
  source.buffer = clip
  gain.gain.value = 0.72
  source.connect(gain).connect(master)
  source.onended = () => {
    if (inspecting === request) inspecting = null
  }
  Object.assign(request, { source, gain })
  source.start()
}
export function setGaiaFiles(files) {
  localGaia = files
  if (!ctx) return
  fadeGaia()
  killSounds = embeddedGaia.map((s, i) => pcmBuffer(files[i + 1] || s, 24000))
}
function pcmBuffer(encoded, rate) {
  const data = new Int16Array(Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0)).buffer)
  const clip = ctx.createBuffer(1, data.length, rate)
  const output = clip.getChannelData(0)
  for (let i = 0; i < data.length; i++) output[i] = data[i] / 32768
  return clip
}
export function fadeGaia() {
  if (!ringing) return
  const { source, gain } = ringing,
    t = ctx.currentTime
  gain.gain.setTargetAtTime(0, t, 0.018)
  source.stop(t + 0.105)
  ringing = null
}
function gaiaKill(stage) {
  if (!ctx || !master.gain.value) return
  const cue = killSounds[Math.min(7, stage) - 1]
  if (!cue) return
  fadeGaia()
  const source = ctx.createBufferSource(),
    gain = ctx.createGain()
  source.buffer = cue
  source.connect(gain).connect(master)
  gain.gain.value = 1.08
  source.onended = () => {
    if (ringing?.source === source) ringing = null
  }
  ringing = { source, gain }
  source.start(ctx.currentTime + 0.009)
  return cue.duration
}
export function audioStats() {
  if (!ctx) return null
  return {
    sampleRateHz: ctx.sampleRate,
    nyquistHz: ctx.sampleRate / 2,
    baseLatencyMs: Number.isFinite(ctx.baseLatency) ? Math.round(ctx.baseLatency * 1000) : null,
    outputLatencyMs: Number.isFinite(ctx.outputLatency) ? Math.round(ctx.outputLatency * 1000) : null,
    state: ctx.state,
    muted: master.gain.value === 0,
  }
}
export function volume(n, init = false) {
  if (!ctx && init && window.AudioContext) {
    ctx = new AudioContext({ latencyHint: 'interactive' })
    const bytes = Uint8Array.from(atob('__FIRE_SAMPLE__'), (c) => c.charCodeAt(0))
    // Local mono PCM16 sample. Build fills the constant, so the first shot never waits on a request.
    const pcm = new Int16Array(bytes.buffer, 44)
    report = ctx.createBuffer(1, pcm.length, 48000)
    const frames = report.getChannelData(0)
    for (let i = 0; i < pcm.length; i++) frames[i] = pcm[i] / 32768
    const inspectBytes = Uint8Array.from(atob('__INSPECT_MP3__'), (c) => c.charCodeAt(0))
    inspectClip = ctx.decodeAudioData(inspectBytes.buffer).catch(() => null)
    op = pcmBuffer('__OP_SHOT__', 32000)
    gaia = pcmBuffer('__VANDAL_SHOT__', 48000)
    setGaiaFiles(localGaia)
    master = ctx.createGain()
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -6
    limiter.knee.value = 5
    limiter.ratio.value = 8
    limiter.attack.value = 0.002
    limiter.release.value = 0.11
    master.connect(limiter).connect(ctx.destination)
    buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  if (ctx) {
    if (init) ctx.resume().catch(() => {})
    if (!n) {
      fadeGaia()
      stopInspect()
    }
    master.gain.value = n * 0.005
  }
}
function sound(noise, freq, to, level, duration, delay = 0, pan = 0) {
  if (!ctx || !master.gain.value) return
  const env = ctx.createGain(),
    t = ctx.currentTime + delay
  const osc = noise ? ctx.createBufferSource() : ctx.createOscillator()
  let out = osc
  if (noise) {
    osc.buffer = buffer
    out = ctx.createBiquadFilter()
    out.type = 'lowpass'
    osc.connect(out)
  }
  // The audio device can open at 8 kHz. Bound both ends of every
  // exponential sweep inside this context's positive frequency range.
  const ceiling = Math.min(ctx.sampleRate * 0.49, out.frequency.maxValue)
  out.frequency.setValueAtTime(Math.max(1, Math.min(freq, ceiling)), t)
  out.frequency.exponentialRampToValueAtTime(Math.max(1, Math.min(to, ceiling)), t + duration)
  env.gain.setValueAtTime(0.0001, t)
  env.gain.exponentialRampToValueAtTime(level, t + 0.003)
  env.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  out.connect(env)
  if (pan && ctx.createStereoPanner) {
    const p = ctx.createStereoPanner()
    p.pan.value = pan
    env.connect(p)
    p.connect(master)
  } else env.connect(master)
  if (noise) osc.start(t, Math.random() * 0.35)
  else osc.start(t)
  osc.stop(t + duration + 0.02)
}
export const fx = {
  playInspect,
  stopInspect,
  stopOperator,
  drawOperator() {
    sound(true, 1250, 420, 0.16, 0.15)
  },
  operator(owner, enemy = false, pan = 0, distance = 0) {
    if (!ctx || !master.gain.value) return
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = op
    source.connect(gain)
    if (enemy) {
      const stereo = ctx.createStereoPanner()
      gain.gain.value = 0.8 / (1 + distance / 28)
      stereo.pan.value = pan
      gain.connect(stereo).connect(master)
    } else gain.connect(master)
    const start = ctx.currentTime
    operatorShots.set(owner, { source, gain, start })
    source.onended = () => {
      if (operatorShots.get(owner)?.source === source) operatorShots.delete(owner)
    }
    source.start(start)
  },
  trigger(pistol = false, enemy = false, pan = 0, dist = 0) {
    if (!ctx || !master.gain.value) return
    const s = enemy ? 0.46 / (1 + dist / 22) : 1
    const source = ctx.createBufferSource()
    if (!pistol) {
      source.buffer = gaia
      if (enemy) {
        const gain = ctx.createGain(),
          stereo = ctx.createStereoPanner()
        gain.gain.value = s
        stereo.pan.value = pan
        source.connect(gain).connect(stereo).connect(master)
      } else source.connect(master)
      source.start()
      return
    }
    source.buffer = report
    source.playbackRate.value = (enemy ? 0.72 : pistol ? 1.16 : 0.88) * (0.963 + Math.random() * 0.074)
    const gain = ctx.createGain(),
      spatial = ctx.createStereoPanner()
    gain.gain.value = 1.23 * s
    spatial.pan.value = pan
    source.connect(gain).connect(spatial).connect(master)
    source.start()
    sound(true, enemy ? 3200 : pistol ? 9200 : 6400, 480, 0.68 * s, 0.13, 0, pan)
    sound(false, pistol ? 267 : 155, 48, 0.77 * s, 0.15, 0.003, pan)
    sound(true, 1900, 260, 0.29 * s, 0.45, 0.036, pan)
    sound(true, 6400, 1300, 0.18 * s, 0.05, pistol ? 0.08 : 0.058, pan)
  },
  glance(material) {
    sound(true, material ? 7300 : 3600, 670, 0.2, 0.14, 0.028)
    if (material) sound(false, 2080 + Math.random() * 520, 720, 0.1, 0.19, 0.026)
  },
  throw() {
    sound(true, 610, 2600, 0.35, 0.32)
    sound(false, 1460, 220, 0.07, 0.11)
  },
  bounce() {
    sound(true, 6700, 2300, 0.28, 0.13)
    sound(false, 1020, 330, 0.15, 0.16)
  },
  pop() {
    sound(true, 8700, 240, 0.82, 0.62)
    sound(false, 245, 80, 0.46, 0.23)
    sound(false, 2410, 2150, 0.065, 0.74, 0.026)
  },
  pulse(neon, full = false) {
    sound(true, neon ? 7800 : 1000, neon ? 1400 : 6100, 0.38, full ? 0.37 : 0.135)
    sound(false, neon ? 1540 : 840, neon ? 220 : 2300, 0.13, full ? 0.24 : 0.082)
    if (full) sound(false, 94, 310, 0.25, 0.48, 0.035)
  },
  latch() {
    sound(true, 8100, 1200, 0.28, 0.066)
    sound(false, 3480, 2590, 0.105, 0.22)
    sound(false, 1720, 1610, 0.07, 0.19, 0.013)
  },
  mag(stage, rifle = false) {
    if (rifle) {
      sound(false, [590, 335, 1890][stage], [350, 198, 1290][stage], 0.14, 0.19, 0.022)
      sound(true, 1700, 420, 0.48, 0.114, 0.046)
      if (stage === 2) sound(false, 3320, 3260, 0.078, 0.28, 0.092)
    }
    const freq = [1700, 720, 3800][stage]
    sound(true, freq * 2, 270, 0.52, 0.17)
    sound(false, freq * 0.3, 99, 0.18, 0.08)
    sound(true, 6100, 1270, 0.35, 0.12, stage === 2 ? 0.086 : 0.026)
  },
  click() {
    sound(false, 810, 330, 0.18, 0.075)
  },
  gaiaKill,
  hit(head, kill, stage = 0) {
    // Perceived metal ping, armor crunch and the short tail for a kill.
    if (kill && stage) {
      // Preserve the imported transient. Do not stack the generic kill ping over it.
      if (head) sound(true, 7600, 1300, 0.14, 0.048)
      return gaiaKill(stage)
    }
    sound(true, head ? 8900 : 3400, 510, 0.67, 0.117, 0.012)
    sound(false, head ? 2570 : 940, head ? 1710 : 436, 0.39, 0.104, 0.01)
    if (head) sound(false, 3870, 2960, 0.18, 0.174, 0.024)
    if (kill) {
      sound(false, 308, 68, 0.52, 0.33, 0.028)
      sound(false, head ? 1010 : 630, head ? 1670 : 951, 0.29, 0.255, 0.073)
      sound(true, 3800, 240, 0.32, 0.31, 0.071)
    }
  },
  hurt() {
    sound(true, 520, 180, 0.84, 0.38)
    sound(false, 168, 40, 0.32, 0.28)
  },
  step() {
    sound(true, 430, 80, 0.37, 0.132)
  },
  reload() {
    sound(true, 7400, 1150, 0.42, 0.123)
    sound(true, 3700, 740, 0.35, 0.191, 0.101)
  },
  slice(draw = false) {
    sound(true, draw ? 4800 : 1250, draw ? 1140 : 6400, 0.35, draw ? 0.23 : 0.14)
    sound(true, 4700, 350, 0.32, 0.19, draw ? 0.11 : 0.054)
    if (draw) sound(false, 2400, 1780, 0.062, 0.24, 0.132)
  },
  dash() {
    sound(true, 600, 4200, 0.53, 0.42)
  },
  win(won) {
    sound(false, won ? 311 : 240, won ? 845 : 60, 0.32, 0.55)
    sound(true, 4200, 300, 0.28, 0.55)
  },
}
