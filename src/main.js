import { abilityData } from './abilities.js'
import { SHERIFF } from './gun-stats.js'
import { initKeys, keyAction, cancelBinding } from './keymap.js'
import { weaponPicker } from './arsenal.js'
import { gaiaFiles } from './gaia-files.js'
import { fitting } from './fitting.js'
import { MOUSE_UNIT } from './skirmish.js'
import { viewDefaults } from './viewmodel.js'
import { modelCredits } from './imported.js'
import { recorder } from './perf.js'
import { mouseInput, frameMeter } from './mouse.js'
import { Room, invitation } from './lobby.js'
import { STEP, HZ } from './replication.js'
import { Match } from './combat.js'
import { Range } from './range.js'
import { points } from './deathmatch.js'
import { drawMap, spawn, clamp } from './arena.js'
import { fx, volume, fadeGaia } from './sound.js'
import { install, suspend } from './api.js'
import { chat } from './chat.js'

const $ = (id) => document.getElementById(id)
const coarse = matchMedia('(pointer:coarse)').matches
// Intel iGPUs drop the D3D11 device under sustained load: start them one quality
// step lower with shadows off instead of waiting for a TDR to kill the tab.
const integrated = (() => {
  try {
    const probe = document.createElement('canvas').getContext('webgl2')
    if (!probe) return false
    const info = probe.getExtension('WEBGL_debug_renderer_info')
    if (!info) return false
    const name = String(probe.getParameter(info.UNMASKED_RENDERER_WEBGL))
    probe.getExtension('WEBGL_lose_context')?.loseContext()
    if (/swiftshader|llvmpipe/i.test(name)) return false
    // Intel iGPUs plus AMD APUs, which report as plain "Radeon(TM) Graphics".
    return (
      /intel|iris|uhd graphics|xe graphics/i.test(name) ||
      /radeon\(tm\) graphics|radeon vega|radeon 6\d\dm|radeon 7\d\dm|radeon 8\d\dm/i.test(name)
    )
  } catch {
    return false
  }
})()
const defaults = {
  ...viewDefaults,
  primary: 0,
  sheriffSkin: 2,
  rifleSkin: 2,
  opSkin: 1,
  opAds: 1,
  agent: 0,
  sens: 100,
  raw: 1,
  vol: 65,
  gaiaWindow: 5,
  nickname: '',
  wheelJump: 'both',
  quality: coarse ? 0 : integrated ? 3 : 1,
  shadows: integrated ? 0 : 1,
  outline: 1,
  reticle: '#58ffe4',
  reduced: +matchMedia('(prefers-reduced-motion:reduce)').matches,
  muted: false,
}
const empty = { played: 0, won: 0, kills: 0, head: 0, shots: 0, hits: 0 }
function load(id, fallback) {
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem('riftline.' + id)) }
  } catch {
    return { ...fallback }
  }
}
function save(id, data) {
  try {
    localStorage.setItem('riftline.' + id, JSON.stringify(data))
  } catch {}
}
const prefs = load('settings', defaults)
if (!prefs.finishVersion) {
  if (!prefs.sheriffSkin) prefs.sheriffSkin = 2
  if (!prefs.rifleSkin) prefs.rifleSkin = 2
  prefs.finishVersion = 1
}
if (!prefs.motionVersion) {
  if (!prefs.vmStyle) prefs.vmStyle = 2
  prefs.motionVersion = 1
}
let room
const stats = load('stats', empty)
const titles = {
  settings: 'Cài đặt',
  keybinds: 'Phím tắt',
  viewmodel: 'Góc cầm vũ khí',
  help: 'Điều khiển',
  stats: 'Thống kê',
  pause: 'Menu trận đấu',
  mapInfo: 'Cảng Mây',
  result: 'Kết quả',
}
const gl = $('gl')
let game,
  phase = 'home',
  dialog = '',
  last = 0,
  toastTimer,
  chatHinted = false
chat.bind((text) => {
  if (game?.dm?.sendChat) game.dm.sendChat(text)
  else chat.line('BẠN', text, true)
})
chat.onClose = () => {
  if (phase === 'live' && !coarse && !arsenal.visible) mouse.request()
}
const arsenal = weaponPicker(
  () => {
    if (phase === 'live' && !coarse) mouse.request()
  },
  pause,
  () => save('settings', prefs),
)
function openArsenal() {
  if (phase !== 'live' || arsenal.visible || !game.canEquip()) return
  game.clearControls()
  $('dmBoard').hidden = true
  clearTouch()
  mouse.release()
  arsenal.open(game)
}
$('openArsenal').onclick = openArsenal
const mouse = mouseInput(
  gl,
  prefs,
  () => phase === 'live' && !coarse && !arsenal.visible,
  (x, y, t) => {
    if (game.end || chat.visible) return
    game.look(x, y)
    meter.record(t)
    perf.input(t, x, y)
  },
  pause,
  () => toast('Chưa khóa được chuột. Kéo chuột để xoay, bấm để bắn. Nhấn P để tạm dừng.', 4500),
)
const meter = frameMeter($('perf'), mouse)
const perf = recorder(mouse, coarse)
function toast(msg, time = 3400) {
  $('toast').hidden = false
  $('toast').textContent = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => ($('toast').hidden = true), time)
}
$('nickname').value = prefs.nickname
function updateEntry() {
  $('playLabel').textContent = invitation() ? 'VÀO PHÒNG' : 'GHÉP NHANH'
  $('inviteNote').hidden = !invitation()
}
updateEntry()
window.addEventListener('hashchange', updateEntry)
function wheelHint() {
  const hint = $('wheelHint')
  if (hint)
    hint.textContent =
      { both: ' / cuộn chuột', up: ' / cuộn lên', down: ' / cuộn xuống' }[prefs.wheelJump] || ''
}
wheelHint()
$('wheelJump').value = prefs.wheelJump
$('wheelJump').onchange = () => {
  prefs.wheelJump = $('wheelJump').value
  wheelHint()
  save('settings', prefs)
}
const settings = ['sens', 'vol', 'quality', 'reticle', 'outline', 'reduced', 'raw', 'gaiaWindow', 'opAds', 'shadows']
function apply(init = false) {
  save('settings', prefs)
  document.documentElement.style.setProperty('--aim', prefs.reticle)
  volume(prefs.muted ? 0 : prefs.vol, init)
  $('audio').title = prefs.muted || !prefs.vol ? 'Bật âm thanh' : 'Tắt âm thanh'
  $('audio')
    .querySelector('use')
    .setAttribute('href', prefs.muted || !prefs.vol ? '#silent' : '#sound')
  for (const btn of document.querySelectorAll('[data-agent]'))
    btn.setAttribute('aria-pressed', +btn.dataset.agent === prefs.agent)
  for (let id of settings) $(id).value = prefs[id]
  for (let id of ['sens', 'vol']) $(id + 'Value').textContent = +prefs[id].toFixed(1) + '%'
  $('valoSens').value = +((prefs.sens * 0.000022) / MOUSE_UNIT).toFixed(3)
  if (game && (game.optionsQuality !== prefs.quality || game.options.shadows !== prefs.shadows)) game.resize()
}
for (let id of settings)
  $(id).oninput = () => {
    prefs[id] = id === 'reticle' ? $(id).value : +$(id).value
    if (id === 'vol') prefs.muted = false
    apply(true)
  }
$('valoSens').onchange = () => {
  const n = $('valoSens').valueAsNumber
  if (Number.isFinite(n)) prefs.sens = (Math.min(3.6, Math.max(0.02, n)) * MOUSE_UNIT) / 0.000022
  apply()
}
$('vol').onchange = () => fx.click()
let previewTimer
function stopPreview() {
  clearTimeout(previewTimer)
  fadeGaia()
  $('gaiaState').textContent = ''
  $('gaiaCues').querySelector('.playing')?.classList.remove('playing')
}
for (let i = 1; i <= 7; i++) {
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = i
  button.setAttribute('aria-label', 'Nghe âm Gaia mạng thứ ' + i)
  button.onclick = () => {
    stopPreview()
    volume(prefs.muted ? 0 : prefs.vol, true)
    const length = fx.gaiaKill(i)
    if (!length) {
      $('gaiaState').textContent = prefs.muted || !prefs.vol ? 'Đang tắt tiếng' : 'Không có âm thanh'
      return
    }
    button.classList.add('playing')
    $('gaiaState').textContent = i <= 5 ? 'Gaia ×' + i : 'Overkill ×' + (i - 5)
    previewTimer = setTimeout(stopPreview, 1000 * length + 60)
  }
  $('gaiaCues').append(button)
}
gaiaFiles(stopPreview)
$('agents').onclick = (e) => {
  const card = e.target.closest('[data-agent]')
  if (!card) return
  prefs.agent = +card.dataset.agent
  apply(true)
  fx.click()
}
for (const m of modelCredits) {
  const row = document.createElement('div'),
    link = document.createElement('a'),
    license = document.createElement('a')
  link.href = m.source
  link.textContent = m.title + ' · ' + m.author.split(' (')[0]
  const nc = m.license?.includes('BY-NC')
  license.href = nc
    ? 'https://creativecommons.org/licenses/by-nc/4.0/'
    : 'https://creativecommons.org/licenses/by/4.0/'
  license.textContent = nc ? 'CC BY-NC 4.0' : 'CC BY 4.0'
  link.target = license.target = '_blank'
  link.rel = license.rel = 'noopener noreferrer'
  row.append(link, license, ' · Đã tối ưu lưới, vật liệu và tư thế.')
  $('credits')?.append(row)
}
$('audio').onclick = () => {
  if (!prefs.vol) {
    prefs.vol = 65
    prefs.muted = false
  } else prefs.muted = !prefs.muted
  apply(true)
  fx.click()
}
$('full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    toast('Trình duyệt chưa cho phép toàn màn hình. Thử phím F11.')
  }
}
document.onfullscreenchange = () => {
  $('full')
    .querySelector('use')
    .setAttribute('href', document.fullscreenElement ? '#shrink' : '#expand')
  $('full').title = document.fullscreenElement ? 'Thoát toàn màn hình' : 'Toàn màn hình'
}
for (let i = 0; i < 54; i++) {
  const el = document.createElement('i'),
    size = Math.random() * 2.2 + 0.8
  el.style.cssText =
    'width:' +
    size +
    'px;height:' +
    size +
    'px;left:' +
    Math.random() * 96 +
    '%;animation-duration:' +
    (Math.random() * 15 + 11) +
    's;animation-delay:-' +
    Math.random() * 22 +
    's'
  document.querySelector('.dust').append(el)
}
if (coarse) {
  $('help').querySelector('.rows').innerHTML =
    '<div>Di chuyển<span>Cần trái</span></div><div>Xoay và ngắm<span>Vuốt bên phải</span></div><div>Bắn liên tục<span>Giữ BẮN</span></div><div>Nhảy<span>↑</span></div><div>Kỹ năng<span>C / Q / E / X</span></div><div>Chọn / Xem vũ khí<span>Vũ khí / Y</span></div><div>Nạp / Đổi súng<span>R / ⇄</span></div>'
}
for (const [id, skills] of abilityData.entries()) {
  const title = document.createElement('h3')
  title.textContent = [
    'Jett · Gió và phi dao',
    'Neon · Pin và tốc độ',
    'Chamber · Bẫy, dịch chuyển và súng đặc biệt',
  ][id]
  $('skillGuide').append(title)
  for (const [name, desc] of skills) {
    const label = document.createElement('strong'),
      p = document.createElement('p')
    label.textContent = name
    p.append(label, ' · ' + desc)
    $('skillGuide').append(p)
  }
}
$('skillGuide').append(
  'Hạ đối thủ nhận 3 điểm. Chiêu cuối cần 70 điểm với Jett và Chamber, 60 điểm với Neon. Điểm chưa dùng được giữ khi hồi sinh.',
)
function rows(el, data) {
  el.replaceChildren()
  for (let [k, v] of data) {
    const row = document.createElement('div'),
      span = document.createElement('span')
    row.textContent = k
    span.textContent = v
    row.append(span)
    el.append(row)
  }
}
const combatRows = (s) => [
  ['Số lần hạ gục', s.kills],
  ['Hạ bằng phát trúng đầu', s.head],
  ['Độ chính xác', Math.round((100 * s.hits) / (s.shots || 1)) + '%'],
]
const fittingRoom = fitting(prefs, () => save('settings', prefs), close)
initKeys(prefs, () => save('settings', prefs))
$('keysDone').onclick = close
let keysBack
let fittingBack
$('dmScore').onclick = () => {
  $('dmBoard').hidden = !$('dmBoard').hidden
}
function ensureGame() {
  if (!game) {
    game = new Match(prefs, finish)
    perf.connect(game)
  }
}
function show(id = '') {
  if (dialog === 'keybinds') cancelBinding()
  if (id === 'keybinds') keysBack = dialog
  if (dialog === 'viewmodel') {
    fittingRoom.stop()
    $('veil').classList.remove('fitting')
    if (phase === 'home') nav(false)
    else if (phase === 'pause') game.render()
  }
  if (id === 'viewmodel') {
    fittingBack = dialog
    ensureGame()
    if (phase === 'home') {
      game.start()
      nav(true)
      $('hud').hidden = $('hold').hidden = true
    }
    fittingRoom.open(game)
    $('veil').classList.add('fitting')
    fittingRoom.draw(performance.now())
  }
  if (dialog === 'settings') stopPreview()
  if (dialog) $(dialog).hidden = true
  dialog = id
  $('veil').hidden = !dialog
  $('home').inert = $('actions').inert = !!dialog
  if (!id) return
  $(id).hidden = false
  $('close').hidden = id === 'result'
  $('heading').textContent = titles[id]
  if (id === 'stats') {
    const data = [['Trận đã chơi', stats.played], ['Trận đã thắng', stats.won], ...combatRows(stats)]
    rows($('stats'), data)
  }
  if (id === 'mapInfo') drawMap($('plan'), { x: spawn[0], z: spawn[1], yaw: 0 }, points.slice(1))
  if (id === 'result') {
    $('replay').textContent = 'GHÉP TRẬN MỚI'
    const dm = game.dm
    $('heading').textContent = dm.tied
      ? 'Deathmatch · Đồng hạng'
      : dm.won
        ? 'Deathmatch · Chiến thắng'
        : 'Deathmatch · Hạng ' + dm.place
    dm.table($('dmResults'))
    rows($('result').querySelector('.rows'), combatRows(game.stats))
  }
  document.querySelector('.panel').scrollTop = 0
}
function close() {
  if (dialog === 'keybinds') return show(keysBack)
  if (dialog === 'viewmodel') return show(fittingBack)
  if (dialog === 'result') return home()
  if (dialog === 'pause') return resume()
  show(phase === 'pause' ? 'pause' : '')
}
function nav(active) {
  $('home').hidden = $('actions').hidden = active
  gl.hidden = $('hud').hidden = $('hold').hidden = !active
  $('mic').hidden = !active || !room
  syncMic()
}
function unlock() {
  chat.close()
  suspend()
  arsenal.close(false)
  fx.stopInspect()
  fx.stopMechanism()
  perf.pause()
  mouse.release()
}
function home() {
  phase = 'home'
  chat.close()
  clearInterval(pump)
  room?.close()
  room = null
  if (game?.dm) {
    game.dm.hide()
    game.dm = null
  }
  if (invitation()) history.replaceState(null, '', location.pathname + location.search)
  updateEntry()
  unlock()
  nav(false)
  show()
  $('toast').hidden = true
}
function finish() {
  clearInterval(pump)
  phase = 'done'
  room?.close()
  unlock()
  show('result')
  stats.played++
  if (game.dm.won) stats.won++
  for (let k of Object.keys(game.stats)) stats[k] += game.stats[k]
  save('stats', stats)
}
function resume(startedAt) {
  show()
  phase = 'live'
  nav(true)
  game.clearControls()
  volume(prefs.muted ? 0 : prefs.vol, true)
  if (!coarse) mouse.request(fullscreen)
  game.render()
  if (typeof startedAt === 'number') perf.start(game, performance.now() - startedAt)
  perf.resume(game)
  if (!chatHinted) {
    chatHinted = true
    chat.system('Nhấn Enter để chat.')
  }
  meter.reset()
  last = performance.now()
  resetTimer()
  pump = setInterval(() => advance(performance.now()), 1000 / HZ)
}
let fullscreenRetry = false
function fullscreen() {
  if (phase !== 'live' || coarse || document.fullscreenElement || !document.documentElement.requestFullscreen) return
  const request = document.documentElement.requestFullscreen({ navigationUI: 'hide' })
  request?.catch?.(() => {
    if (fullscreenRetry) return
    fullscreenRetry = true
    window.addEventListener(
      'pointerdown',
      () => {
        fullscreenRetry = false
        fullscreen()
      },
      { once: true, capture: true },
    )
  })
}
function start(mode = invitation() ? 'join' : 'quick') {
  if (!__RIFT_TEST__ && location.protocol === 'file:') {
    location.assign('https://riftline-duel-7f42.code0411.workers.dev/' + location.hash)
    return
  }
  try {
    prefs.nickname = $('nickname').value.trim().slice(0, 16)
    apply(true)
    const startedAt = performance.now()
    ensureGame()
    room?.close()
    $('copyInvite').disabled = true
    $('invite').value = ''
    if (mode === 'practice') {
      room = null
      game.start()
      game.dm = new Range(game)
      resume(startedAt)
      return
    }
    room = new Room(mode, toast, (message) => {
      if (game?.dm?.finished) return
      home()
      toast(message, 6000)
    })
    game.start(room)
    resume(startedAt)
  } catch (err) {
    console.error(err)
    home()
    toast(
      'Không khởi động được đồ họa 3D. Hãy bật WebGL 2 và tăng tốc phần cứng trên Chrome hoặc Edge.',
      7500,
    )
  }
}
function pause() {
  if (phase !== 'live') return
  $('dmBoard').hidden = true
  phase = 'pause'
  $('roomInfo').textContent = room?.host
    ? 'Bạn là chủ phòng. Rời trận sẽ đóng phòng.'
    : 'Trận đấu vẫn chạy khi mở menu.'
  game.clearControls()
  clearTouch()
  unlock()
  show('pause')
}
$('start').onclick = () => start()
$('online').onclick = () => start('create')
$('practice').onclick = () => start('practice')
$('copyInvite').onclick = () => room?.copy()
$('invite').onclick = () => $('invite').select()
$('replay').onclick = () => start('quick')
window.addEventListener('pagehide', () => room?.close())
$('resume').onclick = resume
$('hold').onclick = pause
async function toggleVoice() {
  if (!room) return toast('Thoại chỉ có trong phòng online.')
  if (!room.voice.enabled) await room.voice.enable()
  else room.voice.setMuted(!room.voice.muted)
  syncMic()
}
function syncMic() {
  const voice = room?.voice,
    on = !!voice?.enabled && !voice.muted
  $('mic').setAttribute('aria-pressed', String(on))
  $('mic').textContent = !voice?.enabled ? 'MIC' : voice.blocked || voice.muted ? 'MIC ✕' : 'MIC ●'
}
$('mic').onclick = toggleVoice
addEventListener('riftvoice', syncMic)
$('exit').onclick = $('back').onclick = home
$('close').onclick = close
$('veil').onclick = (e) => {
  if (e.target === $('veil')) close()
}
for (let btn of document.querySelectorAll('[data-open]'))
  btn.onclick = () => {
    apply(true)
    fx.click()
    show(btn.dataset.open)
  }
window.addEventListener('blur', pause)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause()
})
window.addEventListener('resize', () => {
  if (game) {
    game.resize()
    if (dialog === 'viewmodel') fittingRoom.draw(performance.now(), true)
    else if (phase === 'pause') game.render()
    if (phase === 'live') perf.resume(game)
  }
})
window.addEventListener('keydown', (e) => {
  if (chat.visible) {
    if (e.code === 'Escape') chat.close()
    return
  }
  if (phase === 'live' && e.code === 'Enter') {
    e.preventDefault()
    game.clearControls()
    mouse.release()
    chat.open()
    return
  }
  if (phase !== 'live') {
    if (e.repeat) return
    if (e.code === 'Enter' && dialog === 'result') {
      e.preventDefault()
      start('quick')
    } else if (e.code === 'Escape' && dialog) close()
    else if (keyAction(e.code) === 'KeyP' && dialog === 'pause') resume()
    else if (e.code === 'Enter' && phase === 'home' && !dialog && !e.target.closest('button')) {
      e.preventDefault()
      start()
    }
    return
  }
  if (e.metaKey || e.code === 'F11' || e.code === 'F12' || (e.altKey && ['Tab', 'F4'].includes(e.code)))
    return
  e.preventDefault()
  if (e.repeat) return
  if (e.code === 'Escape') return pause()
  if (e.code === 'KeyM' && room && !keyAction('KeyM')) return toggleVoice()
  triggerKey(keyAction(e.code))
})
function triggerKey(key) {
  if (!key) return
  if (key === 'Tab' && game.dm?.standings) {
    $('dmBoard').hidden = false
    return
  }
  if (key === 'KeyI' && room) return room.copy()
  if (key === 'KeyB') return openArsenal()
  if (key === 'F3') return meter.toggle()
  if (key === 'KeyP') return pause()
  game.keys.add(key)
  game.action(key)
}
function releaseKey(key) {
  if (key === 'Tab') $('dmBoard').hidden = true
  if (key) game?.keys.delete(key)
}
window.addEventListener('keyup', (e) => {
  if (phase === 'live' && e.code.startsWith('Alt')) e.preventDefault()
  releaseKey(keyAction(e.code))
})
gl.addEventListener('contextmenu', (e) => e.preventDefault())
gl.addEventListener('mousedown', (e) => {
  if (phase !== 'live' || coarse || arsenal.visible || chat.visible) return
  if ([1, 3, 4].includes(e.button)) {
    e.preventDefault()
    return triggerKey(keyAction('Mouse' + e.button))
  }
  if (
    e.button === 2 &&
    !game.end &&
    !game.dm?.blocked &&
    !game.power.action('AltFire') &&
    game.gun !== SHERIFF
  )
    game.zoom = true
  if (e.button === 0) {
    mouse.retry()
    perf.fire(e.timeStamp)
    game.pull()
  }
})
window.addEventListener('mouseup', (e) => {
  if ([1, 3, 4].includes(e.button)) releaseKey(keyAction('Mouse' + e.button))
  if (game) {
    if (e.button === 2) game.zoom = false
    if (e.button === 0) game.fire = false
  }
})
gl.addEventListener(
  'wheel',
  (e) => {
    if (phase !== 'live' || arsenal.visible || !e.deltaY) return
    e.preventDefault()
    const dir = e.deltaY < 0 ? 'up' : 'down'
    if (prefs.wheelJump === 'both' || prefs.wheelJump === dir) game.action('Space')
    else if (prefs.wheelJump === 'swap' && !game.swap) game.action('KeyV')
  },
  { passive: false },
)
// Independent touch pointers allow simultaneous walking, aiming and firing.
const pointers = new Map()
function clearTouch() {
  pointers.clear()
  $('stick').firstElementChild.style.transform = ''
}
document.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'touch' || phase !== 'live' || arsenal.visible) return
  const el = e.target.closest('[data-key],#stick,#gl')
  if (!el) return
  const action = el.dataset.key || el.id
  el.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, { action, x: e.clientX, y: e.clientY })
  if (action === 'shoot') game.pull()
  else if (action === 'ads') {
    if (game.power.kit.active) game.zoom = !game.zoom
    else if (!game.power.action('AltFire') && game.gun !== SHERIFF) game.zoom = !game.zoom
  } else {
    if (action === 'Space' || action === 'KeyC') game.keys.add(action)
    game.action(action)
  }
})
document.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId)
  if (!p || phase !== 'live' || chat.visible) return
  if (p.action === 'stick') {
    const { x, y, width: w } = $('stick').getBoundingClientRect()
    let dx = e.clientX - x - w / 2,
      dy = e.clientY - y - w / 2,
      n = Math.max(32, Math.hypot(dx, dy))
    game.stick = { x: dx / n, y: dy / n }
    $('stick').firstElementChild.style.transform =
      'translate(' + (32 * dx) / n + 'px,' + (32 * dy) / n + 'px)'
  } else if (p.action === 'gl' || p.action === 'shoot')
    game.look((e.clientX - p.x) * 2.3, (e.clientY - p.y) * 2.3)
  p.x = e.clientX
  p.y = e.clientY
})
function touchEnd(e) {
  const p = pointers.get(e.pointerId)
  if (!p) return
  if (p.action === 'stick') {
    game.stick = { x: 0, y: 0 }
    $('stick').firstElementChild.style.transform = ''
  }
  if (p.action === 'shoot') game.fire = false
  if (p.action === 'Space' || p.action === 'KeyC') game.keys.delete(p.action)
  pointers.delete(e.pointerId)
}
document.addEventListener('pointerup', touchEnd)
document.addEventListener('pointercancel', touchEnd)
// A fixed 7.8125 ms quantum for physics and networking. The timer keeps
// simulation moving between renders on displays below 128 Hz. Both entry
// points consume the same elapsed time, so a frame cannot double-step.
let pump, accumulator, tickCount, sampledAt

function resetTimer() {
  clearInterval(pump)
  accumulator = tickCount = 0
  sampledAt = last
  $('tps').textContent = '…'
}
function advance(now) {
  if (!['live', 'pause'].includes(phase) || now <= last) return
  const dt = now - last
  accumulator += Math.min(dt, 250) / 1000
  const before = tickCount
  last = now
  while (accumulator >= STEP && (phase === 'live' || phase === 'pause')) {
    game.update(STEP)
    accumulator -= STEP
    tickCount++
    meter.tick()
  }
  if (before !== tickCount) perf.step(tickCount - before, performance.now() - now, Math.max(0, dt - 250))
  if (game.dm && now - sampledAt >= 1000) {
    $('tps').textContent = Math.round((tickCount * 1000) / (now - sampledAt))
    tickCount = 0
    sampledAt = now
  }
}
gl.addEventListener('webglcontextlost', (event) => {
  event.preventDefault()
  perf.note('context-lost')
  if (phase === 'live') pause()
  toast('Card đồ họa bị ngắt kết nối. Đang khôi phục…', 6000)
})
gl.addEventListener('webglcontextrestored', () => {
  perf.note('context-restored')
  try {
    if (game) {
      game.ready = false
      game.resize()
      game.warmup()
    }
  } catch (err) {
    console.warn('Không dựng lại được cảnh sau khi mất card đồ họa.', err)
  }
  toast('Đã khôi phục card đồ họa. Bấm TIẾP TỤC để chơi tiếp.', 6000)
})
function frame() {
  requestAnimationFrame(frame)
  if (dialog === 'viewmodel') return fittingRoom.draw(performance.now())
  if (phase !== 'live') return
  const t = performance.now()
  perf.poll()
  advance(t)
  if (phase !== 'live') return
  if (arsenal.visible) arsenal.update()
  perf.begin(t)
  if (!game.end) game.syncCamera()
  game.render(perf)
  perf.finish(game)
  meter.frame()
}
apply()
install(() => game)
window.riftline.voice = {
  enable: () => room?.voice.enable() ?? false,
  disable: () => room?.voice.disable(),
  toggle: toggleVoice,
  get enabled() {
    return !!room?.voice.enabled
  },
  get muted() {
    return !!room?.voice.muted
  },
  get blocked() {
    return !!room?.voice.blocked
  },
  get peers() {
    return room?.voice.peers ?? 0
  },
  get remote() {
    let live = 0
    for (const link of room?.voice.links.values() ?? []) {
      const tracks = link.audio.srcObject?.getAudioTracks() ?? []
      if (tracks.some((track) => track.readyState === 'live')) live++
    }
    return live
  },
}
requestAnimationFrame(frame)
// The user's first live turn shouldn't pay for the map, models and first-use shaders.
if (location.protocol !== 'file:' && 'requestIdleCallback' in window) {
  requestIdleCallback(() => {
    if (phase !== 'home' || dialog || game) return
    try {
      ensureGame()
      game.prepare()
      requestIdleCallback(() => {
        if (phase !== 'home' || dialog || game.ready) return
        try {
          game.warmup()
        } catch (err) {
          console.warn('Không đun nóng được shader trước trận.', err)
        }
      })
    } catch (e) {
      console.warn('Không thể chuẩn bị trước WebGL.', e)
    }
  })
}
