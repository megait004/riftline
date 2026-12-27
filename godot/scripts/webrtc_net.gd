extends Node

const HOST := "valorant-pha-ce.joy1m.store"
const CHANNEL_ID := 1

var player: CharacterBody3D
var socket := WebSocketPeer.new()
var peers := {}
var ghosts := {}
var my_id := -1
var send_at := 0.0

func setup(body: CharacterBody3D) -> void:
	player = body

func create(code: String) -> void:
	_connect("create", code)

func join(code: String) -> void:
	_connect("join", code)

func _connect(mode: String, code: String) -> void:
	var url := "wss://%s/dm/%s/%s" % [HOST, mode, code]
	socket.handshake_headers = PackedStringArray(["Origin: https://%s" % HOST])
	var err := socket.connect_to_url(url)
	print("RTC SOCKET err=%d %s" % [err, url])

func _process(delta: float) -> void:
	socket.poll()
	while socket.get_ready_state() == WebSocketPeer.STATE_OPEN and socket.get_available_packet_count() > 0:
		_on_signal(JSON.parse_string(socket.get_packet().get_string_from_utf8()))
	for link in peers.values():
		link.pc.poll()
		_drain(link)
	send_at -= delta
	if send_at <= 0.0:
		send_at = 0.05
		for link in peers.values():
			if _open(link):
				link.ch.put_packet(JSON.stringify({
					"op": "state",
					"pos": [player.global_position.x, player.global_position.y, player.global_position.z],
					"yaw": player.rotation.y,
				}).to_utf8_buffer())

func _open(link: Dictionary) -> bool:
	return link.ch != null and link.ch.get_ready_state() == WebRTCDataChannel.STATE_OPEN

func _drain(link: Dictionary) -> void:
	if not _open(link):
		return
	while link.ch.get_available_packet_count() > 0:
		var data = JSON.parse_string(link.ch.get_packet().get_string_from_utf8())
		if data == null or data.get("op") != "state":
			continue
		_move_ghost(link.id, Vector3(data.pos[0], data.pos[1], data.pos[2]), float(data.yaw))

func _move_ghost(id: int, position: Vector3, yaw: float) -> void:
	var ghost: Node3D = ghosts.get(id)
	if ghost == null:
		ghost = Node3D.new()
		var mesh := MeshInstance3D.new()
		var capsule := CapsuleMesh.new()
		capsule.radius = 0.34
		capsule.height = 1.8
		mesh.mesh = capsule
		mesh.position.y = 0.9
		var material := StandardMaterial3D.new()
		material.albedo_color = Color(0.35, 0.62, 0.95)
		mesh.material_override = material
		ghost.add_child(mesh)
		add_child(ghost)
		ghosts[id] = ghost
		print("RTC GHOST %d" % id)
	ghost.global_position = position
	ghost.rotation.y = yaw

func _on_signal(msg: Dictionary) -> void:
	match String(msg.get("kind", "")):
		"welcome":
			my_id = int(msg.id)
			print("RTC WELCOME id=%d" % my_id)
			for other in msg.get("peers", []):
				add_peer(int(other))
		"peer":
			add_peer(int(msg.id))
		"description":
			_remote_description(int(msg.from), msg.body)
		"ice":
			_remote_ice(int(msg.from), msg.body)
		"left":
			drop(int(msg.id))

func add_peer(id: int) -> void:
	if peers.has(id) or id == my_id:
		return
	var pc := WebRTCPeerConnection.new()
	var link := {"id": id, "pc": pc, "ch": pc.create_data_channel("state", {"negotiated": true, "id": CHANNEL_ID})}
	pc.session_description_created.connect(_on_description.bind(id))
	pc.ice_candidate_created.connect(_on_ice.bind(id))
	peers[id] = link
	if my_id < id:
		pc.create_offer()
	print("RTC PEER %d offerer=%s" % [id, str(my_id < id)])

func _on_description(type: String, sdp: String, id: int) -> void:
	peers[id].pc.set_local_description(type, sdp)
	_send({"kind": "description", "to": id, "body": {"type": type, "sdp": sdp}})

func _on_ice(mid: String, index: int, name: String, id: int) -> void:
	_send({"kind": "ice", "to": id, "body": {"candidate": name, "sdpMid": mid, "sdpMLineIndex": index}})

func _remote_description(id: int, body: Dictionary) -> void:
	var link = peers.get(id)
	if link == null:
		return
	# The native extension builds the answer itself and emits it back through
	# session_description_created, so setting the remote offer is enough.
	link.pc.set_remote_description(String(body.type), String(body.sdp))

func _remote_ice(id: int, body: Dictionary) -> void:
	var link = peers.get(id)
	if link == null:
		return
	link.pc.add_ice_candidate(String(body.get("sdpMid", "")), int(body.get("sdpMLineIndex", 0)), String(body.candidate))

func _send(message: Dictionary) -> void:
	if socket.get_ready_state() == WebSocketPeer.STATE_OPEN:
		socket.send_text(JSON.stringify(message))

func drop(id: int) -> void:
	var link = peers.get(id)
	if link:
		link.pc.close()
		peers.erase(id)
	var ghost: Node3D = ghosts.get(id)
	if ghost:
		ghost.queue_free()
		ghosts.erase(id)
