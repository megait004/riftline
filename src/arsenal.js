import { gunSheet } from './gun-sheet.js'
import { keyAction } from './keymap.js'
const panel = document.getElementById('arsenal')
const cards = [...panel.querySelectorAll('[data-slot]')]
const counts = cards.map((card) => card.querySelector('.weaponAmmo'))
export function weaponPicker(restoreMouse, pause, savePrimary) {
  const resetSheet = gunSheet(panel)
  let game
  const paints = [...panel.querySelectorAll('[data-paint]')]
  const icons = [0, 3, 1].map((id) => panel.querySelector('[data-slot="' + id + '"] img'))
  const images = icons.map((img, i) => {
    img.dataset.original = img.src
    return i === 1
      ? [img.src, img.dataset.finish]
      : [img.src, img.dataset.gaia || img.dataset.classic, img.dataset.finish]
  })
  function showPaints() {
    paints.forEach((select, i) => {
      const id = game.options[select.dataset.paint] || 0
      select.value = String(id)
      icons[i].src = images[i][id] || images[i][0]
    })
    document.getElementById('rifleName').textContent = game.options.rifleSkin === 1 ? 'GAIA VANDAL' : 'VANDAL'
  }
  for (const select of paints) {
    const source = document.getElementById(select.dataset.paint)
    for (const option of source.options) select.append(option.cloneNode(true))
    select.onchange = () => {
      if (!game) return
      game.options[select.dataset.paint] = Number(select.value)
      savePrimary()
      showPaints()
      resetSheet(game)
    }
  }
  function update() {
    if (!panel.open) return
    if (!game.canEquip()) return close()
    for (const [index, card] of cards.entries()) {
      const i = Number(card.dataset.slot)
      const { mag, reserve } = game.ammo[i]
      const count = i === 2 ? '' : mag + ' / ' + reserve
      if (counts[index].textContent !== count) counts[index].textContent = count
      const selected = String(i === game.primary)
      if (card.getAttribute('aria-pressed') !== selected) card.setAttribute('aria-pressed', selected)
    }
  }
  function close(restore = true) {
    if (!panel.open) return
    panel.close()
    game = null
    if (restore) restoreMouse()
  }
  function choose(slot) {
    if (!panel.open) return
    if (slot === 0 || slot === 3) {
      game.selectPrimary(slot)
      savePrimary()
    } else game.action('Digit' + (slot + 1))
    close()
  }
  for (const card of cards) card.onclick = () => choose(Number(card.dataset.slot))
  document.getElementById('closeArsenal').onclick = () => close()
  panel.onclick = (e) => {
    if (e.target === panel) close()
  }
  panel.oncancel = (e) => {
    e.preventDefault()
    close()
  }
  panel.onmousedown = (e) => {
    if (keyAction('Mouse' + e.button) === 'KeyB') {
      e.preventDefault()
      close()
    }
  }
  panel.onkeydown = (e) => {
    e.stopPropagation()
    if (
      e.target.matches('select') &&
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Space', 'Home', 'End', 'Tab'].includes(
        e.code,
      )
    )
      return
    if (
      (e.altKey && !e.code.startsWith('Alt')) ||
      e.metaKey ||
      (e.code === 'Tab' && !['KeyB', 'Digit1', 'Digit2', 'Digit3'].includes(keyAction(e.code)))
    )
      return
    if (e.repeat) {
      e.preventDefault()
      return
    }
    const key = keyAction(e.code)
    if (
      e.code === 'Enter' ||
      (e.code === 'Space' && !['KeyB', 'Digit1', 'Digit2', 'Digit3', 'KeyP'].includes(key))
    )
      return
    e.preventDefault()
    if (e.code === 'Escape' || key === 'KeyB') return close()
    if (key === 'KeyP') return pause()
    if (['Digit1', 'Digit2', 'Digit3'].includes(key)) {
      game.action(key)
      return close()
    }
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[e.code]
    if (delta && panel.querySelector('#gunDetails').hidden) {
      const active = cards.indexOf(document.activeElement)
      cards[(Math.max(0, active) + delta + 4) % 4].focus()
    }
  }
  return {
    get visible() {
      return panel.open
    },
    open(match) {
      game = match
      showPaints()
      resetSheet(game)
      panel.showModal()
      update()
      cards.find((card) => Number(card.dataset.slot) === match.primary).focus({ preventScroll: true })
    },
    update,
    close,
  }
}
