import { DEG } from './skirmish.js'
import { OP } from './gun-stats.js'
import { MathUtils } from 'three'
const { lerp, smootherstep } = MathUtils
export const sheriffTempo = 1.25
export const inspectDuration = [3.4, 8.55 / sheriffTempo, 0, 3.65]
export const viewDefaults = {
  vmFov: 58,
  vmX: 0,
  vmY: 0,
  vmZ: 0,
  vmSway: 100,
  vmBob: 100,
  vmTempo: 100,
  vmStyle: 2,
}
export const viewPresets = {
  standard: viewDefaults,
  compact: { vmFov: 67, vmX: -3, vmY: -2, vmZ: -4, vmSway: 55, vmBob: 55, vmTempo: 100, vmStyle: 1 },
  close: { vmFov: 55, vmX: 1, vmY: 2, vmZ: 3, vmSway: 120, vmBob: 125, vmTempo: 110, vmStyle: 0 },
}

export function settleSway(g, dt) {
  const alpha = 1 - Math.exp(-12 * dt)
  g.swingYaw += (g.turnYaw / dt - g.swingYaw) * alpha
  g.swingPitch += (g.turnPitch / dt - g.swingPitch) * alpha
  g.turnYaw = g.turnPitch = 0
  // Two stages keep the camera immediate and smooth only the trailing hands.
  const follow = 1 - Math.exp(-dt * 32)
  const decay = Math.exp(-dt * 11)
  g.swayX += (g.turnX - g.swayX) * follow
  g.swayY += (g.turnY - g.swayY) * follow
  g.turnX *= decay
  g.turnY *= decay
}

export function setViewFov(g, hip) {
  const fov = lerp(58, g.options.vmFov, hip)
  if (g.hands.fov !== fov) {
    g.hands.fov = fov
    g.hands.updateProjectionMatrix()
  }
}

// One full stride is two footfalls. The same phase drives footsteps and the preview.
export function gaitRate(speed, prefs) {
  return (((speed * Math.PI) / (prefs.vmStyle === 2 ? 1.7 : 2.25)) * prefs.vmTempo) / 100
}
export function riseAt(phase, style) {
  return style === 1 ? 0.32 * Math.cos(2 * phase) : Math.cos(phase) + 0.18 * Math.cos(2 * phase - 0.65)
}
function skirmishMotion(g, root, hip, weight) {
  const prefs = g.options
  const sway = (hip * weight * prefs.vmSway) / 100,
    bob = (hip * weight * prefs.vmBob) / 100
  const phase = g.walkTime,
    time = g.idleAge
  const sidestep = Math.min(1, g.stride) ** 1.5
  const t = g.contactAge
  const contact = t < 0.03 ? smootherstep(t, 0, 0.03) : 1 - smootherstep(t, 0.03, 0.18)
  const xSwing = MathUtils.clamp(-g.swingYaw * 0.00006, -0.028, 0.028)
  const ySwing = MathUtils.clamp(-g.swingPitch * 0.00006, -0.028, 0.028)
  // Firing punch rides the hands, not the camera, so aim stays where the player put it.
  const punch = {
    z: (g.viewPunch || 0) * 0.019,
    rx: -(g.viewPunch || 0) * 0.042 - g.crouch * 0.02,
    rz: (g.viewRoll || 0) * 0.05,
  }
  const aspect = Math.min(1, g.camera.aspect)
  // Normalize the reference's 900 px offsets against its 1080 px design height.
  const unit = (2 * Math.tan((g.hands.fov * DEG) / 2) * 0.82 * 900) / 1080
  const pos = root.position,
    rot = root.rotation
  pos.x +=
    aspect *
    (hip * prefs.vmX * 0.01 +
      unit *
        (bob * 0.018 * sidestep * Math.sin(phase) +
          sway * (xSwing + 0.0034 * Math.sin(time * 2 * Math.PI * 0.9))))
  pos.y +=
    hip * prefs.vmY * 0.01 +
    unit *
      (sway * (ySwing + 0.00255 * Math.sin(time * 2 * Math.PI * 1.4)) + bob * 0.012 * sidestep * contact) -
    bob * (g.land * 0.025 + g.vy * 0.002)
  pos.z += hip * prefs.vmZ * 0.01 + punch.z
  rot.x += sway * 0.35 * 0.85 * DEG * Math.sin(time * 2 * Math.PI * 0.62) + punch.rx
  rot.y -= sway * xSwing * 90 * DEG
  rot.z -= 2 * DEG * g.lean * bob + punch.rz
}
export function gunMotion(g, root, hip, weight) {
  if (g.options.vmStyle === 2) return skirmishMotion(g, root, hip, weight)
  const prefs = g.options
  const swing = (hip * weight * prefs.vmSway) / 100
  const bob = (hip * weight * prefs.vmBob) / 100
  const stride = g.stride * bob
  const side = Math.sin(g.walkTime) * stride
  const rise = riseAt(g.walkTime, prefs.vmStyle) * stride
  const sx = g.swayX * swing,
    sy = g.swayY * swing
  const compact = Math.min(1, g.camera.aspect)
  const pos = root.position,
    rot = root.rotation
  pos.x +=
    (hip * prefs.vmX * 0.01 +
      side * (prefs.vmStyle ? 0.003 : 0.011) -
      g.lean * (prefs.vmStyle ? 0.024 : 0.012) * bob -
      sx) *
    compact
  pos.y += hip * prefs.vmY * 0.01 + rise * 0.018 + sy - g.land * 0.029 * bob - g.vy * 0.002 * bob
  pos.z += hip * prefs.vmZ * 0.01 + Math.sin(2 * g.walkTime) * 0.008 * stride + (g.viewPunch || 0) * 0.017
  rot.x += sy * 1.34 + rise * 0.015 - g.land * 0.035 * bob - (g.viewPunch || 0) * 0.038 - g.crouch * 0.02
  rot.y += sx * 1.55 - side * (prefs.vmStyle ? 0.002 : 0.007)
  rot.z += sx * 1.85 - g.lean * 0.065 * bob + side * (prefs.vmStyle ? 0.01 : 0.038) + (g.viewRoll || 0) * 0.045
}

// Raise, show the broad side, roll the sights toward the eye, and settle.
// The off hand is solved from the new grip pose after this transform.
export function inspectGun(g, root) {
  if (!g.inspectGun || g.gun === 1) return
  const sniper = g.gun === OP
  const t = 1 - g.inspectGun / inspectDuration[g.gun]
  const lift = smootherstep(t, 0, 0.22) - smootherstep(t, 0.79, 1)
  const turn = smootherstep(t, 0.36, 0.6) - smootherstep(t, 0.72, 0.97)
  const dip = smootherstep(t, 0, 0.045) - smootherstep(t, 0.045, 0.15)
  const arc = Math.sin(t * Math.PI)
  const compact = Math.min(1, g.camera.aspect / 1.35)
  const p = root.position,
    r = root.rotation
  p.x = lerp(p.x, (sniper ? 0.192 : 0.1) * compact, lift) - turn * 0.062
  p.y = lerp(p.y, -0.06, lift) - dip * 0.022 + 0.016 * arc
  p.z = lerp(p.z, sniper ? -0.88 : -0.665, lift) - turn * 0.052
  r.x += lift * 0.23 + turn * 0.14 - dip * 0.09
  r.y += lift * (sniper ? 1.29 : 1.15) * compact - turn * 0.72
  r.z += -lift * 0.47 + turn * 1.26 + 0.065 * Math.sin(t * 11) * arc
}
