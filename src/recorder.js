// Session recorder. Column names follow the CounterStrike-25K label tables so a
// Riftline session can be read by the same DuckDB/parquet tooling: per-tick
// actions (delta angles + button bitmask), per-tick states and discrete events.
const KEYS = {
  KeyW: 'forward',
  KeyS: 'back',
  KeyA: 'left',
  KeyD: 'right',
  Space: 'jump',
  ControlLeft: 'duck',
}
const BITS = {
  fire: 0,
  jump: 1,
  duck: 2,
  forward: 3,
  back: 4,
  use: 5,
  left: 9,
  right: 10,
  rightclick: 11,
  reload: 13,
}
const round = (n) => Math.round(n * 1e4) / 1e4

export function createRecorder(api, game) {
  let session = null
  return function record(options = {}) {
    if (session) return session
    const g = game()
    const hz = options.hz || 32,
      step = Math.max(1, Math.round(128 / hz)),
      limit = (options.seconds || 60) * hz
    const data = {
      session: {
        protocol: api.version,
        mode: g?.dm?.practice ? 'practice' : 'deathmatch',
        map: 'CẢNG MÂY',
        agent: g?.agent ?? 0,
        hz,
        startedAt: new Date().toISOString(),
      },
      me: api.me()?.id ?? 0,
      actions: [],
      states: [],
      cameras: [],
      events: [],
    }
    const previous = new Map()
    let pitch = null,
      yaw = null
    const place = (id) => {
      const p = api.players().find((q) => q.id === id)
      return p ? [round(p.pos[0]), round(p.pos[1]), round(p.pos[2])] : [null, null, null]
    }
    const sample = ({ tick, time }) => {
      if (tick % step) return
      const players = api.players()
      for (const p of players) {
        const last = previous.get(p.id)
        const vel = last
          ? [(p.pos[0] - last[0]) * hz, (p.pos[1] - last[1]) * hz, (p.pos[2] - last[2]) * hz]
          : [0, 0, 0]
        previous.set(p.id, p.pos)
        const me = p.id === data.me
        const ammo = me ? g.ammo[g.gun] : null
        data.states.push({
          tick,
          time: round(time),
          player_id: p.id,
          pitch: round(p.pitch),
          yaw: round(p.yaw),
          pos_x: round(p.pos[0]),
          pos_y: round(p.pos[1]),
          pos_z: round(p.pos[2]),
          vel_x: round(vel[0]),
          vel_y: round(vel[1]),
          vel_z: round(vel[2]),
          grounded: me ? !(g.jump > 0 || g.vy > 0) : null,
          duck_amount: round(p.crouch || 0),
          active_weapon_id: p.gun,
          ammo_clip: ammo ? ammo.mag : null,
          ammo_reserve: ammo ? ammo.reserve : null,
          player_alive: p.alive,
          health: p.hp,
          armor_value: p.shield,
          visible_to_pov: p.visible,
          kills: p.kills,
          deaths: p.deaths,
        })
      }
      const keys = new Set([...(g.keys || [])].map((k) => KEYS[k]).filter(Boolean))
      let buttons = 0
      for (const name of Object.keys(BITS)) if (keys.has(name)) buttons |= 1 << BITS[name]
      if (g.fire) buttons |= 1 << BITS.fire
      if (g.zoom) buttons |= 1 << BITS.rightclick
      if (g.reload > 0) buttons |= 1 << BITS.reload
      const me = players.find((p) => p.id === data.me)
      data.actions.push({
        tick,
        player_id: data.me,
        delta_pitch: pitch == null ? 0 : round(me.pitch - pitch),
        delta_yaw: yaw == null ? 0 : round(me.yaw - yaw),
        buttons,
        ...Object.fromEntries(Object.keys(BITS).map((name) => [name, !!(buttons & (1 << BITS[name]))])),
        weapon_select: me.gun,
      })
      pitch = me.pitch
      yaw = me.yaw
      const c = g.camera
      data.cameras.push({
        tick,
        pos_x: round(c.position.x),
        pos_y: round(c.position.y),
        pos_z: round(c.position.z),
        pitch: round(c.rotation.x),
        yaw: round(c.rotation.y),
        fov: round(c.fov),
        aspect: round(c.aspect),
        view: c.matrixWorldInverse.elements.map(round),
        projection: c.projectionMatrix.elements.map(round),
      })
      if (data.states.length >= limit * players.length) stop()
    }
    const event = (row) => {
      if (data.events.length < 20000) data.events.push(row)
    }
    const offs = [
      api.on('tick', sample),
      api.on('hit', (e) =>
        event({
          tick: e.tick,
          event: 'player_hurt',
          player_id: e.victim,
          attacker_id: e.attacker,
          weapon_id: e.gun,
          headshot: e.part === 'head',
          hitgroup: e.part,
          dmg_health: e.dmg,
          health: e.hp,
          player_x: place(e.victim)[0],
          player_y: place(e.victim)[1],
          player_z: place(e.victim)[2],
          attacker_x: place(e.attacker)[0],
          attacker_y: place(e.attacker)[1],
          attacker_z: place(e.attacker)[2],
        }),
      ),
      api.on('kill', (e) =>
        event({
          tick: e.tick,
          event: 'player_death',
          player_id: e.victim,
          attacker_id: e.attacker,
          weapon_id: e.gun,
          headshot: e.part === 'head',
          hitgroup: e.part,
          kills: e.kills,
          deaths: e.deaths,
        }),
      ),
      api.on('respawn', (e) => event({ tick: e.tick, event: 'player_spawn', player_id: e.id })),
    ]
    function stop() {
      if (!session) return data
      for (const off of offs) off()
      session = null
      data.session.ticks = data.actions.length
      data.session.frames = data.states.length
      data.session.stoppedAt = new Date().toISOString()
      return data
    }
    data.me = api.me()?.id ?? 0
    session = {
      data,
      stop,
      save(name = 'riftline-session.json') {
        const blob = new Blob([JSON.stringify(stop())], { type: 'application/json' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = name
        link.click()
        setTimeout(() => URL.revokeObjectURL(link.href), 4000)
      },
    }
    return session
  }
}
