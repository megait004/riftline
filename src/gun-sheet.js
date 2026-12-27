import { guns, KNIFE, timeToKill } from './gun-stats.js'
import { keyLabel } from './keymap.js'
const number = (n) => n.toLocaleString('vi-VN', { maximumFractionDigits: 3 })
const names = ['Đầu', 'Thân', 'Chân']
function ttkRow(damage, rps, i) {
  const values = [100, 125, 150].map((hp) => {
    const t = timeToKill(damage, hp, rps)
    return (
      '<td>' +
      t.bullets +
      '<span class="ttkDivider"> · </span><span class="ttkTime">' +
      t.seconds.toFixed(3).replace('.', ',') +
      ' s</span></td>'
    )
  })
  return '<tr><th>' + names[i] + '</th><td><b>' + damage + '</b></td>' + values.join('') + '</tr>'
}
function rangeTable(damages, range, rps) {
  const head = ['Vị trí', 'Sát thương', '100 HP', '125 HP', '150 HP']
  return (
    '<table><caption>' +
    range +
    ' <small>Viên · Thời gian hạ gục</small></caption><thead><tr>' +
    head.map((label) => '<th>' + label + '</th>').join('') +
    '</tr></thead><tbody>' +
    damages.map((d, i) => ttkRow(d, rps, i)).join('') +
    '</tbody></table>'
  )
}
function entry(k, v) {
  return '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>'
}
function row(label, values, unit = '°') {
  return entry(label, values.map((n) => number(n) + unit).join(' / '))
}
function sheet(id, ads, classic, gaia) {
  const s = guns[id],
    fire = ads ? s.ads : s,
    spread = ads ? fire.spread : s.hip
  const rate = fire.rps
  const top =
    entry(s.type, s.auto ? 'Tự động' : 'Bán tự động') +
    entry('Tốc độ bắn', number(rate) + ' viên/s · ' + number(rate * 60) + '/phút') +
    entry('Tốc độ chạy', number(fire.run) + ' m/s') +
    entry('Băng / dự trữ', s.size + ' / ' + s.stock) +
    entry('Xuyên vật cản', s.penetration === 'high' ? 'Cao' : 'Trung bình') +
    entry('Thay đạn', number(s.reload) + ' s')
  const second = s.far ? rangeTable(s.far, s.falloff + '–50 m', rate) : ''
  const modes = s.ads
    ? '<button id="switchStats" aria-pressed="' +
      ads +
      '">' +
      (ads ? 'Xem bắn thường' : 'Xem khi ngắm') +
      '</button>'
    : ''
  const zoom = s.ads
    ? entry(
        'Độ phóng đại',
        s.ads.zoom.map((x) => number(x) + '×').join(' / ') +
          (s.ads.zoom.length > 1 ? ' · ' + keyLabel('KeyZ') : ''),
      ) +
      entry(
        'Tốc độ khi ngắm',
        Math.round(s.ads.speedRatio * 100) +
          '% di chuyển · ' +
          Math.round((s.ads.rps / s.rps) * 100) +
          '% nhịp bắn',
      )
    : ''
  const more =
    row('Viên đầu · đứng / ngồi', spread.slice(0, 2)) +
    row('Tối đa · đứng / ngồi', spread.slice(2)) +
    row('Cộng thêm · ngồi di chuyển / đi / chạy / trên không', s.penalties) +
    row(
      'Hệ số · đầu / chân / độ tản khi ngồi',
      [s.headMultiplier, s.legMultiplier, s.crouchMultiplier],
      '×',
    ) +
    row('Rút súng · thường / nhanh / tức thì', s.equip, ' s') +
    (id === 0
      ? entry('Hồi độ tản', '380 ms') +
        entry('Giật dọc tối đa khi đứng', '4,6°') +
        entry('Hệ số giật khi ngắm', '0,7×')
      : '') +
    zoom +
    (s.far ? entry('Hệ số sát thương từ 30 m', '10/11 · 0,909×') : '') +
    entry(
      'Chiều dài',
      number(s.length) + ' cm' + (s.scopeLength ? ' · Ống ngắm ' + number(s.scopeLength) + ' cm' : ''),
    ) +
    entry('Nhà sản xuất · Giá tham khảo', s.maker + ' · ' + number(s.credits) + ' cr')
  return (
    '<div class="gunHeadline"><b>' +
    (id === 0 && gaia ? 'Vandal · Gaia' : id === 1 && classic ? 'Sheriff · Arcane' : s.title) +
    '</b><span>' +
    (ads ? 'Ngắm' : 'Bắn thường') +
    '</span>' +
    modes +
    '</div><dl class="weaponMain">' +
    top +
    '</dl>' +
    rangeTable(s.damage, s.far ? 'Dưới ' + s.falloff + ' m' : '0–50 m', rate) +
    second +
    '<dl class="weaponMore">' +
    more +
    '</dl>'
  )
}
export function gunSheet(panel) {
  const button = panel.querySelector('#statsToggle'),
    details = panel.querySelector('#gunDetails'),
    content = panel.querySelector('#gunSheet')
  const grid = panel.querySelector('.armoryGrid'),
    tabs = [...panel.querySelectorAll('[data-spec]')]
  let selected = 0,
    classic = false,
    gaia = false
  function render(id, ads = false) {
    selected = id
    for (const tab of tabs) tab.setAttribute('aria-pressed', Number(tab.dataset.spec) === id)
    content.innerHTML = sheet(id, ads, classic, gaia)
    const toggle = content.querySelector('#switchStats')
    if (toggle) toggle.onclick = () => render(id, !ads)
  }
  function display(open) {
    grid.hidden = open
    details.hidden = !open
    panel.querySelector('footer').hidden = open
    button.textContent = open ? 'Chọn vũ khí' : 'Thông số súng'
    button.setAttribute('aria-expanded', open)
    document.getElementById('arsenalTitle').textContent = open ? 'Thông số súng' : 'Chọn súng chính'
    panel.scrollTop = 0
    if (open) render(selected)
  }
  for (const tab of tabs) tab.onclick = () => render(Number(tab.dataset.spec))
  button.onclick = () => display(details.hidden)
  return (game) => {
    gaia = game.options.rifleSkin === 1
    classic = game.options.sheriffSkin === 1
    selected = game.gun === KNIFE ? game.primary : game.gun
    display(false)
  }
}
