const $ = (id) => document.getElementById(id)
const panel = $('chat')
const log = $('chatLog')
const form = $('chatForm')
const input = $('chatInput')
let open = false
let send = () => {}
export const chatText = (text) =>
  String(text ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 140)
function scroll() {
  log.scrollTop = log.scrollHeight
}
function row(name, text, self) {
  const line = document.createElement('div')
  line.className = 'chatLine' + (self ? ' self' : '')
  const who = document.createElement('b')
  who.textContent = name + ': '
  line.append(who, document.createTextNode(text))
  log.append(line)
  while (log.children.length > 80) log.firstElementChild.remove()
  panel.classList.add('has')
  scroll()
}
export const chat = {
  bind(fn) {
    send = fn
  },
  line(name, text, self = false) {
    const body = chatText(text)
    if (body) row(chatText(name).slice(0, 16) || 'Player', body, self)
  },
  system(text) {
    const body = chatText(text)
    if (body) row('HỆ THỐNG', body, false)
  },
  open() {
    if (open) return
    open = true
    panel.classList.add('on')
    input.value = ''
    setTimeout(() => {
      if (!open) return
      input.focus({ preventScroll: true })
      input.select()
    }, 0)
  },
  close() {
    if (!open) return
    open = false
    panel.classList.remove('on')
    input.blur()
    chat.onClose()
  },
  onClose() {},
  get visible() {
    return open
  },
}
form.addEventListener('submit', (event) => {
  event.preventDefault()
  const text = chatText(input.value)
  if (text) send(text)
  input.value = ''
  chat.close()
})
input.addEventListener('keydown', (event) => {
  if (event.code !== 'Escape') return
  event.preventDefault()
  event.stopPropagation()
  chat.close()
})
