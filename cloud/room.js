import { DurableObject } from 'cloudflare:workers'

// Rendezvous only. No database, gameplay stream or relay. WebSockets hibernate
// while the host waits. A room accepts one offer and one answer.
export default {
  fetch(req, env) {
    const url = new URL(req.url)
    const match = url.pathname.match(/^\/connect\/([0-9a-f]{32})\/(host|guest)$/)
    if (!match || req.headers.get('Upgrade')?.toLowerCase() !== 'websocket')
      return new Response('Not found', { status: 404 })
    if (req.headers.get('Origin') !== url.origin) return new Response('Forbidden', { status: 403 })
    return env.ROOMS.getByName(match[1]).fetch(req)
  },
}
export class Handshake extends DurableObject {
  fetch(req) {
    const role = req.url.endsWith('/host') ? 'host' : 'guest'
    const [browser, server] = Object.values(new WebSocketPair())
    const existing = this.ctx.getWebSockets(role)
    const host = this.ctx.getWebSockets('host')[0]
    if (existing.length || (role === 'guest' && !host)) {
      server.accept()
      server.close(4004, existing.length ? 'full' : 'expired')
    } else {
      this.ctx.acceptWebSocket(server, [role])
      server.serializeAttachment({ role, created: Date.now(), count: 0, described: false })
      server.send(JSON.stringify({ kind: 'waiting' }))
      if (role === 'guest') host.send(JSON.stringify({ kind: 'offerPlease' }))
    }
    return new Response(null, { status: 101, webSocket: browser })
  }
  webSocketMessage(ws, data) {
    const state = ws.deserializeAttachment()
    const host = state.role === 'host'
    let msg
    if (typeof data === 'string' && data.length <= 16384) {
      try {
        msg = JSON.parse(data)
      } catch {}
    }
    if (!msg || ++state.count > 72 || Date.now() - state.created > 600000) return ws.close(4000, 'invalid')
    if (
      msg.kind === 'description' &&
      !state.described &&
      msg.body?.type === (host ? 'offer' : 'answer') &&
      typeof msg.body.sdp === 'string'
    ) {
      state.described = true
    } else if (msg.kind !== 'ice' || typeof msg.body?.candidate !== 'string' || data.length > 2048)
      return ws.close(4000, 'invalid')
    ws.serializeAttachment(state)
    const other = this.ctx.getWebSockets(host ? 'guest' : 'host')[0]
    if (!other) return ws.close(4004, 'expired')
    other.send(data)
  }
  webSocketClose(ws, code) {
    if (ws.readyState === WebSocket.CLOSING) ws.close(1000)
    if (code !== 1000) {
      for (const other of this.ctx.getWebSockets()) if (other !== ws) other.close(4004, 'left')
    }
  }
}
