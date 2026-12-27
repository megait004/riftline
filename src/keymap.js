const $ = (id) => document.getElementById(id)
const groups = [
  [
    'Di chuyển',
    {
      KeyW: 'Tiến',
      KeyS: 'Lùi',
      KeyA: 'Sang trái',
      KeyD: 'Sang phải',
      Space: 'Nhảy',
      ShiftLeft: 'Đi chậm',
      ControlLeft: 'Ngồi',
    },
  ],
  [
    'Vũ khí',
    {
      KeyB: 'Chọn súng chính',
      Digit1: 'Súng chính',
      Digit2: 'Súng lục',
      Digit3: 'Dao',
      KeyV: 'Đổi nhanh',
      KeyZ: 'Đổi độ phóng đại OP / Tour De Force',
      KeyR: 'Nạp đạn',
      KeyY: 'Xem vũ khí',
    },
  ],
  [
    'Kỹ năng',
    {
      KeyC: 'Khói / Tường điện / Bẫy',
      KeyG: 'Thu hồi thiết bị Chamber',
      KeyQ: 'Bật cao / Cầu choáng / Headhunter',
      KeyE: 'Lướt / Chạy nhanh / Dịch chuyển',
      KeyX: 'Chiêu cuối',
    },
  ],
  [
    'Giao diện',
    { Tab: 'Bảng hạng Deathmatch', KeyI: 'Sao chép link mời', KeyP: 'Mở menu', F3: 'Chỉ số hiệu năng' },
  ],
]
const actions = Object.assign({}, ...groups.map(([, list]) => list))
const allowed =
  /^(?:Key[A-Z]|Digit[0-9]|Numpad[0-9]|F(?:[1-9]|10)|ShiftLeft|ControlLeft|AltLeft|AltRight|Tab|Space|Arrow(?:Up|Down|Left|Right)|Home|End|PageUp|PageDown|Insert|Delete|Backquote|Backspace|Minus|Equal|BracketLeft|BracketRight|Backslash|Semicolon|Quote|Comma|Period|Slash|Mouse[134])$/
const names = {
  AltLeft: 'Alt trái',
  AltRight: 'Alt phải',
  ShiftLeft: 'Shift',
  ControlLeft: 'Ctrl',
  ArrowUp: '↑',
  ArrowDown: '↓',
  ArrowLeft: '←',
  ArrowRight: '→',
  Mouse1: 'Chuột giữa',
  Mouse3: 'Chuột 4',
  Mouse4: 'Chuột 5',
  Backquote: '~',
  Minus: '-',
  Equal: '=',
  BracketLeft: '[',
  BracketRight: ']',
  Semicolon: ';',
  Comma: ',',
  Period: '.',
  Slash: '/',
}
const normalize = (code) =>
  code === 'ShiftRight' ? 'ShiftLeft' : code === 'ControlRight' ? 'ControlLeft' : code
let codes = {},
  reverse = new Map(),
  pending
export function keyAction(code) {
  return reverse.get(normalize(code))
}
export function keyLabel(action) {
  const code = codes[action] || action
  return names[code] || code.replace(/^(Key|Digit)/, '').replace('Numpad', 'Num ')
}
function refresh() {
  reverse = new Map(Object.entries(codes).map(([a, c]) => [c, a]))
  for (const button of document.querySelectorAll('[data-bind]')) {
    const a = button.dataset.bind
    button.textContent = pending === a ? 'Nhấn phím…' : keyLabel(a)
    button.setAttribute('aria-pressed', pending === a)
  }
  for (const element of document.querySelectorAll('[data-keylabel]'))
    element.textContent = keyLabel(element.dataset.keylabel)
  for (const card of document.querySelectorAll('#arsenal [data-slot]')) {
    const i = Number(card.dataset.slot)
    card.querySelector('kbd').textContent = keyLabel('Digit' + (i === 3 ? 1 : i + 1))
  }
  $('openArsenal').setAttribute('aria-keyshortcuts', keyLabel('KeyB'))
}
export function cancelBinding() {
  if (!pending) return
  pending = null
  $('bindingInfo').textContent = 'Đã hủy đổi phím.'
  refresh()
}
export function initKeys(prefs, save) {
  const defaults = Object.fromEntries(Object.keys(actions).map((a) => [a, a]))
  // Keep custom bindings made before the second scope level was introduced.
  const prior = { ...prefs.bindings }
  delete prior.KeyF
  if (!prior.KeyG && Object.values(prior).includes('KeyG'))
    prior.KeyG = [
      'KeyF',
      'KeyH',
      'KeyJ',
      'KeyN',
      'KeyT',
      'KeyL',
      'KeyK',
      'KeyU',
      'KeyO',
      'Digit0',
      'F8',
      ...Object.keys(actions),
    ].find((k) => !Object.values(prior).includes(k) && !(k in actions && !prior[k]))
  if (!prior.KeyZ && Object.values(prior).includes('KeyZ')) {
    prior.KeyZ = ['KeyG', 'KeyH', 'KeyT', 'Mouse1', 'Mouse3', ...Object.keys(actions)].find(
      (key) => key !== 'KeyZ' && !Object.values(prior).includes(key) && !(key in actions && !prior[key]),
    )
  }
  const saved = Object.keys(actions).map((a) => prior[a] || defaults[a])
  codes =
    saved.every((c) => allowed.test(c)) && new Set(saved).size === saved.length
      ? Object.fromEntries(Object.keys(actions).map((a, i) => [a, saved[i]]))
      : { ...defaults }
  for (const [title, list] of groups) {
    const heading = document.createElement('h3')
    heading.textContent = title
    $('bindingList').append(heading)
    for (const [action, label] of Object.entries(list)) {
      const line = document.createElement('div'),
        key = document.createElement('button')
      key.type = 'button'
      key.dataset.bind = action
      key.setAttribute('aria-label', label)
      key.onclick = () => {
        if (pending === action) return cancelBinding()
        pending = action
        $('bindingInfo').textContent = label + ' · Nhấn phím mới hoặc Esc để hủy.'
        refresh()
      }
      line.append(label, key)
      $('bindingList').append(line)
    }
  }
  function commit(message) {
    pending = null
    prefs.bindings = codes
    save()
    refresh()
    $('bindingInfo').textContent = message
  }
  function capture(e, code) {
    if (!pending) return
    e.stopImmediatePropagation()
    e.preventDefault()
    if (e.repeat) return
    if (code === 'Escape') return cancelBinding()
    if (!allowed.test(code) || (e.altKey && !code.startsWith('Alt')) || e.metaKey) {
      $('bindingInfo').textContent = 'Phím này được dành riêng. Hãy chọn phím khác.'
      return
    }
    const previous = keyAction(code)
    if (previous) codes[previous] = codes[pending]
    codes[pending] = code
    const swapped = previous && previous !== pending
    commit(
      actions[pending] +
        ' · ' +
        keyLabel(pending) +
        (swapped ? '   /   ' + actions[previous] + ' · ' + keyLabel(previous) : ''),
    )
  }
  window.addEventListener('keydown', (e) => capture(e, normalize(e.code)), true)
  window.addEventListener(
    'mousedown',
    (e) => {
      if ([1, 3, 4].includes(e.button)) capture(e, 'Mouse' + e.button)
    },
    true,
  )
  $('resetKeys').onclick = () => {
    codes = { ...defaults }
    $('wheelJump').value = 'both'
    $('wheelJump').onchange()
    commit('Đã khôi phục phím mặc định.')
  }
  refresh()
}
