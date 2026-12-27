// Party-line voice: one audio-only RTCPeerConnection per other player, signalled
// through the same Durable Object as the match. Only players who turn the mic on
// join the call; the lower id offers, mirroring the game link.
export class Voice {
  constructor(room) {
    this.room = room
    this.links = new Map()
    this.stream = null
    this.muted = false
  }
  get enabled() {
    return !!this.stream
  }
  get peers() {
    let n = 0
    for (const link of this.links.values()) if (link.pc.connectionState === 'connected') n++
    return n
  }
  async enable() {
    if (this.stream) return true
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      })
    } catch {
      this.room.notify('Không mở được micro. Kiểm tra quyền micro của trình duyệt.')
      return false
    }
    this.muted = false
    for (const id of this.room.links.keys()) this.add(id)
    this.room.notify('Đã bật thoại.')
    return true
  }
  disable() {
    for (const id of [...this.links.keys()]) this.remove(id)
    for (const track of this.stream?.getTracks() ?? []) track.stop()
    this.stream = null
    this.muted = false
  }
  setMuted(on) {
    this.muted = on
    for (const track of this.stream?.getAudioTracks() ?? []) track.enabled = !on
  }
  add(id) {
    if (this.links.has(id) || !this.stream || !Number.isSafeInteger(id)) return
    const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }] })
    const audio = new Audio()
    audio.autoplay = true
    const link = { id, pc, audio, offerer: this.room.id < id, pending: [], queue: Promise.resolve() }
    for (const track of this.stream.getAudioTracks()) pc.addTrack(track, this.stream)
    pc.ontrack = (event) => {
      audio.srcObject = event.streams[0]
      audio.play().catch(() => this.room.notify('Bấm vào trang để nghe thoại.'))
    }
    pc.onicecandidate = (event) => {
      if (event.candidate) this.room.post({ kind: 'voice-ice', body: event.candidate, to: id })
    }
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed') this.remove(id)
    }
    this.links.set(id, link)
    if (link.offerer) this.offer(link)
  }
  offer(link) {
    link.queue = link.queue
      .then(async () => {
        const sdp = await link.pc.createOffer()
        await link.pc.setLocalDescription(sdp)
        this.room.post({ kind: 'voice-description', body: sdp, to: link.id })
      })
      .catch(() => this.remove(link.id))
  }
  signal(m) {
    const link = this.links.get(m.from)
    if (!link || link.pc.signalingState === 'closed') return
    link.queue = link.queue
      .then(async () => {
        if (m.kind === 'voice-description') {
          await link.pc.setRemoteDescription(m.body)
          for (const candidate of link.pending) await link.pc.addIceCandidate(candidate)
          link.pending.length = 0
          if (!link.offerer) {
            const sdp = await link.pc.createAnswer()
            await link.pc.setLocalDescription(sdp)
            this.room.post({ kind: 'voice-description', body: sdp, to: link.id })
          }
        } else if (m.kind === 'voice-ice') {
          if (!link.pc.remoteDescription) link.pending.push(m.body)
          else await link.pc.addIceCandidate(m.body)
        }
      })
      .catch(() => this.remove(link.id))
  }
  remove(id) {
    const link = this.links.get(id)
    if (!link) return
    this.links.delete(id)
    link.pc.close()
    link.audio.srcObject = null
  }
  close() {
    this.disable()
  }
}
