import { Peer } from './peer.js'
import { Duel } from './duel.js'
const $ = (id) => document.getElementById(id)
const status = (text) => ($('roomStatus').textContent = text)
const offline = location.protocol === 'file:'
function stage(...ids) {
  for (const key of ['options', 'manualOptions', 'sharing', 'pasting', 'joinRoom', 'ready'])
    $(key).hidden = !ids.includes(key)
}
export function lobby({ show, enter, home }) {
  let peer, duel, invitation
  function leave() {
    if (duel) duel.dispose()
    else peer?.close()
    peer = duel = null
    $('invite').value = $('remoteCode').value = ''
    if (location.hash.startsWith('#join='))
      history.replaceState(null, '', location.pathname + location.search)
    invitation = null
  }
  function manual() {
    stage('manualOptions')
    status(
      'Một người tạo mã mời. Người kia dán mã và gửi lại mã trả lời. Giữ nguyên cửa sổ này khi trao đổi mã.',
    )
  }
  function open() {
    show('lobby')
    $('heading').textContent = 'Đấu online'
    if (invitation) {
      status('Bạn được mời đấu 1v1. Khi cả hai cùng sẵn sàng, trận đấu sẽ bắt đầu.')
      stage('joinRoom')
    } else if (offline) manual()
    else {
      stage('options')
      status('Tạo phòng riêng và gửi đường dẫn cho một người bạn. Giữ tab này mở để chờ đối thủ.')
    }
  }
  function share(label, value) {
    $('invite').value = value
    $('shareTitle').textContent = label
    $('copyInvite').textContent = 'Sao chép'
  }
  const ui = {
    status,
    invite(id) {
      stage('sharing')
      status('Đang chờ bạn chơi. Link dùng một lần trong 10 phút.')
      share('Gửi link này cho bạn chơi', location.origin + location.pathname + '#join=' + id)
    },
    code(value, host) {
      stage('sharing', host ? 'pasting' : '')
      status(
        host
          ? 'Gửi mã mời và chờ bạn chơi gửi lại mã trả lời.'
          : 'Gửi lại mã dưới đây cho chủ phòng để hoàn tất kết nối.',
      )
      share(host ? 'Mã mời' : 'Mã trả lời', value)
      $('pasteTitle').textContent = 'Dán mã trả lời'
    },
    ping(ms) {
      $('ping').textContent = ms + ' ms'
    },
    ready(connection) {
      if (connection !== peer) return
      duel = new Duel(connection)
      stage('ready')
      status('Đã kết nối trực tiếp. Nhấn sẵn sàng để vào bản đồ.')
      $('heading').textContent = 'Đã đủ 2 người'
      if (location.hash.startsWith('#join='))
        history.replaceState(null, '', location.pathname + location.search)
    },
    error(message) {
      if (duel) home()
      else leave()
      open()
      status(message)
    },
  }
  async function connect(host, method, code) {
    stage()
    status('Đang thiết lập kết nối…')
    try {
      peer = new Peer(host, ui)
      if (method === 'link') peer.link(invitation || undefined)
      else await peer.manual(code)
    } catch {
      if (peer?.closed) return
      ui.error('Không kết nối được. Kiểm tra mã và trình duyệt có hỗ trợ WebRTC.')
    }
  }
  $('online').onclick = open
  $('createRoom').onclick = () => connect(true, 'link')
  $('joinRoom').onclick = () => connect(false, 'link')
  $('manual').onclick = manual
  $('makeOffer').onclick = () => connect(true, 'manual')
  $('useOffer').onclick = () => {
    $('pasteTitle').textContent = 'Dán mã mời'
    status('Nhập mã do chủ phòng gửi để tạo mã trả lời.')
    stage('pasting')
  }
  $('acceptCode').onclick = async () => {
    const value = $('remoteCode').value.trim()
    if (!value.startsWith('RL1.')) {
      status('Mã phải bắt đầu bằng RL1.')
      return
    }
    if (!peer) return connect(false, 'manual', value)
    stage()
    status('Đang ghép hai máy…')
    try {
      await peer.manual(value)
    } catch {
      ui.error('Mã không hợp lệ. Hãy tạo lại phòng.')
    }
  }
  $('copyInvite').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('invite').value)
      $('copyInvite').textContent = 'Đã chép'
    } catch {
      $('invite').select()
      if (document.execCommand('copy')) $('copyInvite').textContent = 'Đã chép'
      else status('Chọn Sao chép hoặc nhấn Ctrl+C để lấy lời mời.')
    }
  }
  $('invite').onclick = () => $('invite').select()
  $('ready').onclick = () => {
    if (duel) enter(duel)
  }
  window.addEventListener('pagehide', leave)
  invitation = location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1]
  if (invitation && !offline) open()
  return { leave }
}
