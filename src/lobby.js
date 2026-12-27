import { Peer } from './peer.js'
import { Voice } from './voice.js'
export const invitation = () => location.hash.match(/^#join=(p?[a-f0-9]{32})$/)?.[1]
const $ = (id) => document.getElementById(id)
const messages = {
  expired: 'Phòng đã đóng hoặc trận đã kết thúc.',
  full: 'Phòng đã đủ 8 người.',
  left: 'Chủ phòng đã rời trận.',
  dropped: 'Không giữ được kết nối WebRTC với chủ phòng.',
}
export class Room {
  constructor(mode, notify, onError) {
    this.mode = mode
    this.notify = notify
    this.onError = onError
    this.links = new Map()
    this.voice = new Voice(this)
    this.totals = { received: 0, sent: 0, skipped: 0 }
    this.host = false
    this.status = 'Đang kết nối…'
    this.code =
      mode === 'join' ? invitation() : (mode === 'quick' ? 'p' : '') + crypto.randomUUID().replaceAll('-', '')
  }
  connect(match) {
    this.match = match
    const url = new URL('/dm/' + this.mode + '/' + this.code, location.href)
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:'
    const ws = (this.ws = new WebSocket(url))
    this.timer = setTimeout(() => this.fail('Hết thời gian chờ phòng. Hãy thử lại.'), 35000)
    ws.onmessage = (e) => {
      if (this.closed) return
      try {
        this.signal(JSON.parse(e.data))
      } catch {
        this.fail('Không thiết lập được phòng WebRTC.')
      }
    }
    ws.onclose = (e) => {
      if (!this.closed) this.fail(messages[e.reason] || 'Đã ngắt kết nối phòng. Hãy thử lại.')
    }
  }
  post(msg) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(msg))
  }
  signal(m) {
    if (typeof m.kind === 'string' && m.kind.startsWith('voice-')) return this.voice.signal(m)
    if (m.kind === 'welcome') {
      this.id = m.id
      this.host = m.id === 0
      this.code = m.room
      this.link = location.origin + location.pathname + '#join=' + m.room
      $('invite').value = this.link
      $('copyInvite').disabled = false
      if (this.host) {
        clearTimeout(this.timer)
        this.status = ''
        this.match.initHost()
        this.voice.enable()
      } else {
        this.status = 'Đang kết nối với chủ phòng…'
        for (const other of m.peers) this.create(other)
        this.voice.enable()
      }
      return
    }
    if (m.kind === 'left') return this.remove(m.id)
    if (m.kind === 'peer') this.create(m.id)
    const peer = this.links.get(m.from ?? m.id)
    if (peer)
      peer.queue = peer.queue.then(() => peer.signal(m)).catch(() => peer.fail('Lỗi ghép kết nối P2P.'))
  }
  create(id) {
    if (this.links.has(id) || this.links.size >= 7) return
    const peer = new Peer(this.id < id, {
      post: (kind, body) => this.post({ kind, body, to: id }),
      ready: () => {
        if (!this.host && id === 0) {
          this.status = 'Đang nhận bảng điểm…'
          peer.send({ op: 'hello', ...this.match.identity() })
        }
      },
      error: (reason) => {
        if (this.closed) return
        if (!this.host && id === 0) return this.fail(reason)
        if (!this.host) return this.remove(id)
        this.post({ kind: 'drop', to: id })
        this.remove(id)
      },
    })
    peer.queue = Promise.resolve()
    if (this.host || id === 0) peer.command = (m) => this.match.command(id, m)
    peer.snapshot = (data) => this.match.receive(id, data)
    peer.pc.onicecandidate = (e) => {
      if (e.candidate && !peer.closed) peer.ui.post('ice', e.candidate)
    }
    this.links.set(id, peer)
    this.voice.add(id)
  }
  synced() {
    clearTimeout(this.timer)
    this.status = ''
  }
  remove(id) {
    if (!this.links.has(id)) return
    const p = this.links.get(id)
    for (const k in this.totals) this.totals[k] += p[k]
    p.close()
    this.links.delete(id)
    this.voice.remove(id)
    if (this.host) this.match.depart(id)
  }
  send(msg, except = -1) {
    for (const [id, peer] of this.links)
      if ((this.host || id === 0) && id !== except && peer.ctrl.readyState === 'open') peer.send(msg)
  }
  snapshot(data) {
    for (const p of this.links.values()) if (p.open) p.position(data)
  }
  metrics() {
    const v = { ...this.totals, buffered: 0, rtt: 0 }
    for (const p of this.links.values()) {
      v.received += p.received
      v.sent += p.sent
      v.skipped += p.skipped
      v.rtt = Math.max(v.rtt, p.rtt || 0)
      v.buffered += p.fast.bufferedAmount + p.ctrl.bufferedAmount
    }
    return v
  }
  async copy() {
    if (!this.link) return this.notify('Phòng đang kết nối.')
    try {
      await navigator.clipboard.writeText(this.link)
      this.notify('Đã sao chép link phòng.')
    } catch {
      if (!$('pause').hidden) $('invite').select()
      this.notify('Mở menu để sao chép link phòng.')
    }
  }
  fail(reason) {
    if (this.closed) return
    this.close()
    this.onError(reason)
  }
  close() {
    this.closed = true
    clearTimeout(this.timer)
    this.ws?.close(1000)
    this.voice.close()
    for (const p of this.links.values()) p.close()
    this.links.clear()
  }
}
