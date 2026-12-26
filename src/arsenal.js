const panel = document.getElementById('arsenal')
const cards = [...panel.querySelectorAll('[data-slot]')]
const counts = cards.map((card) => card.querySelector('.weaponAmmo'))
export function weaponPicker(restoreMouse, pause) {
  let game
  function update() {
    if (!panel.open) return
    if (!game.canEquip()) return close()
    for (const [i, card] of cards.entries()) {
      const { mag, reserve } = game.ammo[i]
      const count = i === 2 ? '' : mag + ' / ' + reserve
      if (counts[i].textContent !== count) counts[i].textContent = count
      const selected = String(i === game.gun && !game.power.ult)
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
    game.action('Digit' + (slot + 1))
    close()
  }
  for (const [i, card] of cards.entries()) card.onclick = () => choose(i)
  document.getElementById('closeArsenal').onclick = () => close()
  panel.onclick = (e) => {
    if (e.target === panel) close()
  }
  panel.oncancel = (e) => {
    e.preventDefault()
    close()
  }
  panel.onkeydown = (e) => {
    e.stopPropagation()
    if (e.altKey || e.metaKey || e.ctrlKey || e.code === 'Tab') return
    if (e.repeat) {
      e.preventDefault()
      return
    }
    if (e.code === 'Enter' || e.code === 'Space') return
    e.preventDefault()
    if (e.code === 'Escape' || e.code === 'KeyB') return close()
    if (e.code === 'KeyP') return pause()
    const key = e.code.match(/^(?:Digit|Numpad)([1-4])$/)
    if (key) return choose(Number(key[1]) - 1)
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[e.code]
    if (delta) {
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
      panel.showModal()
      update()
      cards[match.gun].focus({ preventScroll: true })
    },
    update,
    close,
  }
}
