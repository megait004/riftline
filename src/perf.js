import { DEG, MOUSE_UNIT } from './skirmish.js'
import { guns } from './gun-stats.js'
import { audioNodes, audioStats } from './sound.js'
// A bounded, local flight recorder. No event objects, raw deltas, peer
// identifiers, URLs, room codes or SDP ever enter the report.
const capacity = 2048,
  windowMs = 15000
const round = (n) => Math.round(n * 100) / 100
const now = () => performance.now()
function stats(rows, key) {
  const values = rows
    .map((r) => r[key])
    .filter(Number.isFinite)
    .sort((a, b) => a - b)
  if (!values.length) return null
  const q = (p) => round(values[Math.ceil(p * values.length) - 1])
  return { n: values.length, p50: q(0.5), p95: q(0.95), p99: q(0.99), max: q(1) }
}

// Query one WebGL frame periodically. Never wait on an unfinished GPU timer.
// WebGL implementations can disable the extension or invalidate a query.
function gpuClock(gl, onSample) {
  const ext = gl.getExtension('EXT_disjoint_timer_query_webgl2')
  if (!ext) return null
  let query = null,
    sample = null,
    issued = 0,
    disjoint = 0
  return {
    start(row, id) {
      if (gl.isContextLost()) return
      if (query && id - issued >= 4 && id % 4 === 0) {
        const available = gl.getQueryParameter(query, gl.QUERY_RESULT_AVAILABLE)
        if (gl.getParameter(ext.GPU_DISJOINT_EXT)) {
          gl.deleteQuery(query)
          query = null
          disjoint++
        } else if (available) {
          const ns = gl.getQueryParameter(query, gl.QUERY_RESULT)
          if (ns > 0 && sample.id === issued) {
            sample.gpu = ns / 1e6
            onSample(sample)
          }
          gl.deleteQuery(query)
          query = null
        }
      }
      if (query || id % 20 !== 2) return false
      query = gl.createQuery()
      if (!query) return false
      gl.beginQuery(ext.TIME_ELAPSED_EXT, query)
      issued = id
      sample = row
      return true
    },
    end() {
      gl.endQuery(ext.TIME_ELAPSED_EXT)
    },
    invalid() {
      return disjoint
    },
  }
}
// Probe completion of an occasional frame at the next rAF, without waiting.
// This is an upper bound on in-flight GPU work, not a display timestamp.
function gpuBacklog(gl) {
  let sync = null,
    owner
  function discard() {
    if (sync) gl.deleteSync(sync)
    sync = null
  }
  return {
    poll() {
      if (!sync) return
      const status = gl.clientWaitSync(sync, 0, 0)
      if (status !== gl.WAIT_FAILED) owner.busyNext = status === gl.TIMEOUT_EXPIRED
      discard()
    },
    mark(r) {
      if (r.id % 20 === 2 && !gl.isContextLost()) {
        owner = r
        sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
      }
    },
    discard,
  }
}
export function recorder(mouse, coarse) {
  let backlog
  const rows = Array.from({ length: capacity }, () => ({})),
    tasks = []
  let active = false,
    currentGame,
    seq = 0,
    total = 0,
    last = 0,
    row = null,
    gpu,
    timing = false,
    launch = null
  let distance = 0
  let ticks = 0,
    sim = 0,
    events = 0,
    latest = -1,
    dispatch = -1,
    click = -1,
    clamped = 0
  const errors = []
  let heapPeak = 0
  let texturePeak = 0,
    geometryPeak = 0,
    rendererName = '',
    software = null,
    device = null,
    startTime = 0,
    source = '',
    raw = false,
    online = false
  // The renderer can be killed without running another line of script, so the
  // last second of state is written where the next page can still read it.
  const SAMPLE = 'riftline.lastState'
  let lastWrite = 0,
    previous = null
  try {
    const saved = JSON.parse(localStorage.getItem(SAMPLE) || 'null')
    if (saved && Date.now() - Date.parse(saved.at) < 600000) previous = saved
  } catch {}
  function persist() {
    const t = performance.now()
    if (t - lastWrite < 2000) return
    lastWrite = t
    try {
      localStorage.setItem(
        SAMPLE,
        JSON.stringify({
          at: new Date().toISOString(),
          gpu: rendererName,
          quality: currentGame?.optionsQuality ?? null,
          heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
          heapPeakMB: Math.round(heapPeak / 1048576),
          resources: gpuResources(),
          errors: errors.slice(-4),
        }),
      )
    } catch {}
  }
  const canObserve =
    typeof PerformanceObserver !== 'undefined' && PerformanceObserver.supportedEntryTypes.includes('longtask')
  function note(kind, message = '') {
    errors.push({ t: Math.round(performance.now()), kind, message: String(message).slice(0, 140) })
    if (errors.length > 6) errors.shift()
  }
  window.addEventListener('error', (e) => note('error', e.message))
  window.addEventListener('unhandledrejection', (e) => note('rejection', e.reason?.message || e.reason))
  if (canObserve) {
    const observer = new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.startTime < startTime || (!active && e.startTime > last)) continue
        tasks.push({ start: e.startTime, duration: e.duration })
        if (tasks.length > 64) tasks.shift()
      }
    })
    observer.observe({ type: 'longtask' })
  }
  function restart() {
    distance = ticks = sim = events = last = clamped = 0
    latest = dispatch = click = -1
    startTime = now()
  }
  function reset() {
    total = tasks.length = 0
    restart()
  }
  function report(mode) {
    if (mode === 'reset') {
      reset()
      return { status: 'Đã xóa mẫu. Chơi khoảng 15 giây, nhấn P rồi chạy copy(devMode()).', previous }
    }
    const end = total ? rows[(seq - 1) % capacity].time : 0
    const data = []
    for (let i = seq - total; i < seq; i++) {
      const r = rows[i % capacity]
      if (r.time >= end - windowMs && r.dt > 0) data.push(r)
    }
    if (!data.length)
      return { status: 'Chưa có mẫu. Vào trận, chơi khoảng 15 giây, nhấn P rồi chạy copy(devMode()).', previous }
    const ms = data.reduce((n, r) => n + r.dt, 0),
      first = data[0].time - data[0].dt
    const metric = (key) => stats(data, key)
    const frame = metric('dt'),
      cpu = metric('cpu'),
      video = metric('gpu'),
      move = metric('input')
    const simStats = metric('sim'),
      rtt = metric('ping')
    const slow = data
      .slice()
      .sort((a, b) => b.dt - a.dt)
      .slice(0, 5)
    const moving = data.filter((r) => r.events > 0)
    const still = data.filter((r) => !r.events)
    const fast = data.filter((r) => r.distance >= 20)
    const checks = data.filter((r) => r.busyNext != null)
    const busy = checks.filter((r) => r.busyNext).length
    // A fence still open one frame later is normal while the browser keeps two
    // frames in flight, so only call it a backlog when the GPU also owns the frame.
    const gpuShare = video && frame.p50 ? video.p50 / frame.p50 : 0
    const findings = []
    if (checks.length >= 5 && busy > checks.length * 0.6 && gpuShare > 0.5)
      findings.push('Nhiều khung vẫn đang xử lý trên GPU khi bắt đầu khung kế tiếp.')
    const audio = audioStats()
    if (audio?.sampleRateHz <= 16000)
      findings.push('Tần số lấy mẫu âm thanh thấp. Game đã giới hạn các tần số hiệu ứng cho đầu ra hiện tại.')
    const peerDelta = (key) => data.at(-1)[key] - data[0][key]
    if (software)
      findings.push('Có dấu hiệu WebGL đang chạy phần mềm. Kiểm tra tăng tốc phần cứng của trình duyệt.')
    if (online && peerDelta('skipped') > 0)
      findings.push('Kênh gửi vị trí bỏ qua một số gói khi chưa sẵn sàng hoặc khi hàng đợi đầy.')
    if (data.length < 60) findings.push('Ít mẫu. Nên chơi thêm khoảng 15 giây.')
    if (!coarse && !move) findings.push('Không có chuyển động chuột trong cửa sổ đo.')
    if (raw && source.startsWith('LOCK')) findings.push('Trình duyệt chưa xác nhận bỏ gia tốc chuột.')
    if (source.includes('KÉO')) findings.push('Trình duyệt không khóa chuột.')
    if (video && video.n >= 3 && video.p50 >= frame.p50 * 0.75 && video.p50 > cpu.p50)
      findings.push('GPU có thể giới hạn FPS. So sánh cùng góc nhìn ở chế độ Thi đấu.')
    if (cpu.p95 >= frame.p50 * 0.8)
      findings.push(
        simStats.p95 > cpu.p95 * 0.5
          ? 'Mô phỏng chiếm nhiều thời gian CPU.'
          : 'Thời gian CPU cho một khung cao. Kiểm tra các bước dựng hình và HUD.',
      )
    if (frame.p99 > frame.p50 * 1.8)
      findings.push('Nhịp khung hình không đều. Xem các khung chậm và tác vụ dài.')
    if (rtt?.p95 > 80) findings.push('Độ trễ đường truyền P2P cao.')
    if (!findings.length) findings.push('Chưa có đủ dấu hiệu để quy nguyên nhân cho một thành phần.')
    const tickTotal = data.reduce((s, r) => s + r.ticks, 0)
    const tasksInRange = tasks.filter((t) => t.start >= first && t.start <= end)
    return {
      game: 'RIFTLINE',
      version: 3,
      gunplay: currentGame
        ? {
            weapon:
              currentGame.gun === 0 && currentGame.options.rifleSkin === 1
                ? 'GAIA'
                : guns[currentGame.gun]?.name,
            valofySensitivity: +((currentGame.options.sens * 0.000022) / MOUSE_UNIT).toFixed(4),
            verticalFov: round(currentGame.camera.fov),
            horizontalFov: round(
              (2 * Math.atan(currentGame.camera.aspect * Math.tan(0.5 * DEG * currentGame.camera.fov))) / DEG,
            ),
            aim: round(currentGame.aim),
            burstShots: currentGame.shotCount,
            lastSpreadDeg: currentGame.lastCone,
            pitchKickDeg: round(currentGame.kick / DEG),
            yawKickDeg: round(currentGame.kickSide / DEG),
            moveError: round(currentGame.moveError),
          }
        : null,
      audio,
      mode: currentGame?.dm ? (currentGame.dm.practice ? 'practice' : 'deathmatch-online') : 'menu',
      device: { ...device, viewport: device.viewport.slice() },
      renderScale: metric('scale'),
      launchMs: launch,
      frames: data.length,
      seconds: round(ms / 1000),
      fps: round((data.length * 1000) / ms),
      ticksPerSecond: round((tickTotal * 1000) / ms),
      targetTick: 128,
      // The panel's refresh, so a 60 Hz lock doesn't read as a missed 16 ms budget.
      vsyncMs: round(frame.p50),
      // Against the measured refresh, not a hard-coded 60 Hz: on a 60 Hz panel
      // every healthy frame is 17 ms, so a 16.7 ms threshold flags everything.
      droppedFrames: data.filter((r) => r.dt > frame.p50 * 1.5).length,
      stutterFrames: data.filter((r) => r.dt > frame.p50 * 2.5).length,
      over16ms: data.filter((r) => r.dt > 1000 / 60).length,
      over33ms: data.filter((r) => r.dt > 1000 / 30).length,
      over50ms: data.filter((r) => r.dt > 50).length,
      overBudget: data.filter((r) => r.dt > frame.p50 * 1.5).length,
      discardedSimulationMs: round(data.reduce((s, r) => s + r.clamped, 0)),
      frameMs: frame,
      mainThreadMs: cpu,
      simulationMs: simStats,
      hudMs: metric('hud'),
      poseAndEffectsMs: metric('pose'),
      worldSubmitMs: metric('world'),
      weaponSubmitMs: metric('hands'),
      gpuMs: video,
      gpuPendingNextFrame: {
        samples: checks.length,
        busy,
        share: gpuShare ? round(gpuShare) : null,
      },
      gpuTimerSupported: !!gpu,
      invalidQueries: gpu?.invalid() ?? 0,
      drawCalls: metric('calls'),
      triangles: metric('tri'),
      worldTriangles: metric('worldTri'),
      mouse: {
        source,
        rawRequested: raw,
        path: device.inputMode,
        eventCountPerMovingFrame: stats(moving, 'events'),
        moveToFrameStartMs: stats(moving, 'arrival'),
        handlerToFrameStartMs: stats(moving, 'pending'),
        movingFrameMs: stats(moving, 'dt'),
        stillFrameMs: stats(still, 'dt'),
        fastTurnFrameMs: stats(fast, 'dt'),
        fastTurnSubmitMs: stats(fast, 'input'),
        events: data.reduce((s, r) => s + r.events, 0),
        dispatchMs: metric('delivery'),
        latestMoveToSubmitMs: move,
        clickToSubmitMs: metric('shot'),
      },
      net: online
        ? {
            positionsIn: peerDelta('received'),
            positionsOut: peerDelta('sent'),
            skippedSends: peerDelta('skipped'),
            rttMs: rtt,
            snapshotGapTicks: metric('gap'),
            queuedBytes: metric('buffered'),
          }
        : null,
      longTasks: canObserve
        ? { count: tasksInRange.length, durationMs: stats(tasksInRange, 'duration') }
        : null,
      worstFrames: slow.map((r) => ({
        agoMs: round(end - r.time),
        intervalMs: round(r.dt),
        scale: r.scale,
        previousCpuMs: round(r.previousCpu),
        cpuMs: round(r.cpu),
        ticks: r.ticks,
        simMs: round(r.sim),
        hudMs: round(r.hud),
        poseMs: round(r.pose),
        worldMs: round(r.world),
        weaponMs: round(r.hands),
        gpuMs: r.gpu == null ? null : round(r.gpu),
        calls: r.calls,
        triangles: r.tri,
        programs: r.programs,
        geometries: r.geos,
        textures: r.tex,
        action: r.action,
      })),
      resources: gpuResources(),
      previous,
      errors: errors.slice(),
      heap: performance.memory
        ? {
            usedMB: Math.round(performance.memory.usedJSHeapSize / 1048576),
            peakMB: Math.round(heapPeak / 1048576),
            limitMB: Math.round(performance.memory.jsHeapSizeLimit / 1048576),
          }
        : null,
      findings,
      note: 'Khoảng cách giữa hai khung có thể do khung trước. Số đo chuột kết thúc sau khi gửi lệnh WebGL, chưa tính thời gian màn hình hiển thị.',
    }
  }
  // A console call returns a detached object and never grants gameplay access.
  window.devMode = report
  // A driver that is running out of memory answers OUT_OF_MEMORY here a moment
  // before it takes the context (and, with exit_on_context_lost, the tab) down.
  let glCheck = 0
  function watchGl() {
    const gl = currentGame?.renderer?.getContext()
    if (!gl || gl.isContextLost?.()) return
    const t = performance.now()
    if (t - glCheck < 1000) return
    glCheck = t
    const code = gl.getError()
    if (code && !errors.some((e) => e.kind === 'gl' && e.message === String(code)))
      note('gl', String(code))
  }
  // WebGL objects the driver is holding right now, plus the worst seen this session.
  function gpuResources() {
    const r = currentGame?.renderer
    if (!r) return null
    const info = r.info,
      zones = currentGame.power?.zones ?? [],
      out = {
        textures: info.memory.textures,
        geometries: info.memory.geometries,
        programs: info.programs?.length ?? 0,
        audio: audioNodes(),
        calls: info.render.calls,
        triangles: info.render.triangles,
        zones: zones.length,
        pooled: currentGame.power?.pool?.length ?? 0,
        smokes: zones.filter((z) => z.kind === 'smoke').length,
        texturePeak,
        geometryPeak,
      }
    texturePeak = Math.max(texturePeak, out.textures)
    geometryPeak = Math.max(geometryPeak, out.geometries)
    return out
  }
  return {
    connect(game) {
      currentGame = game
      const gl = game.renderer.getContext(),
        info = gl.getExtension('WEBGL_debug_renderer_info')
      if (info) {
        rendererName = String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)).slice(0, 120)
        software = /swiftshader|llvmpipe|software rasterizer|basic render driver/i.test(rendererName)
      }
      backlog = gpuBacklog(gl)
      gpu = gpuClock(gl, (row) => {
        if (row.time >= startTime) game.resolution.sample(row)
      })
    },
    start(game, ms) {
      launch = round(ms)
      reset()
      online = !!game.dm
    },
    resume(game) {
      const r = game.renderer,
        gl = r.getContext()
      const { width, height } = r.domElement
      if (
        device &&
        (device.width !== width ||
          device.height !== height ||
          device.quality !== game.optionsQuality ||
          device.inputMode !== (coarse ? 'touch' : game.options.raw) ||
          raw !== (!coarse && !!game.options.raw))
      )
        reset()
      device = {
        width,
        height,
        gpu: rendererName,
        softwareRenderingHint: software,
        viewport: [innerWidth, innerHeight],
        pixelRatio: round(r.getPixelRatio()),
        quality: game.optionsQuality,
        adaptive: !!game.resolution.budget,
        scale: game.resolution.scale,
        scaleChanges: game.resolution.changes,
        msaa: gl.getContextAttributes()?.antialias ?? null,
        shadows: r.shadowMap.enabled,
      }
      device.inputMode = coarse ? 'touch' : game.options.raw
      raw = !coarse && !!game.options.raw
      active = true
      restart()
    },
    pause() {
      active = false
      backlog?.discard()
    },
    input(t, x, y) {
      distance += Math.abs(x) + Math.abs(y)
      latest = t
      events++
      dispatch = now() - t
    },
    fire(t) {
      if (click < 0) click = t
    },
    step(n, elapsed, lost) {
      ticks += n
      sim += elapsed
      clamped += lost
    },
    poll() {
      persist()
      watchGl()
      backlog?.poll()
      const heap = performance.memory
      if (heap && heap.usedJSHeapSize > heapPeak) heapPeak = heap.usedJSHeapSize
    },
    note,
    begin(t) {
      const prev = rows[(seq + capacity - 1) % capacity]
      row = rows[seq % capacity]
      row.previousCpu = prev.cpu || 0
      row.time = t
      row.dt = last ? t - last : 0
      last = t
      row.id = seq++
      total = Math.min(capacity, total + 1)
      row.gpu = null
      row.busyNext = null
    },
    hud() {
      row.hud = now() - row.renderStart
    },
    renderStart() {
      row.renderStart = now()
    },
    drawnPose() {
      row.pose = now() - row.renderStart - row.hud
      timing = gpu?.start(row, row.id)
      row.worldStart = now()
    },
    world(info) {
      row.world = now() - row.worldStart
      row.worldTri = info.triangles
    },
    finish(game) {
      if (timing) gpu.end()
      backlog?.mark(row)
      const t = now(),
        r = game.renderer.info.render,
        d = game.dm
      const res = game.resolution
      row.scale = res.scale
      if (device.scale !== row.scale) {
        const canvas = game.renderer.domElement
        device.width = canvas.width
        device.height = canvas.height
        device.pixelRatio = round(game.renderer.getPixelRatio())
        device.scale = row.scale
        device.scaleChanges = res.changes
      }
      row.hands = t - row.worldStart - row.world
      row.calls = r.calls
      row.tri = r.triangles
      row.programs = game.renderer.info.programs.length
      row.geos = game.renderer.info.memory.geometries
      row.tex = game.renderer.info.memory.textures
      row.sim = sim
      row.ticks = ticks
      row.clamped = clamped
      row.cpu = t - row.renderStart + sim
      row.input = latest >= 0 && latest <= t ? t - latest : null
      row.arrival = latest >= 0 ? Math.max(0, row.time - latest) : null
      row.pending = latest >= 0 ? Math.max(0, row.time - latest - dispatch) : null
      row.distance = distance
      distance = 0
      row.delivery = dispatch >= 0 ? dispatch : null
      row.shot = click >= 0 && click <= t ? t - click : null
      row.events = events
      source = coarse ? 'touch' : mouse.status()
      row.action = game.end
        ? 'end'
        : game.reload
          ? 'reload'
          : game.swap
            ? 'swap'
            : game.fire
              ? 'fire'
              : game.speed
                ? 'moving'
                : 'idle'
      if (d) {
        row.received = d.metrics.received
        row.sent = d.metrics.sent
        row.skipped = d.metrics.skipped
      }
      row.ping = d?.metrics.rtt ?? null
      row.gap = d?.gap ?? null
      row.buffered = d ? d.metrics.buffered : null
      sim = ticks = events = clamped = 0
      latest = dispatch = click = -1
    },
  }
}
