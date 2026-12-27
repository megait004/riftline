import { abilityData } from './abilities.js'
import { keyLabel } from './keymap.js'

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
]

// Four ability rows for one agent: icon, bound key, name and live charge text.
export function skillBar(node) {
  let agent = -1
  const rows = keys.map((key) => {
    const row = document.createElement('div')
    row.className = 'skill'
    const icon = document.createElement('img')
    icon.alt = ''
    const label = document.createElement('kbd')
    label.dataset.keylabel = key
    label.textContent = keyLabel(key)
    const name = document.createElement('span')
    const value = document.createElement('b')
    row.append(icon, label, name, value)
    node.append(row)
    return { row, icon, name, value, off: false }
  })
  return (next, state) => {
    if (next !== agent) {
      agent = next
      rows.forEach((r, i) => {
        const [name, description, short] = abilityData[agent][i]
        r.icon.src = icons[agent * 4 + i]
        r.name.textContent = short
        r.row.title = name + ' · ' + description
      })
    }
    rows.forEach((r, i) => {
      const [value, spent] = state[i]
      if (r.value.textContent !== value) r.value.textContent = value
      if (r.off !== !!spent) {
        r.off = !!spent
        r.row.classList.toggle('spent', r.off)
      }
    })
  }
}
