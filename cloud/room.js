import { DurableObject } from 'cloudflare:workers'

// The Worker only matches browsers and forwards SDP/ICE. The host browser
// simulates the match and sends updates on direct WebRTC data channels.
export default {
  fetch(req, env) {
    const url = new URL(req.url)
    const route = url.pathname.match(/^\/dm\/(quick|create|join)\/(p?[a-f0-9]{32})$/)
    if (!route || req.headers.get('Upgrade')?.toLowerCase() !== 'websocket')
      return new Response('Not found', { status: 404 })
    if (req.headers.get('Origin') !== url.origin) return new Response('Forbidden', { status: 403 })
    const [, mode, id] = route
    if ((mode === 'quick' && !id.startsWith('p')) || (mode === 'create' && id.startsWith('p')))
      return new Response('Bad room', { status: 400 })
    return env.ROOMS.getByName(id.startsWith('p') ? 'dm-public-v1' : 'dm-' + id).fetch(req)
  },
}
const send = (ws, msg) => {
  if (ws?.readyState === 1) ws.send(JSON.stringify(msg))
}
export class Handshake extends DurableObject {
  fetch(req) {
    let [, , mode, room] = new URL(req.url).pathname.split('/')
    const pair = new WebSocketPair(),
      ws = pair[1]
    const response = () => new Response(null, { status: 101, webSocket: pair[0] })
    const reject = (reason) => {
      ws.accept()
      ws.close(4004, reason)
      return response()
    }
    const members = (id) => this.ctx.getWebSockets('r:' + id).filter((s) => s.readyState === 1)
    if (mode === 'quick') {
      for (const host of this.ctx.getWebSockets('host')) {
        if (host.readyState !== 1) continue
        const state = host.deserializeAttachment()
        if (!state.finished && members(state.room).length < 8) {
          room = state.room
          mode = 'join'
          break
        }
      }
    }
    const seats = members(room)
    const host = seats.find((s) => s.deserializeAttachment().id === 0)
    if (mode === 'join' && (!host || host.deserializeAttachment().finished)) return reject('expired')
    if (seats.length >= 8 || (mode !== 'join' && seats.length)) return reject('full')
    const hostState = host?.deserializeAttachment()
    const id = host ? ++hostState.seq : 0
    if (host) host.serializeAttachment(hostState)
    this.ctx.acceptWebSocket(ws, ['r:' + room, id === 0 ? 'host' : 'guest'])
    ws.serializeAttachment({ id, room, seq: 0, created: Date.now(), count: 0 })
    send(ws, { kind: 'welcome', id, room, peers: seats.map((s) => s.deserializeAttachment().id) })
    for (const seat of seats) send(seat, { kind: 'peer', id })
    return response()
  }
  webSocketMessage(ws, raw) {
    const state = ws.deserializeAttachment()
    if (typeof raw !== 'string' || raw.length > 16384) return ws.close(4000, 'invalid')
    let msg
    try {
      msg = JSON.parse(raw)
    } catch {
      return ws.close(4000, 'invalid')
    }
    if (!msg || typeof msg !== 'object') return ws.close(4000, 'invalid')
    if (state.id === 0 && msg.kind === 'finished') {
      state.finished = !!msg.value
      ws.serializeAttachment(state)
      return
    }
    if (!Number.isSafeInteger(msg.to) || msg.to === state.id) return
    const others = this.ctx.getWebSockets('r:' + state.room)
    const dest = others.find((s) => s.deserializeAttachment().id === msg.to)
    if (!dest) return
    if (!state.id && msg.kind === 'drop') {
      dest.close(4003, 'dropped')
      return
    }
    // Voice links ride the same socket: same two kinds behind a voice- prefix.
    const kind = typeof msg.kind === 'string' && msg.kind.startsWith('voice-') ? msg.kind.slice(6) : msg.kind
    if (!['description', 'ice'].includes(kind)) return
    if (
      kind === 'description' &&
      (msg.body?.type !== (state.id < msg.to ? 'offer' : 'answer') || typeof msg.body.sdp !== 'string')
    )
      return
    if (kind === 'ice' && (raw.length > 2048 || typeof msg.body?.candidate !== 'string')) return
    if (Date.now() - state.created > 60000) {
      state.count = 0
      state.created = Date.now()
    }
    if (++state.count > 1024) return ws.close(4000, 'invalid')
    ws.serializeAttachment(state)
    send(dest, { kind: msg.kind, from: state.id, body: msg.body })
  }
  webSocketClose(ws) {
    const { id, room } = ws.deserializeAttachment()
    if (ws.readyState === WebSocket.CLOSING) ws.close(1000)
    for (const other of this.ctx.getWebSockets('r:' + room)) {
      if (other === ws) continue
      if (!id) other.close(4004, 'left')
      else send(other, { kind: 'left', id })
    }
  }
}
