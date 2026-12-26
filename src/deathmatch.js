import { Mesh, RingGeometry } from 'three'
import { V, group, box, mat, pack } from './mesh.js'
import { elevation, visible, field } from './arena.js'
import { fx } from './sound.js'
import { OP } from './operator.js'

const $ = (id) => document.getElementById(id)
export const DM_BOTS = 7
const goal = 40,
  seconds = 540,
  respawn = 1.5
// Each spawn faces a route into the arena. Score alternatives against live
// opponents at respawn time so players don't reappear in the same firefight.
const points = [
  [0, 19],
  [-14, 15],
  [16, 14],
  [-16, -11],
  [15, -15],
  [0, -19],
  [-5, 0],
  [5, 4],
  [-17, -4],
  [17, -4],
  [-10, -18],
  [8, -18],
  [-16, 8],
  [14, 9],
  [1, 6],
  [-2, -9],
  [-16, 18],
  [16, 19],
  [-13, -5],
  [18, 3],
  [-8, 16],
  [5, -8],
].map(([x, z]) => V(x, 1.58 + elevation(z), z))
const dist2 = (p, q) => (p.x - q.x) ** 2 + (p.z - q.z) ** 2

function makePickup(parent) {
  const root = group(parent),
    light = mat(0x4effba, true),
    rim = mat(0x073b38, true)
  for (const [w, h] of [
    [0.55, 0.19],
    [0.19, 0.55],
  ]) {
    box(root, 0, 0, 0, w + 0.055, h + 0.055, 0.1, rim)
    box(root, 0, 0, 0, w, h, 0.12, light)
  }
  pack(root, false, false)
  root.visible = false
  return root
}

export class Deathmatch {
  constructor(game) {
    this.game = game
    this.me = {
      id: -1,
      pos: game.p,
      name: 'BẠN',
      get hp() {
        return game.hp
      },
    }
    const ring = new RingGeometry(0.45, 0.49, 32)
    this.guards = game.bots.map((b) => {
      const circle = new Mesh(ring, mat(0x7befed, true))
      circle.rotation.x = -Math.PI / 2
      circle.position.y = 0.035
      b.m.root.add(circle)
      return circle
    })
    this.kits = Array.from({ length: 12 }, () => makePickup(game.scene))
  }
  hide() {
    for (const kit of this.kits) kit.visible = false
    for (const circle of this.guards) circle.visible = false
    $('dmBoard').hidden = true
    $('dmLife').hidden = true
  }
  start() {
    const g = this.game
    this.hide()
    g.time = seconds
    g.warm = 0
    this.players = [this.me, ...g.bots]
    this.standings = this.players.slice()
    this.clock = 0
    this.kitIndex = 0
    this.wait = 0
    this.finished = false
    this.won = false
    this.message = ''
    this.notice = 0
    this.me.shield = 2
    for (const p of this.players) {
      p.kills = 0
      p.deaths = 0
      if (p !== this.me) {
        p.name = 'BOT 0' + (p.id + 1)
        this.spawnBot(p, points[p.id + 1])
      }
    }
    this.rank()
  }
  location(player) {
    let best = -Infinity,
      pick
    for (const point of points) {
      let nearest = 24 * 24,
        seen = 0
      for (const p of this.players)
        if (p !== player && p.hp > 0) {
          const d = dist2(point, p.pos)
          nearest = Math.min(nearest, d)
          if (d < 900 && visible(point, p.pos)) seen++
        }
      const score =
        Math.sqrt(nearest) -
        seen * 5 -
        (nearest < 49 ? 30 : 0) -
        (dist2(point, player.pos) < 25 ? 10 : 0) +
        Math.random() * 6
      if (score > best) {
        best = score
        pick = point
      }
    }
    return pick
  }
  spawnBot(b, p) {
    const g = this.game
    g.placeBot(b, p.x, p.z)
    b.hp = 150
    b.shield = 1.2
    this.guards[b.id].visible = true
    b.focus = null
    b.think = b.id * 0.03
    b.repath = 0
    b.m.root.rotation.y = Math.atan2(-p.x, -p.z)
    b.m.dazed.visible = false
  }
  // Target acquisition is staggered. Only build a navigation field when the
  // bot needs to follow an opponent around cover.
  target(b, dt) {
    b.think -= dt
    if (b.think <= 0 || !b.focus || b.focus.hp <= 0) {
      b.think = 0.17 + Math.random() * 0.09
      let best = Infinity,
        who = null
      for (const p of this.players) {
        if (p === b || p.hp <= 0) continue
        const d = dist2(p.pos, b.pos)
        const score =
          d + (p.shield > 0 ? 6000 : 0) + (visible(b.pos, p.pos) ? 0 : 2500) - (b.focus === p ? 100 : 0)
        if (score < best) {
          best = score
          who = p
        }
      }
      if (b.focus !== who) {
        b.focus = who
        b.seen = b.burst = b.repath = 0
      }
    }
    return b.focus
  }
  path(b, dest, dt) {
    b.repath -= dt
    if (b.repath <= 0) {
      b.route = field(dest.x, dest.z, b.route)
      b.repath = 0.33 + Math.random() * 0.15
    }
    return b.route
  }
  drop(p) {
    const kit = this.kits[this.kitIndex++ % this.kits.length]
    kit.position.set(p.x, elevation(p.z) + 0.63, p.z)
    kit.visible = true
    kit.life = 6
  }
  pickups(dt) {
    const g = this.game
    for (const kit of this.kits)
      if (kit.visible) {
        kit.life -= dt
        if (kit.life <= 0) {
          kit.visible = false
          continue
        }
        kit.position.y = elevation(kit.position.z) + 0.66 + 0.055 * Math.sin(this.clock * 4)
        kit.rotation.y = Math.atan2(g.p.x - kit.position.x, g.p.z - kit.position.z)
        kit.scale.setScalar(Math.min(1, kit.life * 2))
        for (const p of this.players) {
          if (p.hp <= 0 || dist2(p.pos, kit.position) > 1.45 || !visible(p.pos, kit.position)) continue
          if (p === this.me) {
            if (g.hp + g.armor === 150) continue
            g.hp = 100
            g.armor = 50
            g.damage = 0
            this.notice = 0.95
            fx.click()
          } else {
            if (p.hp >= 150) continue
            p.hp = 150
          }
          kit.visible = false
          break
        }
      }
  }
  kill(killer, victim) {
    if (this.finished) return
    const g = this.game
    killer.kills++
    victim.deaths++
    this.drop(victim.pos)
    if (killer === this.me) {
      // Leave the bolt cycle intact even when a kill replenishes the magazine.
      if (g.gun === OP) g.ammo[OP].mag = Math.min(5, g.ammo[OP].mag + 2)
      else if (g.gun !== 2) g.ammo[g.gun].mag = g.gun === 0 ? 25 : 12
    } else {
      const line = document.createElement('div')
      line.className = victim === this.me ? 'fatal' : 'botDuel'
      line.innerHTML = killer.name + '<em>GAIA</em>' + victim.name
      line.life = 2.4
      $('feed').append(line)
    }
    while ($('feed').childElementCount > 4) $('feed').firstElementChild.remove()
    if (victim === this.me) {
      this.wait = respawn
      this.killer = killer.name
      this.notice = 0
      g.clearControls()
      g.gaiaCount = g.gaiaTime = g.aim = g.damage = g.hit = g.ribbon = g.reload = 0
      g.syncCamera()
    } else {
      victim.death = 0
      victim.m.flare.visible = false
    }
    this.rank()
    if (killer.kills >= goal) this.finish()
  }
  rank() {
    this.standings.sort((a, b) => b.kills - a.kills || a.deaths - b.deaths || a.id - b.id)
    this.place = this.standings.indexOf(this.me) + 1
    const leader = this.standings.find((p) => p !== this.me)
    $('blue').textContent = this.me.kills
    $('red').textContent = leader.kills
    $('dmLeader').textContent = leader.name
    $('dmRank').textContent = '#' + this.place
    this.table($('dmTable'))
  }
  table(node) {
    node.innerHTML =
      '<div><span>Hạng</span><span>Người chơi</span><span>Hạ</span><span>Chết</span></div>' +
      this.standings
        .map(
          (p, i) =>
            '<div class="' +
            (p === this.me ? 'mine' : '') +
            '"><span>' +
            (i + 1) +
            '</span><span>' +
            p.name +
            '</span><span>' +
            p.kills +
            '</span><span>' +
            p.deaths +
            '</span></div>',
        )
        .join('')
  }
  finish() {
    if (this.finished) return
    const g = this.game
    this.finished = true
    this.rank()
    const top = this.standings[0]
    this.won = top === this.me
    this.tied =
      top.kills === this.me.kills &&
      top.deaths === this.me.deaths &&
      this.standings.some((p) => p !== this.me && p.kills === top.kills && p.deaths === top.deaths)
    if (this.tied) this.won = false
    g.end = 2.1
    g.clearControls()
    this.wait = 0
    this.hide()
    const panel = $('roundMsg')
    panel.hidden = false
    panel.children[0].textContent = 'DEATHMATCH  /  ' + (g.time <= 0 ? 'HẾT GIỜ' : '40 MẠNG')
    panel.children[1].textContent = this.tied ? 'ĐỒNG HẠNG' : this.won ? 'CHIẾN THẮNG' : 'HẠNG ' + this.place
    panel.children[1].style.color = this.won ? 'var(--aqua)' : '#ffb094'
    panel.children[2].textContent = this.me.kills + ' hạ gục  ·  ' + this.me.deaths + ' lần chết'
    fx.win(this.won)
  }
  step(dt) {
    const g = this.game
    this.clock += dt
    g.time = Math.max(0, g.time - dt)
    if (g.time <= 0) return this.finish()
    this.notice = Math.max(0, this.notice - dt)
    if (this.wait > 0) {
      this.wait = Math.max(0, this.wait - dt)
      if (!this.wait) {
        const p = this.location(this.me)
        g.resetLife()
        g.p.set(p.x, 1.63 + elevation(p.z), p.z)
        g.yaw = Math.atan2(p.x, p.z)
        g.warm = 0
        this.me.shield = 2
        g.syncCamera()
      }
    } else {
      g.move(dt)
      this.me.shield = g.speed > 0.05 || g.jump ? 0 : Math.max(0, this.me.shield - dt)
    }
    if (this.finished) return
    for (const b of g.bots) {
      b.shield = Math.max(0, b.shield - dt)
      this.guards[b.id].visible = b.shield > 0 && b.hp > 0
      if (b.hp <= 0 && b.death >= respawn) this.spawnBot(b, this.location(b))
      g.ai(b, dt)
      if (this.finished) return
    }
    this.pickups(dt)
  }
  hud() {
    const g = this.game
    const message = this.finished
      ? ''
      : this.wait > 0
        ? this.killer + ' đã hạ bạn  ·  Hồi sinh sau ' + this.wait.toFixed(1) + 's'
        : this.notice
          ? 'Đã hồi đầy máu và giáp'
          : this.me.shield > 0
            ? 'Bảo vệ hồi sinh  ·  ' + this.me.shield.toFixed(1) + 's'
            : ''
    if (this.message !== message) {
      $('dmLife').hidden = !message
      $('dmLife').textContent = this.message = message
    }
    $('hud').classList.toggle('respawning', g.hp <= 0)
  }
}
