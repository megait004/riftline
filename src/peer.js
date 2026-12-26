// One negotiated WebRTC link for each guest. The host fans out snapshots.
export class Peer {
  constructor(host, ui) {
    this.offerer = host
    this.received = this.sent = this.skipped = 0
    this.ui = ui
    this.pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }] })
    this.ctrl = this.pc.createDataChannel('rift-dm-1', { negotiated: true, id: 0 })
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
      if (typeof e.data !== 'string' || e.data.length > 8192) return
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
        this.ui.ping?.(this.rtt)
      } else this.command?.(msg)
    }
    this.fast.onmessage = (e) => {
      if (
        e.data instanceof ArrayBuffer &&
        e.data.byteLength >= 36 &&
        e.data.byteLength <= 304 &&
        e.data.byteLength % 4 === 0
      ) {
        this.received++
        this.snapshot?.(new Float32Array(e.data))
      }
    }
    this.deadline(28000)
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
    if (this.closed || this.open) return
    if (msg.kind === 'peer' && this.offerer) this.ui.post('description', await this.describe('offer'))
    if (msg.kind === 'description') {
      if (msg.body.type !== (this.offerer ? 'answer' : 'offer') || /m=(audio|video) /.test(msg.body.sdp))
        throw Error('Invalid description')
      await this.pc.setRemoteDescription(msg.body)
      for (const candidate of this.pending) await this.pc.addIceCandidate(candidate)
      this.pending.length = 0
      if (!this.offerer) this.ui.post('description', await this.describe('answer'))
    }
    if (msg.kind === 'ice') {
      if (!this.pc.remoteDescription) this.pending.push(msg.body)
      else await this.pc.addIceCandidate(msg.body)
    }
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
    this.pc.close()
  }
}
