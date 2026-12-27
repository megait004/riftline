import { abilityData, jet, neon, ultCostFor, CHAMBER, HEADHUNTER, TOUR, chamber } from './abilities.js'

const ULT_PIPS = 10
import { keyLabel } from './keymap.js'

const $ = (id) => document.getElementById(id)
const keys = ['KeyC', 'KeyQ', 'KeyE', 'KeyX']
const icons = [
  'ability-0.webp',
  'ability-1.webp',
  'ability-2.webp',
  'ability-3.webp',
  'ability-4.webp',
  'ability-5.webp',
  'ability-6.webp',
  'ability-7.webp',
  'ability-8.webp',
  'ability-9.webp',
  'ability-10.webp',
  'ability-11.webp',
]
const make = (tag, className) => {
  const el = document.createElement(tag)
  if (className) el.className = className
  return el
}
function set(el, value) {
  if (el.textContent !== value) el.textContent = value
}
function picture(index) {
  const image = make('img', 'avatar')
  image.src = document.querySelector('[data-agent="' + index + '"] img').src
  image.alt = index === CHAMBER ? 'Chamber' : index ? 'Neon' : 'Jett'
  return image
}
function weaponImage(id, skin, rifle, op) {
  const image = document.querySelector('[data-slot="' + id + '"] img')
  if (id === 0 && rifle === 1) return image.dataset.gaia
  if (id === 1 && skin === 1) return image.dataset.classic
  if ((id === 0 && rifle === 2) || (id === 1 && skin === 2) || (id === 3 && op === 1))
    return image.dataset.finish
  return image.dataset.original || image.src
}
// Deathmatch shows the local player opposite the other players ordered by kills.
export function scorePortraits(players, me, rival) {
  const own = $('ownPortrait'),
    others = $('rivals')
  own.replaceChildren()
  others.replaceChildren()
  for (const p of players) {
    const frame = (p.hudFrame ??= make('div', 'agentFrame'))
    frame.title = p.name + ' · ' + p.kills + ' / ' + p.deaths
    if (!frame.firstChild) frame.append(picture(p.agent))
    frame.classList.toggle('down', p.hp <= 0)
    frame.classList.toggle('leading', p === rival)
    const team = p === me ? own : others
    team.append(frame)
  }
}

export function killRow(attacker, victim, me, who, whom, title, id, head) {
  const row = make('div', victim === me ? 'fatal' : attacker === me ? '' : 'otherKill')
  const name = make('span'),
    target = make('span'),
    weapon = make('em')
  name.textContent = who
  target.textContent = whom
  name.prepend(picture(attacker.agent))
  target.append(picture(victim.agent))
  const image = make('img')
  image.alt = ''
  const caption = make('span', 'sr')
  caption.textContent = ' ' + title + (head ? ' · Trúng đầu ' : ' ')
  image.src =
    id === HEADHUNTER || id === TOUR
      ? icons[id === HEADHUNTER ? 9 : 11]
      : id === 3 || id === 4
        ? icons[id === 3 ? 3 : 7]
        : weaponImage(
            id === 6 ? 3 : id === 5 ? 2 : id,
            attacker.sheriffSkin,
            attacker.rifleSkin,
            attacker.opSkin,
          )
  weapon.append(image, caption)
  if (head) weapon.append('◎')
  row.append(name, weapon, target)
  return row
}

function points(n) {
  const list = make('div', 'points')
  for (let i = 0; i < n; i++) list.append(make('i'))
  return list
}
function paint(list, n) {
  if (list.filled === n) return
  list.filled = n
  let i = 0
  for (const item of list.children) item.classList.toggle('filled', i++ < n)
}
function createSlot(key, i) {
  const row = make('button', 'skill')
  row.type = 'button'
  row.tabIndex = -1
  row.dataset.key = key
  const icon = make('img'),
    label = make('kbd'),
    name = make('span', 'sr'),
    value = make('b')
  icon.alt = ''
  label.dataset.keylabel = key
  label.textContent = keyLabel(key)
  const strip = make('div', 'chargeStrip')
  const pips = i > 1 ? points(ULT_PIPS) : null
  if (pips) row.append(pips)
  if (i === 2) value.id = 'cooldown'
  row.append(icon, label, name, value, strip)
  return { row, icon, name, value, strip, pips }
}
function slot(r, amount, off, readout, active = false) {
  paint(r.strip, amount)
  if (r.off !== off) {
    r.off = off
    r.row.classList.toggle('spent', off)
  }
  if (r.active !== active) {
    r.active = active
    r.row.toggleAttribute('data-active', active)
  }
  set(r.value, readout)
}

export function skillBar(node) {
  const rows = keys.map(createSlot)
  node.replaceChildren(...rows.map((r) => r.row))
  let agent = -1,
    rifle,
    op,
    gun,
    primary,
    skin
  const gauge = $('skillGauge'),
    energy = gauge.querySelector('b')
  const held = [2, 1, 0].map((id) => {
    const box = make('div', 'weaponSlot')
    const img = make('img'),
      key = make('kbd')
    img.alt = ''
    key.dataset.keylabel = 'Digit' + (id + 1)
    key.textContent = keyLabel(key.dataset.keylabel)
    box.append(img, key)
    return { box, img, id }
  })
  $('weaponSlots').replaceChildren(...held.map((h) => h.box))
  return (g) => {
    const p = g.power,
      stock = p.stock
    if (agent !== g.agent) {
      agent = g.agent
      $('hud').classList.toggle('electric', agent === 1)
      $('hud').classList.toggle('sentinel', agent === CHAMBER)
      const caps =
        agent === CHAMBER
          ? [1, 8, 1, 1]
          : agent
            ? [neon.wall.charges, neon.stun.charges, 1, 1]
            : [jet.smoke.charges, jet.lift.charges, 1, 1]
      rows.forEach((r, i) => {
        const [name, description, short] = abilityData[agent][i]
        r.icon.src = icons[agent * 4 + i]
        r.name.textContent = short
        r.row.title = name + ' · ' + description
        r.row.setAttribute('aria-label', name)
        r.strip.replaceChildren(...Array.from({ length: caps[i] }, () => make('i')))
        r.strip.filled = -1
      })
    }
    const [c, q, e, x] = rows
    if (agent === CHAMBER) {
      const k = p.kit,
        trap = k.devices.has(k.owner + ':c'),
        anchor = !!k.anchor
      const time = (t) => (t > 0 ? Math.ceil(t) + 's' : '')
      slot(c, stock.c, !stock.c && !trap, trap ? '◆' : time(stock.timers.c), trap || k.placing === 'c')
      slot(q, stock.q, !stock.q, stock.q ? String(stock.q) : time(stock.timers.q), k.active === HEADHUNTER)
      const ready = stock.timers.e <= 0 && (!anchor || k.inRange)
      slot(
        e,
        +ready,
        !ready,
        time(stock.timers.e) || (anchor ? (ready ? '◆' : '18 m') : ''),
        (anchor && ready) || k.placing === 'e',
      )
      e.pips.hidden = true
      const xReady = stock.points >= chamber.cost || k.tour > 0
      slot(
        x,
        +xReady,
        !xReady,
        k.tour ? String(k.tour) : stock.points + '/' + chamber.cost,
        k.active === TOUR,
      )
      paint(x.pips, k.tour ? ULT_PIPS : Math.round((stock.points * ULT_PIPS) / chamber.cost))
      gauge.hidden = true
      $('recallTouch').hidden = !anchor && !trap
    } else {
      $('recallTouch').hidden = true
      slot(c, stock.c, !stock.c, stock.c ? String(stock.c) : '')
      slot(q, stock.q, !stock.q, stock.q ? String(stock.q) : '')
      const dashLeft = stock.timers ? stock.timers.e : 0
      const primed = p.prime > 0 || p.window > 0
      const busy = agent ? !!p.sprinting : primed
      const ready = agent ? p.energy >= 10 || !!p.ult : dashLeft <= 0 || primed
      const value = primed
        ? String(Math.ceil(p.prime || p.window))
        : dashLeft > 0
          ? Math.ceil(dashLeft) + 's'
          : ''
      slot(e, +ready, !ready, value, busy)
      if (!e.pips.hidden) e.pips.hidden = true
      const running = !!(p.ult || p.suspended)
      const ultCost = ultCostFor(agent)
      const available = stock.points >= ultCost || running
      slot(
        x,
        +available,
        !available,
        p.ult
          ? agent
            ? Math.ceil(p.ult) + 's'
            : String(Math.floor(p.ammo))
          : p.suspended
            ? '↩'
            : stock.points + '/' + ultCost,
        !!p.ult,
      )
      paint(x.pips, running ? ULT_PIPS : Math.round((stock.points / ultCost) * ULT_PIPS))
      const show = !!agent || primed
      if (gauge.hidden === show) gauge.hidden = !show
      if (show) {
        const amount = agent
          ? p.energy
          : p.prime
            ? (1 - p.prime / jet.dash.prepare) * 100
            : (p.window / jet.dash.window) * 100
        const fill = Math.max(0, Math.min(100, Math.round(amount)))
        if (gauge.fill !== fill) {
          gauge.fill = fill
          gauge.style.setProperty('--fill', fill + '%')
        }
        set(energy, agent ? String(fill) : p.prime ? '' : p.window.toFixed(1) + ' s')
      }
    }
    const current = p.ult || p.kit.busy ? -1 : g.gun
    if (
      gun !== current ||
      primary !== g.primary ||
      skin !== g.options.sheriffSkin ||
      rifle !== g.options.rifleSkin ||
      op !== g.options.opSkin
    ) {
      for (const h of held) {
        const id = h.id || g.primary
        if (
          primary !== g.primary ||
          skin !== g.options.sheriffSkin ||
          rifle !== g.options.rifleSkin ||
          op !== g.options.opSkin
        )
          h.img.src = weaponImage(id, g.options.sheriffSkin, g.options.rifleSkin, g.options.opSkin)
        h.box.classList.toggle('selected', id === current)
      }
      gun = current
      primary = g.primary
      op = g.options.opSkin
      rifle = g.options.rifleSkin
      skin = g.options.sheriffSkin
    }
  }
}
