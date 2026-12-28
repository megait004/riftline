// Read by the local simulation, the host and the ability guide.
export const CHAMBER = 2,
  HEADHUNTER = 7,
  TOUR = 8
export const chamber = {
  c: { range: 12, arm: 2, scan: 10, warn: 0.9, hp: 20, draw: 1, recovery: 0.7, cooldown: 46 },
  e: { range: 8.5, radius: 18, hp: 50, draw: 0.8, recovery: 0.6, cooldown: 51 },
  q: { capacity: 8, cooldown: 9 },
  slow: { radius: 6, duration: 4, speed: 0.5 },
  recall: 30,
  cost: 21,
}
export const chamberGuns = {
  [HEADHUNTER]: {
    name: 'HEADHUNTER',
    draw: 0.3,
    rps: 4,
    run: 5.4,
    size: 8,
    damage: [159, 55, 46],
    hip: [0.25, 0.19, 2.75, 2.06],
    penalties: [0.5, 1.2, 3, 7],
    penetration: 'high',
    ads: { zoom: [1.5], rps: 4, run: 4.1, spread: [0, 0, 2.75, 2.06] },
  },
  [TOUR]: {
    name: 'TOUR DE FORCE',
    draw: 0.667,
    rps: 0.9,
    run: 5.13,
    size: 5,
    damage: [255, 150, 127],
    hip: [5, 4.5, 5, 4.5],
    penalties: [7.5, 10, 15, 15],
    penetration: 'high',
    ads: { zoom: [2.5, 5], rps: 0.9, run: 3.69, spread: [0, 0, 0, 0] },
  },
}
export const jet = {
  smoke: {
    charges: 2,
    cooldown: 29,
    radius: 3.35,
    duration: 2.5,
    deploy: 0.6,
    flight: 2,
    speed: 28,
    cast: 0.25,
  },
  lift: { charges: 1, cooldown: 44, time: 0.6, height: 5 },
  dash: { prepare: 1, window: 7.5, time: 0.45, meters: 11, cooldown: 44 },
  knives: { windup: 1.02, count: 5, rate: 6, volley: 0.45, damage: 50 },
}
export const neon = {
  wall: {
    charges: 1,
    cooldown: 44,
    cast: 1,
    deploy: 0.4,
    duration: 4,
    dissolve: 2,
    width: 3.5,
    length: 45,
    behind: 1.5,
  },
  stun: { charges: 1, cooldown: 48, cast: 0.7, radius: 5, windup: 1, duration: 2.5, flight: 5, speed: 36 },
  sprint: { cooldown: 36, windup: 0.7, speed: 9.11, drain: 100 / 16, regen: 100 / 60, slide: 0.6, meters: 7 },
  beam: { windup: 1, duration: 10, count: 40, rate: 20, min: 10, regenDelay: 0.5, regen: 20, airSpread: 7 },
}
// Team Deathmatch economy from the official wiki: kills are worth 3 points,
// Chamber's 7 ult points map to 21 here; Jett and Neon keep larger thresholds.
export const killPoints = 3
export const orbPoints = 10
export const ultCost = 70
export const ultCostFor = (agent) => (agent === CHAMBER ? chamber.cost : agent ? 60 : 70)
export const signatureKills = 2
export const cooldownOf = (agent, field) =>
  agent === CHAMBER
    ? chamber[field].cooldown
    : agent
      ? field === 'c'
        ? neon.wall.cooldown
        : field === 'q'
          ? neon.stun.cooldown
          : neon.sprint.cooldown
      : field === 'c'
        ? jet.smoke.cooldown
        : field === 'q'
          ? jet.lift.cooldown
          : jet.dash.cooldown
export const chargesOf = (agent, field) =>
  agent === CHAMBER
    ? field === 'q'
      ? 8
      : 1
    : agent
      ? field === 'c'
        ? neon.wall.charges
        : neon.stun.charges
      : field === 'c'
        ? jet.smoke.charges
        : jet.lift.charges
export function stock(agent, points = 0) {
  return {
    c: chargesOf(agent, 'c'),
    q: chargesOf(agent, 'q'),
    needed: 0,
    points,
    timers: { c: 0, q: 0, e: 0 },
  }
}
export function award(s, points) {
  if (points > 0) s.points = Math.min(100, s.points + points)
}
export function abilityDamage(gun, part, meters, burst = false) {
  if (chamberGuns[gun]) return chamberGuns[gun].damage[part === 'head' ? 0 : part === 'leg' ? 2 : 1]
  const head = part === 'head',
    leg = part === 'leg'
  if (gun === 3) return head ? (burst ? 100 : 150) : leg ? 42 : jet.knives.damage
  const base = 18 - 8 * Math.min(1, Math.max(0, (meters - 20) / 22))
  return Math.floor(base * (head ? 3 : leg ? 0.85 : 1))
}
export const abilityData = [
  [
    [
      'Cloudburst',
      '2 lượt. Giữ để lái quả khói bằng tâm ngắm. Khói tồn tại 2,5 giây, bán kính 3,35 m.',
      'Khói',
    ],
    ['Updraft', '1 lượt. Bật cao 5 m trong 0,6 giây. Giữ phím nhảy khi rơi để lượn.', 'Bật cao'],
    [
      'Tailwind',
      'Nhấn để chuẩn bị trong 1 giây. Nhấn lại trong 7,5 giây để lướt 11 m trong 0,45 giây. Hồi sau 2 mạng.',
      'Lướt',
    ],
    [
      'Blade Storm',
      '5 dao, 6 dao/giây. Sát thương đầu, thân, chân lần lượt là 150, 50, 42. Hạ bằng dao đơn hồi đủ dao. Chuột phải phóng cả loạt và không hồi dao.',
      'Phi dao',
    ],
  ],
  [
    [
      'Fast Lane',
      'Dựng hai vách điện cách nhau 3,5 m trong 4 giây. Vách che tầm nhìn, đạn vẫn xuyên qua.',
      'Tường điện',
    ],
    [
      'Relay Bolt',
      'Cầu nảy một lần. Mỗi điểm chạm phát nổ sau 1 giây, gây choáng 2,5 giây trong bán kính 5 m, kể cả bạn.',
      'Cầu choáng',
    ],
    [
      'High Gear',
      'Chạy 9,11 m/s. Chuột phải để trượt 7 m trong 0,6 giây. Pin đủ chạy 16 giây, hồi đầy sau 60 giây. Trượt hồi sau 2 mạng.',
      'Tăng tốc',
    ],
    [
      'Overdrive',
      '40 điện tích, 20 lần/giây. Sát thương thân giảm từ 18 xuống 10 trong khoảng 20–42 m. Khi đang dùng chiêu, hạ đối thủ sẽ hồi đầy pin và đặt lại thời gian 10 giây.',
      'Tia điện',
    ],
  ],
  [
    [
      'Trademark',
      'Bấm C rồi bắn để đặt bẫy trong 12 m. Bẫy sẵn sàng sau 2 giây, quét trong 10 m và tạo vùng làm chậm 4 giây.',
      'Bẫy',
    ],
    [
      'Headhunter',
      'Súng lục 8 viên. Hồi một viên sau 9 giây. Ngắm 1,5×. Sát thương đầu, thân và chân là 159, 55 và 46.',
      'Lục',
    ],
    [
      'Rendezvous',
      'Bấm E rồi bắn để đặt neo. Khi đứng trên đất trong bán kính 18 m, bấm E lần nữa để dịch chuyển. Nhắm vào thiết bị và bấm phím thu hồi để nhặt lại.',
      'Dịch chuyển',
    ],
    [
      'Tour De Force',
      'Súng ngắm 5 viên, 0,9 phát/giây. Hạ địch tạo vùng làm chậm bán kính 6 m trong 4 giây.',
      'Súng ngắm',
    ],
  ],
]
