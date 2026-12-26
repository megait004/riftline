import { setGaiaFiles } from './sound.js'

const store = 'riftline.gaiaFiles.v1'
const included = new Set('__GAIA_FILES__'.split(',').map(Number))
const instructions =
  'Chọn cùng lúc các file có tên 1kill, 2kill… Game tự xếp theo số mạng và lưu riêng trên trình duyệt này.'
const $ = (id) => document.getElementById(id)
function slot(name) {
  const stem = name.replace(/\.[^.]+$/, '').replace(/\s*\(\d+\)$/, '')
  const match =
    stem.match(/(?:^|[^0-9])([1-7])[ _-]*kills?\b/i) ||
    stem.match(/(?:^|[^a-z0-9])kills?[ _-]*([1-7])(?:\D|$)/i) ||
    stem.match(/^(?:gaia[- _]?)?([1-7])$/i)
  if (!match) throw Error('Không rõ số mạng của “' + name + '”. Đặt tên dạng 2kill.mp3.')
  return Number(match[1])
}

// Store short normalized mono cues so no decoding or file access occurs on a kill.
async function encode(file, decoder) {
  if (file.size > 4 * 1024 * 1024) throw Error('File quá lớn. Chọn hiệu ứng riêng cho từng mạng.')
  const clip = await decoder.decodeAudioData(await file.arrayBuffer())
  if (clip.duration > 8) throw Error('Mỗi âm hạ gục cần dài tối đa 8 giây.')
  const mix = new Float32Array(clip.length)
  for (let c = 0; c < clip.numberOfChannels; c++) {
    const channel = clip.getChannelData(c)
    for (let i = 0; i < mix.length; i++) mix[i] += channel[i] / clip.numberOfChannels
  }
  let peak = 0
  for (const v of mix) peak = Math.max(peak, Math.abs(v))
  if (peak < 0.001) throw Error('File “' + file.name + '” không có tiếng.')
  const start = Math.max(0, mix.findIndex((v) => Math.abs(v) > peak * 0.012) - 120)
  const pcm = Int16Array.from(mix.subarray(start), (v) => Math.round((v * 0.9 * 32767) / peak))
  const bytes = new Uint8Array(pcm.buffer)
  let str = ''
  for (let i = 0; i < bytes.length; i += 8192) str += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(str)
}

export function gaiaFiles(stopPreview) {
  const input = $('gaiaInput'),
    add = $('addGaia'),
    reset = $('resetGaia'),
    info = $('gaiaInfo')
  let current = {}
  function show(message, error = false) {
    info.dataset.error = String(error)
    info.textContent = message
  }
  function apply(files) {
    stopPreview()
    setGaiaFiles(files)
    current = files
    reset.hidden = !Object.keys(files).length
    Array.from($('gaiaCues').children).forEach((button, i) => {
      const n = i + 1
      const source = files[n] ? 'Riêng' : included.has(n) ? 'Bản thu' : 'Biến thể'
      button.dataset.source = source
      button.setAttribute('aria-label', 'Nghe âm Gaia mạng ' + n + ' · ' + source)
    })
    show(instructions)
  }
  try {
    const stored = JSON.parse(localStorage.getItem(store) || '{}')
    if (
      !stored ||
      !Object.entries(stored).every(
        ([i, v]) =>
          /^[1-7]$/.test(i) &&
          typeof v === 'string' &&
          v.length > 0 &&
          v.length <= 512000 &&
          atob(v).length > 0 &&
          atob(v).length % 2 === 0,
      )
    )
      throw Error()
    apply(stored)
  } catch {
    apply({})
  }
  add.onclick = () => input.click()
  reset.onclick = () => {
    try {
      localStorage.removeItem(store)
    } catch {
      show('Không thể xóa âm đã lưu trên trình duyệt.', true)
      return
    }
    apply({})
  }
  input.onchange = async () => {
    const files = Array.from(input.files)
    if (!files.length) return
    input.value = ''
    add.disabled = reset.disabled = true
    try {
      const pending = new Map()
      for (const file of files) {
        const n = slot(file.name)
        if (pending.has(n)) throw Error('Có hai file cho mạng ' + n + '. Chọn một file cho mỗi mạng.')
        pending.set(n, file)
      }
      show('Đang xử lý âm thanh…')
      const next = { ...current }
      const decoder = new OfflineAudioContext(1, 24000, 24000)
      for (const [n, file] of pending) next[n] = await encode(file, decoder)
      // Commit only after every file has decoded successfully.
      apply(next)
      try {
        localStorage.setItem(store, JSON.stringify(next))
        show('Đã lưu âm mạng ' + Array.from(pending.keys()).sort().join(', ') + '. Nhấn số để nghe thử.')
      } catch {
        show('Đang dùng âm mới cho phiên này. Trình duyệt không lưu được file.', true)
      }
    } catch (e) {
      show(e instanceof DOMException ? 'Không đọc được âm thanh. Thử file MP3 hoặc WAV.' : e.message, true)
    } finally {
      add.disabled = reset.disabled = false
    }
  }
}
