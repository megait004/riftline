import { guns } from './gun-stats.js'
import { gaitRate, viewPresets, setViewFov } from './viewmodel.js'
const $ = (id) => document.getElementById(id)
const sliders = [
  ['vmFov', 'Góc nhìn vũ khí', 52, 72, 1, '°'],
  ['vmX', 'Ngang · trái / phải', -9, 6, 0.5, ' cm'],
  ['vmY', 'Cao · xuống / lên', -5, 6, 0.5, ' cm'],
  ['vmZ', 'Sâu · xa / gần', -9, 5, 0.5, ' cm'],
  ['vmSway', 'Lắc khi lia chuột', 0, 175, 5, '%'],
  ['vmBob', 'Độ nhún khi chạy', 0, 250, 5, '%'],
  ['vmTempo', 'Tốc độ nhịp bước', 70, 145, 5, '%'],
]
export function fitting(prefs, save, close) {
  let sample,
    moving = false,
    changed = false,
    loadingUntil = 0
  $('opSkin').oninput = () => {
    prefs.opSkin = +$('opSkin').value
    update()
    save()
  }
  $('rifleSkin').oninput = () => {
    prefs.rifleSkin = +$('rifleSkin').value
    update()
    save()
  }
  $('sheriffSkin').oninput = () => {
    prefs.sheriffSkin = +$('sheriffSkin').value
    sample.gun = 1
    update()
    save()
  }
  $('vmStyle').oninput = () => {
    prefs.vmStyle = +$('vmStyle').value
    update()
    save()
  }
  function update() {
    $('opSkin').value = prefs.opSkin || 0
    $('opSkin').hidden = $('opLabel').hidden = sample.gun !== 3
    $('rifleSkin').value = prefs.rifleSkin || 0
    $('rifleSkin').hidden = $('rifleLabel').hidden = sample.gun !== 0
    $('sheriffSkin').value = prefs.sheriffSkin || 0
    $('sheriffSkin').hidden = $('sheriffLabel').hidden = sample.gun !== 1
    $('vmStyle').value = prefs.vmStyle
    for (const [id, , , , , unit] of sliders) {
      $(id).value = prefs[id]
      $(id + 'Out').textContent = +$(id).value + unit
    }
    for (const button of $('vmPresets').children) {
      const variant = viewPresets[button.dataset.vm]
      button.setAttribute(
        'aria-pressed',
        prefs.vmStyle === variant.vmStyle && sliders.every(([id]) => prefs[id] === variant[id]),
      )
    }
    for (const button of $('vmGuns').children)
      button.setAttribute('aria-pressed', +button.dataset.gun === sample.gun)
    $('vmMotion').setAttribute('aria-pressed', moving)
    $('vmMotion').textContent = moving ? 'Dừng chuyển động' : 'Thử chạy và lia súng'
    changed = true
  }
  for (const [id, name, min, max, step] of sliders) {
    const label = document.createElement('label'),
      out = document.createElement('output'),
      input = document.createElement('input')
    label.htmlFor = id
    out.id = id + 'Out'
    label.append(name, out)
    Object.assign(input, { id, type: 'range', min, max, step })
    input.oninput = () => {
      prefs[id] = input.valueAsNumber
      update()
      save()
    }
    $('vmRanges').append(label, input)
  }
  for (const button of $('vmPresets').children)
    button.onclick = () => {
      Object.assign(prefs, viewPresets[button.dataset.vm])
      update()
      save()
    }
  for (const button of $('vmGuns').children)
    button.onclick = () => {
      sample.gun = +button.dataset.gun
      update()
    }
  $('vmMotion').onclick = () => {
    moving = !moving
    update()
  }
  $('vmDone').onclick = close
  return {
    open(game) {
      // Share the renderer and rig, but keep all pose timers and controls
      // local to the preview. Never advance combat or send a weapon swap.
      sample = Object.assign(Object.create(game), {
        aim: 0,
        swap: 0,
        reload: 0,
        unseen: false,
        recoilTime: 10,
        inspectGun: 0,
        inspectKnife: 0,
        drawKnife: 0,
        shotDelay: 0,
        heavy: false,
        slash: 1,
        ribbon: 0,
        land: 0,
        vy: 0,
        lean: 0,
        gun: game.gun,
      })
      loadingUntil = performance.now() + 900
      moving = false
      update()
    },
    draw(now, force = false) {
      if (!sample || !(force || moving || changed || now < loadingUntil)) return
      changed = false
      const t = now / 1000
      sample.walkTime = t * gaitRate(guns[sample.gun].run, prefs)
      sample.stride = moving ? 1 : 0
      sample.idleAge = t
      sample.contactAge = moving ? t % (1.7 / guns[sample.gun].run) : 1
      sample.swingYaw = moving ? Math.sin(t * 3.2) * 300 : 0
      sample.swingPitch = moving ? Math.cos(t * 2.4) * 150 : 0
      sample.swayX = moving ? Math.sin(t * 3.2) * 0.018 : 0
      sample.swayY = moving ? Math.cos(t * 2.4) * 0.009 : 0
      sample.power.core.visible = sample.power.knives.visible = sample.power.spark.visible = false
      sample.power.kit.hideView()
      setViewFov(sample, 1)
      sample.poseWeapon()
      const r = sample.renderer
      sample.visibility.draw(r, sample.scene, sample.camera, sample.rivals, sample.power)
      r.clearDepth()
      r.render(sample.view, sample.hands)
    },
    stop() {
      sample = null
    },
  }
}
