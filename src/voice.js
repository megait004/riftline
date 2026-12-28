// Party-line voice: one audio-only RTCPeerConnection per other player, signalled
// through the same Durable Object as the match. Only players who turn the mic on
// join the call; the lower id offers, mirroring the game link.
export class Voice {
  constructor(room) {
    this.room = room
    this.links = new Map()
    this.stream = null
    this.muted = false
    this.joined = false
    this.blocked = false
    this.pending = new Map()
  }
  // Everyone in the room is on the same line: no sides, no filters.
  get enabled() {
    return this.joined
  }
  get peers() {
    let n = 0
    for (const link of this.links.values()) if (link.pc.connectionState === 'connected') n++
    return n
  }
  async enable() {
    if (this.joined) return true
    this.joined = true
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      })
    } catch {
      this.stream = null
      this.blocked = true
      this.room.notify('Không mở được micro, bạn vẫn nghe được thoại của cả phòng.')
    }
    this.muted = false
    for (const id of this.room.links.keys()) this.add(id)
    if (this.stream) this.room.notify('Đã bật thoại cho cả phòng.')
    this.changed()
    return true
  }
  disable() {
    for (const id of [...this.links.keys()]) this.remove(id)
    this.pending.clear()
    for (const track of this.stream?.getTracks() ?? []) track.stop()
    this.stream = null
    this.muted = false
    this.joined = false
    this.changed()
  }
  setMuted(on) {
    this.muted = on
    for (const track of this.stream?.getAudioTracks() ?? []) track.enabled = !on
    this.changed()
  }
  changed() {
    window.dispatchEvent(new Event('riftvoice'))
  }
  add(id) {
    if (this.links.has(id) || !this.joined || !Number.isSafeInteger(id)) return
    const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }] })
    const audio = new Audio()
    audio.autoplay = true
    const link = { id, pc, audio, offerer: this.room.id < id, pending: [], queue: Promise.resolve() }
    if (this.stream) for (const track of this.stream.getAudioTracks()) pc.addTrack(track, this.stream)
    else pc.addTransceiver('audio', { direction: 'recvonly' })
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
    const pending = this.pending.get(id)
    if (pending) {
      this.pending.delete(id)
      for (const message of pending) this.handle(link, message)
    }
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
    if (!link) {
      const queued = this.pending.get(m.from)
      if (queued) queued.push(m)
      else this.pending.set(m.from, [m])
      return
    }
    if (link.pc.signalingState !== 'closed') this.handle(link, m)
  }
  handle(link, m) {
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
    this.pending.delete(id)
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
