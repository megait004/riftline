// Signaling is discarded once SCTP is ready. Manual pairing uses complete SDP,
// while room links exchange trickle ICE through a one-use rendezvous.
export class Peer {
  constructor(host, ui) {
    this.host = host
    this.received = this.sent = this.skipped = 0
    this.ui = ui
    this.pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }] })
    this.ctrl = this.pc.createDataChannel('rift-v1', { negotiated: true, id: 0 })
    this.fast = this.pc.createDataChannel('positions', {
      negotiated: true,
      id: 1,
      ordered: false,
      maxRetransmits: 0,
    })
    this.fast.binaryType = 'arraybuffer'
    this.pending = []
    for (const ch of [this.ctrl, this.fast]) {
      ch.onopen = () => this.connected()
      ch.onclose = () => this.fail('Đối thủ đã rời phòng.')
      ch.onerror = () => this.fail('Đường truyền P2P bị ngắt.')
    }
    this.pc.onconnectionstatechange = () => {
      if (this.pc.connectionState === 'failed')
        this.fail('Không kết nối được P2P. Thử mạng Wi-Fi hoặc điểm phát khác.')
    }
    this.ctrl.onmessage = (e) => {
      if (typeof e.data !== 'string' || e.data.length > 2048) return
      let msg
      try {
        msg = JSON.parse(e.data)
      } catch {
        return
      }
      if (!msg || typeof msg.op !== 'string') return
      this.last = performance.now()
      if (msg.op === 'ping') this.send({ op: 'pong', stamp: msg.stamp })
      else if (msg.op === 'pong' && Number.isFinite(msg.stamp)) {
        const delay = Math.max(0, Math.min(9999, this.last - msg.stamp))
        this.rtt = Math.round(this.rtt == null ? delay : this.rtt * 0.72 + delay * 0.28)
        this.ui.ping(this.rtt)
      } else this.command?.(msg)
    }
    this.fast.onmessage = (e) => {
      if (e.data instanceof ArrayBuffer && e.data.byteLength === 36) {
        this.received++
        this.snapshot?.(new Float32Array(e.data))
      }
    }
    this.deadline(590000)
  }
  deadline(ms) {
    clearTimeout(this.timer)
    this.timer = setTimeout(
      () => this.fail('Hết thời gian kết nối. Hãy tạo phòng mới hoặc thử mạng khác.'),
      ms,
    )
  }
  send(msg) {
    if (this.ctrl.readyState !== 'open' || this.closed) return
    if (this.ctrl.bufferedAmount > 65536) return this.fail('Mạng quá chậm để tiếp tục.')
    this.ctrl.send(JSON.stringify(msg))
  }
  position(packet) {
    if (this.fast.readyState === 'open' && this.fast.bufferedAmount < 1024) {
      this.fast.send(packet)
      this.sent++
    } else this.skipped++
  }
  connected() {
    if (this.closed || this.open || this.ctrl.readyState !== 'open' || this.fast.readyState !== 'open') return
    this.open = true
    clearTimeout(this.timer)
    this.ws?.close(1000)
    this.last = performance.now()
    const ping = () => {
      if (performance.now() - this.last > 20000) return this.fail('Đã mất kết nối với đối thủ.')
      this.send({ op: 'ping', stamp: performance.now() })
    }
    this.heartbeat = setInterval(ping, 1000)
    ping()
    this.ui.ready(this)
  }
  async describe(type) {
    const pc = this.pc
    const sdp = type === 'offer' ? await pc.createOffer() : await pc.createAnswer()
    await pc.setLocalDescription(sdp)
    return sdp
  }
  async signal(msg) {
    if (this.open || this.closed) return
    const pc = this.pc
    switch (msg.kind) {
      case 'waiting':
        if (this.host) this.ui.invite(this.id)
        break
      case 'offerPlease':
        if (!this.host) return
        this.ui.status('Bạn chơi đã vào phòng. Đang kết nối trực tiếp…')
        this.deadline(32000)
        this.post('description', await this.describe('offer'))
        break
      case 'description':
        await pc.setRemoteDescription(msg.body)
        for (const ice of this.pending) await pc.addIceCandidate(ice)
        this.pending.length = 0
        if (!this.host) this.post('description', await this.describe('answer'))
        break
      case 'ice':
        if (!pc.remoteDescription) this.pending.push(msg.body)
        else await pc.addIceCandidate(msg.body)
    }
  }
  post(kind, body) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ kind, body }))
  }
  link(id = crypto.randomUUID().replaceAll('-', '')) {
    this.id = id
    if (!this.host) this.deadline(32000)
    const url = new URL('/connect/' + id + '/' + (this.host ? 'host' : 'guest'), location.href)
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:'
    const ws = (this.ws = new WebSocket(url))
    this.pc.onicecandidate = (e) => {
      if (e.candidate) this.post('ice', e.candidate)
    }
    let queue = Promise.resolve()
    ws.onmessage = (e) => {
      queue = queue
        .then(() => this.signal(JSON.parse(e.data)))
        .catch(() => this.fail('Không trao đổi được thông tin phòng. Hãy tạo lại.'))
    }
    ws.onclose = (e) => {
      if (!this.open)
        this.fail(
          e.code === 4004 ? 'Phòng đã đóng hoặc đủ hai người.' : 'Không mở được phòng. Thử ghép bằng mã.',
        )
    }
  }
  async manual(code) {
    if (code) {
      if (code.length > 25000 || !code.startsWith('RL1.')) throw Error('code')
      const sdp = atob(code.slice(4))
      if (!sdp.includes('m=application') || /m=(audio|video) /.test(sdp)) throw Error('sdp')
      await this.pc.setRemoteDescription({ type: this.host ? 'answer' : 'offer', sdp })
      if (this.host) {
        this.deadline(32000)
        return
      }
    }
    const pc = this.pc
    await this.describe(this.host ? 'offer' : 'answer')
    if (pc.iceGatheringState !== 'complete')
      await new Promise((resolve) => {
        const timer = setTimeout(resolve, 5000)
        pc.onicegatheringstatechange = () => {
          if (pc.iceGatheringState === 'complete') {
            clearTimeout(timer)
            resolve()
          }
        }
      })
    if (!this.closed && !this.open) this.ui.code('RL1.' + btoa(pc.localDescription.sdp), this.host)
  }
  fail(reason) {
    if (this.closed) return
    this.close()
    this.ui.error(reason)
  }
  close() {
    this.closed = true
    clearTimeout(this.timer)
    clearInterval(this.heartbeat)
    this.ws?.close(this.open ? 1000 : 4001)
    this.pc.close()
  }
}
