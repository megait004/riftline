// unadjustedMovement controls acceleration. pointerrawupdate controls when
// deltas arrive. Browsers may support either, both, or neither.
export function mouseInput(canvas, prefs, active, onLook, onUnlock, onDrag) {
  let locked = false,
    drag = false,
    pending = false,
    fast = false
  let mode = '',
    generation = 0,
    awaitingEvent = false
  let armed = false
  // A refused lock is usually a stale activation or Chrome's cooldown after Esc.
  // The next real click always carries activation, so keep a one-shot listener
  // instead of dropping the player into drag aiming for the rest of the match.
  function armRetry() {
    if (armed) return
    armed = true
    canvas.addEventListener(
      'pointerdown',
      () => {
        armed = false
        if (active() && !locked) request()
      },
      { once: true, capture: true },
    )
  }
  function fallback() {
    pending = false
    if (!active() || locked) return
    if (canvas.requestPointerLock) return armRetry()
    if (drag) return
    drag = true
    onDrag()
  }
  async function request(after) {
    const ready = () => {
      if (!after) return
      after()
      after = null
    }
    if (locked || pending) return ready()
    if (!active()) return
    if (!canvas.requestPointerLock) return fallback()
    const id = ++generation
    pending = true
    awaitingEvent = false
    fast = false
    for (let raw = !!prefs.raw; ; raw = false) {
      try {
        // Legacy implementations can ignore the options dictionary.
        let recognized = false
        const promise = raw
          ? canvas.requestPointerLock({
              get unadjustedMovement() {
                recognized = true
                return true
              },
            })
          : canvas.requestPointerLock()
        ready()
        mode = 'LOCK'
        if (!promise?.then) {
          awaitingEvent = true
          return
        }
        await promise
        if (generation === id && recognized) mode = 'RAW'
        if (document.pointerLockElement !== canvas && id === generation) fallback()
        return
      } catch (error) {
        if (id !== generation || !active()) return
        if (!raw || !['NotSupportedError', 'TypeError'].includes(error.name)) return fallback()
      }
    }
  }
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) {
      if (!active()) return release()
      if (prefs.raw === 1 && 'onpointerrawupdate' in window)
        window.addEventListener('pointerrawupdate', rawMove, { passive: true })
      locked = true
      drag = pending = false
      document.getElementById('toast').hidden = true
    } else if (locked) {
      locked = false
      onUnlock()
    }
  })
  // Promise implementations also emit this event on rejection, sometimes
  // after the retry has succeeded. Only legacy calls need this handler.
  document.addEventListener('pointerlockerror', () => {
    awaitingEvent = false
    fallback()
  })
  function release() {
    window.removeEventListener('pointerrawupdate', rawMove)
    ++generation
    locked = drag = pending = fast = awaitingEvent = false
    mode = ''
    if (document.pointerLockElement === canvas) document.exitPointerLock()
  }
  function move(e) {
    if (e.movementX || e.movementY) onLook(e.movementX, e.movementY, e.timeStamp)
  }
  function rawMove(e) {
    if (!locked || !prefs.raw || e.pointerType !== 'mouse' || !active()) return
    fast = true
    // Sum a batch once. The subsequent mousemove represents the same data.
    const batch = e.getCoalescedEvents?.()
    if (!batch || batch.length < 2) return move(e)
    let dx = 0,
      dy = 0
    for (let i = 0; i < batch.length; i++) {
      dx += batch[i].movementX
      dy += batch[i].movementY
    }
    if (dx || dy) onLook(dx, dy, batch[batch.length - 1].timeStamp)
  }
  window.addEventListener(
    'mousemove',
    (e) => {
      if (active() && ((locked && !fast) || (drag && e.buttons))) move(e)
    },
    { passive: true },
  )
  return {
    request,
    release,
    retry() {
      if (!locked) request()
    },
    status() {
      return locked
        ? mode + (fast ? ' · pointerrawupdate' : ' · mousemove')
        : drag
          ? 'KÉO CHUỘT'
          : 'CHƯA KHÓA · BẤM ĐỂ KHÓA'
    },
  }
}

// Latest mouse event to render submission, one sample per moving frame.
// GPU completion, scanout, OS and device latency are outside this measurement.
export function frameMeter(label, mouse) {
  const samples = new Float32Array(180)
  let latest = -1,
    count = 0,
    frames = 0,
    start = 0,
    ticks = 0
  function reset() {
    latest = -1
    ticks = frames = count = 0
    start = performance.now()
    label.textContent = 'Đang đo…'
  }
  return {
    toggle() {
      label.hidden = !label.hidden
      reset()
    },
    reset,
    record(t) {
      if (!label.hidden) latest = t
    },
    tick() {
      if (!label.hidden) ticks++
    },
    frame() {
      if (label.hidden) return
      const now = performance.now()
      frames++
      if (latest >= 0 && now >= latest && now - latest < 1000)
        samples[count++ % samples.length] = now - latest
      latest = -1
      const span = now - start
      if (span < 500) return
      const data = samples.slice(0, Math.min(count, samples.length)).sort()
      const hz = (n) => Math.round((n * 1000) / span)
      const ms = (p) => data[Math.floor(p * data.length)].toFixed(1)
      label.textContent =
        hz(frames) +
        ' FPS   ' +
        hz(ticks) +
        ' TICK   ' +
        mouse.status() +
        '\nChuột → gửi khung hình   ' +
        (data.length ? 'p50 ' + ms(0.5) + '   p95 ' + ms(0.95) + ' ms' : '—')
      ticks = frames = 0
      start = now
    },
  }
}
